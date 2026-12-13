"""Reconstruct the outer mirror from dark housings on the training turntable."""

import cv2
import numpy as np
from cpu_bake import raster
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE, avg, cost1
from panel_optics import sample
from part_geometry import blur, project, side
from scipy.ndimage import gaussian_filter


def carve(photos, x):
    """Intersect signed mask distances allowing two outlier views."""
    if set(photos) != set(TRAIN):
        raise ValueError("Expected 24 training mirrors")

    def axis(a, b):
        return np.arange(a, b, 0.003, dtype="f")

    xyz = np.stack(
        np.meshgrid(axis(0.35, 0.72), axis(0.735, 1.1), axis(0.66, 0.905)), 3
    )
    pts = xyz.reshape(-1, 3)
    X, Y, Z = pts.T
    # prior envelope allowing the support
    prior = np.minimum(
        np.sqrt(
            ((X - 0.53) / 0.14) ** 2
            + ((Y - 0.934) / 0.15) ** 2
            + ((Z - 0.80) / 0.088) ** 2
        ),
        np.sqrt(
            ((X - 0.565) / 0.108) ** 2
            + ((Y - 0.832) / 0.135) ** 2
            + ((Z - 0.736) / 0.056) ** 2
        ),
    )
    valid = prior < 1.28
    v = pts[valid]
    best = np.full(len(v), 50, "f")
    second = best.copy()
    third = best.copy()
    for i in TRAIN:
        s = side(i)
        if projection(i, x)[2, 0] > 0.83:
            continue
        gray = photos[i].mean(2).astype("f")
        cutoff = 85 if projection(i, x)[2, 0] < 0.63 else 182
        m = (gray < cutoff).astype("uint8")
        m = cv2.morphologyEx(
            m, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9))
        )
        dist = cv2.distanceTransform(m, cv2.DIST_L2, 5) - cv2.distanceTransform(
            1 - m, cv2.DIST_L2, 5
        )
        uv = (project(projection(i, x), v * [1, s, 1]) + 0.5) * SCALE - 0.5
        u, w = uv.round().astype(int).T
        score = dist[w, u]
        third = np.minimum(third, np.maximum(second, score))
        second = np.minimum(second, np.maximum(best, score))
        best = np.minimum(best, score)
    a = np.full(len(pts), -14, "f")
    a[valid] = np.minimum(
        (1.25 - prior[valid]) * 35, 0.20 * best + 0.40 * second + 0.40 * third
    )
    field = gaussian_filter(a.reshape(xyz.shape[:3]), 1.4)
    from skimage.measure import marching_cubes

    v, t, _, _ = marching_cubes(field, -0.4)
    v = v[:, [1, 0, 2]] * 0.003 + [0.35, 0.735, 0.66]
    return v, t


def reflect(i, s, x):
    return projection(i, x) @ np.diag([1, side(i) * s, 1, 1])


def composite(result, f, x, vertices, faces, photos):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected training views")
    s = side(f)
    m = turning_pose(f, x)
    v = vertices * [1, s, 1]
    p, t, w = raster(v, faces, m)
    q = (v[t] * w[:, :, None]).sum(1)
    u, y = p % 1160, p // 1160
    l, h = u.min() - 6, y.min() - 6
    size = (int(y.max() - h + 7), int(u.max() - l + 7))
    mask = np.zeros(size, "f")
    mask[y - h, u - l] = 1

    # use also another view at similar angle to normal
    angles = []
    for i in TRAIN:
        b = reflect(i, s, x)
        angles.append((np.linalg.norm(b[2, :3] - m[2, :3]), i))
    ids = [i for _, i in sorted(angles)[:3]]
    colors = []
    for i in ids:
        c = sample(photos[i], project(reflect(i, s, x), q).reshape(-1, 1, 2))[:, 0]
        colors.append(c)
    colors = np.stack(colors)
    rgb = np.zeros((*size, 3), "f")
    rgb[y - h, u - l] = np.median(colors, 0)
    a = blur(mask, 0.6)
    color = blur(rgb, 0.6) / np.maximum(a[:, :, None], 1e-5)
    patch = result[h : h + size[0], l : l + size[1]]
    # Distrust small deviations from the prior, especially near the support.
    weight = a * np.clip((avg(cost1(color - patch) * a, 9) - 4) / 24, 0, 1)
    patch += (0.70 * weight)[:, :, None] * (color - patch)
    return {"mirror_origin": [l, h], "mirror_weight": weight, "mirror_sources": ids}
