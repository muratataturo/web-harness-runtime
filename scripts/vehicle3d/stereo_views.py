"""Calibrated plane sweep for the missing angles of the 36-frame turntable.

This is a view-dependent depth renderer. It does not modify the fixed Blender
mesh. The depth search uses the bracketing pair and training geometry. Optional
RIFE synthesis can also use the outer training neighbors. Target RGB is first opened by the separate scoring stage.
"""

import argparse
import hashlib
import json
from pathlib import Path

import cv2
import dense_motion
import feature_tracks
import multiscale
import numpy as np
from image_metrics import aggregate, compare_images
from novel_view import MODEL_SHA256, load_model, sources, synthesize
from PIL import Image
from quality import TARGET, passes
from reconstruction import foreground
from refine_photometric import TEST, TRAIN
from scipy.ndimage import distance_transform_edt
from scipy.spatial.transform import Rotation


def midpoint(left, right):
    """Half of the relative rigid motion in camera coordinates (SE(3))."""
    r1, r2 = (np.asarray(c["R"]) for c in (left, right))
    t1, t2 = (np.asarray(c["t"]) for c in (left, right))
    half = Rotation.from_rotvec(
        Rotation.from_matrix(r2 @ r1.T).as_rotvec() / 2
    ).as_matrix()
    # Applying the same step twice must recover the second camera.
    translation = np.linalg.solve(np.eye(3) + half, half @ t1 + t2)
    return half @ r1, translation


def depth_prior(vertices, K, R, t, shape):
    height, width = shape
    points = vertices @ R.T + t
    if not np.isfinite(points).all() or np.min(points[:, 2]) <= 0:
        raise ValueError("Invalid hull depth")
    uv = points @ K.T
    x, y = np.rint(uv[:, :2] / uv[:, 2:]).astype(int).T
    if x.min() < 0 or x.max() >= width or y.min() < 0 or y.max() >= height:
        raise ValueError("Hull outside image")
    # Splat the nearest surface then extend it a short distance past the
    # silhouette so stereo can recover details lost during carving.
    missing = np.float32(points[:, 2].max() * 2)
    depth = np.full(shape, missing, np.float32)
    np.minimum.at(depth, (y, x), points[:, 2])
    depth = cv2.medianBlur(cv2.erode(depth, np.ones((5, 5), np.uint8)), 5)
    y, x = np.where(depth < missing)
    region = np.s_[
        max(0, y.min() - 20) : min(height, y.max() + 20),
        max(0, x.min() - 20) : min(width, x.max() + 20),
    ]
    z = depth[region]
    nearest = distance_transform_edt(
        z == missing, return_indices=True, return_distances=False
    )
    return region, cv2.GaussianBlur(z[tuple(nearest)], (0, 0), 3)


def render(vertices, cameras, images):
    """Search depths along target rays using agreement in the source cameras."""
    left, right = cameras
    K = np.asarray(left["K"])
    if not np.allclose(K, right["K"]) or images[0].shape != images[1].shape:
        raise ValueError("Turntable views must share intrinsics and image size")
    R, t = midpoint(left, right)
    region, z = depth_prior(vertices, K, R, t, images[0].shape[:2])
    y, x = np.mgrid[region]
    rays = np.stack([x, y, np.ones_like(x)], axis=-1) @ np.linalg.inv(K).T @ R
    projections = []
    for im, camera in zip(images, cameras, strict=True):
        ri, ti = np.asarray(camera["R"]), np.asarray(camera["t"])
        projections.append(
            (
                im,
                (rays @ ri.T @ K.T).astype("f"),
                ((ti - ri @ R.T @ t) @ K.T).astype("f"),
            )
        )

    def sample(depth):
        for im, direction, base in projections:
            homogeneous = direction * depth[:, :, None] + base
            uv = homogeneous[:, :, :2] / homogeneous[:, :, 2:]
            yield cv2.remap(
                im,
                uv,
                None,
                cv2.INTER_LINEAR,
                borderMode=cv2.BORDER_CONSTANT,
                borderValue=(255, 255, 255),
            )

    # SfM scale is arbitrary. Express search range and smoothing in units
    # of the camera distance, normalized to a nominal 3.8-unit orbit.
    scale = np.float32(np.linalg.norm(t) / 3.8)
    offsets = np.arange(-15, 46, dtype=np.float32) / 100
    costs = np.empty((len(offsets), *z.shape), np.float32)
    for i, offset in enumerate(offsets):
        a, b = sample(z + offset * scale)
        error = np.minimum(cv2.absdiff(a, b).astype("f").mean(2), 50)
        costs[i] = (
            cv2.boxFilter(error, -1, (7, 7)) + cv2.boxFilter(error, -1, (25, 25))
        ) * 0.5 + abs(offset) * 17
    delta = offsets[costs.argmin(0)]
    for _ in range(3):
        local = cv2.GaussianBlur(delta, (0, 0), 6)
        penalty = np.minimum(np.abs(offsets[:, None, None] - local) * 140, 12)
        delta = offsets[(costs + penalty).argmin(0)]
    delta = cv2.bilateralFilter(cv2.medianBlur(delta, 5), 7, 0.035, 2)
    depth = z + delta * scale
    if (
        not np.isfinite(depth).all()
        or depth.min() <= 0
        or depth.max() > 2 * np.linalg.norm(t)
    ):
        raise ValueError("Stereo depth outside camera range")
    a, b = sample(depth)
    result = np.full_like(images[0], 255)
    result[region] = cv2.addWeighted(a, 0.5, b, 0.5, 0)
    # Depth plus pose allows unprojection of every sample into the SfM frame.
    return result, dict(depth=depth, R=R, t=t, K=K, origin=[x.min(), y.min()])


