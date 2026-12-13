"""Reconstruct one training direction at a time without its end-panel texture."""

import argparse
import json
from pathlib import Path

import cv2
import end_surface
import numpy as np
from cpu_bundle import projection
from fascia_depth import estimate, sources
from novel_view import axis_distance
from PIL import Image
from refine_photometric import TRAIN
from skimage.metrics import structural_similarity


def metrics(target, rgb, mask):
    _, local = structural_similarity(
        target,
        rgb.round().clip(0, 255),
        channel_axis=2,
        gaussian_weights=True,
        use_sample_covariance=False,
        data_range=255,
        full=True,
    )
    return [
        np.average(local.mean(2), weights=mask),
        np.average(abs(rgb - target).mean(2), weights=mask),
    ]


def audit(root, cache):
    cv2.ocl.setUseOpenCL(False)
    cv2.setNumThreads(3)
    rig = json.loads((root / "render/component-rig.json").read_text())["bundle"]
    x = np.r_[rig["parameters"], np.ravel(rig["camera_corrections"])]
    with np.load(root / "render/metric-hull.npz") as mesh:
        body = mesh["vertices"]

    def read(folder, i):
        if i not in TRAIN:
            raise ValueError("Only training images are permitted")
        with Image.open(cache / folder / f"spin-{i:02}.jpg") as im:
            return np.asarray(im.convert("RGB"))

    photos = {i: read("high-res", i) for i in TRAIN}
    rows = []
    for f in TRAIN:
        if abs(axis_distance(f)) > 5:
            continue
        sign = 1 if projection(f, x)[2, 0] < 0 else -1
        ids = [i for i in end_surface.arc(sign, x) if i != f]
        others = {i: photo for i, photo in photos.items() if i != f}
        plane = end_surface.fit(end_surface.prior(body, sign), sign, ids, x, others)
        area, mask, before, *_ = estimate(f, x, others, plane, weighted=False)
        _, _, after, *_ = estimate(f, x, others, plane)
        ref = read("references", f)[area].astype("f")
        row = [metrics(ref, p, mask) for p in (before, after)]
        print(f, sources(f), np.round(row, 6).tolist(), flush=True)
        rows.append(row)
    scores = np.array(rows)
    if scores.shape != (14, 2, 2) or not np.isfinite(scores).all():
        raise ValueError("Invalid training scores")
    print("mean SSIM and MAE, uniform footprint / projected area", scores.mean(0))
    print("SSIM improvements", sum(scores[:, 1, 0] > scores[:, 0, 0]))
    return scores


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--current", type=Path, required=True)
    parser.add_argument("--cache-dir", type=Path, required=True)
    args = parser.parse_args()
    audit(args.current, args.cache_dir)
