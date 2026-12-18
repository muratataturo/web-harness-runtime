"""Check split isolation, projection limits and protection of the mirror."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_front_transfer
from refine_photometric import TRAIN


class EvidenceTests(unittest.TestCase):
    def test_provenance_and_bounds(self):
        body = np.zeros((370, 880), "f")
        body[180, 420] = 0.72
        pane = np.zeros((79, 280), "f")
        pane[40, 120] = 0.82
        data = {
            "front_transfer_source": 34,
            "front_transfer_weight": body,
            "front_pane_weight": pane,
            "front_pane_origin": [488, 120],
            "windshield_origin": [488, 120],
            "windshield_weight": pane,
            "windshield_wheel": np.ones(6),
            "housing_origin": [745, 165],
            "housing_weight": np.ones((34, 46)),
        }
        check_front_transfer(data, 30, TRAIN)
        for key, value in [
            ("front_transfer_source", 30),
            ("front_transfer_source", 31),
            ("front_transfer_weight", body[:300]),
            ("front_transfer_weight", body * 1.1),
            ("front_pane_weight", pane * 1.1),
            ("front_pane_weight", pane * np.nan),
            ("front_pane_origin", [487, 120]),
            ("housing_origin", [560, 250]),
            ("housing_origin", [608, 160]),
        ]:
            with self.subTest(key=key), self.assertRaises(ValueError):
                check_front_transfer({**data, key: value}, 30, TRAIN)
        with self.assertRaises(ValueError):
            check_front_transfer(data, 36, TRAIN)
        with self.assertRaises(ValueError):
            check_front_transfer(data, 30, set(TRAIN) - {34})


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class FrontTests(unittest.TestCase):
    def test_no_test_input(self):
        from front_transfer import apply

        for f, photos in [
            (30, {}),
            (30, dict.fromkeys(TRAIN + [30])),
            (31, dict.fromkeys(TRAIN)),
        ]:
            with self.assertRaises(ValueError):
                apply(None, f, None, None, None, photos, {})

    def test_housing_margin(self):
        from front_transfer import coverage

        meta = {"housing_weight": np.zeros((7, 15)), "housing_origin": [3, 23]}
        c = coverage((50, 80), meta)
        self.assertTrue((c[11:42, :30] == 0).all())
        self.assertEqual((c == 0).sum(), 31 * 30)
        with self.assertRaises(ValueError):
            coverage((25, 80), meta)

    def test_outside_plate_and_wheel(self):
        from front_transfer import exterior

        pts = np.array(
            [
                [
                    [2.1, 0, 0.32],
                    [1.32, 0.85, 0.04],
                    [0.2, 0.81, 0.4],
                    [0.2, 0.17, 0.89],
                    [0.2, 0.6, 1.2],
                ]
            ]
        )
        w = exterior(pts, 1.0, 1.32)[0]
        self.assertGreater(w[2], 0.99)
        self.assertLess(w[[0, 1, 3, 4]].max(), 0.001)

    def test_colour_disagreement(self):
        from front_transfer import reliability

        p = np.full((10, 10, 3), 75, "f")
        np.testing.assert_allclose(reliability(p, p), 1)
        self.assertLess(reliability(p, p + 120).max(), 0.015)
