"""Post-scoring only: partition SSIM windows by approximate projected parts."""

import argparse
import hashlib
import json
from pathlib import Path

import cv2
import numpy as np
from compare_runs import breakdown, read_scores
from cpu_capture import turning_pose
from panel_report import plate
from part_geometry import grid, project, rays, side
from perimeter import REGION, surface
from refine_photometric import TEST


def sectors(f, x, body, faces, layers):
    """Use axle coordinates. Wheel and mirror footprints take precedence."""
    m = turning_pose(f, x)
    s = side(f)
    dep, support = surface(m, body, faces)
    o, r = rays(m, grid(REGION[1].start, REGION[0].start, *dep.shape[::-1]))
    X, Y, Z = (o + dep[..., None] * r).transpose(2, 0, 1)
    mask = np.zeros((652, 1160), "uint8")
    part = mask[REGION]
    valid = support > 0.2
    part[valid] = 1
    part[valid & (Y * s > 0.55) & (np.abs(X) < 1.85)] = 2
    part[valid & (Z > 0.708)] = 3
    part[valid & (Z > 1.075)] = 4
    part[valid & (Z < -0.166)] = 7
    for axle in (-1, 1):
        pts = np.array(
            [
                [
                    axle * x[4] + 0.35 * np.cos(t),
                    s * (x[5] + x[6] * axle - y),
                    0.35 * np.sin(t),
                ]
                for y in (0, 0.205)
                for t in np.arange(0, 6.28, 0.08)
            ]
        )
        hull = cv2.convexHull(project(m, pts).astype("f"))
        cv2.fillConvexPoly(mask, hull.round().astype("i"), 5)
    for key in ["housing", "mirror"]:
        if key + "_origin" not in layers:
            continue
        u, v = layers[key + "_origin"]
        h, w = layers[key + "_weight"].shape
        if min(u, v) < 0 or u + w > 1160 or v + h > 652:
            raise ValueError("Invalid mirror region")
        mask[v : v + h, u : u + w] = 6
    return mask


def contributions(labels, local, score):
    if (
        labels.shape != local.shape
        or not labels.size
        or labels.min() < 0
        or labels.max() > 7
    ):
        raise ValueError("Invalid window labels")
    zone = labels.ravel()
    loss = np.bincount(zone, weights=(1 - local).ravel(), minlength=8) / local.size
    if not np.isfinite(loss).all() or abs(loss.sum() + score - 1) > 1e-9:
        raise ValueError("Regional sum differs from official SSIM")
    starts = np.r_[0, np.flatnonzero(np.diff(zone)) + 1]
    runs = np.stack((zone[starts], np.diff(np.r_[starts, len(zone)])), axis=-1).ravel()
    return loss.tolist(), runs.tolist()


def balance(labels, current, previous, delta):
    """Partition both signs using the same current sector for each SSIM centre."""
    if current.shape != previous.shape or labels.shape != current.shape:
        raise ValueError("Mismatched sector comparison")
    change = (current - previous).ravel()
    sides = (
        np.stack(
            [
                np.bincount(labels.ravel(), np.maximum(sign * change, 0), minlength=8)
                for sign in (1, -1)
            ]
        )
        / change.size
    )
    if (
        sides.shape != (2, 8)
        or not np.isfinite(sides).all()
        or abs(sides[0].sum() - sides[1].sum() - delta) > 1e-9
    ):
        raise ValueError("Sector changes do not reconcile to official SSIM")
    return sides.T.tolist()


def build(root, cache, previous=None):
    from refine_photometric import verify_renders

    cv2.ocl.setUseOpenCL(False)
    render = root / "render"
    checks = verify_renders(render, cache)
    expected = {}
    refs = cache / "references"
    scores = read_scores(render, refs, expected)
    if previous is not None:
        prior = read_scores(previous / "render", refs, expected)
    bundle = json.loads((render / "component-rig.json").read_text())["bundle"]
    x = np.r_[bundle["parameters"], np.ravel(bundle["camera_corrections"])]
    with np.load(render / "metric-hull.npz") as model:
        body, faces = model["vertices"], model["faces"]
    data = {}
    for f in TEST:
        key = f"{f:02}"
        roi = expected[key]
        l, t, r, b = roi
        score = scores[key]["ssim"]
        ref = plate(refs / f"spin-{key}.jpg")
        im = plate(render / f"frame-{key}.png")
        _, local, _ = breakdown(ref.crop(roi), im.crop(roi), score)
        file = root / f"stereo/surface-{key}.npz"
        if (
            hashlib.sha256(file.read_bytes()).hexdigest()
            != checks["derived"][str(f)]["surface_sha256"]
        ):
            raise ValueError("Changed sector geometry")
        with np.load(file) as layers:
            mask = sectors(f, x, body, faces, layers)
        labels = mask[t + 5 : b - 5, l + 5 : r - 5]
        loss, runs = contributions(labels, local, score)
        data[key] = {
            "roi": roi,
            "ssim": score,
            "psnr": scores[key]["psnr_db"],
            "parts": loss,
            "runs": runs,
        }
        if previous is not None:
            old = plate(previous / "render" / f"frame-{key}.png")
            baseline = prior[key]["ssim"]
            _, before, _ = breakdown(ref.crop(roi), old.crop(roi), baseline)
            data[key]["changes"] = balance(labels, local, before, score - baseline)
    template = Path(__file__).with_name("budget.html").read_text()
    (root / "budget.html").write_text(
        template.replace(
            "__DATA__", json.dumps(data, separators=(",", ":"), allow_nan=False)
        )
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--current", type=Path, required=True)
    parser.add_argument("--cache-dir", type=Path, required=True)
    parser.add_argument("--previous", type=Path)
    args = parser.parse_args()
    build(args.current, args.cache_dir, args.previous)
