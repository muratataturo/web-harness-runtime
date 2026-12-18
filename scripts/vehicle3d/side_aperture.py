"""Fit both side-window openings from unobstructed rays in training photos."""

import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from panel_optics import pane_rays, sample
from part_geometry import grid, project, rays, side
from scipy.optimize import least_squares
from scipy.special import expit

VIEWS = (2, 4, 5, 7, 8, 20, 22, 23, 25, 26)
MIRROR = 22
# Axle coordinates. The 11 roof heights and pillar slope are initialized
# from the side-on training silhouettes, not the target turntable frames.
KNOTS = np.array([-0.22, -0.18, -0.12, -0.01, 0.1, 0.20, 0.30, 0.4, 0.5, 0.58, 0.66])
INITIAL = np.r_[
    1.012,
    0.319,
    -0.125,
    -0.244,
    0.773,
    1.05,
    1.096,
    1.104,
    1.102,
    1.087,
    1.059,
    1.016,
    0.959,
    0.894,
    0.84,
    0.77,
]


def region(m, s):
    origin, uv, _, _ = pane_rays(m, 0 if s == 1 else 2)
    origin = origin - 15
    uv = grid(*origin, uv.shape[1] + 30, uv.shape[0] + 30)
    if (origin < 0).any() or (uv[-1, -1] > [1159, 651]).any():
        raise ValueError("Side window outside image")
    return origin, *rays(m, uv)


def intersection(o, r, s, y, slope=0):
    t = (s * y - o[..., 1] - s * slope * o[..., 2]) / (
        r[..., 1] + s * slope * r[..., 2]
    )
    if not np.isfinite(t).all() or (t <= 0).any():
        raise ValueError("No forward window intersection")
    return o + r * t[..., None]


def aperture(pts, p):
    X, _, Z = np.moveaxis(pts, -1, 0)
    roof = np.interp(X, KNOTS, p[5:])
    left = p[2] + p[3] * (Z - 0.77)
    return np.minimum.reduce([X - left, roof - Z, Z - p[4], 0.67 - X])


def opening(o, r, s, p):
    near = intersection(o, r, s, p[0], p[1])
    far = intersection(o, r, -s, p[0], p[1])
    return np.minimum(aperture(near, p), aperture(far, p))


def radius(pt, w, h):
    return np.hypot((pt[..., 0] - 0.53) / w, (pt[..., 2] - 0.8) / h)


def observations(i, x, photo):
    m = projection(i, x)
    s = side(i)
    origin, o, r = region(m, s)
    v, u = r.shape[:2]
    rgb = sample(photo, grid(*origin, u, v))
    gray = rgb.mean(2)
    d = opening(o, r, s, INITIAL)
    far = intersection(o, r, -s, 0.932)
    near = intersection(o, r, s, 0.932)
    visible = (radius(near, 0.152, 0.107) > 1) & (radius(far, 0.152, 0.107) > 1.03)
    pick = (d > -0.052) & visible
    return (
        np.broadcast_to(o, r.shape)[pick],
        r[pick],
        np.full(pick.sum(), s),
        np.clip((gray[pick] - 150) / 54, 0, 1),
    )


def stack(rows):
    return [np.concatenate(col) for col in zip(*rows, strict=True)]


def residual(p, rows):
    eyes, rays, signs, light = rows
    return expit(150 * opening(eyes, rays, signs, p)) - light


def solve(rows):
    scale = np.r_[0.027, 0.028, 0.019, 0.06, 0.006, np.full(len(KNOTS), 0.012)]

    def objective(p):
        return np.r_[residual(p, rows), (p - INITIAL) / scale]

    fit = least_squares(objective, INITIAL, loss="soft_l1", f_scale=0.35, max_nfev=26)
    if not np.isfinite(fit.x).all():
        raise ValueError("Nonfinite opening parameters")
    return fit.x


def calibrate(photos, x):
    if set(photos) != set(TRAIN) or not set(VIEWS).issubset(TRAIN):
        raise ValueError("Expected the training split only")
    rows = [observations(i, x, photos[i]) for i in VIEWS]
    errors = []
    for fold in range(2):
        fit = solve(stack(rows[fold::2]))
        validation = stack(rows[1 - fold :: 2])
        errors.append(np.stack([abs(residual(p, validation)) for p in (INITIAL, fit)]))
    before, after = np.concatenate(errors, axis=1).mean(1)
    accepted = bool(after < before)
    values = solve(stack(rows)) if accepted else INITIAL
    return values, {
        "frames": VIEWS,
        "mirror_source": MIRROR,
        "validation_mae": [float(before), float(after)],
        "accepted": accepted,
        "parameters": values.tolist(),
    }


def composite(image, f, x, photos, p):
    if set(photos) != set(TRAIN) or f in TRAIN:
        raise ValueError("Use training views to predict an omitted view")
    m = turning_pose(f, x)
    if abs(m[2, 1]) < 0.90:
        return {}
    s = side(f)
    origin, o, r = region(m, s)
    u, v = origin
    h, w = r.shape[:2]
    patch = image[v : v + h, u : u + w]
    near = intersection(o, r, s, p[0], p[1])
    far = intersection(o, r, -s, p[0], p[1])
    visible = expit(215 * np.minimum(aperture(near, p), aperture(far, p)))
    front = intersection(o, r, s, 0.932)
    mirror = intersection(o, r, -s, 0.932)
    clear = np.clip((radius(front, 0.138, 0.10) - 0.85) * 8, 0, 1)
    # Reproject the opposite mirror seen through the side glass. View 22
    # shows its housing without the central pillar cutting across it.
    reflected = mirror * [1, -s, 1]
    color = sample(photos[MIRROR], project(projection(MIRROR, x), reflected))
    alpha = np.clip((1.2 - radius(mirror, 0.138, 0.10)) * 4, 0, 1)
    light = 212 + np.clip((1.1 - far[:, :, 2]) * 90, 0, 23)
    target = light[:, :, None] * (1 - alpha[:, :, None]) + alpha[:, :, None] * color
    transmission = 0.95 * visible * clear
    patch += transmission[:, :, None] * (target - patch)
    # Project the pillar from the adjacent camera looking further into
    # the cabin. Stop at the opposite beltline to preserve the dashboard.
    back = m[2, 0] > 0
    source = f + (1 if back else -1) * s
    plane = intersection(o, r, -s, 0.55) if back else near
    pillar = sample(photos[source], project(projection(source, x), plane))
    blend = (
        0.6
        * expit(150 * aperture(near, p))
        * clear
        * (1 - visible)
        * np.clip((far[:, :, 2] - 0.758) / 0.035, 0, 1)
    )
    patch += blend[:, :, None] * (pillar - patch)
    return {
        "aperture_origin": origin,
        "aperture_weight": transmission.astype("f"),
        "pillar_weight": blend.astype("f"),
        "pillar_source": source,
    }
