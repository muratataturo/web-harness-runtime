"""Interpolate the front and rear panels from visible detail in two training photos."""

import cv2
import numpy as np
from cpu_bake import raster
from cpu_bundle import projection
from cpu_capture import turning_pose
from door_surface import triangulate
from front_transfer import displacement
from novel_view import axis_distance
from orbit_refinement import project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid, wrap
from refine_photometric import TEST, TRAIN
from scipy.special import expit

OFFSETS = np.arange(-0.1225, 0.152, 0.005)


def sources(f):
    if f not in range(1, 37) or abs(axis_distance(f)) > 5:
        raise ValueError("Expected a view facing the front or rear")
    return [
        next(wrap(f + d * k) for k in (1, 2) if wrap(f + d * k) in TRAIN)
        for d in (-1, 1)
    ]


def region(m, plane):
    """Rasterize the closest intersection with the training-derived end panel."""
    sign = 1 if m[2, 0] < 0 else -1
    vs = plane.reshape(-1, 3)
    p, t, w = raster(vs, triangulate(plane.shape[:2]), m)
    if not len(p):
        raise ValueError("Missing end panel")
    xyz = (vs[t] * w[..., None]).sum(1)
    u, v = p % 1160, p // 1160
    left, top = u.min(), v.min()
    area = np.s_[top : v.max() + 1, left : u.max() + 1]
    index = v - top, u - left
    along, across, up = xyz.T
    mask = np.zeros((np.ptp(v) + 1, np.ptp(u) + 1), "f")
    mask[index] = (
        expit((sign * along - 1.85) * 40)
        * expit((up + 0.055) * 65)
        * expit(((0.66 if sign > 0 else 0.74) - up) * 60)
        * expit((0.835 - abs(across)) * 60)
    )
    points = np.zeros((*mask.shape, 3), "f")
    points[index] = xyz
    return area, mask, points


def cost(a, b):
    rgb = np.log1p(abs(a - b).mean(2) / 12)
    y, z = a.mean(2), b.mean(2)
    y, z = y - blur(y, 1.8), z - blur(z, 1.8)
    structure = (z - y) ** 2 / (y * y + z * z + 40)
    c = 0.4 * rgb + 0.6 * structure
    return cv2.blur(c, (7, 7)) * 0.68 + cv2.blur(c, (15, 15)) * 0.32


def footprint(p):
    """Projected area per output pixel. Nonpositive Jacobians indicate folds."""
    u, v = [
        cv2.Sobel(p.astype("f"), cv2.CV_32F, k, 1 - k, ksize=3, scale=0.125)
        for k in (1, 0)
    ]
    return blur((u[:, :, 0] * v[:, :, 1] - u[:, :, 1] * v[:, :, 0]).clip(0.025, 2), 1.5)


def estimate(f, x, photos, plane, *, weighted=True):
    ids = sources(f)
    if not set(ids).issubset(photos) or not set(photos).issubset(TRAIN):
        raise ValueError("Expected adjacent training images")
    m = turning_pose(f, x) if f in TEST else projection(f, x)
    area, mask, points = region(m, plane)
    u = grid(area[1].start, area[0].start, *mask.shape[::-1])
    z = points @ m[2, :3] + m[2, 3]
    rays = [rays_to(m, projection(j, x), u) for j in ids]
    tex = [blur(photos[j], 0.72) for j in ids]
    time = ((f - ids[0]) % 36) / ((ids[1] - ids[0]) % 36)
    coords = [project_ray(ray, z) for ray in rays]
    if weighted:
        left, right = [footprint(p) for p in coords]
        mix = time * right / (time * right + (1 - time) * left + 1e-6)
    else:
        mix = np.full(mask.shape, time, "f")

    def merge(a, b):
        return a + (b - a) * mix[..., None]

    prior = merge(*[sample(t, p) for t, p in zip(tex, coords, strict=True)])
    # Accumulate first and second depth moments and RGB together.
    total = np.zeros((*mask.shape, 6), "f")
    for dz in OFFSETS:
        a, b = [
            sample(t, project_ray(ray, z + dz))
            for t, ray in zip(tex, rays, strict=True)
        ]
        weight = np.exp(-(cost(a, b) + abs(dz) * 2.7) / 0.058)
        total[:, :, :3] += weight[..., None] * merge(a, b)
        total[:, :, 3] += weight * dz
        total[:, :, 4] += weight
        total[:, :, 5] += weight * dz**2
    if not (total[:, :, 4] > 0).all() or not np.isfinite(total).all():
        raise ValueError("Invalid fascia depth weights")
    total /= total[:, :, 4:5].copy()
    offset = total[:, :, 3]
    spread = np.sqrt((total[:, :, 5] - offset**2).clip(0))
    rgb = (
        prior + (total[:, :, :3] - prior) * np.exp(-((spread / 0.052) ** 2))[..., None]
    )
    return area, mask, rgb, mix, offset, spread


def correction(p, mask, rgb):
    # Align only the two synthetic predictions. Do not warp the camera or render.
    flow = blur(displacement(p, rgb, 8), 0.92)
    sel = (mask > 0.8) & (blur(abs(p - blur(p, 1.4)).mean(2), 1.5) > 3)
    shift = np.median(flow[sel], axis=0) if sel.any() else np.zeros(2, "f")
    uv = grid(0, 0, *mask.shape[::-1])
    b = cv2.remap(
        rgb, uv + shift, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
    )

    def err(a, b):
        return blur(abs(a - b).mean(2), 1.6)

    def detail(z):
        return z - blur(z, 2.25)

    def energy(z):
        return blur(abs(detail(z)).mean(2), 1.5)

    strength = energy(p)
    confidence = (
        mask
        * np.exp(-((err(p, b) / 22) ** 2))
        * expit((energy(b) - strength * 0.8) / (1 + strength * 0.15))
        * (strength / (strength + 5))
    )
    d = detail(b - p) + 0.33 * (b - blur(b, 1.1))
    error = err(detail(b), detail(p)) / (strength + 2.5)
    weight = confidence * (1 - np.exp(-((error / 0.45) ** 2))) * 0.44
    return (d * weight[..., None]).clip(-16, 16), weight, shift


def apply(image, f, x, photos, panels):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected omitted direction and only training photos")
    if abs(axis_distance(f)) > 5:
        return {}
    sign = 1 if turning_pose(f, x)[2, 0] < 0 else -1
    area, mask, rgb, mix, offset, spread = estimate(f, x, photos, panels[sign])
    d, weight, shift = correction(image[area], mask, rgb)
    image[area] += d
    return {
        "fascia_sources": sources(f),
        "fascia_origin": [area[1].start, area[0].start],
        "fascia_offset_m": offset,
        "fascia_spread_m": spread,
        "fascia_mix": mix,
        "fascia_weight": weight,
        "fascia_shift_px": shift,
    }
