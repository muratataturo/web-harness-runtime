"""Refine the cached orbit with CPU bundle adjustment and multiview stereo."""

import argparse
import json
import shutil
from pathlib import Path

import bumper_curve
import cabin_rays
import cockpit
import cv2
import depth_blend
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
import perimeter
import plate_fit
import rear_pane
import roof_surface
import side_aperture
import side_bound
import sill_gap
import spoke_depth
import spoke_opening
import stereo_residual
import studio_floor
import tangent_filter
import texture_response
import tire_projection
import transfer_response
import underbody
import windshield
from cpu_bake import bake
from cpu_body import carve, panel_profile, texture
from cpu_bundle import solve
from cpu_capture import camera_response, compensate, jpeg_profile
from cpu_mesh import refine_body
from cpu_surface import refine
from feature_tracks import frames
from framing import texture_mask
from oblique import apply as apply_oblique
from oblique import rim_detail
from orbit_refinement import match
from panel_optics import apply as apply_optics
from part_geometry import LANDMARK_VIEWS, locate
from part_study import baseline, checked, render_models, save, score
from PIL import Image
from refine_photometric import TEST, TRAIN, evaluate
from stereo_views import digest


def calibrate(cache, render, target):
    rig = json.loads((render / "component-rig.json").read_text())
    if "orbit_fit" not in rig or "bundle" in rig:
        raise ValueError("Expected the completed 24-view orbit")
    initial = rig["orbit_fit"]
    native = {i: cache / "references" / f"spin-{i:02}.jpg" for i in TRAIN}
    high = {i: cache / "high-res" / f"spin-{i:02}.jpg" for i in TRAIN}
    matches = match({i: cv2.imread(str(file), 0) for i, file in high.items()})
    gray = {i: cv2.imread(str(native[i]), 0) for i in LANDMARK_VIEWS}
    obs = {f: np.array([locate(gray, f, j) for j in (1, -1)]) for f in LANDMARK_VIEWS}
    values = np.r_[
        initial["parameters"], [initial["elevation_deg"][str(i)] for i in TRAIN]
    ]
    params, points, meta = solve(matches, values, obs)
    meta.update(
        training_frames=TRAIN,
        parameters=params[:9].tolist(),
        camera_corrections=params[9:].reshape(4, -1).tolist(),
        device="CPU",
        rims={},
    )
    photos = {i: Image.open(path).convert("RGB") for i, path in native.items()}
    full = {i: np.asarray(Image.open(path).convert("RGB")) for i, path in high.items()}
    profile = panel_profile(points)
    meta.update(
        panel_profile_m={
            "height": profile[0].tolist(),
            "half_width": profile[1].tolist(),
        },
        windshield_frames=[31, 32, 34],
    )
    v, t = carve(photos, params, profile=profile)
    refined, rgb = refine_body(v, t, full, params)
    refined, rgb, meta["colour_fit"] = bake(
        refined, t, rgb, params, {f: np.asarray(photo) for f, photo in photos.items()}
    )
    refined, rgb, meta["plate_fit"] = plate_fit.refine(
        refined,
        t,
        rgb.round().clip(0, 255).astype("uint8"),
        params,
        {f: np.asarray(photo) for f, photo in photos.items()},
        full,
    )
    motion = np.linalg.norm(refined - v, axis=1)
    v = refined
    shadow = target / "contact-shadow.png"
    print("Fitting shadow and window candidates", flush=True)
    texture_map, meta["floor_fit"] = studio_floor.calibrate(
        photos, params, meta["colour_fit"]
    )
    cabin, meta["cabin_fit"] = cabin_rays.calibrate(photos, params)
    aperture, meta["aperture_fit"] = side_aperture.calibrate(full, params)
    meta["gap_fit"] = sill_gap.calibrate(full, params, meta["colour_fit"])
    mirror = mirror_hull.carve(full, params)
    meta["mirror_vertices"] = len(mirror[0])
    Image.fromarray(texture_map).save(shadow)
    meta.update(
        shadow_sha256=digest(shadow),
        displacement_median_m=float(np.median(motion)),
        displacement_max_m=float(motion.max()),
        turning_pose=True,
    )

    hull = target / "metric-hull.npz"
    np.savez_compressed(
        hull,
        vertices=v,
        faces=t,
        rgb=rgb.round().clip(0, 255).astype("uint8"),
        landmarks=points,
    )
    meta.update(vertices=len(v), faces=len(t), spacing_m=0.012)
    for sign in (1, -1):
        for axle in (1, -1):
            name = ("Front" if axle == 1 else "Rear") + (" L" if sign == 1 else " R")
            offsets, atlas, ids = texture(params, full, sign, axle)
            path = target / ("rim-" + name.replace(" ", "-") + ".png")
            Image.fromarray(atlas).save(path)
            meta["rims"][name] = {
                "file": path.name,
                "sha256": digest(path),
                "frames": ids,
                "offset_m": offsets.tolist(),
            }
    rig.update(
        bundle=meta,
        hull_sha256=digest(hull),
        base_rig_sha256=digest(render / "component-rig.json"),
    )
    print("Bundle", meta["before"], meta["after"], flush=True)
    save(target / "component-rig.json", rig)
    return params, meta, texture_map, cabin, mirror, aperture, full


