"""Test how well depth predicts local structure using ten training centres only."""

import argparse
import json
from pathlib import Path

import cv2
import numpy as np
import source_stereo
import surface_registration as reg
from adaptive_detail import CENTRES
from audit_pairs import candidates, sources
from cpu_bundle import projection
from pair_confidence import coherence
from part_geometry import blur
from perimeter import REGION, surface
from PIL import Image
from refine_photometric import TRAIN, verify_renders
from scipy.stats import spearmanr


def measure(target, valid, projected, weights):
    """Compare only textured pixels, keeping the same projection across predictors."""
    score = coherence(target, projected)[0][valid]
    return np.array([spearmanr(weight[valid], score).statistic for weight in weights])


def audit(root, cache):
    cv2.ocl.setUseOpenCL(False)
    render = root / "render"
    verify_renders(render, cache)
    bundle = json.loads((render / "component-rig.json").read_text())["bundle"]
    if bundle["training_frames"] != TRAIN:
        raise ValueError("Unexpected calibration split")
    x = np.r_[bundle["parameters"], np.ravel(bundle["camera_corrections"])]
    with np.load(render / "metric-hull.npz") as hull:
        mesh = hull["vertices"], hull["faces"]

    def photo(folder, f):
        if f not in TRAIN:
            raise ValueError("Only training images may be used")
        with Image.open(cache / folder / f"spin-{f:02}.jpg") as image:
            return np.asarray(image.convert("RGB"))

    photos = {i: photo("high-res", i) for i in TRAIN}
    depths = reg.buffers(x, mesh)
    values = []
    for f in CENTRES:
        _, views = candidates(f, x, *mesh, {i: photos[i] for i in sources(f)})
        depth, mask = surface(projection(f, x), *mesh)
        base = blur(depth, 3)
        z = base + views.offsets_mm[0].astype("f") * 0.001
        shift = views.shifts_px[0]
        projected = np.stack(list(reg.project(f, x, depths, photos, z, shift)))
        initial = np.stack(
            [a[1] for a in reg.project(f, x, depths, photos, base, shift)]
        )
        paired = {
            p: source_stereo.fit_pair(x, depths, photos, *p)
            for p in source_stereo.pairs(f)
        }
        vis, match = np.stack(list(source_stereo.visibility(f, x, z, shift, paired)), 1)
        target = photo("references", f)[REGION].mean(2, dtype="f") - 128
        valid = (mask > 0.5) & (blur(abs(target - blur(target, 2)), 2) > 2.5)
        for i in (1, 2):
            weights = (projected[i, 1], initial[i], vis[i], match[i])
            values.append(measure(target, valid, projected[i, 0], weights))
        print(f, np.mean(values[-2:], axis=0).round(6), flush=True)
    if not np.isfinite(values).all():
        raise ValueError("Non-finite rank correlation")
    print(
        "Spearman mean (mesh, before offsets, stereo visibility, stereo support)",
        np.mean(values, axis=0).round(6),
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache-dir", type=Path, required=True)
    parser.add_argument("baseline", type=Path)
    args = parser.parse_args()
    audit(args.baseline, args.cache_dir)
