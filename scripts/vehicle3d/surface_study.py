"""Build a separate Blender study of the body and tire projection surfaces."""

import argparse
import hashlib
import json
import os
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

import bumper_curve
import cv2
import door_surface
import end_surface
import numpy as np
import roof_surface
import tire_projection
from cpu_capture import turning_pose
from PIL import Image
from refine_photometric import TEST, TRAIN, verify_renders


def quads(points, valid):
    """Keep grid cells only when all four corners belong to the panel."""
    rows, cols = valid.shape
    if points.shape != (rows, cols, 3) or not np.isfinite(points).all():
        raise ValueError("Invalid panel grid")
    index = np.arange(valid.size).reshape(valid.shape)
    cells = index[:-1, :-1].ravel()[:, None] + [0, 1, cols + 1, cols]
    faces = cells[valid.ravel()[cells].all(axis=1)]
    if not len(faces):
        raise ValueError("No visible panel cells")
    used, inv = np.unique(faces.ravel(), return_inverse=True)
    return points.reshape(-1, 3)[used], inv.reshape(-1, 4)


def roof_mesh(cloud):
    # Restore grid indices after removal of low samples. Keep every fourth
    # row and column for inspection. Do not bridge gaps in the support.
    col = np.rint((cloud[:, 0] + 2.03) / 0.0025).astype(int)
    row = np.rint(cloud[:, 1] / 0.0025).astype(int) + 306
    pts = np.zeros((613, 1292, 3), "f")
    pts[row, col] = cloud
    pts = pts[::4, ::4]
    return quads(pts, pts[..., 2] > 1.085)


def doors(x, profile, offset):
    surface = door_surface.initial(x, profile)
    if offset.shape != surface.shape[:2] or not (abs(offset) <= 0.045001).all():
        raise ValueError("Unexpected profile adjustment")
    surface[..., 1] += offset
    pts = surface[::3, ::3]
    along, _, z = pts.transpose(2, 0, 1)
    valid = (
        (z > -0.073)
        & (z < 0.733)
        & (abs(along) < 1.52)
        & (np.hypot(abs(along) - x[4], z) > 0.425)
    )
    return quads(pts, valid)


def end_mesh(position, sign):
    y, z = end_surface.panel_grid()
    if (
        position.shape != y.shape
        or not ((position * sign > 1.4) & (position * sign < 2.33)).all()
    ):
        raise ValueError("Invalid end surface")
    valid = (
        (sign * position > 1.86)
        & (z > -0.048)
        & (z < (0.63 if sign > 0 else 0.744))
        & (abs(y) < 0.825)
    )
    points, faces = quads(np.stack([position, y, z], -1)[::2, ::2], valid[::2, ::2])
    return points, faces[:, ::sign]


def curve_mesh(radius, end):
    """Join two halves without a doubled centreline. Omit unsupported extremes."""
    axis, ray = bumper_curve.cylinder(end)
    if (
        radius.shape != axis.shape[:2]
        or not ((radius >= 0.5) & (radius <= 1.201)).all()
    ):
        raise ValueError("Invalid bumper radii")
    half = (axis + radius[..., None] * ray)[::2, :225:2]
    ring = np.concatenate([half[:, :0:-1] * [1, -1, 1], half], axis=1)
    x, _, z = ring.transpose(2, 0, 1)
    points, faces = quads(ring, (end * x > 1.65) & (z >= -0.09) & (z <= 0.56))
    return points, faces[:, ::end]


def tire_mesh(x, axle, sign):
    """Join the last angular segment back to the first at the tread seam."""
    ring = tire_projection.tire(x, axle, sign)[:, :-1]
    indices = np.arange(ring.shape[0] * ring.shape[1]).reshape(ring.shape[:2])
    following = np.roll(indices, -1, axis=1)
    cells = np.stack([indices[:-1], following[:-1], following[1:], indices[1:]], -1)
    return ring.reshape(-1, 3), cells.reshape(-1, 4)[:, ::-sign]


