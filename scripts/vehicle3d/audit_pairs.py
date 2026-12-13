"""Compare visibility choices on ten internal views with a common training rig."""

import argparse
import json
from pathlib import Path

import cv2
import numpy as np
import pair_confidence as pc
import visibility_pairs as vp
from cpu_bundle import projection
from front_transfer import displacement
from glazing_sweep import sources
from image_metrics import compare_images
from orbit_refinement import project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid, rays
from perimeter import REGION, surface
from PIL import Image
from reconstruction import foreground
from refine_photometric import TRAIN

# Keep only centres with three distinct training sources, including the reflection.
CENTRES = (2, 5, 8, 11, 17, 20, 23, 26, 29, 35)


def warp(rgb, shift):
    return cv2.remap(
        rgb,
        grid(0, 0, *rgb.shape[1::-1]) + shift,
        None,
        cv2.INTER_LINEAR,
        borderMode=cv2.BORDER_REPLICATE,
    )


def candidates(f, x, body, faces, photos):
    ids = sources(f)
    if f not in CENTRES or f in ids or set(photos) != set(ids):
        raise ValueError("Expected three training photographs excluding the centre")
    m = projection(f, x)
    z, _ = surface(m, body, faces)
    uv = grid(140, 70, *z.shape[::-1])
    eye, ray = rays(m, uv)
    mats = [projection(i, x) for i in ids]
    mats[2] = mats[2] @ np.diag([1, -1, 1, 1])
    maps = [rays_to(m, other, uv) for other in mats]
    images = [photos[i] for i in ids]
    tex = [blur(t, 0.72) for t in images]
    # The two neighbours bracket the centre at distances of one and two steps.
    a, b = [
        sample(t, project_ray(j, z)) for t, j in zip(tex[:2], maps[:2], strict=True)
    ]
    near, far = (a, b) if (f - ids[0]) % 36 == 1 else (b, a)
    v = displacement(near, far, 8)
    w = displacement(far, near, 8)
    patch = ((2 * warp(near, -v / 3) + warp(far, -w * 2 / 3)) / 3).round().clip(0, 255)
    side = vp.paint_mask(eye + ray * z[..., None])
    base, off, wt = vp.search(patch, images, maps, z, z)

    def correct(depth, weight):
        values = []
        shifts = []
        for i, indices in enumerate(vp.PAIRS):
            left, right = [
                sample(tex[k], project_ray(maps[k], depth[i])) for k in indices
            ]
            delta, shift = vp.transfer(patch, left, right, weight[i])
            values.append(delta)
            shifts.append(shift)
        return patch + (0.36 * np.sum(values, 0) * (1 - side[..., None])).clip(
            -17, 17
        ), np.asarray(shifts)

    uniform = np.full_like(wt, 1 / 3)
    paired, shifts = correct(base + off, wt)
    pairs = pc.aligned_pairs(
        vp.PAIRS, tex, maps, base, (off * 1000).round().astype("int16"), shifts
    )
    proposed = pc.proposal(patch, pairs, side)
    height = (eye + ray * z[..., None])[..., 2]
    result, _ = pc.refine(patch, paired.round().clip(0, 255), proposed, height, shifts)
    return [
        patch,
        correct(np.stack([z] * 3), uniform)[0],
        correct(base + off, uniform)[0],
        paired,
        result,
    ]


def assess(p, ref, fg):
    out = np.full_like(ref, 255)
    out[REGION] = p.round().clip(0, 255)
    row = compare_images(ref, out, fg)["reference_roi"]
    return [row["ssim"], row["psnr_db"]]


def audit(root, cache):
    cv2.ocl.setUseOpenCL(False)
    cv2.setNumThreads(3)
    rig = json.loads((root / "render/component-rig.json").read_text())["bundle"]
    if rig["training_frames"] != TRAIN:
        raise ValueError("Different training split")
    x = np.r_[rig["parameters"], np.ravel(rig["camera_corrections"])]
    with np.load(root / "render/metric-hull.npz") as mesh:
        body, faces = mesh["vertices"], mesh["faces"]

    def read(folder, i):
        if i not in TRAIN:
            raise ValueError("Expected a training photo")
        with Image.open(cache / folder / f"spin-{i:02}.jpg") as im:
            return np.asarray(im.convert("RGB"))

    rows = []
    for f in CENTRES:
        photos = {i: read("high-res", i) for i in sources(f)}
        results = candidates(f, x, body, faces, photos)
        ref = read("references", f)
        fg = foreground(Image.fromarray(ref))
        metrics = np.array([assess(p, ref, fg) for p in results])
        print(f, sources(f), metrics.round(6).tolist(), flush=True)
        rows.append(metrics)
    scores = np.stack(rows)
    if not np.isfinite(scores).all():
        raise ValueError("Invalid training metrics")
    print(
        "Mean SSIM and PSNR for prior, fixed, uniform, weighted and refined",
        scores.mean(0),
    )
    print("Higher than fixed", (scores > scores[:, 1:2]).sum(0))
    print("Refined above weighted", (scores[:, 4] > scores[:, 3]).sum(0))
    return scores


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--current", type=Path, required=True)
    parser.add_argument("--cache-dir", type=Path, required=True)
    args = parser.parse_args()
    audit(args.current, args.cache_dir)
