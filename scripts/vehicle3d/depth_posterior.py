"""Test depth hypotheses in a narrow band around the stereo solution."""

import cv2
import numpy as np
from angular_contrast import refine
from depth_agreement import weights
from orbit_refinement import project_ray
from pair_confidence import coherence
from panel_optics import sample
from part_geometry import grid
from scipy.special import expit


def cost(left, right, y):
    a, b = left.mean(2) - 128, right.mean(2) - 128
    common, u, v = coherence(a, b)
    target = 0.5 * (coherence(a, y)[0] + coherence(b, y)[0])
    return 1 - common + 0.8 * (1 - target) + 0.17 * np.minimum(abs(u - v) / 24, 2)


def expected_offset(losses, offsets):
    """Weight depth candidates by the evidence for a match and proximity to the prior."""
    energy = losses + 1.5 * abs(offsets[:, None, None])
    weight = np.exp(-(energy - energy.min(0)) / 0.05)
    return np.sum(weight * offsets[:, None, None], 0) / weight.sum(0)


def estimate(p, views, adjacent, mm, photos, maps, base):
    """Estimate a sub-step offset in ray coordinates and its luminance correction."""
    if (
        len(photos) != 2
        or len(maps) != 2
        or base.shape != p.shape[:2]
        or not np.isfinite(base).all()
        or base.min() <= 0
    ):
        raise ValueError("Invalid stereo ray inputs")
    y = p.mean(2) - 128
    left, right = views.pairs[0]
    earlier, later = adjacent
    shift = views.shifts_px[0]
    uv = grid(0, 0, *base.shape[::-1])
    nominal = base + views.offsets_mm[0].astype("f") * 0.001

    def pair(offset):
        def observe(i):
            value = sample(photos[i], project_ray(maps[i], nominal + offset))
            rgb = cv2.remap(
                value,
                uv + shift,
                None,
                cv2.INTER_CUBIC,
                borderMode=cv2.BORDER_REPLICATE,
            )
            return rgb.round().clip(0, 255)

        return observe(0), observe(1)

    offsets = np.linspace(-0.08, 0.08, 17, dtype="f")
    losses = np.stack([cost(*pair(d), y) for d in offsets])
    expected = expected_offset(losses, offsets)
    # Undo registration before adding the shift to the calibrated camera rays.
    dz = cv2.remap(
        expected, uv - shift, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE
    )
    a, b = pair(dz)
    before = refine(p, [(earlier, left), (right, later)])
    after = refine(p, [(earlier, a), (b, later)])
    confidence = expit((cost(left, right, y) - cost(a, b, y)) * 12)
    reliable = np.exp(-((np.linalg.norm(shift) / 0.55) ** 4))
    keep = weights(views, mm)[2]
    # With a large registration shift, avoid subtracting a misaligned edge.
    main = confidence * after
    update = confidence * (after - before) + 0.25 * main
    delta = keep * (1.65 * reliable * update + (1 - reliable) * main)
    if not np.isfinite(delta).all() or not (abs(dz) <= 0.08001).all():
        raise ValueError("Invalid posterior depth correction")
    return delta.clip(-10, 10), dz
