"""Reproject the far cabin and the rear sidewall near a side-on view."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from panel_optics import sample
from part_geometry import blur, grid, obliquity, project, rays, side
from refine_photometric import TEST
from scipy.special import expit
from side_aperture import aperture, intersection, radius, region


def sidewall(image, f, x, m, photos):
    """Replace a doubled rear tire edge only where both training views disagree with it."""
    s = side(f)
    center = np.array([-x[4], s * (x[5] - x[6]), 0])
    u, v = project(m, center).round().astype(int)
    if not (94 <= u <= 1066 and 24 <= v <= 600):
        raise ValueError("Rear wheel outside frame")
    patch = image[v - 24 : v + 52, u - 94 : u + 94]
    o, r = rays(m, grid(u - 94, v - 24, 188, 76))
    points = intersection(o, r, s, abs(center[1]))
    rad = np.linalg.norm(points - center, axis=2)
    back = center[0] - points[..., 0]
    mask = (
        expit(300 * (rad - 0.229))
        * expit(250 * (0.45 - rad))
        * expit(-210 * (points[..., 2] - 0.042))
        * expit(300 * (back - 0.195))
    )

    def texture(i):
        return sample(blur(photos[i], 0.69), project(projection(i, x), points))

    def difference(d):
        return blur(abs(d).mean(2), 1.1)

    # Prefer the more frontal view for the uncovered edge. Do not force a
    # transfer where the two source textures also disagree with each other.
    outer, inner = texture(f - s), texture(f + s)
    delta = np.minimum(difference(outer - patch), difference(inner - patch))
    residual = np.maximum(delta - 0.4 * difference(outer - inner), 0)
    core = cv2.dilate(
        expit((residual - 22) / 4).astype("f"), np.ones((17, 25), "uint8")
    )
    weight = 0.99 * blur(core, 1.5) * mask * expit((0.44 - rad) * 130)
    # Extend the local floor luminance rather than copying the source shadow.
    gap = image[v - 24 : v + 52, u + s * 69][:, None]
    floor = blur(np.broadcast_to(gap, patch.shape).copy(), 0.9)
    visible = (
        expit((outer.mean(2) - 122) / 8)
        * expit((rad - 0.345) * 330)
        * expit(-260 * (points[..., 2] - 0.001))
    )
    target = outer + (floor - outer) * visible[..., None]
    patch += weight[..., None] * (target - patch)
    return {"sidewall_origin": [u - 94, v - 24], "sidewall_weight": weight}


def apply(image, f, x, photos, p):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Invalid lateral layer split")
    m = turning_pose(f, x)
    back = m[2, 0] > 0
    high = abs(m[2, 2]) > 0.10
    # Limit transfers to small yaw offsets. The high rear angle needs the
    # separately fitted steering wheel and display in cockpit.py.
    if obliquity(f) > 2 or (back and high):
        return {}
    s = side(f)
    origin, _, directions = region(m, s)
    u, v = origin
    h, w = directions.shape[:2]
    u -= 124
    w += 256
    if u < 0 or u + w > 1160:
        raise ValueError("Cabin outside frame")
    o, r = rays(m, grid(u, v, w, h))
    prior = image[v : v + h, u : u + w]
    weights = []
    sources = []

    def plane(y, slope=0):
        return intersection(o, r, np.sign(y), abs(y), slope)

    def transfer(i, xyz, mask, dev, amount):
        color = sample(blur(photos[i], 0.7), project(projection(i, x), xyz))
        diff = blur(abs(color - prior).mean(2), 1.5)
        weight = amount * mask * np.exp(-((diff / dev) ** 2))
        prior[:] += weight[..., None] * (color - prior)
        weights.append(weight.astype("f"))
        sources.append(i)

    far = plane(-s * p[0], p[1])
    near = plane(s * p[0], p[1])
    mirror = plane(s * 0.93)
    valid = expit(200 * aperture(near, p)) * np.clip(
        (radius(mirror, 0.14, 0.096) - 0.94) * 10, 0, 1
    )
    layers = {}
    if back:
        transfer(
            f + s, plane(-s * 0.634), valid * expit(80 * (far[..., 0] - 0.26)), 65, 0.96
        )
    else:
        if high:
            # Far B pillar and door below the far beltline.
            behind = expit(170 * (p[2] + p[3] * (far[..., 2] - 0.77) - far[..., 0]))
            transfer(f - s, plane(-s * 0.707), valid * behind, 70, 0.96)
            transfer(
                f + s,
                plane(-s * 0.68),
                valid * (1 - behind) * expit(180 * (0.78 - far[..., 2])),
                25,
                0.78,
            )
            layers.update(sidewall(image, f, x, m, photos))
        else:
            transfer(f - s, plane(-s * 0.18), valid, 27, 0.86)
        # A narrow view through the windshield bounded by the near A pillar.
        a = plane(s * 0.638)
        d = (a[..., 0] - 0.676) + 1.75 * (a[..., 2] - 0.936)
        window = (
            expit(100 * d)
            * expit(200 * (1.10 - a[..., 2]))
            * expit(120 * (a[..., 2] - 0.791))
            * expit(90 * (1.18 - a[..., 0]))
        )
        xyz = plane(-s * 0.605)
        if high:
            # Preserve the rear-view mirror which lies near the centre plane.
            z = plane(0.001)[..., 2]
            window *= 1 - 0.91 * expit(125 * (z - 0.93)) * expit(
                130 * (0.66 - xyz[..., 0])
            )
        transfer(f - s, xyz, window, 65, 0.93)
    layers.update(
        lateral_origin=[u, v], lateral_weights=weights, lateral_sources=sources
    )
    return layers
