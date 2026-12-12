"""Sparse bundle adjustment of 3D feature tracks and turntable parameters."""

import numpy as np
from feature_tracks import frames
from orbit_refinement import error, triangulate
from part_geometry import LANDMARK_VIEWS, camera, centers, project
from refine_photometric import TRAIN
from scipy.sparse import coo_matrix
from scipy.sparse.linalg import spsolve


def projection(f, x):
    if f in TRAIN:
        pitch, yaw, dx, dy = x[9:].reshape(4, -1)[:, TRAIN.index(f)]
    else:
        a, b, c, d = x[9:].reshape(4, -1)[:, [TRAIN.index(i) for i in frames(f)[:4]]].T
        pitch, yaw, dx, dy = (4 * (b + c) - a - d) / 6
    M = camera(f + yaw / 10, x, pitch)
    M[:2] += np.array([dx, dy])[:, None] * M[2]
    return M


def matrices(x):
    m = np.zeros((37, 3, 4))
    m[TRAIN] = [projection(f, x) for f in TRAIN]
    return m


def tracks(matches, m):
    if not np.isin(matches[:, :2], TRAIN).all():
        raise ValueError("Non-training track")
    a, b = matches[:, :2].astype(int).T
    X = triangulate(m[a], m[b], matches[:, 2:4], matches[:, 4:6])
    q = np.linalg.norm(error(X, m, matches), axis=1)
    valid = np.where(
        (np.abs(X - [0, 0, 0.4]) < [2.33, 1.03, 0.92]).all(1) & (q < 1.35)
    )[0]
    # Merge matched keypoints only when they form a consistent multi-view track.
    groups = {}
    for i in valid[q[valid].argsort()]:
        f, g, u, v, s, t = matches[i]
        j = (int(f), u, v)
        k = (int(g), s, t)
        one = groups.get(j, {j})
        two = groups.get(k, {k})
        merged = one | two
        if len({p[0] for p in merged}) != len(merged):
            continue
        for key in merged:
            groups[key] = merged
    ids = []
    points = []
    uv = []
    cameras = []
    for key, group in groups.items():
        if key != min(group) or len(group) < 3:
            continue
        vec = np.array(sorted(group))
        cams = vec[:, 0].astype(int)
        pixels = vec[:, 1:]
        A = (m[cams, :2] - pixels[:, :, None] * m[cams, 2:3]).reshape(-1, 4)
        p = np.linalg.lstsq(A[:, :3], -A[:, 3], rcond=None)[0]
        h = m[cams] @ np.r_[p, 1]
        if np.max(np.linalg.norm(h[:, :2] / h[:, 2:] - pixels, axis=1)) > 2:
            continue
        ids.extend([len(points)] * len(group))
        points.append(p)
        uv.extend(pixels)
        cameras.extend(cams)
    if set(cameras) != set(TRAIN):
        raise ValueError("Insufficient training coverage")
    return np.array(points), np.array(ids), np.array(cameras), np.array(uv)


def solve(matches, initial, wheels):
    x0 = np.r_[initial, np.zeros(72)]
    X, ids, cams, uv = tracks(matches, matrices(x0))
    std = np.r_[
        [85, 0.45, 0.01, 0.15, 0.0006, 0.012, 0.002, 2, 24],
        np.repeat([0.30, 0.12, 0.55, 0.55], 24),
    ]
    scale = 0.22

    def evaluate(x, P):
        m = matrices(x)
        h = (m[cams, :, :3] @ P[ids, :, None])[:, :, 0] + m[cams, :, 3]
        pos = h[:, :2] / h[:, 2:]
        wh = np.array(
            [project(m[f], centers(x, f)) - wheels[f] for f in LANDMARK_VIEWS]
        )
        return np.r_[(pos - uv).ravel(), wh.ravel(), scale * (x - x0) / std], (
            m[cams, :2, :3] - pos[:, :, None] * m[cams, 2:3, :3]
        ) / h[:, 2:, None]

    n = uv.size
    start = n + 4 * len(LANDMARK_VIEWS)

    def weight(r):
        return np.r_[
            1 / (1 + (r[:n] / 0.46) ** 2),
            2 / (1 + (r[n:start] / 1.0) ** 2),
            np.ones(len(x0)),
        ]

    def loss(r):
        return (
            0.46**2 * np.log1p((r[:n] / 0.46) ** 2).sum()
            + 2 * np.log1p(r[n:start] ** 2).sum()
            + np.sum(r[start:] ** 2)
        )

    x = x0.copy()
    first, _ = evaluate(x, X)
    history = [float(loss(first))]
    for iteration in range(15):
        r, J = evaluate(x, X)
        h = 1e-6
        dense = np.stack(
            [(evaluate(x + v, X)[0] - r) / h for v in h * np.eye(len(x))], axis=1
        )
        a, b = np.nonzero(dense)
        row = np.r_[a, np.repeat(np.arange(n), 3)]
        col = np.r_[b, len(x) + (np.repeat(ids, 2)[:, None] * 3 + np.arange(3)).ravel()]
        jac = coo_matrix(
            (np.r_[dense[a, b], J.ravel()], (row, col)), shape=(len(r), len(x) + X.size)
        ).tocsr()
        w = weight(r)
        lhs = jac.T @ jac.multiply(w[:, None])
        update = spsolve(lhs.tocsc(), -jac.T @ (w * r))
        if not np.isfinite(update).all():
            raise ValueError("Singular bundle")
        for step in [1, 0.5, 0.25, 0.125]:
            trial = x + step * update[: len(x)]
            Y = X + step * update[len(x) :].reshape(X.shape)
            cost = float(loss(evaluate(trial, Y)[0]))
            if cost < history[-1]:
                x, X = trial, Y
                history.append(cost)
                break
        else:
            break
        if history[-2] - cost < 1e-6 * cost:
            break

    def stats(res):
        d = np.linalg.norm(res[:n].reshape(-1, 2), axis=1)
        wh = np.linalg.norm(res[n:start].reshape(-1, 2), axis=1)
        return dict(
            median_px=float(np.median(d)),
            mean_px=float(d.mean()),
            wheel_mean_px=float(wh.mean()),
            wheel_max_px=float(wh.max()),
        )

    return (
        x,
        X,
        dict(
            points=len(X),
            observations=len(ids),
            before=stats(first),
            after=stats(evaluate(x, X)[0]),
            objective=history,
        ),
    )
