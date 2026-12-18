"""Resume from verified CPU textures before a projection correction."""

import argparse
import json
import shutil
from pathlib import Path

import bumper_curve
import cockpit
import cv2
import door_surface
import edge_consensus
import end_surface
import fascia_depth
import front_transfer
import glazing_sweep
import joint_projection
import lateral_layers
import mirror_hull
import neighbour_depth
import numpy as np
import rear_pane
import roof_surface
import side_bound
import spoke_depth
import spoke_opening
import stereo_residual
import studio_floor
import surface_registration as registration
import tangent_filter
import texture_response
import tire_projection
import transfer_response
import underbody
import windshield
from cpu_capture import jpeg_profile
from cpu_study import control
from part_study import checked, render_models, save, score
from PIL import Image
from refine_photometric import TEST, TRAIN, verify_renders
from stereo_views import digest


def validate(request, checks, records, bundle):
    if (
        request.get("showcase")
        or request["source_frames"] != TRAIN + ["input"]
        or request["derived"] != checks["derived"]
        or [row["frame"] for row in records] != TEST
        or bundle["training_frames"] != TRAIN
        or not bundle["detail_fit"]["best_step"]
    ):
        raise ValueError("Expected a completed CPU detail run")
    for row in records:
        entry = request["derived"][str(row["frame"])]
        if any(
            row[key] != entry[key]
            for key in ("surface_sha256", "rig_sha256", "base_sha256")
        ):
            raise ValueError("Mismatched surface, rig or prior texture")


def require_stage(layers, x, f, after_reflection, after_bumpers=False):
    from cpu_capture import turning_pose
    from cpu_detail import reflection_angle

    if "detail_weight" not in layers or any(
        k.startswith(
            (
                "cockpit_",
                "windshield_",
                "spoke_",
                "nose_",
                "lateral_",
                "sidewall_",
                "residual_",
                "near_mirror_",
                "tangent_",
                "roof_",
                "door_",
                "end_",
                "front_transfer_",
                "front_pane_",
                "tire_",
                "underbody_",
                "recess_",
                "opening_",
                "codec_",
                "curve_",
                "rear_pane_",
                "joint_",
                "chroma_",
                "sweep_",
                "texture_",
                "fascia_",
            )
        )
        for k in layers
    ):
        raise ValueError("Missing detail or cockpit already processed")
    if after_bumpers:
        if ("cap_shift_px" in layers) != (abs(turning_pose(f, x)[2, 1]) >= 0.75):
            raise ValueError("Incomplete bumper stage")
    elif any(k.startswith(("hatch_", "cap_")) for k in layers):
        raise ValueError("Bumpers already processed")
    expected = (after_reflection or after_bumpers) and reflection_angle(f, x) <= 4
    if any(k.startswith("reflected_") for k in layers) != expected or (
        expected and "reflected_weight" not in layers
    ):
        raise ValueError("Inconsistent cached reflection stage")


