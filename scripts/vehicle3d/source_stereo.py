"""Reconstruct each source view from a second photograph on the same side."""

import cv2
import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE, project_ray, rays_to
from part_geometry import blur, grid
from perimeter import REGION
from refine_photometric import TEST, TRAIN
from scipy.ndimage import distance_transform_edt
from texture_motion import sources

MODES = (
    "stereo-near",
    "stereo-match",
    "stereo-joint",
    "stereo-refit",
    "stereo-native",
    "stereo-twice",
)


def bilinear(a, q):
    return cv2.remap(a, q, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


def pairs(f):
    """Use the outer and inner photographs on each side as a stereo pair."""
    ids, _ = sources(f)
    a, b, c, d = ids
    return [(a, b), (b, a), (c, d), (d, c)]


def descriptor(photo):
    y = photo.mean(2, dtype="f") - 128
    lo = blur(y, 3.8)
    contrast = blur(y, 0.82) - lo
    return np.stack([lo, contrast / np.sqrt(49 + blur(contrast * contrast, 3.5))], 2)


def fit_pair(x, depths, photos, i, j):
    """Sweep metric depths at half resolution and interpolate the minimum cost."""
    if i == j or i not in TRAIN or j not in TRAIN:
        raise ValueError("Expected two distinct training views")
    if set(photos) != set(TRAIN) or set(depths) != set(TRAIN):
        raise ValueError("Expected training photos and depth buffers only")

    uv = grid(140, 70, 880, 370)
    z = depths[i][REGION]
    if not np.isfinite(z).all() or z.max() <= 0 or z.min() < 0:
        raise ValueError("Invalid source Z-buffer")
    nearest = distance_transform_edt(
        z == 0, return_distances=False, return_indices=True
    )
    base = blur(blur(z[tuple(nearest)], 2), 3)
    uv = uv[::2, ::2].copy()
    base = base[::2, ::2].copy()
    coords = (uv + 0.5) * SCALE - 0.5
    ref = bilinear(descriptor(photos[i]), coords)
    target = descriptor(photos[j])
    rays = rays_to(projection(i, x), projection(j, x), uv)
    steps = np.r_[np.arange(-0.30, 0.56, 0.012), np.arange(0.58, 1.99, 0.032)].astype(
        "f"
    )
    costs = []
    for offset in steps:
        other = bilinear(target, (project_ray(rays, base + offset) + 0.5) * SCALE - 0.5)
        diff = abs(ref - other)
        cost = diff[:, :, 0].clip(0, 50) * 0.009 + diff[:, :, 1].clip(0, 1.5)
        costs.append(
            0.65 * cv2.blur(cost, (3, 3))
            + 0.35 * cv2.blur(cost, (7, 7))
            + abs(offset) * 0.136
        )
    costs = np.stack(costs)
    index = np.argmin(costs, 0)

    def take(k):
        return np.take_along_axis(costs, k[None], 0)[0]

    best = take(index)
    left_cost = take(np.maximum(index - 1, 0)) - best
    right_cost = take(np.minimum(index + 1, len(steps) - 1)) - best
    offset = (
        steps[index]
        + 0.5
        * (left_cost - right_cost)
        / (0.01 + left_cost + right_cost)
        * np.gradient(steps)[index]
    )
    dz = cv2.medianBlur(offset.astype("f"), 3)
    residual = np.abs(dz - offset)
    strength = np.sqrt(cv2.blur(ref[:, :, 1] ** 2, (5, 5)))
    confidence = np.exp(-best * 1.35 - residual * 14) * strength / (0.15 + strength)
    full = grid(0, 0, 880, 370) * 0.5
    out = depths[i].copy()
    out[REGION] = np.where(z > 0, bilinear(base + dz, full), 0)
    trust = np.zeros_like(out)
    trust[REGION] = (z > 0) * bilinear(confidence, full)
    return out, trust


def visibility(f, x, z, shift, paired, *, inner_only=False):
    """Measure occlusion and depth agreement separately at each projected point."""
    camera = turning_pose(f, x) if f in TEST else projection(f, x)
    local = grid(0, 0, *z.shape[::-1]) + shift
    z = bilinear(z, local)
    uv = local + np.float32([140, 70])
    ids = pairs(f)
    for pair in ids[1:3] if inner_only else ids:
        depth, trust = paired[pair]
        ray = rays_to(camera, projection(pair[0], x), uv)
        pos = project_ray(ray, z)
        actual = ray[0][:, :, 2] * z + ray[1][2]
        # Attenuate occluded points more when the source depth is reliable.
        sampled = bilinear(depth, pos)
        gap = actual - sampled
        conf = bilinear(trust, pos)
        covered = bilinear((depth > 0).astype("f"), pos)
        weight = 0.25 + 0.75 * (2 * conf).clip(0, 1)
        visible = covered * (
            1 - weight * (1 - 1 / (1 + ((gap - 0.03).clip(0, 0.5) / 0.065) ** 2))
        )
        support = conf / (1 + (gap / 0.055) ** 2)
        yield np.stack([blur(visible, 1.25), blur(support, 1.25)])


def apply_support(data, vis, match, mode):
    output = data.copy()
    if mode == "stereo-near":
        output[:, 1] = vis
    elif mode in ("stereo-match", "stereo-native"):
        output[:, 1] = (match * 2).clip(0, 1)
    elif mode in ("stereo-joint", "stereo-refit", "stereo-twice"):
        output[:, 1] = np.sqrt(data[:, 1] * vis) * (
            0.18 + 0.82 * (match * 2).clip(0, 1)
        )
    else:
        raise ValueError("Unknown stereo correction")
    return output


def refine(f, x, z, paired):
    """Search for a consistent depth supported by the two nearest source reconstructions."""
    camera = turning_pose(f, x) if f in TEST else projection(f, x)
    uv = grid(140, 70, *z.shape[::-1])
    candidates = np.arange(-10, 11, dtype="f") * 0.008
    scores = []
    for pair in pairs(f)[1:3]:
        depth, trust = paired[pair]
        ray = rays_to(camera, projection(pair[0], x), uv)
        info = np.stack([depth, trust], 2)
        costs = []
        for delta in candidates:
            pos = project_ray(ray, z + delta)
            sample = bilinear(info, pos)
            gap = ray[0][:, :, 2] * (z + delta) + ray[1][2] - sample[:, :, 0]
            costs.append(sample[:, :, 1] / (1 + (gap / 0.027) ** 2))
        scores.append(np.stack(costs))
    left, right = scores
    quality = left + right + 1.5 * np.sqrt(left * right)
    weights = np.exp(
        5 * (quality - quality.max(0)) - (candidates[:, None, None] / 0.044) ** 2
    )
    dz = np.sum(weights * candidates[:, None, None], 0) / weights.sum(0)
    return z + blur(dz, 1.15)
