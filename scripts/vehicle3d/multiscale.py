"""Fuse native and full-size training views before the fixed Blender projection."""

import argparse
import json
from pathlib import Path

import cv2
import dense_motion as motion
import numpy as np
from novel_view import axis_distance, bounds, sources, synthesize, warp
from PIL import Image


def pair_files(cache, frame):
    return [cache / "high-res" / f"spin-{i:02}.jpg" for i in sources(frame)[:2]]


def fetch_training(cache):
    """Resolve only the 24 permitted filenames in the official spin manifest."""
    from runtime import fetch

    colours = json.loads((cache / "spin.json").read_text())["colours"]
    paths = next(
        c["imagePaths"]["highRes"]["large"] for c in colours if c["key"] == "YBU"
    )
    for frame in range(3, 37, 3):
        for i, path in zip(sources(frame)[:2], pair_files(cache, frame), strict=True):
            expected = f"/content/dam/Nissan/jp/vehicles/kicks/2606/exterior/exterior_360/ybu/g08_ybu_{i:02}.jpg.ximg.full.360.jpg"
            if i % 3 == 0 or paths[i - 1] != expected:
                raise ValueError(
                    "Unexpected training photo in high-resolution manifest"
                )
            fetch(
                "https://www-asia.nissan-cdn.net" + expected,
                path,
                offline=path.exists(),
            )
            with Image.open(path) as im:
                if im.size != (1980, 1114):
                    raise ValueError(f"Invalid full-size image {i}")


def protect_plate(blend, initial, closeup):
    """Locate the light, neutral plate before reflection can reverse its lettering."""
    mask = ((initial.min(2) > 192) & (np.ptp(initial, axis=2) < 20)).astype(np.uint8)
    components = cv2.connectedComponentsWithStats(mask)[2]
    l, t, r, b = bounds(initial)
    x, y = np.meshgrid(np.arange(initial.shape[1]), np.arange(initial.shape[0]))
    for left, top, w, h, count in components:
        cx = left + w / 2
        if not (
            45 < w < 85
            and 22 < h < 43
            and 1.4 < w / h < 2.6
            and count > w * h * 0.45
            and abs(cx - (l + r) / 2) < 130
            and t + 85 < top < b - 20
        ):
            continue
        # Preserve a feathered center band, including the wordmark. Use the
        # unmirrored full-size prediction for half of the surrounding panel.
        alpha = np.minimum(
            (w * 0.58 - abs(x - cx)) / 4, (h * 0.58 - abs(y - top - h / 2)) / 4
        ).clip(0, 1)
        safe = blend + (initial.astype("f") - blend) * alpha[..., None]
        weight = np.clip((0.33 - abs(x - cx) / (r - l)) / 0.12, 0, 1) * 0.5
        return (safe + (closeup - safe) * weight[..., None]).round().astype(np.uint8)
    raise ValueError("No central plate detected for end-on Kicks view")


def aligned_color(p, photo, flow, uv):
    """Check training correspondences both ways and under a horizontal flip."""
    region = motion.REGION

    def flip(image):
        mirrored = image.copy()
        mirrored[region] = image[region][:, ::-1]
        return mirrored

    forward = flow(p, photo)
    reverse = flow(photo, p)
    flipped = flow(flip(p), flip(photo))[:, ::-1].copy()
    flipped[..., 0] *= -1
    mean = (forward + flipped) * 0.5
    residual = mean + warp(reverse, uv - uv[0, 0] + mean)
    refined = mean - 0.33 * np.clip(residual, -1, 1)
    color = warp(photo, uv + refined).astype("f")
    mismatch = motion.blur(abs(color - p[region]).mean(2), 1.25)
    confidence = np.exp(
        -((np.linalg.norm(residual, axis=2) / 2) ** 2)
        - (np.linalg.norm(forward - flipped, axis=2) / 2) ** 2
        - mismatch / 18
    )
    return color, confidence[..., None]


def fuse(
    frame, images, cameras, layer, stereo, session, flow, initial, native, high_pair
):
    if (
        any(photo.shape != (1114, 1980, 3) for photo in high_pair)
        or len(high_pair) != 2
    ):
        raise ValueError("Expected a full-size training pair")
    estimates = []
    proposals = []
    for mirror in (False, True):
        proposal = synthesize(
            session,
            frame,
            images[: len(sources(frame))],
            cameras,
            layer,
            high_pair,
            mirror,
        )
        refined = motion.refine(
            frame, proposal, dict(zip(motion.inputs(frame), images, strict=True)), flow
        )
        estimates.append(motion.complete_edges(refined, proposal, stereo))
        proposals.append(proposal)

    result = np.rint(
        (estimates[0].astype("f") + estimates[1] + 2.0 * native) / 4
    ).astype(np.uint8)
    if abs(axis_distance(frame)) == 1:
        result = protect_plate(
            result, initial, cv2.addWeighted(proposals[0], 0.5, proposals[1], 0.5, 0)
        )
    y, x = np.mgrid[motion.REGION].astype("f")
    uv = np.stack([x, y], -1)
    a, wa = aligned_color(native, images[0], flow, uv)
    b, wb = aligned_color(native, images[1], flow, uv)
    rgb = (a * wa + b * wb) / (wa + wb + 1e-5)
    patch = result[motion.REGION].astype("f")
    result[motion.REGION] = (
        (patch + 0.7 * np.sqrt(wa * wb) * (rgb - patch))
        .clip(0, 255)
        .round()
        .astype(np.uint8)
    )
    return result


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache-dir", type=Path, required=True)
    fetch_training(parser.parse_args().cache_dir)
