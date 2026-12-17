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


def diagnose(runs, refs, *, degrees=False):
    renders = [run / "render" for run in runs]
    tables, boxes = check_inputs(renders, refs)
    terms = []
    best = []
    bands = []
    for k in sorted(boxes):
        ref = plate(refs / f"spin-{k}.jpg").crop(boxes[k])
        losses = []
        top = None
        row = []
        for render, scores in zip(renders, tables, strict=True):
            img = plate(render / f"frame-{k}.png").crop(boxes[k])
            loss, local, _ = breakdown(ref, img, scores[k]["ssim"])
            losses.append(loss)
            if degrees:
                row.append(by_degree(ref, img, scores[k]["ssim"]))
            top = local if top is None else np.maximum(top, local)
        # Independent choices per overlapping window cannot be rendered in general.
        best.append(float(top.mean()))
        terms.append(losses)
        if degrees:
            bands.append(row)
    mean = np.mean(terms, axis=0)
    for path, table, delta in zip(runs, tables, mean[0] - mean, strict=True):
        scores = [row["ssim"] for row in table.values()]
        print(
            path,
            f"mean={np.mean(scores):.8f} min={min(scores):.8f}",
            "L C S contributions",
            delta.round(8),
        )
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
    args = parser.parse_args()
    diagnose(
        [run.resolve() for run in args.runs],
        args.cache_dir / "references",
        degrees=args.degrees,
    )
