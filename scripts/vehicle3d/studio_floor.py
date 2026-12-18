"""Calibrate the studio floor on the training cameras and cast wheel silhouettes."""

import cv2
import numpy as np
from cpu_bundle import TRAIN, projection
from cpu_capture import turning_pose
from part_geometry import blur, grid, project, rays, side

CROP = np.s_[282:430, 128:1024]
QUANTILES = (0.56, 0.65, 0.74)


def tire(eye, direction, x, sign, axle):
    """Intersect a finite cylinder by clipping its radial roots to the axle slab."""
    a = eye - [axle * x[4], sign * (x[5] + axle * x[6] - 0.109), 0]
    u, v, w = direction.transpose(2, 0, 1)
    A = u * u + w * w
    B = a[0] * u + a[2] * w
    C = a[0] ** 2 + a[2] ** 2 - 0.336**2
    D = B * B - A * C
    # The calibrated cameras look roughly horizontally at the car. Treat
    # parallel rays as a separate slab test to avoid divides by zero.
    safe = np.maximum(A, 1e-14)
    mid = -B / safe
    half = np.sqrt(np.maximum(0, D)) / safe
    parallel = abs(v) < 1e-12
    slope = np.where(parallel, 1, v)
    left = (-a[1] - 0.107) / slope
    right = (-a[1] + 0.107) / slope
    lo = np.where(parallel, -np.inf, np.minimum(left, right))
    hi = np.where(parallel, np.inf, np.maximum(left, right))
    hit = np.maximum(mid - half, lo) < np.minimum(mid + half, hi)
    return hit & (D > 0) & (mid - half > 0) & (~parallel | (abs(a[1]) < 0.107))


def geometry(f, x, fit):
    m = projection(f, x) if f in TRAIN else turning_pose(f, x)
    uv = grid(128, 282, 896, 148)
    eye, ray = rays(m, uv)
    near, far = [
        tire(eye, ray, x, s, 1) | tire(eye, ray, x, s, -1) for s in (side(f), -side(f))
    ]
    # Only open a gap between the wheels, below the projected sill.
    along = np.linspace(-1.1, 1.1, 220)
    lower = np.full_like(along, -0.154)
    if fit.get("accepted"):
        lower = np.interp(along, fit["sill_x_m"], fit["sill_z_m"])
    edge = project(m, np.stack([along, along * 0 + side(f) * 0.84, lower], 1))
    edge = edge[edge[:, 0].argsort()]
    u, v = uv.transpose(2, 0, 1)
    drop = v - np.interp(u, *edge.T)
    gap = (edge[0, 0] < u) & (u < edge[-1, 0]) & ~near & (drop > -0.5)
    return m, uv, eye, ray, drop, gap, near, far


def sample_grid(eye, ray, z):
    # The ROI may straddle the horizon. Only forward rays can reach the floor.
    depth = (z - eye[2]) / np.minimum(ray[:, :, 2], -1e-8)
    X, Y, _ = (eye + ray * depth[:, :, None]).transpose(2, 0, 1)
    inside = (abs(X) < 3.14) & (abs(Y) < 1.74)
    q = np.stack([X * 100 + 320, Y * 100 + 180], axis=2)
    return np.clip(q, -2, 650).astype("f"), inside


def projections(images, x, z):
    u, v = np.meshgrid(np.linspace(-3.2, 3.2, 641), np.linspace(-1.8, 1.8, 361))
    points = np.stack([u, v, np.full_like(v, z)], 2)
    return np.stack(
        [
            cv2.remap(
                images[f],
                project(projection(f, x), points).astype("f"),
                None,
                cv2.INTER_LINEAR,
                borderMode=cv2.BORDER_REPLICATE,
            )
            for f in TRAIN
        ]
    )


def maps(samples):
    return [blur(m, 1.5) for m in np.quantile(samples, QUANTILES, axis=0).astype("f")]


