"""Compare two completed CPU runs locally, without using scoring data in fitting."""

import argparse
import hashlib
import json
import os
from pathlib import Path
from urllib.parse import quote

import numpy as np
from panel_report import REGIONS, plate, window_score
from quality import TARGET
from scipy.ndimage import gaussian_filter, maximum_filter


def read_scores(folder, references, expected):
    name = "metrics.json" if folder.name == "baked" else "refinement-metrics.json"
    rows = json.loads((folder / name).read_text())["rows"]
    scores = {}
    for row in rows:
        if row["frame"] == "input":
            continue
        key = f"{row['frame']:02}"
        if key in scores:
            raise ValueError(f"Duplicate view {key}")
        for file, field in [
            (references / f"spin-{key}.jpg", "source_sha256"),
            (folder / f"frame-{key}.png", "render_sha256"),
        ]:
            if hashlib.sha256(file.read_bytes()).hexdigest() != row[field]:
                raise ValueError(f"Image changed since scoring: {file}")
        roi = row["metrics"]["reference_roi_xyxy"]
        if expected.setdefault(key, roi) != roi:
            raise ValueError(f"Scoring bounds changed for {key}")
        scores[key] = row["metrics"]["reference_roi"]
    if set(scores) != {f"{f:02}" for f in range(3, 37, 3)}:
        raise ValueError("Incomplete held-out split")
    return scores


def scored_box(box, roi):
    # The outer five pixels cannot be centres of complete SSIM windows.
    x, y, u, v = box
    left, top, right, bottom = roi
    x, y, u, v = (
        max(x, left + 5),
        max(y, top + 5),
        min(u, right - 5),
        min(v, bottom - 5),
    )
    if x >= u or y >= v:
        raise ValueError("Diagnostic region does not overlap the scoring area")
    return x, y, u, v


def affine_ceiling(va, vb, cov):
    """SSIM bound for one nonnegative gain and offset per channel per window.

    Match means with the offset. With D = va + C2 and gain g >= 0, maximize
    (2*g*cov + C2)/(D + g*g*vb). Negative covariance gives g=0. Otherwise
    this is the largest eigenvalue of [[C2/D, r], [r, 0]] for
    r = cov / sqrt(vb*D). No adjusted pixels or gains are produced.
    """
    c = 0.03**2
    d = va + c
    r2 = np.divide(
        np.maximum(cov, 0) ** 2, vb * d, out=np.zeros_like(d, dtype=float), where=vb > 0
    )
    # Guard against tiny rounding errors in nearly constant windows.
    r2 = np.minimum(r2, va / d)
    k = c / d
    return float(np.mean(0.5 * (k + np.sqrt(k**2 + 4 * r2))))


def breakdown(a, b, ssim):
    """Decompose 1 - L*C*S in this order on complete Gaussian windows."""

    def smooth(array):
        return gaussian_filter(array, (1.5, 1.5, 0), radius=(5, 5, 0))[5:-5, 5:-5]

    a = np.array(a, dtype=float) / 255
    b = np.array(b, dtype=float) / 255
    ma, mb = smooth(a), smooth(b)
    va, vb = np.maximum(smooth(a * a) - ma**2, 0), np.maximum(smooth(b * b) - mb**2, 0)
    cov = smooth(a * b) - ma * mb
    product = np.sqrt(va * vb)
    luminance = (2 * ma * mb + 0.01**2) / (ma**2 + mb**2 + 0.01**2)
    contrast = (2 * product + 0.03**2) / (va + vb + 0.03**2)
    structure = (2 * cov + 0.03**2) / (2 * product + 0.03**2)
    terms = [
        float(x.mean())
        for x in [
            1 - luminance,
            luminance * (1 - contrast),
            luminance * contrast * (1 - structure),
        ]
    ]
    if not abs(sum(terms) - (1 - ssim)) < 1e-9:
        raise ValueError("Decomposition differs from the official SSIM")
    return (
        terms,
        (luminance * contrast * structure).mean(2),
        affine_ceiling(va, vb, cov),
    )


