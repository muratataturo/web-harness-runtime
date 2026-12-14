"""Confirm reflected detail against both real neighbours on a calibrated turntable."""

import adaptive_detail
import numpy as np
import phase_detail
import sided_detail
from angular_contrast import refine
from cpu_bundle import projection
from cpu_capture import turning_pose
from edge_consensus import sources
from framing import texture_mask
from orbit_refinement import rays_to
from pair_confidence import aligned_pairs, coherence
from part_geometry import blur, grid, rays
from perimeter import REGION, surface
from PIL import Image
from refine_photometric import TEST, TRAIN


def symmetric(p, observations, moves):
    (a, b), (c, m), (d, n) = observations

    def sim(u, v):
        return coherence(u.mean(2) - 128, v.mean(2) - 128)[0]

    support = sim(m, n)
    direct = np.maximum(sim(a, p), sim(b, p))
    sides = np.maximum(sim(c, m), sim(d, n))
    seen = blur(support.clip(0, 1) * sides.clip(0, 1), 1.5)
    # Require the correction from a real photo and its reflected counterpart to have the same sign.
    from_real = refine(p, [(m, c), (d, n)])
    from_virtual = refine(p, [(c, m), (n, d)])
    shared = (
        (np.sign(from_real) + np.sign(from_virtual))
        * 0.5
        * np.sqrt(abs(from_real * from_virtual))
    )
    # Bound the influence of uncertain reprojections at occlusions.
    trust = np.exp(-((np.linalg.norm(moves[1:], axis=1).mean() / 0.8) ** 2))
    scale = trust * blur((1 - direct).clip(0, 1), 1.5)
    change = scale * shared * (0.15 + seen)
    # A camera pair contributes to the local mean only when both corrections agree.
    mp = blur(p.mean(2) - 128, 1.5)
    terms = []
    for u, v in ((c, m), (d, n)):
        u0, v0 = u.mean(2) - 128, v.mean(2) - 128
        cs, mu, mv = coherence(u0, v0)
        du, dv = mu - mp, mv - mp
        terms.append(
            (np.sign(du) + np.sign(dv))
            * 0.5
            * np.minimum(abs(du), abs(dv)).clip(0, 14)
            * cs.clip(0, 1)
        )
    low = 0.5 * sum(terms) * scale * seen
    return np.stack([change, low])


def estimate(p, pairs, shifts):
    if (
        len(pairs) != 3
        or any(
            len(pair) != 2 or any(img.shape != p.shape for img in pair)
            for pair in pairs
        )
        or shifts.shape != (3, 2)
        or not np.isfinite(shifts).all()
    ):
        raise ValueError("Invalid source pairs or registration")
    high, low = symmetric(p, pairs, shifts)
    delta = (3 * high + 0.25 * low).clip(-7, 7)
    if not np.isfinite(delta).all():
        raise ValueError("Invalid reflected detail correction")
    return delta


def apply(image, pairs, shifts):
    patch = image[REGION]
    delta = estimate(patch, pairs, shifts)
    patch += delta[..., None]
    patch[:] = patch.round().clip(0, 255)
    return {"symmetric_delta": delta.round().astype("int8")}


def finish(image, pairs, shifts, height, weights, side):
    """Preserve coverage from all passes for full runs and cache replays."""
    evidence = apply(image, pairs, shifts)
    mask = texture_mask(Image.fromarray(image.astype("uint8")))
    patch = image[REGION]
    delta = phase_detail.estimate(patch, pairs, shifts, height)
    patch += delta[..., None]
    patch[:] = patch.round().clip(0, 255)
    evidence["phase_delta"] = delta.round().astype("int8")
    mask |= texture_mask(Image.fromarray(image.astype("uint8")))
    delta = adaptive_detail.estimate(patch, pairs, shifts, height, weights.adaptive)
    patch += delta[..., None]
    patch[:] = patch.round().clip(0, 255)
    evidence.update(
        adaptive_delta=delta.round().astype("int8"),
        adaptive_centres=np.array(adaptive_detail.CENTRES, "int16"),
        adaptive_weights=weights.adaptive,
    )
    mask |= texture_mask(Image.fromarray(image.astype("uint8")))
    delta = sided_detail.estimate(patch, pairs, shifts, height, side, weights.sided)
    patch[:] = (patch + delta[..., None]).round().clip(0, 255)
    evidence.update(
        sided_delta=delta.round().astype("int8"), sided_weights=weights.sided
    )
    result = Image.fromarray(image.astype("uint8"))
    return evidence, result, mask | texture_mask(result)


def validate_cache(layers, f, photos):
    from publish_refinement import check_details

    if (
        set(photos) != set(TRAIN)
        or f not in TEST
        or "plane_depth_mm" not in layers
        or "pair_sources" not in layers
        or not np.array_equal(layers["pair_sources"], sources(f))
        or any(
            k.startswith(("symmetric_", "phase_", "adaptive_", "sided_"))
            for k in layers
        )
    ):
        raise ValueError("Expected an unmodified local plane run with training sources")
    check_details(layers, f, TRAIN)


def replay(rgb, layers, f, x, body, faces, photos, projector, expected, weights):
    """Rebuild the three registered pairs from the same training photos and frozen rig."""
    from part_study import checked
    from visibility_pairs import PAIRS

    validate_cache(layers, f, photos)
    with Image.open(checked(projector, expected)) as cached:
        if cached.mode != "RGBA" or not np.array_equal(
            rgb, np.asarray(cached)[:, :, :3]
        ):
            raise ValueError("Incorrect cached projection")
        old = np.asarray(cached)[:, :, 3] > 0
    camera = turning_pose(f, x)
    z, _ = surface(camera, body, faces)
    uv = grid(140, 70, *z.shape[::-1])
    ids = sources(f)
    cameras = [projection(i, x) for i in ids]
    cameras[2] = cameras[2] @ np.diag([1, -1, 1, 1])
    maps = [rays_to(camera, q, uv) for q in cameras]
    textures = [blur(photos[i], 0.72) for i in ids]
    shifts = layers["pair_shift_px"]
    pairs = list(
        aligned_pairs(
            PAIRS, textures, maps, blur(z, 3), layers["pair_offset_mm"], shifts
        )
    )
    image = rgb.astype("f")
    eye, ray = rays(camera, uv)
    height = eye[2] + ray[..., 2] * z
    neighbours = layers["neighbour_sources"]
    textures = [blur(photos[i], 0.72) for i in neighbours]
    maps = [rays_to(camera, projection(i, x), uv) for i in neighbours]
    side = sided_detail.project(textures, maps, blur(z, 3), layers)
    detail, result, mask = finish(image, pairs, shifts, height, weights, side)
    return detail, result, old | mask
