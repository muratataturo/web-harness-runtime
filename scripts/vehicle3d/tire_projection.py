"""Use rounded tread geometry to project the partly hidden wheels below the sill."""

import cv2
import numpy as np
from cpu_bake import raster
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from door_surface import triangulate
from novel_view import axis_distance
from panel_optics import sample
from part_geometry import blur, project, rays, side, wrap
from refine_photometric import TEST
from scipy.special import expit


def tire(x, axle, sign):
    """Rotate the transverse profile in the vertical plane of the wheel."""
    radius, half, shoulder = 0.353, 0.11, 0.048
    rad = np.linspace(0.188, radius - shoulder, 14)
    angle = np.linspace(0, np.pi / 2, 13)
    profile = np.c_[
        np.r_[rad[:-1], radius - shoulder + shoulder * np.sin(angle)],
        np.r_[np.full(len(rad) - 1, half), half - shoulder + shoulder * np.cos(angle)],
    ]
    section = np.concatenate([profile, [[radius, 0.0]], profile[::-1] * [1, -1]])
    t = np.linspace(-np.pi, np.pi, 242)
    r, d = section.T
    along = -r[:, None] * np.sin(t) + x[4] * axle
    up = -r[:, None] * np.cos(t)
    across = np.broadcast_to(
        sign * (d[:, None] + x[5] + x[6] * axle - 0.109), along.shape
    )
    return np.stack([along, across, up], -1)


def wheel_samples(m, x, axle, sign):
    mesh = tire(x, axle, sign)
    points = mesh.reshape(-1, 3)
    p, t, w = raster(points, triangulate(mesh.shape[:2]), m)
    xyz = (points[t] * w[..., None]).sum(1)
    return np.stack([p % 1160, p // 1160], 1), xyz


def exit_height(m, uv, xyz, axle, sign):
    """Check how high a ray from the lower tread is at the body perimeter."""
    _, r = rays(m, uv)
    below = xyz[:, 2] < -0.215
    if not np.any(below):
        raise ValueError("Missing tire contact region")
    front = axle * (2.11 if axle == -1 else 2.21)
    d = np.minimum((xyz[:, 0] - front) / r[:, 0], (xyz[:, 1] - 0.88 * sign) / r[:, 1])
    return float(np.median((xyz[:, 2] - d * r[:, 2])[below]))


def apply(image, f, x, photos):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected only the training images for tire transfer")
    if abs(axis_distance(f)) > 5:
        return {}
    m = turning_pose(f, x)
    sign = side(f)
    axle = -1 if m[2, 0] > 0 else 1
    far = wheel_samples(m, x, axle, -sign)
    height = exit_height(m, *far, axle, sign)
    # Require at least one shoulder radius below the axle. When the ray
    # is almost level with the axle it can instead hit the sill or bumper.
    if height >= -0.048:
        return {}
    wheels = [(axle, *far)]
    if abs(axis_distance(f)) <= 2:
        wheels.append((-axle, *wheel_samples(m, x, -axle, sign)))
    ids = [wrap(f - 1), wrap(f + 1)]
    textures = [blur(photos[i], 0.73) for i in ids]
    record = {"tire_inputs": ids, "tire_exit_m": height}
    for j, (a, uv, xyz) in enumerate(wheels):
        # Keep the original rim and the part normally hidden by the bumper.
        radius = np.hypot(xyz[:, 0] - a * x[4], xyz[:, 2])
        alpha = expit(-145 * (xyz[:, 2] + 0.19)) * expit(155 * (radius - 0.266))
        use = alpha > 1e-5
        if not np.any(use):
            raise ValueError("No tire projection")
        xyz, uv, alpha = xyz[use], uv[use], alpha[use]
        x0, y0, w, h = cv2.boundingRect(uv.astype("i"))
        idx = uv[:, 1] - y0, uv[:, 0] - x0
        left, right = [
            sample(tex, project(projection(i, x), xyz)[:, None])[:, 0]
            for tex, i in zip(textures, ids, strict=True)
        ]
        patch = image[y0 : y0 + h, x0 : x0 + w]
        delta = np.zeros_like(patch)
        scatter = np.zeros((h, w), "f")
        delta[idx] = 0.5 * (left + right) - patch[idx]
        scatter[idx] = abs(left - right).mean(1)
        error = blur(abs(delta).mean(2), 2.0)
        # Two imperfect views must agree before replacing detail at a silhouette.
        spread = blur(scatter, 1.6)
        weight = np.zeros_like(scatter)
        weight[idx] = (
            0.9 * alpha * np.exp(-((error[idx] / 83) ** 2) - (spread[idx] / 22) ** 2)
        )
        patch += weight[..., None] * delta
        record[f"tire_origin_{j}"] = [x0, y0]
        record[f"tire_weight_{j}"] = weight
    return record
