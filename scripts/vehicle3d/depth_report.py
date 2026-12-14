"""Inspect the depth search and luminance corrections from an existing CPU render."""

import argparse
import base64
import hashlib
import io
import json
from pathlib import Path

import numpy as np
from perimeter import REGION
from PIL import Image
from publish_refinement import check_neighbours
from refine_photometric import TEST, TRAIN


def pack(offset, delta):
    # Keep the exact signed integer values in separate channels.
    pixels = np.stack(
        [offset.astype(int) + 80, delta.astype(int) + 10, np.zeros_like(delta)], axis=2
    )
    buf = io.BytesIO()
    Image.fromarray(pixels.astype("uint8")).save(buf, format="PNG")
    return base64.b64encode(buf.getvalue()).decode("ascii")


def build(root):
    request = json.loads((root / "render/projective-request.json").read_text())
    metrics = json.loads((root / "render/refinement-metrics.json").read_text())
    rows = [r for r in metrics["rows"] if r["frame"] != "input"]
    if [r["frame"] for r in rows] != TEST:
        raise ValueError("Expected the full set of twelve omitted views")
    frames = {}
    for row in rows:
        f = row["frame"]
        key = f"{f:02}"
        path = root / f"stereo/surface-{key}.npz"
        if (
            hashlib.sha256(path.read_bytes()).hexdigest()
            != request["derived"][str(f)]["surface_sha256"]
        ):
            raise ValueError("Depth data changed since rendering")
        with np.load(path) as layers:
            check_neighbours(layers, f, TRAIN)
            if "posterior_offset_mm" not in layers:
                raise ValueError("Render has no fine depth estimate")
            frames[key] = {
                "sources": layers["neighbour_sources"][1:3].tolist(),
                "map": pack(layers["posterior_offset_mm"], layers["posterior_delta"]),
                "ssim": row["metrics"]["reference_roi"]["ssim"],
                "psnr": row["metrics"]["reference_roi"]["psnr_db"],
            }
    template = Path(__file__).with_name("depth.html").read_text()
    data = {"frames": frames, "origin": [REGION[1].start, REGION[0].start]}
    (root / "depth.html").write_text(template.replace("__DATA__", json.dumps(data)))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--current", type=Path, required=True)
    build(parser.parse_args().current)
