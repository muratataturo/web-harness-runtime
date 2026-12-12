"""Rigid turntable calibration and material reprojection from training photos only.

The first nine parameters have the units and order of part_geometry.camera.
The remaining 24 values are camera elevations (degrees) in TRAIN order.
"""

import cv2
import numpy as np
from dense_motion import REGION
from feature_tracks import frames, native, track
from novel_view import warp
from part_geometry import (
    LANDMARK_VIEWS,
    blur,
    camera,
    centers,
    grid,
    project,
    rays,
    wrap,
)
from refine_photometric import TRAIN
from scipy.optimize import least_squares


def match(images):
    if set(images) != set(TRAIN) or any(
        im.shape != (1114, 1980) for im in images.values()
    ):
        raise ValueError("Expected all 24 full-size training photos")
    sift = cv2.SIFT_create(contrastThreshold=0.012)
    matcher = cv2.BFMatcher(cv2.NORM_L2)
    features = {}
    for f, photo in images.items():
        pts, desc = sift.detectAndCompute(photo, None)
        if desc is None:
            raise ValueError("No features in training photograph")
        uv = (np.array([p.pt for p in pts]) + 0.5) * [1160 / 1980, 652 / 1114] - 0.5
        features[f] = (uv, np.sqrt(desc / (desc.sum(axis=1, keepdims=True) + 1e-7)))
    matches = []
    for f in TRAIN:
        for step in [1, 2, 3, 4]:
            g = wrap(f + step)
            if g not in features:
                continue
            a, u = features[f]
            b, v = features[g]
            pairs = [
                (p.queryIdx, p.trainIdx)
                for p, q in matcher.knnMatch(u, v, k=2)
                if p.distance < 0.8 * q.distance
            ]
            if not pairs:
                continue
            i, j = np.array(pairs).T
            matches.append(
                np.column_stack([np.full(len(i), f), np.full(len(i), g), a[i], b[j]])
            )
    if not matches:
        raise ValueError("No matches")
    return np.vstack(matches)


def triangulate(M, N, u, v):
    def eq(m, p):
        return m[:, :2] - m[:, 2:3] * p[:, :, None]

    A = np.concatenate([eq(M, u), eq(N, v)], axis=1)
    h = A[:, :, :3]
    t = -A[:, :, 3:]
    ht = h.transpose(0, 2, 1)
    return np.linalg.solve(ht @ h, ht @ t)[:, :, 0]


def error(X, mats, match):
    f, g = match[:, :2].astype(int).T
    a, b = match[:, 2:4], match[:, 4:6]

    def residual(M, P):
        h = (M[:, :, :3] @ X[:, :, None])[:, :, 0] + M[:, :, 3]
        return h[:, :2] / h[:, 2:] - P

    return np.column_stack([residual(mats[f], a), residual(mats[g], b)])


def fit(matches, p, e, obs):
    """Robustly minimize Sampson distances across 10 to 40 degree baselines."""
    if not np.isin(matches[:, :2], TRAIN).all() or set(obs) != set(LANDMARK_VIEWS):
        raise ValueError("Unexpected calibration frames")

    def matrices(x):
        allM = np.zeros((37, 3, 4))
        allM[list(TRAIN)] = np.stack(
            [camera(f, x[:9], s) for f, s in zip(TRAIN, x[9:])]
        )
        return allM

    x0 = np.r_[p, [e[f] for f in TRAIN]]
    M = matrices(x0)
    f, g = matches[:, :2].astype(int).T
    points = triangulate(M[f], M[g], matches[:, 2:4], matches[:, 4:6])
    valid = (np.abs(points - [0, 0, 0.4]) < [2.4, 1.12, 1]).all(axis=1) & (
        np.linalg.norm(error(points, M, matches), axis=1) < 4
    )
    data = matches[valid]
    if set(data[:, :2].ravel()) != set(TRAIN):
        raise ValueError("Incomplete camera constraints")
    pairs, index = np.unique(data[:, :2].astype(int), axis=0, return_inverse=True)

    def objectives(x):
        M = matrices(x)
        A, B = M[pairs[:, 0]], M[pairs[:, 1]]
        Ai = np.linalg.inv(A[:, :, :3])
        R = B[:, :, :3] @ Ai
        t = B[:, :, 3] - (R @ A[:, :, 3:])[:, :, 0]
        F = np.cross(t[:, None, :], R.transpose(0, 2, 1)).transpose(0, 2, 1)
        u = np.c_[data[:, 2:4], np.ones(len(data))]
        v = np.c_[data[:, 4:], np.ones(len(data))]
        l = (F[index] @ u[:, :, None])[:, :, 0]
        m = (F[index].transpose(0, 2, 1) @ v[:, :, None])[:, :, 0]
        dist = (l * v).sum(1) / np.sqrt((l[:, :2] ** 2 + m[:, :2] ** 2).sum(1))
        wh = np.stack([project(M[f], centers(x, f)) - obs[f] for f in LANDMARK_VIEWS])
        return np.r_[
            dist,
            2 * wh.ravel(),
            (x - x0)
            / np.r_[[300, 1, 0.05, 0.5, 0.001, 0.025, 0.005, 5, 100], np.ones(24) * 2],
        ]

    fit = least_squares(objectives, x0, loss="cauchy", f_scale=0.34, max_nfev=40)
    x = fit.x
    if not fit.success or not np.isfinite(x).all():
        raise ValueError("Orbit calibration did not converge")
    before, after = [
        float(np.median(abs(objectives(par)[: len(data)]))) for par in (x0, x)
    ]
    if after > before:
        raise ValueError("Orbit calibration degraded")
    wheel = np.stack(
        [
            np.linalg.norm(project(pose(f, x), centers(x, f)) - obs[f], axis=1)
            for f in LANDMARK_VIEWS
        ]
    )
    return x, dict(
        matches=len(data),
        median_before_px=before,
        median_after_px=after,
        wheel_errors_px=wheel.tolist(),
    )


