"""Estimate common and moving brightness patterns in four training projections."""

import cv2
import numpy as np
from adaptive_detail import CENTRES, stats
from cpu_bundle import projection
from cpu_capture import turning_pose
from depth_agreement import roof_guard
from orbit_refinement import project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid, wrap
from perimeter import surface
from phase_detail import similarity
from refine_photometric import TEST, TRAIN

FEATURES = 110
MODES = ("static", "single", "layers", "layers-native", "layers-gated")


def sources(f):
    if f not in (*CENTRES, *TEST):
        raise ValueError("Expected a training centre or a held-out view")
    offsets = (-3, -1, 2, 3) if f in CENTRES else (-2, -1, 1, 2)
    ids = [wrap(f + i) for i in offsets]
    if not set(ids) <= set(TRAIN) or f in ids or len(set(ids)) != 4:
        raise ValueError("Invalid training sources")
    return ids, offsets


def remap(image, q):
    return cv2.remap(image, q, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE)


def tracks(f, x, photos, nominal, shift):
    if f not in (*CENTRES, *TEST) or set(photos) != set(TRAIN):
        raise ValueError("invalid split")
    ids, offsets = sources(f)
    if (
        nominal.ndim != 2
        or not np.isfinite(nominal).all()
        or nominal.min() <= 0
        or shift.shape != (2,)
        or not np.isfinite(shift).all()
    ):
        raise ValueError("Invalid projection depth or shift")
    camera = turning_pose(f, x) if f in TEST else projection(f, x)
    u = grid(0, 0, *nominal.shape[::-1])
    z = cv2.remap(
        nominal, u + shift, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE
    )
    uv = u + shift + np.array([140, 70], dtype="f")
    samples = []
    for i in ids:
        ray = rays_to(camera, projection(i, x), uv)
        tex = blur(photos[i].mean(2, dtype="f") - 128, 0.70)
        samples.append(sample(tex, project_ray(ray, z)))
    return estimate(np.stack(samples), offsets)


def estimate(samples, offsets):
    """Track residual motion after removing the common 3D projection."""
    if (
        samples.ndim != 3
        or samples.shape[0] != 4
        or not np.isfinite(samples).all()
        or offsets not in ((-3, -1, 2, 3), (-2, -1, 1, 2))
    ):
        raise ValueError(
            "Expected four finite projected images and their angular offsets"
        )
    u = grid(0, 0, *samples.shape[:0:-1])

    def mag(z):
        return np.sqrt((z * z).sum(-1))

    def clean(im):
        d = im - blur(im, 4.5)
        return 40 * d / np.sqrt(55 + blur(d * d, 3.5))

    h = [clean(x) for x in samples]

    def flow(j, k):
        return cv2.calcOpticalFlowFarneback(
            h[j], h[k], None, 0.5, 3, 13, 4, 5, 1.15, cv2.OPTFLOW_FARNEBACK_GAUSSIAN
        )

    def project(j, k):
        t = offsets[j]
        dt = offsets[k] - t
        q = flow(j, k)
        r = flow(k, j)
        speed = (q / dt).clip(-9, 9)
        p = u + t * speed
        for _ in range(2):
            v = remap(speed, p)
            p = u + t * v
        d = remap(q, p)
        cycle = mag(d + remap(r, p + d))
        reliability = np.exp(-((cycle / 1.8) ** 2) - (mag(v) / 7) ** 2)
        return v, reliability

    a, c = project(1, 2)
    l, w = project(1, 0)
    r, b = project(2, 3)
    # Predict from both flanks and use the long track only where its inverse agrees.
    lc = w * np.exp(-mag(a - l) / 2)
    rc = b * np.exp(-mag(a - r) / 2)
    side = (l * lc[..., None] + r * rc[..., None]) / (0.02 + lc + rc)[..., None]
    v = (c[..., None] * a + 0.45 * (lc + rc)[..., None] * side) / (
        0.025 + c + 0.45 * (lc + rc)
    )[..., None]
    # Additional motion over the four projected views.
    warped = np.stack([remap(img, u + t * v) for img, t in zip(samples, offsets)])
    conf = np.stack([c, lc, rc, mag(v)])
    return np.concatenate(
        [samples, warped, conf, np.stack(layers(samples, v, offsets))]
    )


def layers(images, velocity, offsets):
    """Fit brightness as a stationary surface plus a term moving with the flow.

    The second term can include parallax and occlusion in addition to reflections.
    """
    u = grid(0, 0, *images.shape[:0:-1])
    forward = [u + t * velocity for t in offsets]
    reverse = []
    for t in offsets:
        q = u - t * velocity
        reverse.append(u - t * remap(velocity, q))
    weights = np.array([1 / abs(t) for t in offsets], dtype="f")[:, None, None]

    def mean(z):
        m = np.sum(weights * z, 0) / np.sum(weights)
        q = weights / np.sqrt(1 + ((z - m) / 15) ** 2)
        return np.sum(q * z, 0) / np.sum(q, 0)

    stationary = mean(images)
    motion = 0
    for _ in range(4):
        # In moving coordinates residuals should agree after subtracting the surface.
        target = mean(
            np.stack([remap(im - stationary, q) for im, q in zip(images, forward)])
        )
        motion = 0.88 * target + 0.08 * motion
        residual = np.stack([im - remap(motion, q) for im, q in zip(images, reverse)])
        stationary = mean(residual)
    return stationary, motion, np.mean(abs(residual - stationary), 0)


