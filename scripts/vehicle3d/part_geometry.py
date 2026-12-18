"""Kicks-only calibration from training wheels and view synthesis in metric coordinates.

X points forward, Y toward spin 05. Z=0 is axle height. Shape priors come from
the Kicks profile and side photos. No scoring image is an input.
"""

import cv2
import numpy as np
from novel_view import sources, warp
from scipy.optimize import least_squares


def wrap(f):
    return (f - 1) % 36 + 1


def side(f):
    return 1 if (f - 5 + 9) % 36 < 18 else -1


def obliquity(f):
    return abs((f - 5 + 9) % 18 - 9)


LANDMARK_VIEWS = tuple(f for f in range(1, 37) if f % 3 and obliquity(f) <= 7)
HALF_BASE = 2.655 / 2
SCALE = (496 + 493) / 2 / 2.655  # apparent axle separation in training views 05 and 23


def camera(f, params, pitch):
    focal, distance, x0, z0, _, _, _, cx, cy = params[:9]
    yaw = np.deg2rad((f - 5) * 10)
    e = np.deg2rad(pitch)
    normal = np.array([-np.sin(yaw), np.cos(yaw), 0])
    R = np.stack(
        [
            [-np.cos(yaw), -np.sin(yaw), 0],
            np.sin(e) * normal - [0, 0, np.cos(e)],
            -np.cos(e) * normal - [0, 0, np.sin(e)],
        ]
    )
    t = R @ np.array([x0, 0, -z0]) + [0, 0, distance]
    K = np.array([[focal, 0, cx], [0, focal, cy], [0, 0, 1]])
    return K @ np.c_[R, t]


def project(matrix, points):
    h = np.asarray(points) @ matrix[:, :3].T + matrix[:, 3]
    if not np.isfinite(h).all() or np.any(h[..., 2] <= 0):
        raise ValueError("Point behind component camera")
    return h[..., :2] / h[..., 2:]


def rays(matrix, grid):
    inv = np.linalg.inv(matrix[:, :3])
    return -inv @ matrix[:, 3], grid @ inv[:, :2].T + inv[:, 2]


def seed(f, axle):
    # Rectify an estimated circular rim into the side-on template coordinates.
    pitch = 4 if side(f) == 1 else 12
    focal = 2232
    cy = (331 if side(f) > 0 else 352) - 0.89 * SCALE * np.sin(np.deg2rad(pitch))
    M = camera(
        f, [focal, focal / SCALE + 0.89, 0.045, 0, HALF_BASE, 0.89, 0, 578, cy], pitch
    )
    center = M @ np.array([axle * HALF_BASE, 0.89 * side(f), 0, 1])
    return np.stack([-side(f) * M[:, 0] / SCALE, -M[:, 2] / SCALE, center], axis=1)


def rectify(image, matrix, radius):
    shift = np.eye(3)
    shift[:2, 2] = radius
    return cv2.warpPerspective(
        image,
        shift @ np.linalg.inv(matrix),
        (radius * 2 + 1,) * 2,
        flags=cv2.INTER_CUBIC,
    )


def locate(images, f, axle):
    ref = 5 if side(f) == 1 else 23
    image = images[f]
    pose = seed(f, axle)
    template = rectify(images[ref], seed(ref, axle), 53)
    obs = rectify(image, pose, 95)
    y, x = np.mgrid[-53:54, -53:54]
    radius = np.hypot(x, y)
    response = cv2.matchTemplate(
        obs,
        template[11:-11, 11:-11],
        cv2.TM_CCORR_NORMED,
        mask=(radius[11:-11, 11:-11] <= 42).astype("uint8"),
    )
    _, peak, _, loc = cv2.minMaxLoc(response)
    if not np.isfinite(peak) or peak < 0.65:
        raise ValueError(f"Wheel match failed at {f}")
    shift = np.eye(3)
    shift[:2, 2] = np.array(loc) - 53
    pose = pose @ shift
    shift[:2, 2] = 53
    for _ in range(2):
        score, affine = cv2.findTransformECC(
            template,
            rectify(image, pose, 53),
            np.eye(2, 3, dtype="f"),
            cv2.MOTION_AFFINE,
            (3, 35, 0.00001),
            (radius < 48).astype("uint8") * 255,
            5,
        )
        pose = pose @ np.linalg.inv(shift) @ np.vstack([affine, [0, 0, 1]]) @ shift
    if not np.isfinite(score) or score < 0.45:
        raise ValueError(f"Unreliable wheel alignment at {f}")
    return pose[:2, 2] / pose[2, 2]


