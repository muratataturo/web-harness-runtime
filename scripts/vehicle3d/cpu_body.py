"""Carve the body with calibrated silhouettes and cut the wheel wells."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from novel_view import warp
from orbit_refinement import SCALE
from part_geometry import LANDMARK_VIEWS, grid, obliquity, project, side
from scipy import ndimage
from scipy.interpolate import PchipInterpolator
from skimage.measure import marching_cubes


def foreground(image):
    rgb = np.asarray(image.convert("RGB"))
    # Separate the light paint and dark glass from the studio background.
    mask = (rgb.min(2) < 243).astype("uint8")
    mask = cv2.morphologyEx(
        mask, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))
    )
    count, labels, stats, _ = cv2.connectedComponentsWithStats(mask)
    if count < 2:
        raise ValueError("No body silhouette")
    return ndimage.binary_fill_holes(labels == (1 + stats[1:, 4].argmax()))


def panel_profile(points):
    """Half widths in metres, regularized with inlier tracks at each height."""
    if points.ndim != 2 or points.shape[1] != 3 or not np.isfinite(points).all():
        raise ValueError("Expected finite panel landmarks")
    z = np.array(
        [0.15, 0.28, 0.40, 0.52, 0.61, 0.68, 0.74, 0.78, 0.85, 0.98, 1.10, 1.17, 1.29]
    )
    w = np.array(
        [
            0.875,
            0.885,
            0.895,
            0.885,
            0.865,
            0.84,
            0.801,
            0.765,
            0.735,
            0.683,
            0.652,
            0.635,
            0.62,
        ]
    )
    for j, h in enumerate(z):
        px, py, pz = points.T
        keep = (abs(px) < 1.35) & (abs(pz - h) < 0.05) & (abs(abs(py) - w[j]) < 0.04)
        if keep.sum() >= 4:
            w[j] = 0.55 * w[j] + 0.45 * np.median(abs(py[keep]))
    return z, w


def panel(X, Y, Z, h, w):
    width = PchipInterpolator(h, w)(np.clip(Z, h[0], h[-1]))
    width += (
        0.021 * np.exp(-(((abs(X) - 1.32) / 0.32) ** 2)) * np.clip((0.8 - Z) * 4, 0, 1)
    )
    fade = np.clip((abs(X) - 1.5) / 0.35, 0, 1)
    width += 0.13 * fade
    width += 0.12 * np.clip((0.33 - Z) * 7, 0, 1)
    # Keep roof rails and edge lip
    width += 0.09 * np.clip((Z - 1.05) * 7, 0, 1)
    cap = np.where(Z < 0.58, 0.91, 1.04) - abs(Y)
    shell = np.minimum(cap, width - abs(Y))
    # Separate mirror envelope and arm, centred around training landmarks.
    y = abs(Y)
    mirror = (
        1
        - np.sqrt(
            ((X - 0.519) / 0.105) ** 2
            + ((y - 0.933) / 0.122) ** 2
            + ((Z - 0.775) / 0.071) ** 2
        )
    ) * 0.09
    arm = (
        1
        - np.sqrt(
            ((X - 0.57) / 0.096) ** 2
            + ((y - 0.812) / 0.145) ** 2
            + ((Z - 0.733) / 0.041) ** 2
        )
    ) * 0.06
    return np.maximum(np.maximum(shell, mirror), arm).astype("f")


def carve(photos, x, step=0.012, *, profile=None):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected all 24 training silhouettes")
    masks = {f: foreground(image).astype("uint8") for f, image in photos.items()}
    maps = {f: projection(f, x).astype("f") for f in TRAIN}
    # Signed distances keep subvoxel information near the outline.
    sdf = {
        f: cv2.distanceTransform(m, cv2.DIST_L2, 5)
        - cv2.distanceTransform(1 - m, cv2.DIST_L2, 5)
        for f, m in masks.items()
    }
    origin = np.array([-2.31, -1.1, -0.39], "f")
    shape = np.ceil(np.array([4.62, 2.20, 1.8]) / step).astype(int)
    volume = np.empty(shape, "f")
    for first in range(0, len(volume), 14):
        block = volume[first : first + 14]
        points = np.indices(block.shape, dtype="f").reshape(3, -1)
        points[0] += first
        points *= step
        points += origin[:, None]
        lo = np.full(points.shape[1], 1e4, "f")
        second = lo.copy()
        for f, M in maps.items():
            u, v, z = M[:, :3] @ points + M[:, 3:]
            a = cv2.remap(
                sdf[f],
                (u / z).reshape(-1, block.shape[-1]),
                (v / z).reshape(-1, block.shape[-1]),
                cv2.INTER_LINEAR,
                borderValue=-100,
            ).ravel()
            second = np.minimum(second, np.maximum(lo, a))
            lo = np.minimum(lo, a)
        X, Y, Z = points
        # Approximate underfloor and arches, removing shadow captured in the silhouettes.
        wheel = np.hypot(abs(X) - x[4], np.maximum(Z, 0))
        clearance = np.maximum(wheel - 0.363, 0.625 - abs(Y))
        floor = Z + 0.154
        envelope = (
            panel(X, Y, Z, *profile)
            if profile is not None
            else np.where(Z < 0.58, 0.91, 1.04) - abs(Y)
        )
        field = np.minimum.reduce([second / 175, clearance, floor, envelope])
        block[:] = field.reshape(block.shape)
    volume = ndimage.gaussian_filter(volume, 1.55)
    labels, _ = ndimage.label(volume > 0)
    main = np.bincount(labels.ravel())[1:].argmax() + 1
    volume[(labels > 0) & (labels != main)] = -step
    verts, faces, _, _ = marching_cubes(volume, 0, gradient_direction="ascent")
    return (verts * step + origin).astype("f"), faces


SIZE = 241
RADIUS = 0.26


def wheel_xyz(sign, axle, x, duv, depth):
    half, width, offset = x[4:7]
    return np.stack(
        [
            axle * half + duv[:, :, 0],
            np.broadcast_to(sign * (width + offset * axle + depth), duv.shape[:2]),
            duv[:, :, 1],
        ],
        axis=2,
    )


def texture(x, photos, sign, axle):
    if set(photos) != set(TRAIN):
        raise ValueError("Invalid rim views")
    uv = grid(0, 0, SIZE, SIZE) * 2 / (SIZE - 1) - 1
    uv[:, :, 1] *= -1
    uv *= RADIUS
    r = np.linalg.norm(uv, axis=2)
    indices = [i for i in LANDMARK_VIEWS if side(i) == sign and obliquity(i) <= 4]
    # Estimate the depth of each radial ring with a robust photometric cost.
    ring = np.clip((r / 0.01).astype(int), 0, 25)
    offsets = np.arange(-0.04, 0.026, 0.0025)

    def colors(depth):
        xyz = wheel_xyz(sign, axle, x, uv, depth)
        return np.stack(
            [
                warp(photos[i], (project(projection(i, x), xyz) + 0.5) * SCALE - 0.5)
                for i in indices
            ]
        ).astype("f")

    loss = []
    for z in offsets:
        a = colors(z)
        diff = np.minimum(abs(a - np.median(a, axis=0)), 35).mean((0, 3))
        loss.append(
            np.bincount(ring.ravel(), weights=diff.ravel()) / np.bincount(ring.ravel())
            + 30 * abs(z)
        )
    loss = np.stack(loss)
    reg = loss.copy()
    prev = []
    penalty = abs(offsets[:, None] - offsets[None, :]) * 75
    for i in range(1, loss.shape[1]):
        c = reg[:, i - 1, None] + penalty
        reg[:, i] += c.min(axis=0)
        prev.append(c.argmin(axis=0))
    path = [reg[:, -1].argmin()]
    for arr in reversed(prev):
        path.append(arr[path[-1]])
    profile = offsets[path[::-1]]
    rgb = colors(profile[ring])
    return profile.astype("f"), np.median(rgb, axis=0).astype("uint8"), indices