def build(cache, render, stereo, out, learn_detail=False):
    request, rows = baseline(cache, render, stereo)
    cv2.ocl.setUseOpenCL(False)
    cv2.setNumThreads(6)
    out.mkdir(parents=True, exist_ok=False)
    target = out / "render"
    views = out / "stereo"
    target.mkdir()
    views.mkdir()
    params, meta, shadow, cabin, mirror, aperture, full = calibrate(
        cache, render, target
    )
    profile = jpeg_profile(
        {i: cache / "references" / f"spin-{i:02}.jpg" for i in TRAIN}
    )
    with np.load(target / "metric-hull.npz") as model:
        body, faces = model["vertices"], model["faces"]
    if learn_detail:
        import audit_pairs
        import cpu_detail

        weights = audit_pairs.calibrate(cache, params, body, faces)

        labels = {
            i: Image.open(cache / "references" / f"spin-{i:02}.jpg").convert("RGB")
            for i in TRAIN
        }
        doors = door_surface.calibrate(params, meta["panel_profile_m"], full)
        roof = roof_surface.calibrate(full, params, cache)
        tangent = tangent_filter.calibrate(cache)
        texture = texture_response.calibrate(cache, profile)
        panels = end_surface.panels(body, params, full)
        maps = side_bound.distances(full)
        curves = bumper_curve.calibrate(params, full)
        rear = rear_pane.calibrate(params, full)
        net, report = cpu_detail.calibrate(params, body, faces, full, labels)
        rig_file = target / "component-rig.json"
        rig = json.loads(rig_file.read_text())
        rig["bundle"]["detail_fit"] = report
        save(rig_file, rig)
    rig_hash = digest(target / "component-rig.json")
    for name, key in [("support.npz", "mesh"), ("projection-cameras.json", "cameras")]:
        shutil.copyfile(render / name, target / name)
        request[key] = str(target / name)
    gray = perimeter.channels(full)
    source_depths = {}
    records = []
    for f, row in rows.items():
        print("Synthesizing", f, flush=True)
        name = f"frame-{f:02}.png"
        depth = f"depth-{f:02}.npz"
        shutil.copyfile(checked(stereo / depth, row["depth_sha256"]), views / depth)
        src = checked(stereo / name, row["render_sha256"])
        rgb = np.asarray(Image.open(src).convert("RGB"))
        file = target / f"derived-{f:02}.png"
        if not np.array_equal(
            rgb, np.asarray(Image.open(render / file.name).convert("RGB"))
        ):
            raise ValueError("Stale baseline projector")
        photos = {i: full[i] for i in frames(f)[:4]}
        prior = checked(stereo / f"surface-{f:02}.npz", row["surface_sha256"])
        if request["derived"][str(f)]["surface_sha256"] != digest(prior):
            raise ValueError("Mismatched prior surface")
        with np.load(prior) as data:
            if list(data["origin"]) != [128, 64] or data["depth"].shape != (432, 896):
                raise ValueError("Unexpected depth map coordinates")
            shift = data["shift"]
            pred, z = refine(f, params, rgb, photos, data["depth"], shift)
        if not np.isfinite(z).all() or np.min(z) <= 0:
            raise ValueError("Invalid surface depth")
        surface = views / f"surface-{f:02}.npz"
        pred = camera_response(compensate(f, params, pred, z, shift), profile)
        pred, layers = apply_optics(f, params, body, photos, shift, pred)
        pred, extra = apply_oblique(f, params, body, faces, meta["rims"], photos, pred)
        layers.update(extra)
        output = pred.astype("f")
        layers["floor_weight"] = studio_floor.composite(
            output,
            f,
            params,
            meta["colour_fit"],
            body,
            shadow,
            meta["floor_fit"]["z_m"],
        )
        layers.update(cabin_rays.composite(output, f, params, cabin))
        layers.update(mirror_hull.composite(output, f, params, *mirror, full))
        layers.update(perimeter.opposite(output, f, params, body, faces, full))
        layers["boundary_weight"] = perimeter.recover(output, f, params, full, gray)
        layers.update(side_aperture.composite(output, f, params, full, aperture))
        layers.update(rim_detail(output, f, params, meta["rims"], full))
        layers.update(
            mirror_hull.far_housing(
                output, f, params, *mirror, full, body, faces, source_depths
            )
        )
        layers.update(
            sill_gap.composite(
                output,
                f,
                params,
                meta["colour_fit"],
                meta["gap_fit"],
                shadow,
                meta["floor_fit"]["z_m"],
            )
        )
        floor = np.maximum(layers["floor_weight"], layers.get("gap_weight", 0))
        layers.update(
            perimeter.grazing_detail(output, f, params, body, faces, full, floor)
        )
        layers.update(
            depth_blend.composite(output, f, params, body, faces, full, aperture)
        )
        pred = output.round().clip(0, 255).astype("uint8")
        if learn_detail:
            adjusted = pred.astype("f")
            layers.update(
                cpu_detail.composite(adjusted, f, params, body, faces, full, net)
            )
            pred = adjusted.round().clip(0, 255).astype("uint8")
            adjusted = pred.astype("f")
            layers.update(cpu_detail.reflected(adjusted, f, params, body, faces, full))
            pred = adjusted.round().clip(0, 255).astype("uint8")
            adjusted = pred.astype("f")
            layers.update(
                side_bound.composite(adjusted, f, params, body, faces, full, maps)
            )
            pred = adjusted.round().clip(0, 255).astype("uint8")
            adjusted = pred.astype("f")
            layers.update(cockpit.composite(adjusted, f, params, full, aperture))
            layers.update(windshield.composite(adjusted, f, params, full))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(side_bound.apply(adjusted, f, params, maps, front=True))
            layers.update(spoke_depth.apply(adjusted, f, params, meta["rims"], full))
            layers.update(lateral_layers.apply(adjusted, f, params, full, aperture))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(stereo_residual.apply(adjusted, f, params, full, z))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(
                lateral_layers.window_frame(
                    adjusted, f, params, body, faces, full, layers
                )
            )
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(mirror_hull.near_finish(adjusted, f, params, *mirror, full))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(tangent_filter.apply(adjusted, tangent))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(roof_surface.apply(adjusted, f, params, shift, roof))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(door_surface.apply(adjusted, f, params, full, layers, doors))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(end_surface.apply(adjusted, f, params, panels, full))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(
                front_transfer.apply(adjusted, f, params, body, faces, full, layers)
            )
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(tire_projection.apply(adjusted, f, params, full))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(
                underbody.apply(
                    adjusted, f, params, full, shadow, meta["floor_fit"]["z_m"], layers
                )
            )
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(spoke_opening.apply(adjusted, f, params, full, layers))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(transfer_response.apply(adjusted, layers, profile))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(bumper_curve.apply(adjusted, f, params, curves, cache))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(rear_pane.apply(adjusted, f, params, full, rear))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(joint_projection.apply(adjusted, f, params, full, z))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(transfer_response.chroma(adjusted, layers, profile))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(glazing_sweep.apply(adjusted, f, params, body, faces, full))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(fascia_depth.apply(adjusted, f, params, full, panels))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(texture_response.apply(adjusted, layers, texture))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            layers.update(edge_consensus.apply(adjusted, f, params, full, z))
            adjusted = adjusted.round().clip(0, 255).astype("f")
            detail, img, mask = neighbour_depth.finish(
                adjusted,
                f,
                params,
                body,
                faces,
                full,
                z,
                layers.get("gap_weight"),
                weights,
            )
            layers.update(detail)
        else:
            img = Image.fromarray(pred)
            mask = texture_mask(img)
        np.savez_compressed(surface, depth=z, origin=[128, 64], shift=shift, **layers)
        img.save(views / name)
        img.putalpha(Image.fromarray(mask.astype("uint8") * 255))
        img.save(file)
        shutil.copyfile(src, views / f"prior-{f:02}.png")
        metadata = {
            "rig_sha256": rig_hash,
            "surface_sha256": digest(surface),
            "base_sha256": digest(src),
            "prior_surface_sha256": digest(prior),
        }
        request["derived"][str(f)].update(sha256=digest(file), **metadata)
        record = {
            k: v
            for k, v in row.items()
            if k not in ("metrics", "passed", "reference_sha256", "glass_trial")
        }
        record.update(render_sha256=digest(views / name), **metadata)
        records.append(record)
    request["native_filter"] = True
    studio_floor.prepare_support(request, params)
    save(target / "projective-request.json", request)
    save(views / "records.json", records)


def control(cache, output, blender):
    """Render identical projections with the previous Blender sampling settings."""
    target = output / "control" / "render"
    target.mkdir(parents=True, exist_ok=False)
    render = output / "render"
    request = json.loads((render / "projective-request.json").read_text())
    request["native_filter"] = False
    for name in ["component-rig.json", "metric-hull.npz"] + [
        f"derived-{f:02}.png" for f in TEST
    ]:
        shutil.copyfile(render / name, target / name)
    save(target / "projective-request.json", request)
    render_models(blender, cache, target.parent, parts=False)
    return evaluate(cache, target)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    for opt in ["cache-dir", "render", "stereo", "output", "blender"]:
        parser.add_argument("--" + opt, required=True, type=Path)
    parser.add_argument("--learn-detail", action="store_true")
    args = parser.parse_args()
    output = args.output.resolve()
    build(args.cache_dir, args.render, args.stereo, output, args.learn_detail)
    render_models(args.blender, args.cache_dir, output)
    control(args.cache_dir, output, args.blender)
    raise SystemExit(score(args.cache_dir, args.render, output))
