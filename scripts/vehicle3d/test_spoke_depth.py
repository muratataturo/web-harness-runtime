"""Geometry, leakage and evidence tests for oblique wheels and front bounds."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class SpokeTests(unittest.TestCase):
    def test_split_and_wrap(self):
        from spoke_depth import TRAIN, apply, sources, training_arc

        self.assertEqual(training_arc(1), [35, 1, 2, 4, 5, 7, 8, 10, 11])
        self.assertEqual(training_arc(-1), [17, 19, 20, 22, 23, 25, 26, 28, 29])
        self.assertEqual(sources(30), [29, 31])
        self.assertEqual(sources(12), [11, 13])
        photos = dict.fromkeys(TRAIN)
        self.assertEqual(apply(None, 6, None, None, photos), {})
        with self.assertRaises(ValueError):
            apply(None, 30, None, None, {**photos, 30: None})
        with self.assertRaises(ValueError):
            apply(None, 31, None, None, photos)

    def test_weighted_raster(self):
        from oblique import rim_patch
        from part_geometry import camera

        x = [1800, 10, 0, 0.2, 1.32, 0.82, 0, 580, 326]
        m = camera(30, x, 4)
        photos = [(m, np.full((1114, 1980, 3), v, "uint8")) for v in (8, 88)]
        _, rgba = rim_patch(
            m,
            x,
            -1,
            1,
            np.zeros(26),
            photos,
            relief=np.zeros((241, 241)),
            blend=[0.8, 0.2],
        )
        np.testing.assert_allclose(
            rgba[:, :, :3], np.repeat(rgba[:, :, 3:], 3, 2) * 24, atol=1e-5
        )

    def test_record(self):
        from publish_refinement import check_details
        from spoke_depth import TRAIN, training_arc

        data = {
            "spoke_sources": [29, 31],
            "spoke_fit": training_arc(-1),
            "spoke_relief_m": np.zeros((2, 241, 241)),
            "spoke_weights": np.full((2, 129, 129), 0.7),
            "spoke_origins": np.array([[310, 250], [390, 280]]),
            "nose_shift_px": np.zeros((208, 1160)),
        }
        check_details(data, 30, TRAIN)
        for key, val in [
            ("spoke_relief_m", np.full((2, 241, 241), 0.015)),
            ("spoke_sources", [29, 30]),
            ("spoke_fit", training_arc(1)),
            ("spoke_weights", np.ones((2, 129, 129))),
            ("nose_shift_px", np.ones((208, 1160))),
            ("cap_shift_px", np.zeros((208, 1160))),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: val}, 30, TRAIN)
        del data["spoke_fit"]
        with self.assertRaises(ValueError):
            check_details(data, 30, TRAIN)
