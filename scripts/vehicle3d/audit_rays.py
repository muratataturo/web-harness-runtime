"""Post-scoring diagnostics. Compare completed Blender runs without exporting any maps."""

import argparse
import json
from pathlib import Path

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


def diagnose(runs, refs):
    renders = [run / "render" for run in runs]
    tables, boxes = check_inputs(renders, refs)
    terms = []
    best = []
    for k in sorted(boxes):
        ref = plate(refs / f"spin-{k}.jpg").crop(boxes[k])
        losses = []
        top = None
        for render, scores in zip(renders, tables, strict=True):
            img = plate(render / f"frame-{k}.png").crop(boxes[k])
            loss, local, _ = breakdown(ref, img, scores[k]["ssim"])
            losses.append(loss)
            top = local if top is None else np.maximum(top, local)
        # Independent choices per overlapping window cannot be rendered in general.
        best.append(float(top.mean()))
        terms.append(losses)
    mean = np.mean(terms, axis=0)
    for path, table, delta in zip(runs, tables, mean[0] - mean, strict=True):
        scores = [row["ssim"] for row in table.values()]
        print(
            path,
            f"mean={np.mean(scores):.8f} min={min(scores):.8f}",
            "L C S contributions",
            delta.round(8),
        )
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
    args = parser.parse_args()
    diagnose([run.resolve() for run in args.runs], args.cache_dir / "references")