def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()


def generate(cache, mesh, camera_file, out, rife=None, raft=None, high_res=False):
    if high_res and not raft:
        raise ValueError("--high-res requires --raft")
    if raft and not rife:
        raise ValueError("RAFT requires RIFE")
    flow = dense_motion.load_flow(raft) if raft else None
    session = load_model(rife) if rife else None
    vertices = np.load(mesh)["vertices"]
    poses = json.loads(camera_file.read_text())
    records = []
    for frame in TEST:
        pair = [frame - 1, frame % 36 + 1]
        cameras = [poses[str(f)] for f in pair]
        if any(f not in TRAIN or c.get("interpolated") for f, c in zip(pair, cameras)):
            raise ValueError("Incomplete training pair")
        used = sources(frame) if session else pair
        count = len(used)
        if flow:
            used = dense_motion.inputs(frame)
        if not set(used).issubset(TRAIN):
            raise ValueError("Unexpected held-out source")
        files = [cache / "references" / f"spin-{f:02}.jpg" for f in used]
        images = [np.asarray(Image.open(file).convert("RGB")) for file in files]
        stereo, data = render(vertices, cameras, images[:2])
        rgb = stereo
        if session:
            rgb = synthesize(session, frame, images[:count], cameras, data)
        if flow:
            initial = rgb
            refined = dense_motion.refine(
                frame, rgb, dict(zip(used, images, strict=True)), flow
            )
            rgb = dense_motion.complete_edges(refined, rgb, stereo)
        high_files = multiscale.pair_files(cache, frame) if high_res else []
        if high_res:
            pair_rgb = [
                np.asarray(Image.open(path).convert("RGB")) for path in high_files
            ]
            rgb = multiscale.fuse(
                frame,
                images,
                cameras,
                data,
                stereo,
                session,
                flow,
                initial,
                rgb,
                pair_rgb,
            )
            track_files = feature_tracks.files(cache, frame)
            photos = {
                i: np.asarray(Image.open(path).convert("RGB"))
                for i, path in zip(
                    feature_tracks.frames(frame), track_files, strict=True
                )
            }
            rgb = feature_tracks.refine(frame, rgb, photos, flow)
        image = out / f"frame-{frame:02}.png"
        layer = out / f"depth-{frame:02}.npz"
        Image.fromarray(rgb).save(image)
        np.savez_compressed(layer, **data)
        records.append(
            dict(
                frame=frame,
                source_frames=used,
                model_sha256=MODEL_SHA256 if session else None,
                flow_sha256=dense_motion.FLOW_HASH if flow else None,
                source_sha256=list(map(digest, files)),
                high_res_sha256=list(map(digest, high_files)),
                track_frames=feature_tracks.frames(frame) if high_res else [],
                track_sha256=list(map(digest, track_files)) if high_res else [],
                render_sha256=digest(image),
                depth_sha256=digest(layer),
            )
        )
    return records


