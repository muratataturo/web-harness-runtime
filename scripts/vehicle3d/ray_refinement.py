"""Refine metric depth using local intensity changes caused by motion along the ray."""

import cv2
import numpy as np
import surface_registration as registration
import texture_motion
from adaptive_detail import CENTRES
from cpu_bundle import projection
from cpu_capture import turning_pose
from depth_agreement import roof_guard
from glazing_sweep import sources
from orbit_refinement import SCALE, project_ray, rays_to
from part_geometry import blur, grid
from perimeter import REGION, surface
from phase_detail import similarity
from refine_photometric import TEST, TRAIN

FEATURES = 88
STEPS = (
    (2, 0.032, 5.0, 3.8),
    (1, 0.018, 3.0, 2.4),
    (0, 0.009, 1.6, 1.45),
    (0, 0.006, 1.55, 1.05),
)


def solve(photos, maps, nominal, shift, *, fixed=False):
    """Compare the two training views over successively finer spatial scales."""
    if (
        len(photos) != 2
        or len(maps) != 2
        or nominal.ndim != 2
        or not np.isfinite(nominal).all()
        or nominal.min() <= 0.11
        or shift.shape != (2,)
        or not np.isfinite(shift).all()
    ):
        raise ValueError("Invalid camera rays or nominal depth")

    # Compare two textures in the native image plane at the same 3D depth.
    def texture(z):
        v = z.mean(2, dtype="f") - 128
        g = blur(v, 0.74)
        return np.stack([g, blur(g, 1.5), blur(g, 3.1)], 2)

    tex = [texture(z) for z in photos]

    def remap(x, uv):
        return cv2.remap(x, uv, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

    uv = grid(0, 0, *nominal.shape[1::-1]) + shift
    view = [(remap(a, uv), b) for a, b in maps]
    d0 = remap(nominal, uv)
    d = d0.copy()

    def coords(ray, d):
        return (project_ray(ray, d) + 0.5) * SCALE - 0.5

    def residual(ray, img, j, d, h, scale):
        q = coords(ray, d)
        p = remap(img[:, :, j], q)
        low = blur(p, scale)
        g = (
            remap(img[:, :, j], coords(ray, d + h))
            - remap(img[:, :, j], coords(ray, d - h))
        ) / 2
        std = np.sqrt(32 + np.maximum(0, blur(p * p, scale) - low * low))
        return (p - low) / std, g / std

    # Locally fit a robust 1D depth step, avoiding aperture ambiguity.
    power = np.zeros_like(d)
    t = np.zeros_like(d)
    for j, h, scale, window in () if fixed else STEPS:
        (a, u), (b, v) = [residual(r, x, j, d, h, scale) for r, x in zip(view, tex)]
        g = u - v
        z = b - a
        w = 1 / np.sqrt(1 + (z / 0.85) ** 2)

        def mean(x, window=window):
            return blur(x, window)

        cross = mean(w * g * z)
        power = mean(w * g * g)
        t = (cross / (power + 0.025)).clip(-1.6, 1.6)
        d = d + h * t

    samples = []
    for r, x in zip(view, tex):
        q = coords(r, d)

        def value(c, x=x):
            return cv2.remap(
                x[:, :, 0], c, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
            )

        samples.extend([value(coords(r, d0)), value(q)])
    return np.stack([*samples, (d - d0) * 1000, power, t])


def features(p, values, height, shift):
    y = p.mean(2, dtype="f") - 128
    a, u, b, v, dz, power, last = values

    def hp(x, s=1.3):
        return x - blur(x, s)

    def std(x):
        return np.sqrt(4 + blur(x * x, 1.6))

    def align(x):
        return similarity(x, y) * np.exp(-abs(blur(x - y, 2.5)) / 40)

    old = similarity(a, b)
    match = similarity(u, v)
    better = match - old
    left, right = align(u), align(v)
    weight = blur((0.02 + left) ** 2 / (0.04 + left**2 + right**2), 1.6)
    shared = (u + v) * 0.5
    near = weight * u + (1 - weight) * v
    high = hp(y)
    key = std(high)
    diff = hp(shared) - high
    corr = blur(diff * high, 1.6) / (key * key)
    ortho = diff - high * corr
    delta = shared - (a + b) * 0.5
    strength = std(hp(shared))
    conf = blur(match * np.maximum(left, right), 1.4)
    contrast = (strength - key) / (strength + key)
    pieces = [
        ortho,
        diff,
        hp(near) - high,
        hp(delta),
        hp(shared, 3) - hp(y, 3) - diff,
        hp(y, 0.8),
        high,
        hp(shared, 0.8) - hp(y, 0.8),
    ]
    mods = [
        1,
        match,
        conf,
        better,
        contrast,
        np.maximum(left, right),
        np.minimum(left, right),
        power / (power + 0.08),
        np.tanh(abs(dz) / 20),
        np.tanh(abs(last)),
        conf * contrast,
    ]
    guard = roof_guard(height, np.linalg.norm(shift)).astype("f")
    return np.stack(
        [z.clip(-16, 16) * guard * q for z in pieces for q in mods], 2
    ).astype("f")


def observations(f, x, mesh, photos, offsets, shift, *, fixed=False):
    if f not in (*CENTRES, *TEST) or set(photos) != set(TRAIN):
        raise ValueError("Unexpected training split")
    ids = sources(f)[:2]
    if f in ids or len(set(ids)) != 2 or not set(ids).issubset(TRAIN):
        raise ValueError("Expected two distinct neighbours excluding the centre")
    camera = turning_pose(f, x) if f in TEST else projection(f, x)
    depth, _ = surface(camera, *mesh)
    nominal = blur(depth, 3) + offsets.astype("f") * 0.001
    uv = grid(140, 70, *depth.shape[1::-1])
    rays = [rays_to(camera, projection(i, x), uv) for i in ids]
    return solve([photos[i] for i in ids], rays, nominal, shift, fixed=fixed)


BLENDED = ("blend", "guarded", "contrast", "smooth")
MODES = ("fixed", "depth", "warp", *BLENDED)


def simulate(f, inp, photo, profile):
    """Use high-resolution training data with correlated blur and subpixel error."""
    from cpu_capture import camera_response
    from panel_optics import sample

    if f not in CENTRES or f not in TRAIN:
        raise ValueError("Only training centres may supply simulated targets")
    rng = np.random.default_rng(f + 1838)

    def noise(k):
        return cv2.resize(
            rng.standard_normal((652 // k, 1160 // k, 2)).astype("f"),
            (1160, 652),
            interpolation=cv2.INTER_CUBIC,
        )

    a = noise(20) * 0.34 + noise(5) * 0.08
    uv = grid(0, 0, 1160, 652)
    z = blur(photo.astype("f"), 0.65)
    q = 0.73 * sample(z, uv + a) + 0.27 * sample(z, uv + a + 0.56 * noise(8))
    q = camera_response(q, profile)[REGION].astype("f")
    # Vary the level of correspondence. Use no clean target pixels as prediction.
    weight = (0.18 + 0.22 * noise(24)[REGION][:, :, 0]).clip(0, 0.85)
    return (q + (inp - q) * weight[..., None]).round().clip(0, 255)


def confidence(p, values, shift):
    u, v, last = values[1], values[3], values[-1]
    y = p.mean(2, dtype="f") - 128

    def texture(x):
        d = x - blur(x, 1.3)
        return d / np.sqrt(4 + blur(d * d, 1.5))

    n, l, r = map(texture, [y, u, v])
    agree = similarity(u, v)
    close = np.minimum(similarity(y, u), similarity(y, v))
    confidence = blur(np.exp(-abs(blur(u - v, 2.4)) / 42) * agree * np.sqrt(close), 1.4)
    motion = 1 / np.sqrt(1 + (np.linalg.norm(shift) / 0.35) ** 2)
    reliable = 1 / (1 + last * last)
    signal = blur(confidence * (0.4 + 0.6 * reliable), 1.5)
    # Detail in both neighbours must be aligned locally, even after normalization.
    consistent = blur(
        np.exp(-0.7 * (l - r) ** 2 - 0.25 * ((l - n) ** 2 + (r - n) ** 2)), 1.5
    )
    return motion * signal * consistent


def contrast_only(patch, delta):
    """Keep only the local component parallel to the existing texture."""
    y = patch.mean(2, dtype="f") - 128
    detail = y - blur(y, 1.5)
    change = delta - blur(delta, 1.5)
    gain = blur(detail * change, 1.5) / (blur(detail * detail, 1.5) + 9)
    return (detail * gain).clip(-9, 9)


def fit_modes(cache, x, mesh, photos, modes, *, depths=None):
    """Fit on training centres only. Modes may share one expensive projection pass."""
    import sided_detail
    from adaptive_detail import fit, stats
    from audit_pairs import mixed_patch, training_data
    from cpu_capture import jpeg_profile

    if (
        not modes
        or not set(modes) <= set(MODES + texture_motion.MODES + registration.MODES)
        or set(photos) != set(TRAIN)
    ):
        raise ValueError("Unexpected trial modes or sources")
    if set(modes) == {registration.WARP}:
        return {registration.WARP: np.empty(0, "f")}
    align_modes = set(modes).intersection(registration.MODES) - {registration.WARP}
    # Visibility guards only affect inference. Use exactly the same 3D fit.
    if align_modes.intersection(registration.GUARDED):
        align_modes = align_modes.difference(registration.GUARDED) | {"align-3d"}
    if align_modes and depths is None:
        depths = registration.buffers(x, mesh)
    profile = jpeg_profile(
        {i: cache / "references" / f"spin-{i:02}.jpg" for i in TRAIN}
    )
    _, sided, saved = training_data(cache, x, *mesh)
    rows = {mode: {} for mode in set(modes) | align_modes}
    motion_modes = set(modes).intersection(texture_motion.MODES)
    ray_modes = set(modes).intersection(MODES)
    for f in CENTRES:
        prior, views, ref, side, _ = saved[f]
        shift = views.shifts_px[0]
        weights = fit(sided, exclude=f, size=sided_detail.FEATURES)
        change = sided_detail.estimate(
            prior, views.pairs, views.shifts_px, views.height_m, side, weights
        )
        patch = (prior + change[..., None]).round().clip(0, 255).astype("f")
        target = ref[REGION].astype("f")
        mixed = mixed_patch(f, patch, target)
        if align_modes:
            images, mask = registration.observations(
                f, x, mesh, depths, photos, views.offsets_mm[0], shift
            )
            args = images, mask, views.height_m, shift
            simulated = (
                simulate(f, patch, photos[f], profile)
                if align_modes - {"align-native"}
                else None
            )
            for mode in align_modes:
                rows[mode][f] = registration.calibration(
                    mode,
                    args,
                    mixed,
                    patch if mode == "align-native" else simulated,
                    target,
                )
            print("Registration fit", f, flush=True)
        if motion_modes:
            data = texture_motion.observe(
                f, x, mesh, photos, views.offsets_mm[0], shift
            )
            simulated = (
                simulate(f, patch, photos[f], profile)
                if motion_modes - {"layers-native"}
                else None
            )
            for mode in motion_modes:
                rows[mode][f] = texture_motion.calibration(
                    mode,
                    data,
                    views.height_m,
                    shift,
                    mixed,
                    patch if mode == "layers-native" else simulated,
                    target,
                )
            print("Motion fit", f, flush=True)
        if not ray_modes:
            continue
        values = observations(
            f,
            x,
            mesh,
            photos,
            views.offsets_mm[0],
            shift,
            fixed=ray_modes == {"fixed"},
        )

        def measure(image, samples, views=views, shift=shift, target=target):
            signals = features(image, samples, views.height_m, shift)
            return stats(signals, target, image)

        if "fixed" in rows:
            raw = values.copy()
            raw[1] = raw[0]
            raw[3] = raw[2]
            raw[4:] = 0
            rows["fixed"][f] = measure(mixed, raw)
        if ray_modes - {"fixed"}:
            conventional = measure(mixed, values)
            if "depth" in rows:
                rows["depth"][f] = conventional
            if ray_modes & {"warp", *BLENDED}:
                augmented = measure(simulate(f, patch, photos[f], profile), values)
                if "warp" in rows:
                    rows["warp"][f] = augmented
                for mode in BLENDED:
                    if mode in rows:
                        rows[mode][f] = augmented + conventional
        print("Ray fit", f, flush=True)
    weights = {}
    for mode, data in rows.items():
        if mode == registration.WARP:
            weights[mode] = np.empty(0, "f")
        elif mode in registration.GUARDED:
            continue
        elif mode in align_modes:
            weights[mode] = fit(data, size=registration.FEATURES, ridge=0.002)
        elif mode in motion_modes:
            weights[mode] = fit(data, size=texture_motion.FEATURES, ridge=0.002)
        else:
            weights[mode] = fit(data, size=FEATURES)
    return {m: weights["align-3d" if m in registration.GUARDED else m] for m in modes}


def replay(
    rgb, layers, f, x, mesh, photos, projector, expected, mode, coef, *, depths=None
):
    from adaptive_detail import validate_weights
    from framing import texture_mask
    from part_geometry import rays
    from part_study import checked
    from PIL import Image
    from publish_refinement import check_details

    if (
        mode not in MODES + texture_motion.MODES + registration.MODES
        or f not in TEST
        or set(photos) != set(TRAIN)
        or "sided_weights" not in layers
        or any(
            k.startswith(("depthstep_", "velocity_", "registration_")) for k in layers
        )
    ):
        raise ValueError("Expected an unmodified sided projection")
    if not np.array_equal(layers["pair_sources"], sources(f)):
        raise ValueError("Mismatched bracketing sources")
    check_details(layers, f, TRAIN)
    moving = mode in texture_motion.MODES
    if mode not in registration.MODES:
        validate_weights(coef, size=texture_motion.FEATURES if moving else FEATURES)
    with Image.open(checked(projector, expected)) as img:
        if img.mode != "RGBA" or not np.array_equal(np.asarray(img)[:, :, :3], rgb):
            raise ValueError("Unexpected projector")
        old = np.asarray(img)[:, :, 3] > 0
    shift = layers["pair_shift_px"][0]
    camera = turning_pose(f, x)
    depth, mask = surface(camera, *mesh)
    eye, ray = rays(camera, grid(140, 70, *depth.shape[1::-1]))
    height = eye[2] + ray[..., 2] * depth
    p = rgb[REGION].astype("f")
    offsets = layers["pair_offset_mm"][0]
    if mode in registration.MODES:
        if depths is None:
            depths = registration.buffers(x, mesh)
        z = blur(depth, 3) + offsets.astype("f") * 0.001
        images = np.stack(list(registration.project(f, x, depths, photos, z, shift)))
        delta, evidence = registration.correction(
            f, p, (images, mask, height, shift), mode, coef
        )
    elif moving:
        data = texture_motion.tracks(
            f, x, photos, blur(depth, 3) + offsets.astype("f") * 0.001, shift
        )
        delta, evidence = texture_motion.correction(
            p, data, height, shift, mode, coef, f
        )
    else:
        values = observations(f, x, mesh, photos, offsets, shift, fixed=mode == "fixed")
        delta = (features(p, values, height, shift) @ coef).clip(-9, 9)
        if mode == "guarded":
            delta = delta * confidence(p, values, shift)
        elif mode == "contrast":
            delta = contrast_only(p, delta)
        elif mode == "smooth":
            delta = blur(delta, 1.1)
        evidence = {
            "depthstep_delta": delta.round().astype("int8"),
            "depthstep_weights": coef,
            "depthstep_mm": values[4].round().astype("int16"),
            "depthstep_mode": np.array(mode),
        }
    if not np.isfinite(delta).all():
        raise ValueError("Invalid correction")
    pred = rgb.astype("f")
    pred[REGION] += delta[..., None] if delta.ndim == 2 else delta
    result = Image.fromarray(pred.round().clip(0, 255).astype("uint8"))
    return evidence, result, old | texture_mask(result)
