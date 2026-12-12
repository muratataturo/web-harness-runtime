"""Blender-compatible NumPy checks at the fixed body export boundary."""

import numpy as np


def weld_body(vertices, faces, paint):
    """Only merge exact duplicates. Return a compact, closed triangle mesh."""
    if not (np.isfinite(vertices).all() and len(paint) == len(vertices)):
        raise ValueError("Invalid body vertices or colours")
    unique, first, inverse = np.unique(
        vertices, axis=0, return_index=True, return_inverse=True
    )
    inverse = inverse.reshape(-1)
    # Preserve the original order and use the first sample at a duplicated point.
    order = first.argsort()
    compact = order.argsort()[inverse[faces]]
    a, b, c = compact.T
    compact = compact[(a != b) & (b != c) & (c != a)]
    v = unique[order]
    p, q, r = v[compact].transpose(1, 0, 2)
    if not len(p) or np.any(np.all(np.cross(q - p, r - p) == 0, axis=1)):
        raise ValueError("Degenerate triangle")
    # Each edge must occur exactly twice, in opposite directions.
    u, w = compact.ravel(), compact[:, [1, 2, 0]].ravel()
    keys = np.minimum(u, w) * np.int64(len(v)) + np.maximum(u, w)
    ids, counts = np.unique(keys, return_inverse=True, return_counts=True)[1:]
    if np.any(counts != 2) or np.any(np.bincount(ids, weights=np.sign(u - w))):
        raise ValueError("Open or inconsistently wound mesh")
    return v, compact, paint[first[order]]


def panel_groups(vertices):
    """Approximate editing regions in metres, relative to the axle midpoint."""
    x, y, z = vertices.T
    masks = {
        "Windscreen": (x > 0.32)
        & (x < 1.02)
        & (abs(y) < 0.64)
        & (z > 0.80)
        & (z < 1.12)
    }
    for sign, label in [(1, "L"), (-1, "R")]:
        lateral = sign * y
        mirror = (lateral > 0.80) & (abs(x - 0.52) < 0.17) & (abs(z - 0.78) < 0.085)
        skin = (lateral > 0.70) & (z > 0.04) & (z < 0.76) & ~mirror
        masks["Mirror " + label] = mirror
        masks["Front door " + label] = skin & (x >= -0.18) & (x < 0.82)
        masks["Rear door " + label] = skin & (x >= -1.20) & (x < -0.18)
        masks["Front fender " + label] = skin & (x >= 0.82)
        masks["Rear quarter " + label] = skin & (x < -1.20)
        masks["Side glazing " + label] = (
            (lateral > 0.58)
            & (x > -1.28)
            & (x < 0.78)
            & (z >= 0.76)
            & (z < 1.11)
            & ~mirror
        )
    return {name: np.flatnonzero(mask) for name, mask in masks.items()}
