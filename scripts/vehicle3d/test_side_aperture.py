"""Test the two side-window intersections and training-only acceptance."""

import unittest
from importlib.util import find_spec
from unittest.mock import patch

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class ApertureTests(unittest.TestCase):
    def test_through_both_windows(self):
        from side_aperture import INITIAL, opening

        eye = np.array([0.0, 2.0, 0.9])
        rays = np.array([[0, -1.0, 0], [0.25, -1.0, 0], [0, -1.0, -0.07]])
        d = opening(eye, rays, 1, INITIAL)
        np.testing.assert_array_equal(d > 0, [True, False, False])
        flip = [1, -1, 1]
        np.testing.assert_allclose(opening(eye * flip, rays * flip, -1, INITIAL), d)

    def test_forward_rays(self):
        from side_aperture import intersection

        eye = np.array([0.0, 2.0, 0.9])
        for ray in [np.array([0.0, 1.0, 0]), np.array([1.0, 0.0, 0])]:
            with np.errstate(divide="ignore"), self.assertRaises(ValueError):
                intersection(eye, ray, 1, 0.932)

    def test_exclude_test_frames(self):
        from side_aperture import TRAIN, calibrate, composite

        photos = dict.fromkeys(TRAIN)
        with self.assertRaises(ValueError):
            composite(None, 5, None, photos, None)
        photos[21] = photos.pop(22)
        with self.assertRaises(ValueError):
            calibrate(photos, None)
        with self.assertRaises(ValueError):
            composite(None, 21, None, photos, None)

    def test_keep_initial_shape_if_validation_worsens(self):
        from side_aperture import INITIAL, TRAIN, calibrate

        rows = (
            np.array([[0.0, 2.0, 0.9]]),
            np.array([[0, -1.0, 0]]),
            np.array([1]),
            np.array([1]),
        )
        invalid = INITIAL.copy()
        invalid[4] = 1.01
        with (
            patch("side_aperture.observations", return_value=rows),
            patch("side_aperture.solve", return_value=invalid) as fit,
        ):
            p, report = calibrate(dict.fromkeys(TRAIN), None)
        self.assertFalse(report["accepted"])
        self.assertEqual(fit.call_count, 2)
        np.testing.assert_array_equal(p, INITIAL)