def pose(f, x):
    e = dict(zip(TRAIN, x[9:], strict=True))
    if f not in e:
        a, b, c, d = [e[i] for i in frames(f)[:4]]
        e[f] = (4 * (b + c) - a - d) / 6
    return camera(f, x, e[f])


def align(f, rgb, photos, flow, x):
    if set(photos) != set(frames(f)[:4]) or any(
        im.shape != (1114, 1980, 3) for im in photos.values()
    ):
        raise ValueError("Expected exactly four adjacent training views")
    gray = cv2.cvtColor(rgb, cv2.COLOR_RGB2GRAY)
    corners = cv2.goodFeaturesToTrack(gray, 7000, 0.00005, 2, blockSize=4)
    if corners is None or len(corners) < 10:
        raise ValueError("Missing tracking features")
    pts = corners[:, 0]
    source = cv2.resize(gray, (1980, 1114), interpolation=cv2.INTER_CUBIC)
    ids = frames(f)[:4]
    motion = {i: flow(rgb, native(photos[i])) for i in ids}
    tracks, conf = map(
        np.array,
        zip(
            *[
                track(rgb, source, pts, photos[i], lambda a, b, i=i: motion[i])
                for i in ids
            ]
        ),
    )
    P = pose(f, x)
    vectors = []
    # Start with the bracketing pair. Wider and one-sided baselines get less weight.
    for l, r in ((1, 2), (0, 2), (1, 3), (0, 3), (0, 1), (2, 3)):
        A, B = [np.broadcast_to(pose(ids[k], x), (len(pts), 3, 4)) for k in (l, r)]
        u, v = pts + tracks[l], pts + tracks[r]
        xyz = triangulate(A, B, u, v)

        def proj(M, xyz=xyz):
            h = xyz @ M[:, :3].T + M[:, 3]
            return h[:, :2] / h[:, 2:]

        delta = proj(P) - pts
        error = ((proj(A[0]) - u) ** 2 + (proj(B[0]) - v) ** 2).sum(1)
        q = np.sqrt(conf[l] * conf[r]) * np.exp(-error / 1.3 - (delta**2).sum(1) / 12)
        q *= (np.abs(xyz - [0, 0, 0.4]) < [2.35, 1.08, 0.96]).all(1)
        vectors.append(np.nan_to_num(np.c_[delta, q], nan=0.0, posinf=0.0, neginf=0.0))
    return pts, np.stack(vectors), motion


def displacement(shape, pts, obs, sigma=16):
    delta = obs[:, :, :2]
    w = obs[:, :, 2:]
    weights = w * np.array([1, 0.35, 0.35, 0.1, 0.04, 0.04])[: len(w), None, None]
    a = np.zeros((*shape, 3), np.float32)
    x, y = np.rint(pts).astype(int).T
    a[y, x] = np.concatenate([(delta * weights).sum(0), weights.sum(0)], 1)
    b = blur(a, sigma)
    return b[:, :, :2] / (b[:, :, 2:] + 0.5 / (2 * np.pi * sigma**2))


SCALE = np.float32([1980 / 1160, 1114 / 652])


