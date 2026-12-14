"""Recover local displacements supported by separately registered training pairs."""

import cv2
import numpy as np
from depth_agreement import roof_guard
from pair_confidence import coherence
from part_geometry import blur, grid


def displacement(a, b):
    """Estimate relative motion from the gradients at the pair's midpoint."""
    a = a - blur(a, 4)
    b = b - blur(b, 4)
    mid = (a + b) * 0.5
    x = cv2.Sobel(mid, -1, 1, 0, ksize=3, scale=0.125)
    y = cv2.Sobel(mid, -1, 0, 1, ksize=3, scale=0.125)
    d = b - a
    # Regularize ambiguous gradients more strongly at photometric discontinuities.
    ridge = 2 + 0.055 * blur(d * d, 3)
    xx, xy, yy = blur(x * x, 3) + ridge, blur(x * y, 3), blur(y * y, 3) + ridge
    xd, yd = blur(x * d, 3), blur(y * d, 3)
    det = xx * yy - xy * xy
    return np.dstack(((yy * xd - xy * yd) / det, (xx * yd - xy * xd) / det)).clip(
        -1.5, 1.5
    )


def similarity(a, b):
    return coherence(a, b)[0].clip(0, 1)


def norm(x):
    return np.sqrt(blur(x * x, 1.5) + 4)


def registered(y, detail, coords, a, b):
    """Move both samples halfway, then suppress changes parallel to current contrast."""
    half = 0.5 * displacement(a, b)

    def sample(image, uv):
        return cv2.remap(
            image, uv, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
        )

    u, v = sample(a, coords + half), sample(b, coords - half)
    confidence = similarity(u, v) ** 2 * np.exp(-abs(blur(u - v, 2)) / 36)
    residual = ((u - blur(u, 2)) + (v - blur(v, 2))) * 0.5 - detail
    phase = residual - detail * blur(detail * residual, 1.5) / norm(detail) ** 2
    mismatch = 1 - np.maximum(similarity(y, u), similarity(y, v))
    return phase, confidence, mismatch


def shared(first, second):
    """Retain only same-sign corrections, scaled by local directional agreement."""
    a, w, _ = first
    b, v, _ = second
    joint = (np.sign(a) + np.sign(b)) * 0.5 * np.minimum(abs(a), abs(b))
    cosine = (blur(a * b, 1.5) / (norm(a) * norm(b))).clip(0, 1)
    return joint, cosine * np.sqrt(w * v)


def estimate(patch, pairs, shifts, height):
    if (
        patch.ndim != 3
        or patch.shape[2] != 3
        or len(pairs) != 3
        or any(
            len(pair) != 2 or any(im.shape != patch.shape for im in pair)
            for pair in pairs
        )
        or shifts.shape != (3, 2)
        or height.shape != patch.shape[:2]
        or not np.isfinite(shifts).all()
        or not np.isfinite(height).all()
    ):
        raise ValueError("Inconsistent local registration inputs")

    def mono(rgb):
        return rgb.mean(2, dtype="f") - 128

    y = mono(patch)
    detail = y - blur(y, 2)
    coords = grid(0, 0, *y.shape[::-1])
    samples = [tuple(map(mono, pair)) for pair in pairs]
    direct, left, right = [registered(y, detail, coords, *pair) for pair in samples]
    u, lw = shared(direct, left)
    v, rw = shared(direct, right)
    change = (u * lw + v * rw) / (lw + rw + 0.01)
    change *= blur(np.maximum(lw, rw), 1.5)
    mismatch = blur(np.sqrt(direct[2] * np.minimum(left[2], right[2])), 1.5)
    base = (change * mismatch * 2).clip(-5, 5)
    protected = base * roof_guard(height, np.linalg.norm(shifts[0]))
    # Pairs sharing a photograph do not give independent evidence. Check that
    # each source still looks alike across its two separate depth estimates.
    (a, b), (c, m), (d, n) = samples
    repeat = np.sqrt(similarity(m, n) * np.minimum(similarity(a, c), similarity(b, d)))
    delta = (protected * blur(repeat, 1.5) * 1.6).clip(-6, 6)
    if not np.isfinite(delta).all():
        raise ValueError("Nonfinite phase correction")
    return delta
