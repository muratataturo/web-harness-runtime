"""Project the shadow receiver through the opening under each bumper."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from novel_view import axis_distance
from orbit_refinement import SCALE
from panel_optics import sample
from part_geometry import blur, grid, project, rays, side, wrap
from refine_photometric import TEST
from scipy.special import expit
from studio_floor import sample_grid
from tire_projection import wheel_samples


def envelope(x, photos, axle):
    """Intersect vertical constraints from training views near the axle."""
    if set(photos) != set(TRAIN) or axle not in (-1, 1):
        raise ValueError("Expected an axle and only training views")
    a, y = np.meshgrid(
        np.arange(1.0, 1.94, 0.005) * axle, np.arange(-0.565, 0.566, 0.005)
    )
    p = np.stack([a, y, np.full_like(a, -0.14)], -1)
    heights = []
    ids = []
    for i in TRAIN:
        m = projection(i, x)
        if abs(axis_distance(i)) > 4 or m[2, 0] * axle >= 0:
            continue
        # Restrict the search to the lower body, wheels and floor. The
        # threshold is below the grey studio shadow in the training views.
        tex = blur(photos[i], 0.73)[480:804].mean(2)
        step = np.arange(len(tex), dtype="f") + 480
        v = np.where(tex <= 12, step[:, None], -1).max(0)
        u = (np.arange(len(v)) + 0.5) / SCALE[0] - 0.5
        # Back-project the bottom of each dark column into a height
        # constraint at fixed longitudinal and transverse coordinates.
        z = np.interp(project(m, p)[:, :, 0], u, (v + 1) / SCALE[1] - 0.5)
        dz = (z * (p @ m[2, :3] + m[2, 3]) - (p @ m[1, :3] + m[1, 3])) / (
            m[1, 2] - z * m[2, 2]
        )
        heights.append(p[:, :, 2] + dz)
        ids.append(i)
    if len(ids) != 6:
        raise ValueError("Incomplete underbody training arc")
    # A tire can hide the true lower edge, so use the highest constraint.
    p[:, :, 2] = blur(np.clip(np.max(heights, axis=0), -0.175, -0.075), 1)
    return ids, p


def clearance(uv, m, x, axle):
    occupied = np.zeros((652, 1160), "uint8")
    for sign in (-1, 1):
        xy, _ = wheel_samples(m, x, axle, sign)
        occupied[xy[:, 1], xy[:, 0]] = 1
    occ = occupied[uv[:, :, 1].astype(int), uv[:, :, 0].astype(int)]
    return blur(1 - cv2.dilate(occ, np.ones((3, 3), "uint8")).astype("f"), 0.8)


def projected_edge(m, points):
    u, v = project(m, points).reshape(-1, 2).T
    edge = np.full(1160, -np.inf)
    col = u.round().astype(int)
    if col.min() < 0 or col.max() >= edge.size:
        raise ValueError("Underbody projects beyond the frame")
    np.maximum.at(edge, col, v)
    return edge


def opening(uv, m, x, edge):
    bottom = edge[uv[:, :, 0].astype(int)]
    drop = uv[:, :, 1] - bottom
    eye, ray = rays(m, uv)
    pos = eye + ray * ((np.sign(eye[0]) * x[4] - eye[0]) / ray[..., 0])[..., None]
    distance = (
        expit(70 * (0.61 - abs(pos[..., 1])))
        * expit(-70 * (pos[..., 2] + 0.034))
        * expit(60 * (pos[..., 2] + 0.262))
    )
    # Suppress the dark body itself and fade back to the existing shadow.
    return (
        distance
        * expit(0.65 * (drop + 7))
        * expit(0.51 * (11 - drop))
        * expit(drop * 2.8)
    )


def recess_weight(drop, radius, height, current, left, right):
    """Restore dark rubber only where both adjacent views support it."""
    # At the ends of the height grid there is no measured lower edge.
    # There, keep the entire possible 175 mm body depth protected.
    cut = np.where(np.isfinite(drop), 0.10, 0.175)
    visible = expit(1.3 * drop) * expit(-145 * (height + cut))
    rubber = expit(160 * (radius - 0.188))
    # Do not fill highlights or trim when either source is bright.
    darker = expit(0.22 * (current - 0.5 * (left + right) - 4))
    both = expit(0.25 * (31 - np.maximum(left, right)))
    return 0.94 * visible * rubber * darker * both


def recess(image, f, m, x, axle, edge, photos):
    """Fill bright interpolation artifacts on the inside of the far tire."""
    uv, xyz = wheel_samples(m, x, axle, -side(f))
    select = xyz[:, 2] < -0.035
    uv, xyz = uv[select], xyz[select]
    ids = [wrap(f - 1), wrap(f + 1)]
    if not set(ids).issubset(TRAIN) or not len(uv):
        raise ValueError("Invalid inner tire projection")
    left, right = [
        sample(blur(photos[i], 0.73), project(projection(i, x), xyz)[:, None])[:, 0]
        for i in ids
    ]
    col, row = uv.T
    patch = image[row, col]
    radius = np.hypot(xyz[:, 0] - axle * x[4], xyz[:, 2])
    weight = recess_weight(
        row - edge[col], radius, xyz[:, 2], patch.mean(1), left.mean(1), right.mean(1)
    )
    image[row, col] = patch + weight[:, None] * (0.5 * (left + right) - patch)
    u, v, w, h = cv2.boundingRect(uv.astype("i"))
    mask = np.zeros((h, w), "f")
    mask[row - v, col - u] = weight
    return {"recess_origin": [u, v], "recess_weight": mask, "recess_sources": ids}


def apply(image, f, x, photos, shadow, z, layers):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected a held-out direction with only training inputs")
    if "tire_exit_m" not in layers or layers["tire_exit_m"] >= -0.048:
        return {}
    m = turning_pose(f, x)
    axle = 1 if m[2, 0] < 0 else -1
    ids, points = envelope(x, photos, axle)
    box = project(
        m,
        np.array(
            [
                [a * axle, b, h]
                for a in [1.25, 1.77]
                for b in [-0.67, 0.67]
                for h in [-0.28, 0.055]
            ]
        ),
    )
    u, v, w, h = cv2.boundingRect(box.astype("f"))
    if min(u, v) < 0 or u + w > 1160 or v + h > 652:
        raise ValueError("Shadow patch beyond the frame")
    uv = grid(u, v, w, h)
    q, inside = sample_grid(*rays(m, uv), z)
    value = cv2.remap(shadow.astype("f"), q, None, cv2.INTER_LINEAR)
    patch = image[v : v + h, u : u + w]
    light = patch.mean(2)
    edge = projected_edge(m, points)
    weight = opening(uv, m, x, edge) * clearance(uv, m, x, axle) * inside
    weight *= (
        0.86 * expit(0.30 * (light - 12)) * np.exp(-(((value - light) / 118) ** 2))
    )
    patch += weight[..., None] * (value[..., None] - patch)
    return {
        **recess(image, f, m, x, axle, edge, photos),
        "underbody_sources": ids,
        "underbody_origin": [u, v],
        "underbody_weight": weight.astype("f"),
        "underbody_height_m": points[:, :, 2].astype("f"),
    }
