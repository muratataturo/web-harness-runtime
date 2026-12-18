"""Experimental additive window model. Never used in the scored Blender file."""

import cv2
import numpy as np
from feature_tracks import frames
from orbit_refinement import SCALE, avg, cost1, pose, project_ray, rays_to, samples
from part_geometry import blur, project, rays, windows


# Intersect the visible window envelopes in vehicle coordinates.
def panes(M, uv):
    eye, ray = rays(M, uv)
    depth = np.full(uv.shape[:2], np.inf, "f")
    for face in windows():
        pts = np.array(face)
        mid = pts.mean(0)
        normal = np.linalg.svd(pts - mid)[2][-1]
        if ((eye - mid) @ normal) * ((mid - [0, 0, 0.7]) @ normal) <= 0:
            continue
        mask = np.zeros(depth.shape, "uint8")
        cv2.fillConvexPoly(mask, (project(M, pts) - uv[0, 0]).round().astype("i"), 1)
        t = ((mid - eye) @ normal) / (ray @ normal)
        ok = (mask > 0) & (t > 0)
        depth[ok] = np.minimum(depth[ok], t[ok])
    return depth


GLASS = np.s_[85:247, 260:900]


def layers(f, x, prior, photos, shift):
    M = pose(f, x)
    M[:2] -= shift[:, None] * M[2]
    y, u = np.mgrid[GLASS].astype("f")
    uv = np.stack([u, y], axis=2)
    glass = panes(M, uv)
    mask = np.isfinite(glass)
    glass[~mask] = x[1]
    support = blur(cv2.erode(mask.astype("f"), np.ones((5, 5), "uint8")), 1.25) * mask
    patch = prior[GLASS].astype("f")
    ids = frames(f)[1:3]
    maps = [rays_to(M, pose(i, x), uv) for i in ids]
    # A second, deeper surface can move relative to the outer pane.
    best = np.full_like(glass, np.inf)
    far = glass.copy()
    for offset in np.arange(0.06, 1.91, 0.035, dtype="f"):
        a, b = samples(maps, glass + offset, photos)
        loss = avg(cost1(a - b) + 0.62 * cost1(0.5 * (a + b) - patch), 7) + offset * 2
        far[loss < best] = glass[loss < best] + offset
        best = np.minimum(best, loss)
    far = np.maximum(glass + 0.01, cv2.bilateralFilter(far, 7, 0.1, 2))
    # Alternate a smooth brightness layer on the pane and RGB transmission behind it.
    # Use projected differences for the two layers, restricting updates to visible data.
    refl0 = np.minimum(blur(patch.min(2), 4) * 0.22, 28) * support
    refl = refl0.copy()
    interior = patch - refl[:, :, None]
    near_maps = [project_ray(m, glass) for m in maps]
    far_maps = [project_ray(m, far) for m in maps]
    view = [np.asarray(im, dtype="f") for im in photos]
    obs = samples(maps, far, view)

    def coords(uv):
        return (uv + 0.5) * SCALE - 0.5

    def splat(uv, value, conf):
        i, j = coords(uv).round().astype("i").transpose(2, 0, 1)
        if i.min() < 0 or j.min() < 0 or i.max() >= 1980 or j.max() >= 1114:
            raise ValueError("Glass projection outside training image")
        index = (j * 1980 + i).ravel()

        def scatter(v):
            return (
                np.bincount(index, weights=v.ravel(), minlength=1114 * 1980)
                .reshape(1114, 1980)
                .astype("f")
            )

        weight = blur(scatter(conf), 2)
        return blur(scatter(value * conf), 2) / (weight + 0.002), weight

    for _ in range(3):
        delta = np.zeros_like(interior)
        alpha = np.zeros_like(support)
        change = np.zeros_like(refl)
        beta = np.zeros_like(refl)
        for n, d, b in zip(near_maps, far_maps, obs):
            # Estimate the transmitted color using reflection projected onto that source.
            plane, mask_n = splat(n, refl, support)

            def get(img, z):
                return cv2.remap(img, coords(z), None, cv2.INTER_LINEAR)

            diff = b - get(plane, d)[:, :, None] - interior
            w = np.clip(get(mask_n, d) * 7, 0, 1) * np.exp(-avg(cost1(diff), 5) / 25)
            delta += w[:, :, None] * diff
            alpha += w
            # Transport the remaining luminance residual back onto the glass.
            residual, count = splat(d, diff.mean(2), w * support)
            rel = np.clip(get(count, n) * 8, 0, 1)
            change += get(residual, n) * rel
            beta += rel
        interior += 0.68 * delta / (alpha[:, :, None] + 0.45)
        refl = np.clip(
            0.86 * refl
            + 0.14 * refl0
            + 0.42 * blur(change / (beta + 0.35), 3) * support,
            0,
            52,
        )
    estimate = interior + refl[:, :, None]
    weight = (
        support
        * np.exp(-best / 34 - avg(cost1(estimate - patch), 5) / 23)
        * np.clip(alpha, 0, 1)
    )
    return (
        estimate,
        weight,
        dict(
            front=glass,
            back=far,
            reflection=refl,
            transmission=interior,
            support=support,
        ),
    )
