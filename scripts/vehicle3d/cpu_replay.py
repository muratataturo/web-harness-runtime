"""Repeat only the reflected texture pass on a completed pre-reflection run."""

import argparse
import json
import shutil
from pathlib import Path

import cv2
import numpy as np
from cpu_study import control
from framing import texture_mask
from part_study import checked, render_models, save, score
from PIL import Image
from refine_photometric import TEST, TRAIN, verify_renders
from stereo_views import digest


def validate(request, checks, records, bundle):
    if (
        request.get("showcase")
        or request["source_frames"] != TRAIN + ["input"]
        or request["derived"] != checks["derived"]
        or [row["frame"] for row in records] != TEST
        or bundle["training_frames"] != TRAIN
        or not bundle["detail_fit"]["best_step"]
    ):
        raise ValueError("Expected a completed CPU detail run")
    for row in records:
        entry = request["derived"][str(row["frame"])]
        if any(
            row[key] != entry[key]
            for key in ("surface_sha256", "rig_sha256", "base_sha256")
        ):
            raise ValueError("Mismatched surface, rig or prior texture")


def build(base, out, cache):
    from cpu_detail import reflected

    render, views = base / "render", base / "stereo"
    request = json.loads((render / "projective-request.json").read_text())
    # Read the pre-scoring records. Never load reference images or scores here.
    records = json.loads((views / "records.json").read_text())
    meta = json.loads((render / "component-rig.json").read_text())["bundle"]
    validate(request, verify_renders(render, cache), records, meta)
    cv2.setNumThreads(4)
    cv2.ocl.setUseOpenCL(False)
    out.mkdir(parents=True, exist_ok=False)
    target, stereo = out / "render", out / "stereo"
    target.mkdir()
    stereo.mkdir()
    for name, key in [("support.npz", "mesh"), ("projection-cameras.json", "cameras")]:
        shutil.copyfile(render / name, target / name)
        request[key] = str(target / name)
    for name in ["component-rig.json", "metric-hull.npz", "contact-shadow.png"] + [
        r["file"] for r in meta["rims"].values()
    ]:
        shutil.copyfile(render / name, target / name)
    with np.load(target / "metric-hull.npz") as a:
        body, faces = a["vertices"], a["faces"]
    x = np.r_[meta["parameters"], np.ravel(meta["camera_corrections"])]
    photos = {
        i: np.asarray(
            Image.open(cache / "high-res" / f"spin-{i:02}.jpg").convert("RGB")
        )
        for i in TRAIN
    }
    for row in records:
        f = row["frame"]
        entry = request["derived"][str(f)]
        name = f"frame-{f:02}.png"
        for file, key in [
            (f"depth-{f:02}.npz", "depth_sha256"),
            (f"prior-{f:02}.png", "base_sha256"),
        ]:
            shutil.copyfile(checked(views / file, row[key]), stereo / file)
        rgb = np.asarray(
            Image.open(checked(views / name, row["render_sha256"])).convert("RGB")
        )
        projector = target / f"derived-{f:02}.png"
        if not np.array_equal(
            rgb, np.asarray(Image.open(render / projector.name).convert("RGB"))
        ):
            raise ValueError("Texture differs from cached projection")
        surface = f"surface-{f:02}.npz"
        with np.load(checked(views / surface, row["surface_sha256"])) as a:
            layers = dict(a)
        if "detail_weight" not in layers or any(
            k.startswith("reflected_") for k in layers
        ):
            raise ValueError("Missing detail or already reflected")
        pred = rgb.astype("f")
        layers.update(reflected(pred, f, x, body, faces, photos))
        np.savez_compressed(stereo / surface, **layers)
        img = Image.fromarray(pred.round().clip(0, 255).astype("uint8"))
        img.save(stereo / name)
        img.putalpha(Image.fromarray(texture_mask(img).astype("uint8") * 255))
        img.save(projector)
        entry.update(sha256=digest(projector), surface_sha256=digest(stereo / surface))
        row.update(
            render_sha256=digest(stereo / name), surface_sha256=entry["surface_sha256"]
        )
    save(target / "projective-request.json", request)
    save(stereo / "records.json", records)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ["previous", "output", "cache-dir", "blender"]:
        parser.add_argument("--" + opt, type=Path, required=True)
    args = parser.parse_args()
    out = args.output.resolve()
    build(args.previous, out, args.cache_dir)
    render_models(args.blender, args.cache_dir, out)
    control(args.cache_dir, out, args.blender)
    raise SystemExit(score(args.cache_dir, args.previous / "render", out))
