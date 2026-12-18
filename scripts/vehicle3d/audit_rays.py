"""Post-scoring diagnostics. Compare completed Blender runs without exporting any maps."""

import argparse
import json
from pathlib import Path

import cv2
import numpy as np
from compare_runs import breakdown, read_scores
from panel_report import plate
from refine_photometric import TEST


def check_inputs(renders, refs):
    if len(renders) < 2 or len(set(renders)) != len(renders):
        raise ValueError("Expected a baseline and distinct trials")
    boxes = {}
    tables = []
    for render in renders:
        for name in (
            "metric-hull.npz",
            "projection-cameras.json",
            "support.npz",
            "component-rig.json",
        ):
            if (render / name).read_bytes() != (renders[0] / name).read_bytes():
                raise ValueError(f"Geometry or camera changed: {name}")
        rows = json.loads((render / "refinement-metrics.json").read_text())["rows"][1:]
        if [r["frame"] for r in rows] != TEST or any(
            r["clipped_projection_pixels"] or r["missing_foreground_pixels"]
            for r in rows
        ):
            raise ValueError("Incomplete frames or clipped projection")
        tables.append(read_scores(render, refs, boxes))
    return tables, boxes


def by_degree(reference, prediction, score):
    """Split 1-SSIM into brightness and orthogonal components of local RGB error."""
    # QR orthogonalizes the monomials under the 11-tap Gaussian measure.
    x = np.arange(-5, 6, dtype=float)
    root = np.sqrt(cv2.getGaussianKernel(11, 1.5).ravel())
    basis, _ = np.linalg.qr(root[:, None] * np.vander(x, 5, increasing=True))
    kernels = (root[:, None] * basis).T.copy()

    def moment(z, i=0, j=0):
        return cv2.sepFilter2D(z, -1, kernels[i], kernels[j])[5:-5, 5:-5]

    a, b = (np.asarray(im, dtype=float) / 255 for im in (reference, prediction))
    u, v = moment(a), moment(b)
    lum = (2 * u * v + 0.01**2) / (u * u + v * v + 0.01**2)
    weight = lum / (moment(a * a + b * b) - u * u - v * v + 0.03**2)
    # 1 - C*S is the variance of the error divided by the SSIM denominator.
    diff = a - b
    variance_loss = float((weight * (moment(diff * diff) - (u - v) ** 2)).mean())
    brightness = float((1 - lum).mean())
    if not abs(1 - score - brightness - variance_loss) < 1e-9:
        raise ValueError("Degree decomposition differs from official SSIM")
    bands = []
    for degree in range(1, 5):
        bands.append(
            sum(
                float((weight * moment(diff, i, degree - i) ** 2).mean())
                for i in range(degree + 1)
            )
        )
    return np.array([brightness, *bands, variance_loss - sum(bands)])


def by_pattern(reference, prediction, score):
    """Project mean-centred RGB residuals onto contrast and spatial derivatives."""
    a, b = (np.asarray(im, dtype=float) / 255 for im in (reference, prediction))

    def g(v):
        return cv2.GaussianBlur(v, (11, 11), 1.5)[5:-5, 5:-5]

    u, v = g(a), g(b)
    lum = (2 * u * v + 0.01**2) / (u * u + v * v + 0.01**2)
    w = lum / (g(a * a + b * b) - u * u - v * v + 0.03**2)
    brightness = float((1 - lum).mean())
    x, y = [cv2.Sobel(b, -1, i, 1 - i, ksize=1, scale=0.5) for i in (1, 0)]
    fields = [a - b, b, x, y]
    means = [u - v, v, g(x), g(y)]

    # Weighted inner product of two centred RGB fields. A common coefficient
    # across channels keeps a change in hue distinct from a change in contrast.
    def dot(i, j):
        return np.mean(w * (g(fields[i] * fields[j]) - means[i] * means[j]), axis=2)

    total = dot(0, 0)
    if not abs(1 - score - brightness - total.mean()) < 1e-9:
        raise ValueError("Inconsistent SSIM")
    power = dot(1, 1)

    def stable(num, den):
        return np.divide(num, den, out=np.zeros_like(num), where=den > 1e-10)

    # Project out the predicted pattern first, then orthogonalize the two
    # derivatives starting with the stronger axis. Skip degenerate directions.
    r, c, d = [dot(1, i) for i in (0, 2, 3)]
    contrast = stable(r * r, power)
    xx = dot(2, 2) - stable(c * c, power)
    xy = dot(2, 3) - stable(c * d, power)
    yy = dot(3, 3) - stable(d * d, power)
    rx = dot(0, 2) - stable(r * c, power)
    ry = dot(0, 3) - stable(r * d, power)
    use = xx >= yy
    xx, yy = np.maximum(xx, yy), np.minimum(xx, yy)
    rx, ry = np.where(use, rx, ry), np.where(use, ry, rx)
    displacement = stable(rx * rx, xx) + stable(
        (ry - stable(rx * xy, xx)) ** 2, yy - stable(xy * xy, xx)
    )
    left = total - contrast - displacement
    if not np.isfinite(left).all() or left.min() < -1e-7:
        raise ValueError("Invalid residual after projection")
    return np.array([brightness, contrast.mean(), displacement.mean(), left.mean()])


