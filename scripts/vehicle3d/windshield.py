"""Transfer visible cockpit layers through the windshield in the frontal arc."""

import cockpit
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from orbit_refinement import SCALE
from panel_optics import pane_rays, sample
from part_geometry import blur, project, rays, side
from refine_photometric import TEST
from scipy.optimize import least_squares
from scipy.special import expit

# Training crops (upper left, in native high-resolution pixels). The two
# columns of marks follow the far door's A and B pillars at rows 60,90,120.
# A missing coordinate indicates an occlusion or an indistinct boundary.
MARKS = {
    28: ((788, 185), (386, 431, 472), (None, 336, 348)),
    29: ((759, 183), (413, 453, 488), (375, 388, 400)),
    34: ((585, 174), (None, 191, 160), (None, 224, 212)),
    35: ((553, 174), (267, 217, 178), (293, 279, 266)),
    1: ((499, 174), (None, 280, 228), (None, 389, 377)),
    2: ((478, 174), (None, 315, 260), (None, None, None)),
}
# Training views with a clear line of sight to the seats, pillars, and rim.
CLEAR = {30: (31, 29, 29), 33: (32, 34, 32), 36: (35, 35, 35)}
SOURCES = tuple(sorted(set(MARKS) | set(cockpit.SOURCES) | {31, 32}))


def edge(m, line, sign, rows):
    """Project a shared 3D pillar line on either side of the car."""
    z = np.array([0.75, 1.05])
    p = project(
        m,
        np.c_[
            line[0] + line[2] * (z - 0.91), sign * (line[1] + line[3] * (z - 0.91)), z
        ],
    )
    return p[0, 0] + (rows - p[0, 1]) * (p[1, 0] - p[0, 0]) / (p[1, 1] - p[0, 1])


def pillars(x):
    def fit(column):
        observations = []
        for i, marks in MARKS.items():
            matrix = projection(i, x)
            for u, v in zip(marks[column], (60, 90, 120), strict=True):
                if u is None:
                    continue
                pixel = (np.array(marks[0]) + [u, v] + 0.5) / SCALE - 0.5
                observations.append((matrix, -side(i), pixel))

        def residual(line):
            return [
                (edge(m, line, s, v) - u) * SCALE[0] for m, s, (u, v) in observations
            ]

        result = least_squares(residual, [-0.15, 0.7, -0.25, -0.33], loss="soft_l1")
        if (
            not result.success
            or not np.isfinite(result.x).all()
            or np.median(abs(result.fun)) > 3
        ):
            raise ValueError("Unstable pillar fit")
        return result.x

    return np.stack([fit(1), fit(2)])


def mix(a, b, weight):
    return a + (b - a) * weight[..., None]


def rectangle(x, y, w, h):
    return expit(170 * (w - abs(x))) * expit(170 * (h - abs(y)))


