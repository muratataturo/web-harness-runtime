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
