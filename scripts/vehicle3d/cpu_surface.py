"""CPU-only subpixel depth search, reprojection and directional colour interpolation."""

import cv2
import numpy as np
from cpu_bundle import projection
from feature_tracks import frames
from novel_view import warp
from orbit_refinement import REGION, SCALE, avg, cost1, fascia, project_ray, rays_to
from part_geometry import blur, grid


def geometry(f, x, shift):
    m = projection(f, x)
    m[:2] -= shift[:, None] * m[2]
    return m


def sample(ray, z, im):
    return cv2.remap(
        im,
        (project_ray(ray, z) + 0.5) * SCALE - 0.5,
        None,
        cv2.INTER_LINEAR,
        borderMode=cv2.BORDER_REPLICATE,
    ).astype("f")


def stereo(f, x, photos, z, shift, patch):
    if set(photos) != set(frames(f)[:4]):
        raise ValueError("Invalid surface views")
    m = geometry(f, x, shift)
    grid0 = grid(128, 64, 896, 432)
    ids = frames(f)[:4]
    rays = [rays_to(m, projection(i, x), grid0) for i in ids]
    pair = [photos[i] for i in ids[1:3]]
    # Re-estimate focus by minimizing photometric disagreement on the rays.
    best = np.full_like(z, np.inf)
    depth = z.copy()
    for step in (0.023, 0.006):
        prior = depth.copy()
        for dz in np.arange(-4, 5, dtype="f") * step:
            d = prior + dz
            a, b = [sample(ray, d, im) for im, ray in zip(pair, rays[1:3])]
            cost = cost1(a - b) + 0.42 * cost1(0.5 * (a + b) - patch)
            loss = 0.7 * avg(cost, 5) + 0.3 * avg(cost, 11) + abs(d - z) * 17
            ok = loss < best
            depth[ok] = d[ok]
            best[ok] = loss[ok]
    depth = cv2.bilateralFilter(depth, 5, 0.013, 1.2)
    colors = np.stack([sample(ray, depth, photos[i]) for ray, i in zip(rays, ids)])
    return colors, best, depth


def motion(src, dst):
    a, b = [
        cv2.cvtColor(np.clip(im, 0, 255).astype("uint8"), cv2.COLOR_RGB2GRAY)
        for im in (src, dst)
    ]
    pts = cv2.goodFeaturesToTrack(a, 6500, 0.0001, 2, blockSize=4)
    if pts is None:
        return np.zeros((*a.shape, 2), dtype="f")
    pts = pts[:, 0]

    def lk(s, t, p):
        return cv2.calcOpticalFlowPyrLK(
            s, t, p, None, winSize=(13, 13), maxLevel=1, criteria=(3, 20, 0.005)
        )

    uv, ok, loss = lk(a, b, pts)
    back, ok2, _ = lk(b, a, uv)
    delta = uv - pts
    valid = (ok * ok2)[:, 0] > 0
    err = np.linalg.norm(back - pts, axis=1)
    w = valid * np.exp(
        -((np.where(valid, loss[:, 0], 100) / 24) ** 2)
        - (err / 0.6) ** 2
        - (np.linalg.norm(delta, axis=1) / 2.8) ** 2
    )
    q = np.zeros((*a.shape, 3), "f")
    xx, yy = pts.T.astype(int)
    q[yy, xx] = np.c_[delta * w[:, None], w]
    q = blur(q, 13)
    return q[:, :, :2] / (q[:, :, 2:] + 0.0006)


def harmonic(colors):
    # Fit the even term of the first angular harmonic. Odd terms cancel at center.
    a, b, c, d = colors
    inner = (b + c) * 0.5
    outer = (a + d) * 0.5
    t = np.deg2rad(10.0)
    scale = (1 - np.cos(t)) / (np.cos(t) - np.cos(2 * t))
    consistency = avg(cost1((a - d) - 2 * (b - c)), 7)
    return inner + np.float32(scale) * np.exp(-consistency[:, :, None] / 40) * (
        inner - outer
    )


def paint(f, x, patch, color, loss):
    contrast = avg(cost1(patch - blur(patch, 1.5)), 7)
    diff = color - patch
    mismatch = avg(cost1(diff), 5)
    roughness = avg(cost1(diff - blur(diff, 1.2)), 7)
    consistency = np.exp(-1.2 * (roughness / (1 + contrast)) ** 2)
    w = consistency * np.clip(contrast / 5, 0.05, 1) * np.exp(-(mismatch + loss) / 52)
    return (w * (1 - fascia(projection(f, x)))).astype("f")[:, :, None] * diff


def combine(f, x, p, flow, dis, c, loss):
    uv = grid(0, 0, 896, 432)
    contrast = avg(cost1(p - blur(p, 1.5)), 7)
    valid = (contrast > 2) & (np.linalg.norm(dis, axis=-1) < 1) & (loss < 35)
    median = (
        np.median(flow[valid], axis=0) if valid.sum() > 10 else np.zeros(2, dtype="f")
    )
    delta = flow - median
    weight = np.exp(-np.linalg.norm(dis, axis=-1, keepdims=True) / 1.4)
    m = warp(p, uv - 0.46 * delta * weight)
    shift = uv + median + 0.50 * delta
    tex = warp(harmonic(c), shift)
    a = paint(f, x, m, tex, loss)
    return m + 0.45 * a


def refine(f, x, image, photos, depth, shift):
    patch = image[REGION].astype("f")
    colors, loss, z = stereo(f, x, photos, depth, shift, patch)
    left, right = (motion(patch, rgb) for rgb in colors[1:3])
    pred = combine(f, x, patch, (left + right) * 0.5, left - right, colors, loss)
    out = image.copy()
    out[REGION] = np.rint(pred).clip(0, 255)
    return out, z
