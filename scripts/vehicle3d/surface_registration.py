"""Jointly estimate small image displacements and depth changes from four projections."""

from typing import NamedTuple

import cv2
import numpy as np
import point_transport
import source_stereo
from adaptive_detail import stats
from cpu_bake import raster
from cpu_bundle import projection
from cpu_capture import turning_pose
from depth_agreement import roof_guard
from orbit_refinement import SCALE, project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid
from perimeter import REGION, surface
from refine_photometric import TEST, TRAIN
from source_stereo import MODES as STEREO
from source_stereo import bilinear
from texture_motion import sources

FEATURES = 96
WARP = "align-warp"
NATIVE = ("align-native", "stereo-native", "points-native")
GUARDED = ("align-union", "align-hidden")
FIT_AS = {
    **dict.fromkeys(GUARDED, "align-3d"),
    "stereo-twice": "stereo-refit",
    "points-twice": "points-both",
    "points-three": "points-both",
    "points-native-twice": "points-native",
    "points-gated": "points-both",
    "points-native-gated": "points-native",
}
MODES = (
    WARP,
    "align-2d",
    "align-open",
    "align-3d",
    "align-native",
    *GUARDED,
    *STEREO,
    *point_transport.MODES,
)


def buffers(x, mesh):
    return {i: buffer(projection(i, x), mesh) for i in TRAIN}


def buffer(camera, mesh):
    v, t = mesh
    pixels, vertices, weights = raster(v, t, camera)
    z = (v @ camera[2, :3] + camera[2, 3]).astype("f")
    depth = np.zeros((652, 1160), "f")
    depth.flat[pixels] = np.sum(z[vertices] * weights, axis=1)
    return depth


def occlusion(depth, uv, z):
    # Allow a small band for point sampling and uncertainty in the proxy shape.
    near = cv2.dilate(depth, np.ones((3, 3), "uint8"))
    covered = bilinear((depth > 0).astype("f"), uv)
    diff = (z - bilinear(near, uv) - 0.03).clip(0, 0.4)
    return blur(covered / (1 + (diff / 0.065) ** 2), 1.25)


def project(f, x, depths, photos, z, shift):
    ids, _ = sources(f)
    if (
        z.ndim != 2
        or not np.isfinite(z).all()
        or z.min() <= 0
        or shift.shape != (2,)
        or not np.isfinite(shift).all()
    ):
        raise ValueError("Invalid depth or registration offset")
    if set(photos) != set(TRAIN) or set(depths) != set(TRAIN):
        raise ValueError("Expected training sources only")
    m = turning_pose(f, x) if f in TEST else projection(f, x)
    uv = grid(0, 0, *z.shape[::-1]) + shift
    z = bilinear(z, uv)
    uv = uv + np.float32([REGION[1].start, REGION[0].start])
    for i in ids:
        n = projection(i, x)
        ray = rays_to(m, n, uv)
        pos = project_ray(ray, z)
        d = ray[0][:, :, 2] * z + ray[1][2]
        # Jacobian of the source camera under changes of destination x,y and z.
        transform = n[:, :3] @ np.linalg.inv(m[:, :3])
        dx = (transform[:2, 0].astype("f") - pos * np.float32(transform[2, 0])) * (
            z / d
        )[..., None]
        dy = (transform[:2, 1].astype("f") - pos * np.float32(transform[2, 1])) * (
            z / d
        )[..., None]
        dz = (ray[0][:, :, :2] - pos * ray[0][:, :, 2:3]) * (0.03 / d)[..., None]
        vis = occlusion(depths[i], pos, d)
        tex = blur(photos[i].mean(2, dtype="f") - 128, 0.75)
        grad = np.stack([sample(g, pos) * s for g, s in zip(gradients(tex), SCALE)], 2)
        yield np.stack(
            [sample(tex, pos), vis, *[np.sum(grad * a, 2) for a in (dx, dy, dz)]]
        )


def gradients(image):
    return [cv2.Sobel(image, -1, i, 1 - i, ksize=3, scale=0.125) for i in (1, 0)]


def solve(terms, ridge):
    """Eliminate depth from regularized normal equations, then recover it in 30 mm units."""
    xx, xy, xz, yy, yz, zz, xt, yt, zt = terms
    xz1 = xz / (zz + ridge * 1.5)
    yz1 = yz / (zz + ridge * 1.5)
    xx = xx + ridge - xz * xz1
    yy = yy + ridge - yz * yz1
    xy = xy - xz * yz1
    xt = xt - zt * xz1
    yt = yt - zt * yz1
    det = xx * yy - xy * xy
    a = (yy * xt - xy * yt) / det
    b = (xx * yt - xy * xt) / det
    dz = (zt - xz * a - yz * b) / (zz + ridge * 1.5)
    conf = np.clip(1 - ridge * (xx + yy) * 0.5 / det, 0, 1)
    return np.stack([a, b, dz, conf])


