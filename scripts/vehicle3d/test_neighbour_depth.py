import unittest

import angular_contrast as ac
import angular_vote as av
import depth_agreement as da
import depth_posterior as dp
import neighbour_depth as nd
import numpy as np
import side_visibility as sv
from audit_pairs import neighbours
from part_geometry import grid
from publish_refinement import check_neighbours
from refine_photometric import TRAIN


class NeighbourTests(unittest.TestCase):
    def test_split_and_depth(self):
        z = np.ones((432, 896), "f")
        photos = dict.fromkeys(TRAIN)
        for f, files, depth in (
            (2, photos, z),
            (3, photos | {3: None}, z),
            (3, photos, z * 0),
            (3, photos, z * np.nan),
        ):
            with self.assertRaises(ValueError):
                nd.apply(None, f, None, None, None, files, depth)
        with self.assertRaises(ValueError):
            neighbours(2, None, None, None, None, dict.fromkeys([35, 1, 2, 5]), None)

    def test_uniform_projection(self):
        z = np.full((24, 32), 10, "f")
        grid3 = np.dstack((grid(1, 1, 32, 24), np.ones_like(z)))
        maps = [(grid3, np.zeros(3, "f"))] * 4
        photos = np.full((4, 60, 84, 3), 60, "uint8")
        p = np.full((24, 32, 3), 60, "f")
        obs, shifts, mm = nd.project_pairs(p, photos, maps, z, z)
        # The even stride tests the two samples on either side of zero.
        np.testing.assert_array_equal(abs(mm), 10)
        np.testing.assert_array_equal(shifts, 0)
        np.testing.assert_array_equal(nd.guide(p, obs, shifts), 0)
        np.testing.assert_array_equal(nd.sharpen(p, p, p), 0)

    def test_only_near_colours_transfer(self):
        p = np.full((24, 32, 3), 128, "f")
        shifts = np.zeros((2, 2), "f")
        out = nd.guide(p, [(p + 5, p), (p, p + 5)], shifts)
        np.testing.assert_array_equal(out, 0)
        obs = [(p, p + 5), (p + 5, p)]
        out = nd.guide(p, obs, shifts)
        self.assertGreater(out.min(), 0)
        self.assertLess(nd.guide(p, obs, shifts + 2).max(), out.min())

    def test_texture_symmetry_and_bounds(self):
        p = np.full((48, 64, 3), 128, "f")
        p[:, ::2] += 5
        a, b = 2 * p - 128, 1.5 * p - 64
        d = nd.sharpen(p, a, b)
        self.assertTrue(np.isfinite(d).all())
        self.assertGreater(d.max(), 0)
        self.assertLessEqual(abs(d).max(), 10)
        np.testing.assert_allclose(d, nd.sharpen(p, b, a))

    def test_contrast_is_symmetric_and_bounded(self):
        rng = np.random.default_rng(42)
        p = rng.uniform(32, 212, (48, 64, 3)).astype("f")
        a, b = 1.2 * p, 0.86 * p
        result = ac.refine(p, [(a, a), (b, b)])
        self.assertGreater(abs(result).max(), 0.1)
        self.assertLessEqual(abs(result).max(), 13.201)
        np.testing.assert_allclose(result, ac.refine(p, [(b, b), (a, a)]), atol=1e-5)
        np.testing.assert_allclose(ac.refine(p, [(a, p), (p, b)]), 0, atol=0.001)
        with self.assertRaises(ValueError):
            ac.refine(p, [(a, p), (p, b * np.nan)])

    def test_contrast_uses_reliable_near_view(self):
        patch = np.full((64, 72, 3), 128, "f")
        patch[:, ::4] += 8
        high = (patch - 128) * 2 + 128
        low = 256 - patch
        delta = ac.refine(patch, [(high, high), (low, low)])
        self.assertGreater(delta[:, ::4].mean(), 0)
        self.assertLess(delta[:, 2::4].mean(), 0)

    def test_depth_and_camera_weights(self):
        shape = (2, 3)
        offsets = np.zeros((3, *shape), np.int16)
        side = np.zeros((2, *shape), np.int16)
        shifts = np.zeros((3, 2), "f")
        height = np.array([[0.3] * 3, [1.3] * 3])
        views = da.BracketingViews([], offsets, shifts, height, 0)
        trust, mirror, keep = da.weights(views, side)
        np.testing.assert_allclose(trust, 1)
        self.assertAlmostEqual(mirror, 1)
        self.assertTrue((keep > 0.99).all())
        shifts[0, 0] = 1.5
        trust, mirror, keep = da.weights(views, side + 180)
        np.testing.assert_allclose(trust, 0.12, atol=1e-5)
        self.assertAlmostEqual(mirror, 1)
        self.assertTrue((keep[0] > 0.99).all())
        self.assertTrue((keep[1] < 0.06).all())
        shifts[1:, 1] = 0.9
        self.assertLess(da.weights(views, side)[1], 0.02)
        cam = np.eye(3, 4)
        cam[2, 2] = 0
        other = cam.copy()
        other[2, 2] = np.sin(np.radians(8))
        self.assertAlmostEqual(da.pitch_difference(cam, other), 8)

    def test_constant_patch_and_no_mutation(self):
        patch = np.full((24, 32, 3), 120, "f")
        offsets = np.zeros((3, 24, 32), np.int16)
        views = da.BracketingViews(
            [(patch, patch)] * 3, offsets, np.zeros((3, 2)), np.zeros((24, 32)), 4
        )
        for d in da.correction(patch, views, (patch, patch), offsets[:2]):
            self.assertEqual(d.dtype, np.int8)
            np.testing.assert_array_equal(d, 0)
        np.testing.assert_array_equal(patch, 120)

    def test_neighbour_audit(self):
        shape = (370, 880)
        data = {
            "neighbour_sources": [34, 35, 1, 2],
            "confidence_trust": 0.2,
            "neighbour_offset_mm": np.full((2, *shape), -10, np.int16),
            "neighbour_shift": np.zeros((2, 2)),
            "neighbour_trust": 1.0,
            "neighbour_delta": np.zeros((*shape, 3), np.int8),
            "neighbour_detail": np.zeros(shape, np.int8),
        }
        check_neighbours(data, 36, TRAIN)
        data["neighbour_contrast"] = np.zeros(shape, np.int8)
        check_neighbours(data, 36, TRAIN)
        for change in [
            {"neighbour_sources": [35, 34, 1, 2]},
            {"neighbour_sources": [34, 36, 1, 2]},
            {"neighbour_offset_mm": np.zeros((2, *shape), np.int16)},
            {"neighbour_shift": np.full((2, 2), np.nan)},
            {"neighbour_trust": 0.0},
            {"neighbour_delta": np.full((*shape, 3), -128, np.int8)},
            {"neighbour_detail": np.full(shape, 11, np.int8)},
            {"neighbour_contrast": np.full(shape, 14, np.int8)},
            {"neighbour_contrast": np.full(shape, -14, np.int8)},
            {"neighbour_contrast": np.zeros(shape, np.float32)},
            {"neighbour_contrast": np.zeros(shape[::-1], np.int8)},
        ]:
            with self.assertRaises(ValueError):
                check_neighbours(data | change, 36, TRAIN)

        data.update(
            pair_sources=[35, 1, 28],
            neighbour_proposal=np.full(shape, 15, np.int8),
            neighbour_agreement=np.full(shape, 12, np.int8),
        )
        check_neighbours(data, 36, TRAIN)
        for key in [
            "neighbour_proposal",
            "neighbour_agreement",
            "neighbour_contrast",
            "pair_sources",
        ]:
            with self.assertRaises(ValueError):
                check_neighbours({k: v for k, v in data.items() if k != key}, 36, TRAIN)
        for change in [
            {"neighbour_proposal": np.full(shape, 16, np.int8)},
            {"neighbour_proposal": np.full(shape, 11, np.int8)},
            {"neighbour_agreement": np.full(shape, -12, np.int8)},
            {"neighbour_agreement": np.full(shape, 3, np.float32)},
        ]:
            with self.assertRaises(ValueError):
                check_neighbours(data | change, 36, TRAIN)

        vote = np.full(shape, 8, np.int8)
        data.update(vote_proposal=vote, vote_delta=vote)
        check_neighbours(data, 36, TRAIN)
        for key in ("vote_delta", "vote_proposal", "neighbour_agreement"):
            with self.assertRaises(ValueError):
                check_neighbours({k: v for k, v in data.items() if k != key}, 36, TRAIN)
        for change in [
            {"vote_unknown": vote},
            {"vote_delta": vote - 1},
            {"vote_proposal": vote + 5},
            {"vote_delta": -vote},
            {"vote_delta": vote.astype(float)},
            {"vote_delta": vote.T},
        ]:
            with self.assertRaises(ValueError):
                check_neighbours(data | change, 36, TRAIN)

        data.update(posterior_delta=vote, posterior_offset_mm=vote * 10)
        check_neighbours(data, 36, TRAIN)
        for key in ("vote_delta", "posterior_delta", "posterior_offset_mm"):
            with self.assertRaises(ValueError):
                check_neighbours({k: v for k, v in data.items() if k != key}, 36, TRAIN)
        for change in [
            {"posterior_unknown": vote},
            {"posterior_delta": vote + 3},
            {"posterior_delta": vote.T},
            {"posterior_offset_mm": vote * -10 - 1},
            {"posterior_offset_mm": vote.astype("f")},
        ]:
            with self.assertRaises(ValueError):
                check_neighbours(data | change, 36, TRAIN)

        depth = np.zeros((2, 370, 880), "int8")
        weight = np.zeros((4, 370, 880), "uint8")
        data.update(visible_delta=vote, visible_offset_mm=depth, visible_weight=weight)
        check_neighbours(data, 36, TRAIN)
        for key in (
            "posterior_delta",
            "visible_weight",
            "visible_delta",
            "visible_offset_mm",
        ):
            with self.assertRaises(ValueError):
                check_neighbours({k: v for k, v in data.items() if k != key}, 36, TRAIN)
        for change in [
            {"visible_other": vote},
            {"visible_delta": vote + 4},
            {"visible_weight": weight.astype("int8")},
            {"visible_weight": weight[:2]},
            {"visible_offset_mm": depth - 91},
            {"visible_offset_mm": depth[0]},
        ]:
            with self.assertRaises(ValueError):
                check_neighbours(data | change, 36, TRAIN)

        plane = np.full((124, 294), 9500, "int32")
        data.update(plane_delta=vote * 0, plane_depth_mm=plane)
        check_neighbours(data, 36, TRAIN)
        for key in ("visible_weight", "plane_delta", "plane_depth_mm"):
            with self.assertRaises(ValueError):
                check_neighbours({k: v for k, v in data.items() if k != key}, 36, TRAIN)
        for change in (
            {"plane_extra": vote},
            {"plane_delta": vote * 0 + 7},
            {"plane_depth_mm": plane.T},
            {"plane_depth_mm": plane * 0},
            {"plane_depth_mm": plane.astype("f")},
        ):
            with self.assertRaises(ValueError):
                check_neighbours(data | change, 36, TRAIN)

        reflected = data | {"symmetric_delta": vote * 0 + 7}
        check_neighbours(reflected, 36, TRAIN)
        for invalid in (vote * 0 + 8, vote * 0 - 8, vote.T, vote.astype("f")):
            with self.assertRaises(ValueError):
                check_neighbours(reflected | {"symmetric_delta": invalid}, 36, TRAIN)
        phase = {"phase_delta": vote * 0 - 6}
        check_neighbours(reflected | phase, 36, TRAIN)
        with self.assertRaises(ValueError):
            check_neighbours(data | phase, 36, TRAIN)
        for invalid in (vote * 0 - 7, vote * 0 + 7, vote.astype("f"), vote.T):
            with self.assertRaises(ValueError):
                check_neighbours(reflected | {"phase_delta": invalid}, 36, TRAIN)
        from adaptive_detail import CENTRES, FEATURES

        adaptive = {
            "adaptive_delta": vote * 0 + 7,
            "adaptive_centres": np.array(CENTRES, "int16"),
            "adaptive_weights": np.zeros(FEATURES, "f"),
        }
        full = reflected | phase | adaptive
        check_neighbours(full, 36, TRAIN)
        from sided_detail import FEATURES as side_size

        side = {"sided_weights": np.zeros(side_size, "f"), "sided_delta": vote * 0 + 7}
        check_neighbours(full | side, 36, TRAIN)
        from ray_refinement import FEATURES as ray_size

        step = {
            "depthstep_mode": np.array("blend"),
            "depthstep_mm": np.ones(vote.shape, "int16"),
            "depthstep_weights": np.zeros(ray_size, "f"),
            "depthstep_delta": vote * 0 + 9,
        }
        check_neighbours(full | side | step, 36, TRAIN)
        from texture_motion import FEATURES as motion_size

        velocity = {
            "velocity_mode": np.array("layers"),
            "velocity_sources": np.array([34, 35, 1, 2], "int16"),
            "velocity_weights": np.zeros(motion_size, "f"),
            "velocity_delta": vote * 0 + 12,
        }
        check_neighbours(full | side | velocity, 36, TRAIN)
        import surface_registration as reg

        warp = {
            "registration_mode": np.array(reg.WARP),
            "registration_sources": velocity["velocity_sources"],
            "registration_weights": np.empty(0, "f"),
            "registration_shift": np.zeros((370, 880, 2), "f"),
        }
        aligned = {
            "registration_mode": np.array("align-3d"),
            "registration_sources": velocity["velocity_sources"],
            "registration_weights": np.zeros(reg.FEATURES, "f"),
            "registration_delta": vote * 0 + 12,
        }
        check_neighbours(full | side | warp, 36, TRAIN)
        check_neighbours(full | side | aligned, 36, TRAIN)
        cross = aligned | {
            "registration_mode": np.array("points-cross"),
            "registration_sources": np.array([35, 1], "int16"),
        }
        triple = aligned | {
            "registration_mode": np.array("points-three"),
            "registration_delta": vote * 0 + 24,
        }
        check_neighbours(full | side | cross, 36, TRAIN)
        check_neighbours(full | side | triple, 36, TRAIN)
        for invalid in (
            cross | {"registration_sources": aligned["registration_sources"]},
            triple | {"registration_mode": np.array("points-twice")},
            triple | {"registration_delta": vote * 0 + 25},
            warp | step,
            aligned | velocity,
            aligned | warp,
            warp | {"registration_weights": np.ones(1, "f")},
            warp | {"registration_shift": np.ones((370, 880, 2), "f")},
            aligned | {"registration_sources": np.array([34, 35, 36, 1], "int16")},
            aligned | {"registration_delta": vote * 0 + 13},
            aligned | {"registration_mode": np.array("unknown")},
        ):
            with self.assertRaises(ValueError):
                check_neighbours(full | side | invalid, 36, TRAIN)
        for invalid in (
            full | velocity,
            full | side | velocity | step,
            full | side | velocity | {"velocity_mode": np.array("unknown")},
            full
            | side
            | velocity
            | {"velocity_sources": np.array([34, 35, 36, 1], "int16")},
            full | side | velocity | {"velocity_delta": vote * 0 + 13},
            full
            | side
            | velocity
            | {"velocity_weights": np.full(motion_size, np.nan, "f")},
        ):
            with self.assertRaises(ValueError):
                check_neighbours(invalid, 36, TRAIN)
        for invalid in (
            full | step,
            full | side | {"depthstep_mode": np.array("depth")},
            full | side | step | {"depthstep_mode": np.array("fixed")},
            full | side | step | {"depthstep_mm": np.full(vote.shape, -32768, "int16")},
            full | side | step | {"depthstep_delta": vote * 0 + 10},
            full | side | step | {"depthstep_weights": np.zeros(ray_size - 1, "f")},
        ):
            with self.assertRaises(ValueError):
                check_neighbours(invalid, 36, TRAIN)
        for invalid in (
            reflected | phase | side,
            full | {"sided_weights": side["sided_weights"]},
            full | side | {"sided_delta": vote * 0 + 8},
            full | side | {"sided_weights": np.zeros(side_size - 1, "f")},
            full | side | {"sided_weights": np.full(side_size, np.nan, "f")},
        ):
            with self.assertRaises(ValueError):
                check_neighbours(invalid, 36, TRAIN)
        for key in (*adaptive, "phase_delta"):
            with self.assertRaises(ValueError):
                check_neighbours({k: v for k, v in full.items() if k != key}, 36, TRAIN)
        for bad in (
            {"adaptive_delta": vote * 0 + 8},
            {"adaptive_centres": np.array([3, *CENTRES[1:]], "int16")},
            {"adaptive_weights": np.full(FEATURES, np.nan, "f")},
            {"adaptive_weights": np.zeros(FEATURES + 1, "f")},
            {"adaptive_extra": vote},
        ):
            with self.assertRaises(ValueError):
                check_neighbours(full | bad, 36, TRAIN)
        for key in ("plane_delta", "plane_depth_mm"):
            reflected.pop(key)
        with self.assertRaises(ValueError):
            check_neighbours(reflected, 36, TRAIN)

    def test_z_buffer_and_outside(self):
        z = np.full((16, 32), 10, "f")
        z[:, 16:] += 0.20
        # Project both halves to the same sensor pixels.
        uv = grid(10, 10, 32, 16)
        uv[:, 16:, 0] -= 16
        ray = np.dstack((uv, np.ones_like(z)))
        mask = np.ones_like(z)
        shift = np.zeros(2, "f")

        def field():
            return sv.visible((ray, np.zeros(3, "f")), z, mask, shift)

        view = field()
        self.assertTrue((view[:, :9] > 0.999).all())
        self.assertTrue((view[:, 23:] < 0.001).all())
        mask[:, :16] = 0
        self.assertTrue((field()[:, 23:] > 0.999).all())
        ray[:, :, 0] = -10
        np.testing.assert_array_equal(field(), 0)
        ray[:, :, 2] = 0
        with self.assertRaises(ValueError):
            field()

    def test_uniform_side_visibility(self):
        z = np.full((16, 32), 10, "f")
        ray = (np.dstack((grid(1, 1, 32, 16), np.ones_like(z))), np.zeros(3, "f"))
        patch = np.full((16, 32, 3), 128, "f")
        offsets = np.zeros((3, *z.shape), "int16")
        shifts = np.zeros((3, 2), "f")
        views = da.BracketingViews(
            [(patch, patch)] * 3, offsets, shifts, np.ones_like(z), 0
        )

        def compute(n):
            return sv.estimate(
                patch,
                views,
                [patch.astype("uint8")] * n,
                [ray] * 4,
                z,
                np.ones_like(z),
                offsets[:2],
                shifts[:2],
            )

        delta, dz, fields = compute(4)
        np.testing.assert_array_equal(delta, 0)
        np.testing.assert_allclose(dz, 0, atol=1e-6)
        np.testing.assert_allclose(fields, 1, atol=1e-6)
        with self.assertRaises(ValueError):
            compute(3)

    def test_posterior_symmetric_and_stable(self):
        offsets = np.linspace(-0.08, 0.08, 17, dtype="f")
        losses = np.full((17, 3, 5), 1000, "f")
        np.testing.assert_allclose(dp.expected_offset(losses, offsets), 0, atol=1e-7)
        losses[4] = 0
        np.testing.assert_allclose(dp.expected_offset(losses, offsets), -0.04)
        np.testing.assert_allclose(dp.expected_offset(losses[::-1], offsets), 0.04)
        losses[5] = 0
        dz = dp.expected_offset(losses, offsets)
        self.assertTrue(((dz > -0.035) & (dz < -0.03)).all())

    def test_posterior_uniform_and_invalid_depth(self):
        z = np.full((24, 32), 10, "f")
        p = np.full((*z.shape, 3), 128, "f")
        offsets = np.zeros((3, *z.shape), np.int16)
        views = da.BracketingViews(
            [(p, p)] * 3, offsets, np.zeros((3, 2), "f"), np.zeros_like(z), 0.0
        )
        rgb = [np.full((60, 84, 3), 128, "uint8")] * 2
        unit = np.dstack((grid(1, 1, 32, 24), np.ones_like(z)))
        maps = [(unit, np.zeros(3, "f"))] * 2
        args = (p, views, (p, p), offsets[:2], rgb, maps)
        delta, dz = dp.estimate(*args, z)
        np.testing.assert_allclose(dz, 0, atol=1e-7)
        np.testing.assert_array_equal(delta, 0)
        for invalid in (z * 0, z.T, z * np.nan):
            with self.assertRaises(ValueError):
                dp.estimate(*args, invalid)
        with self.assertRaises(ValueError):
            dp.estimate(*args[:4], rgb[:1], maps, z)

    def test_floor_guard_coordinates(self):
        shape = (652, 1160, 3)
        gap = np.zeros((148, 896), "f")
        gap[60:85, 240:280] = 1
        result = av.floor_guard(shape, gap)
        self.assertEqual(result.shape, (370, 880))
        self.assertAlmostEqual(result[282 + 71 - 70, 128 + 260 - 140], 1, places=5)
        self.assertEqual(result[0].max(), 0)
        np.testing.assert_array_equal(av.floor_guard(shape, None), 0)
        for invalid in (gap.T, gap * np.nan, gap * 2, -gap):
            with self.assertRaises(ValueError):
                av.floor_guard(shape, invalid)

    def test_vote_requires_consistent_projections(self):
        patch = np.full((24, 32, 3), 128, "f")
        patch[:, ::2] += 6
        stronger = 2 * patch - 128
        weaker = 0.5 * patch + 64
        with self.assertRaises(ValueError):
            av.agreement(patch, [stronger] * 7, 0)
        support = av.agreement(patch, [stronger] * 8, 0)
        split = av.agreement(patch, [stronger, weaker] * 4, 0)
        self.assertTrue((support > 0.9).all())
        self.assertTrue((split < support).all())
        offsets = np.zeros((3, 24, 32), np.int16)
        views = da.BracketingViews(
            [(stronger, stronger)] * 3, offsets, np.zeros((3, 2)), np.zeros((24, 32)), 4
        )
        delta = av.proposal(patch, views, (stronger, stronger), offsets[:2])
        self.assertGreater(delta[:, ::2].min(), 0)
        self.assertLess(delta[:, 1::2].max(), 0)
        self.assertLessEqual(abs(delta).max(), 12)
