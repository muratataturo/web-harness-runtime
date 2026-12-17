"""Publish bounded native-render evidence without raw photos or large 3D assets."""

import argparse
import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image
from quality import passes
from refine_photometric import TEST, TRAIN, evaluate
from skimage.metrics import structural_similarity

ROOT = Path(__file__).resolve().parents[2]


FASCIA_VIEWS = {9, 12, 15, 18, 27, 30, 33, 36}
TIRE_VIEWS = {9, 12, 15, 18, 30, 33, 36}


def check_underbody(data, f, training):
    ids = [10, 11, 13, 14, 16, 17] if f < 27 else [28, 29, 31, 32, 34, 35]
    if (
        f not in TIRE_VIEWS
        or "tire_inputs" not in data
        or not set(ids).issubset(training)
        or {k for k in data if k.startswith("underbody_")}
        != {
            "underbody_sources",
            "underbody_origin",
            "underbody_weight",
            "underbody_height_m",
        }
        or not np.array_equal(data["underbody_sources"], ids)
    ):
        raise ValueError("Unexpected shadow sources")
    w = data["underbody_weight"]
    z = data["underbody_height_m"]
    origin = np.asarray(data["underbody_origin"])
    if (
        origin.shape != (2,)
        or origin.dtype.kind not in "iu"
        or w.ndim != 2
        or not np.any(w)
        or not ((w >= 0) & (w <= 0.86001)).all()
        or z.shape != (227, 188)
        or not ((z >= -0.17501) & (z <= -0.07499)).all()
    ):
        raise ValueError("Invalid underbody evidence")
    u, v = origin
    if u < 0 or v < 250 or u + w.shape[1] > 1160 or v + w.shape[0] > 652:
        raise ValueError("Underbody outside projection")


def check_pairs(data):
    from visibility_pairs import OFFSETS

    if (
        {k for k in data if k.startswith("pair_")}
        != {
            "pair_sources",
            "pair_offset_mm",
            "pair_weight",
            "pair_shift_px",
            "pair_delta",
        }
        or "edge_angle_deg" not in data
        or "edge_sources" not in data
        or not np.array_equal(data["edge_sources"], data["pair_sources"])
    ):
        raise ValueError("Invalid visibility sources")
    weights = data["pair_weight"]
    offsets = data["pair_offset_mm"]
    shifts = data["pair_shift_px"]
    delta = data["pair_delta"]
    if (
        weights.shape != (3, 370, 880)
        or weights.dtype != np.uint8
        or np.max(abs(weights.sum(axis=0, dtype=np.int32) - 255)) > 1
        or offsets.shape != weights.shape
        or offsets.dtype != np.int16
        or not np.isin(offsets, (OFFSETS * 1000).round().astype(np.int16)).all()
        or shifts.shape != (3, 2)
        or not np.isfinite(shifts).all()
        or np.max(abs(shifts)) > 6.01
        or delta.shape != (370, 880, 3)
        or delta.dtype != np.int8
        or delta.min() < -17
        or delta.max() > 17
    ):
        raise ValueError("Invalid visibility evidence")


def check_confidence(data):
    from pair_confidence import registration

    keys = {"confidence_trust", "confidence_delta", "confidence_local"}
    if {
        k for k in data if k.startswith("confidence_")
    } != keys or "pair_sources" not in data:
        raise ValueError("Incomplete projection confidence")
    trust = np.asarray(data["confidence_trust"])
    if (
        trust.shape != ()
        or not 0 <= trust <= 1
        or not np.isclose(trust, registration(data["pair_shift_px"])[1], atol=1e-7)
    ):
        raise ValueError("Inconsistent projection confidence")
    for key, bound in (("confidence_delta", 18), ("confidence_local", 12)):
        delta = data[key]
        if (
            delta.shape != (370, 880, 3)
            or delta.dtype != np.int8
            or delta.min() < -bound
            or delta.max() > bound
        ):
            raise ValueError("Invalid projection correction")


def check_neighbours(data, f, training):
    from neighbour_depth import registration
    from visibility_pairs import OFFSETS

    keys = {
        "neighbour_sources",
        "neighbour_shift",
        "neighbour_offset_mm",
        "neighbour_trust",
        "neighbour_delta",
        "neighbour_detail",
    }
    corrections = [
        ("neighbour_delta", 16, (370, 880, 3)),
        ("neighbour_detail", 10, (370, 880)),
    ]
    if "neighbour_contrast" in data:
        keys.add("neighbour_contrast")
        corrections.append(("neighbour_contrast", 13, (370, 880)))
    agreement = {"neighbour_proposal", "neighbour_agreement"}
    if agreement.intersection(data):
        if "neighbour_contrast" not in data or "pair_sources" not in data:
            raise ValueError("Missing projections for depth agreement")
        keys.update(agreement)
        corrections.extend((key, 15, (370, 880)) for key in agreement)
    votes = {k for k in data if k.startswith("vote_")}
    if votes:
        if votes != {"vote_proposal", "vote_delta"} or not agreement.issubset(
            data.keys()
        ):
            raise ValueError("Incomplete angular vote")
        corrections.extend((key, 12, (370, 880)) for key in votes)
    posterior = {k for k in data if k.startswith("posterior_")}
    if posterior:
        if posterior != {"posterior_offset_mm", "posterior_delta"} or not votes:
            raise ValueError("Incomplete posterior depth evidence")
        corrections.extend(
            [
                ("posterior_offset_mm", 80, (370, 880)),
                ("posterior_delta", 10, (370, 880)),
            ]
        )
    visible = {k for k in data if k.startswith("visible_")}
    if visible:
        if (
            visible != {"visible_offset_mm", "visible_delta", "visible_weight"}
            or not posterior
        ):
            raise ValueError("Incomplete side visibility evidence")
        support = data["visible_weight"]
        if support.dtype != np.uint8 or support.shape != (4, 370, 880):
            raise ValueError("Invalid side visibility weights")
        corrections.extend(
            [
                ("visible_offset_mm", 90, (2, 370, 880)),
                ("visible_delta", 10, (370, 880)),
            ]
        )
    planes = {k for k in data if k.startswith("plane_")}
    if planes:
        if planes != {"plane_delta", "plane_depth_mm"} or not visible:
            raise ValueError("Incomplete local plane evidence")
        z = data["plane_depth_mm"]
        if z.dtype != np.int32 or z.shape != (124, 294) or z.min() <= 0:
            raise ValueError("Invalid local plane depth")
        corrections.append(("plane_delta", 6, (370, 880)))
    symmetric = {k for k in data if k.startswith("symmetric_")}
    if symmetric:
        if symmetric != {"symmetric_delta"} or not planes:
            raise ValueError("Incomplete reflected detail evidence")
        corrections.append(("symmetric_delta", 7, (370, 880)))
    phase = {k for k in data if k.startswith("phase_")}
    if phase:
        if phase != {"phase_delta"} or not symmetric:
            raise ValueError("Incomplete phase evidence")
        corrections.append(("phase_delta", 6, (370, 880)))
    adaptive = {k for k in data if k.startswith("adaptive_")}
    if adaptive:
        from adaptive_detail import CENTRES, validate_weights

        if not phase or adaptive != {
            "adaptive_delta",
            "adaptive_centres",
            "adaptive_weights",
        }:
            raise ValueError("Incomplete adaptive detail evidence")
        centres = data["adaptive_centres"]
        if (
            centres.dtype != np.int16
            or not np.array_equal(centres, CENTRES)
            or not set(CENTRES).issubset(training)
        ):
            raise ValueError("Invalid adaptive training centres")
        validate_weights(data["adaptive_weights"])
        corrections.append(("adaptive_delta", 7, (370, 880)))
    sided = {k for k in data if k.startswith("sided_")}
    if sided:
        from sided_detail import FEATURES

        if not adaptive or sided != {"sided_delta", "sided_weights"}:
            raise ValueError("Incomplete sided detail evidence")
        validate_weights(data["sided_weights"], size=FEATURES)
        corrections.append(("sided_delta", 7, (370, 880)))
    steps = {k for k in data if k.startswith("depthstep_")}
    if steps:
        from ray_refinement import FEATURES as ray_size
        from ray_refinement import MODES

        if not sided or steps != {
            "depthstep_weights",
            "depthstep_delta",
            "depthstep_mode",
            "depthstep_mm",
        }:
            raise ValueError("Incomplete ray depth evidence")
        validate_weights(data["depthstep_weights"], size=ray_size)
        mm, mode = data["depthstep_mm"], data["depthstep_mode"]
        if (
            mode.shape != ()
            or mode.item() not in MODES
            or mm.shape != (370, 880)
            or mm.dtype != np.int16
            or mm.min() < -105
            or mm.max() > 105
            or (mode.item() == "fixed" and mm.any())
        ):
            raise ValueError("Invalid ray depth correction")
        corrections.append(("depthstep_delta", 9, (370, 880)))
    motion = {k for k in data if k.startswith("velocity_")}
    if motion:
        import texture_motion

        if (
            steps
            or not sided
            or motion
            != {
                "velocity_sources",
                "velocity_mode",
                "velocity_delta",
                "velocity_weights",
            }
        ):
            raise ValueError("Incomplete or conflicting texture motion evidence")
        mode = data["velocity_mode"]
        ids, _ = texture_motion.sources(f)
        if (
            mode.shape != ()
            or mode.item() not in texture_motion.MODES
            or data["velocity_sources"].dtype != np.int16
            or not np.array_equal(data["velocity_sources"], ids)
        ):
            raise ValueError("Invalid texture motion sources or mode")
        validate_weights(data["velocity_weights"], size=texture_motion.FEATURES)
        corrections.append(("velocity_delta", 12, (370, 880)))
    registration_keys = {key for key in data if key.startswith("registration_")}
    if registration_keys:
        import surface_registration as reg

        required = {"registration_mode", "registration_weights", "registration_sources"}
        if steps or motion or not sided or not required.issubset(registration_keys):
            raise ValueError("Incomplete or conflicting registration evidence")
        mode = data["registration_mode"]
        source_ids = data["registration_sources"]
        if (
            mode.shape != ()
            or mode.item() not in reg.MODES
            or source_ids.dtype != np.int16
            or not np.array_equal(source_ids, reg.source_ids(f, mode.item()))
        ):
            raise ValueError("Invalid registration mode or source frames")
        warp = mode.item() == reg.WARP
        field = "registration_shift" if warp else "registration_delta"
        if registration_keys != required | {field}:
            raise ValueError("Unexpected registration fields")
        validate_weights(data["registration_weights"], size=0 if warp else reg.FEATURES)
        if warp:
            uv = data[field]
            if (
                uv.shape != (370, 880, 2)
                or uv.dtype != np.float32
                or not np.isfinite(uv).all()
                or np.max(abs(uv)) > 0.9
            ):
                raise ValueError("Invalid registration displacement")
        else:
            corrections.append((field, reg.change_limit(mode.item()), (370, 880)))
    ids = [(f + k - 1) % 36 + 1 for k in (-2, -1, 1, 2)]
    if (
        {k for k in data if k.startswith("neighbour_")} != keys
        or "confidence_trust" not in data
        or f not in TEST
        or not set(ids).issubset(training)
        or not np.array_equal(ids, data["neighbour_sources"])
    ):
        raise ValueError("Invalid neighbour sources")
    shifts = data["neighbour_shift"]
    offsets = data["neighbour_offset_mm"]
    trust = np.asarray(data["neighbour_trust"])
    if (
        shifts.shape != (2, 2)
        or not np.isfinite(shifts).all()
        or np.max(abs(shifts)) > 6.01
        or trust.shape != ()
        or not 0 <= trust <= 1
        or not np.isclose(trust, registration(shifts), atol=1e-7)
        or offsets.shape != (2, 370, 880)
        or offsets.dtype != np.int16
        or not np.isin(offsets, (OFFSETS[::2] * 1000).round().astype(np.int16)).all()
    ):
        raise ValueError("Invalid neighbour depth or alignment")
    for key, limit, shape in corrections:
        delta = data[key]
        if (
            delta.shape != shape
            or delta.dtype != np.int8
            or delta.min() < -limit
            or delta.max() > limit
        ):
            raise ValueError("Invalid neighbour correction")
    if "neighbour_agreement" in data:
        before, after = data["neighbour_proposal"], data["neighbour_agreement"]
        if np.any(abs(after) > abs(before)) or np.any(before.astype("i") * after < 0):
            raise ValueError("Invalid roof attenuation")
    if votes:
        from angular_vote import floor_guard

        before, after = data["vote_proposal"], data["vote_delta"]
        guard = floor_guard((652, 1160), data.get("gap_weight"))
        if (
            np.any(abs(after) > abs(before))
            or np.any(before.astype("i") * after < 0)
            or np.any((guard == 0) & (before != after))
            or np.any(abs(before * (1 - guard) - after) > 1)
        ):
            raise ValueError("Invalid vote attenuation at sill")


