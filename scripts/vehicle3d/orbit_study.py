"""Rebuild an orbit from all 24 training directions, then render and score."""

import argparse
import json
import shutil
from pathlib import Path

import cv2
import numpy as np
from dense_motion import load_flow
from feature_tracks import frames
from framing import texture_mask
from glass_layers import GLASS, layers
from orbit_refinement import fit, match, synthesize
from part_geometry import LANDMARK_VIEWS, locate, metric_hull
from part_study import baseline, checked, render_models, save, score
from PIL import Image
from refine_photometric import TRAIN
from stereo_views import digest


def calibrate(cache, render, target):
    rig = json.loads((render / "component-rig.json").read_text())
    if "orbit_fit" in rig:
        raise ValueError("Expected the wheel-calibrated baseline")
    native = {i: cache / "references" / f"spin-{i:02}.jpg" for i in TRAIN}
    high = {i: cache / "high-res" / f"spin-{i:02}.jpg" for i in TRAIN}
    matches = match({i: cv2.imread(str(file), 0) for i, file in high.items()})
    gray = {i: cv2.imread(str(native[i]), 0) for i in LANDMARK_VIEWS}
    obs = {f: np.array([locate(gray, f, j) for j in (1, -1)]) for f in LANDMARK_VIEWS}
    params, meta = fit(
        matches,
        np.array(rig["parameters"]),
        {int(k): v for k, v in rig["elevation_deg"].items()},
        obs,
    )
    e = dict(zip(TRAIN, params[9:], strict=True))
    meta.update(
        training_frames=TRAIN,
        training_sha256=list(map(digest, native.values())),
        high_res_sha256=list(map(digest, high.values())),
        parameters=params[:9].tolist(),
        elevation_deg=e,
    )
    photos = {i: Image.open(path).convert("RGB") for i, path in native.items()}
    v, t = metric_hull(photos, params, e, full_orbit=True)
    hull = target / "metric-hull.npz"
    np.savez_compressed(hull, vertices=v, faces=t)
    rig.update(
        orbit_fit=meta,
        hull_sha256=digest(hull),
        base_rig_sha256=digest(render / "component-rig.json"),
    )
    save(target / "component-rig.json", rig)
    return params


def build(cache, render, stereo, out, raft):
    request, rows = baseline(cache, render, stereo)
    flow = load_flow(raft)
    out.mkdir(parents=True, exist_ok=False)
    target = out / "render"
    views = out / "stereo"
    target.mkdir()
    views.mkdir()
    params = calibrate(cache, render, target)
    rig_hash = digest(target / "component-rig.json")
    for name, key in [("support.npz", "mesh"), ("projection-cameras.json", "cameras")]:
        shutil.copyfile(render / name, target / name)
        request[key] = str(target / name)
    records = []
    for f, row in rows.items():
        print("Synthesizing", f, flush=True)
        name = f"frame-{f:02}.png"
        depth = f"depth-{f:02}.npz"
        shutil.copyfile(checked(stereo / depth, row["depth_sha256"]), views / depth)
        src = checked(stereo / name, row["render_sha256"])
        rgb = np.asarray(Image.open(src).convert("RGB"))
        file = target / f"derived-{f:02}.png"
        if not np.array_equal(
            rgb, np.asarray(Image.open(render / file.name).convert("RGB"))
        ):
            raise ValueError("Stale baseline projector")
        photos = {
            i: np.asarray(
                Image.open(cache / "high-res" / f"spin-{i:02}.jpg").convert("RGB")
            )
            for i in frames(f)[:4]
        }
        pred, z, shift = synthesize(f, rgb, photos, flow, params)
        if not np.isfinite(z).all() or np.min(z) <= 0:
            raise ValueError("Invalid surface depth")
        surface = views / f"surface-{f:02}.npz"
        np.savez_compressed(surface, depth=z, origin=[128, 64], shift=shift)
        img = Image.fromarray(pred)
        img.save(views / name)
        img.putalpha(Image.fromarray(texture_mask(img).astype("uint8") * 255))
        img.save(file)
        # Experimental glass decomposition is isolated from all scored textures.
        estimate, w, detail = layers(
            f, params, pred, [photos[i] for i in frames(f)[1:3]], shift
        )
        np.savez_compressed(views / f"glass-{f:02}.npz", **detail)
        variant = pred.copy()
        variant[GLASS] = np.rint(
            pred[GLASS] + 0.5 * w[:, :, None] * (estimate - pred[GLASS])
        ).clip(0, 255)
        Image.fromarray(variant).save(views / f"glass-{f:02}.png")
        metadata = dict(
            rig_sha256=rig_hash, surface_sha256=digest(surface), base_sha256=digest(src)
        )
        request["derived"][str(f)].update(sha256=digest(file), **metadata)
        record = {
            k: v
            for k, v in row.items()
            if k not in ("metrics", "passed", "reference_sha256")
        }
        record.update(render_sha256=digest(views / name), **metadata)
        records.append(record)
    save(target / "projective-request.json", request)
    save(views / "records.json", records)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ["cache-dir", "render", "stereo", "output", "raft", "blender"]:
        parser.add_argument("--" + opt, required=True, type=Path)
    args = parser.parse_args()
    output = args.output.resolve()
    build(args.cache_dir, args.render, args.stereo, output, args.raft)
    render_models(args.blender, args.cache_dir, output)
    raise SystemExit(score(args.cache_dir, args.render, output))
