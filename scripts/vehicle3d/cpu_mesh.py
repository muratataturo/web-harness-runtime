"""Fit a single surface and a static studio appearance to the 24 training cameras."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from orbit_refinement import SCALE
from part_geometry import project, windows
from scipy.ndimage import gaussian_filter, map_coordinates
from scipy.sparse import coo_matrix
from scipy.spatial import cKDTree


def smooth_matrix(v, t):
    i, j = t.ravel(), t[:, [1, 2, 0]].ravel()
    a = coo_matrix((np.ones(len(i), "f"), (i, j)), shape=(len(v), len(v))).tocsr()
    a = a + a.T
    a.setdiag(3)
    return a.multiply(1 / np.asarray(a.sum(1))).tocsr()


def normals(v, t):
    a, b, c = v[t].transpose(1, 0, 2)
    norm = np.zeros_like(v)
    cross = np.cross(b - a, c - a)
    for i in t.T:
        np.add.at(norm, i, cross)
    if (norm * (v - v.mean(0))).sum() < 0:
        norm *= -1
    return norm / np.maximum(np.linalg.norm(norm, axis=1, keepdims=True), 1e-10)


def visibility(v, n, m):
    u, w = project(m, v).round().astype("i").T
    if np.any((u < 0) | (u >= 1160) | (w < 0) | (w >= 652)):
        raise ValueError("Body leaves a training camera frame")
    depth = (v @ m[2, :3] + m[2, 3]).astype("f")
    front = np.full((652, 1160), 1000.0, "f")
    np.minimum.at(front, (w, u), depth)
    gap = depth - cv2.erode(front, np.ones((5, 5), "uint8"))[w, u]
    ray = -np.linalg.solve(m[:, :3], m[:, 3]) - v
    cosine = (ray * n).sum(1) / np.linalg.norm(ray, axis=1)
    return (cosine - 2 * np.maximum(gap - 0.027, 0)).astype("f")


def lookup(photo, uv):
    if not len(uv):
        return np.empty((0, 3), dtype="f")
    p = ((uv + 0.5) * SCALE - 0.5).astype("f")
    # OpenCV limits the number of rows in a remap to 32766.
    return np.vstack(
        [
            cv2.remap(photo, part[:, None], None, cv2.INTER_LINEAR)[:, 0]
            for part in np.array_split(p, 1 + len(p) // 24000)
        ]
    ).astype("f")


def fit(v, t, photos, x):
    if set(photos) != set(TRAIN):
        raise ValueError("Training images required")
    mats = {f: projection(f, x).astype("f") for f in TRAIN}
    A = smooth_matrix(v, t)
    n = normals(v, t)
    for _ in range(7):
        n = A @ n
    # Choose nearby cameras on the basis of visibility, before matching.
    vis = np.stack([visibility(v, n, m) for m in mats.values()])
    best = np.argsort(-vis, axis=0)[:5]
    rays = []
    for j, (f, m) in enumerate(mats.items()):
        rank, i = np.where(best == j)
        a = v[i] @ m[:, :3].T + m[:, 3]
        b = n[i] @ m[:, :3].T
        rays.append((a, b, rank, i, photos[f]))
    weighted = np.take_along_axis(vis, best, axis=0)
    w = np.clip(weighted / 0.45, 0, 1)
    colors = np.empty((5, len(v), 3), "f")
    offsets = np.arange(-0.10, 0.016, 0.004, dtype="f")
    cost = []
    for dz in offsets:
        for a, b, rank, i, photo in rays:
            q = a + dz * b
            colors[rank, i] = lookup(photo, q[:, :2] / q[:, 2:])
        mean = np.sum(colors * w[:, :, None], axis=0) / (1e-6 + w.sum(0)[:, None])
        err = np.minimum(abs(colors - mean).mean(2), 32)
        loss = (w * err).sum(0) / (1e-5 + w.sum(0))
        for _ in range(4):
            loss = A @ loss
        cost.append(loss)
    loss = np.array(cost)
    d = offsets[np.argmin(loss + np.abs(offsets[:, None]) * 7, axis=0)]
    confidence = np.clip((np.mean(loss, 0) - loss.min(0)) / 5, 0.02, 1) * np.clip(
        weighted[2], 0, 1
    )
    u = np.column_stack([d * confidence, confidence])
    for _ in range(18):
        u = A @ u
    disp = u[:, 0] / (0.04 + u[:, 1])
    return disp[:, None] * n


def deform(v, t, d):
    """Regularize in space so even very short marching cubes edges move together."""
    a, b, c = v.T
    w = np.clip((c + 0.15) * 6, 0, 1) * np.clip((1.15 - c) * 6, 0, 1)
    w *= np.clip((np.hypot(abs(a) - 1.327, np.maximum(c, 0)) - 0.35) * 10, 0, 1)
    w *= np.clip((0.98 - abs(b)) * 10, 0, 1)
    w *= np.clip((2.23 - abs(a)) * 12, 0, 1)
    target = d * w[:, None] * 0.9
    coords = (v - v.min(0)) / 0.022 + 5
    shape = tuple(np.ceil(coords.max(0)).astype(int) + 6)
    idx = np.ravel_multi_index(tuple(coords.round().astype(int).T), shape)
    weights = np.ones(len(v), "f")

    def face_vectors(points):
        p, q, r = points[t].transpose(1, 0, 2)
        return np.cross(q - p, r - p)

    def average(values):
        field = np.bincount(idx, weights=values, minlength=np.prod(shape)).reshape(
            shape
        )
        return gaussian_filter(field, 1.65)

    denominator = average(np.ones(len(v))) + 0.015
    before = face_vectors(v)
    # Dampen updates around triangles that invert or collapse in projection
    # onto their original tangent plane.
    for _ in range(12):
        delta = np.array(
            [
                map_coordinates(average(ch * weights) / denominator, coords.T, order=1)
                for ch in target.T
            ]
        ).T
        refined = (v + delta).astype("f")

        bad = (face_vectors(refined) * before).sum(1) < 0.25 * (before**2).sum(1)
        if not bad.any():
            return refined
        dist = cKDTree(v[np.unique(t[bad])]).query(v)[0]
        weights *= np.clip(0.45 + dist / 0.18, 0.45, 1.0)
    raise ValueError("Triangle inversion")


def pigment(v, t, photos, x, n):
    A = smooth_matrix(v, t)
    for _ in range(5):
        n = A @ n
    mats = {f: projection(f, x).astype("f") for f in TRAIN}
    vis = np.stack([visibility(v, n, m) for m in mats.values()])
    best = vis.max(0)
    total = np.zeros((len(v), 1), "f")
    rgb = np.zeros_like(v)
    for score, (f, m) in zip(vis, mats.items()):
        i = np.where(score >= best - 0.23)[0]
        p = lookup(photos[f], project(m, v[i]))
        w = np.exp(19 * (score[i] - best[i])) * np.clip((255 - p.min(1)) / 20, 0.001, 1)
        rgb[i] += p * w[:, None]
        total[i] += w[:, None]
    rgb /= total
    return np.clip(rgb + 0.28 * (rgb - A @ rgb), 0, 255)


def refine_body(v, t, photos, x):
    # The original hull supplies stable view weights near the wheel openings.
    n = normals(v, t)
    # Do not pull the fitted door profile back onto the mirror silhouette.
    a, b, c = v.T
    panel = (
        np.clip((abs(b) - 0.52) * 7, 0, 1)
        * np.clip((c - 0.18) * 4, 0, 1)
        * np.clip((1.17 - c) * 8, 0, 1)
        * np.clip((1.8 - abs(a)) * 4, 0, 1)
    )
    refined = deform(v, t, fit(v, t, photos, x) * (1 - 0.8 * panel[:, None]))
    rgb = pigment(refined, t, photos, x, n)
    a, b, c = refined.T
    near = np.hypot(abs(a) - x[4], np.maximum(c, 0)) < 0.365
    rgb[(near & (abs(b) < 0.86)) | (c < -0.14)] = [20, 20, 20]
    return refined, windshield(refined, rgb, photos, x)


def contact_shadow(photos, x):
    # Project a 1 cm floor grid into each training photo. Use a quantile-based
    # intensity estimate to suppress the tires and body occluding the floor.
    if set(photos) != set(TRAIN):
        raise ValueError("Expected only training photos")
    u, v = np.meshgrid(np.linspace(-3.2, 3.2, 641), np.linspace(-1.8, 1.8, 361))
    p = np.stack([u, v, np.full_like(v, -0.345)], 2)
    samples = []
    for f in TRAIN:
        uv = project(projection(f, x), p).astype("f")
        rgb = np.asarray(photos[f])
        samples.append(
            cv2.remap(
                rgb, uv, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE
            ).mean(2)
        )
    floor = np.quantile(samples, 0.68, axis=0).astype("f")
    return cv2.GaussianBlur(floor, (0, 0), 2.5).round().astype("uint8")


def windshield(v, rgb, photos, x):
    # Use a stable frontal view for the cabin and suppress view-specific
    # highlights with the median of three training observations.
    if set(photos) != set(TRAIN):
        raise ValueError("Expected training views for the windshield")
    axis = 32
    m = projection(axis, x)
    mask = np.zeros((652, 1160), "uint8")
    cv2.fillConvexPoly(mask, project(m, np.array(windows()[4])).round().astype("i"), 1)
    distance = cv2.distanceTransform(mask, cv2.DIST_L2, 5) - cv2.distanceTransform(
        1 - mask, cv2.DIST_L2, 5
    )
    uv = project(m, v).round().astype("i")
    d = distance[uv[:, 1], uv[:, 0]]
    w = np.clip((d + 4) / 8, 0, 1) * (v[:, 0] > 0.26)
    i = np.nonzero(w > 0)[0]
    values = np.stack(
        [lookup(photos[f], project(projection(f, x), v[i])) for f in (31, 32, 34)]
    )
    target = 0.62 * values[1] + 0.38 * np.median(values, axis=0)
    rgb[i] += 0.85 * w[i, None] * (target - rgb[i])
    return rgb
