"""Validate the cabin sweep on training views with a shared mesh and cameras."""

import argparse
import json
from pathlib import Path

import cv2
import numpy as np
from cpu_bundle import projection
from glazing_sweep import (
    REGION,
    TRAIN,
    correction,
    estimate,
    observations,
    region,
    sources,
)
from PIL import Image
from rear_pane import loss


def audit(root, cache):
    cv2.ocl.setUseOpenCL(False)
    cv2.setNumThreads(3)
    rig = json.loads((root / "render/component-rig.json").read_text())["bundle"]
    x = np.r_[rig["parameters"], np.ravel(rig["camera_corrections"])]
    with np.load(root / "render/metric-hull.npz") as mesh:
        body, faces = mesh["vertices"], mesh["faces"]

    def read(folder, i):
        if i not in TRAIN:
            raise ValueError("Only training images are permitted")
        with Image.open(cache / folder / f"spin-{i:02}.jpg") as im:
            return np.asarray(im.convert("RGB"))

    photos = {i: read("high-res", i) for i in TRAIN}
    rows = []
    # Only directions with a distinct, available opposite image and
    # two distinct adjacent training cameras on this turntable.
    for f in [2, 8, 11, 17, 20, 26, 29, 35]:
        m = projection(f, x)
        crop, uv, depth, mask = region(m, body, faces)
        fetch, pitch = observations(f, x, m, photos, uv, depth)
        a, b, opposite = fetch(0)
        prior = 0.68 * opposite + 0.16 * (a + b)
        rgb, _, spread, peak = estimate(fetch, prior)
        delta, _ = correction(prior, rgb, spread, peak, mask, pitch)
        target = read("references", f)[REGION][crop].astype("f")
        values = []
        for candidate in (prior, prior + delta):
            error, mae = loss(target, candidate.round().clip(0, 255), mask)
            values.append([1 - error, mae])
        rows.append(values)
        print(f, sources(f), np.round(values, 6).tolist())
    result = np.asarray(rows)
    if not np.isfinite(result).all():
        raise ValueError("Invalid training scores")
    print("mean SSIM and MAE before / after", result.mean(0))
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--current", type=Path, required=True)
    parser.add_argument("--cache-dir", type=Path, required=True)
    args = parser.parse_args()
    audit(args.current, args.cache_dir)