def evaluate(cache, out, records):
    if [r["frame"] for r in records] != TEST:
        raise ValueError("Expected all 12 test views in order")
    model = records[0].get("model_sha256")
    if model not in (None, MODEL_SHA256) or any(
        r.get("model_sha256") != model for r in records
    ):
        raise ValueError("Unexpected interpolation model")
    flow = records[0].get("flow_sha256")
    if (flow is not None and (flow != dense_motion.FLOW_HASH or not model)) or any(
        r.get("flow_sha256") != flow for r in records
    ):
        raise ValueError("Invalid motion model")
    high_res = bool(records[0].get("high_res_sha256"))
    if high_res and not flow:
        raise ValueError("Missing motion model for high-resolution sources")
    tracks = bool(records[0].get("track_frames"))
    orbit = bool(records[0].get("surface_sha256"))
    bundle = bool(records[0].get("prior_surface_sha256"))
    comparison = []
    for row in records:
        frame = row["frame"]
        image = out / f"frame-{frame:02}.png"
        pair = [frame - 1, frame % 36 + 1]
        used = sources(frame) if model else pair
        if flow:
            used = dense_motion.inputs(frame)
        if row["source_frames"] != used or row["source_sha256"] != [
            digest(cache / "references" / f"spin-{f:02}.jpg") for f in used
        ]:
            raise ValueError("Stereo source mismatch")
        high_files = multiscale.pair_files(cache, frame) if high_res else []
        if row.get("high_res_sha256", []) != list(map(digest, high_files)):
            raise ValueError("High-resolution source mismatch")
        if tracks or row.get("track_frames") or row.get("track_sha256"):
            feature_tracks.verify(cache, frame, row, high_res and tracks)
        if row["depth_sha256"] != digest(out / f"depth-{frame:02}.npz"):
            raise ValueError("Stereo depth changed before scoring")
        if row["render_sha256"] != digest(image):
            raise ValueError("Render changed before scoring")
        if bool(row.get("surface_sha256")) != orbit or (
            orbit
            and (
                not tracks
                or not row.get("rig_sha256")
                or row["surface_sha256"] != digest(out / f"surface-{frame:02}.npz")
            )
        ):
            raise ValueError("Mismatched orbit depths")
        source = cache / "references" / f"spin-{frame:02}.jpg"
        reference = Image.open(source).convert("RGB")
        rgb = np.asarray(Image.open(image).convert("RGB"))
        row["reference_sha256"] = digest(source)
        row["metrics"] = compare_images(
            np.asarray(reference), rgb, foreground(reference)
        )
        if bool(row.get("prior_surface_sha256")) != bundle or (bundle and not orbit):
            raise ValueError("Mixed bundle records")
        if orbit:
            # Diagnostic only. Neither variant selection nor image generation runs here.
            label = "prior" if bundle else "glass"
            variant = out / f"{label}-{frame:02}.png"
            if bundle and digest(variant) != row["base_sha256"]:
                raise ValueError("Wrong comparison baseline")
            test = compare_images(
                np.asarray(reference),
                np.asarray(Image.open(variant).convert("RGB")),
                foreground(reference),
            )
            comparison.append(test)
            row["prior" if bundle else "glass_trial"] = dict(
                sha256=digest(variant), reference_roi=test["reference_roi"]
            )
        row["passed"] = passes(row["metrics"]["reference_roi"])
    summary = aggregate([r["metrics"] for r in records])
    return dict(
        **(
            {
                ("prior" if bundle else "glass_trial"): aggregate(comparison)[
                    "reference_roi"
                ]
            }
            if orbit
            else {}
        ),
        method="CPU bundle adjustment + depth refinement + angular interpolation"
        if bundle
        else "24-view orbit fit + tracked triangulation + depth-guided appearance"
        if orbit
        else "multiscale calibrated stereo + RIFE + RAFT + subpixel tracks + wheel and cabin reprojection"
        if tracks and records[0].get("rig_sha256")
        else "multiscale calibrated stereo + RIFE + RAFT + subpixel tracks"
        if tracks
        else "multiscale calibrated stereo + RIFE + RAFT"
        if high_res
        else "calibrated stereo + RIFE + RAFT"
        if flow
        else "calibrated stereo + RIFE"
        if model
        else "view-dependent calibrated stereo depth, Python/OpenCV",
        target=TARGET,
        training_frames=TRAIN,
        test_frames=TEST,
        rows=records,
        aggregate=summary,
        views_passing=sum(r["passed"] for r in records),
        target_met=passes(summary["reference_roi"])
        and all(r["passed"] for r in records),
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    for key in ["cache-dir", "mesh", "cameras", "output"]:
        parser.add_argument("--" + key, type=Path, required=True)
    parser.add_argument("--rife", type=Path)
    parser.add_argument("--raft", type=Path)
    parser.add_argument("--high-res", action="store_true")
    args = parser.parse_args()
    if args.raft and not args.rife:
        parser.error("--raft requires --rife")
    out = args.output
    out.mkdir(parents=True, exist_ok=False)
    records = generate(
        args.cache_dir,
        args.mesh,
        args.cameras,
        out,
        args.rife,
        args.raft,
        args.high_res,
    )
    result = evaluate(args.cache_dir, out, records)
    result.update(mesh_sha256=digest(args.mesh), cameras_sha256=digest(args.cameras))
    (out / "stereo-metrics.json").write_text(
        json.dumps(result, indent=2, allow_nan=False) + "\n"
    )
    print(json.dumps(result["aggregate"]["reference_roi"], indent=2))
    return 0 if result["target_met"] else 2


if __name__ == "__main__":
    raise SystemExit(main())
