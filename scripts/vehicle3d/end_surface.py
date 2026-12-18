"""Project an end panel from the last clear view before the side hides it."""

import cv2
import numpy as np
from cpu_bake import raster
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from door_surface import triangulate
from novel_view import axis_distance
from orbit_refinement import SCALE
from panel_optics import sample
from part_geometry import blur, project
from refine_photometric import TEST
from scipy.ndimage import distance_transform_edt
from scipy.special import expit


def panel_grid():
    return np.meshgrid(
        np.arange(-230, 231, dtype="f") * 0.004, np.arange(-36, 233, dtype="f") * 0.004
    )


def prior(body, sign):
    """Outermost end of the fitted mesh on a transverse 4 mm grid."""
    y, z = panel_grid()
    pts = np.zeros(y.shape, "f")
    j, k = np.rint(body[:, 1:].T / 0.004).astype("i")
    valid = (abs(j) <= 230) & (k >= -36) & (k < 233) & (sign * body[:, 0] > 1.52)
    if not valid.any():
        raise ValueError("Empty panel")
    np.maximum.at(pts, (k[valid] + 36, j[valid] + 230), sign * body[valid, 0])
    idx = distance_transform_edt(pts == 0, return_distances=False, return_indices=True)
    p = pts[tuple(idx)]
    p = blur(np.maximum(p, p[:, ::-1]), 3.5)
    return np.stack([p * sign, y, z], -1)


def arc(sign, x):
    return sorted(
        [
            i
            for i in TRAIN
            if abs(axis_distance(i)) <= 6 and projection(i, x)[2, 0] * sign < 0
        ],
        key=axis_distance,
    )


def fit(points, sign, ids, x, photos):
    """Match horizontal parallax of fine and coarse details across the arc."""
    base = points[..., 0] * sign
    mats = [projection(i, x).astype("f") for i in ids]
    rays = [points @ m[:, :3].T + m[:, 3] for m in mats]
    bands = []
    for i in ids:
        a = blur(photos[i].mean(2, dtype="f"), 0.83)
        bands.append(
            np.stack(
                [
                    np.arcsinh((a - blur(a, 4)) / 6.5),
                    np.arcsinh((a - blur(a, 12)) / 14),
                    a / 58,
                ],
                -1,
            )
        )
    ds = np.arange(-0.114, 0.082, 0.0025, dtype="f")
    cost = []
    for d in ds:
        samples = []
        for m, b, r in zip(mats, bands, rays, strict=True):
            p = r + sign * m[:, 0] * d
            uv = (p[..., :2] / p[..., 2:] + 0.5) * SCALE - 0.5
            samples.append(cv2.remap(b, uv, None, cv2.INTER_LINEAR))
        v = np.stack(samples)
        # A reflection or an occlusion may invalidate some adjacent pairs.
        e = np.minimum((np.diff(v, axis=0) ** 2).mean(-1), 0.78)
        penalty = 0.65 * np.mean(e, axis=0) + 0.35 * np.mean(
            np.sort(e, axis=0)[:-3], axis=0
        )
        detail = np.minimum(abs(v[..., 0]), 1).mean(0)
        cost.append(blur(penalty - 0.047 * detail, 1.55))
    cost = np.stack(cost)
    cost = 0.5 * (cost + cost[:, :, ::-1])
    axis = ds[:, None, None]
    cost += 0.47 * abs(axis)
    extent = base + ds[np.argmin(cost, axis=0)]
    for sigma in [11, 8, 6, 5, 4, 3, 2]:
        avg = blur(extent, sigma)
        extent = base + ds[np.argmin(cost + 1.48 * abs(axis + base - avg), axis=0)]
    points[..., 0] = sign * blur(extent, 1.15)
    return points


def panels(body, x, photos):
    """Fit once per end, sharing the surface with the head-on views."""
    if set(photos) != set(TRAIN):
        raise ValueError("Expected only training photos")
    return {s: fit(prior(body, s), s, arc(s, x), x, photos) for s in (-1, 1)}


def apply(image, f, x, surfaces, photos):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected an omitted direction and only training inputs")
    if abs(axis_distance(f)) != 7:
        return {}
    m = turning_pose(f, x)
    sign = 1 if m[2, 0] < 0 else -1
    ids = arc(sign, x)
    source = min(ids, key=lambda i: abs(axis_distance(i) - axis_distance(f)))
    points = surfaces[sign]
    vert = points.reshape(-1, 3)
    p, t, w = raster(vert, triangulate(points.shape[:2]), m)
    xyz = (vert[t] * w[..., None]).sum(1)
    u, v = p % 1160, p // 1160
    left, top = u.min(), v.min()
    index = v - top, u - left
    along, across, height = xyz.T
    mask = (
        expit((sign * along - 1.86) * 30)
        * expit((height + 0.048) * 48)
        * expit(((0.63 if sign > 0 else 0.744) - height) * 58)
        * expit((0.825 - abs(across)) * 50)
    )
    patch = image[top : v.max() + 1, left : u.max() + 1]
    delta = np.zeros_like(patch)
    # Warp only from the training side where the end is still visible.
    uv = project(projection(source, x), xyz)
    tex = blur(photos[source], 0.73)
    colors = np.concatenate(
        [
            sample(tex, a[:, None])[:, 0]
            for a in np.array_split(uv, len(uv) // 30000 + 1)
        ]
    )
    delta[index] = colors - patch[index]
    err = blur(abs(delta).mean(-1), 1.6)
    alpha = np.zeros_like(err)
    alpha[index] = mask
    weight = 0.7 * blur(alpha, 0.6) * np.exp(-((err / 70) ** 2))
    patch += weight[..., None] * delta
    return {
        "end_sources": ids,
        "end_texture": source,
        "end_origin": [left, top],
        "end_weight": weight,
        "end_position_m": points[..., 0],
    }
