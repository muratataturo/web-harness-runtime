"""Compare visibility choices on ten internal views with a common training rig."""

import argparse
import json
from pathlib import Path

import adaptive_detail
import angular_contrast
import angular_vote
import cv2
import depth_agreement as da
import depth_posterior
import neighbour_depth as nd
import numpy as np
import pair_confidence as pc
import phase_detail
import plane_support
import reflected_detail
import side_visibility
import sided_detail
import visibility_pairs as vp
from adaptive_detail import CENTRES
from cpu_bundle import projection
from front_transfer import displacement
from glazing_sweep import sources
from image_metrics import compare_images
from orbit_refinement import project_ray, rays_to
from panel_optics import sample
from part_geometry import blur, grid, rays
from perimeter import REGION, surface
from PIL import Image
from reconstruction import foreground
from refine_photometric import TRAIN


def warp(rgb, shift):
    return cv2.remap(
        rgb,
        grid(0, 0, *rgb.shape[1::-1]) + shift,
        None,
        cv2.INTER_LINEAR,
        borderMode=cv2.BORDER_REPLICATE,
    )


def candidates(f, x, body, faces, photos):
    ids = sources(f)
    if f not in CENTRES or f in ids or set(photos) != set(ids):
        raise ValueError("Expected three training photographs excluding the centre")
    m = projection(f, x)
    z, _ = surface(m, body, faces)
    uv = grid(140, 70, *z.shape[::-1])
    eye, ray = rays(m, uv)
    mats = [projection(i, x) for i in ids]
    mats[2] = mats[2] @ np.diag([1, -1, 1, 1])
    maps = [rays_to(m, other, uv) for other in mats]
    images = [photos[i] for i in ids]
    tex = [blur(t, 0.72) for t in images]
    # The two neighbours bracket the centre at distances of one and two steps.
    a, b = [
        sample(t, project_ray(j, z)) for t, j in zip(tex[:2], maps[:2], strict=True)
    ]
    near, far = (a, b) if (f - ids[0]) % 36 == 1 else (b, a)
    v = displacement(near, far, 8)
    w = displacement(far, near, 8)
    patch = ((2 * warp(near, -v / 3) + warp(far, -w * 2 / 3)) / 3).round().clip(0, 255)
    side = vp.paint_mask(eye + ray * z[..., None])
    base, off, wt = vp.search(patch, images, maps, z, z)

    def correct(depth, weight):
        values = []
        shifts = []
        for i, indices in enumerate(vp.PAIRS):
            left, right = [
                sample(tex[k], project_ray(maps[k], depth[i])) for k in indices
            ]
            delta, shift = vp.transfer(patch, left, right, weight[i])
            values.append(delta)
            shifts.append(shift)
        return patch + (0.36 * np.sum(values, 0) * (1 - side[..., None])).clip(
            -17, 17
        ), np.asarray(shifts)

    uniform = np.full_like(wt, 1 / 3)
    paired, shifts = correct(base + off, wt)
    mm = (off * 1000).round().astype("int16")
    pairs = list(pc.aligned_pairs(vp.PAIRS, tex, maps, base, mm, shifts))
    proposed = pc.proposal(patch, pairs, side)
    height = (eye + ray * z[..., None])[..., 2]
    result, _ = pc.refine(patch, paired.round().clip(0, 255), proposed, height, shifts)
    views = da.BracketingViews(
        pairs, mm, shifts, height, da.pitch_difference(m, mats[2])
    )
    return [
        patch,
        correct(np.stack([z] * 3), uniform)[0],
        correct(base + off, uniform)[0],
        paired,
        result,
    ], views


