"""Turntable interpolation from training pixels only. No scoring image or path input."""

import hashlib

import cv2
import numpy as np
from PIL import Image
from reconstruction import foreground
from scipy.spatial.transform import Rotation

MODEL_SHA256 = "6a31074c0f588648982b5e828aee6c27e005015a712a46ea63da48c65fa9a26b"


def axis_distance(frame):
    """Signed steps to the nearest end-on training camera (14 rear, 32 front)."""
    return (frame - 14 + 9) % 18 - 9


def sources(frame):
    if frame not in range(3, 37, 3):
        raise ValueError("Expected a held-out turntable angle")
    offsets = [-1, 1]
    distance = axis_distance(frame)
    if abs(distance) == 1:
        offsets.append(-2 * distance)
    elif abs(distance) > 2:
        offsets.extend([-2, 2])
    return [(frame + i - 1) % 36 + 1 for i in offsets]


def load_model(path):
    data = path.read_bytes()
    if hashlib.sha256(data).hexdigest() != MODEL_SHA256:
        raise ValueError("Unexpected RIFE model hash")
    import onnxruntime as ort

    options = ort.SessionOptions()
    options.intra_op_num_threads = 6
    return ort.InferenceSession(data, options, providers=["CPUExecutionProvider"])


def interpolate(session, left, right):
    height, width = left.shape[:2]
    pair = np.pad(
        np.concatenate([left, right], axis=2),
        ((0, -height % 64), (0, -width % 64), (0, 0)),
        mode="edge",
    )
    tensor = np.ascontiguousarray(pair.transpose(2, 0, 1)[None], np.float32) / 255
    rgb = session.run(None, {"input": tensor})[0][0].transpose(1, 2, 0)[:height, :width]
    if rgb.shape != left.shape or not np.isfinite(rgb).all():
        raise ValueError("Invalid interpolation output")
    return (rgb * 255).round().clip(0, 255).astype(np.uint8)


def warp(image, uv):
    return cv2.remap(
        image, uv.astype("f"), None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
    )


def bounds(rgb):
    y, x = np.where(foreground(Image.fromarray(rgb)))
    return int(x.min()), int(y.min()), int(x.max()), int(y.max())


def reflection_offset(axial):
    x0, y0, x1, y1 = bounds(axial)
    gray = cv2.cvtColor(axial, cv2.COLOR_RGB2GRAY)
    center = (x0 + x1) // 2
    radius = min(12, x0, gray.shape[1] - x1 - 1)

    def cost(k):
        stop = 2 * center + k - x0 + 1
        reflected = gray[y0:y1, stop - (x1 - x0) : stop][:, ::-1]
        return cv2.absdiff(gray[y0:y1, x0:x1], reflected).mean()

    return 2 * center + min(range(-radius, radius + 1), key=cost) + 1 - axial.shape[1]


def complete_flank(prediction, axial, opposite, distance, grid):
    """Only the emerging flank is mirrored. Keep plate, lettering and grille central."""
    # Mirrors can protrude unequally. Estimate the reflection axis from all
    # axial training pixels within a small neighborhood of the box center.
    dx = reflection_offset(axial)
    mirrored = opposite[:, ::-1]
    xl, top, xr, bottom = bounds(mirrored)
    x, y = grid.transpose(2, 0, 1)
    # Tilt changes apparent height. Keep the roof fixed and align the tire baseline.
    v = y + (bottom - bounds(prediction)[3]) * np.clip((y - top) / (bottom - top), 0, 1)
    side = warp(mirrored, np.stack([x - dx, v], -1))
    offset = (x - ((xl + xr) / 2 + dx)) * distance / (xr - xl)
    weight = np.clip((offset - 0.24) / 0.10, 0, 1)[..., None]
    return np.rint(weight * side + (1 - weight) * prediction).astype(np.uint8)


