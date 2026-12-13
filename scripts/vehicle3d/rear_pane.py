"""Estimate two effective projection depths through the tailgate on CPU."""

import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from novel_view import axis_distance
from panel_optics import pane_rays, sample
from part_geometry import blur, project, rays
from perimeter import opposite_view
from refine_photometric import TEST
from scipy.special import expit
from skimage.metrics import structural_similarity

# Pairs around the rear axis, including mismatches of 0, 10 and 20 degrees.
PAIRS = ((11, 17), (13, 16), (14, 13), (14, 16))
SECTIONS = np.arange(-190, 11, 5) / 100


def region(m):
    origin, uv, z, mask = pane_rays(m, 5)
    eye, ray = rays(m, uv)
    glass = eye + ray * z[..., None]
    up = glass[..., 2]
    # Stay inside the trim and above the asymmetric wiper at the lower edge.
    core = (
        mask
        * expit((up - 0.871) * 160)
        * expit((1.042 - up) * 150)
        * expit((0.458 - abs(glass[..., 1])) * 130)
    )
    return origin, uv, eye, ray, core


def section(eye, ray, source, photo, pos):
    t = (pos - eye[0]) / ray[..., 0]
    if not np.isfinite(t).all() or t.min() <= 0:
        raise ValueError("Invalid rear projection")
    xyz = eye + ray * t[..., None]
    return sample(photo, project(source @ np.diag([1, -1, 1, 1]), xyz))


def loss(target, candidate, w):
    _, local = structural_similarity(
        target,
        candidate,
        channel_axis=2,
        gaussian_weights=True,
        data_range=255,
        full=True,
    )
    return np.array(
        [
            np.average(1 - local.mean(2), weights=w),
            np.average(abs(candidate - target).mean(2), weights=w),
        ]
    )


def select(errors, omit=()):
    independent = [
        values for pair, values in errors.items() if not set(pair).intersection(omit)
    ]
    if not independent or not np.isfinite(independent).all():
        raise ValueError("Insufficient independent rear calibration pairs")
    return SECTIONS[np.mean(independent, axis=0).argmin(axis=0)]


def validate_fit(errors, cases):
    # For each direction, discard every pair containing either camera
    # when choosing depths. Intrinsics and camera poses remain shared.
    results = []
    for pair, (reference, w, texture) in cases.items():
        detail, tone = select(errors, omit=pair)
        base = texture(detail)
        results.append(
            [loss(reference, base, w), loss(reference, combine(base, texture(tone)), w)]
        )
    return np.asarray(results)


def calibrate(x, photos):
    ids = {i for pair in PAIRS for i in pair}
    if set(photos) != set(TRAIN) or not ids.issubset(TRAIN):
        raise ValueError("Expected only training views")
    textures = {i: blur(photos[i], 0.73) for i in ids}

    def case(i, j):
        _, uv, eye, ray, w = region(projection(i, x))
        source = projection(j, x)

        def texture(pos):
            return section(eye, ray, source, textures[j], pos)

        return sample(textures[i], uv), w, texture

    cases = {pair: case(*pair) for a, b in PAIRS for pair in [(a, b), (b, a)]}
    errors = {
        pair: [loss(target, texture(pos), w) for pos in SECTIONS]
        for pair, (target, w, texture) in cases.items()
    }
    depths = select(errors)
    single, dual = validate_fit(errors, cases).mean(axis=0)
    print("Rear pane validation (1-SSIM, MAE)", single, dual)
    if not (dual < single).all():
        depths[1] = depths[0]
    return depths


def combine(detail, tone):
    return detail + blur(tone - detail, 6)


def apply(image, f, x, photos, depths):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected omitted view with training sources only")
    m = turning_pose(f, x)
    if m[2, 0] <= 0 or abs(axis_distance(f)) > 2:
        return {}
    i = opposite_view(f)
    source = projection(i, x)
    if abs(np.arcsin(m[2, 2]) - np.arcsin(source[2, 2])) > np.deg2rad(3):
        return {}
    origin, _, eye, ray, core = region(m)
    tex = blur(photos[i], 0.73)
    estimate = combine(*(section(eye, ray, source, tex, pos) for pos in depths))
    u, v = origin
    h, w = core.shape
    patch = image[v : v + h, u : u + w]
    diff = estimate - patch
    weight = 0.85 * core * np.exp(-((blur(abs(diff).mean(2), 1.5) / 25) ** 2))
    patch += diff * weight[..., None]
    return {
        "rear_pane_origin": origin,
        "rear_pane_weight": weight.astype("f"),
        "rear_pane_source": i,
        "rear_pane_sections_m": depths,
    }
