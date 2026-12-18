"""Combine depth estimates from bracketing and same-side training photographs."""

from dataclasses import dataclass

import numpy as np
from angular_contrast import refine
from part_geometry import blur
from scipy.special import expit


@dataclass(frozen=True)
class BracketingViews:
    pairs: list
    offsets_mm: np.ndarray
    shifts_px: np.ndarray
    height_m: np.ndarray
    pitch_difference_deg: float


def pitch_difference(camera, reflected):
    return abs(np.degrees(np.arcsin(camera[2, 2]) - np.arcsin(reflected[2, 2])))


def roof_guard(height, shift):
    # A common shift near a pixel can double the rails at the roof line.
    roof = expit((height - 1.05) * 30)
    motion = expit((shift - 0.75) * 12)
    return 1 - 0.95 * motion * roof


def weights(views, side_offsets_mm):
    # Both depth sweeps start at the same smoothed hull surface.
    common = views.offsets_mm[0].astype("f") / 1000
    separate = side_offsets_mm.astype("f") / 1000
    agreement = blur(np.exp(-(((separate - common) / 0.045) ** 2)).mean(0), 2)
    shifts = np.linalg.norm(views.shifts_px, axis=1)
    mirror = np.exp(
        -((views.pitch_difference_deg / 4) ** 4) - (shifts[1:].mean() / 0.42) ** 2
    )
    return 0.88 * agreement + 0.12, mirror, roof_guard(views.height_m, shifts[0])


def correction(patch, views, adjacent, side_offsets_mm):
    """Return the rounded proposal and the correction after protecting the roof."""
    (left, right), (before, mirror_left), (after, mirror_right) = views.pairs
    a, b = adjacent
    direct = refine(patch, [(a, left), (right, b)])
    reflected = refine(patch, [(before, mirror_left), (mirror_right, after)])
    cross = refine(patch, [(after, left), (right, before)])
    trust, mirror, keep = weights(views, side_offsets_mm)
    change = trust * direct + mirror * (reflected + 0.55 * cross)
    adjusted = change.clip(-15, 15).round()
    final = (keep * adjusted).round()
    if not np.isfinite(final).all() or not np.isfinite(change).all():
        raise ValueError("Nonfinite depth agreement correction")
    return adjusted.astype("int8"), final.astype("int8")
