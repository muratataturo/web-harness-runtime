"""Fit a shared lateral surface to trim in two training arcs for steep views."""

import cv2
import numpy as np
from cpu_bake import raster
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE
from panel_optics import sample
from part_geometry import blur, obliquity, project, side, wrap
from perimeter import opposite_view
from refine_photometric import TEST
from scipy.interpolate import PchipInterpolator
from scipy.special import expit
from spoke_depth import training_arc

OFFSETS = np.arange(-0.093, 0.064, 0.002, dtype="f")


def initial(x, profile):
    """Axle coordinates sampled on a 3.5 mm longitudinal and vertical grid."""
    along, up = np.meshgrid(
        np.arange(-1.72, 1.72, 0.0035, dtype="f"),
        np.arange(-0.18, 1.161, 0.0035, dtype="f"),
    )
    width = PchipInterpolator(profile["height"], profile["half_width"])(
        np.clip(up, 0.15, 1.29)
    )
    width += (
        0.022
        * np.exp(-(((abs(along) - x[4]) / 0.32) ** 2))
        * np.clip((0.8 - up) * 4, 0, 1)
    )
    width -= 0.08 * np.clip((0.18 - up) * 3, 0, 1)
    return np.stack([along, width, up], -1).astype("f")


def arc_cost(points, sign, x, photos):
    """Compare adjacent bandpass images, limiting errors from reflections."""
    ids = training_arc(sign)
    matrices = [
        projection(i, x).astype("f") @ np.diag(np.array([1, sign, 1, 1], "f"))
        for i in ids
    ]
    rays = [points @ m[:, :3].T + m[:, 3] for m in matrices]
    bands = []
    for i in ids:
        y = photos[i].mean(2, dtype="f")
        bands.append(np.arcsinh((blur(y, 0.9) - blur(y, 5)) / 6))
    costs = np.empty((len(OFFSETS), *points.shape[:2]), "f")
    for j, offset in enumerate(OFFSETS):
        values = []
        for ray, m, band in zip(rays, matrices, bands, strict=True):
            xyz = ray + offset * m[:, 1]
            uv = (xyz[..., :2] / xyz[..., 2:] + 0.5) * SCALE - 0.5
            values.append(cv2.remap(band, uv, None, cv2.INTER_LINEAR))
        values = np.stack(values)
        disagreement = np.minimum(np.diff(values, axis=0) ** 2, 0.96)
        # Reward aligned detail so that blank paint is not always the best match.
        loss = disagreement.mean(0) - 0.12 * np.minimum(abs(values), 1).mean(0)
        costs[j] = blur(loss, 2.2)
    return costs


def relief(cost):
    """Penalize large offsets and smooth on successively smaller neighbourhoods."""
    axis = OFFSETS[:, None, None]
    cost = cost + 0.30 * abs(axis)
    delta = OFFSETS[np.argmin(cost + 0.11 * abs(axis), axis=0)]
    for sigma in (15, 9, 6, 4, 3):
        local = blur(delta, sigma)
        index = np.argmin(cost + 2.6 * abs(axis - local), axis=0)
        delta = OFFSETS[index]
    return np.clip(blur(delta, 1.9), -0.045, 0.045)


def calibrate(x, profile, photos):
    if set(photos) != set(TRAIN):
        raise ValueError("Door surface requires only training views")
    points = initial(x, profile)
    cost = arc_cost(points, -1, x, photos)
    cost += arc_cost(points, 1, x, photos)
    return points, relief(cost * 0.5)


def triangulate(shape):
    h, w = shape
    top = np.arange(h * w, dtype="i").reshape(h, w)[:-1, :-1].ravel()
    return np.r_[top, top][:, None] + np.repeat([[0, 1, w], [1, 1 + w, w]], len(top), 0)


def sources(f):
    if f not in TEST:
        raise ValueError("Expected an omitted view")
    if obliquity(f) < 7:
        return []
    ids = [opposite_view(f)]
    if obliquity(f) == 7:
        ids.append(min((wrap(f - 1), wrap(f + 1)), key=obliquity))
    return ids


def apply(image, f, x, photos, layers, calibration):
    if set(photos) != set(TRAIN):
        raise ValueError("Invalid door photos")
    ids = sources(f)
    if not ids:
        return {}
    # When the wheel faces are nearly edge-on, depth variations along the
    # flank self-occlude. Retain the original profile and use the opposite view.
    points, offset = calibration
    vertices = points.copy()
    if len(ids) == 2:
        vertices[..., 1] += offset
    sign = side(f)
    vertices = vertices.reshape(-1, 3) * [1, sign, 1]
    p, t, bary = raster(vertices, triangulate(points.shape[:2]), turning_pose(f, x))
    xyz = (vertices[t] * bary[..., None]).sum(1)
    along, _, up = xyz.T
    u, v = p % 1160, p // 1160
    radius = np.hypot(abs(along) - x[4], up)
    mask = (
        expit((up + 0.073) * 75)
        * expit((0.733 - up) * 85)
        * expit((1.52 - abs(along)) * 25)
        * expit((radius - 0.425) * 50)
    )
    u0, v0 = layers["mirror_origin"]
    h, w = layers["mirror_weight"].shape
    mask *= ~((u >= u0) & (u < u0 + w) & (v >= v0) & (v < v0 + h))
    top, left = v.min(), u.min()
    patch = image[top : v.max() + 1, left : u.max() + 1]
    indices = v - top, u - left
    alpha = np.zeros(patch.shape[:2], "f")
    alpha[indices] = mask
    colors = []
    for i in ids:
        tex = blur(photos[i], 0.72)
        m = projection(i, x) @ np.diag([1, sign * side(i), 1, 1])
        uv = project(m, xyz)
        # remap uses signed 16-bit indices for both output dimensions.
        colors.append(
            np.concatenate(
                [
                    sample(tex, chunk[:, None])[:, 0]
                    for chunk in np.array_split(uv, 1 + len(uv) // 32000)
                ]
            )
        )
    delta = np.zeros_like(patch)
    delta[indices] = np.mean(colors, axis=0) - patch[indices]
    err = blur(abs(delta).mean(2), 1.8)
    gain = 0.67 * blur(alpha, 0.72) * np.exp(-((err / 90) ** 2))
    patch += gain[..., None] * (delta - 0.15 * blur(delta, 2.5))
    result = {"door_sources": ids, "door_origin": [left, top], "door_weight": gain}
    if len(ids) == 2:
        result["door_relief_m"] = offset
    return result
