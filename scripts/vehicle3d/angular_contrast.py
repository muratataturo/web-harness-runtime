"""Prefer the better supported neighbouring view for local contrast corrections."""

import cv2
import numpy as np
from scipy.special import expit


def step(y, pairs, sigma):
    """Approximate ascent of local contrast-structure similarity to training views."""

    def smooth(value):
        size = (11, 11) if sigma == 1.5 else (0, 0)
        return cv2.GaussianBlur(value, size, sigma)

    def stats(a, b):
        u, w = smooth(a), smooth(b)
        den = smooth(a * a + b * b) - u * u - w * w + 58.5225
        return (2 * (smooth(a * b) - u * w) + 58.5225) / den, den, u, w

    evidence = []
    for a, b in pairs:
        sim, den, u, w = stats(y, a)
        common = stats(a, b)[0]
        q = np.exp(
            -2.3 * (1 - sim) - 2.5 * (1 - common) - np.minimum(abs(u - w) / 28, 2)
        )
        evidence.append((a, sim, den, u, w, q))

    # The unmodified texture contributes curvature but has zero gradient.
    base = stats(y, y)[1]
    weight = smooth(1 / base)
    gradient = np.zeros_like(y)
    for i, (a, sim, den, u, w, q) in enumerate(evidence):
        trust = q * expit((q - evidence[1 - i][-1] - 0.15) * 8)
        c = trust / den
        mass = smooth(c)
        weight += mass
        gradient += a * mass - smooth(w * c) - y * smooth(sim * c) + smooth(sim * u * c)
    delta = 0.55 * (gradient / weight).clip(-12, 12)
    difference = abs(evidence[0][1] - evidence[1][1]).clip(0, 1)
    texture = (1 - 58.5225 / base).clip(0, 1)
    return delta, difference, texture


def refine(patch, observations):
    """Retain fine detail and take only slow changes from wider windows."""
    y = patch.mean(2, dtype="f") - 128
    left, right = observations
    pairs = [
        (near.mean(2, dtype="f") - 128, far.mean(2, dtype="f") - 128)
        for near, far in (left[::-1], right)
    ]
    fine, difference, texture = step(y, pairs, 1.5)
    broad, _, _ = step(y, pairs, 4.0)
    # Strong edges seen from just one side are often occlusion boundaries.
    # Suppress the update there, allowing a small counter-step at high conflict.
    conflict = cv2.GaussianBlur(difference, (0, 0), 3)
    gain = 1 - 1.75 * conflict**2 * texture**2
    total = (fine + cv2.GaussianBlur(broad, (0, 0), 2)) * gain
    if not np.isfinite(total).all():
        raise ValueError("Invalid angular contrast correction")
    return total