class Alignment(NamedTuple):
    dx: np.ndarray
    dy: np.ndarray
    depth: np.ndarray
    confidence: np.ndarray
    agreement: np.ndarray
    support: np.ndarray
    bilateral: np.ndarray
    residual: np.ndarray


def estimate(y, data, s=2.1, visibility=True, calibrated=True):
    """Estimate translation and depth in local patches and compare the two sides."""

    def filt(v):
        return blur(v, s)

    def detail(v):
        d = v - blur(v, 3.2)
        return d, np.sqrt(49 + filt(d * d))

    source, norm = detail(y)
    terms = []
    weights = []
    gradients_y = gradients(y)
    diffs = []
    for i, (im, vis, x, ygrad, z) in enumerate(data):
        proj, scale = detail(im)
        match = (filt(source * proj) + 24) / (norm * scale)
        match = match.clip(0, 1)
        residual = source - proj * (norm / scale).clip(0.45, 2.0)
        diff = abs(blur(y - im, 3))
        base = 1 if i in (1, 2) else 0.60
        reliable = (0.06 + 0.94 * match**2) * np.exp(-diff / 50)
        visible = 0.02 + 0.98 * vis if visibility else 1
        weight = base * reliable * visible
        # Blend gradients from the source and the target. Retain the calibrated depth derivative.
        q = (norm / scale).clip(0.45, 2.0)
        if calibrated:
            x = 0.5 * (x * q + gradients_y[0])
            ygrad = 0.5 * (ygrad * q + gradients_y[1])
            z = z * q
        else:
            x, ygrad = gradients_y
            z = 0 * z
        t = (x, ygrad, z, residual)
        w = weight / np.sqrt(1 + (residual / 13) ** 2)
        terms.append(
            np.stack(
                [
                    w * t[j] * t[k]
                    for j, k in (
                        (0, 0),
                        (0, 1),
                        (0, 2),
                        (1, 1),
                        (1, 2),
                        (2, 2),
                        (0, 3),
                        (1, 3),
                        (2, 3),
                    )
                ]
            )
        )
        weights.append(weight)
        diffs.append(residual)

    def fit(total):
        return solve([filt(a) for a in total], 7.0)

    a, b, dz, conf = fit(np.sum(terms, 0))
    c, d, _, _ = fit(terms[0] + terms[1])
    e, f, _, _ = fit(terms[2] + terms[3])
    agree = 1 / (1 + ((c - e) ** 2 + (d - f) ** 2) / 0.36)
    support = filt(weights[1] + weights[2]) * 0.5
    balanced = np.sqrt(filt(weights[1]) * filt(weights[2]))
    aligned = np.stack(diffs)
    delta = np.sum(np.stack(weights) * aligned, 0) / (0.04 + np.sum(weights, 0))
    return Alignment(a, b, dz, conf, agree, support, balanced, delta)


def warp(p, offset):
    uv = grid(0, 0, *p.shape[1::-1])
    return cv2.remap(
        p,
        (uv - offset).astype("f"),
        None,
        cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )


def signals(p, data, mask, height, shift, mode):
    if mode in point_transport.MODES:
        return point_transport.signals(p, data, mask, height, shift)
    y = p.mean(2, dtype="f") - 128
    gx, gy = gradients(y)

    def at_scale(scale):
        return estimate(
            y,
            data,
            scale,
            visibility=mode != "align-open",
            calibrated=mode != "align-2d",
        )

    fine, coarse = at_scale(1.35), at_scale(3.8)
    smooth = 1 / np.sqrt(
        1 + ((fine.dx - coarse.dx) ** 2 + (fine.dy - coarse.dy) ** 2) / 0.08
    )
    motion = np.tanh(np.sqrt(fine.dx * fine.dx + fine.dy * fine.dy) * 2)
    depth = np.tanh(abs(fine.depth - coarse.depth))
    grain = blur(abs(y - blur(y, 0.76)), 1.7)
    strength = grain / (grain + 5)
    reliability = np.minimum(fine.agreement, coarse.agreement)
    broad = blur(fine.residual, 1.4)
    # Keep feature order stable for the recorded regression weights.
    comps = [
        -gx * fine.dx,
        -gy * fine.dy,
        -gx * coarse.dx,
        -gy * coarse.dy,
        fine.residual - broad,
        broad - blur(broad, 4),
        y - blur(y, 1.6),
        blur(coarse.residual, 3.2) - blur(coarse.residual, 8),
    ]
    mod = [
        1,
        fine.confidence,
        fine.agreement,
        fine.support,
        fine.bilateral,
        coarse.bilateral * coarse.agreement,
        smooth,
        motion,
        depth,
        strength,
        fine.support * strength,
        reliability * smooth,
    ]
    guard = (roof_guard(height, np.linalg.norm(shift)) * (0.16 + 0.84 * mask)).astype(
        "f"
    )
    return np.stack(
        [part.clip(-15, 15) * guard * f for part in comps for f in mod], axis=2
    )


