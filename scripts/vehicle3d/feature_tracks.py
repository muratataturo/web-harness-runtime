"""Refine Kicks projections from subpixel feature tracks in training views."""

import cv2
import numpy as np
from dense_motion import REGION, blur
from novel_view import axis_distance, bounds, sources, warp


def frames(frame):
    sources(frame)  # Reject indices outside the fixed evaluation split.
    order = [(frame + k - 1) % 36 + 1 for k in (-2, -1, 1, 2)]
    if abs(axis_distance(frame)) == 2:
        order.append((28 - frame - 1) % 36 + 1)
    if any(i % 3 == 0 for i in order):
        raise ValueError("Held-out frame in feature tracks")
    return order


def files(cache, frame):
    return [cache / "high-res" / f"spin-{i:02}.jpg" for i in frames(frame)]


def native(photo):
    return cv2.resize(photo, (1160, 652), interpolation=cv2.INTER_AREA)


def track(image, source, points, photo, flow):
    scale = np.float32([1980 / 1160, 1114 / 652])
    origin = (points + 0.5) * scale - 0.5
    offset = np.float32([REGION[1].start, REGION[0].start])
    motion = warp(flow(image, native(photo)), (points - offset)[:, None])[:, 0]
    initial = origin + motion * scale
    gray = cv2.cvtColor(photo, cv2.COLOR_RGB2GRAY)

    def follow(a, b, start, guess):
        return cv2.calcOpticalFlowPyrLK(
            a,
            b,
            start,
            guess.copy(),
            winSize=(19, 19),
            maxLevel=1,
            flags=cv2.OPTFLOW_USE_INITIAL_FLOW,
            criteria=(3, 20, 0.005),
        )

    dst, valid, error = follow(source, gray, origin, initial)
    reverse, back, _ = follow(gray, source, dst, origin)
    valid = (valid[:, 0] > 0) & (back[:, 0] > 0)
    # OpenCV leaves error undefined on failed tracks.
    change = np.linalg.norm((dst - initial) / scale, axis=1)
    cycle = np.linalg.norm((reverse - origin) / scale, axis=1)
    cost = (
        (change / 3) ** 2
        + (cycle / 1.2) ** 2
        + (np.where(valid, error[:, 0], 0) / 30) ** 2
    )
    return (dst - origin) / scale, np.where(valid, np.exp(-cost), 0)


def displacement(points, tracks, confidence, shape, sigma=16):
    a, b, c, d = tracks
    delta = (4 * (b + c) - a - d) / 6
    mismatch = np.linalg.norm((a - d) - 2 * (b - c), axis=1)
    quality = np.prod(confidence, axis=0) ** 0.25 * np.exp(
        -((np.linalg.norm(delta, axis=1) / 3) ** 2) - (mismatch / 8) ** 2
    )
    good = np.isfinite(quality) & (quality > 0.15)
    if good.sum() < 8:
        return np.zeros((*shape, 2), np.float32)
    # Preserve the elevation chosen by the projection. Interpolate only the
    # differential vertical motion relative to the reliable features.
    delta[:, 1] -= np.median(delta[good, 1])
    weights = np.nan_to_num(quality)
    samples = np.zeros((*shape, 3), np.float32)
    x, y = np.rint(points).astype(int).T
    samples[y, x] = np.column_stack([np.nan_to_num(delta) * weights[:, None], weights])
    smoothed = blur(samples, sigma)
    # Half a feature of regularization damps motion outside tracked patches.
    return smoothed[:, :, :2] / (smoothed[:, :, 2:] + 0.5 / (2 * np.pi * sigma**2))


def flank(image, photo, flow, uv):
    """The oblique ends expose a narrow strip on the near side of the car."""
    opposite = native(photo)[:, ::-1].copy()
    mirrored = warp(opposite, uv + blur(flow(image, opposite), 12))
    patch = image[REGION].astype("f")
    difference = mirrored - patch
    confidence = np.exp(-blur(abs(difference).mean(2), 2) / 32)
    left, _, right, _ = bounds(image)
    # Do not reflect lettering. Keep the central panel from the direct views.
    side = np.clip(((left + right) / 2 - uv[:, :, 0] + 25) / 50, 0, 1)
    return patch + difference * (0.35 * confidence * side)[..., None]


def refine(frame, image, photos, flow):
    if (
        image.shape != (652, 1160, 3)
        or set(photos) != set(frames(frame))
        or any(im.shape != (1114, 1980, 3) for im in photos.values())
    ):
        raise ValueError("Expected full-size training views for feature tracking")
    gray = cv2.cvtColor(image, cv2.COLOR_RGB2GRAY)
    corners = cv2.goodFeaturesToTrack(gray, 5000, 0.00015, 3, blockSize=4)
    if corners is None or len(corners) < 8:
        return image.copy()
    source = cv2.resize(gray, (1980, 1114), interpolation=cv2.INTER_CUBIC)
    points = corners[:, 0].copy()
    indices = frames(frame)
    observations = [track(image, source, points, photos[i], flow) for i in indices[:4]]
    field = displacement(points, *zip(*observations), gray.shape)
    y, x = np.mgrid[:652, :1160].astype("f")
    grid = np.stack([x, y], axis=2)
    rgb = image.astype("f")
    if len(indices) == 5:
        rgb[REGION] = flank(image, photos[indices[-1]], flow, grid[REGION])
    rgb = warp(rgb, grid - field)
    # Suppress residual ringing in smooth paint without softening strong edges.
    detail = rgb - blur(rgb, 1.1)
    flat = np.clip(1 - blur(abs(detail).mean(2), 2) / 5, 0, 1)
    return np.rint(rgb - 0.8 * flat[..., None] * detail).clip(0, 255).astype(np.uint8)


def verify(cache, frame, row, enabled):
    import hashlib

    if (
        not enabled
        or cache is None
        or row.get("track_frames") != frames(frame)
        or row.get("track_sha256")
        != [
            hashlib.sha256(path.read_bytes()).hexdigest()
            for path in files(cache, frame)
        ]
    ):
        raise ValueError(f"Invalid feature track sources for {frame}")