def check_edges(data, f, training):
    expected = [(f - 2) % 36 + 1, f % 36 + 1, (27 - f) % 36 + 1]
    keys = {"edge_sources", "edge_delta"}
    if "edge_angle_deg" in data:
        keys.add("edge_angle_deg")
        angle = np.asarray(data["edge_angle_deg"])
        if angle.shape != () or not 0 <= angle <= 180 or "pair_sources" not in data:
            raise ValueError("Invalid reflected angle")
    if (
        f not in TEST
        or not set(expected).issubset(training)
        or {k for k in data if k.startswith("edge_")} != keys
        or not np.array_equal(data["edge_sources"], expected)
        or "texture_delta" not in data
    ):
        raise ValueError("Invalid edge sources")
    delta = data["edge_delta"]
    if (
        delta.shape != (370, 880, 3)
        or delta.dtype != np.int8
        or delta.min() < -9
        or delta.max() > 9
    ):
        raise ValueError("Invalid edge correction")


def check_fascia(data, f, training):
    keys = {
        "fascia_origin",
        "fascia_sources",
        "fascia_offset_m",
        "fascia_spread_m",
        "fascia_mix",
        "fascia_weight",
        "fascia_shift_px",
    }
    expected = [f - 1, f % 36 + 1]
    if (
        f not in FASCIA_VIEWS
        or {k for k in data if k.startswith("fascia_")} != keys
        or not set(expected).issubset(training)
        or not np.array_equal(data["fascia_sources"], expected)
    ):
        raise ValueError("Invalid fascia views")
    origin = np.asarray(data["fascia_origin"])
    weight = data["fascia_weight"]
    shift = data["fascia_shift_px"]
    if (
        origin.shape != (2,)
        or origin.dtype.kind not in "iu"
        or weight.ndim != 2
        or shift.shape != (2,)
        or not np.isfinite(shift).all()
    ):
        raise ValueError("Invalid fascia bounds")
    u, v = origin
    h, w = weight.shape
    if (
        min(u, v) < 0
        or min(h, w) <= 0
        or u + w > 1160
        or v + h > 652
        or abs(shift[0]) >= w
        or abs(shift[1]) >= h
    ):
        raise ValueError("Fascia outside projection")
    for name, lo, hi in [
        ("weight", 0, 0.44001),
        ("mix", 0, 1),
        ("offset_m", -0.12251, 0.14751),
        ("spread_m", 0, 0.13501),
    ]:
        plane = data["fascia_" + name]
        if plane.shape != (h, w) or not ((plane >= lo) & (plane <= hi)).all():
            raise ValueError("Invalid fascia " + name)


def check_texture(data, training):
    check = TRAIN[::4]
    fit = [i for i in TRAIN if i not in check]
    required = {
        "texture_fit",
        "texture_check",
        "texture_validation",
        "texture_coefficients",
        "texture_table",
        "texture_delta",
    }
    if (
        {k for k in data if k.startswith("texture_")} != required
        or set(training) != set(TRAIN)
        or not np.array_equal(data["texture_fit"], fit)
        or not np.array_equal(data["texture_check"], check)
    ):
        raise ValueError("Invalid texture calibration split")
    coef = data["texture_coefficients"]
    scores = data["texture_validation"]
    delta = data["texture_delta"]
    q = data["texture_table"]
    if (
        coef.shape != (63, 8)
        or not (abs(coef) <= 1.5).all()
        or scores.shape != (18, 2)
        or not (abs(scores) <= 1.00001).all()
        or q.shape != (8, 8)
        or not ((q >= 1) & (q <= 255) & (q == np.floor(q))).all()
        or delta.shape != (432, 896)
        or not (abs(delta) <= 7).all()
        or (scores[:, 1].mean() <= scores[:, 0].mean() and np.any(delta))
    ):
        raise ValueError("Invalid texture correction")


def check_sweep(data, f, training):
    expected = [(f - 2) % 36 + 1, f % 36 + 1, (27 - f) % 36 + 1]
    if (
        f not in TEST
        or not set(expected).issubset(training)
        or {k for k in data if k.startswith("sweep_")}
        != {
            "sweep_origin",
            "sweep_sources",
            "sweep_offset_m",
            "sweep_spread_m",
            "sweep_weight",
        }
        or not np.array_equal(data["sweep_sources"], expected)
    ):
        raise ValueError("Invalid glazing sweep sources")
    origin = np.asarray(data["sweep_origin"])
    weight = data["sweep_weight"]
    offset, spread = data["sweep_offset_m"], data["sweep_spread_m"]
    # The largest possible standard deviation is half the depth range.
    if (
        origin.shape != (2,)
        or not np.issubdtype(origin.dtype, np.integer)
        or weight.ndim != 2
        or not weight.size
        or np.any(origin < [140, 70])
        or np.any(origin + weight.shape[::-1] > [1020, 440])
        or not ((weight >= 0) & (weight <= 1)).all()
        or offset.shape != weight.shape
        or spread.shape != weight.shape
        or not ((offset >= -0.16001) & (offset <= 2.44001)).all()
        or not ((spread >= 0) & (spread <= 1.30001)).all()
    ):
        raise ValueError("Invalid glazing sweep depth or footprint")


def check_chroma(data):
    keys = {"chroma_table", "chroma_sampling", "chroma_delta"}
    if {k for k in data if k.startswith("chroma_")} != keys:
        raise ValueError("Incomplete chroma response")
    q, sampling, delta = (
        data[k] for k in ("chroma_table", "chroma_sampling", "chroma_delta")
    )
    if (
        np.shape(sampling) != ()
        or sampling != 2
        or q.shape != (8, 8)
        or not ((q >= 1) & (q <= 255) & (q == np.floor(q))).all()
        or delta.shape != (432, 896, 3)
        or not (np.abs(delta) <= 6).all()
    ):
        raise ValueError("Invalid chroma response")


def check_joint(data, f, training):
    keys = {"joint_sources", "joint_weight", "joint_tone", "joint_shift_px"}
    expected = [(f - 2) % 36 + 1, f % 36 + 1]
    if (
        f not in TEST
        or not set(expected).issubset(training)
        or {k for k in data if k.startswith("joint_")} != keys
        or not np.array_equal(data["joint_sources"], expected)
    ):
        raise ValueError("Unexpected joint projection sources")
    weight, tone, shift = (
        data[key] for key in ("joint_weight", "joint_tone", "joint_shift_px")
    )
    if (
        weight.shape != (370, 880)
        or tone.shape != weight.shape
        or shift.shape != (*weight.shape, 2)
        or not ((weight >= 0) & (weight <= 1)).all()
        or not (np.abs(tone) <= 3).all()
        or not (np.linalg.norm(shift, axis=2) <= 1).all()
    ):
        raise ValueError("Invalid joint projection correction")


def check_rear_pane(data, f, training):
    keys = {
        "rear_pane_sections_m",
        "rear_pane_weight",
        "rear_pane_origin",
        "rear_pane_source",
    }
    sources = {12: 16, 15: 13}
    if (
        f not in sources
        or not {11, 13, 14, 16, 17}.issubset(training)
        or {k for k in data if k.startswith("rear_pane_")} != keys
        or not np.array_equal(data["rear_pane_source"], sources[f])
    ):
        raise ValueError("Unexpected rear pane evidence")
    origin = np.asarray(data["rear_pane_origin"])
    w = np.asarray(data["rear_pane_weight"])
    pos = np.asarray(data["rear_pane_sections_m"])
    if (
        origin.shape != (2,)
        or origin.dtype.kind not in "iu"
        or w.ndim != 2
        or not np.any(w)
        or not ((w >= 0) & (w <= 0.85001)).all()
        or pos.shape != (2,)
        or not np.isin(pos, np.arange(-190, 11, 5) / 100).all()
    ):
        raise ValueError("Invalid rear pane projection")
    u, v = map(int, origin)
    if u < 0 or v < 0 or u + w.shape[1] > 1160 or v + w.shape[0] > 652:
        raise ValueError("Rear pane outside projection")