def variants(f, x, depths, photos, nominal, shift, modes):
    """Share stereo reconstruction across all variants for one training centre."""
    points = set(modes).intersection(point_transport.MODES)
    if points:
        yield from point_transport.variants(
            f, x, depths, photos, shift, points, nominal=nominal
        )
        modes = set(modes) - points
    stereo = set(modes).intersection(STEREO)
    if stereo:
        paired = {
            p: source_stereo.fit_pair(x, depths, photos, *p)
            for p in source_stereo.pairs(f)
        }
    for adjust in (False, True):
        selected = [
            mode
            for mode in modes
            if (mode in ("stereo-refit", "stereo-twice")) == adjust
        ]
        if not selected:
            continue
        z = source_stereo.refine(f, x, nominal, paired) if adjust else nominal
        data = np.stack(list(project(f, x, depths, photos, z, shift)))
        if stereo.intersection(selected):
            vis, match = np.stack(
                list(source_stereo.visibility(f, x, z, shift, paired)), 1
            )
        for mode in selected:
            yield (
                mode,
                source_stereo.apply_support(data, vis, match, mode)
                if mode in stereo
                else data,
            )


def observations(f, x, mesh, depths, photos, offsets, shift, modes):
    camera = turning_pose(f, x) if f in TEST else projection(f, x)
    depth, mask = surface(camera, *mesh)
    nominal = blur(depth, 3) + offsets.astype("f") * 0.001
    return variants(f, x, depths, photos, nominal, shift, modes), mask


def calibration(mode, args, mixed, extra, target):
    def row(p):
        return stats(signals(p, *args, mode), target, p)

    if mode in NATIVE:
        return row(mixed) + 0.25 * row(extra) + 0.2 * row(target)
    if mode not in MODES or mode == WARP:
        raise ValueError("Expected a learned registration model")
    return row(mixed) + 0.45 * row(extra) + 0.45 * row(target)


def attenuation(data, mode):
    """Compare protecting areas hidden on both sides with protecting shared detail."""
    before, after = data[1:3, 1]
    if mode == "align-union":
        return blur(before + after - before * after, 2.5)
    if mode == "align-hidden":
        return 1 - blur(before * after, 2.5)
    raise ValueError("Expected a visibility guard")


def source_ids(f, mode):
    ids = sources(f)[0]
    return ids[1:3] if mode == "points-cross" else ids


def change_limit(mode):
    return 24 if mode == "points-three" else 12


def correction(f, p, args, mode, weights):
    from adaptive_detail import validate_weights

    if f not in TEST or mode not in MODES:
        raise ValueError("Expected a held-out view and a registration mode")
    data, mask, _, _ = args
    validate_weights(weights, size=0 if mode == WARP else FEATURES)
    evidence = {
        "registration_mode": np.array(mode),
        "registration_weights": weights,
        "registration_sources": np.array(source_ids(f, mode), "int16"),
    }
    if mode == WARP:
        a, b, _, conf, agree, support, _, _ = estimate(p.mean(2, dtype="f") - 128, data)
        w = mask * conf * np.sqrt(agree) * support
        flow = (np.stack([a, b], 2) * w[..., None]).clip(-1.5, 1.5) * 0.6
        evidence["registration_shift"] = flow.astype("f")
        delta = warp(p, flow) - p
    else:
        if mode in point_transport.GATED:
            points, gate = data
            args = (points, *args[1:])
        change = (signals(p, *args, mode) @ weights).clip(-12, 12)
        extra_steps = {
            "stereo-twice": 1,
            "points-twice": 1,
            "points-three": 2,
            "points-native-twice": 1,
            **dict.fromkeys(point_transport.GATED, 1),
        }
        for _ in range(extra_steps.get(mode, 0)):
            intermediate = (p + change.clip(-12, 12)[..., None]).clip(0, 255)
            extra = (signals(intermediate, *args, mode) @ weights).clip(-12, 12)
            if mode in point_transport.GATED:
                extra *= gate
            change = change + extra
        limit = change_limit(mode)
        change = change.clip(-limit, limit)
        if mode in GUARDED:
            change *= attenuation(data, mode)
        evidence["registration_delta"] = change.round().astype("int8")
        delta = change[..., None]
    if not np.isfinite(delta).all():
        raise ValueError("Invalid surface correction")
    return delta, evidence
