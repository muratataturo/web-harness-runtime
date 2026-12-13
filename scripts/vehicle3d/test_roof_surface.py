"""Validate roof calibration, direction gating and published evidence."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class RoofTests(unittest.TestCase):
    def test_subpixel_edge_and_absent_columns(self):
        from roof_surface import upper_edge

        p = np.full((8, 3, 3), 255, "f")
        p[4:, 0] = 205
        p[2:, 1, 2] = 155
        np.testing.assert_allclose(upper_edge(p), [3.5, 1.25, 8])

    def test_surface_downweights_one_bad_camera(self):
        from roof_surface import surface

        pts = np.zeros((3, 5, 3), "f")
        bounds = {k: np.full((3, 5), z, "f") for k, z in enumerate([1.1, 1.2, 1.3])}
        self.assertTrue(np.allclose(surface(pts, bounds, [2, 0, 1])[:, 2], 1.165))
        self.assertTrue(np.allclose(surface(pts, bounds, [1, 2])[:, 2], 1.265))

    def test_bounded_shifts(self):
        from roof_surface import displacement

        edge = np.full(1160, 120, "f")
        for delta in (0, 0.05, 10, 380):
            flow, _ = displacement(edge, edge + delta, 0)
            np.testing.assert_array_equal(flow, 0)
        flow, width = displacement(edge, edge + 4, 0)
        np.testing.assert_allclose(flow, 2.46)
        self.assertTrue((width >= 2.7).all())

    def test_training_split_and_gating(self):
        from roof_surface import TRAIN, apply, calibrate

        with self.assertRaises(ValueError):
            calibrate(dict.fromkeys([*TRAIN, 3]), None, None)
        with self.assertRaises(ValueError):
            apply(None, 1, None, np.ones(2), None)
        self.assertEqual(apply(None, 3, None, np.array([1, 0.5]), None), {})

    def test_receipt(self):
        from publish_refinement import check_details
        from refine_photometric import TRAIN

        data = {
            "shift": np.array([0, -0.87]),
            "roof_residuals_px": np.zeros(24),
            "roof_profile_px": np.full(1160, 125),
            "roof_displacement_px": np.zeros(1160),
        }
        check_details(data, 15, TRAIN)
        for field, val in [
            ("shift", np.zeros(2)),
            ("roof_profile_px", np.full(1160, np.nan)),
            ("roof_residuals_px", np.zeros(23)),
            ("roof_displacement_px", np.full(1160, 2.5)),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, field: val}, 15, TRAIN)
        del data["roof_profile_px"]
        with self.assertRaises(ValueError):
            check_details(data, 15, TRAIN)
