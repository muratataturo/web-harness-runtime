"""Reproject stereo source points with bilinear coverage and per-pixel depth ordering."""

from typing import NamedTuple

import cv2
import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from depth_agreement import roof_guard
from orbit_refinement import project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid
from perimeter import REGION
from refine_photometric import TEST, TRAIN
from source_stereo import fit_pair, pairs, visibility

GATED = ("points-gated", "points-native-gated")

MODES = (
    "points-side",
    "points-cross",
    "points-both",
    "points-native",
    "points-twice",
    "points-three",
    "points-native-twice",
    *GATED,
)


def neighbours(f, cross):
    _, left, right, _ = pairs(f)
    a, b = left[0], right[0]
    return [(a, b), (b, a)] if cross else [left, right]


def scatter(uv, d, reliability, shape):
    """Accumulate coverage on a regular grid, keeping track of depth spread."""
    if uv.shape != (d.size, 2) or d.ndim != 1 or d.shape != reliability.shape:
        raise ValueError("Invalid reprojection shapes")
    if (
        not (
            np.isfinite(uv).all()
            and np.isfinite(d).all()
            and np.isfinite(reliability).all()
        )
        or np.any(d <= 0)
        or np.any(reliability < 0)
    ):
        raise ValueError("Invalid projected points")
    h, w = shape
    x, y = np.floor(uv).astype("i").T
    dx, dy = (uv - np.stack([x, y], axis=1)).astype("f").T
    bins = []
    for i, j, mass in (
        (0, 0, (1 - dx) * (1 - dy)),
        (1, 0, dx * (1 - dy)),
        (0, 1, (1 - dx) * dy),
        (1, 1, dx * dy),
    ):
        valid = (x + i >= 0) & (x + i < w) & (y + j >= 0) & (y + j < h) & (mass > 0.002)
        bins.append(
            (
                (y[valid] + j) * w + x[valid] + i,
                d[valid],
                reliability[valid],
                mass[valid],
            )
        )
    idx, depth, q, coverage = [np.concatenate(a) for a in zip(*bins)]
    front = np.full(w * h, np.inf, "f")
    reliable = (q > 0.12) & (coverage > 0.08)
    np.minimum.at(front, idx[reliable], depth[reliable])
    # Prefer the front of a discontinuity while tolerating stereo noise.
    behind = (depth - front[idx] - 0.04).clip(0, 0.35)
    weight = coverage * (q + 0.035) ** 2 / (1 + (behind / 0.055) ** 2)

    def accumulate(v):
        return np.bincount(idx, weights=v, minlength=h * w).reshape(h, w)

    total = accumulate(weight)

    def mean(v):
        return accumulate(v * weight) / np.maximum(total, 1e-12)

    z = mean(depth)
    spread = np.sqrt((mean(depth * depth) - z * z).clip(0))
    conf = mean(q) * accumulate(coverage).clip(0, 1) / (1 + (spread / 0.085) ** 2)
    return z.astype("f"), conf.astype("f")


def transport(camera, other, depth, trust, shift, tex):
    """Map a reconstructed point to the new camera, then sample at full photo resolution."""
    src = depth[REGION]
    valid = src > 0
    coords = grid(140, 70, *src.shape[::-1])
    ray = rays_to(other, camera, coords)
    pts = ray[0][valid] * src[valid, None] + ray[1]
    uv = pts[:, :2] / pts[:, 2:3] - np.float32([140, 70]) - shift
    z, w = scatter(uv, pts[:, 2], trust[REGION][valid], src.shape)
    # Fill tiny holes only. Leave confidence at zero for unobserved points.
    valid = z > 0
    fallback = blur(z, 1.2) / np.maximum(1e-6, blur(valid.astype("f"), 1.2))
    z = np.where(valid, z, np.where(fallback > 0, fallback, 10.0)).astype("f")
    pos = project_ray(rays_to(camera, other, coords + shift), z)
    y = sample(tex, pos)
    return np.stack([y, w, z])


def second_weight(match):
    """Leave supported surfaces close to the first estimate."""
    strength = (match * 2).clip(0, 1)
    return blur(1 - strength.max(0), 2.5)


