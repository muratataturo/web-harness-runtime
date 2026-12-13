"""Marginalize depth on the turning camera and through the side windows."""

import numpy as np
import side_aperture
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from feature_tracks import frames
from orbit_refinement import avg, project_ray, rays_to
from panel_optics import pane_rays, sample
from part_geometry import blur, grid, rays, side
from perimeter import REGION, surface
from scipy.special import expit


def error(rgb):
    # Bound the influence of specular highlights within the matching window.
    return avg(8 * np.log1p(abs(rgb).mean(2) / 8), 7)


def mixture(patch, hypotheses, temperature):
    """Accumulate the conditional colour and mean offset with bounded memory."""
    best = np.full(patch.shape[:2], np.inf, "f")
    total = np.zeros_like(best)
    offset = np.zeros_like(best)
    rgb = np.zeros_like(patch)
    for shift, a, b, penalty in hypotheses:
        color = (a + b) * 0.5
        cost = error(a - b) + 0.38 * error(color - patch) + penalty
        best = np.minimum(best, cost)
        weight = np.exp(-cost / temperature)
        total += weight
        offset += weight * shift
        rgb += weight[:, :, None] * color
    if not np.isfinite(total).all() or np.min(total) <= 0:
        raise ValueError("Invalid depth mixture")
    delta = rgb / total[:, :, None] - patch
    confidence = np.exp(-blur(abs(delta).mean(2), 1.7) / 35)
    return delta, confidence, offset / total, best


def peak(image, m, x, body, faces, pair):
    """At a pitch reversal, the visible roof extent changes nonlinearly."""
    depth, support = surface(m, body, faces)
    uv = grid(140, 70, 880, 370)
    eye, ray = rays(m, uv)
    points = eye + depth[:, :, None] * ray
    z = points[:, :, 2]
    upper = (z > 0.745) | ((abs(points[:, :, 0]) > 1.67) & (z > 0.10))
    mapped = [(rays_to(m, projection(i, x), uv), blur(im, 0.85)) for i, im in pair]

    def hypotheses():
        for dz in np.arange(-0.228, 0.401, 0.012, dtype="f"):
            a, b = [sample(photo, project_ray(p, depth + dz)) for p, photo in mapped]
            yield dz, a, b, abs(dz) * 9

    patch = image[REGION]
    delta, conf, offset, best = mixture(patch, hypotheses(), 1.25)
    weight = (
        0.92
        * support
        * blur(upper.astype("f"), 1.5)
        * conf
        * np.exp(-np.maximum(best - 8, 0) / 12)
    )
    patch += weight[:, :, None] * delta
    return {"peak_weight": weight, "peak_offset_m": offset}


def interior(image, m, x, f, pair, params):
    """Integrate lateral planes behind the near window and below the far opening."""
    s = side(f)
    (u, v), eye, ray = side_aperture.region(m, s)
    h, w = ray.shape[:2]
    patch = image[v : v + h, u : u + w]
    near = side_aperture.intersection(eye, ray, s, *params[:2])
    far = side_aperture.intersection(eye, ray, -s, *params[:2])
    mirror = side_aperture.intersection(eye, ray, s, 0.932)
    clear = np.clip((side_aperture.radius(mirror, 0.138, 0.10) - 0.85) * 8, 0, 1)
    aperture = side_aperture.aperture(near, params)
    through = expit(215 * np.minimum(aperture, side_aperture.aperture(far, params)))
    cover = (
        clear
        * expit(230 * aperture)
        * (1 - through)
        * np.clip((0.8 - far[:, :, 2]) / 0.038, 0, 1)
    )
    uv = grid(u, v, w, h)
    mapped = [(rays_to(m, projection(i, x), uv), im) for i, im in pair]

    def hypotheses():
        for y in np.arange(-0.84, 0.75, 0.02):
            d = ((s * y - eye[1]) / ray[:, :, 1]).astype("f")
            a, b = [blur(sample(im, project_ray(p, d)), 0.56) for p, im in mapped]
            yield float(y), a, b, 0

    delta, conf, mean, _ = mixture(patch, hypotheses(), 1.0)
    weight = (0.90 * cover * conf).astype("f")
    patch += weight[:, :, None] * delta
    return {"dash_origin": [u, v], "dash_weight": weight, "dash_lateral_m": mean}


def windscreen(image, m, x, pair):
    """Trace longitudinal planes through the windscreen from oblique views."""
    (u, v), uv, _, mask = pane_rays(m, 4)
    eye, ray = rays(m, uv)
    h, w = mask.shape
    patch = image[v : v + h, u : u + w]
    mapped = [(rays_to(m, projection(i, x), uv), im) for i, im in pair]

    def hypotheses():
        for position in np.arange(-1.74, 1.01, 0.018):
            d = ((position - eye[0]) / ray[:, :, 0]).astype("f")
            a, b = [blur(sample(im, project_ray(p, d)), 0.53) for p, im in mapped]
            # Soft priors for the front head restraints, dash and rear bench.
            penalty = min(
                abs(position + 0.15) * 5,
                abs(position - 0.55) * 10 + 1,
                abs(position + 1.1) * 6 + 1.75,
                4.5,
            )
            yield float(position), a, b, penalty

    delta, conf, mean, _ = mixture(patch, hypotheses(), 1.25)
    weight = 0.93 * mask * conf
    patch += weight[:, :, None] * delta
    return {
        "screen_origin": [u, v],
        "screen_weight": weight,
        "screen_longitudinal_m": mean,
    }


def composite(image, f, x, body, faces, photos, params):
    if f in TRAIN or set(photos) != set(TRAIN):
        raise ValueError("Expected training photos and an unseen camera")
    m = turning_pose(f, x)
    ids = frames(f)[1:3]
    pair = [(i, photos[i]) for i in ids]
    layers = {}
    if not np.array_equal(m, projection(f, x)):
        layers.update(peak(image, m, x, body, faces, pair))
    if abs(m[2, 1]) >= 0.90:
        layers.update(interior(image, m, x, f, pair, params))
    # Keep the symmetric projection near the front axis, where the two
    # neighbours see different seats through the same area of glass.
    if 0.60 <= -m[2, 0] <= 0.96:
        layers.update(windscreen(image, m, x, pair))
    if layers:
        layers["mixture_sources"] = ids
    return layers