def neighbours(f, x, body, faces, patch, photos, views):
    # With the centre removed, there are two training views on each side
    # within three steps. The near views have unequal angular distances.
    ids = [(f + k - 1) % 36 + 1 for k in (-3, -1, 2, 3)]
    if f not in CENTRES or set(photos) != set(ids) or not set(ids).issubset(TRAIN):
        raise ValueError("Expected four training photos excluding the centre")
    m = projection(f, x)
    z, mask = surface(m, body, faces)
    uv = grid(140, 70, *z.shape[::-1])
    maps = [rays_to(m, projection(i, x), uv) for i in ids]
    prior = patch.round().clip(0, 255).astype("f")
    obs, shifts, mm = nd.project_pairs(prior, [photos[i] for i in ids], maps, z, z)
    near = (prior + nd.guide(prior, obs, shifts)).round().clip(0, 255)
    sharp = nd.sharpen(near, obs[0][1], obs[1][0])
    detail = (near + sharp[..., None]).round().clip(0, 255)
    change = angular_contrast.refine(detail, obs)
    updated = (detail + change[..., None]).round().clip(0, 255)
    proposal, final = da.correction(updated, views, (obs[0][1], obs[1][0]), mm)
    protected = (updated + final[..., None]).clip(0, 255)
    delta = angular_vote.proposal(protected, views, (obs[0][1], obs[1][0]), mm)
    voted = (protected + delta[..., None]).round().clip(0, 255).astype("f")
    if ids[1:3] != sources(f)[:2]:
        raise ValueError("Bracketing sources changed")
    stereo = ([blur(photos[i], 0.72) for i in ids[1:3]], maps[1:3], blur(z, 3))
    narrow, _ = depth_posterior.estimate(
        voted,
        views,
        (obs[0][1], obs[1][0]),
        mm,
        *stereo,
    )
    refined = (voted + narrow[..., None]).round().clip(0, 255).astype("f")
    delta, side = side_visibility.estimate(
        refined,
        views,
        [blur(photos[i], 0.72) for i in ids],
        maps,
        blur(z, 3),
        mask,
        mm,
        shifts,
        training=True,
    )
    visible = (refined + delta[..., None]).round().clip(0, 255).astype("f")
    # The internal rig has no fitted floor opening.
    plane, _ = plane_support.estimate(visible, views, mm, stereo, m, x, f)
    planar = (visible + plane[..., None]).round().clip(0, 255).astype("f")
    common = reflected_detail.estimate(planar, views.pairs, views.shifts_px)
    reflected = (planar + common[..., None]).round().clip(0, 255).astype("f")
    phase = phase_detail.estimate(
        reflected, views.pairs, views.shifts_px, views.height_m
    )
    return (
        near,
        detail,
        updated,
        updated + proposal[..., None],
        protected,
        voted,
        refined,
        visible,
        planar,
        reflected,
        reflected + phase[..., None],
    ), side


def assess(p, ref, fg):
    out = np.full_like(ref, 255)
    out[REGION] = p.round().clip(0, 255)
    row = compare_images(ref, out, fg)["reference_roi"]
    return [row["ssim"], row["psnr_db"]]


def mixed_patch(f, prior, clean):
    """Keep some training detail intact between defects."""
    if f not in CENTRES or f not in TRAIN or prior.shape != clean.shape:
        raise ValueError("Expected matching patches from an internal training view")
    rng = np.random.default_rng(7500 + f)
    field = rng.standard_normal((12, 28)).astype("f")
    z = cv2.resize(field, prior.shape[1::-1], interpolation=cv2.INTER_CUBIC)
    weight = ((z - 0.42) * 2 + 0.5).clip(0, 1)[..., None]
    return (weight * prior + (1 - weight) * clean).round().clip(0, 255)


def training_cases(cache, x, body, faces):
    """Generate the same internal views for fitting and leave-one-centre-out checks."""

    def read(folder, i):
        if i not in TRAIN:
            raise ValueError("Expected a training photo")
        with Image.open(cache / folder / f"spin-{i:02}.jpg") as im:
            return np.asarray(im.convert("RGB"))

    for f in CENTRES:
        if f not in TRAIN or f in sources(f):
            raise ValueError("Expected an excluded training centre")
        photos = {i: read("high-res", i) for i in sources(f)}
        results, views = candidates(f, x, body, faces, photos)
        four = {i: read("high-res", i) for i in TRAIN if (i - f) % 36 in (33, 35, 2, 3)}
        stages, side = neighbours(f, x, body, faces, results[-1], four, views)
        results.extend(stages)
        ref = read("references", f)
        results[-1] = results[-1].round().clip(0, 255).astype("f")
        yield f, results, views, ref, side


def statistics(f, prior, views, ref):
    target = ref[REGION].astype("f")
    mixed = mixed_patch(f, prior, target)
    inputs = adaptive_detail.features(
        mixed, views.pairs, views.shifts_px, views.height_m
    )
    return adaptive_detail.stats(inputs, target, mixed)


def training_data(cache, x, body, faces, *, audit=False):
    """Build the second fit from first-stage predictions made without that centre."""
    rows = {}
    saved = {}
    for f, results, views, ref, side in training_cases(cache, x, body, faces):
        prior = results[-1]
        rows[f] = statistics(f, prior, views, ref)
        scores = []
        if audit:
            fg = foreground(Image.fromarray(ref))
            scores = [assess(p, ref, fg) for p in results]
        saved[f] = (prior, views, ref, side, scores)
        print("Calibrated training centre", f, flush=True)
    stats = {}
    for f, (prior, views, ref, side, scores) in saved.items():
        change = adaptive_detail.estimate(
            prior,
            views.pairs,
            views.shifts_px,
            views.height_m,
            adaptive_detail.fit(rows, exclude=f),
        )
        patch = (prior + change[..., None]).round().clip(0, 255)
        target = ref[REGION].astype("f")
        mixed = mixed_patch(f, patch, target)

        def measure(p, views=views, side=side, target=target):
            x = sided_detail.features(
                p, views.pairs, views.shifts_px, views.height_m, side
            )
            return adaptive_detail.stats(x, target, p)

        # Add clean examples to limit unintended changes to already sharp textures.
        stats[f] = measure(mixed) + 0.4 * measure(target)
        if audit:
            saved[f] = (patch, views, ref, side, scores)
    return rows, stats, saved