def motion_groups(speed, reliability, roi):
    """Classify centres with the same crop as breakdown, including the outer background."""
    from perimeter import REGION

    frame = np.zeros((652, 1160), dtype=np.uint8)
    if speed.shape != frame[REGION].shape or reliability.shape != speed.shape:
        raise ValueError("Invalid motion maps")
    frame[REGION] = np.where(speed < 0.5, 0, np.where(reliability < 0.5, 1, 2))
    x, y, u, v = roi
    return frame[y + 5 : v - 5, x + 5 : u - 5]


def visibility_groups(visibility, mask, roi):
    """Count visible bracketing views at the centres of the official SSIM windows."""
    from perimeter import REGION

    frame = np.zeros((652, 1160), dtype=np.uint8)
    if mask.shape != frame[REGION].shape or visibility.shape != (2, *mask.shape):
        raise ValueError("Invalid visibility maps")
    frame[REGION] = np.where(mask > 0.5, 1 + (visibility >= 0.5).sum(0), 0)
    x, y, u, v = roi
    return frame[y + 5 : v - 5, x + 5 : u - 5]


def point_groups(stereo, points, mask, roi):
    """Split the least-supported stereo windows by independent point coverage."""
    from perimeter import REGION

    groups = visibility_groups(stereo, mask, roi)
    if points.shape != (4, *mask.shape):
        raise ValueError("Invalid point coverage")
    frame = np.zeros((652, 1160), dtype=bool)
    frame[REGION] = points.max(0) >= 0.25
    x, y, u, v = roi
    covered = frame[y + 5 : v - 5, x + 5 : u - 5]
    groups[groups >= 2] = 3
    groups[(groups == 1) & covered] = 2
    return groups


def groups_from_baseline(
    root, cache, boxes, *, visibility=False, stereo=False, points=False
):
    """Reproject training photographs at V63 depths, without reading scores."""
    import surface_registration as reg
    import texture_motion
    from part_study import checked
    from PIL import Image
    from refine_photometric import TRAIN, verify_renders

    render = root / "render"
    records = verify_renders(render, cache)["derived"]
    meta = json.loads((render / "component-rig.json").read_text())["bundle"]
    if meta["training_frames"] != TRAIN:
        raise ValueError("Unexpected calibration split")
    x = np.r_[meta["parameters"], np.ravel(meta["camera_corrections"])]
    with np.load(render / "metric-hull.npz") as hull:
        mesh = hull["vertices"], hull["faces"]
    photos = {
        f: np.asarray(
            Image.open(cache / "high-res" / f"spin-{f:02}.jpg").convert("RGB")
        )
        for f in TRAIN
    }
    depths = reg.buffers(x, mesh) if visibility or stereo or points else None
    for k in sorted(boxes):
        f = int(k)
        file = root / "stereo" / f"surface-{k}.npz"
        with np.load(checked(file, records[str(f)]["surface_sha256"])) as layers:
            if "sided_weights" not in layers or any(
                name.startswith(("depthstep_", "velocity_", "registration_"))
                for name in layers
            ):
                raise ValueError("Expected the V63 baseline first")
            args = photos, layers["pair_offset_mm"][0], layers["pair_shift_px"][0]
            if points:
                choices, mask = reg.observations(
                    f, x, mesh, depths, *args, ["stereo-match", "points-both"]
                )
                maps = dict(choices)
                group = point_groups(
                    maps["stereo-match"][1:3, 1],
                    maps["points-both"][:, 1],
                    mask,
                    boxes[k],
                )
            elif visibility or stereo:
                mode = "stereo-match" if stereo else "align-3d"
                choices, mask = reg.observations(f, x, mesh, depths, *args, [mode])
                _, data = next(choices)
                group = visibility_groups(data[1:3, 1], mask, boxes[k])
            else:
                data = texture_motion.observe(f, x, mesh, *args)
                group = motion_groups(data[11], data[8], boxes[k])
        yield group


