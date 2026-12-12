"""Carve the body with calibrated silhouettes and cut the wheel wells."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from novel_view import warp
from orbit_refinement import SCALE
from part_geometry import LANDMARK_VIEWS, grid, obliquity, project, side
from scipy import ndimage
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


def carve(photos, x, step=0.012):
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
        field = np.minimum.reduce(
            [second / 175, clearance, floor, np.where(Z < 0.58, 0.91, 1.04) - abs(Y)]
        )
        block[:] = field.reshape(block.shape)
    volume = ndimage.gaussian_filter(volume, 1.55)
    labels, _ = ndimage.label(volume > 0)
    main = np.bincount(labels.ravel())[1:].argmax() + 1
    volume[(labels > 0) & (labels != main)] = -step
    verts, faces, _, _ = marching_cubes(volume, 0, gradient_direction="ascent")
    return (verts * step + origin).astype("f"), faces


def bake(vertices, faces, photos, x):
    if set(photos) != set(TRAIN):
        raise ValueError("Invalid paint views")
    norm = np.zeros_like(vertices)
    a, b, c = vertices[faces].transpose(1, 0, 2)
    crosses = np.cross(b - a, c - a)
    for i in range(3):
        np.add.at(norm, faces[:, i], crosses)
    if (norm * (vertices - vertices.mean(0))).sum() < 0:
        norm *= -1
    norm /= np.maximum(1.0e-9, np.linalg.norm(norm, axis=1, keepdims=True))
    total = np.zeros((len(vertices), 1), "f")
    result = np.zeros_like(vertices)
    for f in TRAIN:
        M = projection(f, x)
        uv = project(M, vertices)
        zi = (vertices @ M[2, :3] + M[2, 3]).astype("f")
        xx, yy = np.rint(uv).astype(int).T
        buf = np.full((652, 1160), 1000.0, "f")
        np.minimum.at(buf, (yy, xx), zi)
        front = cv2.erode(buf, np.ones((5, 5), "uint8"))[yy, xx]
        camera = -np.linalg.solve(M[:, :3], M[:, 3])
        ray = camera - vertices
        cosine = (ray * norm).sum(1) / np.linalg.norm(ray, axis=1)
        color = np.empty_like(vertices)
        for i in range(0, len(vertices), 24000):
            unit = slice(i, i + 24000)
            m = ((uv[unit] + 0.5) * SCALE - 0.5).astype("f")
            color[unit] = cv2.remap(photos[f], m[:, None], None, cv2.INTER_LINEAR)[:, 0]
        w = np.exp(17 * (cosine - 1) - np.clip((zi - front - 0.025) * 28, 0, 22))
        w *= np.clip((255.0 - color.min(1)) / 30, 0.0001, 1)
        result += color * w[:, None]
        total += w[:, None]
    return result / np.maximum(total, 1e-18)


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
