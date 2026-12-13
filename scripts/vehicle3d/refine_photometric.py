"""Reconstruct training photos, render fixed geometry, and enforce RGB quality gates.

Requires acquired cache from runtime.py and optional requirements-photometric.txt.
No target image may supply appearance or geometry for the twelve blind test views.
"""

import argparse
import hashlib
import json
import os
import subprocess
import sys
from pathlib import Path

import numpy as np
from framing import texture_mask
from image_metrics import aggregate, compare_images
from PIL import Image
from quality import TARGET, passes
from reconstruction import foreground

SCRIPTS = Path(__file__).resolve().parent
TRAIN = [f for f in range(1, 37) if f % 3]
TEST = list(range(3, 37, 3))


def record_sources(request, records):
    for record in records:
        projector = request["derived"][str(record["frame"])]
        projector.update(
            source_frames=record["source_frames"],
            model_sha256=record["model_sha256"],
            flow_sha256=record.get("flow_sha256"),
            high_res_sha256=record.get("high_res_sha256", []),
            track_frames=record.get("track_frames", []),
            track_sha256=record.get("track_sha256", []),
        )


def verify_orbit(meta, cache, derived):
    bundle = meta.get("bundle")
    if bundle is not None:
        if (
            bundle["training_frames"] != TRAIN
            or bundle["device"] != "CPU"
            or any(not row.get("prior_surface_sha256") for row in derived.values())
            or np.asarray(bundle["camera_corrections"]).shape != (4, len(TRAIN))
            or not all(
                set(rim["frames"]).issubset(TRAIN) for rim in bundle["rims"].values()
            )
        ):
            raise ValueError("Invalid CPU bundle")
    elif any(row.get("prior_surface_sha256") for row in derived.values()):
        raise ValueError("CPU bundle missing")
    fit = meta.get("orbit_fit")
    updated = [bool(d.get("surface_sha256")) for d in derived.values()]
    if fit is None and not any(updated):
        return
    if fit is None or not all(updated) or fit["training_frames"] != TRAIN:
        raise ValueError("Incomplete training orbit")
    for folder, key in [
        ("high-res", "high_res_sha256"),
        ("references", "training_sha256"),
    ]:
        if fit[key] != [
            hashlib.sha256(
                (cache / folder / f"spin-{f:02}.jpg").read_bytes()
            ).hexdigest()
            for f in TRAIN
        ]:
            raise ValueError("Incorrect orbit source hashes")
    if set(fit["elevation_deg"]) != set(map(str, TRAIN)):
        raise ValueError("Incorrect orbit camera split")


