"""Compare two completed CPU runs locally, without using scoring data in fitting."""

import argparse
import hashlib
import json
import os
from pathlib import Path
from urllib.parse import quote

from panel_report import REGIONS, plate, window_score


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
    for f in expected:
        for kind in ("ssim", "fixed"):
            if not (current / "overlays" / f"{kind}-{f}.png").is_file():
                raise ValueError("Generate the full resolution SSIM overlays first")
    data.update(
        names={name: title for _, name, title, _ in REGIONS},
        old=quote(os.path.relpath(previous, current)),
        refs=quote(os.path.relpath(references, current)),
        zones=diagnostics(current, references, data, expected),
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
