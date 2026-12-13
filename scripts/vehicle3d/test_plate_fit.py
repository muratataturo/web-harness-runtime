"""Geometry, visibility and photo isolation for the display plate retry."""

import unittest
from importlib.util import find_spec
from unittest.mock import patch

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class PlateTests(unittest.TestCase):
    def test_training_only(self):
        from cpu_bundle import TRAIN
        from plate_fit import estimate, refine

        photos = dict.fromkeys(TRAIN)
        leak = {**photos, 3: None}
        for left, right in [(photos, leak), (leak, photos)]:
            with self.assertRaises(ValueError):
                refine(None, None, None, None, left, right)
        with self.assertRaises(ValueError):
            estimate(1, leak)

    def test_consistency(self):
        from part_geometry import camera, project
        from plate_fit import corners, estimate

        params = [2.22, 0.26, 0.315, 0.156, 0.05]
        xyz = corners(1, params)
        views = {}
        for f in [28, 29, 31, 32, 34, 35]:
            m = camera(f, [2100, 12, 0, 0.4, 1.32, 0.88, 0, 580, 260], 3)
            views[f] = (m, project(m, xyz))
        result = estimate(1, views)
        self.assertTrue(result["accepted"])
        np.testing.assert_allclose(result["parameters"], params, atol=1e-6)
        views[28][1][0, 0] += 15
        self.assertFalse(estimate(1, views)["accepted"])
        self.assertFalse(estimate(1, {})["accepted"])

    def test_front_lip_and_rollback(self):
        from plate_fit import displacement, safe_move

        v = np.array([[2.25, 0, 0.26], [2.25, 0.2, 0.26], [-2.15, 0, 0.26]])
        np.testing.assert_allclose(
            displacement(v, 1, [2.21, 0.26, 0.32, 0.16, 0.05]), [-0.012, 0, 0]
        )
        triangle = np.array([[0.0, 0, 0], [1.0, 0, 0], [0.0, 1, 0]])
        unchanged, scale = safe_move(
            triangle, np.array([[0, 1, 2]]), np.array([0, -5, 0])
        )
        self.assertEqual(scale, 0)
        np.testing.assert_array_equal(unchanged, triangle)

    def test_occluded_patch_is_never_painted(self):
        from cpu_bake import fit
        from cpu_bundle import TRAIN

        near = np.array([[1, 1, 1], [5, 1, 1], [1, 5, 1]], "f")
        v = np.vstack([near, near * 2])
        t = np.arange(6).reshape(2, 3)
        prior = np.full_like(v, 48)
        photos = dict.fromkeys(TRAIN, np.full((652, 1160, 3), 61, "uint8"))
        with patch("cpu_bake.projection", return_value=np.eye(3, 4)):
            for idx in [0, 3]:
                mask = np.arange(6) == idx
                paint, steps = fit(v, t, prior, np.zeros(9), photos, active=mask)
                np.testing.assert_array_equal(paint[~mask], prior[~mask])
                if idx == 0:
                    self.assertGreater(paint[0, 0], 48)
                    self.assertGreater(steps[-1], steps[0])
                else:
                    self.assertEqual(steps, [])
                    np.testing.assert_array_equal(paint, prior)

    def test_detail_requires_missing_contrast(self):
        from oblique import detail_gain

        a = np.full((25, 25, 3), 100, "f")
        b = a.copy()
        b[::2] = 160
        self.assertFalse(detail_gain(b, a).any())
        self.assertTrue(detail_gain(a, b).max() > 0)

    def test_screen_evidence(self):
        from cpu_bundle import TRAIN
        from publish_refinement import check_details

        data = {
            "mixture_sources": [35, 1],
            "screen_origin": [110, 100],
            "screen_weight": np.ones((5, 8)),
            "screen_longitudinal_m": np.zeros((5, 8)),
        }
        check_details(data, 36, TRAIN)
        for key, bad in [
            ("screen_longitudinal_m", np.full((5, 8), -2)),
            ("screen_weight", np.full((5, 8), np.nan)),
            ("mixture_sources", [35, 36]),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: bad}, 36, TRAIN)
