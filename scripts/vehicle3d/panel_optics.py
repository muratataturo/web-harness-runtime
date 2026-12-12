"""Panel parallax and a two-depth RGB appearance estimate from training views."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from feature_tracks import frames
from novel_view import axis_distance
from orbit_refinement import SCALE, avg, cost1, project_ray, rays_to
from part_geometry import blur, grid, project, rays, side, windows
from scipy.ndimage import distance_transform_edt


def sample(image, uv):
    pixels = ((uv + 0.5) * SCALE - 0.5).astype("f")
    return cv2.remap(
        image, pixels, None, cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE
    ).astype("f")


def panel_depth(matrix, x, vertices):
    """Z-buffer the fitted skin and the four approximate wheel faces."""
    parts = [vertices]
    radius, angle = np.mgrid[0.001:0.345:65j, 0 : 2 * np.pi : 380j]
    for axle in (-1, 1):
        for sign in (-1, 1):
            wheel = np.stack(
                [
                    axle * x[4] + radius * np.cos(angle),
                    np.full_like(radius, sign * (x[5] + axle * x[6] - 0.012)),
                    radius * np.sin(angle),
                ],
                axis=-1,
            )
            parts.append(wheel.reshape(-1, 3))
    points = np.vstack(parts)
    u, v = project(matrix, points).round().astype(int).T
    if np.any((u < 0) | (u >= 1160) | (v < 0) | (v >= 652)):
        raise ValueError("Body outside panel camera")
    z = np.full((652, 1160), 1000.0, "f")
    np.minimum.at(z, (v, u), points @ matrix[2, :3] + matrix[2, 3])
    z = cv2.erode(z, np.ones((5, 5), "uint8"))
    closest = distance_transform_edt(
        z == 1000, return_distances=False, return_indices=True
    )
    return cv2.medianBlur(z[tuple(closest)], 5)


def flank(f, x, vertices, photos, shift, prior):
    """Transfer the opposite side at a near-axial view, excluding the plate."""
    m = turning_pose(f, x)
    z = panel_depth(m, x, vertices)
    corners = np.array(
        [[a, b, c] for a in (-1.48, 1.52) for b in (0.75, 1.04) for c in (-0.34, 0.88)],
        "f",
    )
    corners[:, 1] *= side(f)
    mask = np.zeros(z.shape, "f")
    cv2.fillConvexPoly(mask, cv2.convexHull(project(m, corners).round().astype("i")), 1)
    weight = 0.76 * blur(mask, 6)
    m[:2] -= 0.4 * shift[:, None] * m[2]
    opposite = f - 2 * axis_distance(f)
    mirrored = projection(opposite, x) @ np.diag([1, -1, 1, 1])
    uv = grid(0, 0, 1160, 652)
    q = project_ray(rays_to(m, mirrored, uv), z)
    estimate = sample(photos[opposite], q)
    return prior + weight[:, :, None] * (estimate - prior), dict(
        flank_weight=weight, flank_depth=z
    )


def pane_rays(matrix, face):
    """Intersect the rays of a small crop with the planar glazing proxy."""
    pts = np.array(windows()[face])
    outline = project(matrix, pts).round().astype("i")
    u, v, w, h = cv2.boundingRect(outline)
    origin = np.array([u - 12, v - 12])
    uv = grid(*origin, w + 24, h + 24)
    if np.any(origin < 0) or np.any(uv[-1, -1] > [1159, 651]):
        raise ValueError("Glazing outside frame")
    eye, direction = rays(matrix, uv)
    normal = np.linalg.svd(pts - pts.mean(0))[2][-1]
    z = ((pts.mean(0) - eye) @ normal) / (direction @ normal)
    if not np.isfinite(z).all() or z.min() <= 0:
        raise ValueError("Invalid pane depth")
    mask = np.zeros(z.shape, "f")
    cv2.fillConvexPoly(mask, (outline - origin).astype("i"), 1)
    return origin, uv, z.astype("f"), blur(mask, 1.5)


def separate(maps, images, z, prior):
    """Estimate achromatic reflected light and a deeper transmitted RGB layer.

    This is an additive image-space approximation. The four training photos
    do not uniquely constrain radiance or physical transmission coefficients.
    """
    h, w = z.shape
    corners = np.array([[0, 0], [w - 1, 0], [w - 1, h - 1], [0, h - 1]], "f")
    inverse = []
    lights = []
    for ray, image in zip(maps, images, strict=True):
        q = project_ray(ray, z)
        lights.append(blur(sample(image, q).mean(2), 4))
        projected = q[corners[:, 1].astype(int), corners[:, 0].astype(int)]
        inverse.append(cv2.getPerspectiveTransform(projected, corners))
    base = np.sort(lights, axis=0)[1]
    reflected = np.clip(np.array(lights) - base, 0, 30) + 0.12 * np.minimum(base, 90)
    reflection = (reflected[1] + reflected[2]) * 0.5

    def behind(i, depth):
        q = project_ray(maps[i], depth)
        pane = cv2.perspectiveTransform(q, inverse[i])
        light = cv2.remap(
            reflected[i], pane, None, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE
        )
        return sample(images[i], q) - light[:, :, None]

    best = np.full_like(z, np.inf)
    far = z.copy()
    for off in np.arange(0.025, 1.91, 0.045, dtype="f"):
        a, b = behind(1, z + off), behind(2, z + off)
        c = (a + b) * 0.5 + reflection[:, :, None]
        loss = avg(cost1(a - b) + 0.65 * cost1(c - prior), 7) + off * 1.4
        valid = loss < best
        far[valid] = z[valid] + off
        best[valid] = loss[valid]
    far = np.maximum(z + 0.025, cv2.bilateralFilter(far, 7, 0.16, 2))
    interior = np.stack([behind(i, far) for i in range(4)])
    transmission = 0.3 * (interior[1] + interior[2]) + 0.4 * np.median(interior, axis=0)
    transmission = np.maximum(0, transmission)
    delta = avg(cost1(transmission + reflection[:, :, None] - prior), 7)
    confidence = np.exp(-best / 27 - delta / 24)
    return reflection, transmission, far, confidence


def apply(f, x, vertices, photos, shift, rgb):
    ids = frames(f)[:4]
    if set(photos) != set(ids) or not set(ids).issubset(TRAIN):
        raise ValueError("Expected exactly four adjacent training views")
    matrix = turning_pose(f, x)
    result = rgb.astype("f")
    layers = {}
    if abs(axis_distance(f)) == 1:
        result, layers = flank(f, x, vertices, photos, shift, result)
    # Avoid estimating cabin colour at grazing incidence.
    if -matrix[2, 0] > 0.70:
        face = 4
    elif abs(matrix[2, 1]) > 0.85:
        face = 0 if side(f) > 0 else 2
    else:
        return np.rint(result).clip(0, 255).astype("uint8"), layers
    origin, uv, z, mask = pane_rays(matrix, face)
    u, v = origin
    patch = result[v : v + z.shape[0], u : u + z.shape[1]]
    maps = [rays_to(matrix, projection(i, x), uv) for i in ids]
    reflection, transmission, back, conf = separate(
        maps, [photos[i] for i in ids], z, patch
    )
    estimate = blur(transmission + reflection[:, :, None], 0.9)
    # The frontal pair shares the same reflections more frequently.
    weight = mask * (0.60 * conf if face == 4 else 0.20 + 0.40 * conf)
    patch += weight[:, :, None] * (estimate - patch)
    layers.update(
        pane=face,
        glass_origin=origin,
        glass_depth=z,
        interior_depth=back,
        reflection=reflection,
        transmission=transmission,
        glass_weight=weight,
    )
    return np.rint(result).clip(0, 255).astype("uint8"), layers
