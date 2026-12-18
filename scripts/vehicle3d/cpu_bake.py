"""CPU colour fitting and geometric retry using only the training turntable."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from part_geometry import project
from scipy.ndimage import gaussian_filter1d
from scipy.sparse import csr_matrix


def raster(v, t, m):
    """Perspective-correct weights of the front triangle at each pixel centre."""
    image = project(m, v).astype("f")
    z = (v @ m[2, :3] + m[2, 3]).astype("f")
    if (image < 0).any() or (image > [1159, 651]).any():
        raise ValueError("Body outside calibrated camera")
    p, q, r = image[t].transpose(1, 0, 2)
    a = q - p
    b = r - p
    det = a[:, 0] * b[:, 1] - a[:, 1] * b[:, 0]
    lo = np.ceil(np.minimum(np.minimum(p, q), r)).astype("i")
    hi = np.floor(np.maximum(np.maximum(p, q), r)).astype("i")
    w, h = (hi + 1 - lo).T
    size = w * h * (np.abs(det) > 1e-6)
    k = np.repeat(np.arange(len(t)), size)
    idx = np.arange(len(k)) - np.repeat(size.cumsum() - size, size)
    u = lo[k, 0] + idx % w[k]
    y = lo[k, 1] + idx // w[k]
    du = u - p[k, 0]
    dv = y - p[k, 1]
    s = (du * b[k, 1] - dv * b[k, 0]) / det[k]
    g = (a[k, 0] * dv - a[k, 1] * du) / det[k]
    valid = (s >= 0) & (g >= 0) & (s + g <= 1)
    tri = t[k[valid]]
    pixel = y[valid] * 1160 + u[valid]
    bary = np.stack([1 - s - g, s, g], 1)[valid].astype("f") / z[tri]
    inv = bary.sum(1)
    front = np.full(652 * 1160, -1.0, "f")
    np.maximum.at(front, pixel, inv)
    # A sample on a shared edge belongs to exactly one triangle.
    visible = np.flatnonzero(front[pixel] == inv)
    keep = visible[np.unique(pixel[visible], return_index=True)[1]]
    return pixel[keep], tri[keep], bary[keep] / inv[keep, None]


def fit(v, t, base, x, photos, active=None):
    """Solve for one RGB triplet per vertex with robust, damped reweighting."""
    if set(photos) != set(TRAIN) or any(
        p.shape != (652, 1160, 3) for p in photos.values()
    ):
        raise ValueError("Expected 24 native training photos")
    if active is not None:
        # A one-ring halo supports interpolation at the edit boundary.
        # Rasterize the whole body before selecting the visible local faces.
        halo = active.copy()
        halo[t[active[t].any(1)].ravel()] = True
        local = np.flatnonzero(halo)
        lookup = np.full(len(v), -1, dtype="i")
        lookup[local] = np.arange(len(local))
    blocks = []
    samples = []
    for f in TRAIN:
        p, tri, w = raster(v, t, projection(f, x))
        if active is not None:
            tri = lookup[tri]
            valid = (tri >= 0).all(1)
            p, tri, w = p[valid], tri[valid], w[valid]
        samples.append(photos[f].reshape(-1, 3)[p])
        blocks.append((tri, w))
    sample = np.concatenate(samples).astype("f")
    tri, weights = [np.concatenate(y) for y in zip(*blocks)]
    if active is not None:
        result = base.astype("f")
        if not len(tri):
            return result, []
        v, base = v[local], base[local]
    W = csr_matrix(
        (weights.ravel(), tri.ravel(), np.arange(0, 3 * len(tri) + 1, 3)),
        shape=(len(tri), len(v)),
    )
    WT = W.T.tocsr()
    rgb = base.astype("f")
    prior = rgb.copy()
    history = []
    for iteration in range(11):
        pred = W @ rgb
        diff = sample - pred
        history.append(
            float(-10 * np.log10(max(float(np.mean(diff * diff)) / 255**2, 1e-12)))
        )
        if iteration == 10:
            break
        weight = 1 / (1 + (abs(diff).mean(1, keepdims=True) / 32) ** 2)
        delta = (WT @ (weight * diff) + 0.45 * (prior - rgb)) / (WT @ weight + 0.45)
        rgb = np.clip(rgb + 1.2 * delta, 0, 255)
    a, b, c = v.T
    near = np.hypot(abs(a) - x[4], np.maximum(c, 0)) < 0.365
    rgb[(near & (abs(b) < 0.86)) | (c < -0.14) | ((c < -0.075) & (abs(a) < 1.1))] = [
        18,
        18,
        18,
    ]
    if active is not None:
        result[active] = rgb[active[local]]
        return result, history
    return rgb, history


def profile(photos, x):
    """Look for a dark-to-light boundary below the doors from low side views."""
    if set(photos) != set(TRAIN):
        raise ValueError("Invalid training split")
    X = np.linspace(-0.88, 0.88, 45)
    z = np.linspace(-0.02, -0.20, 181)
    q = np.stack(np.broadcast_arrays(X[:, None], 0.85, z[None, :]), 2)
    votes = []
    for f in [2, 4, 5, 7, 8]:
        uv = project(projection(f, x), q).astype("f")
        col = cv2.remap(photos[f], uv, None, cv2.INTER_LINEAR).mean(2)
        delta = col[:, 8:] - col[:, :-8]
        peak = np.argmax(delta, axis=1)
        votes.append(np.where(delta.max(1) > 100, z[peak + 4], np.nan))

    supported = np.isfinite(votes).sum(axis=0) >= 3
    if supported.sum() < len(X) * 0.6:
        return None
    h = np.nanmedian(np.array(votes)[:, supported], axis=0)
    return X, gaussian_filter1d(np.interp(X, X[supported], h), 1.6)


def lift_sill(v, positions, heights):
    a, _, c = v.T
    lift = (0.154 + np.interp(a, positions, heights)) * np.clip(
        (1.00 - abs(a)) / 0.13, 0, 1
    )
    dst = v.copy()
    dst[:, 2] += lift * np.clip((-c - 0.037) / 0.117, 0, 1)
    return dst


def retry(history, estimate):
    # More iterations cannot move the lower silhouette. Require both a small
    # last-step gain and repeated evidence of at least a 15 mm height error.
    return bool(
        history[-1] - history[-2] < 0.1
        and estimate is not None
        and np.median(estimate[1] + 0.154) > 0.015
    )


def bake(v, t, prior, x, photos):
    prior = prior.round().clip(0, 255).astype("f")
    rgb, history = fit(v, t, prior, x, photos)
    estimate = profile(photos, x)
    report = {
        "training_body_psnr_db": history,
        "geometry_retry": retry(history, estimate),
    }
    if report["geometry_retry"]:
        positions, heights = estimate
        candidate = lift_sill(v, positions, heights)
        paint, second = fit(candidate, t, prior, x, photos)
        # Internal proxy only. Blender checks the unchanged reference ROI later.
        report["accepted"] = second[-1] > history[-1]
        if report["accepted"]:
            v, rgb = candidate, paint
        report.update(
            sill_x_m=positions.tolist(),
            sill_z_m=heights.tolist(),
            retry_training_body_psnr_db=second,
        )
    # The windows cannot explain all directions with a single static colour.
    a, _, c = v.T
    w = np.clip((c - 0.74) * 12, 0, 1) * np.clip((1.25 - abs(a)) * 5, 0, 1)
    rgb += w[:, None] * 0.55 * (prior - rgb)
    return v, rgb, report
