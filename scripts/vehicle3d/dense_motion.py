"""Local motion and occlusion priors for the 1160 x 652 Kicks turntable."""

import hashlib
import io
import os

import cv2
import numpy as np
from framing import texture_mask
from novel_view import axis_distance, bounds, reflection_offset, sources, warp
from PIL import Image
from scipy.ndimage import gaussian_filter1d

FLOW_HASH = "ff5fadd56d26b40647388883af1547351ea17868b765c05b27231e72dd16a322"
# Inference crop only. Rendering and evaluation retain the entire native frame.
REGION = np.s_[64:496, 128:1024]

# Manually marked tire contact points on training photos. The low-angle side
# exposes the far tires below the sill. The opposite side hides them.
# Each row is (spin number, x, y) in native pixels. Near tires occlude far ones.
FAR = (
    [(35, 323, 391), (1, 302, 383), (2, 305, 379), (7, 414, 362), (8, 455, 360)],
    [
        (1, 653, 360),
        (2, 693, 363),
        (4, 759, 369),
        (7, 830, 372),
        (8, 843, 378),
        (10, 838, 390),
        (11, 821, 394),
    ],
)
NEAR = (
    [
        (35, 586, 410),
        (1, 482, 407),
        (2, 433, 403),
        (4, 348, 395),
        (5, 322, 392),
        (7, 295, 384),
        (8, 295, 378),
    ],
    [
        (1, 842, 378),
        (2, 849, 383),
        (4, 838, 389),
        (5, 817, 392),
        (7, 755, 401),
        (8, 712, 405),
        (10, 615, 412),
        (11, 558, 415),
    ],
)
CONTACT_FRAMES = sorted({i for track in FAR + NEAR for i, _, _ in track})


def inputs(frame):
    """Additional photos for cubic motion, with all contact annotations traced."""
    used = sources(frame)
    if abs(axis_distance(frame)) != 1:
        used.extend([(frame - 3) % 36 + 1, (frame + 1) % 36 + 1])
    if abs(frame - 5) <= 3:
        used.extend(CONTACT_FRAMES)
    return list(dict.fromkeys(used))


def load_flow(path):
    weights = path.read_bytes()
    if hashlib.sha256(weights).hexdigest() != FLOW_HASH:
        raise ValueError("Unexpected RAFT checkpoint")
    import torch
    from torchvision.models.optical_flow import raft_large

    cpu_only = os.environ.get("VEHICLE3D_CPU_ONLY") == "1"
    device = "mps" if not cpu_only and torch.backends.mps.is_available() else "cpu"
    net = raft_large(weights=None)
    net.load_state_dict(
        torch.load(io.BytesIO(weights), map_location="cpu", weights_only=True)
    )
    net.eval().to(device)

    def tensor(im):
        rgb = (
            torch.from_numpy(im[REGION].copy())
            .permute(2, 0, 1)
            .unsqueeze(0)
            .contiguous()
        )
        return rgb.to(device).float() / 127.5 - 1

    @torch.inference_mode()
    def flow(src, dst):
        result = (
            net(tensor(src), tensor(dst), num_flow_updates=16)[-1][0]
            .permute(1, 2, 0)
            .cpu()
            .numpy()
        )
        if not np.isfinite(result).all():
            raise ValueError("Non-finite optical flow")
        return result

    return flow


def blur(field, sigma):
    return cv2.GaussianBlur(field, (0, 0), sigma)


def four_view_drift(p, images, flow, uv):
    # Track the same predicted point into the four surrounding training views.
    # Reject tracks with a large cubic residual, inconsistent color or no edges.
    motion = [flow(p, im) for im in images]
    a, b, c, d = motion
    delta = (4 * (b + c) - (a + d)) / 6
    error = np.linalg.norm((a - d) - 2 * (b - c), axis=2)
    patch = p[REGION].astype("f")
    color = sum(
        np.abs(warp(im, uv + u) - patch).mean(2)
        for im, u in zip(images, motion, strict=True)
    )
    gray = cv2.cvtColor(patch, cv2.COLOR_RGB2GRAY)
    edge = np.hypot(cv2.Sobel(gray, -1, 1, 0), cv2.Sobel(gray, -1, 0, 1))
    conf = np.exp(
        -color / 60 - (error / 6) ** 2 - (np.linalg.norm(delta, axis=2) / 5) ** 2
    )
    conf *= np.clip(edge / 100, 0, 1)
    support = blur(conf, 18)
    correction = blur(delta * conf[..., None], 18) / (support[..., None] + 1e-5)
    correction *= np.clip(support / 0.04, 0, 1)[..., None]
    result = p.copy()
    result[REGION] = (
        warp(patch, uv - uv[0, 0] - correction).clip(0, 255).round().astype(np.uint8)
    )
    return result


def align_flank(p, axial, other, flow, uv):

    opposite = other[:, ::-1]
    left, _, right, _ = bounds(opposite)
    offset = reflection_offset(axial)
    disp = flow(p, opposite)
    # Correct the different elevations of the two sides. Keep the plate and
    # wordmark from the original prediction, where reflection reverses the text.
    vertical = np.stack(
        (np.full_like(uv[:, :, 0], -offset), blur(disp[:, :, 1], 12)), 2
    )
    x = (uv[:, :, 0] - (left + right) * 0.5 - offset) / (right - left)
    weight = np.clip((abs(x) - 0.115) / 0.08, 0, 1)[..., None]

    def composite(field):
        side = warp(opposite, uv + field)
        return np.rint(p[REGION] * (1 - weight) + side * weight).astype(np.uint8)

    result = p.copy()
    result[REGION] = cv2.addWeighted(
        composite(vertical), 0.65, composite(blur(disp, 9)), 0.35, 0
    )
    return result


