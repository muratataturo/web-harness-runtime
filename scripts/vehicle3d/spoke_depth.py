"""Estimate non-radial relief and favour the less foreshortened rim texture."""

import cv2
import numpy as np
from cpu_body import RADIUS, SIZE, wheel_xyz
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from oblique import rim_patch
from panel_optics import sample
from part_geometry import blur, grid, obliquity, project, side, wrap
from refine_photometric import TEST


def relief(x, sign, axle, profile, photos, ids):
    """Sweep lateral offsets in wheel coordinates and regularize to the ring fit."""
    if not set(ids).issubset(TRAIN) or set(photos) != set(TRAIN):
        raise ValueError("Expected training rim photos")
    uv = (grid(0, 0, SIZE, SIZE) * 2 / (SIZE - 1) - 1) * [RADIUS, -RADIUS]
    radius = np.linalg.norm(uv, axis=2)
    prior = np.interp(radius, np.arange(26) * 0.01 + 0.005, profile)
    candidates = np.arange(-0.032, 0.0161, 0.00125)
    matrices = [projection(i, x) for i in ids]
    errors = []
    for depth in candidates:
        xyz = wheel_xyz(sign, axle, x, uv, depth)
        values = np.stack(
            [
                sample(photos[i], project(m, xyz)).mean(2)
                for m, i in zip(matrices, ids, strict=True)
            ]
        )
        # Compare neighbours within one side of the orbit to limit lighting variation.
        diff = np.diff(values, axis=0)
        loss = np.log1p((diff / 10) ** 2).mean(0)
        errors.append(blur(loss, 2.3) + 14 * abs(prior - depth))
    best = candidates[np.argmin(errors, axis=0)].astype("f")
    fitted = cv2.bilateralFilter(best, 7, 0.005, 1.5)
    return blur(np.clip(fitted - prior, -0.010, 0.010), 4).astype("f")


def training_arc(sign):
    # Traverse continuously across the 36 -> 1 seam on the left side.
    center = 5 if sign == 1 else 23
    return [wrap(i) for i in range(center - 6, center + 7) if wrap(i) in TRAIN]


def sources(f):
    """The less grazing training photo is always first."""
    sign = side(f)
    adjacent = sorted(
        (i for i in TRAIN if side(i) == sign),
        key=lambda i: min((i - f) % 36, (f - i) % 36),
    )[:2]
    return sorted(adjacent, key=obliquity)


def apply(image, f, x, profiles, photos):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Invalid spoke inputs")
    if obliquity(f) < 7:
        return {}
    sign = side(f)
    m = turning_pose(f, x)
    ids = sources(f)
    # At ten degrees from the front/rear, the more oblique view looks
    # along the plane of the rim. Hold the radial profile and omit that image.
    fit = training_arc(sign) if obliquity(f) == 7 else []
    if not fit:
        ids = ids[:1]
    blend = [0.8, 0.2] if fit else [1.0]
    textures = [(projection(i, x), photos[i]) for i in ids]
    offsets, weights, origins = [], [], []
    for axle in (-1, 1):
        name = ("Front" if axle == 1 else "Rear") + (" L" if sign > 0 else " R")
        profile = profiles[name]["offset_m"]
        delta = relief(x, sign, axle, profile, photos, fit) if fit else None
        if delta is not None:
            offsets.append(delta)
        (u, v), rgba = rim_patch(
            m, x, sign, axle, profile, textures, relief=delta, blend=blend
        )
        h, w = rgba.shape[:2]
        patch = image[v : v + h, u : u + w]
        if min(u, v) < 0 or patch.shape[:2] != (h, w):
            raise ValueError("Spoke projection outside image")
        change = rgba[:, :, :3] - patch * rgba[:, :, 3:]
        weight = 0.71 * np.exp(-blur(abs(change).mean(2), 1.5) / 47)
        patch += weight[:, :, None] * change
        weights.append(weight * rgba[:, :, 3])
        origins.append([u, v])
    return {
        "spoke_sources": ids,
        "spoke_fit": np.asarray(fit, dtype=int),
        "spoke_relief_m": np.asarray(offsets, dtype="f").reshape(-1, SIZE, SIZE),
        "spoke_weights": weights,
        "spoke_origins": origins,
    }
