"""Use the closest point projected into each neighbouring training view."""

import cv2
import numpy as np
from angular_contrast import refine
from depth_agreement import weights
from depth_posterior import expected_offset
from orbit_refinement import project_ray
from pair_confidence import coherence
from panel_optics import sample
from part_geometry import blur, grid
from scipy.special import expit


def visible(ray, depth, mask, shift):
    a, b = ray
    point = a * depth[..., None] + b
    z = point[..., 2]
    if not np.isfinite(point).all() or z.min() <= 0:
        raise ValueError("Invalid camera-space coordinates")
    xy = np.rint(point[..., :2] / z[..., None]).astype("i")
    x, y = xy.transpose(2, 0, 1)
    inside = (x >= 0) & (x < 1160) & (y >= 0) & (y < 652)
    valid = inside & (mask > 0.35)
    buf = np.full((652, 1160), 1e4, "f")
    np.minimum.at(buf, (y[valid], x[valid]), z[valid])
    front = cv2.erode(buf, np.ones((3, 3), "uint8"))
    diff = np.zeros_like(depth)
    diff[valid] = np.maximum(z[valid] - front[y[valid], x[valid]], 0)
    support = blur(np.exp(-((diff / 0.065) ** 2)) * mask.astype("f") * inside, 1.4)
    return cv2.remap(
        support, grid(0, 0, *depth.shape[::-1]) + shift, None, cv2.INTER_LINEAR
    )


def fit(p, imgs, maps, base, offsets, shifts):
    y = p.mean(2) - 128
    grid0 = grid(0, 0, *base.shape[::-1])
    ds = np.linspace(-0.09, 0.09, 13, dtype="f")
    obs = []
    quality = []
    for i, (j, k) in enumerate(((1, 0), (2, 3))):
        shift = shifts[i]
        z = base + offsets[i].astype("f") * 0.001

        def pair(delta, z=z, shift=shift, j=j, k=k):
            def at(index):
                v = sample(imgs[index], project_ray(maps[index], z + delta))
                return (
                    cv2.remap(
                        v,
                        grid0 + shift,
                        None,
                        cv2.INTER_CUBIC,
                        borderMode=cv2.BORDER_REPLICATE,
                    )
                    .round()
                    .clip(0, 255)
                )

            return at(j), at(k)

        def error(a, b):
            l, r = a.mean(2) - 128, b.mean(2) - 128
            c, u, v = coherence(l, r)
            t, m, n = coherence(l, y)
            return (
                1
                - c
                + 0.95 * (1 - t)
                + 0.15 * np.minimum(abs(u - v) / 24, 2)
                + 0.1 * np.minimum(abs(m - n) / 24, 2)
            )

        errors = np.stack([error(*pair(d)) for d in ds])
        dz = cv2.remap(
            expected_offset(errors, ds),
            grid0 - shift,
            None,
            cv2.INTER_LINEAR,
            borderMode=cv2.BORDER_REPLICATE,
        )
        a, b = pair(0)
        c, d = pair(dz)
        obs.append((c, d, dz))
        quality.append(expit(12 * (error(a, b) - error(c, d))))
    return obs, quality


def agreement(p, source, q, trust, keep, fields):
    c, d, y, z, l, r = source
    v0, v1, b0, b1 = fields
    va, vb = v0 * b0, v1 * b1
    common = np.sqrt(va * vb)

    def lone(v, u):
        return refine(p, [(u, v), (v, u)])

    da = lone(c, d)
    db = lone(y, z)
    near = refine(p, [(l, c), (y, r)])
    conf = 0.5 * (q[0] + q[1])
    choose = (da * va * q[0] + db * vb * q[1]) / (0.15 + va + vb)
    isolated = abs(va - vb) / (va + vb + 0.05)
    jointly = (1 - trust) * conf * near
    proposal = choose + (jointly - choose) * (0.65 * (1 - isolated))
    return (keep * (1 - common) * proposal).clip(-10, 10)


def estimate(p, views, imgs, maps, base, mask, offsets, shifts, *, training=False):
    """Estimate independent depth and visibility for each side of the turntable."""
    if (
        len(imgs) != 4
        or len(maps) != 4
        or base.shape != p.shape[:2]
        or mask.shape != base.shape
        or offsets.shape != (2, *base.shape)
        or shifts.shape != (2, 2)
        or not np.isfinite(base).all()
        or base.min() <= 0
    ):
        raise ValueError("Invalid side projection inputs")
    obs, q = fit(p, imgs, maps, base, offsets, shifts)
    (c, d, dz0), (y, z, dz1) = obs
    trust, _, keep = weights(views, offsets)
    dz = np.stack([dz0, dz1])
    fields = [
        visible(maps[j], base + offsets[i].astype("f") * 0.001 + dz[i], mask, shifts[i])
        for i, j in enumerate([1, 2])
    ]
    fields.extend(
        visible(
            maps[j],
            base + views.offsets_mm[0].astype("f") * 0.001,
            mask,
            views.shifts_px[0],
        )
        for j in (1, 2)
    )
    delta = agreement(p, (c, d, y, z, *views.pairs[0]), q, trust, keep, fields)
    if not np.isfinite(delta).all() or not (abs(dz) <= 0.09001).all():
        raise ValueError("Invalid visibility correction")
    if training:
        from sided_detail import Support

        return delta, Support(
            np.stack([c, d, y, z]).astype("uint8"),
            (np.stack(fields).clip(0, 1) * 255).round().astype("uint8"),
        )
    return delta, dz, np.stack(fields)
