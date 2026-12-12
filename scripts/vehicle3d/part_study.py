"""Offline follow-up to a high-resolution run, keeping the score cameras fixed."""

import argparse
import json
import os
import shutil
import subprocess
from pathlib import Path

import cv2
import feature_tracks
import numpy as np
from framing import texture_mask
from multiscale import pair_files
from novel_view import MODEL_SHA256, load_model
from part_geometry import (
    LANDMARK_VIEWS,
    calibrate,
    fuse,
    hull_view,
    metric_hull,
    refine,
    windows,
)
from PIL import Image
from refine_photometric import TEST, TRAIN, evaluate, verify_renders
from stereo_views import digest
from stereo_views import evaluate as score_views

SCRIPTS = Path(__file__).resolve().parent


def save(path, data):
    path.write_text(json.dumps(data, indent=2, allow_nan=False) + "\n")


def checked(path, expected):
    if digest(path) != expected:
        raise ValueError(f"Stale input {path.name}")
    return path


def baseline(cache, render, stereo):
    previous = verify_renders(render, cache)
    request = json.loads((render / "projective-request.json").read_text())
    if (
        request.get("showcase")
        or request["source_frames"] != TRAIN + ["input"]
        or request["derived"] != previous["derived"]
        or sorted(f for f in request["render_frames"] if f != "input") != TEST
    ):
        raise ValueError("Expected the baseline validation scene")
    manifest = json.loads((stereo / "stereo-metrics.json").read_text())
    if [r["frame"] for r in manifest["rows"]] != TEST:
        raise ValueError("Incomplete baseline projections")
    original = {r["frame"]: r for r in manifest["rows"]}

    def reference(f):
        return cache / "references" / f"spin-{f:02}.jpg"

    for f, row in original.items():
        entry = previous["derived"][str(f)]
        feature_tracks.verify(cache, f, row, True)
        for key in (
            "source_frames",
            "model_sha256",
            "flow_sha256",
            "track_frames",
            "track_sha256",
            "high_res_sha256",
        ):
            if entry[key] != row[key]:
                raise ValueError(f"Stale training record for {f}")
        if not set(row["source_frames"]).issubset(TRAIN) or row["source_sha256"] != [
            digest(reference(i)) for i in row["source_frames"]
        ]:
            raise ValueError("Invalid baseline sources")
        if row["high_res_sha256"] != list(map(digest, pair_files(cache, f))):
            raise ValueError("High-resolution pair mismatch")
        if entry.get("rig_sha256") != row.get("rig_sha256"):
            raise ValueError("Mismatched component rig")
    return request, original