def centers(params, f):
    half, width, offset = params[4:7]
    return np.array([[j * half, side(f) * (width + j * offset), 0] for j in (1, -1)])


def calibrate(images):
    if set(images) != set(LANDMARK_VIEWS) or any(
        a.shape != (652, 1160) for a in images.values()
    ):
        raise ValueError("Expected only the 20 native training views with visible rims")
    observed = {
        f: np.array([locate(images, f, j) for j in (1, -1)]) for f in LANDMARK_VIEWS
    }

    def residuals(p):
        return np.stack(
            [
                project(camera(f, p, e), centers(p, f)) - observed[f]
                for f, e in zip(LANDMARK_VIEWS, p[9:], strict=True)
            ]
        )

    def objective(p):
        # Priors constrain the scale and the front/rear track difference.
        return np.r_[
            residuals(p).ravel(),
            (p[4] - HALF_BASE) * 1000,
            (p[6] - 0.0025) * 100,
            (p[5] - 0.88) * 50,
            (p[0] - 2232) / 150,
            (p[8] - 260) / 15,
        ]

    initial = [2232, 12.85, 0.045, 0.30, HALF_BASE, 0.88, 0.0025, 578, 260] + [
        4 if side(f) > 0 else 10 for f in LANDMARK_VIEWS
    ]
    fit = least_squares(objective, initial, loss="soft_l1", f_scale=0.75)
    p = fit.x
    errors = np.linalg.norm(residuals(p), axis=2)
    if not fit.success or not np.isfinite(errors).all() or errors.max() > 5:
        raise ValueError("Invalid wheel calibration")
    elevations = dict(zip(LANDMARK_VIEWS, p[9:], strict=True))
    # End-on views lack visible wheel faces. Extrapolate to the last visible
    # flank, then interpolate across the axis and the regular missing views.
    for end in (14, 32):
        elevations[end - 1] = 2 * elevations[end - 3] - elevations[end - 4]
        elevations[end] = 0.5 * (elevations[end + 2] + elevations[end - 1])
    for f in range(3, 37, 3):
        a, b, c, d = [elevations[wrap(f + j)] for j in (-2, -1, 1, 2)]
        elevations[f] = (4 * (b + c) - a - d) / 6
    return p[:9], elevations, errors


def windows():
    # Approximate glazing envelope in metres, traced on side-on training views.
    faces = []
    for side_sign in (1, -1):
        faces.append(
            [
                [x, side_sign * y, z]
                for x, y, z in [
                    (-0.12, 0.77, 0.77),
                    (0.80, 0.71, 0.77),
                    (0.34, 0.64, 1.07),
                    (0.15, 0.655, 1.10),
                    (-0.13, 0.665, 1.11),
                ]
            ]
        )
        faces.append(
            [
                [x, side_sign * y, z]
                for x, y, z in [
                    (-0.28, 0.77, 0.77),
                    (-1.23, 0.69, 0.80),
                    (-1.08, 0.62, 1.061),
                    (-0.48, 0.65, 1.103),
                    (-0.28, 0.665, 1.11),
                ]
            ]
        )
    faces.append(
        [[0.98, -0.67, 0.8], [0.98, 0.67, 0.8], [0.3, 0.58, 1.095], [0.3, -0.58, 1.095]]
    )
    faces.append(
        [
            [-1.82, -0.69, 0.77],
            [-1.82, 0.69, 0.77],
            [-1.46, 0.57, 1.065],
            [-1.46, -0.57, 1.065],
        ]
    )
    return faces


