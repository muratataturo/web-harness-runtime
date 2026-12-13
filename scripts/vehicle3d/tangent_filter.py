"""Fit a directional texture filter on simulated reprojections of training photos."""

import cv2
import numpy as np
from cpu_capture import camera_response, jpeg_profile
from panel_optics import sample
from part_geometry import blur, grid
from perimeter import REGION
from PIL import Image
from refine_photometric import TRAIN


def tensor(p):
    """Return edge tangent, coherence and gradient strength."""
    y = p.mean(2)
    a, b = [cv2.Sobel(y, cv2.CV_32F, i, 1 - i, ksize=3, scale=0.125) for i in (0, 1)]
    aa, ab, bb = [blur(q, 1.9) for q in [a * a, a * b, b * b]]
    disc = np.sqrt((aa - bb) ** 2 + 4 * ab**2)
    ang = 0.5 * np.arctan2(2 * ab, aa - bb)
    vec = np.stack([np.cos(ang), -np.sin(ang)], -1)
    return vec, disc / (aa + bb + 1.0), np.sqrt(aa + bb)


def basis(p):
    vec, w, g = tensor(p)
    uv = grid(0, 0, p.shape[1], p.shape[0])

    def smooth(k):
        def offset(r):
            return cv2.remap(
                p, uv + r * vec, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
            )

        return (offset(k) + offset(-k)) * 0.5 - p

    chroma = p - p.mean(2, keepdims=True)
    details = [
        smooth(1),
        smooth(2),
        smooth(3),
        blur(p, 0.72) - p,
        blur(p, 1.5) - p,
        blur(chroma, 1) - chroma,
        blur(chroma, 2) - chroma,
    ]
    detail = np.stack(details, -1)
    zone = np.digitize(g, [2, 6, 16]) * 3 + np.digitize(w, [0.45, 0.85])
    return detail, zone


def fit(p, t):
    """Accumulate contrast-normalized normal equations by structure tensor bin."""
    d, zone = basis(p)
    feat = np.concatenate((d, (t - p)[..., None]), axis=-1)
    u = p - 128
    norm = 1 / np.sqrt(30 + np.maximum(0, blur(u * u, 1.5) - blur(u, 1.5) ** 2))
    high = feat.copy()
    for i in range(8):
        val = feat[..., i]
        high[..., i] = (val - blur(val, 1.5) * 0.76) * norm
    a = high.reshape((-1, 3, 8))[::3].astype(float)
    z = zone.ravel()[::3]

    def moment(i):
        g = a[z == i].reshape((-1, 8))
        return g.T @ g

    return np.stack([moment(i) for i in range(12)])


def solve(mat):
    lhs = mat[:, :-1, :-1]
    rhs = mat[:, :-1, -1:]
    return (
        np.linalg.solve(
            lhs
            + np.eye(7)[None] * np.trace(lhs, axis1=1, axis2=2)[:, None, None] * 0.012
            + np.eye(7)[None],
            rhs,
        )[..., 0]
        .clip(-0.75, 0.75)
        .astype("f")
    )


def restore(p, coef):
    d, zone = basis(p)
    return np.einsum("ijkl,ijl->ijk", d, coef[zone])


def examples(cache, seed=41):
    paths = {i: cache / "references" / f"spin-{i:02}.jpg" for i in TRAIN}
    prof = jpeg_profile(paths)
    rng = np.random.default_rng(seed)
    for f in TRAIN:
        hi = np.asarray(
            Image.open(cache / "high-res" / f"spin-{f:02}.jpg").convert("RGB")
        ).astype("f")
        t = np.asarray(Image.open(paths[f]).convert("RGB")).astype("f")

        def field(k):
            return cv2.resize(
                rng.normal(size=(652 // k, 1160 // k, 2)).astype("f"),
                (1160, 652),
                interpolation=cv2.INTER_CUBIC,
            )

        for v in [0, 1, 2]:
            uv = grid(0, 0, 1160, 652)
            flow = field(24) * (0.15 + 0.16 * v) + field(4) * (0.065 + 0.06 * v)
            a = field(13) * (0.32 + 0.25 * v)
            p = blur(hi, 0.57 + 0.09 * v)
            im = sample(p, uv + flow) * 0.7 + sample(p, uv + flow + a) * 0.3
            pred = camera_response(im, prof).astype("f")
            yield f, pred[REGION], t[REGION]


def calibrate(cache):
    cv2.setNumThreads(4)
    cv2.ocl.setUseOpenCL(False)
    check = []
    m = 0.0
    for f, p, t in examples(cache):
        if f in TRAIN[::4]:
            check.append((p, t))
        else:
            m = m + fit(p, t)
    coef = solve(m)
    # Isotropic terms absorb general blur in training. Applying them across
    # high-contrast boundaries would also soften trim and panel seams.
    coef[:, 3:5] = 0

    def score(a, b):
        def g(a):
            return blur(a, 1.5)

        a, b = a - 128, b - 128
        u, v = g(a), g(b)
        return np.mean(
            (
                (2 * (g(a * b) - u * v) + 58.5225)
                / (g(a * a + b * b) - u * u - v * v + 58.5225)
            )[5:-5, 5:-5],
            dtype=float,
        )

    out = []
    for p, t in check:
        d = restore(p, coef)
        out.append([score(p, t), score((p + 0.85 * d).round().clip(0, 255), t)])
    scores = np.mean(out, axis=0)
    if not np.isfinite(scores).all() or not np.isfinite(coef).all():
        raise ValueError("Non-finite filter calibration")
    return {
        "tangent_coefficients": coef,
        "tangent_validation": scores,
        "tangent_frames": TRAIN[::4],
    }


def apply(image, calibration):
    before, after = calibration["tangent_validation"]
    if after > before:
        patch = image[REGION]
        patch[:] = np.clip(
            patch + 0.85 * restore(patch, calibration["tangent_coefficients"]), 0, 255
        )
    return calibration
