"""Learn a small luminance correction from noisy training patches, on CPU."""

from copy import deepcopy

import cv2
import numpy as np
import torch
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from cpu_surface import motion
from orbit_refinement import SCALE, avg, project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid, project, rays, wrap
from perimeter import REGION, opposite_view, surface
from refine_photometric import TEST
from torch import nn
from torch.nn.functional import conv2d


def pair(f):
    """Exclude the centre even when making an example from a training photo."""
    return [
        next(wrap(f + d * k) for k in (1, 2) if wrap(f + d * k) in TRAIN)
        for d in (-1, 1)
    ]


def stereo(f, x, body, faces, photos):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected only training photos")
    m = projection(f, x) if f in TRAIN else turning_pose(f, x)
    z, support = surface(m, body, faces)
    eye, ray = rays(m, grid(140, 70, 880, 370))
    # Close the open arches in the depth prior with the four rim planes.
    for sign in [-1, 1]:
        for axle in [-1, 1]:
            radius = sign * (x[5] + x[6] * axle)
            wheel = np.divide(
                radius - eye[1],
                ray[:, :, 1],
                out=np.zeros_like(z, dtype=float),
                where=abs(ray[:, :, 1]) > 1e-8,
            )
            pt = eye + ray * wheel[:, :, None]
            sel = (
                (np.hypot(pt[:, :, 0] - x[4] * axle, pt[:, :, 2]) < 0.34)
                & (wheel > 9)
                & (wheel < 15)
                & ((wheel < z + 0.1) | (support == 0))
            )
            z[sel] = wheel[sel]
            support[sel] = 1.0
    u, v, width, height = cv2.boundingRect((support > 0).astype("uint8"))
    crop = np.s_[v : v + height, u : u + width]
    uv = grid(u + 140, v + 70, width, height)
    depth = z[crop]
    ids = pair(f)
    images = [blur(photos[i], 0.77) for i in ids]
    maps = [rays_to(m, projection(i, x), uv) for i in ids]

    def colors(d):
        return [
            cv2.remap(
                im, (project_ray(a, d) + 0.5) * SCALE - 0.5, None, cv2.INTER_LINEAR
            ).astype("f")
            for im, a in zip(images, maps, strict=True)
        ]

    def error(a, b):
        cost = 7 * np.log1p(abs(a - b).mean(2) / 7)
        return 0.55 * avg(cost, 5) + 0.3 * avg(cost, 11) + 0.15 * avg(cost, 19)

    # Accumulate the two RGB views and first two moments of the depth offset.
    total = np.zeros((height, width, 9), "f")
    best = np.full((height, width), np.inf, "f")
    for step in np.arange(-0.30, 0.46, 0.012, dtype="f"):
        a, b = colors(depth + step)
        cost = error(a, b) + abs(step) * 8
        weight = np.exp(-cost / 1.18)
        best = np.minimum(best, cost)
        total[:, :, :3] += a * weight[:, :, None]
        total[:, :, 3:6] += b * weight[:, :, None]
        total[:, :, 6] += weight * step
        total[:, :, 7] += weight * step**2
        total[:, :, 8] += weight
    total[:, :, :8] /= np.maximum(total[:, :, 8:], 1e-25)
    left, right = total[:, :, :3], total[:, :, 3:6]
    std = np.sqrt(np.maximum(total[:, :, 7] - total[:, :, 6] ** 2, 0))
    stats = np.stack(
        [
            abs(left.mean(2) - right.mean(2)) / 50,
            best / 15,
            std * 10,
            np.minimum(1, abs(total[:, :, 6]) * 8),
            support[crop],
        ],
        0,
    ).astype("f")
    return (
        np.s_[v + 70 : v + 70 + height, u + 140 : u + 140 + width],
        stats,
        0.5 * (left + right),
    )


