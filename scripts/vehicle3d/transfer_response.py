"""Approximate JPEG luma attenuation in blocks covered by opposite-side projections."""

import numpy as np
from scipy.fft import dctn, idctn
from scipy.special import ndtr

# The projection rectangle padded out to whole 8x8 blocks in sensor coordinates.
TILE = np.s_[64:496, 128:1024]
WEIGHTS = ("reflected_weight", "front_transfer_weight", "opposite_weight")


def blocks(a):
    h, w = a.shape
    return a.reshape(h // 8, 8, w // 8, 8).transpose(0, 2, 1, 3)


def support(layers):
    from perimeter import REGION

    weights = [layers[k] for k in WEIGHTS if k in layers]
    if not weights:
        return None
    area = np.zeros((652, 1160), "f")
    for w in weights:
        if w.shape != area[REGION].shape or not ((w >= 0) & (w <= 1)).all():
            raise ValueError("Invalid opposite projection mask")
    area[REGION] = np.maximum.reduce(weights)
    return np.clip(2 * blocks(area[TILE]).mean((2, 3)), 0, 1)


def apply(image, layers, profile):
    import cv2

    if any(k.startswith("codec_") for k in layers):
        raise ValueError("JPEG response already applied")
    strength = support(layers)
    if strength is None:
        return {}
    q = np.asarray(profile[0][0], dtype="f").reshape(8, 8)
    if not ((q >= 1) & (q <= 255) & (q == np.floor(q))).all():
        raise ValueError("Invalid luma quantization table")
    patch = image[TILE]
    signal = blocks(cv2.cvtColor(patch, cv2.COLOR_RGB2GRAY))
    args = {"axes": (2, 3), "norm": "ortho"}
    ac = dctn(signal, **args)
    ac[:, :, 0, 0] = 0  # keep each block's mean before rounding
    non_dc = np.ones((8, 8), dtype=bool)
    non_dc[0, 0] = False
    energy = np.sqrt((ac[:, :, non_dc] ** 2).mean(-1))
    # High contrast protects edges. Fade across the half-step instead of
    # rounding larger coefficients to discrete levels a second time.
    gain = 0.80 * strength / (1 + (energy / 12) ** 2)
    weak = ndtr((0.5 - abs(ac / q)) / 0.13)
    dz = idctn(ac * weak * gain[..., None, None], **args)
    patch -= dz.transpose(0, 2, 1, 3).reshape(patch.shape[:2] + (1,))
    return {"codec_gain": gain, "codec_table": q}
