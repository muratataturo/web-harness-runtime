"""Use the turntable velocity on either side of a peak and the training JPEG profile."""

import io

import cv2
import numpy as np
from cpu_bundle import projection
from feature_tracks import frames
from orbit_refinement import REGION, project_ray, rays_to
from part_geometry import blur, camera, grid, project, side, windows
from PIL import Image, JpegImagePlugin
from refine_photometric import TRAIN


def peak_pitch(pitches):
    """Extrapolate two one-sided slopes at a sharp reversal in elevation."""
    a, b, c, d = pitches
    left, right = b - a, d - c
    if left * right >= 0 or min(abs(left), abs(right)) <= 0.5:
        return 0.0
    predicted = (4 * (b + c) - a - d) / 6
    peak = (b + left + c - right) * 0.5
    return float(peak - predicted)


def turning_pose(f, x):
    ids = [TRAIN.index(i) for i in frames(f)[:4]]
    q = x[9:].reshape(4, -1)[:, ids]
    extra = peak_pitch(q[0])
    if not extra:
        return projection(f, x)
    pitch, yaw, dx, dy = q @ np.array([-1, 4, 4, -1]) / 6
    pose = camera(f + yaw / 10, x, pitch + extra)
    pose[:2] += np.array([dx, dy])[:, None] * pose[2]
    return pose


def compensate(f, x, rgb, depth, shift):
    before = projection(f, x)
    after = turning_pose(f, x)
    if np.array_equal(before, after):
        return rgb
    # Depth is measured in the shifted projection grid of the previous pass.
    after[1] += shift[1] * after[2]
    uv = grid(128, 64, 896, 432)
    delta = project_ray(rays_to(before, after, uv), depth) - uv
    # The interior seen through the glass does not follow the outer surface.
    # Fade out the warp over the near-side glazing from the training silhouette.
    glass = np.zeros(rgb.shape[:2], "f")
    for face in windows()[:4]:
        if np.sign(face[0][1]) == side(f):
            outline = project(before, np.asarray(face)).round().astype("i")
            cv2.fillConvexPoly(glass, outline, 1)
    glass = blur(cv2.dilate(glass, np.ones((15, 15), "uint8")), 6)[REGION]
    # Blend to limit errors at occlusions and discontinuities in the depth.
    uv = grid(0, 0, 896, 432)
    result = rgb.copy()
    result[REGION] = cv2.remap(
        rgb[REGION],
        uv - 0.68 * blur(delta, 5) * (1 - glass[:, :, None]),
        None,
        cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )
    return result


def jpeg_profile(paths):
    if set(paths) != set(TRAIN):
        raise ValueError("Expected all training JPEGs")
    profile = None
    for f in TRAIN:
        with Image.open(paths[f]) as im:
            if im.format != "JPEG":
                raise ValueError("Expected a JPEG training photo")
            current = (im.quantization, JpegImagePlugin.get_sampling(im))
        if profile is not None and profile != current:
            raise ValueError("Inconsistent JPEG profiles")
        profile = current
    return profile


def camera_response(rgb, profile):
    """Average quantized predictions across plausible subpixel sharpnesses."""
    tables, sampling = profile
    im = rgb.astype("f")
    detail = im - blur(im, 0.78)
    total = np.zeros_like(im)
    for strength in (-0.25, 0, 0.25):
        prediction = (im + strength * detail).round().clip(0, 255).astype("uint8")
        with io.BytesIO() as buf:
            Image.fromarray(prediction).save(
                buf, format="JPEG", qtables=tables, subsampling=sampling
            )
            with Image.open(buf) as encoded:
                total += np.asarray(encoded)
    return (0.5 * im + total / 6).round().clip(0, 255).astype("uint8")