def window_diagnostics(reference, render, local, regions):
    """Compare complete windows within one pixel. Never emit offsets or pixels."""
    a, b = (np.asarray(im, dtype=float) / 255 for im in (reference, render))
    if a.shape != b.shape or local.shape != (a.shape[0] - 10, a.shape[1] - 10):
        raise ValueError("Expected matching ROIs and valid SSIM windows")

    def smooth(array):
        return gaussian_filter(array, (1.5, 1.5, 0), radius=(5, 5, 0))[5:-5, 5:-5]

    ma, mb = map(smooth, (a, b))
    va, vb = smooth(a * a) - ma**2, smooth(b * b) - mb**2
    best = local.copy()
    for dy in (-1, 0, 1):
        for dx in (-1, 0, 1):
            if not (dx or dy) or abs(dy) >= len(local) or abs(dx) >= local.shape[1]:
                continue
            # Start and end each overlap inside the same fixed ROI.
            i = np.s_[
                max(0, -dy) : min(0, -dy) or None, max(0, -dx) : min(0, -dx) or None
            ]
            j = np.s_[max(0, dy) : min(0, dy) or None, max(0, dx) : min(0, dx) or None]
            cov = smooth(a[i] * b[j]) - ma[i] * mb[j]
            lum = (2 * ma[i] * mb[j] + 0.01**2) / (ma[i] ** 2 + mb[j] ** 2 + 0.01**2)
            score = lum * (2 * cov + 0.03**2) / (va[i] + vb[j] + 0.03**2)
            np.maximum(best[i], score.mean(2), out=best[i])
    # The region coordinates refer to complete window centres in the cropped ROI.
    # Retain scalars only. Overlapping boxes must not be added together.
    cov = smooth(a * b) - ma * mb
    summary = {}
    for name, (x, y, u, v) in regions.items():
        if not (0 <= x < u <= local.shape[1] and 0 <= y < v <= local.shape[0]):
            raise ValueError("Invalid region inside the fixed ROI")
        box = np.s_[y:v, x:u]
        summary[name] = {
            "ssim": float(local[box].mean()),
            "nearby_window_mean": float(best[box].mean()),
            "affine_ceiling": affine_ceiling(
                np.maximum(va[box], 0), np.maximum(vb[box], 0), cov[box]
            ),
        }
    return float(best.mean()), summary


def nearby_window_mean(reference, render, local):
    return window_diagnostics(reference, render, local, {})[0]


def deficit(a, b, ssim):
    return breakdown(a, b, ssim)[0]


def revision_bound(local, changed):
    """Upper bound if the next edit can only touch this revision's RGB pixels."""
    if (
        tuple(np.array(changed.shape) - 10) != local.shape
        or not np.isfinite(local).all()
    ):
        raise ValueError("Inconsistent SSIM support")
    affected = maximum_filter(changed, size=11, mode="constant")[5:-5, 5:-5]
    ceiling = float(np.where(affected, 1.0, local).mean())
    return {
        "pixels": int(changed.sum()),
        "windows": int(affected.sum()),
        "ceiling": ceiling,
        "outside_gap": max(0.0, TARGET["ssim"] - ceiling),
    }


def change_balance(current, previous):
    """Separate improvements and regressions using the same window denominator."""
    if current.shape != previous.shape or not current.size:
        raise ValueError("Mismatched local SSIM maps")
    if not np.isfinite(current).all() or not np.isfinite(previous).all():
        raise ValueError("Nonfinite local SSIM")
    delta = current - previous
    # Group by the earlier run only. A window crossing the target stays in
    # its original group. Keep the denominator fixed even for empty groups.
    high = previous >= TARGET["ssim"]
    gain = float(np.maximum(delta, 0).mean())
    loss = float(np.maximum(-delta, 0).mean())
    gap = TARGET["ssim"] - float(previous.mean())
    remaining = TARGET["ssim"] - float(current.mean())
    # Review small or negative progress. This is independent of acceptance.
    return {
        "gain": gain,
        "previous_high_fraction": float(high.mean()),
        "change_from_high": float(np.where(high, delta, 0).mean()),
        "change_from_low": float(np.where(high, 0, delta).mean()),
        "loss": loss,
        "slow_progress": bool(remaining > 0 and gain - loss < 0.05 * max(0, gap)),
        "gap_without_losses": max(0.0, gap - gain),
    }


