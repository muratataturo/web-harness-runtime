"""Constrain the near bumper with a continuous polar surface around each axle."""

import cv2
import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE
from part_geometry import grid, project, side, wrap
from PIL import Image
from refine_photometric import TEST, TRAIN
from scipy.ndimage import gaussian_filter, gaussian_filter1d
from scipy.special import expit

ROWS = np.arange(128, 390)


def crossing(image, sign, *, high=False):
    """Outermost subpixel crossing in outward screen coordinates."""
    if high:
        cols = 990 + sign * np.arange(860)
        shade = image[:, cols].min(2).astype("f")
    else:
        cols = 580 + sign * np.arange(470)
        shade = image[128:390, cols].min(2).astype("f")
    idx = np.where(shade < 218, np.arange(len(cols)), 0).max(1).clip(0, len(cols) - 2)
    rows = np.arange(len(shade))
    a, b = shade[rows, idx], shade[rows, idx + 1]
    fraction = np.clip((218 - a) / np.maximum(1, b - a), 0, 1)
    pos = cols[idx] + sign * fraction
    if not high:
        return sign * pos
    return gaussian_filter1d(((pos + 0.5) / SCALE[0] - 0.5).astype("f"), 1.1)


def cylinder(end):
    angle, height = np.meshgrid(
        np.arange(0, 1.6, 0.005, dtype="f"),
        np.arange(-0.15, 0.815, 0.005, dtype="f"),
    )
    origin = np.stack([np.full_like(height, end * 1.35), height * 0, height], -1)
    ray = np.stack([end * np.cos(angle), np.sin(angle), height * 0], -1)
    return origin, ray


def limit(m, origin, ray, edges):
    """Intersect radial lines with each silhouette, iterating the projected row."""
    base = origin @ m[:, :3].T + m[:, 3]
    bound = np.full(origin.shape[:2], 1.2, "f")
    for flank in (-1, 1):
        direction = (ray * np.array([1, flank, 1], "f")) @ m[:, :3].T
        for sign, edge in edges.items():
            radius = 1.2
            for _ in range(3):
                h = base + np.asarray(radius, dtype="f")[..., None] * direction
                v = (h[..., 1] / h[..., 2] + 0.5) * SCALE[1] - 0.5
                u = cv2.remap(edge[:, None], np.zeros_like(v), v, cv2.INTER_LINEAR)
                den = sign * (direction[..., 0] - direction[..., 2] * u)
                t = sign * (u * base[..., 2] - base[..., 0]) / np.maximum(1, den)
                # The bundle uses metric depth and a focal length near 2100 px.
                # At grazing incidence a small edge error dominates the radius.
                radius = np.where(den > 150, t, 1.2).clip(0.50, 1.20)
            np.minimum(bound, radius, out=bound)
    return bound


def profile(m, end, radius, sign):
    """Project vertical strips of both flanks and retain the outermost intersection."""
    origin, ray = cylinder(end)
    xyz = origin + radius[..., None] * ray
    bound = np.full(len(ROWS), -1e4, "f")
    for flank in (-1, 1):
        uv = project(m, xyz * [1, flank, 1]).astype("f")
        lower, upper = uv[:-1], uv[1:]
        y = np.ceil(upper[..., 1]).astype(int)
        for j in range(int(np.ceil(np.max(lower[..., 1] - upper[..., 1]))) + 1):
            row = y + j
            valid = (row >= ROWS[0]) & (row <= ROWS[-1]) & (row <= lower[..., 1])
            a, b = upper[valid], lower[valid]
            t = (row[valid] - a[:, 1]) / np.maximum(b[:, 1] - a[:, 1], 1e-5)
            pos = a[:, 0] * (1 - t) + b[:, 0] * t
            np.maximum.at(bound, row[valid] - ROWS[0], sign * pos)
    return bound


def calibrate(x, photos):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected only training bumper photos")
    edges = {i: {s: crossing(photos[i], s, high=True) for s in (-1, 1)} for i in TRAIN}
    result = {}
    for end in (-1, 1):
        origin, ray = cylinder(end)
        bounds = [
            limit(projection(i, x).astype("f"), origin, ray, edges[i]) for i in TRAIN
        ]
        # Keep the sharper corners of the tail and smooth the rounder nose.
        result[end] = gaussian_filter(
            np.minimum.reduce(bounds), (1, 5 if end > 0 else 1)
        )
    return result


def displacement(delta, bias):
    """Only draw overhang back toward the body. Ignore uncertain large errors."""
    window = expit((ROWS - 195) * 0.25) * expit((341 - ROWS) * 0.25)
    gate = window * np.exp(-((delta / 5) ** 4))
    residual = gaussian_filter1d((delta + bias) * gate, 1.6)
    # Keep small corrections conservative but move more of a clear overhang.
    gain = 0.63 + 0.20 * np.clip(-residual - 1.4, 0, 1)
    return gain * residual * np.clip(-residual / 0.4, 0, 1)


def apply(image, f, x, models, cache):
    if f not in TEST or set(models) != {-1, 1}:
        raise ValueError("Expected a held-out view and both bumper surfaces")
    m = turning_pose(f, x)
    end = 1 if m[2, 0] < 0 else -1
    sign = -end * side(f)
    radius = models[end]
    ids = [wrap(f - 1), wrap(f + 1)]
    if not set(ids).issubset(TRAIN):
        raise ValueError("Unexpected bumper source")
    differences = []
    for i in ids:
        with Image.open(cache / "references" / f"spin-{i:02}.jpg") as source:
            edge = crossing(np.asarray(source.convert("RGB")), sign)
        differences.append(edge - profile(projection(i, x), end, radius, sign))
    bias = gaussian_filter1d(np.clip(differences, 0, 2).mean(0), 6)
    edge = crossing(image, sign)
    shift = displacement(profile(m, end, radius, sign) - edge, bias)
    uv = grid(0, 0, 1160, len(ROWS))
    distance = np.maximum(edge[:, None] - sign * uv[..., 0], 0)
    uv[..., 0] -= sign * shift[:, None] * np.exp(-0.5 * (distance / 5) ** 2)
    image[128:390] = cv2.remap(
        image[128:390], uv, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
    )
    return {
        "curve_radius_m": radius,
        "curve_end": end,
        "curve_shift_px": shift,
        "curve_bias_px": bias,
        "curve_sources": ids,
    }
