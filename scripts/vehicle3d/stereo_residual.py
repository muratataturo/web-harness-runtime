"""Correct local projector drift supported by both adjacent training views."""

import cv2
import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from orbit_refinement import project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid, wrap
from perimeter import REGION
from refine_photometric import TEST, TRAIN


def length(field):
    return np.linalg.norm(field, axis=2)


def agreement(a, b, error):
    """Bound the update and reject opposite motion, large shifts and occlusion."""
    d = (a + b) * 0.5
    mismatch = length(a - b)
    total = length(a) + length(b)
    alignment = np.clip((total - mismatch) / (total + 0.25), 0, 1)
    weight = alignment * np.exp(
        -((mismatch / 2.5) ** 2) - (length(d) / 2.5) ** 2 - error / 50
    )
    return 0.75 * d, weight


def local_fields(patch, flows):
    """Discard bulk image translation using textured, low-disparity points."""
    contrast = blur(abs(patch - blur(patch, 1.25)).mean(2), 2)
    mean = blur(flows.mean(0), 2.2)
    disparity = length(blur(flows[0] - flows[1], 2.2))
    valid = (contrast > 2) & (disparity < 2.5) & (length(mean) < 2.5)
    if valid.sum() < 32:
        return None
    median = np.median(mean[valid], 0)
    return [blur(flow, 1.2) - median for flow in flows]


def apply(image, f, x, photos, depth):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected a held-out frame and only training sources")
    if depth.shape != (432, 896) or not np.isfinite(depth).all() or np.any(depth <= 0):
        raise ValueError("Invalid depth for residual correction")
    patch = image[REGION]
    h, w = patch.shape[:2]
    u, v = REGION[1].start, REGION[0].start
    # Surface archives start at (128,64) in the native image.
    z = depth[v - 64 : v - 64 + h, u - 128 : u - 128 + w]
    uv = grid(u, v, w, h)
    m = turning_pose(f, x)
    flows = []
    errors = []

    def gray(rgb):
        return rgb.mean(2).round().clip(0, 255).astype("uint8")

    prior = gray(patch)
    for i in [wrap(f - 1), wrap(f + 1)]:
        coords = project_ray(rays_to(m, projection(i, x), uv), z)
        tex = blur(photos[i], 0.78)
        dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
        dis.setFinestScale(0)
        dis.setPatchSize(8)
        dis.setPatchStride(2)
        dis.setVariationalRefinementIterations(10)
        flow = dis.calc(prior, gray(sample(tex, coords)), None)
        flows.append(flow)
        errors.append(blur(abs(sample(tex, coords + flow) - patch).mean(2), 1.5))
    fields = local_fields(patch, np.stack(flows))
    if fields is None:
        return {}
    delta, weight = agreement(*fields, np.maximum(*errors))
    corrected = cv2.remap(
        patch,
        grid(0, 0, w, h) - delta,
        None,
        cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )
    patch += weight[..., None] * (corrected - patch)
    return {"residual_offset_px": delta, "residual_weight": weight}
