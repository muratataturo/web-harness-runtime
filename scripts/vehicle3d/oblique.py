"""Recover the receding side and foreshortened wheels at 10–20 degrees."""

import cv2
import numpy as np
from cpu_bake import raster
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from feature_tracks import frames
from novel_view import axis_distance
from orbit_refinement import avg, cost1, rays_to, samples
from panel_optics import sample
from part_geometry import blur, grid, project, rays, side, wrap


def side_sweep(f, x, m, body, faces, photos, a):
    """Use the next two cameras towards broadside, where the doors are visible."""
    ids = [wrap(f + np.sign(axis_distance(f)) * g) for g in (1, 2)]
    images = [photos[i] for i in ids]
    p, tri, w = raster(body, faces, m)
    xyz = (body[tri] * w[:, :, None]).sum(1)
    depth = np.zeros((652, 1160), "f")
    depth.ravel()[p] = xyz @ m[2, :3] + m[2, 3]
    mask = np.zeros_like(depth)
    mask.ravel()[p] = np.clip((xyz[:, 1] * side(f) - 0.67) * 10, 0, 1) * np.clip(
        (1.87 - abs(xyz[:, 0])) * 4, 0, 1
    )
    x0, y0, width, h = cv2.boundingRect((mask > 0).astype("uint8"))
    sl = np.s_[y0 : y0 + h, x0 : x0 + width]
    uv = grid(x0, y0, width, h)
    ray = [rays_to(m, projection(i, x), uv) for i in ids]
    base = a[sl]
    z = depth[sl]
    z[z < 1] = 12
    losses = []
    for step in range(-36, 37):
        c, d = samples(ray, z + step * 0.007, images)
        cost = np.minimum(cost1(c - d), 45) + 0.32 * np.minimum(cost1(c - base), 65)
        losses.append(0.7 * avg(cost, 5) + 0.3 * avg(cost, 11) + abs(step) * 0.24)
    best = np.min(losses, 0)
    dz = cv2.bilateralFilter(np.argmin(losses, 0).astype("f") - 36, 5, 2, 2)
    c, d = samples(ray, z + 0.007 * dz, images)

    weight = mask[sl] * np.exp(-best / 20)
    a[sl] += weight[:, :, None] * (c - base)
    return {
        "side_origin": [x0, y0],
        "side_depth": z + 0.007 * dz,
        "side_weight": weight,
        "side_sources": ids,
    }


def wheel_faces(f, x, m, profiles, photos, result):
    """Trace the two near-side rim faces using the radial training fit."""
    sign = side(f)
    source = wrap(f + np.sign(axis_distance(f)))
    for axle in (-1, 1):
        center = [axle * x[4], sign * (x[5] + x[6] * axle), 0]
        u, v = project(m, center).round().astype("i")
        if not (94 <= u < result.shape[1] - 94 and 94 <= v < result.shape[0] - 94):
            raise ValueError("Wheel outside calibrated camera")
        uv = grid(u - 94, v - 94, 189, 189)
        eye, ray = rays(m, uv)
        z = (center[1] - eye[1]) / ray[:, :, 1]
        if not np.isfinite(z).all() or z.min() <= 0:
            raise ValueError("Wheel surface behind camera")
        xyz = eye + ray * z[:, :, None]
        r = np.hypot(xyz[:, :, 0] - center[0], xyz[:, :, 2])
        name = ("Front" if axle == 1 else "Rear") + (" L" if sign > 0 else " R")
        profile = profiles[name]["offset_m"]
        dz = np.interp(r, np.arange(26) * 0.01 + 0.005, profile)
        mask = blur(np.clip((0.323 - r) * 36, 0, 1).astype("f"), 0.65)
        patch = result[v - 94 : v + 95, u - 94 : u + 95]
        depth = z + dz * sign / ray[:, :, 1]
        points = eye + ray * depth[:, :, None]
        target = sample(photos[source], project(projection(source, x), points))
        patch += 0.76 * mask[:, :, None] * (target - patch)
    return {"wheel_source": source}


def apply(f, x, body, faces, profiles, photos, rgb):
    if set(photos) != set(frames(f)[:4]) or not set(photos).issubset(TRAIN):
        raise ValueError("Expected adjacent training cameras")
    distance = abs(axis_distance(f))
    if distance > 2:
        return rgb, {}
    m = turning_pose(f, x)
    result = rgb.astype("f")
    layers = {}
    # At 10 degrees the near-side doors are too edge-on for a reliable
    # same-side sweep. Keep the earlier symmetric transfer there.
    if distance == 2:
        layers = side_sweep(f, x, m, body, faces, photos, result)
    layers.update(wheel_faces(f, x, m, profiles, photos, result))
    return result.round().clip(0, 255).astype("uint8"), layers


