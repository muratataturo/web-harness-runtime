"""Resolve uncertain edges with all training silhouettes and opposite views."""

import cv2
import numpy as np
from cpu_bake import raster
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from feature_tracks import frames
from novel_view import axis_distance
from orbit_refinement import SCALE
from panel_optics import sample
from part_geometry import blur, grid, project, rays, side, windows
from scipy.ndimage import distance_transform_edt

REGION = np.s_[70:440, 140:1020]


def channels(photos):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected all 24 training photos")
    return {i: im.min(2) for i, im in photos.items()}


def boundary(image):
    # Probe only the bright side of transitions on the upper envelope and
    # around the bumpers. Leave the interior and the studio background alone.
    shade = image[:440, 128:1024].min(2)
    fg = shade < 201
    edge = cv2.dilate(fg.astype("uint8"), np.ones((11, 7), "uint8"))
    outer = (np.cumsum(fg, axis=0) < 2) | (np.arange(len(fg))[:, None] > 300)
    v, u = np.where((edge > 0) & outer & (shade > 220))
    return np.stack([u + 128, v], 1).astype("i")


def trace(m, uv, x, gray):
    """Find the point along each ray least exposed to white in any view."""
    eye, ray = rays(m, uv)
    axis = np.linspace(9.45, 14.85, 361, dtype="f")
    costs = np.zeros((len(uv), len(axis)), "f")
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
        value = cv2.remap(gray[i], u, v, cv2.INTER_LINEAR, borderValue=255)
        np.maximum(costs, value, out=costs)
    pts = eye + ray * axis[costs.argmin(1), None]
    return pts, costs.min(1)


def visibility(pts, f, distance):
    X, Y, Z = pts.T
    # At grazing angles a ray through the open space below one bumper
    # may hit the opposite corner. Require a near-side return.
    corner = (abs(X) > 1.62) & (Z < 0) & (Z > -0.21) & (Y * side(f) > 0.38)
    return 0.24 * corner * np.clip((4.2 - distance) / 2, 0, 1) + 0.28 * (Z > 0.45)


def recover(im, f, x, photos, gray):
    if set(photos) != set(TRAIN) or set(gray) != set(TRAIN) or f in TRAIN:
        raise ValueError("Boundary sources must be training views only")
    m = turning_pose(f, x)
    uv = boundary(im)
    dist = cv2.distanceTransform((im.min(2) >= 100).astype("uint8"), cv2.DIST_L2, 5)
    weights = np.zeros(dist.shape, "f")
    for start in range(0, len(uv), 8192):
        part = uv[start : start + 8192]
        u, v = part.T
        pts, loss = trace(m, part, x, gray)
        rgb = np.mean(
            [
                sample(photos[i], project(projection(i, x), pts[:, None]))[:, 0]
                for i in frames(f)[1:3]
            ],
            0,
        )
        confidence = np.clip((252 - loss) / 60, 0, 1)
        strength = np.clip((im[v, u].min(1) - 220) / 28, 0, 1)
        weights[v, u] = visibility(pts, f, dist[v, u]) * strength * confidence
        im[v, u] += np.minimum(rgb - im[v, u], 0) * weights[v, u, None]
    return weights


def opposite_view(f):
    other = (27 - f) % 36 + 1
    if f in TRAIN or other not in TRAIN:
        raise ValueError("Reflected camera is not a training view")
    return other


def surface(m, body, faces):
    p, t, w = raster(body, faces, m)
    points = (body[t] * w[:, :, None]).sum(1)
    depth = np.zeros((652, 1160), "f")
    depth.flat[p] = points @ m[2, :3] + m[2, 3]
    patch = depth[REGION]
    distance, index = distance_transform_edt(patch == 0, return_indices=True)
    return blur(patch[tuple(index)], 2), np.clip((8 - distance) / 6, 0, 1)


