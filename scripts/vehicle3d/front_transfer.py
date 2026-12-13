"""Refine the exterior and transmitted detail separately on near-frontal views."""

import cockpit
import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from novel_view import axis_distance
from panel_optics import pane_rays, sample
from part_geometry import blur, grid, project, rays
from perimeter import REGION, opposite_view, surface
from refine_photometric import TEST
from scipy.special import expit


def displacement(a, b, size):
    """Estimate image motion between two training-derived projections."""

    def gray(p):
        return p.mean(2).round().clip(0, 255).astype("uint8")

    algo = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    algo.setFinestScale(0)
    algo.setPatchSize(size)
    algo.setPatchStride(size // 4)
    algo.setVariationalRefinementIterations(8)
    return algo.calc(gray(a), gray(b), None)


def reliability(patch, texture):
    """Limit blending when local colour, sharpness or fine structure disagree."""

    def contrast(p):
        return blur(abs(p - blur(p, 1.7)).mean(2), 2)

    diff = texture - patch
    c = contrast(texture)
    p = contrast(patch)
    d = blur(abs(diff).mean(2), 2)
    residual = blur(abs(diff - blur(diff, 1.7)).mean(2), 2) / (p + c + 0.75)
    return np.exp(-d / (26 + p) - 0.68 * residual**2) * np.minimum(1, (c + 1) / (p + 1))


def exterior(points, support, axle):
    """Keep the plate, wheel patterns, roof and glass on their original projections."""
    along, across, up = points.transpose(2, 0, 1)
    side = np.maximum(expit(50 * (abs(across) - 0.577)), expit(55 * (0.706 - up)))
    outside = expit(44 * (abs(across) - 0.235))
    wheel = expit(42 * (0.30 - up)) * expit(38 * (0.42 - abs(abs(along) - axle)))
    return (
        support
        * side
        * outside
        * (1 - wheel)
        * expit(70 * (1.03 - up))
        * expit(40 * (up + 0.158))
    )


def coverage(shape, layers):
    """Leave the far door mirror and a margin for its mount unchanged."""
    left, top = layers["housing_origin"]
    h, w = layers["housing_weight"].shape
    x0, y0 = left, top
    if min(w, h) <= 0 or min(x0, y0) < 0 or x0 + w > shape[1] or y0 + h > shape[0]:
        raise ValueError("Invalid mirror bounds")
    weight = np.ones(shape, "f")
    weight[max(0, y0 - 12) : y0 + h + 12, max(0, x0 - 12) : x0 + w + 12] = 0
    return weight


def windshield(image, m, src, other, tex, layers, focal, cover):
    wheel = layers["windshield_wheel"]
    origin, uv, z, mask = pane_rays(m, 4)
    eye, r = rays(m, uv)
    u, v = origin
    h, w = mask.shape
    patch = image[v : v + h, u : u + w]
    # Use a separate section near the rear-view mirror for the cabin.
    plane = eye + r * ((0.6 - eye[0]) / r[..., 0])[..., None]
    coord = project(other, plane)
    panel = sample(tex, coord)
    flow = displacement(patch, panel, 8)
    aligned = cv2.remap(
        panel,
        grid(0, 0, w, h) + flow,
        None,
        cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )
    # A right-hand-drive wheel cannot be mirrored to the passenger side.
    rim = cockpit.wheel_mask(wheel, m, uv, focal)
    reflected = cockpit.wheel_mask(wheel, src, coord, focal)
    exclude = blur(
        cv2.dilate(np.maximum(rim, reflected), np.ones((7, 7), "uint8")), 1.25
    )
    height = eye[2] + r[..., 2] * z
    diff = aligned - patch
    err = blur(abs(diff).mean(-1), 1.8)
    detail = blur(abs(diff - blur(diff, 4)).mean(-1), 2.2)
    scale = blur(abs(patch - blur(patch, 1.8)).mean(-1), 1.8)
    wt = np.exp(-0.5 * (detail / (scale + 4)) ** 2 - err / 33)
    weight = 0.82 * wt * mask * np.clip(1 - exclude, 0, 1) * expit(75 * (1 - height))
    weight *= cover[v : v + h, u : u + w]
    patch += weight[..., None] * diff
    return {"front_pane_origin": origin, "front_pane_weight": weight.astype("f")}


def apply(image, f, x, body, faces, photos, layers):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected omitted direction with only training sources")
    m = turning_pose(f, x)
    if m[2, 0] >= 0 or abs(axis_distance(f)) > 2:
        return {}
    i = opposite_view(f)
    src = projection(i, x)
    if abs(np.arcsin(m[2, 2]) - np.arcsin(src[2, 2])) > np.deg2rad(3):
        return {}
    if "windshield_wheel" not in layers:
        return {}
    from cpu_detail import translation

    other = src @ np.diag([1, -1, 1, 1])
    tex = blur(photos[i], 0.73)
    patch = image[REGION]
    z, support = surface(m, body, faces)
    uv = grid(REGION[1].start, REGION[0].start, *z.shape[::-1])
    eye, ray = rays(m, uv)
    xyz = eye + ray * z[..., None]
    coord = project(other, xyz)
    first = translation(patch, sample(tex, coord))
    aligned = sample(tex, coord + first * [-1, 1])
    flow = first + 0.88 * blur(displacement(patch, aligned, 12), 1.6)
    # Keep the previously estimated depth at each pixel to avoid crossing
    # a depth discontinuity while resampling the opposite side.
    moved = eye + rays(m, uv + flow)[1] * z[..., None]
    color = sample(tex, project(other, moved))
    weight = 0.72 * exterior(xyz, support, x[4]) * reliability(patch, color)
    cover = coverage(image.shape[:2], layers)
    weight *= cover[REGION]
    patch += weight[..., None] * (color - patch)
    info = windshield(image, m, src, other, tex, layers, x[0], cover)
    return dict(info, front_transfer_source=i, front_transfer_weight=weight.astype("f"))