def verify_renders(rendered, cache=None):
    checks = json.loads((rendered / "projective-render-checks.json").read_text())
    sources = checks["source_frames"]
    if (
        len(sources) != len(TRAIN) + 1
        or set(sources) != set(TRAIN + ["input"])
        or checks["source_image_count"] != len(sources)
    ):
        raise ValueError("Unexpected training set or held-out image in material")
    if checks.get("derived"):
        if set(checks["derived"]) != {str(f) for f in TEST}:
            raise ValueError("Expected one synthesized projector per training pair")
        hashes = {row.get("rig_sha256") for row in checks["derived"].values()}
        if hashes != {None}:
            from novel_view import MODEL_SHA256
            from part_geometry import LANDMARK_VIEWS

            rig = (rendered / "component-rig.json").read_bytes()
            meta = json.loads(rig)
            if (
                hashes != {hashlib.sha256(rig).hexdigest()}
                or cache is None
                or meta["rife_sha256"] != MODEL_SHA256
                or meta["hull_sha256"]
                != hashlib.sha256(
                    (rendered / "metric-hull.npz").read_bytes()
                ).hexdigest()
                or meta["training_frames"] != list(LANDMARK_VIEWS)
                or meta["training_sha256"]
                != [
                    hashlib.sha256(
                        (cache / "references" / f"spin-{i:02}.jpg").read_bytes()
                    ).hexdigest()
                    for i in LANDMARK_VIEWS
                ]
            ):
                raise ValueError("Invalid component calibration sources")
            verify_orbit(meta, cache, checks["derived"])
            if checks.get("receiver") is not None:
                from studio_floor import receiver

                request = json.loads((rendered / "projective-request.json").read_text())
                bundle = meta["bundle"]
                x = np.r_[bundle["parameters"], np.ravel(bundle["camera_corrections"])]
                cameras = json.loads(Path(request["cameras"]).read_text())
                if (
                    checks["receiver"] != request["receiver"]
                    or not np.allclose(
                        checks["receiver"], receiver(x, cameras), rtol=1e-8
                    )
                    or checks["derived_sampling"]
                    != ("Closest" if request["native_filter"] else "Linear")
                ):
                    raise ValueError("Invalid shadow receiver or texture sampling")
        high = bool(checks["derived"][str(TEST[0])].get("high_res_sha256"))
        tracks = bool(checks["derived"][str(TEST[0])].get("track_frames"))
        for f in TEST:
            row = checks["derived"][str(f)]
            if high:
                from multiscale import pair_files

                if (
                    cache is None
                    or not row.get("flow_sha256")
                    or row.get("high_res_sha256")
                    != [
                        hashlib.sha256(path.read_bytes()).hexdigest()
                        for path in pair_files(cache, f)
                    ]
                ):
                    raise ValueError(f"Invalid full-size training pair for {f}")
            elif row.get("high_res_sha256"):
                raise ValueError("Inconsistent full-size training pairs")
            if tracks or row.get("track_frames") or row.get("track_sha256"):
                from feature_tracks import verify

                verify(cache, f, row, high and tracks)
            file = rendered / f"derived-{f:02}.png"
            if row.get("flow_sha256") is not None:
                from dense_motion import FLOW_HASH, inputs
                from novel_view import MODEL_SHA256

                if (
                    row["flow_sha256"] != FLOW_HASH
                    or row.get("model_sha256") != MODEL_SHA256
                    or row.get("source_frames") != inputs(f)
                ):
                    raise ValueError(f"Invalid motion sources for {f}")
            elif row.get("model_sha256") is not None:
                from novel_view import MODEL_SHA256
                from novel_view import sources as expected_sources

                if row["model_sha256"] != MODEL_SHA256 or row.get(
                    "source_frames"
                ) != expected_sources(f):
                    raise ValueError(f"Invalid interpolation sources for {f}")
            elif row.get("source_frames", row["pair"]) != row["pair"]:
                raise ValueError(f"Invalid stereo sources for {f}")
            if (
                row["pair"] != [f - 1, f % 36 + 1]
                or hashlib.sha256(file.read_bytes()).hexdigest() != row["sha256"]
            ):
                raise ValueError(f"Incorrect synthesized projector for {f}")
    margins = checks.get("review_margins", {})
    if (margins or checks.get("derived")) and (
        set(margins) != {str(i) for i in range(1, 37)} | {"input"}
        or any(
            len(v) != 4 or not all(0.099 <= x < 1 for x in v) for v in margins.values()
        )
    ):
        raise ValueError("Missing or clipped review camera")
    frames = [row["frame"] for row in checks["checks"]]
    if len(frames) != len(TEST) + 1 or set(frames) != set(TEST + ["input"]):
        raise ValueError("Missing, duplicate or unexpected test views")
    for row in checks["checks"]:
        frame = row["frame"]
        label = "input" if frame == "input" else f"{frame:02}"
        file = rendered / f"frame-{label}.png"
        if (
            not 0 <= row["max_projection_error_px"] <= 0.02
            or hashlib.sha256(file.read_bytes()).hexdigest() != row["sha256"]
        ):
            raise ValueError(f"Invalid projection or render hash for {frame}")

    return checks


def gate(fitted, blind, views):
    if sorted(views) != TEST:
        raise ValueError("Expected one score for each held-out direction")
    failed = [frame for frame in TEST if not passes(views[frame])]
    a, b = passes(fitted), passes(blind) and not failed
    status = (
        ("accepted" if b else "novel-view-target-unmet")
        if a
        else ("input-target-unmet" if b else "both-targets-unmet")
    )
    return dict(
        input_target_met=a,
        blind_target_met=b,
        accepted=a and b,
        status=status,
        views_passing=len(TEST) - len(failed),
        psnr_passing=sum(
            m["psnr_db"] is None or m["psnr_db"] >= TARGET["psnr_db"]
            for m in views.values()
        ),
        ssim_passing=sum(m["ssim"] >= TARGET["ssim"] for m in views.values()),
        failed_frames=failed,
    )


def clipped_projection(projector, rgba):
    """Count visible projector pixels lost to full transparency, including shadows."""
    src = np.asarray(projector.convert("RGBA"))
    visible = (src[..., 3] > 0) & (src[..., :3].min(2) < 241)
    return int(np.count_nonzero(visible & (np.asarray(rgba)[..., 3] == 0)))


