"""Show where visibility estimates predict gains or regressions after scoring."""

import argparse
import base64
import hashlib
import json
import os
from io import BytesIO
from pathlib import Path
from urllib.parse import quote

import numpy as np
from compare_runs import breakdown, read_scores
from panel_report import plate
from perimeter import REGION
from PIL import Image
from reconstruction import foreground


def partition(previous, current, groups):
    """Group by window centre. Keep contributions in units of whole-ROI SSIM."""
    if (
        previous.shape != current.shape
        or previous.shape != groups.shape
        or not np.isin(groups, [0, 1, 2, 3]).all()
        or not groups.size
    ):
        raise ValueError("Expected a disjoint assignment of all scored windows")
    diff = current - previous
    result = []
    for i in range(4):
        inside = groups == i

        def mean(values, inside=inside):
            return float(values[inside].mean()) if inside.any() else None

        changes = diff[inside]
        gains = float(changes.clip(min=0).sum() / diff.size)
        losses = float(changes.clip(max=0).sum() / diff.size)
        result.append(
            [
                float(inside.mean()),
                mean(previous),
                mean(current),
                gains + losses,
                gains,
                losses,
            ]
        )
    if not abs(sum(r[3] for r in result) - diff.mean()) < 1e-10:
        raise ValueError("Visibility totals differ from the scored change")
    return result


def classification(previous, roi, weights):
    """Only the previous render and training-derived weights determine the groups."""
    if (
        weights.shape != (4, *np.asarray(previous)[REGION].shape[:2])
        or weights.dtype != np.uint8
    ):
        raise ValueError("Invalid visibility maps")
    x, y, u, v = roi
    centres = np.s_[y + 5 : v - 5, x + 5 : u - 5]
    active = foreground(previous)[centres]
    support = np.full((previous.height, previous.width, 2), -1.0)
    left, right, common_left, common_right = weights.astype(float) / 255
    support[REGION] = np.stack([left * common_left, right * common_right], axis=2)
    confidence = support[centres]
    for t in (0.1, 0.25, 0.5):
        count = (confidence >= t).sum(-1)
        yield np.where(active & (confidence[..., 0] >= 0), count, 3).astype("uint8")


def encoded(groups):
    stream = BytesIO()
    Image.fromarray(groups * 75).save(stream, format="PNG", optimize=True)
    return base64.b64encode(stream.getvalue()).decode("ascii")


def report(current, previous, references):
    bounds = {}
    records = json.loads((previous / "stereo/records.json").read_text())
    hashes = {f"{row['frame']:02}": row["surface_sha256"] for row in records}
    before, after = (
        read_scores(root / "render", references, bounds) for root in (previous, current)
    )
    views = {}
    for key, roi in bounds.items():
        surface = previous / f"stereo/surface-{key}.npz"
        if hashlib.sha256(surface.read_bytes()).hexdigest() != hashes.get(key):
            raise ValueError(f"Previous visibility data changed for {key}")
        with np.load(surface) as data:
            weights = data["visible_weight"]
        ref = plate(references / f"spin-{key}.jpg").crop(roi)
        old = plate(previous / f"render/frame-{key}.png")
        new = plate(current / f"render/frame-{key}.png")
        a = breakdown(ref, old.crop(roi), before[key]["ssim"])[1]
        b = breakdown(ref, new.crop(roi), after[key]["ssim"])[1]
        levels = [
            [partition(a, b, g), encoded(g)] for g in classification(old, roi, weights)
        ]
        views[key] = {
            "roi": roi,
            "score": after[key]["ssim"],
            "psnr": after[key]["psnr_db"],
            "delta": float((b - a).mean()),
            "levels": levels,
        }
    template = Path(__file__).with_name("visibility.html").read_text()
    for target, root in [("__OLD__", previous), ("__REFS__", references)]:
        template = template.replace(target, quote(os.path.relpath(root, current)))
    (current / "visibility.html").write_text(
        template.replace("__DATA__", json.dumps(views, allow_nan=False))
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ["current", "previous", "cache-dir"]:
        parser.add_argument("--" + opt, type=Path, required=True)
    args = parser.parse_args()
    report(
        args.current.resolve(),
        args.previous.resolve(),
        args.cache_dir.resolve() / "references",
    )
