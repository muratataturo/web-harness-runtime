"""Use the two training views on each side to predict missing texture."""

from typing import NamedTuple

import adaptive_detail
import cv2
import numpy as np
from depth_agreement import roof_guard
from orbit_refinement import project_ray
from panel_optics import sample
from part_geometry import blur, grid
from phase_detail import displacement, norm, similarity

FEATURES = 72


class Support(NamedTuple):
    observations: np.ndarray
    visibility: np.ndarray


class Fit(NamedTuple):
    adaptive: np.ndarray
    sided: np.ndarray


def project(textures, maps, base, layers):
    """Sample two photos per side with the same millimetre offsets on all replays."""
    coords = grid(0, 0, *base.shape[::-1])
    obs = []
    for i, indices in enumerate(((1, 0), (2, 3))):
        dz = (
            layers["neighbour_offset_mm"][i].astype("f") * 0.001
            + layers["visible_offset_mm"][i].astype("f") * 0.001
        )
        uv = coords + layers["neighbour_shift"][i]
        for j in indices:
            value = sample(textures[j], project_ray(maps[j], base + dz))
            obs.append(
                cv2.remap(
                    value, uv, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
                )
                .round()
                .clip(0, 255)
            )
    return Support(np.stack(obs), layers["visible_weight"])


def features(p, pairs, shifts, height, support):
    """Each of eight signed residuals is modulated by nine local confidence terms."""
    observations, weights = support
    if (
        weights.shape != (4, *p.shape[:2])
        or weights.dtype != np.uint8
        or observations.shape != (4, *p.shape)
        or not np.isfinite(observations).all()
    ):
        raise ValueError("Invalid sided observations")

    y = p.mean(2, dtype="f") - 128
    h = grid(0, 0, *y.shape[1::-1])
    left, right = [x.mean(2, dtype="f") - 128 for x in pairs[0]]
    v0, v1, b0, b1 = weights.astype("f") / 255
    a, b, c, d = observations.mean(3, dtype="f") - 128

    def remap(z, off):
        return cv2.remap(
            z, h + off, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
        )

    def hp(z):
        return z - blur(z, 1.5)

    def band(z):
        return blur(z, 1.5) - blur(z, 4)

    def edge(q):
        return q - hp(y) * blur(q * hp(y), 1.5) / (norm(hp(y)) ** 2)

    def signals(near, far, central, v, other):
        # Relative motion of two samples on the same side extrapolated to the target.
        flow = displacement(near, far)
        prediction = remap(near, -flow * 0.6)
        aligned = remap(far, -flow)
        conf = similarity(near, aligned) ** 2 * np.exp(
            -abs(blur(near - aligned, 2)) / 36
        )
        match = similarity(y, near)
        repeat = similarity(near, central)
        quality = blur(
            (0.05 + match) * (0.07 + conf) * (0.22 + repeat) * (0.12 + v), 1.75
        )
        diff = hp(near) - hp(y)
        motion = hp(prediction) - hp(near)
        amps = norm(hp(near))
        contrast = (amps - norm(hp(y))) / (amps + norm(hp(y)))
        mods = [
            1,
            conf,
            match,
            v,
            other,
            repeat,
            contrast,
            match * conf,
            v * (1 - other),
        ]
        pieces = [
            edge(diff),
            motion,
            diff,
            band(near) - band(y),
            hp(central) - hp(y),
            hp(y),
            y - blur(y, 0.77),
            hp(far) - hp(y),
        ]
        return quality, np.stack(
            [u.clip(-16, 16) * t for u in pieces for t in mods], axis=2
        )

    l, r = v0 * b0, v1 * b1
    w, x = signals(a, b, left, l, r)
    t, z = signals(c, d, right, r, l)
    return (w[..., None] * x + t[..., None] * z) * (
        roof_guard(height, np.linalg.norm(shifts[0])) / (w + t + 0.046)
    )[..., None]


def estimate(p, pairs, shifts, height, support, weights):
    adaptive_detail.validate_weights(weights, size=FEATURES)
    delta = features(p, pairs, shifts, height, support) @ weights
    if not np.isfinite(delta).all():
        raise ValueError("Invalid sided detail")
    return delta.clip(-7, 7)