def evaluate(cache, rendered, *, write=True):
    checks = verify_renders(rendered, cache)
    rows = []
    for frame in ["input"] + TEST:
        source = cache / (
            "reference.jpg" if frame == "input" else f"references/spin-{frame:02}.jpg"
        )
        reference = Image.open(source).convert("RGB")
        name = "input" if frame == "input" else f"{frame:02}"
        output = rendered / f"frame-{name}.png"
        rgba = Image.open(output).convert("RGBA")
        if reference.size != rgba.size:
            raise ValueError(
                "Evaluation requires native resolution without registration/warping"
            )
        white = Image.new("RGBA", rgba.size, "white")
        white.alpha_composite(rgba)
        mask = foreground(reference)
        opaque = np.asarray(rgba)[:, :, 3] > 127
        row = dict(
            frame=frame,
            missing_foreground_pixels=int(np.count_nonzero(mask & ~opaque)),
            foreground_pixels=int(mask.sum()),
            source_sha256=hashlib.sha256(source.read_bytes()).hexdigest(),
            render_sha256=hashlib.sha256(output.read_bytes()).hexdigest(),
            metrics=compare_images(
                np.asarray(reference),
                np.asarray(white.convert("RGB")),
                mask,
                opaque,
            ),
        )
        if frame in TEST and checks.get("derived"):
            with Image.open(rendered / f"derived-{name}.png") as projector:
                row["clipped_projection_pixels"] = clipped_projection(projector, rgba)
        row["passed"] = passes(row["metrics"]["reference_roi"])
        rows.append(row)
    blind = aggregate([row["metrics"] for row in rows[1:]])
    fitted = rows[0]["metrics"]["reference_roi"]
    result = dict(
        schema_version=4,
        derived_projectors=len(checks.get("derived", {})),
        review_cameras=len(checks.get("review_margins", {})),
        target=TARGET,
        input_is_training_supervision=True,
        training_frames=TRAIN,
        input_training_images=1,
        blind_test_frames=TEST,
        method="fixed perspective visual hull with view-dependent photographic radiance",
        physical_accuracy_certified=False,
        physical_albedo_recovered=False,
        evaluation="frozen source-defined vehicle ROI; native RGB; white compositing; no post-render alignment",
        input=fitted,
        blind_test=blind,
        rows=rows,
        **gate(
            fitted,
            blind["reference_roi"],
            {r["frame"]: r["metrics"]["reference_roi"] for r in rows[1:]},
        ),
    )
    if write:
        (rendered / "refinement-metrics.json").write_text(
            json.dumps(result, indent=2) + "\n"
        )
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache-dir", type=Path, required=True)
    parser.add_argument("--output", type=Path)
    parser.add_argument("--blender", type=Path)
    parser.add_argument(
        "--evaluate-only",
        type=Path,
        help="Score an existing render directory without refitting",
    )
    parser.add_argument(
        "--stereo",
        action="store_true",
        help="Use training-only stereo projections and save their separate scores",
    )
    parser.add_argument("--rife", type=Path, help="Pinned RIFE ONNX file for --stereo")
    parser.add_argument(
        "--raft", type=Path, help="Pinned RAFT checkpoint for motion refinement"
    )
    parser.add_argument(
        "--high-res",
        action="store_true",
        help="Use cached full-size training photos with --raft",
    )
    args = parser.parse_args()
    if args.high_res and not args.raft:
        parser.error("--high-res requires --raft")
    if args.raft and not args.rife:
        parser.error("--raft requires --rife")
    if args.rife and not args.stereo:
        parser.error("--rife requires --stereo")
    if args.evaluate_only and args.stereo:
        parser.error("--stereo requires a reconstruction run")
    cache = args.cache_dir.resolve()
    if args.evaluate_only:
        result = evaluate(cache, args.evaluate_only.resolve())
    else:
        if not args.blender or not args.output:
            parser.error(
                "--blender and a fresh --output are required for reconstruction"
            )
        out = args.output.resolve()
        out.mkdir(parents=True, exist_ok=False)
        events = out / "events.jsonl"

        def run(stage, command, allowed=(0,)):
            with events.open("a") as log:
                log.write(
                    json.dumps(
                        dict(
                            stage=stage,
                            state="started",
                            command=[str(c) for c in command],
                        )
                    )
                    + "\n"
                )
            try:
                with (out / f"{stage}.log").open("w") as log:
                    process = subprocess.run(
                        [str(c) for c in command],
                        check=False,
                        timeout=1800,
                        stdout=log,
                        stderr=subprocess.STDOUT,
                        env={**os.environ, "VEHICLE3D_OUT": str(out / "render")},
                    )
                if process.returncode not in allowed:
                    process.check_returncode()
            except (OSError, subprocess.SubprocessError) as exc:
                with events.open("a") as log:
                    log.write(
                        json.dumps(dict(stage=stage, state="failed", error=str(exc)))
                        + "\n"
                    )
                raise
            with events.open("a") as log:
                log.write(
                    json.dumps(
                        dict(
                            stage=stage, state="completed", exit_code=process.returncode
                        )
                    )
                    + "\n"
                )

        run(
            "sfm",
            [
                sys.executable,
                SCRIPTS / "sfm_refine.py",
                "--cache-dir",
                cache,
                "--output",
                out / "sfm",
            ],
        )
        run(
            "hull",
            [
                sys.executable,
                SCRIPTS / "perspective_model.py",
                "--sfm",
                out / "sfm",
                "--cache-dir",
                cache,
                "--output",
                out / "model",
                "--resolution",
                "512",
            ],
        )
        run(
            "input-pose",
            [
                sys.executable,
                SCRIPTS / "localize_input.py",
                "--sfm",
                out / "sfm",
                "--model",
                out / "model",
                "--cache-dir",
                cache,
                "--output",
                out / "input-pose",
            ],
        )
        textures = out / "textures"
        textures.mkdir(exist_ok=True)
        for frame in TRAIN + ["input"]:
            file = "input.png" if frame == "input" else f"spin-{frame:02}.png"
            source = cache / (
                "reference.jpg"
                if frame == "input"
                else f"references/spin-{frame:02}.jpg"
            )
            image = Image.open(source).convert("RGBA")
            image.putalpha(Image.fromarray(texture_mask(image).astype(np.uint8) * 255))
            image.save(textures / file)
        render = out / "render"
        render.mkdir(exist_ok=True)
        request = dict(
            mesh=str(out / "model/perspective-mesh.npz"),
            cameras=str(out / "input-pose/cameras-with-input.json"),
            texture_dir=str(textures),
            source_frames=TRAIN + ["input"],
            render_frames=["input"] + TEST,
            weight_power=256,
            input_confidence=4,
        )
        from framing import fit_camera, prepare_projectors

        if args.stereo:
            from stereo_views import generate

            stereo = out / "stereo"
            stereo.mkdir()
            original_mesh = Path(request["mesh"])
            original_cameras = Path(request["cameras"])
            # Build all projections from the training photos before opening test RGB.
            records = generate(
                cache,
                original_mesh,
                original_cameras,
                stereo,
                args.rife,
                args.raft,
                args.high_res,
            )
            request = prepare_projectors(request, stereo, render)
            record_sources(request, records)
        else:
            vertices = np.load(request["mesh"])["vertices"]
            cameras = json.loads(Path(request["cameras"]).read_text())
            request["review"] = {
                str(k): fit_camera(vertices, cameras[str(k)])
                for k in [*range(1, 37), "input"]
            }
        (render / "projective-request.json").write_text(json.dumps(request, indent=2))
        run(
            "render",
            [
                args.blender,
                "--background",
                "--factory-startup",
                "--python-exit-code",
                "1",
                "--threads",
                "8",
                "--python",
                SCRIPTS / "render_projective.py",
            ],
        )
        result = evaluate(cache, render)
        with events.open("a") as log:
            log.write(
                json.dumps(
                    dict(
                        stage="quality",
                        state=result["status"],
                        blind=result["blind_test"]["reference_roi"],
                    )
                )
                + "\n"
            )
        if args.stereo:
            from stereo_views import digest
            from stereo_views import evaluate as evaluate_stereo

            comparison = evaluate_stereo(cache, stereo, records)
            comparison.update(
                mesh_sha256=digest(original_mesh),
                cameras_sha256=digest(original_cameras),
            )
            (stereo / "stereo-metrics.json").write_text(
                json.dumps(comparison, indent=2, allow_nan=False) + "\n"
            )
            print(
                json.dumps(
                    {"stereo_diagnostic": comparison["aggregate"]["reference_roi"]},
                    indent=2,
                )
            )
    print(
        json.dumps(
            {
                k: result[k]
                for k in [
                    "status",
                    "input",
                    "blind_test",
                    "input_target_met",
                    "blind_target_met",
                    "accepted",
                ]
            },
            indent=2,
        )
    )
    return 0 if result["accepted"] else 2


if __name__ == "__main__":
    raise SystemExit(main())
