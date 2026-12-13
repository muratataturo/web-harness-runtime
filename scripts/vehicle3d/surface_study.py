"""Build a separate Blender study of the roof and door projection surfaces."""

import argparse
import hashlib
import json
import os
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

import cv2
import door_surface
import numpy as np
import roof_surface
from cpu_capture import turning_pose
from PIL import Image
from refine_photometric import TRAIN, verify_renders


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
    for f in (12, 15, 21, 30, 33):
        archive = current / "stereo" / f"surface-{f:02}.npz"
        if (
            hashlib.sha256(archive.read_bytes()).hexdigest()
            != checks["derived"][str(f)]["surface_sha256"]
        ):
            raise ValueError("Changed projection data")
        with np.load(archive) as layer:
            if f in (12, 30):
                d = layer["door_relief_m"]
                if offset is not None and not np.array_equal(d, offset):
                    raise ValueError("Different relief on the two sides")
                offset = d
            else:
                line = roof_surface.profile(turning_pose(f, x), cloud)
                if not np.allclose(
                    layer["roof_profile_px"], line, atol=0.001, rtol=0
                ) or not np.allclose(
                    layer["roof_residuals_px"], errors, atol=0.001, rtol=0
                ):
                    raise ValueError("Reconstructed roof differs from the projection")
    a, b = roof_mesh(cloud)
    c, d = doors(x, params["panel_profile_m"], offset)
    return {"roof": a, "roof_faces": b, "flank": c, "flank_faces": d}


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
