"""Estimate visibility separately before and after the requested turntable angle."""

import angular_contrast
import angular_vote
import depth_agreement
import depth_posterior
import numpy as np
import plane_support
import reflected_detail
import side_visibility
import sided_detail
import visibility_pairs as vp
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from feature_tracks import frames
from framing import texture_mask
from orbit_refinement import project_ray, rays_to
from pair_confidence import aligned_pairs, coherence, texture_strength
from panel_optics import sample
from part_geometry import blur, grid
from perimeter import REGION, surface
from PIL import Image

# Earlier (far, near) and later (near, far) cameras.
SIDES = ((0, 1), (2, 3))


def registration(shifts):
    motion = np.linalg.norm(shifts, axis=1).mean()
    return np.exp(-((motion / 0.45) ** 2))


def guide(patch, observations, shifts):
    """Use the far photo for correspondence, taking colour from the near one."""
    y = patch.mean(2) - 128
    trust = registration(shifts)
    changes = []
    weights = []
    for (a, b), src in zip(
        observations, (observations[0][1], observations[1][0]), strict=True
    ):
        common = coherence(a.mean(2) - 128, b.mean(2) - 128)[0]
        sim, mp, ms = coherence(y, src.mean(2) - 128)
        q = np.exp(
            -2.5 * (1 - common) - 2.3 * (1 - sim) - np.minimum(abs(mp - ms) / 28, 2.0)
        )
        weights.append(q)
        changes.append((src - patch) * q[..., None])
    change = sum(changes) / (1 + sum(weights))[..., None]
    return (0.34 * trust * change * (0.25 + texture_strength(y)[..., None])).clip(
        -16, 16
    )


def sharpen(patch, left, right):
    """Boost weak detail in luminance when near cameras agree on its strength."""
    y = patch.mean(2) - 128
    total = np.zeros_like(patch)
    for sigma in (1.6, 3.0):

        def amplitude(a, sigma=sigma):
            return np.sqrt(blur((a - blur(a, sigma)) ** 2, 2.25) + 9)

        base = amplitude(y)

        def evidence(rgb, base=base, amplitude=amplitude):
            v = rgb.mean(2) - 128
            sim, mp, ms = coherence(y, v)
            q = np.exp(-2 * (1 - sim) - np.minimum(abs(mp - ms) / 20, 2))
            return np.log(amplitude(v) / base).clip(-0.5, 0.7), q

        da, qa = evidence(left)
        db, qb = evidence(right)
        gain = np.maximum(0, (da * qa + db * qb) / (qa + qb + 0.35))
        match = np.exp(-0.5 * ((da - db) / 0.45) ** 2)
        factor = match / (1 + (base / 14) ** 2)
        total += (patch - blur(patch, sigma)) * np.expm1(0.65 * gain * factor)[
            ..., None
        ]
    return total.mean(2).clip(-10, 10)


def project_pairs(patch, images, maps, z, depth, *, textures=None):
    """Project both pairs without sharing a depth across a visibility change."""
    base, dz, _ = vp.search(patch, images, maps, z, depth, pairs=SIDES, stride=2)
    if textures is None:
        textures = [blur(im, 0.72) for im in images]
    shifts = []
    for k, pair in enumerate(SIDES):
        a, b = [sample(textures[i], project_ray(maps[i], base + dz[k])) for i in pair]
        shifts.append(
            vp.displacement(
                patch.astype("uint8"),
                ((a + b) * 0.5).round().clip(0, 255).astype("uint8"),
            )
        )
    shifts = np.asarray(shifts)
    mm = (dz * 1000).round().astype("int16")
    obs = list(aligned_pairs(SIDES, textures, maps, base, mm, shifts))
    return obs, shifts, mm


