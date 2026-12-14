"""Reproject both neighbours patch by patch, comparing surfaces before compositing."""

import cv2
import numpy as np
from angular_vote import floor_guard
from depth_agreement import weights
from orbit_refinement import project_ray
from pair_confidence import coherence
from panel_optics import sample
from part_geometry import blur, centers, grid, project, side
from perimeter import REGION

PATCH = 9
STRIDE = 3


def neighbourhoods(p, imgs, maps, base, views, *, batch=16):
    """Pack overlapping planes in strips to bound the working set."""
    if (
        len(imgs) != 2
        or len(maps) != 2
        or batch < 1
        or base.shape != p.shape[:2]
        or not np.isfinite(base).all()
        or base.min() <= 0
    ):
        raise ValueError("Invalid bracketing inputs")
    z = base + views.offsets_mm[0].astype("f") * 0.001
    if z.min() <= 0.06:
        raise ValueError("Plane crosses camera")
    depth_maps = [z, blur(z, 2), blur(z, 5)]
    photos = [a.mean(2, dtype="f") - 128 for a in imgs]
    luminance = p.mean(2) - 128
    locations = grid(0, 0, *z.shape[::-1])[::STRIDE, ::STRIDE]
    totals = np.zeros((4, *z.shape), float)
    distances = []
    for start in range(0, len(locations), batch):
        fields, depth = strip(
            locations[start : start + batch],
            luminance,
            photos,
            maps,
            depth_maps,
            views.shifts_px[0],
        )
        totals += fields
        distances.append(depth)
    support, *signals = totals.astype("f")
    if support.min() <= 0:
        raise ValueError("Uncovered projection")
    return tuple(v / support for v in signals) + (np.concatenate(distances),)


def strip(centres, luminance, photos, maps, depth_maps, sh):
    """Estimate one depth per 9x9 patch before accumulating its weighted contribution."""
    h, w = luminance.shape
    n = PATCH
    z = depth_maps[0]
    y, x = centres.shape[:2]
    rel = grid(-4, -4, n, n)
    spatial = np.exp(-(rel**2).sum(2) / (2 * 1.6**2))
    spatial /= spatial.sum()
    weight = spatial[None, :, None, :]
    coords = (centres[:, None, :, None] + rel[None, :, None]).reshape(y * n, x * n, 2)
    idx = coords.astype(int)
    rx = idx[:, :, 0].clip(0, w - 1)
    ry = idx[:, :, 1].clip(0, h - 1)
    sc = coords + sh

    def remap(a, t):
        return cv2.remap(a, t, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)

    shifted = [(remap(a, sc), b) for a, b in maps]

    def avg(v):
        return np.sum(weight * v, axis=(1, 3), keepdims=True)

    def stats(v):
        u = avg(v)
        g = v - u
        e = avg(g * g)
        return u, g, e

    def compare(a, b):
        return (2 * avg(a[1] * b[1]) + 58.52) / (a[2] + b[2] + 58.52)

    patch = luminance[ry, rx].reshape(y, n, x, n)
    prior = stats(patch)

    def project(z):
        d = np.broadcast_to(z[:, None, :, None], (y, n, x, n)).reshape(y * n, x * n)
        return [
            stats(sample(im, project_ray(ray, d)).reshape(y, n, x, n))
            for im, ray in zip(photos, shifted, strict=True)
        ]

    cs = centres + sh
    rough = remap(z, cs)
    costs = []
    directions = []
    colors = []
    zlist = []

    # Compare axial changes, adjacent surfaces and two smoothed estimates.
    def proposals():
        for step in (0.0, -0.012, 0.012, -0.028, 0.028, -0.06, 0.06):
            yield rough + np.float32(step)
        for dx, dy in [(3, 0), (-3, 0), (0, 3), (0, -3)]:
            yield remap(z, cs + np.array([dx, dy], "f"))
        for depth in depth_maps[1:]:
            yield remap(depth, cs)

    for d in proposals():
        a, b = project(d)
        left, right = compare(prior, a), compare(prior, b)
        both = compare(a, b)
        change = abs(a[0] - b[0])
        penalty = np.minimum(abs(d - rough), 0.13)[:, None, :, None]
        err = (
            (1 - both)
            + 0.68 * (2 - left - right)
            + 0.15 * np.minimum(change / 20, 2)
            + 0.85 * penalty
        )
        costs.append(err)
        zlist.append(d)

        def grad(src, sim):
            return (
                (src[1] - sim * prior[1])
                * (2 * prior[2] + 58.52)
                / (src[2] + prior[2] + 58.52)
            )

        qa = np.exp(-2.3 * (1 - left) - np.minimum(abs(a[0] - prior[0]) / 26, 2))
        qb = np.exp(-2.3 * (1 - right) - np.minimum(abs(b[0] - prior[0]) / 26, 2))
        trust = np.exp(-2.5 * (1 - both))
        delta = trust * (qa * grad(a, left) + qb * grad(b, right)) / (0.4 + qa + qb)
        directions.append(delta)
        colors.append(
            trust * (qa * (a[0] - prior[0]) + qb * (b[0] - prior[0])) / (0.4 + qa + qb)
        )
    errors = np.stack(costs)
    q = np.exp(-(errors - errors.min(0)) / 0.060)
    q /= q.sum(0)

    def combine(v):
        return sum(a * b for a, b in zip(v, q, strict=True))

    def scatter(d):
        flat = np.broadcast_to(weight * d, patch.shape).reshape(y * n, x * n)
        return np.bincount(
            (ry * w + rx).ravel(), weights=flat.ravel(), minlength=h * w
        ).reshape(h, w)

    detail = combine(directions)
    fields = np.stack(
        [
            scatter(1),
            scatter(detail),
            scatter(combine(colors)),
            scatter(detail - directions[0]),
        ]
    )
    distance = combine([t[:, None, :, None] for t in zlist])[:, 0, :, 0]
    return fields, distance