def contact(track, frame):
    """Fit an orthographic orbit to the training landmarks, wrapping 35 to -1."""

    def design(numbers):
        a = np.deg2rad((numbers - 5) * 10)
        return np.stack([np.ones_like(a), np.cos(a), np.sin(a)], -1)

    points = np.asarray(track)
    indices = (points[:, 0] + 13) % 36 - 13
    return (
        design(frame) @ np.linalg.lstsq(design(indices), points[:, 1:], rcond=None)[0]
    )


def far_tires(p, frame, grid):
    # Project the lower arcs of 56 px radius far wheels behind the near wheels.
    x, y = grid.transpose(2, 0, 1)
    result = p.astype("f")
    for track in FAR:
        cx, cy = contact(track, frame)
        dy = y - cy + 56
        radius = np.hypot(x - cx, dy)
        mask = np.clip(56.5 - radius, 0, 1) * np.clip((dy - 56 * 0.48) / 6, 0, 1)
        for front in NEAR:
            nx, ny = contact(front, frame)
            mask *= np.clip((np.hypot(x - nx, y - ny + 61) - 62) / 4, 0, 1)
        rubber = 12 + 4 * np.clip((radius - 50) / 4, 0, 1)
        result += mask[..., None] * (np.minimum(result, rubber[..., None]) - result)
    return result.round().astype(np.uint8)


def side_profile(p, images, frame, grid):
    """Limit the side correction to the body ends and contact plane."""
    x, y = grid.transpose(2, 0, 1)
    boxes = [bounds(im) for im in images]
    a, b, c, d = [box[3] for box in boxes]
    if (b - a) * (c - b) > 0 and (d - c) * (c - b) > 0:
        # If motion is monotone, extrapolate both tangents toward the center.
        lo, hi = sorted([2 * b - a, 2 * c - d])
        _, top, _, bottom = bounds(p)
        if not lo <= bottom <= hi:
            stretch = (lo + hi) / 2 - bottom
            v = y - np.clip((y - top) / (bottom - top), 0, 1) * stretch
            p = warp(p, np.stack([x, v], -1))
    if abs(frame - 5) <= 3:
        p = far_tires(p, frame, grid)

    def edges(im):
        mask = im.min(2) < 190
        return np.stack(
            [mask.argmax(1), im.shape[1] - mask[:, ::-1].argmax(1) - 1]
        ).astype(float)

    _, t, _, bt = bounds(p)
    observed = edges(p)
    profiles = []
    for im, (_, top, _, bottom) in zip(images, boxes, strict=True):
        mapped = (y[:, 0] - t) * (bottom - top) / (bt - t) + top
        profiles.append(
            np.array([np.interp(mapped, y[:, 0], row) for row in edges(im)])
        )
    a, b, c, d = profiles
    delta = (4 * (b + c) - a - d) / 6 - observed
    dx = np.zeros_like(x)
    for i, err in enumerate(delta):
        valid = (
            (abs(err) < 18)
            & (abs(b[i] - c[i]) < 86)
            & (y[:, 0] > t + 20)
            & (y[:, 0] < bt - 15)
        )
        avg = gaussian_filter1d(err * valid, 6) / (
            gaussian_filter1d(valid.astype(float), 6) + 0.25
        )
        dx += (
            avg[:, None] * np.clip(1 - abs(x - observed[i, :, None]) / 50, 0, 1) ** 1.5
        )
    return warp(p, np.stack((x - dx, y), -1))


def refine(frame, p, photos, flow):
    if (
        p.shape != (652, 1160, 3)
        or set(photos) != set(inputs(frame))
        or any(i % 3 == 0 for i in photos)
    ):
        raise ValueError("Expected native training images for motion refinement")
    y, x = np.mgrid[:652, :1160].astype("f")
    grid = np.stack((x, y), -1)
    distance = axis_distance(frame)
    if abs(distance) == 1:
        return align_flank(
            p,
            photos[frame - distance],
            photos[frame - 2 * distance],
            flow,
            grid[REGION],
        )
    images = [photos[(frame + i - 1) % 36 + 1] for i in [-2, -1, 1, 2]]
    p = four_view_drift(p, images, flow, grid[REGION])
    return side_profile(p, images, frame, grid) if abs(distance) >= 6 else p


def complete_edges(rgb, initial, stereo):
    """Blend calibrated depth samples only where motion lost exterior detail."""
    distance = cv2.distanceTransform(
        (rgb.min(2) >= 245).astype(np.uint8), cv2.DIST_L2, 5
    )
    # Require independent support from the plane sweep. Give it more weight
    # where the initial neural prediction also placed a surface.
    outside = ~texture_mask(Image.fromarray(rgb))
    confidence = 0.16 + 0.14 * (initial.min(2) < 238)
    weight = (
        np.clip((7 - distance) / 5, 0, 1) * confidence * (stereo.min(2) < 235) * outside
    )
    return np.rint(rgb + (stereo.astype("f") - rgb) * weight[..., None]).astype(
        np.uint8
    )