def calibrate(photos, x, fit):
    """Choose height and shadow quantile by predicting other training views."""
    if set(photos) != set(TRAIN):
        raise ValueError("Expected only the 24 training photos")
    gray = {f: np.asarray(im).mean(2).astype("f") for f, im in photos.items()}
    corners = np.array([[a, b, -0.15] for a in (-2.2, 2.2) for b in (-0.9, 0.9)])
    observations = []
    for f in TRAIN:
        m, uv, eye, ray, drop, gap, near, far = geometry(f, x, fit)
        below = uv[:, :, 1] > project(m, corners)[:, 1].max() + 3
        visible = ((gap & (drop > 2)) | below) & ~near & ~far
        observations.append((uv, eye, ray, visible, gray[f][CROP]))
    trials = []

    def evaluate(mm):
        z = -mm * 0.001
        stack = projections(gray, x, z)
        errors = []
        for fold in range(3):
            # Hold back eight of the 24 training photos when fitting this texture.
            fitted = maps(stack[np.arange(len(TRAIN)) % 3 != fold])
            for uv, eye, ray, visible, target in observations[fold::3]:
                q, inside = sample_grid(eye, ray, z)
                valid = visible & inside
                errors.append(
                    [
                        abs(cv2.remap(im, q, None, cv2.INTER_LINEAR) - target)[valid]
                        for im in fitted
                    ]
                )
        scores = np.mean(np.concatenate(errors, axis=1), axis=1)
        for quantile, score in zip(QUANTILES, scores, strict=True):
            trials.append({"height_mm": mm, "quantile": quantile, "mae": float(score)})

    for mm in range(320, 346, 5):
        evaluate(mm)
    best = min(trials, key=lambda r: r["mae"])
    for step in (-2, -1, 1, 2):
        evaluate(best["height_mm"] + step)
    best = min(trials, key=lambda r: r["mae"])
    z = -best["height_mm"] * 0.001
    shadow = maps(projections(gray, x, z))[QUANTILES.index(best["quantile"])]
    return shadow.round().clip(0, 255).astype("uint8"), {
        "z_m": z,
        "selected": best,
        "trials": trials,
    }


def composite(result, f, x, fit, body, shadow, z):
    m, uv, eye, ray, drop, gap, near, far = geometry(f, x, fit)
    q, _ = sample_grid(eye, ray, z)
    value = cv2.remap(shadow.astype("f"), q, None, cv2.INTER_LINEAR, borderValue=255)
    u, v = uv.transpose(2, 0, 1)
    vertices = project(m, body)
    edge = np.full(1160, 250.0, "f")
    np.maximum.at(edge, vertices[:, 0].round().astype("i"), vertices[:, 1])
    edge = cv2.dilate(edge[None], np.ones((1, 5), "uint8"))[0]
    open_floor = (v > edge[128:1024] + 2) & (v > 315) & ~near & ~far
    # The far tire can be seen through the gap below the car.
    value[far] = 11
    region = np.maximum(open_floor, np.clip((drop + 0.4) / 1.3, 0, 1) * gap).astype("f")
    weight = blur(region, 0.67)
    color = blur(value * region, 0.67) / np.maximum(weight, 1e-5)
    weight *= np.minimum(1, np.minimum(u - 128, 1023 - u) / 15) * np.minimum(
        1, (429 - v) / 12
    )
    patch = result[CROP]
    patch += weight[:, :, None] * (color[:, :, None] - patch)
    return weight


def receiver(x, cameras):
    """Transfer tire contacts into the photographic hull's SfM coordinates."""
    contacts = np.array(
        [
            [a * x[4], s * (x[5] + a * x[6] - 0.109), -0.345]
            for a in (-1, 1)
            for s in (-1, 1)
        ]
    )
    rows = []
    for i in TRAIN:
        c = cameras[str(i)]
        p = np.asarray(c["K"]) @ np.c_[c["R"], c["t"]]
        # Bundle pixel centers are integers, projectors use pixel corners.
        uv = project(projection(i, x), contacts) + 0.5
        rows.append(p[:2] - uv[..., None] * p[2])
    points = []
    for eq in np.concatenate(rows, axis=1):
        xyz, _, rank, _ = np.linalg.lstsq(eq[:, :3], -eq[:, 3], rcond=None)
        if rank != 3:
            raise ValueError("Degenerate studio camera rig")
        points.append(xyz)
    points = np.array(points)
    origin = points.mean(0)
    # Extend beyond the body to support faint shadows at grazing angles.
    length = (points[2:].mean(0) - origin) * 3.2
    width = (points[[1, 3]].mean(0) - origin) * 2.4
    if (
        not np.isfinite(points).all()
        or np.linalg.norm(np.cross(length, width)) <= 1e-12
    ):
        raise ValueError("Invalid studio plane")
    return np.array(
        [
            origin + a * length + s * width
            for a, s in [(-1, -1), (1, -1), (1, 1), (-1, 1)]
        ]
    )


def prepare_support(request, x):
    """Pad only the local copy of the projection mesh. Keep scoring poses frozen."""
    import json
    from pathlib import Path

    from framing import fit_camera

    if "receiver" in request:
        raise ValueError("Support already expanded")
    path = Path(request["mesh"])
    cameras = json.loads(Path(request["cameras"]).read_text())
    with np.load(path) as mesh:
        vertices, faces = mesh["vertices"], mesh["faces"]
    center = (vertices.max(0) + vertices.min(0)) * 0.5
    padded = center + 1.03 * (vertices - center)
    request["receiver"] = receiver(x, cameras).tolist()
    request["review"] = {k: fit_camera(padded, cameras[k]) for k in request["review"]}
    np.savez_compressed(path, vertices=padded, faces=faces)
