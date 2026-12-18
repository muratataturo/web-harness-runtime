import unittest
from unittest.mock import patch

import numpy as np
import surface_registration as reg


class RegistrationTests(unittest.TestCase):
    def test_solution_with_cross_terms(self):
        design = np.array([[2.0, -1, 2], [3, 2, 1], [0, 1, 3], [4, 2, 5]])
        matrix = design.T @ design
        rhs = design.T @ [1.0, 2.0, -3.0, 4.0]
        result = reg.solve([*matrix[np.triu_indices(3)], *rhs], 7.0)
        expected = np.linalg.solve(matrix + np.diag([7.0, 7.0, 10.5]), rhs)
        np.testing.assert_allclose(result[:3], expected)
        self.assertTrue(0 < result[3] < 1)

    def test_nearest_surface_is_independent_of_face_order(self):
        triangle = np.array([[1.0, 1, 1], [10, 1, 1], [1, 10, 1]])
        verts = np.vstack((triangle * 3, triangle * 2))
        faces = np.arange(6).reshape(2, 3)
        for order in (faces, faces[::-1]):
            depth = reg.buffer(np.eye(3, 4), (verts, order))
            self.assertAlmostEqual(float(depth[2, 2]), 2.0)
            self.assertEqual(depth[10, 10], 0)

    def test_hidden_surface_is_downweighted(self):
        depth = np.full((16, 16), 3, "f")
        coords = np.full((8, 8, 2), 4, "f")
        for offset, expected in [(0.0, 1.0), (0.095, 0.5), (0.16, 0.2)]:
            np.testing.assert_allclose(
                reg.occlusion(depth, coords, 3 + offset), expected, atol=1e-5
            )
        np.testing.assert_allclose(reg.occlusion(depth * 0, coords, 3), 0)

    def test_reject_held_out_inputs_before_projection(self):
        photos = dict.fromkeys(reg.TRAIN)
        mixed = photos | {3: None}
        for images, depths in [(photos, mixed), (mixed, photos)]:
            with self.assertRaisesRegex(ValueError, "training sources"):
                next(reg.project(3, None, depths, images, np.ones((4, 4)), np.zeros(2)))

    def test_flat_patch_cannot_invent_texture(self):
        p = np.full((20, 16, 3), 128, "f")
        data = np.zeros((4, 5, 20, 16), "f")
        data[:, 1] = 1.0
        mask = np.ones(p.shape[:2], "f")
        args = (data, mask, mask, np.zeros(2))
        for mode in reg.MODES:
            with self.subTest(mode=mode):
                weights = np.ones(0 if mode == reg.WARP else reg.FEATURES, "f")
                case = args
                if mode.startswith("points-"):
                    case = (
                        data[: 2 if mode in ("points-cross", "points-side") else 4, :3],
                        *args[1:],
                    )
                if mode in reg.point_transport.GATED:
                    case = ((case[0], mask), *args[1:])
                delta, evidence = reg.correction(3, p, case, mode, weights)
                np.testing.assert_array_equal(delta, 0)
                np.testing.assert_array_equal(
                    evidence["registration_sources"],
                    [2, 4] if mode == "points-cross" else [1, 2, 4, 5],
                )
                if mode == reg.WARP:
                    np.testing.assert_array_equal(evidence["registration_shift"], 0)

    def test_only_second_step_is_weighted_and_total_stays_bounded(self):
        p = np.full((3, 4, 3), 252, "f")
        mask = np.ones(p.shape[:2], "f")
        gate = np.array([[0, 0.25, 0.5, 1]] * 3, "f")
        points = np.zeros((4, 3, *gate.shape), "f")
        args = ((points, gate), mask, mask, np.zeros(2))
        features = np.zeros((*gate.shape, reg.FEATURES), "f")
        features[:, :, 0] = 8
        for mode in reg.point_transport.GATED:
            with (
                self.subTest(mode=mode),
                patch.object(reg, "signals", return_value=features) as model,
            ):
                delta, evidence = reg.correction(
                    3, p, args, mode, np.ones(reg.FEATURES, "f")
                )
                self.assertEqual(model.call_count, 2)
                np.testing.assert_array_equal(model.call_args.args[0], 255)
                self.assertIs(model.call_args.args[1], points)
                np.testing.assert_array_equal(delta[..., 0], [[8, 10, 12, 12]] * 3)
                np.testing.assert_array_equal(
                    evidence["registration_delta"], delta[..., 0]
                )

    def test_visibility_bins_at_window_centres(self):
        from audit_rays import visibility_groups

        mask = np.ones((370, 880), "f")
        mask[0, 0] = 0
        vis = np.zeros((2, *mask.shape), "f")
        vis[0, 0, 2:] = 0.5
        vis[1, 0, 3:] = 1
        groups = visibility_groups(vis, mask, (135, 65, 149, 76))
        np.testing.assert_array_equal(groups, [[0, 1, 2, 3]])

    def test_visibility_guards_act_on_opposite_regions(self):
        data = np.zeros((4, 5, 20, 16), "f")
        for before, after, union, hidden in [
            (0, 0, 0, 1),
            (1, 0, 1, 1),
            (1, 1, 1, 0),
            (0.4, 0.5, 0.7, 0.8),
        ]:
            data[1, 1] = before
            data[2, 1] = after
            np.testing.assert_allclose(
                reg.attenuation(data, "align-union"), union, atol=1e-6
            )
            np.testing.assert_allclose(
                reg.attenuation(data, "align-hidden"), hidden, atol=1e-6
            )