def check_curve(data, f, training):
    keys = {
        "curve_radius_m",
        "curve_shift_px",
        "curve_bias_px",
        "curve_end",
        "curve_sources",
    }
    if {k for k in data if k.startswith("curve_")} != keys:
        raise ValueError("Incomplete bumper surface")
    ids = [(f - 2) % 36 + 1, f % 36 + 1]
    radius = data["curve_radius_m"]
    shift = data["curve_shift_px"]
    bias = data["curve_bias_px"]
    if (
        f not in TEST
        or not set(ids).issubset(training)
        or not np.array_equal(ids, data["curve_sources"])
        or not np.array_equal(data["curve_end"], -1 if 6 <= f <= 21 else 1)
        or radius.shape != (193, 320)
        or not ((radius >= 0.5) & (radius <= 1.201)).all()
        or shift.shape != (262,)
        or not ((shift >= -2.3) & (shift <= 0)).all()
        or bias.shape != shift.shape
        or not ((bias >= 0) & (bias <= 2)).all()
    ):
        raise ValueError("Invalid bumper surface evidence")


def check_codec(data):
    from transfer_response import support

    if {k for k in data if k.startswith("codec_")} != {"codec_gain", "codec_table"}:
        raise ValueError("Incomplete JPEG response")
    limit = support(data)
    q, gain = data["codec_table"], data["codec_gain"]
    if (
        limit is None
        or q.shape != (8, 8)
        or not ((q >= 1) & (q <= 255) & (q == np.floor(q))).all()
        or gain.shape != limit.shape
        or not ((gain >= 0) & (gain <= 0.8 * limit)).all()
    ):
        raise ValueError("Invalid JPEG response")


def check_opening(data, f):
    keys = {
        "opening_sources",
        "opening_weight",
        "opening_origin",
        "opening_area",
        "opening_light",
    }
    if (
        f != 9
        or {k for k in data if k.startswith("opening_")} != keys
        or "recess_sources" not in data
        or not np.array_equal(data["opening_sources"], data["recess_sources"])
    ):
        raise ValueError("Unexpected wheel opening")
    origin = np.asarray(data["opening_origin"])
    area = np.asarray(data["opening_area"])
    light = np.asarray(data["opening_light"])
    weight = data["opening_weight"]
    if (
        origin.shape != (2,)
        or origin.dtype.kind not in "iu"
        or area.shape != (2,)
        or area.dtype.kind not in "iu"
        or area.min() < 16
        or light.shape != (2,)
        or not ((light > 175) & (light <= 255)).all()
        or weight.shape != (88, 156)
        or not ((weight >= 0) & (weight <= 1)).all()
        or abs(weight.sum() - area.mean()) > 0.1
    ):
        raise ValueError("Invalid wheel opening evidence")
    u, v = origin
    if u < 0 or v < 250 or u + 156 > 1160 or v + 88 > 652:
        raise ValueError("Invalid wheel opening bounds")


def check_recess(data, f, training):
    ids = [(f - 2) % 36 + 1, f % 36 + 1]
    if (
        f not in TIRE_VIEWS
        or not set(ids).issubset(training)
        or {k for k in data if k.startswith("recess_")}
        != {"recess_sources", "recess_origin", "recess_weight"}
        or not np.array_equal(data["recess_sources"], ids)
        or not np.array_equal(data.get("tire_inputs"), ids)
        or "underbody_height_m" not in data
    ):
        raise ValueError("Invalid inner tire sources")
    origin = np.asarray(data["recess_origin"])
    weight = data["recess_weight"]
    if (
        origin.shape != (2,)
        or origin.dtype.kind not in "iu"
        or weight.ndim != 2
        or not np.any(weight)
        or not ((weight >= 0) & (weight <= 0.94001)).all()
    ):
        raise ValueError("Invalid inner tire weight")
    u, v = origin
    h, w = weight.shape
    if u < 0 or v < 250 or u + w > 1160 or v + h > 652 or h > 120 or w > 180:
        raise ValueError("Invalid inner tire bounds")


def check_tires(data, f, training):
    ids = [(f - 2) % 36 + 1, f % 36 + 1]
    count = 2 if f in (12, 15, 30, 33) else 1
    keys = {"tire_inputs", "tire_exit_m"}
    for j in range(count):
        keys.update([f"tire_origin_{j}", f"tire_weight_{j}"])
    if (
        f not in TIRE_VIEWS
        or keys != {k for k in data if k.startswith("tire_")}
        or not np.array_equal(data["tire_inputs"], ids)
        or not set(ids).issubset(training)
        or np.ndim(data["tire_exit_m"]) != 0
        or not -0.354 <= data["tire_exit_m"] < -0.048
    ):
        raise ValueError("Unexpected tire projection")
    for j in range(count):
        origin = np.asarray(data[f"tire_origin_{j}"])
        weight = data[f"tire_weight_{j}"]
        if (
            origin.shape != (2,)
            or origin.dtype.kind not in "iu"
            or weight.ndim != 2
            or not np.any(weight)
            or not ((weight >= 0) & (weight <= 0.90001)).all()
        ):
            raise ValueError("Invalid tread evidence")
        left, top = origin
        h, w = weight.shape
        if left < 0 or top < 250 or left + w > 1160 or top + h > 652:
            raise ValueError("Tread outside lower image")


def check_front_transfer(data, f, training):
    expected = {30: 34, 33: 31}
    fields = {
        "front_transfer_source",
        "front_transfer_weight",
        "front_pane_weight",
        "front_pane_origin",
        "windshield_origin",
        "windshield_weight",
        "windshield_wheel",
        "housing_origin",
        "housing_weight",
    }
    if f not in expected or not fields.issubset(data.keys()):
        raise ValueError("Unexpected or incomplete front transfer")
    source = expected[f]
    body = data["front_transfer_weight"]
    pane = data["front_pane_weight"]
    if (
        source not in training
        or not np.array_equal(data["front_transfer_source"], source)
        or not np.array_equal(data["front_pane_origin"], data["windshield_origin"])
        or pane.shape != data["windshield_weight"].shape
        or body.shape != (370, 880)
        or not ((body >= 0) & (body <= 0.72001)).all()
        or not ((pane >= 0) & (pane <= 0.82001)).all()
        or not np.any(body)
        or not np.any(pane)
    ):
        raise ValueError("Invalid front projection evidence")
    left, top = data["housing_origin"]
    h, w = data["housing_weight"].shape
    for weight, (u, v) in [(body, (140, 70)), (pane, data["front_pane_origin"])]:
        a, b = max(0, left - u - 12), max(0, top - v - 12)
        c, d = max(0, left - u + w + 12), max(0, top - v + h + 12)
        if weight[b:d, a:c].any():
            raise ValueError("Front transfer overlaps the far mirror")


