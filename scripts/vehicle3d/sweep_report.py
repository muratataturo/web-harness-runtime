"""Save a local interactive inspection of the three-view cabin fit."""

import argparse
import base64
import hashlib
import io
import json
from pathlib import Path

import numpy as np
from PIL import Image
from publish_refinement import check_sweep
from refine_photometric import TEST, TRAIN


def pack(layers, frame):
    check_sweep(layers, frame, TRAIN)
    # Quantize only this local display, never the arrays used in synthesis.
    offset = (layers["sweep_offset_m"] + 0.16) / 2.6
    spread = layers["sweep_spread_m"] / 1.3
    weight = layers["sweep_weight"]
    rgb = np.stack([offset, spread, weight], axis=2)
    pixels = np.rint(rgb.clip(0, 1) * 255).astype("uint8")
    buf = io.BytesIO()
    Image.fromarray(pixels).save(buf, format="PNG")
    return {
        "origin": layers["sweep_origin"].tolist(),
        "sources": layers["sweep_sources"].tolist(),
        "map": base64.b64encode(buf.getvalue()).decode("ascii"),
    }


def build(root):
    request = json.loads((root / "render/projective-request.json").read_text())
    frames = {}
    for f in TEST:
        key = f"{f:02}"
        path = root / f"stereo/surface-{key}.npz"
        if (
            hashlib.sha256(path.read_bytes()).hexdigest()
            != request["derived"][str(f)]["surface_sha256"]
        ):
            raise ValueError("Glazing data changed since rendering")
        with np.load(path) as layers:
            frames[key] = pack(layers, f)
    template = Path(__file__).with_name("sweep.html").read_text()
    (root / "sweep.html").write_text(template.replace("__SWEEP__", json.dumps(frames)))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--current", type=Path, required=True)
    build(parser.parse_args().current)