def build(cache, render, stereo, out, rife):
    session = load_model(rife)
    request, original = baseline(cache, render, stereo)

    def reference(f):
        return cache / "references" / f"spin-{f:02}.jpg"

    training = {f: Image.open(reference(f)).convert("RGB") for f in LANDMARK_VIEWS}
    images = {
        f: cv2.cvtColor(np.asarray(photo), cv2.COLOR_RGB2GRAY)
        for f, photo in training.items()
    }
    p, e, errors = calibrate(images)
    vertices, faces = metric_hull(training, p, e)
    params = {
        "training_frames": list(LANDMARK_VIEWS),
        "training_sha256": [digest(reference(f)) for f in LANDMARK_VIEWS],
        "parameters": p.tolist(),
        "elevation_deg": e,
        "wheel_errors_px": errors.tolist(),
        "windows": windows(),
    }
    out.mkdir(parents=True, exist_ok=False)
    target = out / "render"
    target.mkdir()
    views = out / "stereo"
    views.mkdir()
    rig = target / "component-rig.json"
    np.savez_compressed(target / "metric-hull.npz", vertices=vertices, faces=faces)
    params["hull_sha256"] = digest(target / "metric-hull.npz")
    params["rife_sha256"] = MODEL_SHA256
    save(rig, params)
    for name, key in [("support.npz", "mesh"), ("projection-cameras.json", "cameras")]:
        shutil.copyfile(render / name, target / name)
        request[key] = str(target / name)
    records = []
    for f, row in original.items():
        frame = f"frame-{f:02}.png"
        depth = f"depth-{f:02}.npz"
        shutil.copyfile(checked(stereo / depth, row["depth_sha256"]), views / depth)
        prior = np.asarray(
            Image.open(checked(stereo / frame, row["render_sha256"])).convert("RGB")
        )
        file = target / f"derived-{f:02}.png"
        if not np.array_equal(
            prior, np.asarray(Image.open(render / file.name).convert("RGB"))
        ):
            raise ValueError("Baseline projector mismatch")
        pair = {
            i: np.asarray(Image.open(path).convert("RGB"))
            for i, path in zip([f - 1, f % 36 + 1], pair_files(cache, f), strict=True)
        }
        rgb, z, weights = refine(f, prior, pair, p, e)
        proposal = hull_view(f, p, e, vertices, pair, session)
        rgb = fuse(f, prior, rgb, proposal)
        np.savez_compressed(views / f"cabin-{f:02}.npz", depth=z, confidence=weights)
        output = Image.fromarray(rgb)
        output.save(views / frame)
        output.putalpha(Image.fromarray((texture_mask(output) * 255).astype(np.uint8)))
        output.save(file)
        request["derived"][str(f)].update(sha256=digest(file), rig_sha256=digest(rig))
        record = {
            k: v
            for k, v in row.items()
            if k not in ("metrics", "passed", "reference_sha256")
        }
        record.update(
            base_sha256=row["render_sha256"],
            render_sha256=digest(views / frame),
            rig_sha256=digest(rig),
        )
        records.append(record)
    request["preview_numbers"] = []
    save(target / "projective-request.json", request)
    save(views / "records.json", records)


def score(cache, render, out):
    result = evaluate(cache, out / "render")
    before = evaluate(cache, render, write=False)
    views = out / "stereo"
    records = json.loads((views / "records.json").read_text())
    for row in records:
        checked(out / "render/component-rig.json", row["rig_sha256"])
    stereo = score_views(cache, views, records)
    save(views / "stereo-metrics.json", stereo)
    for a, b in zip(before["rows"], result["rows"], strict=True):
        if (
            a["frame"] != b["frame"]
            or a["source_sha256"] != b["source_sha256"]
            or a["metrics"]["reference_roi_xyxy"] != b["metrics"]["reference_roi_xyxy"]
        ):
            raise ValueError("Comparison needs identical scoring images and ROIs")
        m, n = [r["metrics"]["reference_roi"] for r in (a, b)]
        print(
            a["frame"],
            f"{n['ssim']:.6f} ({n['ssim'] - m['ssim']:+.6f}) {n['psnr_db']:.3f} dB ({n['psnr_db'] - m['psnr_db']:+.3f})",
        )
    print(result["status"], result["blind_test"]["reference_roi"])
    return 0 if result["accepted"] else 2


def render_models(blender, cache, output, *, parts=True):
    scripts = ["render_projective.py"]
    if parts:
        scripts.append("export_parts.py")
    for script in scripts:
        subprocess.run(
            [
                blender,
                "--background",
                "--factory-startup",
                "--python-exit-code",
                "1",
                "--threads",
                "8",
                "--python",
                SCRIPTS / script,
            ],
            env=dict(
                os.environ,
                VEHICLE3D_OUT=str(output / "render"),
                VEHICLE3D_CACHE=str(cache.resolve()),
            ),
            check=True,
        )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ["cache-dir", "render", "stereo", "output", "blender", "rife"]:
        parser.add_argument("--" + opt, required=True, type=Path)
    args = parser.parse_args()
    output = args.output.resolve()
    build(args.cache_dir, args.render, args.stereo, output, args.rife)
    render_models(args.blender, args.cache_dir, output)
    raise SystemExit(score(args.cache_dir, args.render, output))