def diagnose(
    runs,
    refs,
    *,
    degrees=False,
    patterns=False,
    motion=False,
    visibility=False,
    stereo=False,
    points=False,
):
    grouped = motion or visibility or stereo or points
    label = "stereo" if stereo else "visibility" if visibility else "motion"
    if points:
        label = "points"
    counts = range(3 if motion else 4)
    renders = [run / "render" for run in runs]
    tables, boxes = check_inputs(renders, refs)
    terms = []
    best = []
    bands = []
    patterns_by_view = []
    if grouped:
        cv2.ocl.setUseOpenCL(False)
        groups = groups_from_baseline(
            runs[0],
            refs.parent,
            boxes,
            visibility=visibility,
            stereo=stereo,
            points=points,
        )
        changes = []
        shares = []
    for k in sorted(boxes):
        if grouped:
            group = next(groups)
            contributions = []
        ref = plate(refs / f"spin-{k}.jpg").crop(boxes[k])
        losses = []
        top = None
        row = []
        pattern_row = []
        for render, scores in zip(renders, tables, strict=True):
            img = plate(render / f"frame-{k}.png").crop(boxes[k])
            loss, local, _ = breakdown(ref, img, scores[k]["ssim"])
            losses.append(loss)
            if grouped:
                if len(losses) == 1:
                    initial = local
                    shares.append(
                        [
                            [(group == i).mean(), ((group == i) * (1 - local)).mean()]
                            for i in counts
                        ]
                    )
                contributions.append(
                    [float(((local - initial) * (group == i)).mean()) for i in counts]
                )
            if degrees:
                row.append(by_degree(ref, img, scores[k]["ssim"]))
            if patterns:
                pattern_row.append(by_pattern(ref, img, scores[k]["ssim"]))
            top = local if top is None else np.maximum(top, local)
        # Independent choices per overlapping window cannot be rendered in general.
        best.append(float(top.mean()))
        terms.append(losses)
        if grouped:
            changes.append(contributions)
            print(
                k,
                label + " contributions vs first run",
                np.array(contributions).round(8),
            )
        if degrees:
            bands.append(row)
        if patterns:
            patterns_by_view.append(pattern_row)
            print(
                k,
                "loss by pattern (brightness, contrast, derivatives, residual)",
                np.array(pattern_row).round(8),
            )
    mean = np.mean(terms, axis=0)
    for path, table, delta in zip(runs, tables, mean[0] - mean, strict=True):
        scores = [row["ssim"] for row in table.values()]
        print(
            path,
            f"mean={np.mean(scores):.8f} min={min(scores):.8f}",
            "L C S contributions",
            delta.round(8),
        )
    if grouped:
        legend = (
            "outside, neither, one, both"
            if visibility or stereo
            else "small, uncertain, consistent"
        )
        if points:
            legend = (
                "outside, low without coverage, low with coverage, stereo supported"
            )
        print(label, legend, "share, initial loss", np.mean(shares, axis=0).round(9))
        for path, values in zip(runs, np.mean(changes, axis=0), strict=True):
            print(path, label, legend, values.round(9))
    if patterns:
        for path, values in zip(runs, np.mean(patterns_by_view, axis=0), strict=True):
            print(path, "mean loss by pattern", values.round(8))
    if degrees:
        for path, values in zip(runs, np.mean(bands, axis=0), strict=True):
            print(path, "loss by degree (brightness, 1, 2, 3, 4, 5+)", values.round(8))
    print(
        "Diagnostic only, independent best windows",
        dict(zip(sorted(boxes), best, strict=True)),
    )
    print(f"mean={np.mean(best):.8f} min={min(best):.8f} max={max(best):.8f}")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache-dir", type=Path, required=True)
    parser.add_argument(
        "runs", nargs="+", type=Path, help="Baseline followed by completed trials"
    )
    parser.add_argument(
        "--degrees",
        action="store_true",
        help="Partition local SSIM loss by polynomial degree",
    )
    parser.add_argument(
        "--patterns",
        action="store_true",
        help="Decompose loss into brightness, local contrast, spatial derivatives and residual",
    )
    group = parser.add_mutually_exclusive_group()
    group.add_argument(
        "--visibility",
        action="store_true",
        help="Group SSIM gains by visibility from adjacent training cameras",
    )
    group.add_argument(
        "--stereo",
        action="store_true",
        help="Group SSIM gains by stereo-match support from adjacent training cameras",
    )
    group.add_argument(
        "--points",
        action="store_true",
        help="Split low stereo support by forward point coverage",
    )
    group.add_argument(
        "--motion",
        action="store_true",
        help="Group SSIM gains by residual motion on a V63 baseline",
    )
    args = parser.parse_args()
    diagnose(
        [run.resolve() for run in args.runs],
        args.cache_dir / "references",
        degrees=args.degrees,
        patterns=args.patterns,
        motion=args.motion,
        visibility=args.visibility,
        stereo=args.stereo,
        points=args.points,
    )
