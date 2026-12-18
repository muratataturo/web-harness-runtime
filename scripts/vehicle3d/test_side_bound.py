"""CPU bumper coverage and replay checks."""

import unittest
from importlib.util import find_spec
from unittest.mock import patch

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class BoundTests(unittest.TestCase):
    def test_zero_crossing_and_empty_rays(self):
        from side_bound import envelope

        x = np.arange(-10, 11)
        np.testing.assert_allclose(envelope(np.tile(-x - 2.25, (10, 1))), -2.25)
        for val in (-1, 1):
            np.testing.assert_array_equal(envelope(np.full((10, 21), val)), 0)

    def test_training_only(self):
        from side_bound import TRAIN, apply, distances, hatch

        photos = dict.fromkeys(TRAIN)
        leaked = {**photos, 21: None}
        with self.assertRaises(ValueError):
            distances(leaked)
        for f, maps in [(21, leaked), (1, photos)]:
            with self.assertRaises(ValueError):
                apply(None, f, None, maps)
            with self.assertRaises(ValueError):
                hatch(None, f, None, None, None, maps)

    def test_inward_and_bounded(self):
        from side_bound import TRAIN, apply

        photos = dict.fromkeys(TRAIN)
        im = np.full((652, 1160, 3), 255, "f")
        im[:, 200:960] = 105
        before = im.copy()
        m = np.zeros((3, 4))
        with patch("side_bound.turning_pose", return_value=m):
            self.assertEqual(apply(im, 3, None, photos), {})
            m[2, 1] = 0.9
            for delta in (2, -7):
                with patch(
                    "side_bound.coverage",
                    return_value=np.tile(10 + delta - np.arange(21), 208),
                ):
                    flow = apply(im, 3, None, photos)["cap_shift_px"]
                    self.assertTrue(np.all(abs(flow) <= 4.34001))
                    self.assertFalse(flow[[0, -1]].any())
                    if delta > 0:
                        np.testing.assert_array_equal(im, before)
                    else:
                        self.assertGreater(flow[75, 200], 0)
                        self.assertLess(flow[75, 959], 0)
                        np.testing.assert_array_equal(
                            im[:, 300:800], before[:, 300:800]
                        )

    def test_audit(self):
        from publish_refinement import check_details
        from side_bound import TRAIN

        data = {
            "cap_shift_px": np.zeros((208, 1160)),
            "hatch_sources": [20, 19],
            "hatch_origin": [160, 162],
            "hatch_weight": np.full((10, 10), 0.5),
        }
        check_details(data, 21, TRAIN)
        for key, bad in [
            ("cap_shift_px", np.ones((208, 1160))),
            ("hatch_sources", [21, 20]),
            ("hatch_weight", np.ones((10, 10))),
            ("hatch_origin", [1200, 33]),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: bad}, 21, TRAIN)

    @unittest.skipUnless(find_spec("torch"), "Motion dependencies required")
    def test_stage(self):
        from cpu_replay import require_stage

        layers = {"detail_weight": 1, "reflected_weight": 1}
        with patch("cpu_detail.reflection_angle", return_value=2):
            require_stage(layers, None, 30, True)
            with self.assertRaises(ValueError):
                require_stage(layers, None, 30, False)
            with self.assertRaises(ValueError):
                require_stage({"detail_weight": 1}, None, 30, True)
            with self.assertRaises(ValueError):
                require_stage({**layers, "cap_shift_px": 1}, None, 30, True)