def build(current, cache):
    cv2.setNumThreads(2)
    cv2.ocl.setUseOpenCL(False)
    render = current / "render"
    checks = verify_renders(render, cache)
    params = json.loads((render / "component-rig.json").read_text())["bundle"]
    x = np.r_[params["parameters"], np.ravel(params["camera_corrections"])]
    photos = {
        i: np.asarray(
            Image.open(cache / "high-res" / f"spin-{i:02}.jpg").convert("RGB")
        )
        for i in TRAIN
    }
    cloud, errors = roof_surface.calibrate(photos, x, cache)
    offset = None
    panels = {}
    tire_views = set()
    curves = {}
    curve_views = set()
    for f in TEST:
        archive = current / "stereo" / f"surface-{f:02}.npz"
        if (
            hashlib.sha256(archive.read_bytes()).hexdigest()
            != checks["derived"][str(f)]["surface_sha256"]
        ):
            raise ValueError("Changed projection data")
        with np.load(archive) as layer:
            if "curve_radius_m" in layer:
                end = 1 if turning_pose(f, x)[2, 0] < 0 else -1
                radius = layer["curve_radius_m"]
                if layer["curve_end"] != end or not np.array_equal(
                    curves.setdefault(end, radius), radius
                ):
                    raise ValueError("Inconsistent bumper surface")
                curve_views.add(f)
            if "tire_inputs" in layer:
                tire_views.add(f)
            if f in (3, 21) and "end_position_m" in layer:
                name, sign = ("front", 1) if f == 3 else ("rear", -1)
                panels[name], panels[name + "_faces"] = end_mesh(
                    layer["end_position_m"], sign
                )
            if f in (12, 30):
                d = layer["door_relief_m"]
                if offset is not None and not np.array_equal(d, offset):
                    raise ValueError("Different relief on the two sides")
                offset = d
            elif f in (15, 21, 33):
                line = roof_surface.profile(turning_pose(f, x), cloud)
                if not np.allclose(
                    layer["roof_profile_px"], line, atol=0.001, rtol=0
                ) or not np.allclose(
                    layer["roof_residuals_px"], errors, atol=0.001, rtol=0
                ):
                    raise ValueError("Reconstructed roof differs from the projection")
    a, b = roof_mesh(cloud)
    c, d = doors(x, params["panel_profile_m"], offset)
    if panels and len(panels) != 4:
        raise ValueError("Incomplete end surfaces")
    if curve_views:
        if curve_views != set(TEST) or set(curves) != {-1, 1}:
            raise ValueError("Incomplete bumper surfaces")
        for name, end in [("curve_front", 1), ("curve_rear", -1)]:
            panels[name], panels[name + "_faces"] = curve_mesh(curves[end], end)
    if tire_views:
        if tire_views != {9, 12, 15, 18, 30, 33, 36}:
            raise ValueError("Incomplete tire projections")
        for end, axle in [("front", 1), ("rear", -1)]:
            for side, sign in [("L", 1), ("R", -1)]:
                name = f"tire_{end}_{side}"
                panels[name], panels[name + "_faces"] = tire_mesh(x, axle, sign)
    return {**panels, "roof": a, "roof_faces": b, "flank": c, "flank_faces": d}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ["current", "cache-dir", "blender"]:
        parser.add_argument("--" + opt, type=Path, required=True)
    args = parser.parse_args()
    root = args.current.resolve()
    source = root / "render" / "bodywork.blend"
    target = root / "surface-study.blend"
    if not source.is_file() or target.exists() or target.with_suffix(".webp").exists():
        raise ValueError("Expected a fixed-colour model and a new study path")
    with TemporaryDirectory() as folder:
        path = Path(folder) / "panels.npz"
        np.savez(path, **build(root, args.cache_dir))
        subprocess.run(
            [
                args.blender,
                "--background",
                "--disable-autoexec",
                source,
                "--python-exit-code",
                "1",
                "--threads",
                "4",
                "--python",
                Path(__file__).with_name("show_surfaces.py"),
            ],
            env=dict(os.environ, VEHICLE_PANELS=str(path)),
            check=True,
        )


if __name__ == "__main__":
    main()