def grid(x0, y0, w, h):
    y, x = np.mgrid[y0 : y0 + h, x0 : x0 + w].astype("f")
    return np.stack([x, y], 2)


def blur(img, sigma):
    return cv2.GaussianBlur(img, (0, 0), sigma)


def pair_samples(pair, points):
    scale = np.float32([1980 / 1160, 1114 / 652])
    return [
        warp(photo, (project(matrix, points) + 0.5) * scale - 0.5).astype("f")
        for matrix, photo in pair
    ]


def rims(frame, params, matrix, pair, result):
    if obliquity(frame) > 5:
        return  # Near end-on, the rim is largely occluded by the tire.
    for center in centers(params, frame):
        x0, y0 = np.rint(project(matrix, center)).astype(int) - 66
        eye, directions = rays(matrix, grid(x0, y0, 132, 132))
        depth = (center[1] - eye[1]) / directions[:, :, 1]
        points = eye + directions * depth[:, :, None]
        radius = np.hypot(points[:, :, 0] - center[0], points[:, :, 2])
        a, b = pair_samples(pair, points)
        patch = result[y0 : y0 + 132, x0 : x0 + 132]
        error = blur(np.abs(a - b).mean(2), 1.5)
        weight = np.clip((0.289 - radius) / 0.055, 0, 1) * np.exp(-error / 40) * 0.7
        patch += weight[..., None] * ((a + b) * 0.5 - patch)


def cabin(params, matrix, pair, result):
    # Search depths through the cabin. Select a distribution of plausible
    # surfaces per ray, rather than assigning the entire window one disparity.
    x0, y0, w, h = 295, 94, 560, 156
    patch = result[y0 : y0 + h, x0 : x0 + w]
    eye, directions = rays(matrix, grid(x0, y0, w, h))
    mask = np.zeros((h, w), "uint8")
    for face in windows():
        cv2.fillConvexPoly(
            mask, (project(matrix, face) - [x0, y0]).round().astype("i"), 1
        )
    support = blur(mask.astype("f"), 3)
    best = np.full((h, w), np.inf, "f")
    color = np.zeros_like(patch)
    total = np.zeros((h, w), "f")
    depth_map = np.zeros_like(total)
    for offset in np.linspace(-2, 2, 81):
        depth = params[1] + offset
        xyz = eye + depth * directions
        a, b = pair_samples(pair, xyz)
        avg = (a + b) * 0.5
        mismatch = np.abs(avg - patch).mean(2)
        cost = (np.abs(a - b).mean(2) + 0.42 * mismatch).clip(0, 60)
        outside = np.maximum(0, abs(xyz[:, :, 1]) - 0.8) + np.maximum(
            0, abs(xyz[:, :, 0] + 0.4) - 1.46
        )
        score = (blur(cost, 1.6) * 0.63 + blur(cost, 4) * 0.37 + outside * 36).astype(
            "f"
        )
        # Online soft minimum, so memory is independent of the plane count.
        improved = score < best
        depth_map[improved] = depth
        minimum = np.minimum(best, score)
        keep = np.exp((minimum - best) / 2.5)
        add = np.exp((minimum - score) / 2.5)
        color = color * keep[..., None] + avg * add[..., None]
        total = total * keep + add
        best = minimum
    confidence = np.exp(-best / 28) * support
    patch += confidence[..., None] * (color / total[..., None] - patch)
    return depth_map, confidence


def refine(frame, image, photos, params, elevations):
    pair_ids = sources(frame)[:2]
    if (
        image.shape != (652, 1160, 3)
        or set(photos) != set(pair_ids)
        or any(im.shape != (1114, 1980, 3) for im in photos.values())
    ):
        raise ValueError("Expected adjacent high-resolution training pair")
    matrix = camera(frame, params, elevations[frame])
    pair = [(camera(i, params, elevations[i]), photos[i]) for i in pair_ids]
    result = image.astype("f")
    rims(frame, params, matrix, pair, result)
    depths, weights = cabin(params, matrix, pair, result)
    return np.rint(result).clip(0, 255).astype(np.uint8), depths, weights