def composite(im, f, x, photos):
    if f not in TEST or set(photos) != set(TRAIN) or not set(SOURCES).issubset(TRAIN):
        raise ValueError("Invalid windshield split")
    if f not in CLEAR:
        return {}
    main, i, steering = CLEAR[f]
    wheel = cockpit.fit_wheel(x, photos)
    if wheel is None:
        return {}
    a_line, b_line = pillars(x)
    m = turning_pose(f, x)
    origin, uv, _, mask = pane_rays(m, 4)
    eye, r = rays(m, uv)
    u, v = origin
    h, w = mask.shape
    patch = im[v : v + h, u : u + w]

    def plane(x, y=0, z=0, n=(1, 0, 0)):
        t = np.dot([x, y, z] - eye, n) / (r @ n)
        if not np.isfinite(t).all() or t.min() <= 0:
            raise ValueError("Cabin surface behind camera")
        return eye + r * t[..., None]

    def sample_at(source, p):
        return sample(blur(photos[source], 0.55), project(projection(source, x), p))

    # Longitudinal sections in metres, estimated from the headrests in
    # 29, 31, 32, 34 and 35. The shell and rear-view mirror have separate depths.
    rear = plane(-1.1)
    front = plane(-0.34)
    mirror = plane(0.53)
    glass = plane(0.53, 0, 1.03, (1, 0, 2))
    wide = abs(m[2, 1]) > 0.5
    panel = sample_at(main, front)
    lateral = np.abs(front[..., 1])
    head = expit(160 * (0.117 - abs(lateral - 0.36))) * expit(
        180 * (1.036 - front[..., 2])
    )
    head = np.maximum(
        head,
        expit(130 * (0.83 - front[..., 2])) * expit(120 * (0.23 - abs(lateral - 0.36))),
    )
    cabin = np.full_like(patch, [82, 92, 91])
    # Center headrest of the rear bench.
    inside = rectangle(rear[..., 1], rear[..., 2] - 0.81, 0.098, 0.077)
    cabin = mix(cabin, sample_at(32, rear), inside)
    cabin = mix(cabin, panel, head)
    if wide:
        cabin = mix(cabin, panel, expit(100 * (front[..., 1] + 0.265)))
    # Rear-view mirror and roof.
    mirror_mask = rectangle(mirror[..., 1], mirror[..., 2] - 1.025, 0.115, 0.064)
    top = expit(175 * (glass[..., 2] - 1.05))
    cabin = mix(cabin, sample_at(main, glass), top)
    # Register the two edges separately. On a wide view the source wheel
    # masks the lower B pillar, so extend the visible trim down the fitted line.
    sign = -side(f)
    U, V = uv.transpose(2, 0, 1)
    b_edge = edge(m, b_line, sign, V)
    a_edge = edge(m, a_line, sign, V)
    q = project(projection(i, x), glass)

    def lookup(param, pos, extrapolate=False):
        vr = q[..., 1]
        if extrapolate:
            vr = np.minimum(
                vr, project(projection(i, x), np.array([-0.16, 0.72 * sign, 0.876]))[1]
            )
        return sample(
            blur(photos[i], 0.68),
            np.dstack([U - pos + edge(projection(i, x), param, sign, vr), vr]),
        )

    trim_a = lookup(a_line, a_edge)
    trim_b = lookup(b_line, b_edge, wide)

    from_b = (U - b_edge) * sign
    from_a = (a_edge - U) * sign
    sky = mix(trim_b, trim_a, expit((from_b - from_a) * 0.86))
    sky = mix(
        sky,
        np.full_like(sky, [181, 181, 181]),
        expit(from_b - 3) * expit(from_a - 6),
    )
    sky = mix(sky, np.full_like(sky, [70, 70, 70]), expit((-from_b - 10) * 0.65))
    cabin = mix(cabin, sky, expit((from_b + 16) * 1.7))
    cabin = mix(cabin, sample_at(main, mirror), mirror_mask)
    low = expit(220 * (mirror[..., 2] - 0.786))
    weight = (
        mask
        * low
        * expit((0.608 - abs(glass[..., 1])) * 165)
        * expit(180 * (1.099 - glass[..., 2]))
    )
    # Draw the steering wheel last, in front of the door and seats.
    beta = wheel[4]
    rim_plane = plane(*wheel[:3], (np.cos(beta), 0, -np.sin(beta)))
    rim = cockpit.wheel_mask(wheel, m, uv, x[0])
    rim_rgb = sample_at(steering, rim_plane)
    cabin = mix(cabin, rim_rgb, np.minimum(1, rim * 1.35))
    disagreement = blur(abs(cabin - patch).mean(2), 1.8)
    confidence = 0.80 * np.exp(-((disagreement / 16) ** 2))
    confidence = np.maximum(confidence, 0.85 * rim)
    if wide:
        near = expit((from_b + 15) * 0.6) * expit((from_a + 8) * 0.6)
        confidence = np.maximum(
            confidence, 0.92 * near * expit((1.028 - mirror[..., 2]) * 150)
        )
    # Lower confidence outside the modelled surfaces.
    known = np.maximum.reduce(
        [head, inside, mirror_mask, rim, top, expit((from_b + 11) * 0.6)]
    )
    if not wide:
        confidence *= 0.3 + 0.7 * known
    weight *= confidence
    patch[:] = mix(patch, cabin, weight)
    return {
        "windshield_origin": origin,
        "windshield_weight": weight,
        "windshield_sources": SOURCES,
        "windshield_pillars": np.stack([a_line, b_line]),
        "windshield_wheel": wheel,
    }
