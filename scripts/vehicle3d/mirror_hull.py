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


def unoccluded(m, points, body, faces, cache, frame):
    if frame not in cache:
        p, t, w = raster(body, faces, m)
        xyz = (body[t] * w[:, :, None]).sum(1)
        z = np.full(652 * 1160, np.inf, "f")
        z[p] = xyz @ m[2, :3] + m[2, 3]
        cache[frame] = z.reshape(652, 1160)
    u, v = project(m, points).round().astype(int).T
    if min(u.min(), v.min()) < 0 or u.max() >= 1160 or v.max() >= 652:
        raise ValueError("Mirror outside calibrated image")
    depth = points @ m[2, :3] + m[2, 3]
    # Allow the stalk to meet the coarse body hull.
    return cache[frame][v, u] > depth - 0.05


def far_housing(result, f, x, vertices, triangles, photos, body, faces, cache):
    """Reproject the dark housing beyond the windshield, testing both sightlines."""
    if f in TRAIN or set(photos) != set(TRAIN):
        raise ValueError("Expected training photos and an unseen camera")
    m = turning_pose(f, x)
    if m[2, 0] >= -0.65:
        return {}
    s = side(f)
    v = vertices * [1, -s, 1]
    p, t, w = raster(v, triangles, m)
    if not len(p):
        return {}
    q = (v[t] * w[:, :, None]).sum(1)
    valid = unoccluded(m, q, body, faces, {}, f)
    if valid.mean() < 0.1:
        return {}
    q = q[valid]
    u, y = (p[valid] % 1160, p[valid] // 1160)
    ids = [i for i in TRAIN if projection(i, x)[2, 0] < -0.65]
    rgb = np.zeros_like(q)
    support = np.zeros(len(q))
    for i in ids:
        proj = reflect(i, s, x)
        distance = np.linalg.norm(proj[2, :3] - m[2, :3])
        color = sample(photos[i], project(proj, q)[:, None])[:, 0]
        visible = unoccluded(
            projection(i, x), q * [1, side(i) * s, 1], body, faces, cache, i
        )
        # Reflections of the studio and white paint are weak housing evidence.
        weight = visible * np.exp(
            -7 * distance - np.maximum(color.mean(1) - 60, 0) / 22
        )
        support += weight
        rgb += weight[:, None] * color
    left, top = u.min() - 5, y.min() - 5
    patch = result[top : y.max() + 6, left : u.max() + 6]
    indices = (y - top, u - left)
    mask = np.zeros(patch.shape[:2], "f")
    mask[indices] = np.clip(support / 0.22, 0, 1)
    target = patch.copy()
    observed = support > 1e-6
    target[indices] = np.where(
        observed[:, None], rgb / np.maximum(support[:, None], 1e-6), target[indices]
    )
    weight = 0.65 * blur(mask, 0.7)
    patch += weight[:, :, None] * (blur(target, 0.55) - patch)
    return {
        "housing_sources": ids,
        "housing_origin": [left, top],
        "housing_weight": weight,
        "housing_visible": valid.mean(),
    }


def near_finish(image, f, x, vertices, faces, photos):
    """Recover the near housing from two adjacent views and its symmetric counterpart."""
    from part_geometry import grid, obliquity, rays, wrap
    from perimeter import opposite_view
    from scipy.ndimage import distance_transform_edt

    if set(photos) != set(TRAIN):
        raise ValueError("Expected only training views for the near mirror")
    other = opposite_view(f)
    if obliquity(f) < 7:
        return {}
    m = turning_pose(f, x)
    reflected = projection(other, x) @ np.diag([1, -1, 1, 1])
    if abs(np.arcsin(m[2, 2]) - np.arcsin(reflected[2, 2])) > np.deg2rad(3):
        return {}
    v = vertices * [1, side(f), 1]
    p, t, w = raster(v, faces, m)
    if not len(p):
        raise ValueError("Empty mirror projection")
    points = (v[t] * w[:, :, None]).sum(1)
    u, y = p % 1160, p // 1160
    l, h = u.min() - 7, y.min() - 7
    width, height = u.max() - l + 8, y.max() - h + 8
    if min(l, h) < 0 or l + width > 1160 or h + height > 652:
        raise ValueError("Near mirror outside projection")
    mask = np.zeros((height, width), "f")
    depth = np.zeros_like(mask)
    mask[y - h, u - l] = 1
    depth[y - h, u - l] = points @ m[2, :3] + m[2, 3]
    # Extend depth across a narrow antialiasing band at the housing edge.
    ix = distance_transform_edt(mask == 0, return_distances=False, return_indices=True)
    eye, direction = rays(m, grid(l, h, width, height))
    xyz = eye + direction * blur(depth[tuple(ix)], 1.1)[..., None]
    before, after = wrap(f - 1), wrap(f + 1)

    def texture(i, camera):
        return sample(blur(photos[i], 0.72), project(camera, xyz))

    a = texture(before, projection(before, x))
    b = texture(after, projection(after, x))
    opposite = texture(other, reflected)
    patch = image[h : h + height, l : l + width]
    delta = 0.25 * (a + b) + 0.5 * np.median([a, opposite, b], axis=0) - patch
    err = blur(abs(delta).mean(2), 1.5)
    weight = 0.88 * np.exp(-((err / 64) ** 2)) * blur(mask, 1.3)
    patch += weight[..., None] * delta
    return {
        "near_mirror_origin": [l, h],
        "near_mirror_weight": weight,
        "near_mirror_sources": [before, after, other],
    }