def features(p, data, height, shift, mode):
    if mode not in MODES:
        raise ValueError("Unknown motion model")
    (
        far_left,
        a,
        b,
        far_right,
        outer_left,
        left_track,
        right_track,
        outer_right,
        cycle,
        lc,
        rc,
        speed,
        stationary,
        motion,
        error,
    ) = data
    y = p.mean(2, dtype="f") - 128
    if mode == "static":
        left_track, right_track, outer_left, outer_right = a, b, far_left, far_right
        motion = motion * 0
        stationary = (a + b) * 0.5
        error = abs(a - b) * 0.5
        cycle = lc = rc = speed = motion
    elif mode == "single":
        stationary = (left_track + right_track) * 0.5
        motion = motion * 0
        error = abs(left_track - right_track) * 0.5

    def consistent(a, b):
        return similarity(a, b) * np.exp(-abs(blur(a - b, 3)) / 45)

    def hp(z, k=1.45):
        return z - blur(z, k)

    def band(z):
        return blur(z, 1.45) - blur(z, 4.2)

    def norm(z):
        return np.sqrt(6 + blur(z * z, 2))

    base = (a + b) * 0.5
    aligned = (left_track + right_track) * 0.5
    dynamic = stationary + motion
    left = consistent(left_track, y) * (0.08 + consistent(left_track, outer_left))
    right = consistent(right_track, y) * (0.08 + consistent(right_track, outer_right))
    w = blur((0.01 + left**2) / (0.02 + left**2 + right**2), 1.4)
    occ = w * left_track + (1 - w) * right_track
    matched = consistent(left_track, right_track)
    accurate = consistent(y, dynamic)
    moving = matched - consistent(a, b)
    conf = blur(cycle * np.sqrt(lc * rc), 1.4)
    hard = blur(1 / (1 + error / 10), 1.45)
    energy = norm(hp(dynamic))
    current = norm(hp(y))
    boost = (energy - current) / (energy + current)
    high = hp(dynamic - y)
    phase = high - hp(y) * blur(hp(y) * high, 2) / (current * current)
    # Photometric velocity need not represent optical reflections alone.
    medium = band(dynamic - y)
    large = blur(dynamic - y, 4) - blur(dynamic - y, 10)
    pieces = [
        hp(base - y),
        hp(aligned - base),
        hp(occ - aligned),
        hp(dynamic - aligned),
        hp(motion),
        phase,
        band(base - y),
        medium,
        band(motion),
        large,
        hp(y),
    ]
    factors = [
        1,
        matched,
        accurate,
        moving,
        conf,
        hard,
        boost,
        blur(speed / (speed + 1), 2),
        np.minimum(left, right),
        np.maximum(left, right),
    ]
    guard = roof_guard(height, np.linalg.norm(shift)).astype("f")
    return np.stack([s.clip(-20, 20) * guard * t for s in pieces for t in factors], 2)


def observe(f, x, mesh, photos, offsets, shift):
    camera = turning_pose(f, x) if f in TEST else projection(f, x)
    depth, _ = surface(camera, *mesh)
    nominal = blur(depth, 3) + offsets.astype("f") * 0.001
    return tracks(f, x, photos, nominal, shift)


def calibration(mode, data, height, shift, mixed, extra, target):
    def row(patch):
        return stats(features(patch, data, height, shift, mode), target, patch)

    # Retain an identity term on already sharp training examples.
    if mode == "layers-native":
        return row(mixed) + 0.15 * row(extra) + 0.25 * row(target)
    return row(mixed) + 0.35 * row(extra) + 0.45 * row(target)


def gate(speed, motion):
    """Attenuate correction where neither movement nor moving light is apparent."""
    activity = blur(speed * speed / (speed * speed + 0.25), 1.4)
    moving_light = blur(motion * motion / (motion * motion + 16), 1.4)
    return 1 - (1 - activity) * (1 - moving_light)


def correction(patch, data, height, shift, mode, weights, f):
    from adaptive_detail import validate_weights

    validate_weights(weights, size=FEATURES)
    delta = (features(patch, data, height, shift, mode) @ weights).clip(-12, 12)
    if mode == "layers-gated":
        delta *= gate(data[11], data[13])
    if not np.isfinite(delta).all():
        raise ValueError("Invalid motion estimate")
    ids, _ = sources(f)
    evidence = {
        "velocity_sources": np.array(ids, dtype="int16"),
        "velocity_delta": delta.round().astype("int8"),
        "velocity_weights": weights,
        "velocity_mode": np.array(mode),
    }
    return delta, evidence
