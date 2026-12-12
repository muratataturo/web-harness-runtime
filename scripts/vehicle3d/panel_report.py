"""Local diagnostics on the same windows as the earlier Kicks audit."""

import base64
import json
from pathlib import Path

import numpy as np
from PIL import Image
from skimage.metrics import structural_similarity

# Window centres, in the 1160 x 652 reference. Never imported by synthesis.
REGIONS = [
    (33, "flank", "車体側面", (685, 159, 764, 374)),
    (33, "windshield", "フロントガラス", (417, 119, 671, 196)),
    (21, "side", "前席の側窓", (575, 140, 754, 218)),
]


def window_score(a, b, box):
    x, y, u, v = box
    crop = (x - 5, y - 5, u + 5, v + 5)
    if min(crop) < 0 or u + 5 > a.width or v + 5 > a.height or a.size != b.size:
        raise ValueError("No 11-pixel window around diagnostic region")
    return float(
        structural_similarity(
            np.array(a.crop(crop), dtype=float) / 255,
            np.array(b.crop(crop), dtype=float) / 255,
            channel_axis=2,
            data_range=1.0,
            gaussian_weights=True,
            sigma=1.5,
            use_sample_covariance=False,
        )
    )


def plate(file):
    im = Image.open(file).convert("RGBA")
    flat = Image.new("RGBA", im.size, "white")
    flat.alpha_composite(im)
    return flat.convert("RGB")


def layer_data(surface):
    with np.load(surface) as a:
        rgb = a["transmission"]
        light = a["reflection"]
        near = a["glass_depth"]
        far = a["interior_depth"]
        weight = a["glass_weight"]
        if (
            near.shape != far.shape
            or near.shape != light.shape
            or near.shape != weight.shape
            or rgb.shape != near.shape + (3,)
            or not all(np.isfinite(x).all() for x in [rgb, light, near, far, weight])
            or (far <= near).any()
            or (near <= 0).any()
            or (weight < 0).any()
            or (weight > 1).any()
        ):
            raise ValueError("Invalid glass estimate")
        valid = weight > 0.001
        if not valid.any():
            raise ValueError("Empty glass estimate")
        raw = np.dstack([rgb, light])
        raw[~valid] = 0
        return dict(
            width=near.shape[1],
            height=near.shape[0],
            pixels=base64.b64encode(
                raw.round().clip(0, 255).astype("uint8").tobytes()
            ).decode("ascii"),
        )


def publish_panels(cache, render, stereo, destination):
    cards = []
    scores = {}
    for f, key, title, box in REGIONS:
        label = f"{f:02}"
        ref = Image.open(cache / "references" / f"spin-{label}.jpg").convert("RGB")
        row = dict(frame=f, box_xyxy=box)
        figures = []
        for kind, desc, image in [
            ("photo", "参照写真", ref),
            ("projected", "写真投影", plate(render / f"frame-{label}.png")),
            ("fixed", "固定色", plate(render.parent / "baked" / f"frame-{label}.png")),
        ]:
            if kind != "photo":
                row[kind] = window_score(ref, image, box)
                desc += f"　{row[kind]:.4f}"
            filename = f"refinement-{key}-{kind}.webp"
            image.crop(box).save(destination / filename, lossless=True, method=5)
            figures.append(
                f'<figure><img src="{filename}" alt="{title} {desc}"><figcaption>{desc}</figcaption></figure>'
            )
        cards.append(
            f'<article class="{key}"><h2><a href="photometric-refinement.html#view-{label}">{label}番</a>　{title}</h2><div class="grid">{"".join(figures)}</div></article>'
        )
        scores[key] = row
    layers = {str(f): layer_data(stereo / f"surface-{f:02}.npz") for f in (21, 33)}
    tpl = Path(__file__).with_name("panels.html").read_text()
    (destination / "photometric-panels.html").write_text(
        tpl.replace("<!--cards-->", "".join(cards)).replace(
            "/*layers*/", json.dumps(layers)
        )
    )
    (destination / "refinement-panels.json").write_text(
        json.dumps(scores, indent=2, allow_nan=False) + "\n"
    )
