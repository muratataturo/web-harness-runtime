"""Reweight registered training projections using local structure and motion."""

import cv2
import numpy as np
from orbit_refinement import project_ray
from panel_optics import sample
from part_geometry import blur, grid
from scipy.special import expit


def coherence(a, b):
    """Contrast and structure term with luminance in centred 8-bit units."""
    ma = blur(a, 1.5)
    mb = blur(b, 1.5)
    va = np.maximum(0, blur(a * a, 1.5) - ma * ma)
    vb = np.maximum(0, blur(b * b, 1.5) - mb * mb)
    return (2 * (blur(a * b, 1.5) - ma * mb) + 58) / (va + vb + 58), ma, mb


def aligned_pairs(pairs, textures, maps, base, offsets_mm, shifts):
    uv = grid(0, 0, *base.shape[::-1])
    for pair, mm, shift in zip(pairs, offsets_mm, shifts, strict=True):
        depth = base + mm.astype("f") / 1000
        coords = uv + shift
        yield [
            cv2.remap(
                sample(textures[i], project_ray(maps[i], depth)),
                coords,
                None,
                cv2.INTER_CUBIC,
                borderMode=cv2.BORDER_REPLICATE,
            )
            .round()
            .clip(0, 255)
            for i in pair
        ]


def proposal(patch, observations, side):
    """Count each source separately, with the prior carrying unit weight."""
    p = patch.mean(2) - 128
    total = np.zeros_like(patch)
    weights = np.zeros_like(p)
    for a, b in observations:
        common = coherence(a.mean(2) - 128, b.mean(2) - 128)[0]
        for rgb in (a, b):
            sim, mp, ms = coherence(p, rgb.mean(2) - 128)
            q = np.exp(
                -2.5 * (1 - common)
                - 2.3 * (1 - sim)
                - np.minimum(abs(mp - ms) / 28, 2.0)
            )
            total += (rgb - patch) * q[..., None]
            weights += q
    return 0.42 * (1 - side[..., None]) * total / (1 + weights)[..., None]


def registration(shifts):
    motion = np.median(np.linalg.norm(shifts, axis=1))
    return motion, np.exp(-((motion / 0.65) ** 4))


def texture_strength(p):
    # Weaken changes on smooth surfaces and strengthen well-defined detail.
    fine = blur((p - blur(p, 1.5)) ** 2, 1.5)
    edge = blur((p - blur(p, 4)) ** 2, 2.5)
    return np.sqrt(fine / (fine + 25) * edge / (edge + 70))


def modulate(p, height, motion, trust):
    texture = texture_strength(p)
    roof = expit((height - 1.11) * 32)
    pane = expit((height - 0.75) * 40) * (1 - roof)
    # At a pixel of registration error the thin rails can become double edges.
    protect = expit((motion - 0.95) * 20) * (0.9 * roof + 0.5 * pane)
    return (1 - protect) * (1 + 0.7 * trust * (texture - 0.5))


def refine(patch, paired, proposed, height, shifts):
    p = patch.mean(2) - 128
    deviation = proposed - (paired - patch)
    energy = blur((deviation**2).mean(2), 2)
    texture = blur((p - blur(p, 2)) ** 2, 2)
    reliable = np.exp(-energy / (18 + 0.05 * texture))
    motion, trust = registration(shifts)
    # With large motion, keep the paired result where both methods agree.
    delta = 0.5 * (
        trust * deviation + (1 - trust) * proposed * (1 - reliable[..., None])
    )
    candidate = (paired + delta.clip(-18, 18)).round().clip(0, 255)
    gain = modulate(p, height, motion, trust)
    local = ((candidate - patch) * (gain - 1)[..., None]).clip(-12, 12)
    if not np.isfinite(local).all():
        raise ValueError("Invalid local projection update")
    return candidate + local, {
        "confidence_trust": trust,
        "confidence_delta": delta.clip(-18, 18).round().astype("int8"),
        "confidence_local": local.round().astype("int8"),
    }