def check_details(data, f, training):
    """Check the source cameras and footprint of each local correction."""

    def patch(origin, weight):
        u, v = origin
        h, w = weight.shape
        if (
            min(h, w) <= 0
            or min(u, v) < 0
            or u + w > 1160
            or v + h > 652
            or not ((weight >= 0) & (weight <= 1)).all()
        ):
            raise ValueError("Invalid detail footprint")

    keys = {"detail_weight", "detail_origin", "detail_offset", "detail_sources"}
    if keys.intersection(data.keys()) or "detail_local_px" in data:
        if not keys.issubset(data.keys()):
            raise ValueError("Incomplete detail evidence")
        sources = data["detail_sources"]
        off = np.asarray(data["detail_offset"])
        weight = data["detail_weight"]
        patch(data["detail_origin"], weight)
        if (
            list(sources) != [(f - 2) % 36 + 1, f % 36 + 1]
            or not set(sources).issubset(training)
            or off.shape != (2,)
            or not np.isfinite(off).all()
            or np.any(abs(off) > 6)
            or weight.max() > 0.99001
        ):
            raise ValueError("Invalid learned detail pass")
        if "detail_local_px" in data:
            local = data["detail_local_px"]
            if (
                abs(off[1]) <= 0.5
                or local.shape != (*weight.shape, 2)
                or not np.isfinite(local).all()
            ):
                raise ValueError("Invalid local detail registration")
    cockpit = {
        "cockpit_sources",
        "cockpit_weight",
        "cockpit_origin",
        "cockpit_wheel",
        "cockpit_display",
    }
    if cockpit.intersection(data.keys()):
        if not cockpit.issubset(data.keys()):
            raise ValueError("Missing cabin data")
        sources = list(data["cockpit_sources"])
        w = data["cockpit_weight"]
        patch(data["cockpit_origin"], w)
        wheel = np.asarray(data["cockpit_wheel"])
        center = np.asarray(data["cockpit_display"])
        if (
            sources != [19, 20, 22]
            or sources[1:] != [f - 1, f + 1]
            or not set(sources).issubset(training)
            or w.max() > 0.96001
            or wheel.shape != (6,)
            or center.shape != (3,)
            or not np.isfinite(wheel).all()
            or not np.isfinite(center).all()
            or not 0.15 < wheel[3] < 0.21
            or not 0.009 < wheel[5] < 0.023
        ):
            raise ValueError("Unexpected cockpit geometry")
    if any(k.startswith("windshield_") for k in data):
        required = {
            "windshield_" + field
            for field in ("weight", "origin", "sources", "pillars", "wheel")
        }
        if not required.issubset(data.keys()):
            raise ValueError("Incomplete windshield evidence")
        sources = list(data["windshield_sources"])
        lines = np.asarray(data["windshield_pillars"])
        wheel = np.asarray(data["windshield_wheel"])
        weight = data["windshield_weight"]
        patch(data["windshield_origin"], weight)
        if (
            f not in (30, 33, 36)
            or sources != [1, 2, 19, 20, 22, 28, 29, 31, 32, 34, 35]
            or not set(sources).issubset(training)
            or lines.shape != (2, 4)
            or not np.isfinite(lines).all()
            or not lines[1, 0] < 0 < lines[0, 0]
            or wheel.shape != (6,)
            or not np.isfinite(wheel).all()
            or not 0.15 < wheel[3] < 0.21
            or not 0.009 < wheel[5] < 0.023
            or not 0 < weight.max() <= 0.92001
        ):
            raise ValueError("Unexpected windshield layers")
    if "nose_shift_px" in data and (f not in (30, 33, 36) or "cap_shift_px" in data):
        raise ValueError("Unexpected frontal envelope")
    for key in ("cap_shift_px", "nose_shift_px"):
        if key not in data:
            continue
        shift = data[key]
        if (
            shift.shape != (208, 1160)
            or not np.isfinite(shift).all()
            or np.any(abs(shift) > 4.34001)
            or np.any(shift[[0, -1]])
        ):
            raise ValueError("Invalid side envelope")
    hatch = {"hatch_origin", "hatch_weight", "hatch_sources"}
    if hatch.intersection(data.keys()):
        if not hatch.issubset(data.keys()) or "cap_shift_px" not in data:
            raise ValueError("Incomplete rear hatch pass")
        weight = data["hatch_weight"]
        patch(data["hatch_origin"], weight)
        sources = list(data["hatch_sources"])
        if (
            sources != [f - 1, f - 2]
            or not set(sources).issubset(training)
            or weight.max() > 0.74001
        ):
            raise ValueError("Invalid rear hatch pass")

    reflected = {
        "reflected_source",
        "reflected_weight",
        "reflected_pitch_deg",
        "reflected_shift_px",
    }
    if reflected.intersection(data.keys()):
        if not reflected.issubset(data.keys()):
            raise ValueError("Incomplete reflected evidence")
        src = data["reflected_source"]
        w = data["reflected_weight"]
        flow = data["reflected_shift_px"]
        if (
            src != (27 - f) % 36 + 1
            or src not in training
            or not 0 <= data["reflected_pitch_deg"] <= 4
            or w.shape != (370, 880)
            or not ((w >= 0) & (w <= 0.70001)).all()
            or flow.shape != (*w.shape, 2)
            or not np.isfinite(flow).all()
        ):
            raise ValueError("Invalid reflected surface")
    weights = ("peak_weight", "dash_weight", "screen_weight")
    if any(key in data for key in ("mixture_sources", *weights)):
        sources = data.get("mixture_sources", [])
        if (
            list(sources) != [(f - 2) % 36 + 1, f % 36 + 1]
            or not set(sources).issubset(training)
            or not any(key in data for key in weights)
        ):
            raise ValueError("Invalid mixture sources")
        if "peak_weight" in data:
            depth = data["peak_offset_m"]
            weight = data["peak_weight"]
            patch((140, 70), weight)
            if (
                weight.shape != (370, 880)
                or depth.shape != weight.shape
                or not ((depth >= -0.229) & (depth <= 0.401)).all()
            ):
                raise ValueError("Invalid peak depth mixture")
        if "screen_weight" in data:
            weight = data["screen_weight"]
            depth = data["screen_longitudinal_m"]
            patch(data["screen_origin"], weight)
            if (
                depth.shape != weight.shape
                or not ((depth >= -1.741) & (depth <= 1.011)).all()
            ):
                raise ValueError("Invalid windscreen depth mixture")
        if "dash_weight" in data:
            weight = data["dash_weight"]
            depth = data["dash_lateral_m"]
            patch(data["dash_origin"], weight)
            if (
                depth.shape != weight.shape
                or not ((depth >= -0.841) & (depth <= 0.741)).all()
                or not np.array_equal(data["dash_origin"], data["aperture_origin"])
            ):
                raise ValueError("Invalid cabin depth mixture")
    if "grazing_source" in data:
        source = int(data["grazing_source"])
        heights = data["grazing_heights"]
        weight = data["grazing_weight"]
        if (
            source not in training
            or source != (27 - f) % 36 + 1
            or source != int(data["opposite_source"])
            or heights.shape != (2,)
            or not np.isfinite(heights).all()
            or weight.shape != (370, 880)
            or not ((weight >= 0) & (weight <= 1)).all()
        ):
            raise ValueError("Invalid grazing projection")
    if "gap_weight" in data:
        weight = data["gap_weight"]
        if weight.shape != (148, 896) or not ((weight >= 0) & (weight <= 1)).all():
            raise ValueError("Invalid gap footprint")
    if any(k.startswith("residual_") for k in data):
        keys = {"residual_offset_px", "residual_weight"}
        if not keys.issubset(data.keys()):
            raise ValueError("Incomplete residual evidence")
        weight = data["residual_weight"]
        offset = data["residual_offset_px"]
        if (
            weight.shape != (370, 880)
            or not ((weight >= 0) & (weight <= 1)).all()
            or offset.shape != (*weight.shape, 2)
            or not np.isfinite(offset).all()
        ):
            raise ValueError("Invalid stereo residual")
    if any(k.startswith("tire_") for k in data):
        check_tires(data, f, training)
    if any(k.startswith("underbody_") for k in data):
        check_underbody(data, f, training)
    if any(k.startswith("recess_") for k in data):
        check_recess(data, f, training)
    if any(k.startswith("opening_") for k in data):
        check_opening(data, f)
    if any(k.startswith("codec_") for k in data):
        check_codec(data)
    if any(k.startswith("curve_") for k in data):
        check_curve(data, f, training)
    if any(k.startswith("rear_pane_") for k in data):
        check_rear_pane(data, f, training)
    if any(k.startswith("pair_") for k in data):
        check_pairs(data)
    if any(k.startswith("confidence_") for k in data):
        check_confidence(data)
    if any(
        k.startswith(
            (
                "neighbour_",
                "vote_",
                "posterior_",
                "visible_",
                "plane_",
                "symmetric_",
                "phase_",
                "adaptive_",
                "sided_",
                "depthstep_",
                "velocity_",
                "registration_",
            )
        )
        for k in data
    ):
        check_neighbours(data, f, training)
    if any(k.startswith("edge_") for k in data):
        check_edges(data, f, training)
    if any(k.startswith("fascia_") for k in data):
        check_fascia(data, f, training)
    if any(k.startswith("texture_") for k in data):
        check_texture(data, training)
    if any(k.startswith("sweep_") for k in data):
        check_sweep(data, f, training)
    if any(k.startswith("chroma_") for k in data):
        check_chroma(data)
    if any(k.startswith("joint_") for k in data):
        check_joint(data, f, training)
    if any(k.startswith(("front_transfer_", "front_pane_")) for k in data):
        check_front_transfer(data, f, training)
    if any(k.startswith("end_") for k in data):
        expected = {
            3: ([26, 28, 29, 31, 32, 34, 35, 1, 2], 2, 1),
            21: ([8, 10, 11, 13, 14, 16, 17, 19, 20], 20, -1),
        }
        fields = {
            "end_sources",
            "end_texture",
            "end_origin",
            "end_weight",
            "end_position_m",
        }
        if f not in expected or not fields.issubset(data.keys()):
            raise ValueError("Unexpected or incomplete end panel")
        ids, source, sign = expected[f]
        patch(data["end_origin"], data["end_weight"])
        extent = data["end_position_m"] * sign
        if (
            not np.array_equal(data["end_sources"], ids)
            or not set(ids).issubset(training)
            or not np.array_equal(data["end_texture"], source)
            or data["end_weight"].max() > 0.70001
            or extent.shape != (269, 461)
            or not ((extent > 1.4) & (extent < 2.33)).all()
        ):
            raise ValueError("Invalid end panel projection evidence")
    if any(k.startswith("door_") for k in data):
        expected = {12: [16, 11], 15: [13], 30: [34, 29], 33: [31]}
        if not {"door_sources", "door_weight", "door_origin"}.issubset(data.keys()):
            raise ValueError("Incomplete door evidence")
        ids = list(data["door_sources"])
        patch(data["door_origin"], data["door_weight"])
        if (
            ids != expected.get(f)
            or not set(ids).issubset(training)
            or data["door_weight"].max() > 0.67001
            or ("door_relief_m" in data) != (len(ids) == 2)
        ):
            raise ValueError("Invalid door projection evidence")
        if "door_relief_m" in data:
            relief = data["door_relief_m"]
            if relief.shape != (384, 983) or not (np.abs(relief) <= 0.045001).all():
                raise ValueError("Invalid door relief")
    if any(k.startswith("roof_") for k in data):
        fields = {
            "roof_residuals_px",
            "roof_profile_px",
            "roof_displacement_px",
            "shift",
        }
        if not fields.issubset(data.keys()):
            raise ValueError("Incomplete roof evidence")
        residuals = data["roof_residuals_px"]
        profile = data["roof_profile_px"]
        offset = data["roof_displacement_px"]
        shift = data["shift"]
        if (
            f not in TEST
            or shift.shape != (2,)
            or not np.isfinite(shift).all()
            or abs(shift[1]) <= 0.5
            or residuals.shape != (len(training),)
            or not np.isfinite(residuals).all()
            or profile.shape != (1160,)
            or not ((profile > 0) & (profile <= 500)).all()
            or offset.shape != (1160,)
            or not (np.abs(offset) <= 2.461).all()
        ):
            raise ValueError("Invalid roof evidence")
    if any(k.startswith("tangent_") for k in data):
        required = {"tangent_coefficients", "tangent_validation", "tangent_frames"}
        if not required.issubset(data.keys()):
            raise ValueError("Incomplete tangent filter evidence")
        coef = data["tangent_coefficients"]
        scores = data["tangent_validation"]
        if (
            not np.array_equal(data["tangent_frames"], training[::4])
            or coef.shape != (12, 7)
            or not (np.abs(coef) <= 0.75).all()
            or np.any(coef[:, 3:5] != 0)
            or scores.shape != (2,)
            or not (np.abs(scores) <= 1).all()
        ):
            raise ValueError("Invalid tangent filter evidence")
    if any(k.startswith("near_mirror_") for k in data):
        keys = {"near_mirror_sources", "near_mirror_weight", "near_mirror_origin"}
        if not keys.issubset(data.keys()):
            raise ValueError("Incomplete near mirror evidence")
        ids = list(data["near_mirror_sources"])
        weight = data["near_mirror_weight"]
        patch(data["near_mirror_origin"], weight)
        if (
            f not in (12, 15, 30, 33)
            or ids != [f - 1, f + 1, (27 - f) % 36 + 1]
            or not set(ids).issubset(training)
            or weight.max() > 0.88001
        ):
            raise ValueError("Invalid near mirror evidence")
    if any(k.startswith("lateral_frame_") for k in data):
        keys = {"lateral_frame_source", "lateral_frame_weight"}
        if not keys.issubset(data.keys()):
            raise ValueError("Incomplete window frame evidence")
        src = np.asarray(data["lateral_frame_source"])
        weight = data["lateral_frame_weight"]
        if (
            src.shape != ()
            or f not in (12, 15, 30, 33)
            or src != (27 - f) % 36 + 1
            or src not in training
            or weight.shape != (370, 880)
            or not ((weight >= 0) & (weight <= 0.90001)).all()
        ):
            raise ValueError("Invalid window frame projection")
    if any(
        k.startswith(("lateral_", "sidewall_")) and not k.startswith("lateral_frame_")
        for k in data
    ):
        expected = {3: [2, 2], 6: [7], 24: [25, 23, 25]}
        fields = {"lateral_origin", "lateral_weights", "lateral_sources"}
        tire = {"sidewall_origin", "sidewall_weight"}
        if (
            f not in expected
            or not fields.issubset(data.keys())
            or (tire.intersection(data.keys()) != (tire if f == 24 else set()))
        ):
            raise ValueError("Incomplete lateral evidence")
        ids = list(data["lateral_sources"])
        weights = data["lateral_weights"]
        if (
            ids != expected[f]
            or not set(ids).issubset(training)
            or weights.ndim != 3
            or len(weights) != len(ids)
            or weights.max() > 0.96001
        ):
            raise ValueError("Invalid lateral projection")
        for layer in weights:
            patch(data["lateral_origin"], layer)
        if f == 24:
            weight = data["sidewall_weight"]
            if weight.shape != (76, 188) or weight.max() > 0.99001:
                raise ValueError("Invalid tire footprint")
            patch(data["sidewall_origin"], weight)
    if any(k.startswith("spoke_") for k in data):
        required = {
            "spoke_" + name
            for name in ("sources", "fit", "relief_m", "origins", "weights")
        }
        if not required.issubset(data.keys()):
            raise ValueError("Incomplete spoke evidence")
        # Validate without importing Torch or loading the original photographs.
        expected = {12: [11, 13], 15: [16], 30: [29, 31], 33: [34]}
        arc = {
            12: [35, 1, 2, 4, 5, 7, 8, 10, 11],
            30: [17, 19, 20, 22, 23, 25, 26, 28, 29],
        }
        ids = list(data["spoke_sources"])
        fit = list(data["spoke_fit"])
        offsets = data["spoke_relief_m"]
        weights = data["spoke_weights"]
        origins = data["spoke_origins"]
        if (
            ids != expected.get(f)
            or fit != arc.get(f, [])
            or not set(ids + fit).issubset(training)
            or offsets.shape != (2 if fit else 0, 241, 241)
            or not np.isfinite(offsets).all()
            or np.any(abs(offsets) > 0.010001)
            or origins.shape != (2, 2)
            or weights.shape != (2, 129, 129)
            or weights.max() > 0.71001
        ):
            raise ValueError("Unexpected spoke reprojection")
        for origin, weight in zip(origins, weights, strict=True):
            patch(origin, weight)
    if "rim_sources" in data:
        from part_geometry import side

        ids = sorted(
            (i for i in training if side(i) == side(f)),
            key=lambda i: min((i - f) % 36, (f - i) % 36),
        )[:2]
        if (
            list(data["rim_sources"]) != ids
            or data["rim_origins"].shape != (2, 2)
            or data["rim_weights"].shape != (2, 129, 129)
        ):
            raise ValueError("Invalid rim projections")
        for origin, weight in zip(
            data["rim_origins"], data["rim_weights"], strict=True
        ):
            patch(origin, weight)
    if "housing_sources" in data:
        ids = list(data["housing_sources"])
        if (
            not ids
            or len(set(ids)) != len(ids)
            or not set(ids).issubset(training)
            or not 0.10 <= float(data["housing_visible"]) <= 1
        ):
            raise ValueError("Invalid housing projections")
        patch(data["housing_origin"], data["housing_weight"])


