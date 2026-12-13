"""Use two adjacent views and one reflected view to estimate depth around the cabin."""

import cv2
import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE, project_ray, rays_to
from part_geometry import blur, grid, rays, wrap
from perimeter import REGION, surface
from refine_photometric import TEST, TRAIN
from scipy.special import expit

OFFSETS = np.arange(-0.16, 2.45, 0.02, dtype="f")


def sources(f):
    # Also support checking the method inside the training split. Never
    # include the centre photo itself or count a neighbour twice.
    if f not in range(1, 37):
        raise ValueError("Invalid camera number")
    ids = [
        next(wrap(f + sign * step) for step in (1, 2) if wrap(f + sign * step) in TRAIN)
        for sign in (-1, 1)
    ] + [wrap(28 - f)]
    if f in ids or len(set(ids)) != 3 or not set(ids).issubset(TRAIN):
        raise ValueError("Expected three distinct training sources")
    return ids


def region(m, body, faces):
    depth, support = surface(m, body, faces)
    uv = grid(140, 70, *depth.shape[::-1])
    eye, ray = rays(m, uv)
    points = eye + ray * depth[..., None]
    z = points[..., 2]
    mask = support * expit((z - 0.68) * 100) * expit((1.106 - z) * 120)
    u, v, w, h = cv2.boundingRect((mask > 0.02).astype("uint8"))
    if not w or not h or np.any(depth <= 0) or not np.isfinite(depth).all():
        raise ValueError("Invalid cabin geometry")
    crop = np.s_[v : v + h, u : u + w]
    xyz = points[crop]
    gate = (
        expit((1.68 - abs(xyz[..., 0])) * 50)
        * expit((xyz[..., 2] - 0.734) * 100)
        * expit((1.092 - xyz[..., 2]) * 98)
    )
    return crop, uv[crop], depth[crop], mask[crop].astype("f") * gate


def observations(f, x, m, photos, uv, depth):
    ids = sources(f)
    if set(photos) != set(TRAIN):
        raise ValueError("Invalid training photo split")
    cameras = [projection(i, x) for i in ids]
    cameras[2] = cameras[2] @ np.diag([1, -1, 1, 1])
    pitch = abs(np.rad2deg(np.arcsin(m[2, 2]) - np.arcsin(cameras[2][2, 2])))
    maps = [rays_to(m, other, uv) for other in cameras]
    textures = [blur(photos[i], 0.76) for i in ids]

    def fetch(offset):
        values = []
        for tex, mapping in zip(textures, maps, strict=True):
            coords = project_ray(mapping, depth + offset)
            values.append(
                cv2.remap(
                    tex,
                    ((coords + 0.5) * SCALE - 0.5).astype("f"),
                    None,
                    cv2.INTER_LINEAR,
                    borderMode=cv2.BORDER_REPLICATE,
                ).astype("f")
            )
        return values

    return fetch, pitch


def cost(a, b):
    mismatch = 10 * np.log1p(np.abs(a - b).mean(2) / 10)
    return 0.60 * cv2.blur(mismatch, (7, 7)) + 0.40 * cv2.blur(mismatch, (17, 17))


def estimate(fetch, prior):
    """Integrate colour and depth moments without storing a full cost volume."""
    shape = prior.shape[:2]
    sums = np.zeros((*shape, 8), "f")
    total = np.zeros(shape, "f")
    peak = np.full(shape, -np.inf, "f")
    for dz in OFFSETS:
        a, b, reflected = fetch(dz)
        ea, eb = cost(a, reflected), cost(b, reflected)
        # One of the two neighbours can be occluded by the near pillar.
        penalty = 0.86 * np.minimum(ea, eb) + 0.14 * np.maximum(ea, eb)
        penalty += 0.75 * cost(prior, reflected)
        log_weight = -(penalty + abs(dz) * 0.94) / 1.1
        peak = np.maximum(peak, log_weight)
        weight = np.exp(log_weight)
        neighbour = a + (b - a) * expit((ea - eb) / 1.4)[..., None]
        sums[..., :3] += reflected * weight[..., None]
        sums[..., 3:6] += neighbour * weight[..., None]
        sums[..., 6] += weight * dz
        sums[..., 7] += weight * dz**2
        total += weight
    if not (total > 0).all() or not np.isfinite(sums).all():
        raise ValueError("Invalid depth weights")
    sums /= total[..., None]
    offset = sums[..., 6]
    spread = np.sqrt(np.maximum(0, sums[..., 7] - offset**2))
    rgb = 0.75 * sums[..., :3] + 0.25 * sums[..., 3:6]
    return rgb, offset, spread, peak


def correction(p, rgb, spread, peak, mask, pitch):
    y = p.mean(2) - 128
    variance = np.maximum(0, blur(y * y, 2) - blur(y, 2) ** 2)
    diff = rgb - p
    change = blur(abs(diff).mean(2), 1.7)
    detail = blur(abs(diff - blur(diff, 1.65)).mean(2), 2)
    edges = detail / (3.5 + np.sqrt(variance) * 0.32)
    confidence = np.exp(-((change / 23) ** 2) - (spread / 0.62) ** 2)
    weight = mask * confidence * expit((peak + 18) / 3) * np.exp(-0.88 * edges**2)
    delta = 0.60 * weight[..., None] * (diff + 0.45 * (rgb - blur(rgb, 1)))
    delta = delta.clip(-14, 14)
    # At dissimilar elevations, reject broad lighting changes in the transfer.
    amount = 0.88 * np.clip((pitch - 4) / 3, 0, 1)
    return delta - amount * blur(delta, 3.6), weight


def apply(image, f, x, body, faces, photos):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected an omitted view and training photos only")
    m = turning_pose(f, x)
    crop, uv, depth, mask = region(m, body, faces)
    fetch, pitch = observations(f, x, m, photos, uv, depth)
    p = image[REGION][crop]
    rgb, offset, spread, peak = estimate(fetch, p)
    delta, weight = correction(p, rgb, spread, peak, mask, pitch)
    p += delta
    return {
        "sweep_origin": uv[0, 0].astype(int),
        "sweep_sources": sources(f),
        "sweep_offset_m": offset,
        "sweep_spread_m": spread,
        "sweep_weight": weight,
    }