def correct_motion(prediction, sequence, grid):
    """Interpolate four-view feature tracks to estimate common drift before projection."""
    sift = cv2.SIFT_create(contrastThreshold=0.015)

    def features(im):
        return sift.detectAndCompute(cv2.cvtColor(im, cv2.COLOR_RGB2GRAY), None)

    points, descriptors = features(prediction)
    if len(points) < 8:
        return prediction
    p = np.array([point.pt for point in points])
    tracks = []
    for image in sequence:
        keypoints, target = features(image)
        if len(keypoints) < 2:
            return prediction
        coords = np.full_like(p, np.nan)
        for i, j in cv2.BFMatcher().knnMatch(descriptors, target, k=2):
            if i.distance < j.distance * 0.82:
                coords[i.queryIdx] = keypoints[i.trainIdx].pt
        tracks.append(coords)
    a, b, c, d = tracks
    # Cubic interpolation at 0 through samples at -2, -1, +1, +2.
    delta = (4 * (b + c) - (a + d)) / 6 - p
    valid = (
        (np.linalg.norm(delta, axis=1) < 10)
        & (np.linalg.norm((a - b) - (c - d), axis=1) < 65)
        & (np.linalg.norm((a - d) - 2 * (b - c), axis=1) < 12)
    )
    if valid.sum() < 8:
        return prediction
    _, top, _, bottom = bounds(prediction)
    normalized = (p[:, 1] - top) / (bottom - top)
    lower = valid & (normalized > 0.2)
    shift = np.median(delta[valid, 0])
    stretch = np.median(delta[lower, 1] / normalized[lower]) if lower.sum() >= 4 else 0
    # Ignore subpixel motion inside the noise of the camera fit.
    if max(abs(shift), abs(stretch)) < 1:
        return prediction
    x, y = grid.transpose(2, 0, 1)
    v = y - np.clip(stretch, -5, 5) * (y - top) / (bottom - top)
    return warp(prediction, np.stack([x - shift, v], -1))


def synthesize(session, frame, images, cameras, layer, high_pair=None, reverse=False):
    if len(images) != len(sources(frame)) or any(
        im.shape != images[0].shape for im in images
    ):
        raise ValueError("Incomplete interpolation sources")
    K, R, t = (layer[key] for key in ("K", "R", "t"))
    h, w = images[0].shape[:2]
    x0, y0 = map(int, layer["origin"])
    z = layer["depth"]
    depth = cv2.copyMakeBorder(
        z, y0, h - y0 - z.shape[0], x0, w - x0 - z.shape[1], cv2.BORDER_REPLICATE
    )
    y, x = np.mgrid[:h, :w]
    grid = np.stack([x, y], -1).astype("f")
    # The calibrated K and depth are in native pixel coordinates. Sample that
    # same field at pixel centers of the full-size training photographs.
    if high_pair is not None:
        crop = np.s_[96:864, 192:1792]
        scale_xy = np.float32([1980 / w, 1114 / h])
        hy, hx = np.mgrid[crop]
        coords = (np.stack([hx, hy], -1) + 0.5) / scale_xy - 0.5
    else:
        coords = grid
    rays = np.dstack((coords, np.ones(coords.shape[:2]))) @ np.linalg.inv(K).T @ R
    angle = Rotation.from_matrix(np.asarray(cameras[0]["R"]) @ R.T).magnitude()
    if not np.isfinite(angle) or angle < 1e-6:
        raise ValueError("Degenerate turntable baseline")
    # Chord sag grows quadratically with angle. Constrain that common offset
    # to a 36-stop orbit while retaining disparity from the calibrated poses.
    scale = np.float32((np.deg2rad(10) / angle) ** 2)
    estimates = []
    for sigma in (25, 35, 45):
        smooth = cv2.GaussianBlur(depth, (0, 0), sigma)
        if high_pair is not None:
            smooth = warp(smooth, coords)
        world = rays * smooth[..., None] - R.T @ t
        maps = []
        for camera in cameras:
            uv = (world @ np.asarray(camera["R"]).T + camera["t"]) @ K.T
            xy = uv[..., :2] / uv[..., 2:]
            maps.append(xy if high_pair is not None else xy.astype("f"))
        u, v = maps
        center = coords + ((u + v) * 0.5 - coords) * scale
        disparity = (u - v) * 0.5
        left, right = center + disparity, center - disparity
        if high_pair is not None:
            left = (left + 0.5) * scale_xy - 0.5
            right = (right + 0.5) * scale_xy - 0.5
        pair = images if high_pair is None else high_pair
        a, b = warp(pair[0], left), warp(pair[1], right)
        if reverse:
            estimate = interpolate(session, b[:, ::-1], a[:, ::-1])[:, ::-1]
        else:
            estimate = interpolate(session, a, b)
        estimates.append(estimate)
    result = np.mean(estimates, axis=0).round().astype(np.uint8)
    if high_pair is not None:
        full = np.full_like(high_pair[0], 255)
        full[crop] = result
        result = cv2.resize(full, (w, h), interpolation=cv2.INTER_AREA)
    distance = axis_distance(frame)
    if abs(distance) == 1:
        return complete_flank(
            result, images[0 if distance > 0 else 1], images[2], distance, grid
        )
    if abs(distance) > 2:
        return correct_motion(result, [images[i] for i in (2, 0, 1, 3)], grid)
    return result
