"""Learn a bounded luma residual from perturbed training projections on CPU."""

import cv2
import numpy as np
from part_geometry import blur
from refine_photometric import TRAIN
from scipy.fft import dctn, idctn
from scipy.special import ndtr
from tangent_filter import examples
from transfer_response import TILE, blocks

CHECK = TRAIN[::4]
FIT = [i for i in TRAIN if i not in CHECK]
GROUPS = 7 * 3 * 3
FEATURES = 8


def gray(p):
    return cv2.cvtColor(p, cv2.COLOR_RGB2GRAY)


def features(p, q):
    """Separate weak block frequencies from fine texture and strong boundaries."""
    y = gray(p)
    args = {"axes": (-2, -1), "norm": "ortho"}
    ac = dctn(blocks(y), **args)
    ac[:, :, 0, 0] = 0
    mag = abs(ac / q)
    freq = np.hypot(*np.indices((8, 8))).astype("f")
    weak = ndtr((0.5 - mag) / 0.17)

    def remove(mask):
        return -idctn(ac * mask, **args).transpose(0, 2, 1, 3).reshape(y.shape)

    a = remove(weak)
    d = remove(ndtr((0.29 - mag) / 0.11))
    broad = blur(y, 1.65) - y
    v = np.stack(
        [
            a,
            remove(weak * (freq <= 3.2)),
            d,
            blur(y, 0.8) - y,
            broad,
            blur(a, 1.1),
            blur(d, 0.8),
            remove(weak * (freq >= 5.5)),
        ],
        -1,
    )
    power = (y - blur(y, 0.68)) ** 2
    local = np.sqrt(blur(power, 1))
    near = np.sqrt(blur(power, 3))
    edge = blur(abs(broad), 1.2)
    group = (
        np.digitize(local, [0.45, 1, 1.9, 3.4, 6.5, 12]) * 9
        + np.digitize(local / (0.1 + near), [0.54, 1]) * 3
        + np.digitize(edge / (0.15 + local), [1.5, 2.8])
    )
    return v, group


def objective(p, t):
    """Contrast-structure term, approximate ascent direction and local scale."""
    y, a = gray(p) - 128, gray(t) - 128

    def g(x):
        return cv2.GaussianBlur(x, (11, 11), 1.5)

    u, w = g(y), g(a)
    den = g(y * y + a * a) - u * u - w * w + 58.5225
    sim = (2 * (g(y * a) - u * w) + 58.5225) / den
    weight = g(1 / den)
    grad = a * weight - g(w / den) - y * g(sim / den) + g(sim * u / den)
    return sim.mean(dtype=float), grad + 0.000025 * (t - p).mean(2), weight


def residual(v, group, coef):
    return np.einsum("ijk,ijk->ij", v, coef[group]).clip(-7, 7)


def fit(cache, q):
    # Use two streaming passes to bound memory. Keep the first curvature
    # approximation and recompute the gradient after the first update.
    lhs = np.zeros((GROUPS, FEATURES, FEATURES))
    coef = np.zeros((GROUPS, FEATURES), "f")
    for step in range(2):
        rhs = np.zeros((GROUPS, FEATURES))
        validation = []
        counts = dict.fromkeys(TRAIN, 0)
        for f, p, t in examples(cache):
            if f not in counts:
                raise ValueError("Unexpected calibration view")
            counts[f] += 1
            if f in CHECK and step == 0:
                # No training or parameter selection on these images.
                continue
            # REGION starts at (140,70). Align to the sensor's 8px lattice.
            p, t = p[2:-8, 4:-4], t[2:-8, 4:-4]
            v, group = features(p, q)
            if f in CHECK:
                validation.append((p, t))
                continue
            pred = (p + residual(v, group, coef)[..., None]).clip(0, 255)
            _, grad, weight = objective(pred, t)
            z = group.ravel()[::3]
            x = v.reshape(-1, FEATURES)[::3]
            if step == 0:
                a = (x * np.sqrt(weight.ravel()[::3, None])).astype(float)
                for j in range(GROUPS):
                    samples = a[z == j]
                    lhs[j] += samples.T @ samples
            for k in range(FEATURES):
                rhs[:, k] += np.bincount(
                    z, weights=x[:, k] * grad.ravel()[::3], minlength=GROUPS
                )
        if set(counts.values()) != {3}:
            raise ValueError("Incomplete calibration samples")
        ridge = 0.006 * np.trace(lhs, axis1=1, axis2=2) + 0.15
        delta = np.linalg.solve(
            lhs + np.eye(FEATURES) * ridge[:, None, None], rhs[..., None]
        )
        coef += 0.83 * delta[..., 0].clip(-1.2, 1.2).astype("f")
        coef = coef.clip(-1.5, 1.5)
    scores = []
    for p, t in validation:
        out = (p + residual(*features(p, q), coef)[..., None]).round().clip(0, 255)
        scores.append([objective(im, t)[0] for im in (p, out)])
    scores = np.asarray(scores)
    if not np.isfinite(scores).all() or not np.isfinite(coef).all():
        raise ValueError("Invalid texture calibration")
    return {
        "texture_fit": FIT,
        "texture_check": CHECK,
        "texture_validation": scores,
        "texture_coefficients": coef,
        "texture_table": q,
    }


def calibrate(cache, profile):
    q = np.asarray(profile[0][0], dtype="f").reshape(8, 8)
    if not ((q >= 1) & (q <= 255) & (q == np.floor(q))).all():
        raise ValueError("Invalid luma table")
    return fit(cache, q)


def apply(image, layers, calibration):
    if any(k.startswith("texture_") for k in layers):
        raise ValueError("Texture correction already applied")
    before, after = calibration["texture_validation"].mean(axis=0)
    patch = image[TILE]
    if after > before:
        v, group = features(patch, calibration["texture_table"])
        delta = residual(v, group, calibration["texture_coefficients"])
    else:
        delta = np.zeros(patch.shape[:2], "f")
    patch += delta[..., None]
    return {**calibration, "texture_delta": delta}