def features(stats, color, prior):
    y = prior.mean(2)
    diff = color.mean(2) - y

    def squash(q):
        return np.arcsinh(q / 8)

    def details(q):
        return [squash(q - blur(q, v)) for v in (0.76, 1.5, 3)]

    return np.stack(
        [
            (y - 115) / 90,
            squash(diff),
            *details(y),
            *details(color.mean(2)),
            *details(diff),
            *stats,
        ],
        0,
    )


def examples(f, triplet, photo, label, rng):
    """Simulate subpixel drift, defocus, ghosting and illumination error."""
    if f not in TRAIN:
        raise ValueError("Only training targets are allowed")
    crop, stats, color = triplet
    native = cv2.resize(photo, (1160, 652), interpolation=cv2.INTER_AREA)[crop].astype(
        "f"
    )
    target = np.asarray(label)[crop].mean(2)
    h, w = target.shape

    def field(n, channels=1):
        q = rng.normal(size=(h // n, w // n, channels)).astype("f")
        return cv2.resize(q, (w, h), interpolation=cv2.INTER_CUBIC)

    for _ in range(3):
        flow = field(32, 2) * rng.uniform(0.04, 0.38) + field(6, 2) * rng.uniform(
            0, 0.21
        )
        alpha = np.clip(field(19) * 0.12 + 0.045, 0.0, 0.7)
        prior = cv2.remap(
            native,
            grid(0, 0, w, h) + flow,
            None,
            cv2.INTER_CUBIC,
            borderMode=cv2.BORDER_REPLICATE,
        )
        mixed = blur(prior, max(0.15, rng.uniform(0.08, 0.7)))
        mixed += alpha[:, :, None] * np.clip(color - mixed, -40, 40)
        mixed += field(27)[:, :, None] * rng.uniform(0.4, 2.5)
        mixed = np.clip(mixed, 0, 255)
        q = features(stats, color, mixed)
        yield torch.tensor(
            np.concatenate((q, mixed.mean(2)[None], target[None]), 0),
            dtype=torch.float32,
        )


def batch(data, rng, size=10, n=48):
    out = []
    for _ in range(40 * size):
        a = data[rng.integers(len(data))]
        _, h, w = a.shape
        u, v = rng.integers(0, w - n), rng.integers(0, h - n)
        sample = a[:, v : v + n, u : u + n]
        if sample[15].mean() < 0.82:
            continue
        if rng.random() < 0.5:
            sample = sample.flip(2)
        out.append(sample)
        if len(out) == size:
            return torch.stack(out)
    raise ValueError("Insufficient car coverage for training patches")


def model():
    layers = []
    for _ in range(4):
        layers.extend([nn.Conv2d(16, 16, 3, padding=1), nn.SiLU()])
    return nn.Sequential(*layers, nn.Conv2d(16, 1, 3, padding=1))


def loss(y, target):
    # Contrast and structure of grey patches plus absolute error. This is
    # an internal training objective, separate from the RGB Blender audit.
    q = torch.arange(-5, 6)
    k = torch.softmax(-0.5 * (q / 1.5) ** 2, 0)
    kernel = (k[None, :] * k[:, None])[None, None]
    a = (y - 128) / 128
    b = (target - 128) / 128

    def smooth(x):
        return conv2d(x, kernel)

    m, n = smooth(a), smooth(b)
    c = 0.0009 * 255**2 / 128**2
    cost = 1 - (2 * (smooth(a * b) - m * n) + c) / (
        smooth(a * a + b * b) - m * m - n * n + c
    )
    return cost.mean() + 0.42 * abs(a - b).mean()


def calibrate(x, body, faces, photos, labels):
    if set(photos) != set(TRAIN) or set(labels) != set(TRAIN):
        raise ValueError("Unexpected detail training set")
    torch.set_num_threads(5)
    torch.manual_seed(31)
    torch.use_deterministic_algorithms(True)
    rng = np.random.default_rng(11)
    train, check = [], []
    for idx, f in enumerate(TRAIN):
        print("Preparing detail patches", f, flush=True)
        group = train if idx % 4 else check
        group.extend(
            examples(f, stereo(f, x, body, faces, photos), photos[f], labels[f], rng)
        )
    validation = batch(check, rng, 64)
    net = model().cpu()
    opt = torch.optim.AdamW(net.parameters(), lr=0.002)

    def objective(b):
        delta = net(b[:, :16]) * 10
        return loss(b[:, 16:17] + delta, b[:, 17:18])

    best = loss(validation[:, 16:17], validation[:, 17:18]).item()
    report = {
        "validation_targets": TRAIN[::4],
        "baseline": best,
        "losses": [],
        "device": "cpu",
        "best_step": None,
    }
    state = None
    for step in range(1, 1602):
        opt.zero_grad()
        error = objective(batch(train, rng))
        error.backward()
        opt.step()
        if (step - 1) % 100 == 0:
            with torch.no_grad():
                score = objective(validation).item()
            report["losses"].append(score)
            if score < best:
                state = deepcopy(net.state_dict())
                best = score
                report["best_step"] = step
    if state is None:
        return None, report
    net.load_state_dict(state)
    return net.eval(), report


def translation(prior, estimate):
    """Align the two predictions. Neither input is the evaluation photo."""
    a, b = [
        cv2.cvtColor(np.clip(i, 0, 255).astype("uint8"), cv2.COLOR_RGB2GRAY)
        for i in (prior, estimate)
    ]
    corners = cv2.goodFeaturesToTrack(a, 4000, 0.0003, 4, blockSize=4)
    if corners is None:
        return np.zeros(2, "f")
    pts = corners[:, 0]
    args = {"winSize": (15, 15), "maxLevel": 1}
    uv, s, e = cv2.calcOpticalFlowPyrLK(a, b, pts, None, **args)
    p, s1, _ = cv2.calcOpticalFlowPyrLK(b, a, uv, None, **args)
    good = (
        (s * s1)[:, 0].astype(bool)
        & (e[:, 0] < 14)
        & (np.linalg.norm(p - pts, axis=1) < 0.6)
        & (np.linalg.norm(uv - pts, axis=1) < 6)
    )
    return (
        np.median((uv - pts)[good], axis=0).round(2)
        if good.sum() >= 32
        else np.zeros(2, "f")
    )


def registration(prior, color, offset, m, crop, body, faces):
    """Allow the roof and glass to move separately from a dominant grille."""
    if abs(offset[1]) <= 0.5 or -m[2, 0] <= 0.9:
        return offset, {}
    depth, _ = surface(m, body, faces)
    v, u = crop[0].start, crop[1].start
    h, w = prior.shape[:2]
    z = depth[v - 70 : v + h - 70, u - 140 : u + w - 140]
    eye, ray = rays(m, grid(u, v, w, h))
    height = eye[2] + ray[:, :, 2] * z
    weight = np.clip((height - 0.60) / 0.20, 0, 1).astype("f")
    local = motion(prior, color)
    correction = (local - offset) * weight[:, :, None]
    return offset + correction, {"detail_local_px": correction}


def adaptive_weight(weight, strength, delta):
    """Raise gain where both the input and the predicted change have texture."""
    response = blur(abs(weight * delta), 2)
    energy = np.clip((response - 0.38) / 1.6, 0, 1)
    contrast = np.clip((strength - 1) / 4, 0, 1)
    return weight * (1 + 0.4 * contrast * (1 + energy))


def composite(image, f, x, body, faces, photos, net):
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected only an unseen view and training inputs")
    if net is None:
        return {}
    crop, stats, color = stereo(f, x, body, faces, photos)
    prior = image[crop]
    offset = translation(prior, color)
    h, w = color.shape[:2]
    field, diagnostics = registration(
        prior, color, offset, turning_pose(f, x), crop, body, faces
    )
    aligned = cv2.remap(
        color,
        grid(0, 0, w, h) + field,
        None,
        cv2.INTER_CUBIC,
        borderMode=cv2.BORDER_REPLICATE,
    )
    inp = torch.tensor(features(stats, aligned, prior))[None]
    with torch.no_grad():
        delta = (net(inp) + net(inp.flip(3)).flip(3))[0, 0].numpy() * 5
    diff = aligned - prior
    strength = blur(abs(prior - blur(prior, 1.5)).mean(2), 2)
    mismatch = blur(abs(diff - blur(diff, 1.5)).mean(2), 2)
    weight = (
        0.55
        * stats[4]
        * np.exp(-stats[1] * 0.55)
        * np.exp(-blur(abs(diff).mean(2), 2) / 40)
        * np.clip(1.5 - mismatch / (strength + 1), 0, 1)
    )
    weight = adaptive_weight(weight, strength, delta)
    prior += (weight * delta)[:, :, None]
    return {
        **diagnostics,
        "detail_sources": pair(f),
        "detail_origin": [crop[1].start, crop[0].start],
        "detail_offset": offset,
        "detail_weight": weight,
    }


def reflected_weight(prior, value, points, support, penalty):
    """Avoid reflected lettering, the floor and inconsistent high frequencies."""
    y, z = points[:, :, 1], points[:, :, 2]
    keep = np.clip((abs(y) - 0.26) / 0.09, 0, 1) * np.clip((z + 0.15) * 20, 0, 1)

    def contrast(rgb, radius):
        return blur(abs(rgb - blur(rgb, radius)).mean(2), 2)

    a, b = contrast(prior, 1.4), contrast(value, 1.4)
    delta = value - prior
    disagreement = blur(abs(delta).mean(2), 2)
    residual = contrast(delta, 2) / (a + b + 0.4)
    weight = support * keep * np.minimum(1, (b + 1) / (a + 1))
    return (
        0.70 * weight * np.exp(-disagreement / (24 + a) - penalty * residual**2)
    ).astype("f")


def reflection_angle(f, x):
    m = turning_pose(f, x)
    other = projection(opposite_view(f), x)
    return abs(np.degrees(np.arcsin(m[2, 2]) - np.arcsin(other[2, 2])))


def reflected(image, f, x, body, faces, photos):
    """Use a second angle of the opposite side only for similar elevations."""
    if f not in TEST or set(photos) != set(TRAIN):
        raise ValueError("Expected an unseen view and only training photos")
    i = opposite_view(f)
    m = turning_pose(f, x)
    other = projection(i, x) @ np.diag([1, -1, 1, 1])
    angle = reflection_angle(f, x)
    if angle > 4:
        return {}
    depth, support = surface(m, body, faces)
    eye, ray = rays(m, grid(140, 70, 880, 370))
    points = eye + ray * depth[:, :, None]
    tex = sample(blur(photos[i], 0.76), project(other, points))
    prior = image[REGION]
    uv = grid(0, 0, 880, 370)

    def warp(field):
        return cv2.remap(tex, uv + field, None, cv2.INTER_CUBIC)

    def gray(rgb):
        return rgb.mean(2).round().clip(0, 255).astype("uint8")

    # Stabilize sparse tracks, then register remaining displacement densely.
    # Resample from the original texture to avoid another interpolation blur.
    field = 0.22 * translation(prior, tex) + 0.78 * motion(prior, tex)
    dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    dis.setFinestScale(0)
    dis.setVariationalRefinementIterations(8)
    flow = dis.calc(gray(prior), gray(warp(field)), None)
    # More smoothing when the cameras see different amounts of the roof.
    uncertain = np.clip(angle - 2.5, 0, 1)
    field += (0.75 - 0.20 * uncertain) * blur(flow, 2 + uncertain)
    aligned = warp(field)
    weight = reflected_weight(prior, aligned, points, support, 0.85 + 0.75 * uncertain)
    prior += weight[:, :, None] * (aligned - prior)
    return {
        "reflected_source": i,
        "reflected_pitch_deg": angle,
        "reflected_weight": weight,
        "reflected_shift_px": field,
    }
