"""Learn a bounded local correction using training-only SSIM gradient and curvature."""

import cv2
import numpy as np
from depth_agreement import roof_guard
from part_geometry import blur
from phase_detail import similarity

# Each centre has three distinct training sources, including the reflection.
CENTRES = (2, 5, 8, 11, 17, 20, 23, 26, 29, 35)
FEATURES = 66


def smooth(x):
    return cv2.GaussianBlur(x, (11, 11), 1.5)


def gradients(target, current):
    """Derivative of mean RGB SSIM up to a constant, and a positive local scale."""
    a, b = target, current
    u, v = smooth(a), smooth(b)
    lv = u * u + v * v + 6.5025
    den = np.maximum(smooth(a * a + b * b) - u * u - v * v, 0) + 58.5225
    lum = (2 * u * v + 6.5025) / lv
    cs = (2 * (smooth(a * b) - u * v) + 58.5225) / den
    slope = (
        smooth(cs * (u - lum * v) / lv)
        + a * smooth(lum / den)
        - smooth(lum * u / den)
        - b * smooth(cs * lum / den)
        + smooth(lum * cs * v / den)
    )
    return slope.mean(2), smooth(1 / den + 1 / lv).mean(2)


def features(p, pairs, shifts, height):
    """Six local signals modulated by eleven measures of texture and agreement."""
    y = p.mean(2, dtype="f") - 128
    (a, b), (c, m), (d, n) = [
        [i.mean(2, dtype="f") - 128 for i in pair] for pair in pairs
    ]

    # (a,b) are the real neighbours. m and n are separately aligned reflections.
    def band(z):
        return z - blur(z, 1.25)

    def rms(z):
        return np.sqrt(blur(z * z, 2) + 4)

    fine = y - blur(y, 0.86)
    coarse = band(y) - fine
    broad = blur(y, 1.25) - blur(y, 3)
    ener = rms(fine)
    match = blur(np.maximum(similarity(a, y), similarity(b, y)), 1.5)
    direct = similarity(a, b)
    repeat = np.sqrt(similarity(m, n) * np.minimum(similarity(a, c), similarity(b, d)))
    observed = blur(
        np.maximum(direct, np.maximum(similarity(c, m), similarity(d, n))), 2
    )
    # Assess reliability independently of pixel location and view ID.
    confidence = observed * blur(repeat, 2)
    texture = (ener - 2) / (ener + 2)
    ref = np.mean([rms(band(t)) for t in (a, b, c, d, m, n)], 0)
    power = rms(band(y))
    contrast = (ref - power) / (ref + power)
    ratio = ener / (ener + rms(broad))
    details = np.stack([band(z) for z in (a, b, c, d, m, n)])
    change = details.mean(0) - band(y)
    spread = np.mean(abs(details - details.mean(0)), 0)
    noise = blur(spread / (spread + power), 1.5)
    agree = np.mean(np.sign(details - band(y)), 0)
    shared = np.minimum(abs(change), abs(band(m) - band(y))) * agree

    def grad(z):
        return [cv2.Sobel(z, -1, i, 1 - i, ksize=3, scale=0.125) for i in (0, 1)]

    x1, x2 = grad(y)
    s1, s2, t = [smooth(x) for x in [x1 * x1, x2 * x2, x1 * x2]]
    line = np.sqrt((s1 - s2) ** 2 + 4 * t * t) / (s1 + s2 + 10)
    w = roof_guard(height, np.linalg.norm(shifts[0])).astype("f")
    pieces = [fine, coarse, broad, change, shared, (band(a) + band(b)) * 0.5 - band(y)]
    mod = [
        1,
        match,
        confidence,
        texture,
        contrast,
        ratio,
        line,
        noise,
        match * confidence,
        match * contrast,
        confidence * contrast,
    ]
    return np.stack(
        [z.clip(-12, 12) * w * q for z in pieces for q in mod], axis=2
    ).astype("f")


def stats(x, target, p):
    """Accumulate normal equations per image without retaining the feature stack."""
    g, t = gradients(target, p)
    xx = x.reshape(-1, x.shape[2])
    return np.c_[xx.T @ (xx * t.reshape(-1, 1)), xx.T @ g.ravel()].astype("d")


def fit(rows, exclude=None, *, size=FEATURES, ridge=0.001):
    """Fit a single ridge regression, optionally omitting an internal target."""
    if not np.isfinite(ridge) or ridge <= 0:
        raise ValueError("Expected positive ridge regularization")
    if set(rows) != set(CENTRES) or (exclude is not None and exclude not in CENTRES):
        raise ValueError("Incomplete training centres")
    matrices = [rows[f] for f in CENTRES if f != exclude]
    if any(s.shape != (size, size + 1) or not np.isfinite(s).all() for s in matrices):
        raise ValueError("Invalid training statistics")
    total = np.stack(matrices).sum(0)
    a, b = total[:, :-1], total[:, -1]
    weights = np.linalg.solve(a + ridge * np.diag(a.diagonal() + 1), b).astype("f")
    validate_weights(weights, size=size)
    return weights


def validate_weights(weights, *, size=FEATURES):
    if (
        weights.shape != (size,)
        or weights.dtype != np.float32
        or not np.isfinite(weights).all()
    ):
        raise ValueError("Invalid adaptive coefficients")


def estimate(patch, pairs, shifts, height, weights):
    validate_weights(weights)
    x = features(patch, pairs, shifts, height)
    delta = x @ weights
    if not np.isfinite(delta).all():
        raise ValueError("Nonfinite adaptive correction")
    return delta.clip(-7, 7)
