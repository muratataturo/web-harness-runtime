"""Fit an approximate through-window brightness field on CPU.

The six planes bound the front cabin in the axle coordinate system. Each
view ray has two window coordinates plus thirty samples in the cabin.
"""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from novel_view import axis_distance
from part_geometry import blur, grid, project, rays, side, windows
from scipy.sparse import csr_matrix, hstack
from scipy.special import expit

PLANES = np.array(
    [
        [0, -1, 0.32, 1.014],
        [0, 1, 0.32, 1.014],
        [0.45, 0, 1, 1.226],
        [0, 0, 1, 1.1],
        [0, 0, -1, -0.71],
        [-1, 0, 0, 0.228],
    ]
)


def chord(eye, directions):
    """Entry and exit positions of rays through a convex volume."""
    normals = PLANES[:, :3]
    dots = directions @ normals.T
    distance = PLANES[:, 3] - normals @ eye
    parallel = abs(dots) < 1e-10
    t = distance / np.where(parallel, 1, dots)
    lower = np.where((dots < 0) & ~parallel, t, -np.inf)
    upper = np.where((dots > 0) & ~parallel, t, np.inf)
    enter = lower.argmax(-1)
    leave = upper.argmin(-1)
    z0 = lower.max(-1)
    z1 = upper.min(-1)
    valid = (
        (z1 > z0)
        & (z0 > 0)
        & (enter < 3)
        & (leave < 3)
        & ~(parallel & (distance < 0)).any(-1)
    )
    return valid, enter, leave, z0, z1


def observations(f, x):
    m = projection(f, x) if f in TRAIN else turning_pose(f, x)
    mask = np.zeros((652, 1160), "uint8")
    ids = [0 if side(f) > 0 else 2]
    if -m[2, 0] > 0.27:
        ids.append(4)
    for k in ids:
        outline = project(m, np.array(windows()[k])).round().astype("i")
        cv2.fillConvexPoly(mask, outline, 1)
    u, v, w, h = cv2.boundingRect(mask)
    crop = np.s_[v : v + h, u : u + w]
    eye, ray = rays(m, grid(u, v, w, h))
    valid, a, b, near, far = chord(eye, ray)
    sel = valid & (mask[crop] > 0)
    p = eye + near[sel, None] * ray[sel]
    q = eye + far[sel, None] * ray[sel]
    obs = np.column_stack([p, q, a[sel] == 2, b[sel] == 2]).astype("f")
    return crop, sel, obs


def aperture(points, front, resolution):
    """Bilinear coordinates on a side or front window, shared by reflection."""
    X, Y, Z = points.T
    u = (np.where(front, Y, X) + 1.1) * resolution
    v = (np.where(front, X, Z) - 0.1) * resolution
    width = int(resolution * 2.3)
    i, j = np.floor(u).astype(int), np.floor(v).astype(int)
    if (
        (i < 0).any()
        or (j < 0).any()
        or (i + 1 >= width).any()
        or (j + 1 >= width).any()
    ):
        raise ValueError("Ray outside window grid")
    du, dv = u - i, v - j
    origin = i + width * j + width * width * front.astype(int)
    index = origin[:, None] + [0, 1, width, width + 1]
    weights = np.stack([(1 - du) * (1 - dv), du * (1 - dv), (1 - du) * dv, du * dv], 1)
    return csr_matrix(
        (
            weights.ravel().astype("f"),
            index.ravel(),
            np.arange(0, len(points) * 4 + 1, 4),
        ),
        shape=(len(points), 2 * width * width),
    )


def features(obs, cells, resolution):
    p, q = obs[:, :3], obs[:, 3:6]
    samples = []
    for t in np.linspace(0.03, 0.97, 30):
        X, Y, Z = ((1 - t) * p + t * q).T
        i = np.rint((X + 0.4) * cells).astype("i")
        j = np.rint(abs(Y) * cells).astype("i")
        k = np.rint((Z - 0.6) * cells).astype("i")
        samples.append(i + j * 2 * cells + k * 3 * cells * cells)
    index = np.stack(samples, 1)
    weights = np.broadcast_to(np.linalg.norm(p - q, axis=1)[:, None], index.shape)
    volume = csr_matrix(
        (
            weights.ravel().astype("f") * 0.10,
            index.ravel(),
            np.arange(0, len(obs) * 30 + 1, 30),
        ),
        shape=(len(obs), 3 * cells**3),
    )
    return hstack(
        [
            aperture(p, obs[:, 6], resolution),
            aperture(q, obs[:, 7], resolution),
            volume,
        ],
        format="csr",
    )


def solve(obs, y, cells, resolution):
    """Regularized logistic fit, using brightness as a soft transmission label."""
    A = features(obs, cells, resolution)
    AT = A.T.tocsr()
    target = np.clip((y - 107) / 72, 0, 1)
    reg = np.full(A.shape[1], 0.22, "f")
    reg[-3 * cells**3 :] = 0.65
    scale = AT @ (A @ np.ones(A.shape[1], "f"))
    w = np.zeros(A.shape[1], "f")
    velocity = w.copy()
    for _ in range(95):
        error = expit(A @ w + 3) - target
        velocity = 0.62 * velocity + (AT @ error + reg * w) / (0.3 * scale + reg)
        w = np.clip(w - 1.35 * velocity, -10, 0.2)
    return w


def predict(obs, model):
    cells, resolution, w = model
    return 72 + 133 * expit(features(obs, cells, resolution) @ w + 3)


def calibrate(photos, x):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected only training views")
    rows = []
    for f in TRAIN:
        crop, sel, obs = observations(f, x)
        rows.append((obs, np.asarray(photos[f])[crop][sel].mean(1).astype("f")))

    def stack(group):
        return [np.concatenate(a) for a in zip(*group, strict=True)]

    trials = []
    for cells, resolution in [(12, 30), (16, 45), (22, 65), (28, 80)]:
        errors = []
        for fold in (0, 1):
            obs, y = stack(rows[fold::2])
            test, label = stack(rows[1 - fold :: 2])
            weights = solve(obs, y, cells, resolution)
            errors.append(np.abs(predict(test, (cells, resolution, weights)) - label))
        trials.append(
            {
                "cells": cells,
                "resolution": resolution,
                "mae": float(np.concatenate(errors).mean()),
            }
        )
    # Use the coarsest grid within one grey level of the cross-validation minimum.
    threshold = min(t["mae"] for t in trials) + 1
    best = next(t for t in trials if t["mae"] <= threshold)
    params = (best["cells"], best["resolution"])
    return (*params, solve(*stack(rows), *params)), {"selected": best, "trials": trials}


def composite(result, f, x, model):
    # At an end-on view the interior is almost fully occluded.
    if abs(axis_distance(f)) <= 1:
        return {}
    crop, valid, obs = observations(f, x)
    if not len(obs):
        return {}
    estimate = np.zeros(valid.shape, "f")
    estimate[valid] = predict(obs, model)
    patch = result[crop]
    mask = valid.astype("f")
    # Retain fine details. Apply only a low-frequency brightness correction.
    delta = blur((estimate - patch.mean(2)) * mask, 1.8) / np.maximum(
        0.001, blur(mask, 1.8)
    )
    weight = blur(mask, 1.4) * np.clip((abs(delta) - 15) / 38, 0, 1)
    patch += 0.42 * (delta * weight)[:, :, None]
    return {
        "cabin_origin": [crop[1].start, crop[0].start],
        "cabin_light": estimate,
        "cabin_weight": weight,
    }