def metric_hull(photos, params, elevations, *, full_orbit=False):
    """Soft visual hull with at most one silhouette disagreement per voxel."""
    from reconstruction import foreground
    from scipy import ndimage
    from skimage.measure import marching_cubes

    views = tuple(i for i in range(1, 37) if i % 3) if full_orbit else LANDMARK_VIEWS
    if set(photos) != set(views):
        raise ValueError("Only wheel calibration views may carve the component hull")
    step = 0.021
    origin = np.array([-2.3, -1.1, -0.405])
    pts = np.moveaxis(np.indices((221, 107, 87)), 0, -1) * step + origin
    tally = np.zeros(pts.shape[:3], "uint8")
    for f in views:
        fg = foreground(photos[f])
        matrix = camera(f, params, elevations[f])
        for i in range(0, len(pts), 16):
            section = slice(i, i + 16)
            x, y = (
                project(matrix, pts[section]).round().astype("i").transpose(3, 0, 1, 2)
            )
            if (
                x.min() < 0
                or y.min() < 0
                or x.max() >= fg.shape[1]
                or y.max() >= fg.shape[0]
            ):
                raise ValueError("Hull outside training frame")
            tally[section] += fg[y, x]
    # Bound floor shadows below the tires. The upper body includes side mirrors.
    keep = (
        (tally >= len(views) - 1)
        & (pts[..., 2] > -0.34)
        & (abs(pts[..., 1]) < np.where(pts[..., 2] < 0.6, 0.91, 1.04))
    )
    vertices, faces, _, _ = marching_cubes(
        ndimage.gaussian_filter(keep.astype("f"), 1), 0.5
    )
    return vertices * step + origin, faces


def hull_depth(matrix, vertices):
    from scipy.ndimage import distance_transform_edt

    x, y = project(matrix, vertices).round().astype("i").T
    z = vertices @ matrix[2, :3] + matrix[2, 3]
    missing = np.float32(z.max() + 1)
    layer = np.full((652, 1160), missing, "f")
    if x.min() < 0 or y.min() < 0 or x.max() >= 1160 or y.max() >= 652:
        raise ValueError("Component projection clipped")
    np.minimum.at(layer, (y, x), z)
    layer = cv2.erode(layer, np.ones((5, 5), "uint8"))
    nn = distance_transform_edt(
        layer == missing, return_distances=False, return_indices=True
    )
    return layer[tuple(nn)]


def hull_view(frame, params, elevations, vertices, photos, session):
    from novel_view import interpolate

    matrix = camera(frame, params, elevations[frame])
    z = hull_depth(matrix, vertices)
    pair = [(camera(i, params, elevations[i]), photos[i]) for i in sources(frame)[:2]]
    eye, directions = rays(matrix, grid(132, 64, 896, 448))
    guesses = []
    for sigma in (25, 45):
        layer = blur(z, sigma)[64:512, 132:1028]
        a, b = pair_samples(pair, eye + layer[..., None] * directions)
        guesses.append(interpolate(session, a, b))
        guesses.append(interpolate(session, b[:, ::-1], a[:, ::-1])[:, ::-1])
    pred = np.full((652, 1160, 3), 255, np.uint8)
    pred[64:512, 132:1028] = np.rint(np.mean(guesses, axis=0))
    return pred


def fuse(frame, baseline, components, hull):
    """Reduce the influence of ambiguous surfaces and extrapolated poses."""
    direct = set(sources(frame)[:2]).issubset(LANDMARK_VIEWS)
    rgb = baseline.astype("f")
    delta = components - rgb
    change = blur(abs(delta).mean(2), 3)
    # Glass is more sensitive to ghosting than the lower rim region.
    weight = np.exp(-change / 4)
    weight[250:] = 0.8 * np.exp(-change[250:] / 18)
    diff = hull - rgb
    hull_confidence = (0.26 if direct else 0.26 * 0.35) * np.exp(
        -blur(abs(diff).mean(2), 3) / 24
    )
    result = rgb + weight[..., None] * delta + hull_confidence[..., None] * diff
    return np.rint(result).clip(0, 255).astype(np.uint8)
