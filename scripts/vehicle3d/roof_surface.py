"""Reconstruct the symmetric roof height field from the 24 training silhouettes."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE
from part_geometry import grid, project
from PIL import Image
from refine_photometric import TEST
from scipy.ndimage import gaussian_filter, gaussian_filter1d


def upper_edge(image):
    """Interpolate the first studio-to-body crossing, keeping bright roof rails."""
    tone = image[:385].min(2).astype("f")
    column = np.arange(tone.shape[1])
    v = (tone < 230).argmax(0)
    a, b = tone[v - 1, column], tone[v, column]
    crossing = v - 1 + (a - 230) / np.maximum(1, a - b)
    return np.where(v > 0, crossing, len(tone)).astype("f")


def ceiling(m, points, edge):
    """Intersect camera rays with vertical lines at each plan coordinate."""
    p = points @ m[:, :3].T + m[:, 3]
    u = (p[..., 0] / p[..., 2] + 0.5) * SCALE[0] - 0.5
    v = (np.interp(u, np.arange(len(edge)), edge) + 0.5) / SCALE[1] - 0.5
    height = (v * p[..., 2] - p[..., 1]) / (m[1, 2] - v * m[2, 2]) + points[..., 2]
    return np.minimum(height, height[::-1]).astype("f")


def surface(points, limits, ids):
    """Reduce sensitivity to one spurious upper bound from a reflective edge."""
    first = np.full(points.shape[:2], np.inf, "f")
    second = first.copy()
    for i in ids:
        z = limits[i]
        second = np.minimum(second, np.maximum(first, z))
        first = np.minimum(first, z)
    xyz = points.copy()
    xyz[..., 2] = gaussian_filter(0.35 * first + 0.65 * second, 1.25)
    return xyz[xyz[..., 2] > 1.015]


def profile(m, xyz):
    u, v = project(m, xyz).T
    columns = u.round().astype("i")
    if not len(columns) or columns.min() < 0 or columns.max() >= 1160:
        raise ValueError("Invalid roof extent")
    boundary = np.full(1160, 500, "f")
    np.minimum.at(boundary, columns, v)
    return boundary


def calibrate(photos, x, cache):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected only the training roofs")
    # Coordinates in metres relative to the calibrated axles.
    xx, yy = np.meshgrid(
        np.arange(-2.03, 1.2, 0.0025, dtype="f"),
        np.arange(-306, 307, dtype="f") * 0.0025,
    )
    points = np.dstack((xx, yy, np.full_like(xx, 1.22)))
    limits = {
        i: ceiling(projection(i, x).astype("f"), points, upper_edge(photos[i]))
        for i in TRAIN
    }
    # Estimate the high-res to native edge bias on omitted training silhouettes.
    errors = {}
    for fold in range(4):
        check = TRAIN[fold::4]
        cloud = surface(points, limits, [i for i in TRAIN if i not in check])
        for i in check:
            with Image.open(cache / "references" / f"spin-{i:02}.jpg") as image:
                actual = upper_edge(np.asarray(image.convert("RGB")))
            estimated = profile(projection(i, x), cloud)
            slope = np.gradient(gaussian_filter1d(actual, 1.6))
            ok = (actual < 145) & (estimated < 151) & (abs(slope) < 1)
            if ok.sum() < 32:
                raise ValueError("Insufficient roof observations")
            errors[i] = np.median(estimated[ok] - actual[ok])
    residuals = np.array([errors[i] for i in TRAIN])
    if not np.isfinite(residuals).all():
        raise ValueError("Invalid roof calibration")
    return surface(points, limits, TRAIN), residuals


def displacement(edge, estimated, bias):
    slope = np.gradient(gaussian_filter1d(edge, 1.6))
    delta = estimated - edge - bias
    valid = (
        np.clip((156 - edge) / 18, 0, 1)
        * np.clip((7 - abs(delta)) / 3, 0, 1)
        * np.clip((1.9 - abs(slope)) / 0.9, 0, 1)
    )
    margin = gaussian_filter1d(np.clip(delta, -3, 3) * valid, 2)
    flow = 0.82 * margin
    # Suppress subpixel changes near the uncertainty of the measured crossings.
    flow *= np.clip((abs(flow) - 0.08) / 0.46, 0, 1)
    width = np.clip(5 - margin * 1.6, 2.7, 8)
    return flow, width


def apply(image, f, x, shift, model):
    if f not in TEST or np.shape(shift) != (2,) or not np.isfinite(shift).all():
        raise ValueError("Invalid roof projection request")
    # The cached shift is the median residual from training-view triangulation.
    if abs(shift[1]) <= 0.5:
        return {}
    cloud, errors = model
    edge = upper_edge(image)
    estimated = profile(turning_pose(f, x), cloud)
    flow, width = displacement(edge, estimated, np.median(errors))
    uv = grid(0, 68, 1160, 114)
    uv[..., 1] -= flow * np.exp(-0.5 * ((uv[..., 1] - edge - flow) / width) ** 2)
    image[68:182] = cv2.remap(image, uv, None, cv2.INTER_CUBIC)
    return {
        "roof_residuals_px": errors,
        "roof_displacement_px": flow,
        "roof_profile_px": estimated,
    }
