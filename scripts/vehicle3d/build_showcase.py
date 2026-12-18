"""Pack all available photos for inspection, isolated from the held-out benchmark."""

import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess

import numpy as np
from PIL import Image

from framing import coverage_shell, fit_camera, texture_mask
from image_metrics import aggregate, compare_images
from quality import TARGET, passes
from reconstruction import foreground

VIEWS = list(range(1, 37)) + ["input"]


def source(cache, frame):
    return cache / (
        "reference.jpg" if frame == "input" else f"references/spin-{frame:02}.jpg"
    )


def prepare(cache, validation, out):
    request = json.loads((validation / "projective-request.json").read_text())
    if not request.get("derived") or not request.get("review"):
        raise ValueError("Run the stereo benchmark before preparing a showcase")
    out.mkdir(parents=True, exist_ok=False)
    textures = out / "textures"
    textures.mkdir()
    hashes = {}
    for f in VIEWS:
        photo = source(cache, f)
        hashes[str(f)] = hashlib.sha256(photo.read_bytes()).hexdigest()
        rgb = Image.open(photo).convert("RGBA")
        rgb.putalpha(Image.fromarray(texture_mask(rgb).astype(np.uint8) * 255))
        rgb.save(textures / ("input.png" if f == "input" else f"spin-{f:02}.png"))
    # Additional clearance for the widest bumpers and mirrors in the 36-view
    # display asset. The held-out model and its cameras are kept separate.
    vertices, faces = coverage_shell(np.load(request["mesh"])["vertices"], level=1.75)
    mesh = out / "display-support.npz"
    np.savez_compressed(mesh, vertices=vertices, faces=faces)
    cameras = json.loads(Path(request["cameras"]).read_text())
    request.update(
        mesh=str(mesh),
        review={str(f): fit_camera(vertices, cameras[str(f)]) for f in VIEWS},
        showcase=True,
        source_frames=VIEWS,
        render_frames=VIEWS,
        derived={},
        texture_dir=str(textures),
        source_hashes=hashes,
        preview_numbers=[1, 5, 14, 37],
    )
    (out / "projective-request.json").write_text(json.dumps(request, indent=2))


def measure(cache, out):
    request = json.loads((out / "projective-request.json").read_text())
    checks = json.loads((out / "projective-render-checks.json").read_text())
    if (
        not request.get("showcase")
        or checks["source_frames"] != VIEWS
        or [r["frame"] for r in checks["checks"]] != VIEWS
    ):
        raise ValueError("Incomplete showcase")
    rows = []
    for row in checks["checks"]:
        f = row["frame"]
        photo = source(cache, f)
        name = f if f == "input" else f"{f:02}"
        file = out / f"frame-{name}.png"
        if (
            hashlib.sha256(photo.read_bytes()).hexdigest()
            != request["source_hashes"][str(f)]
            or hashlib.sha256(file.read_bytes()).hexdigest() != row["sha256"]
            or not 0 <= row["max_projection_error_px"] <= 0.02
        ):
            raise ValueError(f"Source or render changed for {name}")
        reference = Image.open(photo).convert("RGB")
        rgba = Image.open(file).convert("RGBA")
        if rgba.size != reference.size:
            raise ValueError("Expected native resolution")
        white = Image.new("RGBA", rgba.size, "white")
        white.alpha_composite(rgba)
        mask = foreground(reference)
        metrics = compare_images(
            np.asarray(reference), np.asarray(white.convert("RGB")), mask
        )
        rows.append(
            dict(
                frame=f,
                metrics=metrics,
                passed=passes(metrics["reference_roi"]),
                missing_foreground_pixels=int(
                    np.sum(mask & (np.asarray(rgba)[:, :, 3] < 128))
                ),
            )
        )
    result = dict(
        method="In-sample appearance fit only. All 37 reference photographs are projectors.",
        target=TARGET,
        independent_test=False,
        rows=rows,
        official_views=aggregate([r["metrics"] for r in rows[:-1]])["reference_roi"],
        official_views_passing=sum(r["passed"] for r in rows[:-1]),
        input=rows[-1]["metrics"]["reference_roi"],
        review_margins=checks["review_margins"],
        blend_sha256=hashlib.sha256(
            (out / "projective.blend").read_bytes()
        ).hexdigest(),
    )
    (out / "showcase-fit.json").write_text(
        json.dumps(result, indent=2, allow_nan=False) + "\n"
    )
    print(
        json.dumps(
            {
                k: result[k]
                for k in (
                    "independent_test",
                    "official_views",
                    "official_views_passing",
                    "input",
                )
            }
        )
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for key in ("cache-dir", "validation", "output", "blender"):
        parser.add_argument("--" + key, type=Path, required=True)
    args = parser.parse_args()
    out = args.output.resolve()
    prepare(args.cache_dir, args.validation, out)
    subprocess.run(
        [
            str(args.blender),
            "--background",
            "--factory-startup",
            "--threads",
            "8",
            "--python-exit-code",
            "1",
            "--python",
            str(Path(__file__).with_name("render_projective.py").resolve()),
        ],
        check=True,
        timeout=1800,
        env={**os.environ, "VEHICLE3D_OUT": str(out)},
    )
    measure(args.cache_dir, out)