def center(obs):
    reliable = obs[0, obs[0, :, 2] > 0.4, :2]
    return np.median(reliable, axis=0) if len(reliable) > 10 else np.zeros(2)


def rectify(img, pts, obs):
    a = obs.copy()
    a[:, :, :2] -= center(obs)
    field = displacement(img.shape[:2], pts, a, 12)
    return warp(img, grid(0, 0, img.shape[1], img.shape[0]) - 0.56 * field)


def rays_to(M, N, uv):
    eye, direction = rays(M, uv)
    b = N[:, :3] @ eye + N[:, 3]
    a = direction @ N[:, :3].T
    return a.astype("f"), b.astype("f")


def project_ray(ray, depth):
    a, b = ray
    v = a * depth[..., None] + b
    return v[:, :, :2] / v[:, :, 2:]


def depth_flow(ray, points):
    a, b = ray
    c = points * a[:, :, 2:] - a[:, :, :2]
    d = b[:2] - points * b[2]
    return np.sum(c * d, axis=2) / (np.sum(c * c, axis=2) + 1e-8)


def avg(im, k):
    return cv2.boxFilter(im, -1, (k, k))


def samples(maps, z, imgs):
    return [
        cv2.remap(
            im, (project_ray(m, z) + 0.5) * SCALE - 0.5, None, cv2.INTER_LINEAR
        ).astype("f")
        for im, m in zip(imgs, maps)
    ]


def cost1(d):
    return np.mean(abs(d), axis=2)


def fit_surface(f, x, prior, photos, motion, shift):
    ids = frames(f)[1:3]
    y, xgrid = np.mgrid[REGION].astype("f")
    uv = np.stack([xgrid, y], axis=2)
    M = pose(f, x)
    M[:2] -= shift[:, None] * M[2]
    maps = [rays_to(M, pose(i, x), uv) for i in ids]
    z0, z1 = [depth_flow(m, uv + d) for m, d in zip(maps, motion)]
    # Refine the flow-derived depths over a 40 cm interval at 12.5 mm spacing.
    start = avg(((z0 + z1) / 2).clip(x[1] - 2.4, x[1] + 2.4), 3).astype("f")
    patch = prior[REGION].astype("f")
    best = np.full_like(start, np.inf)
    depth = start.copy()
    for dz in np.arange(-0.20, 0.21, 0.0125, dtype="f"):
        a, b = samples(maps, start + dz, photos)
        err = cost1(a - b) * 0.74 + cost1(0.5 * (a + b) - patch) * 0.6
        loss = avg(err, 5) * 0.72 + avg(err, 13) * 0.28 + abs(dz) * 22
        update = loss < best
        depth[update] = start[update] + dz
        best = np.minimum(loss, best)
    depth = cv2.bilateralFilter(depth, 7, 0.03, 1.8)
    a, b = samples(maps, depth, photos)
    return (a + b) * 0.5, best, depth


def appearance(patch, p, d):
    diff = p - patch
    contrast = avg(cost1(patch - blur(patch, 1.5)), 7)
    err = avg(cost1(diff), 5)
    noise = avg(cost1(diff - blur(diff, 1.2)), 7)
    ratio = noise / (1 + contrast)
    w = (
        0.85
        * np.exp(-(d + err) / 52)
        * np.clip(contrast / 6, 0.05, 1)
        * np.exp(-1.2 * ratio**2)
    )
    return patch + w[:, :, None] * diff


def fascia(M):
    # dense repetitive details across grille and front lamps are ambiguous
    corners = np.array(
        [[x, y, z] for x in (1.76, 2.19) for y in (-0.91, 0.91) for z in (-0.28, 0.66)]
    )
    outline = cv2.convexHull(project(M, corners).round().astype("i"))
    mask = np.zeros((652, 1160), "f")
    cv2.fillConvexPoly(mask, outline, 1)
    return blur(mask[REGION], 7) * np.clip(M[2, 0] * -2 - 0.6, 0, 1)


def synthesize(f, rgb, photos, flow, params):
    pts, obs, motion = align(f, rgb, photos, flow, params)
    shift = center(obs)
    prior = rectify(rgb, pts, obs)
    pair = frames(f)[1:3]
    p, d, z = fit_surface(
        f, params, prior, [photos[i] for i in pair], [motion[i] for i in pair], shift
    )
    patch = prior[REGION].astype("f")
    mask = fascia(pose(f, params))
    modified = appearance(patch, p, d)
    prior[REGION] = np.rint(patch + (1 - mask[:, :, None]) * (modified - patch)).clip(
        0, 255
    )
    return prior, z, shift
