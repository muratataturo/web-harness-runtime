"""Estimate the wheel rim, display and far-door layers from three training views."""

import cv2
import numpy as np
import side_aperture as ap
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE
from panel_optics import sample
from part_geometry import blur, grid, project
from refine_photometric import TEST
from scipy.optimize import least_squares, minimize
from scipy.special import expit

SOURCES = (19, 20, 22)
# Approximate high-resolution training coordinates on the central display.
# Each observation marks a top (+1), middle (0) or lower (-1) arc.
MARKS = [
    (19, 1, 1122, 316),
    (19, 0, 1119, 327),
    (20, 0, 1146, 330),
    (20, -1, 1143, 340),
    (22, 1, 1172, 325),
    (22, 0, 1174, 337),
    (22, -1, 1172, 349),
]


def display(x):
    def residual(q):
        return np.stack(
            [
                (project(projection(i, x), q[:3] + h * q[3:]) + 0.5) * SCALE
                - 0.5
                - [u, v]
                for i, h, u, v in MARKS
            ]
        ).ravel()

    fit = least_squares(residual, [0.60, 0.02, 0.70, 0.014, 0, 0.04], loss="soft_l1")
    if not fit.success or not np.isfinite(fit.x).all():
        raise ValueError("Invalid display fit")
    return fit.x[:3]


def ring(p, angle):
    # The cabin coordinate system uses metres and the axle height as zero.
    beta = p[4]
    up = np.array([np.sin(beta), 0, np.cos(beta)])
    side = np.array([0, 1, 0])
    radial = up * np.cos(angle[..., None]) + side * np.sin(angle[..., None])
    return p[:3] + p[3] * radial


def fit_wheel(x, photos):
    if set(photos) != set(TRAIN):
        raise ValueError("Expected training photos only")
    start = np.array([0.413, -0.37, 0.65, 0.178, 0.35, 0.016])
    delta = np.array([0.018, 0.023, 0.024, 0.012, 0.08, 0.003])
    light = {i: blur(photos[i].mean(2).astype("f"), 1.0) for i in SOURCES}
    theta = np.linspace(-1.35, 1.35, 61)
    points = np.linspace(-2.3, 2.3, 17)

    def cost(w):
        p = start + delta * w
        xyz = ring(p, theta)
        total = 0
        for i in SOURCES:
            m = projection(i, x)
            q = (project(m, xyz) + 0.5) * SCALE - 0.5
            radius = x[0] * SCALE[0] * p[5] / (xyz @ m[2, :3] + m[2, 3])
            tangent = np.gradient(q, axis=0)
            normal = (
                tangent[:, ::-1] * [-1, 1] / np.linalg.norm(tangent, axis=1)[:, None]
            )
            samples = (
                q[:, None]
                + normal[:, None] * radius[:, None, None] * points[None, :, None]
            ).astype("f")
            y = cv2.remap(light[i], samples, None, cv2.INTER_LINEAR)
            # The rim is usually darker than both flanks. Exclude the door sill.
            inside = y[:, 6:11].mean(1)
            left, right = y[:, 1:5].mean(1), y[:, 12:16].mean(1)
            response = (
                0.7 * np.tanh((left - inside) / 15)
                + 0.7 * np.tanh((right - inside) / 15)
                - 0.6 * np.tanh((inside - 80) / 22)
            )
            total -= np.mean(response * np.clip((355 - q[:, 1]) / 10, 0, 1))
        return total + 0.022 * np.sum(w * w)

    fit = minimize(
        cost,
        np.zeros(6),
        method="Powell",
        bounds=[(-2, 2)] * 6,
        options={"xtol": 0.005, "maxiter": 9},
    )
    base = cost(np.zeros(6))
    if not np.isfinite(fit.fun) or fit.fun >= base:
        return None
    return start + delta * fit.x


def wheel_mask(p, m, uv, focal):
    theta = np.linspace(-1.78, 1.78, 121)
    xyz = ring(p, theta)
    pos = project(m, xyz).astype("f")
    radii = focal * p[5] / (xyz @ m[2, :3] + m[2, 3])
    r = np.full(uv.shape[:2], 100, "f")
    for center, rad in zip(pos, radii, strict=True):
        diff = uv - center
        np.minimum(np.sqrt(diff[:, :, 0] ** 2 + diff[:, :, 1] ** 2) - rad, r, out=r)
    return expit(-r * 2)


def composite(image, f, x, photos, aperture):
    if f not in TEST or set(photos) != set(TRAIN) or not set(SOURCES).issubset(TRAIN):
        raise ValueError("Invalid view split")
    # Only this pair brackets a clear view over the right-hand door.
    if (f - 1, f + 1) != SOURCES[1:]:
        return {}
    wheel = fit_wheel(x, photos)
    if wheel is None:
        return {}
    center = display(x)
    m = turning_pose(f, x)
    (u, v), eye, ray = ap.region(m, -1)
    h, w = ray.shape[:2]
    patch = image[v : v + h, u : u + w]
    near = ap.intersection(eye, ray, -1, *aperture[:2])
    far = ap.intersection(eye, ray, 1, *aperture[:2])
    mirror = ap.intersection(eye, ray, -1, 0.932)
    visible = expit(215 * ap.aperture(near, aperture)) * np.clip(
        (ap.radius(mirror, 0.138, 0.10) - 0.85) * 8, 0, 1
    )
    below = visible * expit(210 * (aperture[4] - far[:, :, 2]))

    def plane(normal, point):
        t = np.dot(point - eye, normal) / (ray @ normal)
        if not np.isfinite(t).all() or t.min() <= 0:
            raise ValueError("Interior behind camera")
        return eye + ray * t[:, :, None]

    def color(i, points):
        return sample(blur(photos[i], 0.78), project(projection(i, x), points))

    mask = wheel_mask(wheel, m, grid(u, v, w, h), x[0])
    beta = wheel[4]
    rim = plane([np.cos(beta), 0, -np.sin(beta)], wheel[:3])
    rim_value = np.mean([color(i, rim) for i in SOURCES[1:]], axis=0)
    far_value = color(22, ap.intersection(eye, ray, 1, 0.64))
    panel = plane([1, 0, -np.tan(beta)], center)
    extent = expit((0.56 - panel[:, :, 1]) * 45) * expit((panel[:, :, 1] + 0.48) * 45)
    a, b = [color(i, panel) for i in SOURCES[1:]]
    oa, ob = [
        wheel_mask(
            wheel, projection(i, x), project(projection(i, x), panel).astype("f"), x[0]
        )
        for i in SOURCES[1:]
    ]
    ratio = (1.1 - oa) / (2.2 - oa - ob)
    background = b + (a - b) * ratio[:, :, None]
    scene = far_value + (background - far_value) * extent[:, :, None]
    val = scene + mask[:, :, None] * (rim_value - scene)
    weight = below * 0.96 * np.exp(-blur(abs(val - patch).mean(2), 2) / 55)
    patch += (val - patch) * weight[:, :, None]
    return {
        "cockpit_sources": SOURCES,
        "cockpit_origin": [u, v],
        "cockpit_weight": weight,
        "cockpit_wheel": wheel,
        "cockpit_display": center,
    }