def rim_patch(m, x, sign, axle, profile, sources, *, relief=None, blend=None):
    """Integrate the projected rim over a 3 x 3 grid inside each pixel."""
    from cpu_body import RADIUS, SIZE, wheel_xyz

    center = [axle * x[4], sign * (x[5] + axle * x[6]), 0]
    u, v = project(m, center).round().astype(int)
    half = 64
    n = 2 * half + 1
    uv = (grid(0, 0, SIZE, SIZE) * 2 / (SIZE - 1) - 1) * [RADIUS, -RADIUS]
    radius = np.linalg.norm(uv, axis=2)
    depth = np.interp(radius, np.arange(26) * 0.01 + 0.005, profile)
    if relief is not None:
        depth += relief
    vertices = wheel_xyz(sign, axle, x, uv, depth).reshape(-1, 3)
    a = np.arange(SIZE * SIZE).reshape(SIZE, SIZE)[:-1, :-1][radius[:-1, :-1] < 0.248]
    faces = np.vstack(
        [
            np.stack([a, a + SIZE, a + 1], 1),
            np.stack([a + SIZE, a + SIZE + 1, a + 1], 1),
        ]
    )
    scale = 3
    mat = m.copy()
    # Map the patch's upper left pixel edge to -0.5 on the finer grid.
    offset = (half + 0.5 - np.array([u, v])) * scale - 0.5
    mat[:2] = m[:2] * scale + offset[:, None] * m[2]
    p, tri, w = raster(vertices, faces, mat)
    xyz = (vertices[tri] * w[:, :, None]).sum(1)
    if not len(p) or max((p // 1160).max(), (p % 1160).max()) >= n * scale:
        raise ValueError("Rim outside integration patch")
    rgb = np.zeros((len(p), 3), "f")
    if blend is None:
        blend = [1 / len(sources)] * len(sources)
    for (camera, photo), factor in zip(sources, blend, strict=True):
        # remap limits both axes to < 32767.
        for start in range(0, len(p), 32000):
            sl = slice(start, start + 32000)
            rgb[sl] += sample(photo, project(camera, xyz[sl, None]))[:, 0] * factor
    rgba = np.zeros((n * scale, n * scale, 4), "f")
    rgba[p // 1160, p % 1160, :3] = rgb
    rgba[p // 1160, p % 1160, 3] = 1
    return (u - half, v - half), cv2.resize(rgba, (n, n), interpolation=cv2.INTER_AREA)


def detail_gain(patch, target):
    """Only add detail missing from the near-broadside prediction."""

    def strength(a):
        return blur(abs(a - blur(a, 1.05)).mean(2), 2)

    current = strength(patch)
    return np.clip(3 * (strength(target) - current) / (current + 1), 0, 1)


def rim_detail(result, f, x, profiles, photos):
    """Integrate foreshortened rims and recover missing side-view detail."""
    if f in TRAIN or set(photos) != set(TRAIN):
        raise ValueError("Expected training photos and an unseen camera")
    m = turning_pose(f, x)
    oblique = abs(axis_distance(f)) <= 2
    if not oblique and abs(m[2, 1]) < 0.75:
        return {}
    sign = side(f)
    ids = sorted(
        (i for i in TRAIN if side(i) == sign),
        key=lambda i: min((i - f) % 36, (f - i) % 36),
    )[:2]
    sources = [(projection(i, x), photos[i]) for i in ids]
    origins, weights = [], []
    for axle in (-1, 1):
        name = ("Front" if axle == 1 else "Rear") + (" L" if sign > 0 else " R")
        (u, v), rgba = rim_patch(m, x, sign, axle, profiles[name]["offset_m"], sources)
        h, w = rgba.shape[:2]
        patch = result[v : v + h, u : u + w]
        if min(u, v) < 0 or patch.shape[:2] != (h, w):
            raise ValueError("Rim outside calibrated image")
        delta = rgba[:, :, :3] - rgba[:, :, 3:] * patch
        # Retain low-frequency illumination and suppress conflicting projections.
        weight = 0.68 * np.exp(-blur(abs(delta).mean(2), 1.7) / 45)
        if not oblique:
            weight *= detail_gain(patch, patch + delta)
        patch += weight[:, :, None] * (delta - blur(delta, 1.05))
        origins.append((u, v))
        weights.append(weight)
    return {"rim_sources": ids, "rim_origins": origins, "rim_weights": weights}