def variants(f, x, depths, photos, shift, modes, *, nominal=None):
    """Use the same two source images with independent stereo partners."""
    if (
        set(photos) != set(TRAIN)
        or set(depths) != set(TRAIN)
        or not set(modes) <= set(MODES)
    ):
        raise ValueError("Expected training images and point modes")
    if shift.shape != (2,) or not np.isfinite(shift).all():
        raise ValueError("Invalid point projection shift")
    camera = turning_pose(f, x) if f in TEST else projection(f, x)

    gated = set(modes).intersection(GATED)
    if gated and nominal is None:
        raise ValueError("Expected nominal depth for second-pass weighting")
    side_depths = {}

    def views(cross):
        points = []
        for i, j in neighbours(f, cross):
            depth, trust = fit_pair(x, depths, photos, i, j)
            if gated and not cross:
                side_depths[i, j] = depth, trust
            tex = blur(photos[i].mean(2, dtype="f") - 128, 0.75)
            points.append(transport(camera, projection(i, x), depth, trust, shift, tex))
        return np.stack(points)

    if set(modes) - {"points-cross"}:
        side = views(False)
    if set(modes) - {"points-side"}:
        cross = views(True)
    if gated:
        support = visibility(f, x, nominal, shift, side_depths, inner_only=True)
        gate = second_weight(np.stack([match for _, match in support]))
    if set(modes) - {"points-side", "points-cross"}:
        combined = np.concatenate([side, cross])
    for mode in modes:
        if mode == "points-side":
            yield mode, side
        elif mode == "points-cross":
            yield mode, cross
        else:
            yield mode, (combined, gate) if mode in GATED else combined


class Evidence(NamedTuple):
    score: np.ndarray
    raw: np.ndarray
    normalised: np.ndarray
    detail: np.ndarray
    similarity: np.ndarray
    ratio: np.ndarray
    depth: np.ndarray


def local(image, w, sigma):
    return blur(image * w, sigma) / np.maximum(blur(w, sigma), 1e-5)


def gradients(a):
    return [cv2.Sobel(a, -1, i, 1 - i, ksize=3, scale=0.125) for i in (1, 0)]


def candidates(y, points):
    # Retain point support and discount locally inconsistent depth, exposure and texture.
    rows = []
    hp = y - blur(y, 3.5)
    energy = blur(hp * hp, 1.75)
    for im, conf, z in points:
        w = np.minimum(1, conf * 1.8)
        low = local(im, w, 3.5)
        high = im - low
        mag = local(high * high, w, 1.75)
        corr = local(hp * high, w, 1.75) / np.sqrt((mag + 16) * (energy + 16))
        ratio = np.sqrt((energy + 36) / (mag + 36)).clip(0.5, 2)
        bias = local(im - y, w, 2)
        quality = np.exp(-abs(bias) / 40) * (0.1 + 0.9 * corr.clip(0, 1) ** 2)
        strength = w * quality
        raw = im - y
        high = (high * ratio - hp).clip(-45, 45)
        plain = (raw - bias).clip(-45, 45)
        rows.append((strength, raw.clip(-45, 45), high, plain, corr, ratio, z))
    return Evidence(
        *(
            np.stack(column).astype("f", copy=False)
            for column in zip(*rows, strict=True)
        )
    )


def signals(p, points, mask, height, shift):
    """Combine projected detail and two local motion estimates with twelve confidence terms."""
    y = p.mean(2, dtype="f") - 128
    rows = candidates(y, points)
    score = rows.score
    total = score.sum(0)

    def avg(values):
        return np.sum(values * score, 0) / (0.04 + total)

    raw, residual, plain = [avg(v) for v in (rows.raw, rows.normalised, rows.detail)]
    bias = blur(raw, 2.6)
    # Estimate displacement from weighted brightness residuals at two scales.
    gx, gy = gradients(y)

    def solve(sigma):
        def g(v):
            return blur(v * total, sigma)

        xx, xy, yy, xt, yt = [
            g(a * b)
            for a, b in ((gx, gx), (gx, gy), (gy, gy), (gx, residual), (gy, residual))
        ]
        xx += 11
        yy += 11
        det = xx * yy - xy * xy
        dx = (yy * xt - xy * yt) / det
        dy = (xx * yt - xy * xt) / det
        return gx * dx, gy * dy

    ux, uy = solve(1.5)
    vx, vy = solve(4)
    parts = [
        residual,
        plain,
        raw - bias,
        bias - blur(bias, 6),
        ux,
        uy,
        vx + vy,
        y - blur(y, 1.45),
    ]
    left, right = score[::2].sum(0), score[1::2].sum(0)
    both = np.sqrt(left * right).clip(0, 1)
    trust = blur(total, 1.7).clip(0, 1)
    disagreement = blur(avg((rows.normalised - residual) ** 2), 1.6)
    consistent = 1 / (1 + disagreement / 36)
    detail = blur(abs(y - blur(y, 0.95)), 1.7)
    grain = detail / (detail + 4)
    depth = rows.depth
    z_match = blur(np.mean(1 / (1 + ((depth[::2] - depth[1::2]) / 0.05) ** 2), 0), 1.5)
    mods = [
        1,
        trust,
        both,
        consistent,
        z_match,
        grain,
        avg(rows.similarity),
        avg(rows.ratio) - 1,
        trust * grain,
        consistent * grain,
        z_match * trust,
        both * consistent,
    ]
    guard = (
        roof_guard(height, np.linalg.norm(shift)) * mask * trust / (trust + 0.1)
    ).astype("f")
    return np.stack(
        [part.clip(-16, 16) * guard * m for part in parts for m in mods], axis=2
    ).astype("f")