def db(value):
    return "∞" if value is None else f"{value:.2f}"


def verdict(passed):
    return "達成" if passed else "未達"


def showcase_panel(showcase, destination, target):
    if not showcase:
        return ""
    fit = json.loads((showcase / "showcase-fit.json").read_text())
    model = showcase / "projective.blend"
    if (
        fit["independent_test"] is not False
        or fit["target"] != target
        or fit["blend_sha256"] != hashlib.sha256(model.read_bytes()).hexdigest()
        or len(fit["review_margins"]) != 37
        or min(map(min, fit["review_margins"].values())) < 0.099
    ):
        raise ValueError("Invalid showcase receipt")
    (destination / "refinement-showcase.json").write_bytes(
        (showcase / "showcase-fit.json").read_bytes()
    )
    previews = []
    for index, name in [
        (1, "斜め前"),
        (5, "側面"),
        (14, "後方"),
        (37, "指定写真の方向"),
    ]:
        image = Image.open(showcase / f"review-{index:02}.png").convert("RGB")
        image.thumbnail((660, 420))
        file = f"refinement-showcase-{index:02}.webp"
        image.save(destination / file, quality=88, method=5)
        previews.append(
            f'<figure><img alt="{name}" src="{file}"><figcaption>{index}　{name}</figcaption></figure>'
        )
    scores = fit["official_views"]
    missing = sum(r["missing_foreground_pixels"] for r in fit["rows"])
    if len(fit["rows"]) != 37 or any(
        row["passed"] != passes(row["metrics"]["reference_roi"]) for row in fit["rows"]
    ):
        raise ValueError("Showcase scores are inconsistent")
    table = []
    for row in fit["rows"]:
        roi = row["metrics"]["reference_roi"]
        label = "37（元画像）" if row["frame"] == "input" else str(row["frame"])
        table.append(
            f"<tr><td>{label}</td><td>{db(roi['psnr_db'])}</td><td>{roi['ssim']:.3f}</td><td>{row['missing_foreground_pixels']}</td></tr>"
        )
    return f"""<section><h2>鑑賞用モデルの表示確認</h2>
    <p>タイムラインの1〜36は公式写真の方向、37は元画像の方向です。計37台の確認用カメラは車体全体を囲むように調整し、上下左右に約10%以上の余白を設けました。</p>
    <div class="showcase">{"".join(previews)}</div>
    <p>全37枚で参照前景のうち透明度が50%以上だったのは計 <b>{missing} 画素</b>です。外接枠での見切れと、投影面の不足による欠けを分けて調べました。</p>
    <details><summary>37方向の適合度と欠けを確認</summary><table><tr><th>方向</th><th>PSNR (dB)</th><th>SSIM</th><th>欠け（画素）</th></tr>{"".join(table)}</table></details>
    <p>鑑賞用には全写真を投影しました。公式36方向への適合は {db(scores["pooled_psnr_db"])} dB / SSIM {scores["mean_ssim"]:.3f}（{fit["official_views_passing"]}/36）。この値は元の構図で測った学習画像への適合です。下の12方向の検証には別のモデルを使っています。<a href="refinement-showcase.json">全方向の記録</a></p></section>"""


def ssim_deficit(reference, image, metrics):
    """Decompose 1-L*C*S in order, using the scoring window and interior."""
    from scipy.ndimage import gaussian_filter

    x0, y0, x1, y1 = metrics["reference_roi_xyxy"]

    def moments(photo):
        rgb = np.asarray(photo, dtype=float)[y0:y1, x0:x1] / 255
        mean = smooth(rgb)
        variance = np.maximum(smooth(rgb * rgb) - mean * mean, 0)
        return rgb, mean, variance

    def smooth(rgb):
        return gaussian_filter(rgb, sigma=1.5, radius=5, axes=(0, 1))[5:-5, 5:-5]

    a, m, v = moments(reference)
    b, n, w = moments(image)
    c1, c2 = 0.01**2, 0.03**2
    product = 2 * np.sqrt(v * w)
    luminance = (2 * m * n + c1) / (m * m + n * n + c1)
    contrast = (product + c2) / (v + w + c2)
    structure = (2 * (smooth(a * b) - m * n) + c2) / (product + c2)
    parts = (
        float((1 - luminance).mean()),
        float((luminance * (1 - contrast)).mean()),
        float((luminance * contrast * (1 - structure)).mean()),
    )
    if not np.isclose(
        1 - sum(parts), metrics["reference_roi"]["ssim"], rtol=0, atol=1e-10
    ):
        raise ValueError("SSIM factors disagree with native ROI score")
    return parts


def ssim_overlay(reference, image, metrics):
    """Use exactly the native centers and RGB window from the published score."""
    _, local = structural_similarity(
        np.asarray(reference, dtype=float) / 255,
        np.asarray(image, dtype=float) / 255,
        data_range=1.0,
        channel_axis=-1,
        gaussian_weights=True,
        sigma=1.5,
        use_sample_covariance=False,
        full=True,
    )
    x0, y0, x1, y1 = metrics["reference_roi_xyxy"]
    region = np.s_[y0 + 5 : y1 - 5, x0 + 5 : x1 - 5]
    values = local[region].mean(2)
    if not np.isclose(
        values.mean(), metrics["reference_roi"]["ssim"], rtol=0, atol=1e-10
    ):
        raise ValueError("SSIM overlay disagrees with the native ROI score")
    rgb = np.asarray(image, dtype=float) * 0.15
    heat = np.clip((1 - values) / 0.65, 0, 1)[..., None]
    rgb[region] = np.asarray(image.convert("L"))[region][..., None] * 0.42 * (
        1 - heat
    ) + heat * [255, 83, 33]
    return Image.fromarray(rgb.round().astype(np.uint8))


