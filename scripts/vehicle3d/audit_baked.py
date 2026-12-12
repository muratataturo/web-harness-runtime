"""Independent check of the vertex-coloured body with fixed materials."""

import argparse
import json
import os
import subprocess
from pathlib import Path

import numpy as np
from cpu_bundle import projection
from cpu_capture import turning_pose
from image_metrics import aggregate, compare_images
from part_study import save
from PIL import Image
from quality import TARGET, passes
from reconstruction import foreground
from refine_photometric import TEST
from stereo_views import digest


def poses(bundle):
    x = np.r_[bundle["parameters"], np.ravel(bundle["camera_corrections"])]
    result = {}
    for f in TEST:
        matrix = turning_pose(f, x) if bundle.get("turning_pose") else projection(f, x)
        cx, cy = matrix[:2, :3] @ matrix[2, :3]
        K = np.array([[x[0], 0, cx], [0, x[0], cy], [0, 0, 1]])
        extrinsics = np.linalg.solve(K, matrix)
        if not np.allclose(
            extrinsics[:, :3] @ extrinsics[:, :3].T, np.eye(3), atol=1e-8
        ):
            raise ValueError("Invalid camera pose")
        result[str(f)] = dict(focal=x[0], cx=cx, cy=cy, extrinsics=extrinsics.tolist())
    return result


def render(out, blender):
    folder = out / "baked"
    folder.mkdir(exist_ok=False)
    bundle = json.loads((out / "render/component-rig.json").read_text())["bundle"]
    save(folder / "poses.json", poses(bundle))
    subprocess.run(
        [
            blender,
            "--background",
            "--factory-startup",
            "--disable-autoexec",
            out / "render/bodywork.blend",
            "--python-exit-code",
            "1",
            "--threads",
            "8",
            "--python",
            Path(__file__).with_name("render_baked.py").resolve(),
        ],
        env=dict(os.environ, VEHICLE3D_OUT=str(folder.resolve())),
        check=True,
    )


def evaluate(out, cache):
    folder = out / "baked"
    check = json.loads((folder / "checks.json").read_text())
    bundle = json.loads((out / "render/component-rig.json").read_text())["bundle"]
    if (
        check["model"] != digest(out / "render/bodywork.blend")
        or check["device"] != "CPU"
        or check["poses"] != digest(folder / "poses.json")
        or json.loads((folder / "poses.json").read_text()) != poses(bundle)
        or set(check["frames"]) != set(map(str, TEST))
    ):
        raise ValueError("Stale baked model or pose")
    rows = []
    for f in TEST:
        file = folder / f"frame-{f:02}.png"
        if check["frames"][str(f)] != digest(file):
            raise ValueError("Stale baked render")
        ref = cache / "references" / f"spin-{f:02}.jpg"
        photo = Image.open(ref).convert("RGB")
        bg = Image.new("RGBA", photo.size, "white")
        im = Image.open(file).convert("RGBA")
        if im.size != photo.size:
            raise ValueError("Invalid resolution")
        bg.alpha_composite(im)
        metrics = compare_images(
            np.array(photo), np.array(bg.convert("RGB")), foreground(photo)
        )
        rows.append(
            dict(
                frame=f,
                source_sha256=digest(ref),
                render_sha256=digest(file),
                metrics=metrics,
                passed=passes(metrics["reference_roi"]),
            )
        )
    return dict(
        model_sha256=check["model"],
        pose_sha256=check["poses"],
        target=TARGET,
        rows=rows,
        aggregate=aggregate([r["metrics"] for r in rows]),
        views_passing=sum(r["passed"] for r in rows),
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ("output", "cache-dir", "blender"):
        parser.add_argument("--" + opt, type=Path, required=True)
    args = parser.parse_args()
    render(args.output.resolve(), args.blender)
    report = evaluate(args.output, args.cache_dir)
    save(args.output / "baked/metrics.json", report)
    print(report["aggregate"]["reference_roi"])
    raise SystemExit(0 if report["views_passing"] == len(TEST) else 2)