def build(
    base,
    out,
    cache,
    *,
    after_reflection=False,
    after_bumpers=False,
    after_planes=False,
    after_sided=None,
):
    from audit_pairs import calibrate
    from cpu_detail import reflected

    render, views = base / "render", base / "stereo"
    request = json.loads((render / "projective-request.json").read_text())
    # Read the pre-scoring records. Never load reference images or scores here.
    records = json.loads((views / "records.json").read_text())
    meta = json.loads((render / "component-rig.json").read_text())["bundle"]
    validate(request, verify_renders(render, cache), records, meta)
    cv2.setNumThreads(4)
    cv2.ocl.setUseOpenCL(False)
    out.mkdir(parents=True, exist_ok=False)
    target, stereo = out / "render", out / "stereo"
    target.mkdir()
    stereo.mkdir()
    for name, key in [("support.npz", "mesh"), ("projection-cameras.json", "cameras")]:
        shutil.copyfile(render / name, target / name)
        request[key] = str(target / name)
    for name in ["component-rig.json", "metric-hull.npz", "contact-shadow.png"] + [
        r["file"] for r in meta["rims"].values()
    ]:
        shutil.copyfile(render / name, target / name)
    with np.load(target / "metric-hull.npz") as a:
        body, faces = a["vertices"], a["faces"]
    x = np.r_[meta["parameters"], np.ravel(meta["camera_corrections"])]
    photos = {
        i: np.asarray(
            Image.open(cache / "high-res" / f"spin-{i:02}.jpg").convert("RGB")
        )
        for i in TRAIN
    }
    shadow = np.asarray(
        Image.open(checked(target / "contact-shadow.png", meta["shadow_sha256"]))
    )
    if after_sided and after_planes:
        raise ValueError("Choose one initial stage")
    if after_planes or after_sided:
        if after_reflection or after_bumpers or "receiver" not in request:
            raise ValueError("Expected a cached projection with shadow receiver")
    else:
        mirror = mirror_hull.carve(photos, x)
        if len(mirror[0]) != meta["mirror_vertices"]:
            raise ValueError("Mirror reconstruction changed since the earlier run")
        aperture = np.asarray(meta["aperture_fit"]["parameters"])
        doors = door_surface.calibrate(x, meta["panel_profile_m"], photos)
        roof = roof_surface.calibrate(photos, x, cache)
        profile = jpeg_profile(
            {i: cache / "references" / f"spin-{i:02}.jpg" for i in TRAIN}
        )
        tangent = tangent_filter.calibrate(cache)
        texture = texture_response.calibrate(cache, profile)
        panels = end_surface.panels(body, x, photos)
        maps = side_bound.distances(photos)
        curves = bumper_curve.calibrate(x, photos)
        rear = rear_pane.calibrate(x, photos)
    depths = None
    if after_sided:
        from ray_refinement import fit_modes

        if after_sided in registration.MODES:
            depths = registration.buffers(x, (body, faces))
        weights = fit_modes(
            cache, x, (body, faces), photos, [after_sided], depths=depths
        )[after_sided]
    else:
        weights = calibrate(cache, x, body, faces)
    for row in records:
        f = row["frame"]
        entry = request["derived"][str(f)]
        name = f"frame-{f:02}.png"
        for file, key in [
            (f"depth-{f:02}.npz", "depth_sha256"),
            (f"prior-{f:02}.png", "base_sha256"),
        ]:
            shutil.copyfile(checked(views / file, row[key]), stereo / file)
        rgb = np.asarray(
            Image.open(checked(views / name, row["render_sha256"])).convert("RGB")
        )
        projector = target / f"derived-{f:02}.png"
        if not np.array_equal(
            rgb, np.asarray(Image.open(render / projector.name).convert("RGB"))
        ):
            raise ValueError("Texture differs from cached projection")
        surface = f"surface-{f:02}.npz"
        with np.load(checked(views / surface, row["surface_sha256"])) as a:
            layers = dict(a)
        if after_sided:
            from ray_refinement import replay as refine

            detail, img, mask = refine(
                rgb,
                layers,
                f,
                x,
                (body, faces),
                photos,
                render / projector.name,
                entry["sha256"],
                after_sided,
                weights,
                depths=depths,
            )
        elif after_planes:
            from reflected_detail import replay

            detail, img, mask = replay(
                rgb,
                layers,
                f,
                x,
                body,
                faces,
                photos,
                render / projector.name,
                entry["sha256"],
                weights,
            )
        else:
            require_stage(layers, x, f, after_reflection, after_bumpers)
            pred = rgb.astype("f")
            if not after_reflection and not after_bumpers:
                layers.update(reflected(pred, f, x, body, faces, photos))
                pred = pred.round().clip(0, 255).astype("f")
            if not after_bumpers:
                layers.update(
                    side_bound.composite(pred, f, x, body, faces, photos, maps)
                )
                pred = pred.round().clip(0, 255).astype("f")
            layers.update(cockpit.composite(pred, f, x, photos, aperture))
            layers.update(windshield.composite(pred, f, x, photos))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(side_bound.apply(pred, f, x, maps, front=True))
            layers.update(spoke_depth.apply(pred, f, x, meta["rims"], photos))
            layers.update(lateral_layers.apply(pred, f, x, photos, aperture))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(stereo_residual.apply(pred, f, x, photos, layers["depth"]))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(
                lateral_layers.window_frame(pred, f, x, body, faces, photos, layers)
            )
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(mirror_hull.near_finish(pred, f, x, *mirror, photos))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(tangent_filter.apply(pred, tangent))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(roof_surface.apply(pred, f, x, layers["shift"], roof))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(door_surface.apply(pred, f, x, photos, layers, doors))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(end_surface.apply(pred, f, x, panels, photos))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(front_transfer.apply(pred, f, x, body, faces, photos, layers))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(tire_projection.apply(pred, f, x, photos))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(
                underbody.apply(
                    pred, f, x, photos, shadow, meta["floor_fit"]["z_m"], layers
                )
            )
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(spoke_opening.apply(pred, f, x, photos, layers))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(transfer_response.apply(pred, layers, profile))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(bumper_curve.apply(pred, f, x, curves, cache))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(rear_pane.apply(pred, f, x, photos, rear))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(joint_projection.apply(pred, f, x, photos, layers["depth"]))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(transfer_response.chroma(pred, layers, profile))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(glazing_sweep.apply(pred, f, x, body, faces, photos))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(fascia_depth.apply(pred, f, x, photos, panels))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(texture_response.apply(pred, layers, texture))
            pred = pred.round().clip(0, 255).astype("f")
            layers.update(edge_consensus.apply(pred, f, x, photos, layers["depth"]))
            pred = pred.round().clip(0, 255).astype("f")
            detail, img, mask = neighbour_depth.finish(
                pred,
                f,
                x,
                body,
                faces,
                photos,
                layers["depth"],
                layers.get("gap_weight"),
                weights,
            )
        layers.update(detail)
        np.savez_compressed(stereo / surface, **layers)
        img.save(stereo / name)
        img.putalpha(Image.fromarray(mask.astype("uint8") * 255))
        img.save(projector)
        entry.update(sha256=digest(projector), surface_sha256=digest(stereo / surface))
        row.update(
            render_sha256=digest(stereo / name), surface_sha256=entry["surface_sha256"]
        )
    if not (after_planes or after_sided):
        studio_floor.prepare_support(request, x)
    save(target / "projective-request.json", request)
    save(stereo / "records.json", records)