def protect(m, x, f):
    # Project the near-side tyres as cylinders. Preserve their separate rim fits.
    mask = np.zeros((652, 1160), "uint8")
    t = np.linspace(0, 2 * np.pi, 96)
    for c in centers(x, f):
        circles = [
            c
            + np.column_stack(
                [0.35 * np.cos(t), np.full_like(t, -side(f) * depth), 0.35 * np.sin(t)]
            )
            for depth in [-0.035, 0.21]
        ]
        poly = cv2.convexHull(project(m, np.vstack(circles)).round().astype("int32"))
        cv2.fillConvexPoly(mask, poly, 1)
    return 1 - blur(mask[REGION].astype("f"), 2.25)


def confidence(p, views):
    a, b = views.pairs[0]
    shift = views.shifts_px[0]
    u, v, y = [i.mean(2) - 128 for i in [a, b, p]]
    l, r = coherence(y, u)[0], coherence(y, v)[0]
    match = coherence(u, v)[0]
    # Suppress corrections to detail already explained by either real photo.
    risk = (1 - np.maximum(l, r)).clip(0, 1)
    valid = np.exp(-((np.linalg.norm(shift) / 0.48) ** 2))
    supported = blur(np.clip((match + 0.15) / 0.9, 0.0, 1) * risk, 1.5)

    return valid * blur((0.8 * risk + 0.2 * supported).clip(0, 1), 1.5)


def estimate(p, views, mm, stereo, m, x, f, gap=None):
    """Reduce changes on well-supported detail and preserve the separate tyre and sill fits."""
    imgs, maps, base = stereo
    detail, low, diff, depth = neighbourhoods(p, imgs, maps, base, views)
    keep = weights(views, mm)[2]
    # Retain the change relative to the nominal surface to avoid double sharpening.
    update = (
        confidence(p, views) * keep * (1.45 * diff + 0.32 * detail + 0.16 * low)
    ).clip(-6, 6)
    delta = update * protect(m, x, f) * (1 - floor_guard((652, 1160), gap))
    if not np.isfinite(delta).all() or not np.isfinite(depth).all():
        raise ValueError("Invalid local plane update")
    return delta, depth