def publish(cache, render, destination, stereo=None, showcase=None, ssim_dir=None):
    result = evaluate(cache, render)
    comparison = None
    if stereo:
        comparison = json.loads((stereo / "stereo-metrics.json").read_text())
        if (
            comparison["test_frames"] != TEST
            or comparison["target"] != result["target"]
        ):
            raise ValueError("Different evaluation split or threshold")
        if [r["frame"] for r in comparison["rows"]] != TEST:
            raise ValueError("Incomplete stereo comparison")
        projectors = json.loads((render / "projective-render-checks.json").read_text())[
            "derived"
        ]
        for original, row in zip(result["rows"][1:], comparison["rows"], strict=True):
            f = row["frame"]
            rgb = stereo / f"frame-{f:02}.png"
            projector = projectors[str(f)]
            if (
                row["reference_sha256"] != original["source_sha256"]
                or row["metrics"]["reference_roi_xyxy"]
                != original["metrics"]["reference_roi_xyxy"]
                or row["render_sha256"] != hashlib.sha256(rgb.read_bytes()).hexdigest()
                or row["source_frames"]
                != projector.get("source_frames", projector["pair"])
                or row.get("high_res_sha256", [])
                != projector.get("high_res_sha256", [])
                or row.get("rig_sha256") != projector.get("rig_sha256")
                or row.get("surface_sha256") != projector.get("surface_sha256")
                or row.get("prior_surface_sha256")
                != projector.get("prior_surface_sha256")
                or (
                    row.get("surface_sha256")
                    and row["base_sha256"] != projector["base_sha256"]
                )
                or row.get("track_frames", []) != projector.get("track_frames", [])
                or row.get("track_sha256", []) != projector.get("track_sha256", [])
                or row.get("flow_sha256") != projector.get("flow_sha256")
                or row.get("model_sha256") != projector.get("model_sha256")
                or not np.array_equal(
                    np.asarray(Image.open(rgb).convert("RGB")),
                    np.asarray(
                        Image.open(render / f"derived-{f:02}.png").convert("RGB")
                    ),
                )
            ):
                raise ValueError(f"Mismatched stereo evidence for {f}")
        from stereo_views import evaluate as score_stereo

        measured = score_stereo(
            cache, stereo, [row.copy() for row in comparison["rows"]]
        )
        if any(comparison[key] != value for key, value in measured.items()):
            raise ValueError("Stereo metrics do not match the rendered images")
    destination.mkdir(parents=True, exist_ok=True)
    (destination / "refinement-metrics.json").write_text(
        json.dumps(result, indent=2) + "\n"
    )
    (destination / "refinement-render-checks.json").write_bytes(
        (render / "projective-render-checks.json").read_bytes()
    )
    if comparison:
        (destination / "refinement-stereo.json").write_bytes(
            (stereo / "stereo-metrics.json").read_bytes()
        )
    baked = None
    if comparison and "prior" in comparison:
        from audit_baked import evaluate as evaluate_baked

        baked = evaluate_baked(render.parent, cache)
        report = render.parent / "baked" / "metrics.json"
        if baked != json.loads(report.read_text()):
            raise ValueError("Invalid fixed-colour measurements")
        for main, sample in zip(result["rows"][1:], baked["rows"], strict=True):
            if (
                main["source_sha256"] != sample["source_sha256"]
                or main["metrics"]["reference_roi_xyxy"]
                != sample["metrics"]["reference_roi_xyxy"]
            ):
                raise ValueError("Different fixed-colour reference or ROI")
    figures = []
    buttons = []
    for index, frame in enumerate(["input"] + TEST):
        label = "input" if frame == "input" else f"{frame:02}"
        source = cache / (
            "reference.jpg" if frame == "input" else f"references/spin-{frame:02}.jpg"
        )
        reference = Image.open(source).convert("RGB")
        rgba = Image.open(render / f"frame-{label}.png").convert("RGBA")
        image = Image.new("RGBA", rgba.size, "white")
        image.alpha_composite(rgba)
        image = image.convert("RGB")
        # Diff is only a display; scoring always reads the original native PNG.
        diff = Image.fromarray(
            np.minimum(
                np.abs(
                    np.asarray(reference).astype(int) - np.asarray(image).astype(int)
                )
                * 4,
                255,
            ).astype(np.uint8)
        )
        row = result["rows"][index]["metrics"]["reference_roi"]
        label_text = (
            "元画像（外観の学習に使用）" if not index else f"評価視点 {frame:02}"
        )
        items = [
            ("reference", reference, "参照写真"),
            ("render", image, "Blender 写真投影"),
            ("diff", diff, "写真投影 絶対差分 ×4"),
        ]
        summary = f"写真投影　{db(row['psnr_db'])} dB / {row['ssim']:.3f}　{verdict(passes(row))}"
        if index and comparison:
            score = comparison["rows"][index - 1]["metrics"]["reference_roi"]
            stereo_image = Image.open(stereo / f"frame-{label}.png").convert("RGB")
            delta = np.abs(
                np.asarray(reference, dtype=int) - np.asarray(stereo_image, dtype=int)
            )
            items.insert(2, ("depth", stereo_image, "Python 中間視点の推定"))
            items.append(
                (
                    "error",
                    Image.fromarray(np.clip(delta * 4, 0, 255).astype(np.uint8)),
                    "Python 絶対差分 ×4",
                )
            )
            summary += f"<br>Python　{db(score['psnr_db'])} dB / {score['ssim']:.3f}　{verdict(passes(score))}"
        if index:
            overlay = ssim_overlay(reference, image, result["rows"][index]["metrics"])
            light, contrast, structure = ssim_deficit(
                reference, image, result["rows"][index]["metrics"]
            )
            summary += f"<br>写真投影のSSIM低下分（1 − SSIM）　明るさ {light:.4f} ／ コントラスト {contrast:.4f} ／ 構造 {structure:.4f}"
            if ssim_dir:
                ssim_dir.mkdir(parents=True, exist_ok=True)
                overlay.save(ssim_dir / f"ssim-{label}.png")
            items.insert(3, ("ssim", overlay, "写真投影 局所SSIMの低下（橙）"))
        if index and baked:
            fixed_metrics = baked["rows"][index - 1]["metrics"]
            metric = fixed_metrics["reference_roi"]
            native = Image.open(render.parent / "baked" / f"frame-{label}.png").convert(
                "RGBA"
            )
            background = Image.new("RGBA", native.size, "white")
            background.alpha_composite(native)
            body = background.convert("RGB")
            error = np.abs(
                np.asarray(reference, dtype=int) - np.asarray(body, dtype=int)
            )
            body_diff = Image.fromarray(np.clip(error * 4, 0, 255).astype(np.uint8))
            body_map = ssim_overlay(reference, body, fixed_metrics)
            if ssim_dir:
                body_map.save(ssim_dir / f"fixed-{label}.png")
            # Compare both models directly in the first row, with a matching
            # heat map and error image on each of the two rows below it.
            photos = {key: (key, img, title) for key, img, title in items}
            items = [
                photos["reference"],
                photos["render"],
                ("fixed", body, "Blender 固定色の車体"),
                photos["depth"],
                photos["ssim"],
                ("fixed-map", body_map, "固定色 局所SSIMの低下（橙）"),
                photos["error"],
                photos["diff"],
                ("fixed-diff", body_diff, "固定色 絶対差分 ×4"),
            ]
            summary += f"<br>固定色の車体（別計測）　{db(metric['psnr_db'])} dB / {metric['ssim']:.3f}　{verdict(passes(metric))}"
        pictures = []
        for name, item, title in items:
            item.thumbnail((540, 360))
            filename = f"refinement-{label}-{name}.webp"
            item.save(destination / filename, quality=83, method=5)
            pictures.append(
                f'<figure><img src="{filename}" alt="{label_text} {title}"><figcaption>{title}</figcaption></figure>'
            )
        buttons.append(
            f'<button type="button" aria-pressed="false" data-frame="{label}">{label if index else "元画像"}</button>'
        )
        figures.append(
            f'<section class="example" id="view-{label}"><h2>{label_text}</h2><p>{summary}</p><div class="compare">{"".join(pictures)}</div></section>'
        )
    a = result["input"]
    b = result["blind_test"]["reference_roi"]
    target = result["target"]
    extra = ""
    link = ""
    if comparison:
        m = comparison["aggregate"]["reference_roi"]
        extra = f"<tr><td>Python・視点別推定</td><td>{db(m['pooled_psnr_db'])}</td><td>{m['mean_ssim']:.3f}</td><td>{verdict(comparison['target_met'])}（{comparison['views_passing']}/12）</td></tr>"
        link = '<a href="refinement-stereo.json">Python の全計測値</a>'
    rows = []
    for i, original in enumerate(result["rows"][1:]):
        m = original["metrics"]["reference_roi"]
        cells = ""
        if comparison:
            n = comparison["rows"][i]["metrics"]["reference_roi"]
            cells = f"<td>{db(n['psnr_db'])}</td><td>{n['ssim']:.3f}</td><td>{verdict(passes(n))}</td>"
        rows.append(
            f'<tr><td><a href="#view-{original["frame"]:02}">{original["frame"]:02}</a></td><td>{db(m["psnr_db"])}</td><td>{m["ssim"]:.3f}</td><td>{verdict(original["passed"])}</td>{cells}</tr>'
        )
    headers = "<th>Python dB</th><th>SSIM</th><th>両目標</th>" if comparison else ""
    status = verdict(result["accepted"])
    count = result["views_passing"]
    neural = comparison and comparison["rows"][0].get("model_sha256")
    interpolation = (
        "さらに、複数の平滑化幅で奥行きに沿って学習写真を変形し、RIFEで補間しています。正面・背面の隣では反対側の学習写真から側面を補い、斜めや側面では学習写真4枚の特徴点から動きのずれを推定します。外部モデルの事前学習データと評価写真との重複は未確認です。"
        if neural
        else ""
    )
    if comparison and comparison["rows"][0].get("flow_sha256"):
        interpolation += "RAFTで学習写真との画素の対応を求め、車体各部のずれを補正しました。奥側のタイヤが見える側面では、学習写真に手作業で印を付けた接地点からタイヤ下端の円弧を推定しました。"
    if comparison and comparison["rows"][0].get("high_res_sha256"):
        interpolation += "学習用24方向に限り同じ写真の1980×1114画素版も使いました。通常版と高解像度版の補間結果を重ね、動きの往復で対応が取れた場所に学習写真の色を反映しています。採点用の写真とカメラは従来と同じです。"
    if comparison and comparison["rows"][0].get("track_frames"):
        interpolation += "前後4枚で特徴点を往復追跡し、カメラの上下移動と局所的な位置ずれを分けて補正しました。12番と30番は反対側の学習写真も使い、側面の色を補いました。"
    if comparison and comparison["rows"][0].get("rig_sha256"):
        interpolation += "さらに学習20方向で車輪中心とカメラ姿勢を推定しました。車輪面への再投影、窓の範囲での81段階の奥行き探索、車体の立体形状から推定した画像を重ねています。部品確認用のモデルは採点に含めません。"
        (destination / "component-rig.json").write_bytes(
            (render / "component-rig.json").read_bytes()
        )
    if comparison and "glass_trial" in comparison:
        trial = comparison["glass_trial"]["mean_ssim"]
        pre = comparison["aggregate"]["reference_roi"]["mean_ssim"]
        interpolation += f"今回は学習24方向でカメラを再推定し、4方向の対応点を三角測量して車体各部の投影位置と色を補正しました。Blender投影前の平均SSIMは{pre:.6f}です。窓の反射と透過を2層に分けた試作は{trial:.6f}で、試作の画像は採点モデルに使用していません。"
    if comparison and "prior" in comparison:
        rig = json.loads((render / "component-rig.json").read_text())["bundle"]
        for rim in rig["rims"].values():
            if (
                hashlib.sha256((render / rim["file"]).read_bytes()).hexdigest()
                != rim["sha256"]
            ):
                raise ValueError("Wheel texture mismatch")
        control = render.parent / "control" / "render"
        settings = [
            json.loads((folder / "projective-render-checks.json").read_text())
            for folder in (control, render)
        ]
        if (
            settings[0]["derived"] != settings[1]["derived"]
            or settings[0].get("receiver") != settings[1].get("receiver")
            or any(row["device"] != "CPU" for row in settings)
            or not np.allclose([row["filter_width"] for row in settings], [0.65, 0.30])
            or settings[1]["dither"] != 0
        ):
            raise ValueError("Invalid sampling comparison")
        measured = evaluate(cache, control, write=False)
        if measured != json.loads((control / "refinement-metrics.json").read_text()):
            raise ValueError("Incorrect sampling control")
        for main, sample in zip(result["rows"], measured["rows"], strict=True):
            if (
                main["source_sha256"] != sample["source_sha256"]
                or main["metrics"]["reference_roi_xyxy"]
                != sample["metrics"]["reference_roi_xyxy"]
            ):
                raise ValueError("Different control reference or ROI")
        (destination / "refinement-control.json").write_bytes(
            (control / "refinement-metrics.json").read_bytes()
        )
        old = measured["blind_test"]["reference_roi"]
        interpolation += f"さらにCPUで学習24方向のカメラと3D点{rig['points']}個を同時に調整し、前後4方向の写真から投影色を推定しました。今回の投影画像を従来の描画設定にすると平均SSIMは{old['mean_ssim']:.6f}、集計PSNRは{old['pooled_psnr_db']:.3f} dBです。採点モデルではCyclesのフィルター幅を0.65から0.30に変更し、ディザをオフにしました。"
        if settings[1].get("derived_sampling") == "Closest":
            interpolation += "影のための床を両条件で共有し、推定画像の読込には従来設定で線形補間、採点モデルで最近傍を使いました。"
        if rig.get("turning_pose"):
            shadow = render / "contact-shadow.png"
            if hashlib.sha256(shadow.read_bytes()).hexdigest() != rig["shadow_sha256"]:
                raise ValueError("Studio shadow mismatch")
            interpolation += "学習写真から仰角が急に折り返す地点を推定し、奥行きに応じて補正しました。学習写真に共通のJPEG量子化表を使って、鮮鋭度が異なる3通りの予測と元の推定画像を平均しました。"
        (destination / "refinement-baked.json").write_bytes(report.read_bytes())
        if "panel_profile_m" in rig:
            from panel_report import publish_panels

            publish_panels(cache, render, stereo, destination)
            link += ' · <a href="photometric-panels.html">ミラー・車輪・窓と側面の拡大比較</a>'
            interpolation += "側面パネルの幅とミラーの形状を分けて推定し、正面・背面の隣で反対側の模様を奥行きに沿って再投影しました。窓を正面に近い角度で見た方向では反射と透過を2層で推定しました。"
        perimeter = False
        if (stereo / "surface-03.npz").is_file():
            with np.load(stereo / "surface-03.npz") as sample_surface:
                perimeter = "boundary_weight" in sample_surface
        if perimeter:
            reflected_frames = []
            cabin_frames = []
            filters = []
            textures = []
            roofs = {}
            tire_views = set()
            floors = {}
            recess_views = set()
            openings = set()
            front_views = set()
            ends = set()
            paired = set()
            reweighted = set()
            neighbours = set()
            contrast_views = set()
            agreement_views = set()
            vote_views = set()
            posterior_views = set()
            visible_views = set()
            plane_views = set()
            symmetric_views = set()
            phase_views = set()
            adaptive_weights = {}
            edge_views = set()
            fascia = set()
            doors = set()
            reliefs = []
            displaced = set()
            for row in comparison["rows"]:
                f = row["frame"]
                layer = stereo / f"surface-{f:02}.npz"
                if (
                    hashlib.sha256(layer.read_bytes()).hexdigest()
                    != row["surface_sha256"]
                ):
                    raise ValueError("Surface evidence changed")
                with np.load(layer) as data:
                    check_details(data, f, rig["training_frames"])
                    if "tire_inputs" in data:
                        tire_views.add(f)
                    if "recess_sources" in data:
                        recess_views.add(f)
                    if "opening_sources" in data:
                        openings.add(f)
                    if "underbody_sources" in data:
                        floors[f] = data["underbody_height_m"]
                    if "front_transfer_source" in data:
                        front_views.add(f)
                    if "pair_sources" in data:
                        paired.add(f)
                    if "confidence_trust" in data:
                        reweighted.add(f)
                    if "neighbour_sources" in data:
                        neighbours.add(f)
                    if "neighbour_contrast" in data:
                        contrast_views.add(f)
                    if "neighbour_agreement" in data:
                        agreement_views.add(f)
                    if "vote_delta" in data:
                        vote_views.add(f)
                    if "posterior_delta" in data:
                        posterior_views.add(f)
                    if "visible_delta" in data:
                        visible_views.add(f)
                    if "plane_delta" in data:
                        plane_views.add(f)
                    if "symmetric_delta" in data:
                        symmetric_views.add(f)
                    if "phase_delta" in data:
                        phase_views.add(f)
                    if "adaptive_weights" in data:
                        trial = next(
                            (
                                prefix
                                for prefix in ("registration", "velocity", "depthstep")
                                if f"{prefix}_mode" in data
                            ),
                            None,
                        )
                        adaptive_weights[f] = (
                            data["adaptive_weights"].tobytes(),
                            data["sided_weights"].tobytes()
                            if "sided_weights" in data
                            else None,
                            data[f"{trial}_mode"].item() if trial is not None else None,
                            data[f"{trial}_weights"].tobytes()
                            if trial is not None
                            else None,
                        )
                    if "edge_sources" in data:
                        edge_views.add(f)
                    if "fascia_sources" in data:
                        fascia.add(f)
                    if "end_sources" in data:
                        ends.add(f)
                    if "door_sources" in data:
                        doors.add(f)
                        if "door_relief_m" in data:
                            reliefs.append(data["door_relief_m"])
                    if "roof_residuals_px" in data:
                        roofs[f] = data["roof_residuals_px"]
                    if "shift" in data and abs(data["shift"][1]) > 0.5:
                        displaced.add(f)
                    if "texture_coefficients" in data:
                        textures.append(
                            tuple(
                                data["texture_" + key]
                                for key in ("coefficients", "validation", "table")
                            )
                        )
                    if "tangent_coefficients" in data:
                        filters.append(
                            (data["tangent_coefficients"], data["tangent_validation"])
                        )
                    if "cockpit_sources" in data:
                        cabin_frames.append(str(f))
                    if "reflected_source" in data:
                        reflected_frames.append(str(f))
                    if ("detail_sources" in data) != (
                        rig.get("detail_fit", {}).get("best_step") is not None
                    ):
                        raise ValueError("Missing or unexpected detail layer")
                    edge = data["boundary_weight"]
                    if (
                        edge.shape != (652, 1160)
                        or not ((edge >= 0) & (edge <= 1)).all()
                    ):
                        raise ValueError("Invalid edge projection")
                    if "pillar_source" in data:
                        source = int(data["pillar_source"])
                        if source not in rig["training_frames"] or abs(source - f) != 1:
                            raise ValueError("Unexpected pillar source")
                        opening = data["aperture_weight"]
                        pillar = data["pillar_weight"]
                        u, v = data["aperture_origin"]
                        h, w = opening.shape
                        if (
                            pillar.shape != opening.shape
                            or min(u, v) < 0
                            or u + w > 1160
                            or v + h > 652
                        ):
                            raise ValueError("Invalid side-window projection")
                        if not all(
                            ((weight >= 0) & (weight <= 1)).all()
                            for weight in (opening, pillar)
                        ):
                            raise ValueError("Invalid side-window weights")
                    if "opposite_source" in data:
                        source = int(data["opposite_source"])
                        if (
                            source not in rig["training_frames"]
                            or source != (27 - f) % 36 + 1
                        ):
                            raise ValueError("Unexpected opposite view")
                        weight = data["opposite_weight"]
                        if (
                            weight.shape != (370, 880)
                            or not ((weight >= 0) & (weight <= 1)).all()
                        ):
                            raise ValueError("Invalid opposite view weights")
                        depth = data["opposite_depth"]
                        if (
                            depth.shape != (370, 880)
                            or not (np.isfinite(depth) & (depth > 0)).all()
                        ):
                            raise ValueError("Invalid opposite surface")
            interpolation += "輪郭の明るい部分は学習24枚に光線を投影して車体の有無を調べ、両隣の学習写真から色を補いました。正面・背面付近の屋根と側面、フロントガラスには反対側の学習写真も使いました。"
            if tire_views:
                if tire_views != TIRE_VIEWS:
                    raise ValueError("Incomplete tread projections")
                interpolation += "7方向で丸みを付けたタイヤを投影し、隣り合う学習写真の色が一致するほど車体下のタイヤ下部を強く補いました。"
            if floors:
                if set(floors) != TIRE_VIEWS or any(
                    not np.array_equal(h, floors[12 if f < 27 else 30])
                    for f, h in floors.items()
                ):
                    raise ValueError("Missing or inconsistent underbody heights")
                interpolation += "前後各6枚から推定した車体の下端とタイヤの投影範囲を使い、車体の下から見える床の影を補正しました。"
            if recess_views:
                if recess_views != TIRE_VIEWS:
                    raise ValueError("Incomplete inner tire projections")
                interpolation += "車体の下から見える奥のタイヤで、両隣の学習写真がともに暗い場所の明るい斑点を抑えました。"
            if openings:
                interpolation += "9番では8番と10番に共通して写る奥のホイールの開口を、両写真の投影面積を平均して復元しました。"
            if front_views:
                if front_views != {30, 33}:
                    raise ValueError("Missing front projection")
                interpolation += "30・33番は反対側の学習写真を使い、外装とフロントガラスを別々に位置合わせしました。ハンドル周辺で反対側の色を弱め、奥のドアミラーを保護しています。"
            if paired:
                if paired != set(TEST):
                    raise ValueError("Incomplete visibility evidence")
                interpolation += "左右反転後の視線差が5度以内のときは、細部の補正を強めました。両隣と反対側の学習写真から2枚ずつ選び、各組で92通りの奥行きを比較しました。側面の塗装では反射の影響を抑えるため補正を弱めています。"
            if reweighted:
                if reweighted != set(TEST):
                    raise ValueError("Incomplete projection confidence")
                interpolation += "各組の写真と推定画像の細部が一致するほど重みを増やし、位置ずれが大きい場合は屋根や窓付近で補正を弱めました。"
            if neighbours:
                if neighbours != set(TEST):
                    raise ValueError("Incomplete neighbour projections")
                interpolation += "回転方向の前後でそれぞれ学習写真2枚を使い、46通りの奥行きを比較しました。近い写真の色を補い、両側で模様の強さが一致するほど細部を鮮明にしました。"
            if contrast_views:
                if contrast_views != set(TEST):
                    raise ValueError("Incomplete angular contrast corrections")
                interpolation += "広い範囲の明暗と細部を別々に補正しました。模様が強く、前後の写真で一致度が大きく違う場所では補正を抑えました。"
            if agreement_views:
                if agreement_views != set(TEST):
                    raise ValueError("Incomplete depth agreement corrections")
                interpolation += "前後を別々に使った場合と一緒に使った場合の奥行きが近いほど、細部を補いました。位置ずれが大きいときは屋根付近の補正を弱めました。"
            if vote_views:
                if vote_views != set(TEST):
                    raise ValueError("Incomplete angular votes")
                interpolation += "学習写真から得た8通りの投影で、明るさを変える向きが一致するほど補正を強め、ドア下から床が見える境界では補正を抑えました。"
            if posterior_views:
                if posterior_views != set(TEST):
                    raise ValueError("Incomplete posterior depth estimates")
                interpolation += "前後の学習写真を使って推定奥行きの前後80 mmを10 mm刻みで比較し、模様と明るさが近い候補ほど重くしました。"
            if visible_views:
                if visible_views != set(TEST):
                    raise ValueError("Incomplete side visibility estimates")
                interpolation += "回転方向の手前と先の各2枚で奥行きを別々に推定し、手前の面に隠れた場所では、その写真からの補正を弱めました。"
            if plane_views:
                if plane_views != set(TEST):
                    raise ValueError("Incomplete local plane estimates")
                interpolation += "9×9画素ごとに13通りの奥行きを比べ、前後どちらかの写真と模様がよく合う位置、手前のタイヤとドア下の隙間では補正を弱めました。"
            if symmetric_views:
                if symmetric_views != set(TEST):
                    raise ValueError("Incomplete reflected detail estimates")
                interpolation += "反対側の写真を左右反転して投影し、前後の学習写真と補正方向が合う場所の明るさを調整しました。"
            if phase_views:
                if phase_views != set(TEST):
                    raise ValueError("Incomplete phase estimates")
                interpolation += "写真の組ごとに局所的なずれを推定し、複数の組で補正の向きが一致する細部を調整しました。位置ずれが大きい場合は屋根付近の補正を弱めました。"
            if adaptive_weights:
                if (
                    set(adaptive_weights) != set(TEST)
                    or len(set(adaptive_weights.values())) != 1
                ):
                    raise ValueError("Expected one common adaptive fit for all views")
                interpolation += "学習用の10方向で模様の強さと投影の一致度から補正量を推定し、12方向すべてに共通の係数を使いました。"
                if next(iter(adaptive_weights.values()))[1] is not None:
                    interpolation += "さらに前後それぞれ2枚から模様の動きを推定し、見えやすい側の細部を優先しました。"
                mode = next(iter(adaptive_weights.values()))[2]
                if mode:
                    import surface_registration
                    import texture_motion

                    count = (
                        4
                        if mode in texture_motion.MODES + surface_registration.MODES
                        and mode != "points-cross"
                        else 2
                    )
                    interpolation += f"隣接写真{count}枚の投影を使った追加補正（{mode}）を全方向に適用しました。"
            if edge_views and edge_views != set(TEST):
                raise ValueError("Incomplete edge evidence")
            if fascia:
                if fascia != FASCIA_VIEWS or ends != {3, 21}:
                    raise ValueError("Incomplete fascia evidence")
                interpolation += "前後の外装が見える8方向では、学習写真2枚から55通りの奥行きを比較し、それぞれの写真に写る面積に応じて細部を補いました。"
            if ends:
                if ends != {3, 21}:
                    raise ValueError("Missing front or rear panel")
                interpolation += "前後それぞれ9枚から外装の奥行きを推定し、3番の前面に2番、21番の背面に20番の学習写真を投影しました。"
            if doors:
                if (
                    doors != {12, 15, 30, 33}
                    or len(reliefs) != 2
                    or not np.array_equal(*reliefs)
                ):
                    raise ValueError("Inconsistent door surfaces")
                interpolation += "12・30番は左右の学習写真からドアの凹凸を推定し、15・33番では元の断面を保って反対側の学習写真を投影しました。"
            if roofs:
                bias = next(iter(roofs.values()))
                if set(roofs) != displaced or not all(
                    np.array_equal(bias, values) for values in roofs.values()
                ):
                    raise ValueError("Inconsistent roof calibration")
                views = "、".join(map(str, roofs))
                interpolation += f"学習24方向から屋根の高さを求め、三角測量で縦のずれが0.5画素を超えた{views}番で、屋根の縁に沿って投影を補正しました。"
            if textures and (
                len(textures) != len(TEST)
                or any(
                    not np.array_equal(a, b)
                    for item in textures[1:]
                    for a, b in zip(textures[0], item, strict=True)
                )
            ):
                raise ValueError("Inconsistent texture calibration across views")
            if filters:
                first, scores = filters[0]
                if len(filters) != len(TEST) or any(
                    not np.array_equal(first, coef) or not np.array_equal(scores, check)
                    for coef, check in filters
                ):
                    raise ValueError("Inconsistent tangent filters across views")
                if scores[1] > scores[0]:
                    interpolation += "学習18方向で線の向きに沿った補正を推定し、学習内の別の6方向で検証して全12方向に適用しました。"
            if cabin_frames:
                interpolation += f"{'、'.join(cabin_frames)}番では学習写真19、20、22番からハンドルの位置と傾きを推定し、表示部と奥のドアを別々に投影しました。"
            if reflected_frames:
                interpolation += f"さらに仰角差4度以内の{'、'.join(reflected_frames)}番では、車体中央を避けて反対側の学習写真を再投影し、細部のずれを補正しました。"
        fixed = baked["aggregate"]["reference_roi"]
        extra += f"<tr><td>固定色の車体・別計測</td><td>{db(fixed['pooled_psnr_db'])}</td><td>{fixed['mean_ssim']:.3f}</td><td>{verdict(baked['views_passing'] == 12)}（{baked['views_passing']}/12）</td></tr>"
        link += ' · <a href="refinement-baked.json">固定色の車体</a> · <a href="refinement-control.json">従来の描画設定</a>'
        interpolation += "固定色の車体は別のメッシュです。視点で写真を切り替えず、同じ材質と照明を用いて推定カメラから別に測定しました。"
    template = (Path(__file__).with_name("comparison.html")).read_text()
    html = template.format(
        showcase=showcase_panel(showcase, destination, target),
        status=status,
        target=target,
        a=a,
        b=b,
        input_db=db(a["psnr_db"]),
        blind_db=db(b["pooled_psnr_db"]),
        input_status=verdict(result["input_target_met"]),
        blind_status=verdict(result["blind_target_met"]),
        count=count,
        psnr_count=result["psnr_passing"],
        ssim_count=result["ssim_passing"],
        interpolation=interpolation,
        extra=extra,
        buttons="".join(buttons),
        figures="".join(figures),
        rows="".join(rows),
        headers=headers,
        link=link,
    )
    (destination / "photometric-refinement.html").write_text(html)
    receipt = {
        "schema_version": 1,
        "accepted": result["accepted"],
        "input_target_met": result["input_target_met"],
        "blind_target_met": result["blind_target_met"],
        "source_files": {
            str(p.relative_to(ROOT)): hashlib.sha256(p.read_bytes()).hexdigest()
            for p in sorted((ROOT / "scripts/vehicle3d").glob("*"))
            if p.is_file()
        },
        "generated_files": {
            name: {
                "bytes": (render / name).stat().st_size,
                "sha256": hashlib.sha256((render / name).read_bytes()).hexdigest(),
                "included_in_git": False,
            }
            for name in ["projective.blend", "components.blend", "bodywork.blend"]
            if name == "projective.blend" or (render / name).is_file()
        },
        "review_files": {
            p.name: {
                "bytes": p.stat().st_size,
                "sha256": hashlib.sha256(p.read_bytes()).hexdigest(),
            }
            for p in sorted(destination.glob("*"))
            if (
                p.name.startswith(("refinement-", "photometric-"))
                or p.name == "component-rig.json"
            )
            and p.name != "refinement-receipt.json"
        },
    }
    if any(v["bytes"] > 750000 for v in receipt["review_files"].values()):
        raise ValueError("Oversized review artifact")
    (destination / "refinement-receipt.json").write_text(
        json.dumps(receipt, indent=2) + "\n"
    )


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--cache-dir", type=Path, required=True)
    parser.add_argument("--render", type=Path, required=True)
    parser.add_argument("--destination", type=Path, default=ROOT / "docs/vehicle3d")
    parser.add_argument(
        "--stereo", type=Path, help="Optional view-specific depth renderer output"
    )
    parser.add_argument("--showcase", type=Path)
    parser.add_argument("--ssim-dir", type=Path, help="Local full-size SSIM overlays")
    args = parser.parse_args()
    publish(
        args.cache_dir.resolve(),
        args.render.resolve(),
        args.destination.resolve(),
        args.stereo,
        args.showcase,
        args.ssim_dir,
    )
