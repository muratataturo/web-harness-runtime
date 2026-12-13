"""Regression checks for training-only edge and reflected surface transfer."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class PerimeterTests(unittest.TestCase):
    def test_opposite_sources(self):
        from perimeter import opposite_view
        from refine_photometric import TEST, TRAIN

        for f in TEST:
            self.assertIn(opposite_view(f), TRAIN)
        self.assertEqual([opposite_view(f) for f in (12, 15, 30, 33)], [16, 13, 34, 31])
        for i in TRAIN:
            with self.assertRaises(ValueError):
                opposite_view(i)

    def test_reject_mixed_sources(self):
        from cpu_bundle import TRAIN
        from perimeter import channels, opposite, recover

        photos = dict.fromkeys(TRAIN)
        photos[6] = photos.pop(1)
        with self.assertRaises(ValueError):
            channels(photos)
        with self.assertRaises(ValueError):
            recover(None, 3, None, photos, dict.fromkeys(TRAIN))
        with self.assertRaises(ValueError):
            opposite(None, 30, None, None, None, photos)

    def test_open_background_and_body_interior(self):
        from perimeter import boundary

        white = np.full((652, 1160, 3), 255, "f")
        self.assertEqual(boundary(white).shape, (0, 2))
        white[125:300, 400:735] = 10
        u, v = boundary(white).T
        self.assertTrue(((u == 540) & (v == 124)).any())
        self.assertTrue((white[v, u, 0] > 220).all())
        self.assertFalse((v < 120).any())

    def test_keep_near_corner_only(self):
        from part_geometry import side
        from perimeter import visibility

        sign = side(6)
        points = np.array(
            [
                [1.80, sign * 0.7, -0.1],
                [1.80, -sign * 0.7, -0.1],
                [1.80, sign * 0.7, -0.3],
                [1.80, sign * 0.7, -0.1],
                [1.64, 0, 0.7],
            ]
        )
        w = visibility(points, 6, np.array([1, 1, 1, 6, 1]))
        np.testing.assert_allclose(w, [0.24, 0, 0, 0, 0.28])

    def test_any_white_view_excludes_a_point(self):
        from cpu_bundle import TRAIN, projection
        from perimeter import trace

        x = np.r_[
            [2090, 12.1, 0.043, 0.45, 1.3275, 0.887, 0.003, 578, 245],
            np.full(24, 5.0),
            np.zeros(72),
        ]
        gray = dict.fromkeys(TRAIN, np.zeros((1114, 1980), "uint8"))
        m = projection(30, x)
        uv = np.array([[580, 250], [581, 251]])
        _, dark = trace(m, uv, x, gray)
        gray[TRAIN[-1]] = np.full((1114, 1980), 255, "uint8")
        pts, white = trace(m, uv, x, gray)
        np.testing.assert_array_equal(dark, [0, 0])
        np.testing.assert_array_equal(white, [255, 255])
        self.assertTrue(np.isfinite(pts).all())

    def test_exterior_relief_and_roof_visibility(self):
        from perimeter import grazing_regions

        points = np.array(
            [
                [
                    [2.1, 0, 0.24],
                    [1.32, 0.87, 0.10],
                    [0.42, -0.76, 0.76],
                    [0.38, 0.77, 0.56],
                    [0.64, -0.8, 0],
                    [0, 0, 1.16],
                    [0, 0, -0.33],
                ]
            ]
        )
        for heights in [[0.7, 0.8], [0.7, 1.2], [1.2, 0.7]]:
            trim, roof = grazing_regions(points, heights)
            np.testing.assert_array_equal(
                trim, [[False, False, True, True, True, False, False]]
            )
            self.assertEqual(roof.sum(), int(max(heights) < 1.1))
            self.assertEqual(roof[0, 5], max(heights) < 1.1)

    def test_grazing_training_split_and_audit(self):
        from cpu_bundle import TRAIN
        from perimeter import grazing_detail
        from publish_refinement import check_details

        photos = dict.fromkeys(TRAIN)
        with self.assertRaises(ValueError):
            grazing_detail(None, 30, None, None, None, {**photos, 30: None})
        self.assertEqual(grazing_detail(None, 6, None, None, None, photos), {})
        data = {
            "grazing_source": 34,
            "grazing_heights": np.array([0.95, 1.2]),
            "opposite_source": 34,
            "grazing_weight": np.zeros((370, 880)),
        }
        check_details(data, 30, TRAIN)
        for key, bad in [
            ("grazing_source", 30),
            ("grazing_source", 31),
            ("grazing_heights", np.array([0.95, np.nan])),
            ("grazing_weight", np.full((370, 880), 1.35)),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: bad}, 30, TRAIN)
