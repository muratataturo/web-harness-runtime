"""Estimate local displacement and sharpness from training projections on CPU."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from front_transfer import displacement
from orbit_refinement import project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid, wrap
from perimeter import REGION, opposite_view
from refine_photometric import TEST
from texture_response import gray, objective


def sources(f):
    if f not in TEST:
        raise ValueError("Expected a derived view")
    ids = [wrap(f - 1), wrap(f + 1), opposite_view(f)]
    if len(set(ids)) != 3 or not set(ids).issubset(TRAIN):
        raise ValueError("Invalid edge sources")
    return ids


def align(patch, image, coords):
    """Register the training image to the predicted texture in two passes."""
    uv = grid(0, 0, *patch.shape[1::-1])

    def warp(data, motion):
        return cv2.remap(
            data, uv + motion, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE
        )

    texture = blur(image, 0.73)
    first = displacement(patch, sample(texture, coords), 8)
    aligned = sample(texture, warp(coords, blur(first, 0.9)))
    second = displacement(patch, aligned, 8)
    return warp(aligned, blur(second, 1.1)).round().clip(0, 255)


def correction(original, guide):
    """Take damped contrast-structure steps on two spatial axes and local detail."""
    y = gray(original)
    uv = grid(0, 0, *y.shape[::-1])
    result = original
    move = np.zeros_like(uv)
    gain = np.zeros_like(y)
    gx, gy = [cv2.Sobel(y, -1, k, 1 - k, scale=0.125) for k in (1, 0)]
    detail = original - blur(original, 1.2)
    hp = gray(detail)
    for sigma in [2.6, 2, 1.5, 1.2, 1, 0.85]:
        _, grad, weight = objective(result, guide)

        def step(a, reg, grad=grad, weight=weight, sigma=sigma):
            return blur(grad * a, sigma) / (
                blur(weight * a * a, sigma) + blur(weight, sigma) * reg
            )

        move += 0.58 * np.stack([step(a, 10) for a in (gx, gy)], axis=2).clip(
            -0.65, 0.65
        )
        move = blur(move, 0.52).clip(-1.2, 1.2)
        gain = (gain + 0.65 * step(hp, 8).clip(-0.4, 0.4)).clip(-0.6, 1)
        rgb = original + gain[..., None] * detail
        result = cv2.remap(
            rgb, uv + move, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
        )
    return result - original


def separation(m, reflected):
    """Angle between the target and the reflected training camera axes."""
    a, b = m[2, :3], reflected[2, :3]
    cosine = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))
    return float(np.degrees(np.arccos(np.clip(cosine, -1, 1))))


def apply(image, f, x, photos, depth):
    ids = sources(f)
    if (
        set(photos) != set(TRAIN)
        or depth.shape != (432, 896)
        or not np.isfinite(depth).all()
        or depth.min() <= 0
    ):
        raise ValueError("Invalid edge projection inputs")
    patch = image[REGION]
    uv = grid(140, 70, *patch.shape[1::-1])
    m = turning_pose(f, x)
    z = depth[6:376, 12:892]
    contrast = blur(abs(patch - blur(patch, 1.5)).mean(2), 2)
    total = np.zeros_like(patch)
    reflected = projection(ids[2], x) @ np.diag([1, -1, 1, 1])
    angle = separation(m, reflected)
    for index, i in enumerate(ids):
        camera = reflected if index == 2 else projection(i, x)
        coords = project_ray(rays_to(m, camera, uv), z)
        guide = align(patch, photos[i], coords)
        diff = guide - patch
        err = blur(abs(diff - blur(diff, 2)).mean(2), 2)
        confidence = np.exp(
            -err / (3 + contrast * 0.45) - blur(abs(diff).mean(2), 2) / 32
        )
        total += confidence[..., None] * correction(patch, guide)
    gain = 2 if angle <= 5 else 1
    delta = (gain * 0.42 * (total / len(ids))).clip(-9, 9)
    if not np.isfinite(delta).all():
        raise ValueError("Invalid edge correction")
    patch += delta
    return {
        "edge_angle_deg": angle,
        "edge_sources": np.asarray(ids),
        "edge_delta": delta.round().astype(np.int8),
    }
