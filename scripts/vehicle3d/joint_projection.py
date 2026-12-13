"""Refine subpixel motion and luminance together from adjacent training views."""

import cv2
import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from front_transfer import displacement
from orbit_refinement import project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid, wrap
from perimeter import REGION
from refine_photometric import TEST, TRAIN
from stereo_residual import length


def observations(patch, m, x, photos, depth, ids):
    if (
        set(photos) != set(TRAIN)
        or len(set(ids)) != 2
        or not set(ids).issubset(TRAIN)
        or depth.shape != patch.shape[:2]
        or not np.isfinite(depth).all()
        or depth.min() <= 0
    ):
        raise ValueError("Invalid joint projection inputs")
    uv = grid(REGION[1].start, REGION[0].start, *depth.shape[::-1])
    for i in ids:
        tex = blur(photos[i], 0.78)
        coords = project_ray(rays_to(m, projection(i, x), uv), depth)
        flow = blur(displacement(patch, sample(tex, coords), 8), 1.15)
        yield sample(tex, coords + flow), flow


def fit(patch, source):
    """Solve a local linearized translation and contrast fit in luminance."""

    def smooth(a):
        return blur(a, 2.4)

    intensity = patch.mean(2) - 128
    detail = intensity - smooth(intensity)
    dx, dy = [cv2.Sobel(intensity, cv2.CV_32F, i, 1 - i, scale=0.125) for i in (1, 0)]
    x, y = dx - smooth(dx), dy - smooth(dy)
    diff = source.mean(2) - 128 - intensity
    target = diff - smooth(diff)
    # Eliminate gain from the 3x3 normal equations, keeping a ridge on
    # both axes and on contrast for flat patches and single edges.
    aa = smooth(detail * detail) + 16
    c, d = smooth(x * detail), smooth(y * detail)
    xx = smooth(x * x) + 6 - c * c / aa
    yy = smooth(y * y) + 6 - d * d / aa
    xy = smooth(x * y) - c * d / aa
    at = smooth(detail * target)
    xt, yt = smooth(x * target) - c * at / aa, smooth(y * target) - d * at / aa
    det = xx * yy - xy * xy
    u, v = (xt * yy - yt * xy) / det, (yt * xx - xt * xy) / det
    gain = (at - c * u - d * v) / aa
    residual = diff - gain * detail - u * dx - v * dy
    offset = smooth(residual)
    error = smooth(abs(residual - offset))
    return np.stack([u, v], 2), gain, offset, error, np.sqrt(aa), detail


def correction(patch, sources):
    (a, fa), (b, fb) = sources
    da, ga, oa, ea, sd, detail = fit(patch, a)
    db, gb, ob, eb, _, _ = fit(patch, b)
    u, v = fa - da, fb - db
    mean = (u + v) * 0.5
    signal = (sd - 4) / (sd + 6)
    consistent = np.exp(
        -abs(ga - gb) / 0.6 - abs(oa - ob) / 25 - (ea + eb) / (9 + sd * 0.7)
    )
    weight = consistent * np.exp(
        -((length(u - v) / 3.8) ** 2) - (length(mean) / 2.1) ** 2
    )

    def residual(value, confidence):
        # Remove broad motion so that we never translate a whole view.
        denominator = blur(confidence, 18)
        if value.ndim == 3:
            confidence = confidence[..., None]
            denominator = denominator[..., None]
        return value - blur(confidence * value, 18) / (denominator + 0.001)

    local = residual(mean, signal * weight)
    shift = 0.55 * blur(local * weight[..., None], 1.1)
    # Transfer the weaker of two agreeing light changes, not a one-sided reflection.
    offset = (oa + ob) * 0.5
    change = residual(offset, consistent * signal)
    trust = consistent * signal * np.exp(-abs(offset) / 16)
    exposure = (
        trust
        * np.sign(oa)
        * np.minimum(abs(oa), abs(ob))
        * (oa * ob > 0)
        * np.exp(-((change / 16) ** 2))
    )
    contrast = signal * detail * consistent * np.minimum(ga, gb).clip(0, 0.4)
    y = patch.mean(2)
    variance = np.maximum(0, blur(y * y, 2) - blur(y, 2) ** 2)
    damping = 1 / (1 + variance / 32**2)
    # Preserve the current estimate on outlier fits.
    tone = (contrast + 0.45 * exposure) * damping
    ok = (length(shift) <= 1) & (abs(tone) <= 3)
    return (
        np.where(ok[..., None], shift, 0),
        signal * damping * ok,
        np.where(ok, tone, 0),
    )


def apply(image, f, x, photos, depth):
    if f not in TEST or depth.shape != (432, 896):
        raise ValueError("Expected an omitted view and its full depth map")
    patch = image[REGION]
    ids = [wrap(f - 1), wrap(f + 1)]
    z = depth[6:376, 12:892]  # depth starts at (128,64), REGION at (140,70)
    src = observations(patch, turning_pose(f, x), x, photos, z, ids)
    shift, weight, tone = correction(patch, src)
    pos = grid(0, 0, *z.shape[::-1])
    moved = cv2.remap(
        patch, pos - shift, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
    )
    patch += weight[..., None] * (moved - patch) + tone[..., None]
    return {
        "joint_sources": ids,
        "joint_shift_px": shift,
        "joint_weight": weight,
        "joint_tone": tone,
    }
