"""Transfer details from pairs of training photos with shared visible depth."""

import cv2
import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from depth_agreement import BracketingViews, pitch_difference
from edge_consensus import sources
from framing import texture_mask
from orbit_refinement import SCALE, project_ray, rays_to
from pair_confidence import aligned_pairs, proposal, refine
from panel_optics import sample
from part_geometry import blur, grid, rays
from perimeter import REGION, surface
from PIL import Image
from refine_photometric import TRAIN
from scipy.special import expit

PAIRS = ((0, 1), (0, 2), (1, 2))
OFFSETS = np.r_[
    np.arange(-0.21, 0.215, 0.01),
    np.arange(0.22, 0.55, 0.025),
    np.arange(0.56, 1.95, 0.04),
].astype("f")


def features(y, sigma):
    low = blur(y, sigma)
    source = y if sigma == 2 else blur(y, 0.72)
    return np.stack([low, 10 * np.arcsinh((source - low) / 7)], 2)


def distance(a, b):
    diff = abs(a - b)
    cost = diff[:, :, 1].clip(0, 12) + 0.18 * diff[:, :, 0].clip(0, 50)
    return 0.6 * cv2.blur(cost, (5, 5)) + 0.4 * cv2.blur(cost, (13, 13))


def search(patch, photos, maps, nominal, stereo, *, pairs=PAIRS, stride=1):
    """Search each pair independently, retaining the best match per pixel."""
    channels = [features(photo.mean(2, dtype="f"), 3.4) for photo in photos]
    prior = features(patch.mean(2), 2)
    base = blur(nominal, 3)
    best = np.full((len(pairs), *base.shape), np.inf, "f")
    offsets = np.zeros_like(best)

    def observe(channel, mapping, depth):
        coords = project_ray(mapping, depth)
        return cv2.remap(channel, (coords + 0.5) * SCALE - 0.5, None, cv2.INTER_LINEAR)

    for dz in OFFSETS[::stride]:
        depth = base + dz
        values = [observe(t, m, depth) for t, m in zip(channels, maps, strict=True)]
        errors = [distance(v, prior) for v in values]
        penalty = 0.75 * abs(depth - stereo).clip(0, 1)
        for k, (i, j) in enumerate(pairs):
            cost = (
                distance(values[i], values[j])
                + 0.35 * (errors[i] + errors[j])
                + abs(dz) * 2.4
                + penalty
            )
            better = cost < best[k]
            np.copyto(best[k], cost, where=better)
            np.copyto(offsets[k], dz, where=better)
    if not np.isfinite(best).all():
        raise ValueError("Invalid pair depth search")
    prob = np.exp(-(best - best.min(0)) / 0.85)
    return base, offsets, prob / prob.sum(0)


def displacement(a, b):
    """Estimate only a texture translation from reversible feature tracks."""
    a, b = [cv2.cvtColor(i, cv2.COLOR_RGB2GRAY) for i in (a, b)]
    points = cv2.goodFeaturesToTrack(a, 4000, 0.0003, 4, blockSize=4)
    if points is None:
        return np.zeros(2, "f")
    points = points[:, 0]
    args = {"winSize": (15, 15), "maxLevel": 1}
    uv, s, e = cv2.calcOpticalFlowPyrLK(a, b, points, None, **args)
    back, s1, _ = cv2.calcOpticalFlowPyrLK(b, a, uv, None, **args)
    good = (
        (s * s1)[:, 0].astype(bool)
        & (e[:, 0] < 14)
        & (np.linalg.norm(back - points, axis=1) < 0.6)
        & (np.linalg.norm(uv - points, axis=1) < 6)
    )
    if good.sum() < 12:
        return np.zeros(2, "f")
    return np.median((uv - points)[good], axis=0).round(2)


