"""Limit contrast correction to locations where training projections agree."""

import cv2
import numpy as np
from angular_contrast import refine, step
from depth_agreement import weights
from pair_confidence import coherence
from part_geometry import blur
from perimeter import REGION
from studio_floor import CROP


def floor_guard(shape, gap):
    """Protect the transition from the outer sill to the visible floor."""
    out = np.zeros(shape[:2], "f")
    if gap is not None:
        patch = out[CROP]
        if gap.shape != patch.shape or not ((gap >= 0) & (gap <= 1)).all():
            raise ValueError("Invalid opening under sill")
        patch[:] = blur(cv2.dilate(gap, np.ones((17, 9), "uint8")), 2)
    return out[REGION]


def agreement(patch, observations, angle):
    """Weight the sign of eight proposals, including two reflected projections."""
    y = patch.mean(2) - 128
    if len(observations) != 8:
        raise ValueError("Expected eight training projections")
    values = [rgb.mean(2) - 128 for rgb in observations]
    total = mass = 0
    for i, value in enumerate(values):
        sim, u, t = coherence(y, value)
        q = np.exp(-2.3 * (1 - sim) - np.minimum(abs(u - t) / 28, 2))
        if i in (3, 4):
            q *= np.exp(-((angle / 7) ** 2))
        pairs = [(value, values[(i + 1) % 8]), (value, values[i - 1])]
        proposal = step(y, pairs, 1.5)[0]
        total = total + np.sign(proposal) * q
        mass = mass + q
    return abs(total) / (mass + 0.1)


def proposal(patch, views, adjacent, side_offsets_mm):
    """Estimate an achromatic correction without access to a target image."""
    (a, b), (c, m), (d, n) = views.pairs
    left, right = adjacent
    order = (left, a, c, m, n, d, b, right)
    support = agreement(patch, order, views.pitch_difference_deg)
    direct = refine(patch, [(left, a), (b, right)])
    reflected = refine(patch, [(c, m), (n, d)])
    side = refine(patch, [(left, c), (d, right)])
    trust, mirror, keep = weights(views, side_offsets_mm)
    raw = direct * trust + mirror * reflected
    avg = (direct + side) * 0.5
    confidence = np.exp(-((np.linalg.norm(views.shifts_px[0]) / 0.55) ** 2))
    update = support * keep * (raw + (avg - raw) * confidence * (1 - trust))
    change = 2.5 * update * (1 - 0.5 * abs(2 * trust - 1))
    if not np.isfinite(change).all():
        raise ValueError("Invalid correction from training views")
    return change.clip(-12, 12)


def apply(image, views, adjacent, side_offsets_mm, gap):
    patch = image[REGION]
    raw = proposal(patch, views, adjacent, side_offsets_mm)
    guard = floor_guard(image.shape, gap)
    adjusted = raw * (1 - guard)
    patch += adjusted[..., None]
    patch[:] = patch.round().clip(0, 255)
    return {
        "vote_proposal": raw.round().astype("int8"),
        "vote_delta": adjusted.round().astype("int8"),
    }
