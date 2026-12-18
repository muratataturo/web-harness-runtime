"""Recover the two display plates on the fixed-colour body from training views."""

import cv2
import numpy as np
from cpu_bake import fit
from cpu_bundle import TRAIN, projection
from orbit_refinement import SCALE
from part_geometry import project
from scipy.optimize import least_squares


def detect(image, m, sign):
    """Find the grey display rectangle in a small predicted bumper region."""
    if -sign * m[2, 0] < 0.35:
        return None
    uv = project(m, [sign * 2.12, 0, 0.15 if sign > 0 else 0.37])
    u, v = np.rint((uv + 0.5) * SCALE - 0.5).astype(int)
    crop = image[v - 100 : v + 100, u - 110 : u + 110]
    if crop.shape != (200, 220, 3):
        return None
    gray = (crop.mean(2) > 149) & (crop.astype("f").std(2) < 12)
    contours, _ = cv2.findContours(
        gray.astype("uint8"), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE
    )
    for contour in sorted(contours, key=cv2.contourArea, reverse=True):
        _, _, w, h = cv2.boundingRect(contour)
        if not (36 <= h <= 91 and 18 <= w <= 156 and cv2.contourArea(contour) >= 1160):
            continue
        q = cv2.approxPolyDP(contour, 0.035 * cv2.arcLength(contour, True), True)[:, 0]
        if len(q) != 4 or not cv2.isContourConvex(q):
            continue
        q = (q + [u - 110, v - 100] + np.array([0.5, 0.5])) / SCALE - 0.5
        left, right = q[q[:, 0].argsort()].reshape(2, 2, 2)
        ul, bl = sorted(left, key=lambda p: p[1])
        ur, br = sorted(right, key=lambda p: p[1])
        if min((bl - ul)[1], (br - ur)[1]) >= 24:
            return np.stack([ul, ur, bl, br])
    return None


def corners(sign, params):
    d, z, w, h, slope = params
    y = np.array([w, -w, w, -w]) * (-sign * 0.5)
    dz = np.array([h, h, -h, -h]) * 0.5
    return np.stack([sign * (d + slope * dz), y, z + dz], 1)


def estimate(sign, views):
    """Refit without each detection to screen unstable plane estimates."""
    if not set(views).issubset(TRAIN):
        raise ValueError("Non-training plate observation")
    report = {"frames": list(views), "accepted": False}
    if len(views) < 5:
        return report
    initial = (
        [2.23, 0.25, 0.32, 0.16, 0] if sign == 1 else [2.03, 0.57, 0.32, 0.16, -0.08]
    )

    def residual(i, p):
        camera, obs = views[i]
        return project(camera, corners(sign, p)) - obs

    def solve(omit):
        return least_squares(
            lambda p: np.stack([residual(i, p) for i in views if i != omit]).ravel(),
            initial,
            loss="soft_l1",
            f_scale=0.7,
        ).x

    p = solve(None)
    errors = np.array([np.linalg.norm(residual(i, solve(i)), axis=1) for i in views])
    report.update(
        parameters=p.tolist(),
        omitted_corner_median_px=float(np.median(errors)),
        omitted_corner_max_px=float(errors.max()),
    )
    report["accepted"] = bool(
        np.median(errors) < 2
        and errors.max() < 4
        and np.all(abs(p - initial) < [0.1, 0.07, 0.05, 0.04, 0.25])
    )
    return report


def displacement(vertices, sign, params):
    x, y, z = vertices.T
    d, h, w, t, slope = params
    # Ease out before reaching the frame. The front lip is exposed even in
    # side views. Limit its inward motion to one cell of the carved body.
    r = np.maximum(
        (abs(y) / (0.5 * w) - 0.6) / 0.4, (abs(z - h) / (0.51 * t) - 0.4) / 0.6
    )
    a = (sign * x > 1.8) * np.clip(1 - r, 0, 1)
    delta = sign * (d + slope * (z - h)) - x
    if sign > 0:
        delta = np.maximum(-0.012, delta)
    return a * a * (3 - 2 * a) * delta


def safe_move(v, t, delta):
    local = t[(delta[t] != 0).any(1)]

    def normals(points):
        a, b, c = points[local].transpose(1, 0, 2)
        return np.cross(b - a, c - a)

    old = normals(v)
    norm = (old * old).sum(1)
    for scale in (0.95, 0.75, 0.5, 0.25):
        trial = v.copy()
        trial[:, 0] += scale * delta
        if np.all((normals(trial) * old).sum(1) >= 0.05 * norm):
            return trial, scale
    return v, 0.0


def refine(v, t, rgb, x, photos, full):
    if set(photos) != set(TRAIN) or set(full) != set(TRAIN):
        raise ValueError("Expected only the 24 training views")
    report = {"accepted": False}
    delta = np.zeros(len(v), dtype=float)
    for sign, name in [(-1, "rear"), (1, "front")]:
        views = {}
        for i in TRAIN:
            m = projection(i, x)
            detected = detect(full[i], m, sign)
            if detected is not None:
                views[i] = m, detected
        plane = report[name] = estimate(sign, views)
        if plane["accepted"]:
            delta += displacement(v, sign, plane["parameters"])
    if not delta.any():
        return v, rgb, report
    candidate, scale = safe_move(v, t, delta)
    active = candidate[:, 0] != v[:, 0]
    if active.any():
        paint, history = fit(candidate, t, rgb, x, photos, active=active)
        report.update(
            scale=scale,
            changed_vertices=int(active.sum()),
            local_training_psnr_db=history,
        )
        if history and history[-1] > history[0]:
            report["accepted"] = True
            return candidate, paint, report
    return v, rgb, report