def transfer(patch, a, b, weight):
    """Reject differences in lighting or structure before and after registration."""
    blend = (a + b) * 0.5
    shift = displacement(
        patch.astype("uint8"), blend.round().clip(0, 255).astype("uint8")
    )
    uv = grid(0, 0, *patch.shape[1::-1]) + shift

    def align(v):
        return cv2.remap(v, uv, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)

    def magnitude(v, sigma):
        return blur(abs(v).mean(2), sigma)

    def detail(v, sigma, radius):
        return magnitude(v - blur(v, sigma), radius)

    d = blend - patch
    ratio = detail(d, 2, 1.5) / (detail(patch, 2, 1.7) + 5)
    confidence = np.exp(
        -0.75 * ratio**2
        - (magnitude(a - b, 1.7) / 27) ** 2
        - (magnitude(d, 1.7) / 35) ** 2
    )
    change = align(blend) - patch
    err = detail(change, 1.5, 2) / (detail(patch, 1.5, 2) + 4)
    trust = align(confidence * weight).clip(0, 1) * np.exp(
        -0.7 * err**2 - (magnitude(change, 2) / 33) ** 2
    )
    return change * trust[..., None], shift


def paint_mask(points):
    """Avoid side paint where highlights move independently of the surface."""
    x, _, z = points.transpose(2, 0, 1)
    return (
        expit((z - 0.06) * 30) * expit((0.735 - z) * 40) * expit((1.72 - abs(x)) * 30)
    )


def apply(image, f, x, body, faces, photos, depth):
    ids = sources(f)
    if (
        set(photos) != set(TRAIN)
        or depth.shape != (432, 896)
        or not np.isfinite(depth).all()
        or depth.min() <= 0
    ):
        raise ValueError("Invalid depth or training split for paired projections")
    m = turning_pose(f, x)
    patch = image[REGION]
    uv = grid(140, 70, *patch.shape[1::-1])
    nominal, _ = surface(m, body, faces)
    eye, ray = rays(m, uv)
    points = eye + ray * nominal[..., None]
    side = paint_mask(points)
    cameras = [projection(i, x) for i in ids]
    cameras[2] = cameras[2] @ np.diag([1, -1, 1, 1])
    maps = [rays_to(m, other, uv) for other in cameras]
    images = [photos[i] for i in ids]
    base, dz, weights = search(patch, images, maps, nominal, depth[6:376, 12:892])
    textures = [blur(t, 0.72) for t in images]
    total = np.zeros_like(patch)
    shifts = []
    for k, indices in enumerate(PAIRS):
        a, b = [
            sample(textures[i], project_ray(maps[i], base + dz[k])) for i in indices
        ]
        delta, shift = transfer(patch, a, b, weights[k])
        total += delta
        shifts.append(shift)
    residual = (0.36 * total * (1 - side[..., None])).clip(-17, 17)
    if not np.isfinite(residual).all():
        raise ValueError("Nonfinite paired projection")
    paired = (patch + residual).round().clip(0, 255)
    intermediate = image.copy()
    intermediate[REGION] = paired
    data = {
        "pair_sources": ids,
        "pair_offset_mm": (dz * 1000).round().astype("int16"),
        "pair_shift_px": np.asarray(shifts),
        "pair_weight": (weights * 255).round().astype("uint8"),
        "pair_delta": residual.round().astype("int8"),
    }

    observations = aligned_pairs(
        PAIRS, textures, maps, base, data["pair_offset_mm"], data["pair_shift_px"]
    )
    observations = list(observations)
    proposed = proposal(patch, observations, side)
    refined, extra = refine(
        patch, paired, proposed, points[..., 2], data["pair_shift_px"]
    )
    patch[:] = refined
    views = BracketingViews(
        observations,
        data["pair_offset_mm"],
        data["pair_shift_px"],
        points[..., 2],
        pitch_difference(m, cameras[2]),
    )
    stereo = (textures[:2], maps[:2], base)
    return data | extra, Image.fromarray(intermediate.astype("uint8")), views, stereo


def coverage(before, image, intermediate=None):
    """Changing the colour of a bright surface must not erase its coverage."""
    prior = Image.fromarray(before.round().clip(0, 255).astype("uint8"))
    mask = texture_mask(prior) | texture_mask(image)
    if intermediate is not None:
        mask |= texture_mask(intermediate)
    return mask
