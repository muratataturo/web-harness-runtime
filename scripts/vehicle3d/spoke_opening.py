"""Transfer background visible through a far wheel from both adjoining views."""

import cv2
import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from novel_view import axis_distance
from panel_optics import sample
from part_geometry import blur, grid, project, rays, side, wrap
from refine_photometric import TEST, TRAIN
from scipy.special import expit


def component(light, visible):
    """The largest connected, bright region inside both sides of the barrel."""
    binary = ((light > 175) & visible).astype("uint8")
    n, labels, stats, _ = cv2.connectedComponentsWithStats(binary)
    if n < 2:
        return None
    k = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    if stats[k, cv2.CC_STAT_AREA] < 16:
        return None
    return labels == k


def interpolate(a, b):
    """Blend signed distances and conserve mean area at subpixel precision."""

    def field(mask):
        inside = mask.astype("uint8")
        return cv2.distanceTransform(inside, cv2.DIST_L2, 5) - cv2.distanceTransform(
            1 - inside, cv2.DIST_L2, 5
        )

    if a.shape != b.shape or not np.any(a & b):
        return None
    d = 0.5 * (field(a) + field(b))
    area = (a.sum() + b.sum()) * 0.5
    lo, hi = -2.0, 2.0
    for _ in range(14):
        offset = 0.5 * (lo + hi)
        alpha = expit(1.6 * (d + offset))
        if alpha.sum() < area:
            lo = offset
        else:
            hi = offset
    if abs(alpha.sum() - area) > 0.1:
        return None
    return alpha


def apply(image, f, x, photos, layers):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Invalid far wheel inputs")
    if "recess_weight" not in layers or abs(axis_distance(f)) < 4:
        return {}
    m = turning_pose(f, x)
    axle = 1 if m[2, 0] < 0 else -1
    sign = -side(f)
    center = np.array([x[4] * axle, sign * (x[5] + x[6] * axle - 0.11), 0])
    u, v = project(m, center).round().astype(int) - [78, 2]
    if min(u, v) < 0 or u + 156 > 1160 or v + 88 > 652:
        raise ValueError("Wheel outside frame")
    uv = grid(u, v, 156, 88)
    eye, r = rays(m, uv)

    def section(offset):
        plane = center[1] + sign * (0.11 - offset)
        p = eye + r * ((plane - eye[1]) / r[..., 1])[..., None]
        return p, np.hypot(p[..., 0] - center[0], p[..., 2])

    front, radius = section(0)
    _, inner = section(0.208)
    visible = (radius < 0.245) & (inner < 0.25) & (front[..., 2] < -0.10)
    ids = [wrap(f - 1), wrap(f + 1)]
    masks = []
    tones = []
    for i in ids:
        light = sample(blur(photos[i], 0.73), project(projection(i, x), front)).mean(2)
        hole = component(light, visible)
        if hole is None:
            return {}
        masks.append(hole)
        tones.append(np.median(light[hole]))
    alpha = interpolate(*masks)
    if alpha is None:
        return {}
    patch = image[v : v + 88, u : u + 156]
    patch += alpha[..., None] * (np.mean(tones) - patch)
    return {
        "opening_sources": ids,
        "opening_origin": [u, v],
        "opening_weight": alpha,
        "opening_area": [int(a.sum()) for a in masks],
        "opening_light": tones,
    }
