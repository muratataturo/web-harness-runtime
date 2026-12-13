"""Checks for the CPU training split and visibility model."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class StudioTests(unittest.TestCase):
    def test_reject_replacement_view(self):
        import cabin_rays
        import mirror_hull
        import studio_floor
        from cpu_bundle import TRAIN

        photos = dict.fromkeys(TRAIN)
        photos[30] = photos.pop(next(iter(photos)))
        for func, args in [
            (cabin_rays.calibrate, (photos, None)),
            (studio_floor.calibrate, (photos, None, {})),
            (mirror_hull.carve, (photos, None)),
            (mirror_hull.composite, (None, 30, None, None, None, photos)),
        ]:
            with self.subTest(func=func), self.assertRaises(ValueError):
                func(*args)

    def test_finite_tire_and_reverse_rays(self):
        from studio_floor import tire

        x = [0] * 4 + [1.3, 0.9, 0]
        directions = np.array([[[-1, 0, 0], [1, 0, 0], [-1, 0, 1], [-1, 1, 0]]])
        eye = np.array([3, 0.79, 0])
        np.testing.assert_array_equal(
            tire(eye, directions, x, 1, 1), [[True, False, False, False]]
        )
        self.assertFalse(tire(eye, directions, x, -1, 1).any())

    def test_window_intersections(self):
        from cabin_rays import chord

        eye = np.array([0.15, 3, 0.91])
        rays = np.array([[0, -1, 0], [0, 1, 0], [0, -1, -0.07], [0, -1, 0.09]])
        good, enter, leave, near, far = chord(eye, rays)
        np.testing.assert_array_equal(good, [True, False, False, False])
        self.assertEqual((enter[0], leave[0]), (1, 0))
        self.assertAlmostEqual(far[0] - near[0], 2 * (1.014 - 0.32 * 0.91))
        self.assertFalse(chord(eye + [0, 0, 1], rays[:1])[0].any())

    def test_window_features_and_brightness(self):
        from cabin_rays import features, predict, solve

        obs = np.array(
            [[x, 0.72, 0.91, x, -0.72, 0.91, 0, 0] for x in (0.1, 0.55)], "f"
        )
        matrix = features(obs, 16, 45)
        np.testing.assert_allclose(matrix.sum(1).A1, 2 + 3 * 1.44, rtol=1e-5)
        mirror = obs.copy()
        mirror[:, [1, 4]] *= -1
        self.assertEqual((matrix - features(mirror, 16, 45)).nnz, 0)
        w = solve(obs, np.array([90, 190], "f"), 16, 45)
        dark, bright = predict(mirror, (16, 45, w))
        self.assertLess(dark, bright)
