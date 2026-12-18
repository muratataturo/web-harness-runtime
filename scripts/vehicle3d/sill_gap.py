"""Estimate the raised outer sill and recessed floor pan in grazing views."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from novel_view import axis_distance
from panel_optics import sample
from part_geometry import blur, project, rays, side
from studio_floor import CROP, geometry, sample_grid, tire


def sill_curve(m, sign, fit, along, width, rise):
    z = np.interp(along, fit["sill_x_m"], fit["sill_z_m"])
    return project(m, np.stack([along, np.full_like(along, sign * width), z + rise], 1))


def observations(i, x, fit, photo):
    """Find the strongest dark-to-light transitions outside the tires."""
    m = projection(i, x)
    sign = side(i)
    p = sill_curve(m, sign, fit, np.linspace(-1.07, 1.07, 110), 0.84, 0)
    d = np.arange(-17, 13, 0.5)
    uv = p[:, None] + np.column_stack([np.zeros_like(d), d])
    eye, ray = rays(m, uv)
    visible = np.ones(uv.shape[:2], bool)
    for s in (-1, 1):
        for axle in (-1, 1):
            visible &= ~tire(eye, ray, x, s, axle)
    val = sample(photo, uv).mean(2)
    grad = val[:, 4:] - val[:, :-4]
    valid = (val[:, :-4] < 35) & (val[:, 4:] > 93) & visible[:, 2:-2]
    strength = np.where(valid, grad, 0)
    index = strength.argmax(1)
    ok = strength.max(1) > 64
    return p[ok, 0], p[ok, 1] + d[index[ok] + 2]


def boundary(m, sign, fit, u, width, rise):
    """The lower of the two projected edges occludes the studio floor."""

    def edge(y, h):
        p = sill_curve(m, sign, fit, np.linspace(-1.1, 1.1, 220), y, h)
        p = p[p[:, 0].argsort()]
        return np.interp(u, *p.T, left=-np.inf, right=-np.inf)

    return np.maximum(edge(0.84, rise), edge(width, 0))


def choose(loss):
    """Re-fit dimensions without each held-back training direction."""
    if loss.ndim != 2 or loss.shape[1] < 4 or not np.isfinite(loss).all():
        raise ValueError("Expected at least four valid training cameras")
    left_out = (loss.sum(1, keepdims=True) - loss).argmin(0)
    trial = loss[left_out, np.arange(loss.shape[1])]
    accepted = trial.mean() < loss[0].mean()
    return int(loss.mean(1).argmin()) if accepted else 0, trial


def calibrate(photos, x, fit):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected training photos")
    if not fit.get("accepted"):
        return {"accepted": False}
    data = {}
    for i in TRAIN:
        if abs(axis_distance(i)) <= 4:
            u, v = observations(i, x, fit, photos[i])
            if len(u) >= 12:
                data[i] = u, v
    if len(data) < 4:
        return {"accepted": False}
    choices = [(840, 0)] + [
        (y, h) for y in range(400, 801, 50) for h in range(15, 86, 5)
    ]
    loss = np.array(
        [
            [
                abs(
                    boundary(projection(i, x), side(i), fit, u, y * 0.001, h * 0.001)
                    - v
                ).mean()
                for i, (u, v) in data.items()
            ]
            for y, h in choices
        ]
    )
    best, validation = choose(loss)
    width, rise = choices[best]
    return {
        "accepted": bool(best),
        "frames": list(data),
        "half_width_mm": width,
        "rise_mm": rise,
        "baseline_mae_px": loss[0].tolist(),
        "validation_mae_px": validation.tolist(),
    }


def composite(result, f, x, fit, model, shadow, z):
    if not model["accepted"] or abs(axis_distance(f)) > 2:
        return {}
    m, uv, eye, ray, drop, _, near, far = geometry(f, x, fit)
    u, v = uv.transpose(2, 0, 1)
    edge = boundary(
        m, side(f), fit, u[0], model["half_width_mm"] * 0.001, model["rise_mm"] * 0.001
    )
    gap = np.clip(v - edge + 0.5, 0, 1) * np.isfinite(edge) * ~near * ~far
    # Feather into the existing ground texture below the old edge.
    gap = (gap * np.clip((6 - drop) / 3, 0, 1)).astype("f")
    q, _ = sample_grid(eye, ray, z)
    value = cv2.remap(shadow.astype("f"), q, None, cv2.INTER_LINEAR, borderValue=255)
    weight = blur(gap, 0.68)
    patch = result[CROP]
    patch += blur(value * gap, 0.68)[:, :, None] - weight[:, :, None] * patch
    return {"gap_weight": weight}
