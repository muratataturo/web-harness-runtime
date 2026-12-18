"""Tighten the horizontal extent of the two bumpers using all training masks."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE
from part_geometry import blur, grid, rays
from refine_photometric import TEST
from scipy.ndimage import gaussian_filter1d


def distances(photos):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected training photos")
    result = {}
    for f in TRAIN:
        mask = np.uint8(photos[f].min(2) < 220)
        result[f] = (
            cv2.distanceTransform(mask, cv2.DIST_L2, 5)
            - cv2.distanceTransform(1 - mask, cv2.DIST_L2, 5)
        ) / np.float32(SCALE[0])
    return result


def coverage(m, x, maps, uv):
    if set(maps) != set(TRAIN):
        raise ValueError("Unexpected silhouette split")
    eye, ray = rays(m, uv)
    axis = np.arange(9.6, 14.89, 0.024, dtype="f")
    floor = np.full((len(uv), len(axis)), 1000, "f")
    for i in TRAIN:
        s = projection(i, x)
        p = s[:, :3] @ eye + s[:, 3]
        d = (ray @ s[:, :3].T).astype("f")
        z = 1.0 / (p[2].astype("f") + d[:, 2:] * axis)
        u, v = [
            (
                (p[j].astype("f") + d[:, j, None] * axis) * z * SCALE[j]
                + (SCALE[j] - 1) * 0.5
            ).astype("f")
            for j in range(2)
        ]
        a = cv2.remap(maps[i], u, v, cv2.INTER_LINEAR, borderValue=-100)
        np.minimum(floor, a, out=floor)
    return floor.max(1)


def envelope(val):
    # Last nonnegative sample followed by a subpixel distance zero.
    k = np.where(val >= 0, np.arange(21), 0).max(1).clip(0, 19)
    a = val[np.arange(len(val)), k]
    b = val[np.arange(len(val)), k + 1]
    delta = k - 10 + np.clip(a / np.maximum(a - b, 0.1), 0, 1)
    valid = (k > 0) & (k < 19) & (a >= 0) & (b <= 0)
    return gaussian_filter1d(np.where(valid, delta, 0).astype("f"), 1.25)


def apply(image, f, x, maps, *, front=False):
    if f not in TEST or set(maps) != set(TRAIN):
        raise ValueError("Unexpected inputs")
    m = turning_pose(f, x)
    if front:
        if m[2, 0] >= -0.70 or abs(m[2, 1]) >= 0.75:
            return {}
    elif abs(m[2, 1]) < 0.75:
        return {}
    start, stop = 124, 332
    vv = np.arange(start, stop)
    shade = image.min(2)
    shift = np.zeros((len(vv), 1160), "f")
    for sign in [-1, 1]:
        cols = 580 + sign * np.arange(469, -1, -1)
        inside = shade[vv[:, None], cols] < 212
        if not inside.any(1).all():
            raise ValueError("Missing bumper profile")
        u = cols[inside.argmax(1)]
        a, b = shade[vv, u], shade[vv, u + sign]
        border = u + sign * np.clip((212 - a) / np.maximum(b - a, 1), 0, 1)
        uv = np.stack(
            [border[:, None] + sign * np.arange(-10, 11), vv[:, None] + np.zeros(21)], 2
        )
        field = coverage(m, x, maps, uv.reshape(-1, 2)).reshape(len(vv), 21)
        delta = envelope(field)
        valid = np.clip(5 - abs(delta) / 2.1, 0, 1)
        flow = sign * np.clip(delta + 0.55, -7, 0) * valid
        distance = np.minimum(0, (np.arange(1160) - border[:, None]) * sign)
        fade = np.exp(-0.5 * (distance / (3 + abs(flow).mean())) ** 2)
        bound = np.clip(np.minimum((vv - start) / 12, (stop - 1 - vv) / 16), 0, 1)
        strength = 0.42 + 0.20 * np.clip((np.mean(abs(flow)) - 1.7) / 1.6, 0, 1)
        shift += strength * fade * (flow * bound)[:, None]
    uv = grid(0, 0, 1160, len(vv))
    uv[:, :, 0] -= shift
    image[start:stop] = cv2.remap(
        image[start:stop], uv, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
    )
    return {"nose_shift_px" if front else "cap_shift_px": shift}


def hatch(image, f, x, body, faces, photos):
    """At a high camera reversal the central tail is hidden on the lateral side."""
    from cpu_capture import peak_pitch
    from feature_tracks import frames
    from novel_view import axis_distance
    from orbit_refinement import avg, project_ray, rays_to
    from panel_optics import sample
    from part_geometry import wrap
    from perimeter import surface

    if set(photos) != set(TRAIN) or f not in TEST:
        raise ValueError("Expected training inputs")
    m = turning_pose(f, x)
    slopes = x[9:].reshape(4, -1)[0, [TRAIN.index(i) for i in frames(f)[:4]]]
    if m[2, 0] <= 0 or abs(m[2, 1]) < 0.75 or peak_pitch(slopes) <= 0:
        return {}
    z, s = surface(m, body, faces)
    eye, ray = rays(m, grid(140, 70, 880, 370))
    xyz = eye + ray * z[:, :, None]
    mask = np.clip((-xyz[:, :, 0] - 1.90) * 9, 0, 1) * s
    mask *= np.clip((xyz[:, :, 2] + 0.14) * 20, 0, 1) * np.clip(
        (1.10 - xyz[:, :, 2]) * 16, 0, 1
    )
    x0, y0, w, h = cv2.boundingRect(np.uint8(mask > 0.01))
    if not w or not h:
        raise ValueError("Missing hatch")
    sl = np.s_[y0 + 70 : y0 + 70 + h, x0 + 140 : x0 + 140 + w]
    box = np.s_[y0 : y0 + h, x0 : x0 + w]
    patch = image[sl]
    depth = z[box]
    uv = grid(x0 + 140, y0 + 70, w, h)
    ids = [wrap(f - int(np.sign(axis_distance(f))) * d) for d in [1, 2]]
    images = [blur(photos[i], 0.74) for i in ids]
    rays0 = [rays_to(m, projection(i, x), uv) for i in ids]

    def penalty(a):
        return avg(7 * np.log1p(abs(a).mean(2) / 7), 5)

    total = np.zeros_like(depth)
    best = np.full_like(depth, np.inf)
    color = np.zeros_like(patch)
    for d in np.arange(-0.22, 0.221, 0.009, dtype="f"):
        a, b = [
            sample(img, project_ray(r, depth + d))
            for img, r in zip(images, rays0, strict=True)
        ]
        p = penalty(a - b) + 0.25 * penalty(a - patch) + abs(d) * 14
        best = np.minimum(best, p)
        wt = np.exp(-p / 1.3)
        total += wt
        color += wt[:, :, None] * (a * 0.78 + b * 0.22)
    tex = color / np.maximum(total[:, :, None], 1e-27)
    weight = 0.74 * np.exp(-best / 40) * mask[box]
    patch += weight[:, :, None] * (tex - patch)
    return {
        "hatch_sources": ids,
        "hatch_weight": weight,
        "hatch_origin": [x0 + 140, y0 + 70],
    }


def composite(image, f, x, body, faces, photos, maps):
    evidence = hatch(image, f, x, body, faces, photos)
    evidence.update(apply(image, f, x, maps))
    return evidence
