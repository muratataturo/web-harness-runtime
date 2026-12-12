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