def calibrate(cache, x, body, faces):
    rows, stats, _ = training_data(cache, x, body, faces)
    return sided_detail.Fit(
        adaptive_detail.fit(rows),
        adaptive_detail.fit(stats, size=sided_detail.FEATURES),
    )


def audit(root, cache, *, stress=False):
    cv2.ocl.setUseOpenCL(False)
    cv2.setNumThreads(3)
    rig = json.loads((root / "render/component-rig.json").read_text())["bundle"]
    if rig["training_frames"] != TRAIN:
        raise ValueError("Different training split")
    x = np.r_[rig["parameters"], np.ravel(rig["camera_corrections"])]
    with np.load(root / "render/metric-hull.npz") as mesh:
        body, faces = mesh["vertices"], mesh["faces"]

    rows = []
    synthetic = []
    _, stats, saved = training_data(cache, x, body, faces, audit=True)
    for f, (patch, views, ref, side, metrics) in saved.items():
        fg = foreground(Image.fromarray(ref))
        weights = adaptive_detail.fit(stats, exclude=f, size=sided_detail.FEATURES)

        def compare(p, views=views, weights=weights, side=side, ref=ref, fg=fg):
            delta = sided_detail.estimate(
                p, views.pairs, views.shifts_px, views.height_m, side, weights
            )
            return [assess(q, ref, fg) for q in (p, p + delta[..., None])]

        metrics.extend(compare(patch))
        print(f, sources(f), np.round(metrics, 6).tolist(), flush=True)
        rows.append(metrics)
        if stress:
            synthetic.append(compare(mixed_patch(f, patch, ref[REGION])))
    scores = np.stack(rows)
    if not np.isfinite(scores).all():
        raise ValueError("Invalid training metrics")
    print(
        "Mean SSIM and PSNR for prior, fixed, uniform, weighted, refined, neighbours, detail, contrast, agreement, roof protection, voting, depth refinement, visibility, local planes, reflected detail, local phase, adaptive and sided detail",
        scores.mean(0),
    )
    print("Higher than fixed", (scores > scores[:, 1:2]).sum(0))
    print("Refined above weighted", (scores[:, 4] > scores[:, 3]).sum(0))
    print(
        "Stages from neighbours onward above refined",
        (scores[:, 5:] > scores[:, 4:5]).sum(0),
    )
    print("Detail above neighbours", (scores[:, 6] > scores[:, 5]).sum(0))
    print("Contrast above detail", (scores[:, 7] > scores[:, 6]).sum(0))
    print("Agreement above contrast", (scores[:, 8] > scores[:, 7]).sum(0))
    print("Protected above contrast", (scores[:, 9] > scores[:, 7]).sum(0))
    print("Protected above agreement", (scores[:, 9] > scores[:, 8]).sum(0))
    print("Vote above protected", (scores[:, 10] > scores[:, 9]).sum(0))
    print("Depth above vote", (scores[:, 11] > scores[:, 10]).sum(0))
    print("Visibility above depth", (scores[:, 12] > scores[:, 11]).sum(0))
    print("Planes above visibility", (scores[:, 13] > scores[:, 12]).sum(0))
    print("Reflected above planes", (scores[:, 14] > scores[:, 13]).sum(0))
    print("Phase above reflected", (scores[:, 15] > scores[:, 14]).sum(0))
    print("Adaptive above phase", (scores[:, 16] > scores[:, 15]).sum(0))
    print("Sided above adaptive", (scores[:, 17] > scores[:, 16]).sum(0))
    if stress:
        before, after = np.stack(synthetic, axis=1)
        if not np.isfinite([before, after]).all():
            raise ValueError("Invalid stress metrics")
        print("Synthetic training stress only (contains original detail)")
        print("SSIM and PSNR before and after", before.mean(0), after.mean(0))
        print("Regressions by metric", (after < before).sum(0))
        if (after[:, 0] - before[:, 0]).mean() < 0:
            print("Review damage to intact detail before widening the correction.")
    return scores


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--current", type=Path, required=True)
    parser.add_argument("--cache-dir", type=Path, required=True)
    parser.add_argument(
        "--stress",
        action="store_true",
        help="Also check mixed clean and distorted training patches",
    )
    args = parser.parse_args()
    audit(args.current, args.cache_dir, stress=args.stress)