def opposite(im, f, x, body, faces, photos):
    """Use symmetry when a foreshortened panel is seen at similar elevation."""
    i = opposite_view(f)
    if set(photos) != set(TRAIN):
        raise ValueError("Expected training photos")
    m = turning_pose(f, x)
    s = projection(i, x) @ np.diag([1, -1, 1, 1])
    if abs(axis_distance(f)) > 2 or abs(m[2, 2] - s[2, 2]) > np.sin(np.deg2rad(3)):
        return {}
    depth, weight = surface(m, body, faces)
    eye, ray = rays(m, grid(140, 70, 880, 370))
    X, Y, Z = (eye + depth[:, :, None] * ray).transpose(2, 0, 1)

    def glazing(faces):
        mask = np.zeros_like(depth)
        for face in faces:
            outline = project(m, np.array(face)) - [140, 70]
            cv2.fillConvexPoly(mask, outline.round().astype("i"), 1)
        return blur(mask, 1)

    panes = windows()
    sideglass = glazing(panes[:2] if side(f) == 1 else panes[2:4])
    windshield = glazing([panes[4]]) if -m[2, 0] > 0.73 else np.zeros_like(depth)
    # Approximate front headrest plane, capped to avoid projecting through
    # the back wall. Reduce the influence of asymmetric interior details.
    seat = (-0.33 - eye[0]) / ray[:, :, 0]
    z = depth + windshield * np.clip(seat - depth, 0, 1.5)
    tex = sample(photos[i], project(s, eye + z[:, :, None] * ray))
    shell = ((abs(X) < 1.65) & (abs(Y) > 0.72) & (Z <= 0.74)) | (Z > 1.1)
    weight *= np.maximum(shell, np.maximum(sideglass, windshield))
    rgb = im[REGION]
    delta = tex - rgb
    contrast = blur(abs(rgb - blur(rgb, 1.5)).mean(2), 2)
    disagreement = blur(abs(delta).mean(2), 2.5)
    conf = np.exp(-disagreement / (9 + 0.9 * contrast))
    detail = blur(abs(tex - blur(tex, 1.5)).mean(2), 2)
    conf *= np.clip((detail + 0.4) / (contrast + 0.4), 0.33, 1)
    correction = blur(delta, 0.6)
    weight = (0.82 * weight * conf).astype("f")
    rgb += correction * weight[:, :, None]
    return {
        "opposite_source": i,
        "opposite_weight": weight,
        "opposite_depth": z.astype("f"),
    }


def grazing_regions(points, heights):
    """Exclude the centreline, wheels and ground. Z is height above the axles."""
    x, y, z = np.abs(points[:, :, 0]), np.abs(points[:, :, 1]), points[:, :, 2]
    glazing = (y > 0.50) & (z > 0.73) & (z < 1.06)
    door = (x < 1.67) & (y > 0.63) & (z < 0.73) & (z > 0.25)
    sill = (x < 0.96) & (y > 0.67) & (z < 0.25) & (z > -0.12)
    # A camera above the eaves may see the top surface instead of the rim.
    roof = (z > 1.064) & (max(heights) < 1.10)
    return glazing | door | sill, roof


def grazing_detail(im, f, x, body, faces, photos, floor=None):
    """Recover fine structure on oblique sides after the separate part passes."""
    if set(photos) != set(TRAIN):
        raise ValueError("Expected training photos")
    i = opposite_view(f)
    if abs(axis_distance(f)) > 2:
        return {}
    m = turning_pose(f, x)
    other = projection(i, x) @ np.diag([1, -1, 1, 1])
    if abs(m[2, 2] - other[2, 2]) > np.sin(np.deg2rad(3)):
        return {}
    depth, support = surface(m, body, faces)
    eye, direction = rays(m, grid(140, 70, 880, 370))
    points = eye + depth[:, :, None] * direction
    source_eye = np.linalg.solve(other[:, :3], -other[:, 3])
    heights = [eye[2], source_eye[2]]
    sides, roof = grazing_regions(points, heights)
    # Use exterior depth here, not the plane of the front seats.
    tex = blur(sample(photos[i], project(other, points)), 0.57)
    patch = im[REGION]
    delta = tex - patch
    contrast = blur(abs(patch - blur(patch, 1.5)).mean(2), 2)
    disagreement = blur(abs(delta).mean(2), 2.5)
    weight = 0.78 * np.exp(-disagreement / (22 + 1.6 * contrast)) * support
    weight *= blur((sides | roof).astype("f"), 1)
    if floor is not None:
        # Ground coverage starts at (128,282), this patch at (140,70).
        weight[212:360] *= 1 - np.clip(blur(floor[:, 12:892], 1), 0, 1)
    # Keep most of the original low-frequency lighting on the sides.
    patch += weight[:, :, None] * (delta - 0.55 * blur(delta, 2) * (~roof)[:, :, None])
    return {"grazing_source": i, "grazing_heights": heights, "grazing_weight": weight}
