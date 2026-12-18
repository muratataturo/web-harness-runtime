"""Training split, angular coverage and conservative projection corrections."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_curve
from refine_photometric import TRAIN


class EvidenceTests(unittest.TestCase):
    def test_split_end_and_bounds(self):
        data = {
            "curve_sources": [35, 1],
            "curve_radius_m": np.ones((193, 320)),
            "curve_end": 1,
            "curve_shift_px": np.zeros(262),
            "curve_bias_px": np.zeros(262),
        }
        check_curve(data, 36, TRAIN)
        check_curve({**data, "curve_sources": [11, 13], "curve_end": -1}, 12, TRAIN)
        for change in [
            {"curve_sources": [35, 36]},
            {"curve_end": -1},
            {"curve_shift_px": np.ones(262)},
            {"curve_bias_px": np.full(262, np.nan)},
            {"curve_radius_m": np.ones((320, 193))},
            {"curve_radius_m": np.zeros((193, 320))},
            {"curve_extra": True},
        ]:
            with self.subTest(change=next(iter(change))), self.assertRaises(ValueError):
                check_curve({**data, **change}, 36, TRAIN)
        with self.assertRaises(ValueError):
            check_curve(data, 36, set(TRAIN) - {1})


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class BumperTests(unittest.TestCase):
    def test_no_heldout_sources_or_training_targets(self):
        from bumper_curve import apply, calibrate

        with self.assertRaises(ValueError):
            calibrate(None, dict.fromkeys([*TRAIN, 12]))
        with self.assertRaises(ValueError):
            apply(None, 35, None, {-1: None, 1: None}, None)

    def test_mirrored_crossing_and_subpixel_edge(self):
        from bumper_curve import crossing

        a = np.full((652, 1160, 3), 255, np.uint8)
        a[:, 310:851] = 181
        np.testing.assert_allclose(crossing(a, 1), 850.5)
        np.testing.assert_allclose(crossing(a, -1), -309.5)

    def test_radial_intersection(self):
        from bumper_curve import cylinder, limit, profile

        # Pinhole at X=12 m facing the nose, with depth in metres.
        m = np.array(
            [[-580, 2100, 0, 580 * 12], [-320, 0, -2100, 320 * 12], [-1, 0, 0, 12]], "f"
        )
        origin, ray = cylinder(1)
        edges = {s: np.full(1114, 580 + s * 172, "f") for s in (-1, 1)}
        radius = limit(m, origin, ray, edges)
        self.assertAlmostEqual(float(radius[100, 0]), 1.2, places=5)
        # At angle 314 * 0.005 the projected half-width is 172 pixels.
        expected = 172 * (12 - 1.35) / (2100 * np.sin(1.57) + 172 * np.cos(1.57))
        np.testing.assert_allclose(radius[:, 314], expected, atol=1e-5)
        for s in (-1, 1):
            edge = profile(m, 1, radius, s)
            np.testing.assert_allclose(edge[70:180], 580 * s + 172, atol=1e-3)

    def test_study_joins_centreline_and_orients_both_ends(self):
        from surface_study import curve_mesh

        radius = np.full((193, 320), 0.9, "f")
        for end in [-1, 1]:
            points, faces = curve_mesh(radius, end)
            center = points[points[:, 1] == 0]
            self.assertGreater(len(center), 30)
            self.assertEqual(len(center), len(np.unique(center, axis=0)))
            a, b, c = points[faces[:, :3]].transpose(1, 0, 2)
            self.assertTrue((np.cross(b - a, c - a)[:, 0] * end > 0).all())
        with self.assertRaises(ValueError):
            curve_mesh(radius * np.nan, 1)

    def test_never_extend_body_and_ignore_outliers(self):
        from bumper_curve import ROWS, displacement

        a = np.ones(len(ROWS))
        for error in (0, 1, 8, -0.25):
            np.testing.assert_array_equal(displacement(a * error, a * 0.3), 0)
        shift = displacement(-2 * a, a * 0.3)
        self.assertLess(shift[120], -0.9)
        self.assertTrue((shift <= 0).all())
        self.assertLess(abs(shift[0]), 0.001)
        self.assertLess(abs(displacement(-100 * a, a)[120]), 0.001)