def best_window_mean(maps):
    """Diagnostic only. Average per-window maxima, never construct an image."""
    return float(np.maximum.reduce(maps).mean())


def diagnostics(current, references, data, expected):
    zones = {}
    for f, name, _, box in REGIONS:
        key = f"{f:02}"
        photo = plate(references / f"spin-{key}.jpg")
        box = scored_box(box, expected[key])
        x, y, u, v = box
        for folder, model in [("render", "scores"), ("baked", "fixed")]:
            rgb = plate(current / folder / f"frame-{key}.png")
            region = window_score(photo, rgb, box)
            score = data[model][key]
            total = 1 - score["ssim"]
            contribution = (1 - region) * (u - x) * (v - y) / score["ssim_pixels"]
            zones[f"{folder}-{f}-{name}"] = {
                "boxes": [box],
                "fraction": contribution / total if total else 0,
                "region_deficit": contribution,
                "total_deficit": total,
            }
    return zones


def compare(current, previous, references):
    expected = {}
    data = {}
    for key, directory in [
        ("scores", current / "render"),
        ("previous", previous / "render"),
        ("fixed", current / "baked"),
        ("prior", previous / "baked"),
        ("control", current / "control/render"),
    ]:
        data[key] = read_scores(directory, references, expected)
    data["deficits"] = {}
    data["bounds"] = {}
    for f, roi in expected.items():
        ref = plate(references / f"spin-{f}.jpg").crop(roi)
        local_scores = []
        for model, folder in [("scores", "render"), ("fixed", "baked")]:
            rgb = plate(current / folder / f"frame-{f}.png").crop(roi)
            terms, local, ceiling = breakdown(ref, rgb, data[model][f]["ssim"])
            local_scores.append(local)
            data["deficits"][model + f] = terms
            old = plate(previous / folder / f"frame-{f}.png").crop(roi)
            data["bounds"][model + f] = revision_bound(
                local, np.any(np.asarray(rgb) != np.asarray(old), axis=2)
            )
            data["bounds"][model + f]["affine_ceiling"] = ceiling
            if model == "scores":
                regions = {}
                for frame, name, _, box in REGIONS:
                    if frame != int(f):
                        continue
                    x, y, u, v = scored_box(box, roi)
                    left, top = roi[0] + 5, roi[1] + 5
                    regions[name] = (x - left, y - top, u - left, v - top)
                nearby, by_region = window_diagnostics(ref, rgb, local, regions)
                data["bounds"][model + f].update(
                    nearby_window_mean=nearby, regions=by_region
                )
        for key, folder in [
            ("previous", previous / "render"),
            ("control", current / "control/render"),
        ]:
            other = plate(folder / f"frame-{f}.png").crop(roi)
            local_scores.append(breakdown(ref, other, data[key][f]["ssim"])[1])
        data["bounds"]["scores" + f]["balance"] = change_balance(
            local_scores[0], local_scores[2]
        )
        data["bounds"]["scores" + f]["best_window_mean"] = best_window_mean(
            local_scores
        )
        for kind in ("ssim", "fixed"):
            if not (current / "overlays" / f"{kind}-{f}.png").is_file():
                raise ValueError("Generate the full resolution SSIM overlays first")
    data.update(
        names={name: title for _, name, title, _ in REGIONS},
        old=quote(os.path.relpath(previous, current)),
        refs=quote(os.path.relpath(references, current)),
        zones=diagnostics(current, references, data, expected),
    )
    (current / "revision-bounds.json").write_text(
        json.dumps(data["bounds"], indent=2, allow_nan=False) + "\n"
    )
    template = Path(__file__).with_name("native.html").read_text()
    html = template.replace("/*results*/", json.dumps(data, allow_nan=False))
    (current / "native.html").write_text(html)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ["current", "previous", "cache-dir"]:
        parser.add_argument("--" + opt, type=Path, required=True)
    args = parser.parse_args()
    compare(
        args.current.resolve(),
        args.previous.resolve(),
        args.cache_dir.resolve() / "references",
    )