def apply(image, f, x, body, faces, photos, depth):
    ids = frames(f)[:4]
    if (
        set(photos) != set(TRAIN)
        or not set(ids).issubset(TRAIN)
        or depth.shape != (432, 896)
        or not np.isfinite(depth).all()
        or depth.min() <= 0
    ):
        raise ValueError("Unexpected training split or stereo depth")
    patch = image[REGION]
    m = turning_pose(f, x)
    uv = grid(140, 70, *patch.shape[1::-1])
    z, mask = surface(m, body, faces)
    maps = [rays_to(m, projection(i, x), uv) for i in ids]
    images = [photos[i] for i in ids]
    textures = [blur(im, 0.72) for im in images]
    obs, shifts, mm = project_pairs(
        patch, images, maps, z, depth[6:376, 12:892], textures=textures
    )
    delta = guide(patch, obs, shifts)
    patch[:] = (patch + delta).round().clip(0, 255)
    intermediate = Image.fromarray(image.astype("uint8"))
    detail = sharpen(patch, obs[0][1], obs[1][0])
    if not np.isfinite(detail).all():
        raise ValueError("Invalid neighbour refinement")
    patch[:] = (patch + detail[..., None]).round().clip(0, 255)
    previous = Image.fromarray(image.astype("uint8"))
    change = angular_contrast.refine(patch, obs)
    patch[:] = (patch + change[..., None]).round().clip(0, 255)
    adjacent = (obs[0][1], obs[1][0])
    return (
        {
            "neighbour_sources": ids,
            "neighbour_shift": shifts,
            "neighbour_offset_mm": mm,
            "neighbour_trust": registration(shifts),
            "neighbour_delta": delta.round().astype("int8"),
            "neighbour_detail": detail.round().astype("int8"),
            "neighbour_contrast": change.round().astype("int8"),
        },
        texture_mask(intermediate) | texture_mask(previous),
        adjacent,
        (textures, maps, blur(z, 3), mask),
    )


def finish(image, f, x, body, faces, photos, depth, gap, weights):
    """Keep coverage from every intermediate estimate of the projector."""
    before = image.copy()
    pairs, middle, views, stereo = vp.apply(image, f, x, body, faces, photos, depth)
    image[:] = image.round().clip(0, 255)
    mask = vp.coverage(before, Image.fromarray(image.astype("uint8")), middle)
    neighbours, coverage, adjacent, sides = apply(
        image, f, x, body, faces, photos, depth
    )
    mask |= coverage | texture_mask(Image.fromarray(image.astype("uint8")))
    patch = image[REGION]
    proposal, change = depth_agreement.correction(
        patch, views, adjacent, neighbours["neighbour_offset_mm"]
    )
    patch[:] = (patch + change[..., None]).clip(0, 255)
    neighbours["neighbour_proposal"] = proposal
    neighbours["neighbour_agreement"] = change
    mask |= texture_mask(Image.fromarray(image.astype("uint8")))
    neighbours.update(
        angular_vote.apply(
            image, views, adjacent, neighbours["neighbour_offset_mm"], gap
        )
    )
    mask |= texture_mask(Image.fromarray(image.astype("uint8")))
    delta, offset = depth_posterior.estimate(
        patch, views, adjacent, neighbours["neighbour_offset_mm"], *stereo
    )
    patch += delta[..., None]
    patch[:] = patch.round().clip(0, 255)
    neighbours["posterior_delta"] = delta.round().astype("int8")
    neighbours["posterior_offset_mm"] = (1000 * offset).round().astype("int8")
    mask |= texture_mask(Image.fromarray(image.astype("uint8")))
    delta, dz, support = side_visibility.estimate(
        patch,
        views,
        *sides,
        neighbours["neighbour_offset_mm"],
        neighbours["neighbour_shift"],
    )
    patch += delta[..., None]
    patch[:] = patch.round().clip(0, 255)
    neighbours["visible_delta"] = delta.round().astype("int8")
    neighbours["visible_offset_mm"] = (1000 * dz).round().astype("int8")
    neighbours["visible_weight"] = (support.clip(0, 1) * 255).round().astype("uint8")
    mask |= texture_mask(Image.fromarray(image.astype("uint8")))
    change, plane = plane_support.estimate(
        patch,
        views,
        neighbours["neighbour_offset_mm"],
        stereo,
        turning_pose(f, x),
        x,
        f,
        gap,
    )
    patch += change[..., None]
    patch[:] = patch.round().clip(0, 255)
    neighbours["plane_delta"] = change.round().astype("int8")
    neighbours["plane_depth_mm"] = (plane * 1000).round().astype("int32")
    mask |= texture_mask(Image.fromarray(image.astype("uint8")))
    side = sided_detail.project(*sides[:3], neighbours)
    evidence, final, coverage = reflected_detail.finish(
        image, views.pairs, views.shifts_px, views.height_m, weights, side
    )
    return pairs | neighbours | evidence, final, mask | coverage