if __name__ == "__main__":
    from ray_refinement import MODES
    from texture_motion import MODES as motion_modes

    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ["previous", "output", "cache-dir", "blender"]:
        parser.add_argument("--" + opt, type=Path, required=True)
    stages = parser.add_mutually_exclusive_group()
    stages.add_argument(
        "--after-reflection",
        action="store_true",
        help="Use the previous run with the opposite-side pass already applied",
    )
    stages.add_argument(
        "--after-bumpers",
        action="store_true",
        help="Repeat the cabin, frontal extent and spoke passes",
    )
    stages.add_argument(
        "--after-planes",
        action="store_true",
        help="Resume from a validated local plane projection before reflected detail",
    )
    stages.add_argument(
        "--after-sided",
        choices=MODES + motion_modes + registration.MODES,
        help="Compare depth, motion or registration corrections on a verified V63 projection (fixed keeps depth unchanged)",
    )
    args = parser.parse_args()
    out = args.output.resolve()
    build(
        args.previous,
        out,
        args.cache_dir,
        after_reflection=args.after_reflection,
        after_bumpers=args.after_bumpers,
        after_planes=args.after_planes,
        after_sided=args.after_sided,
    )
    render_models(args.blender, args.cache_dir, out)
    control(args.cache_dir, out, args.blender)
    raise SystemExit(score(args.cache_dir, args.previous / "render", out))
