"""Guard training membership, floor visibility and the archived height grids."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_underbody
from refine_photometric import TRAIN


class EvidenceTests(unittest.TestCase):
    def test_both_axles(self):
        data = {
            "tire_inputs": [11, 13],
            "underbody_sources": [10, 11, 13, 14, 16, 17],
            "underbody_origin": [534, 324],
            "underbody_height_m": np.full((227, 188), -0.12),
            "underbody_weight": np.full((44, 200), 0.86),
        }
        check_underbody(data, 12, TRAIN)
        for key, value in [
            ("underbody_sources", [10, 11, 12, 14, 16, 17]),
            ("underbody_height_m", np.full((227, 188), np.nan)),
            ("underbody_height_m", np.full((226, 188), -0.12)),
            ("underbody_origin", [960, 609]),
            ("underbody_weight", np.ones((4, 4))),
            ("underbody_weight", np.zeros((44, 200))),
        ]:
            with self.subTest(key=key), self.assertRaises(ValueError):
                check_underbody({**data, key: value}, 12, TRAIN)
        with self.assertRaises(ValueError):
            check_underbody(data, 33, TRAIN)
        data.update(tire_inputs=[32, 34], underbody_sources=[28, 29, 31, 32, 34, 35])
        check_underbody(data, 33, TRAIN)
        with self.assertRaises(ValueError):
            check_underbody(data, 27, TRAIN)


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class GeometryTests(unittest.TestCase):
    def test_wrong_split_and_obstruction(self):
        from underbody import apply

        photos = dict.fromkeys(TRAIN)
        with self.assertRaises(ValueError):
            apply(None, 12, None, {**photos, 12: None}, None, None, {})
        with self.assertRaises(ValueError):
            apply(None, 11, None, photos, None, None, {})
        for info in [{}, {"tire_exit_m": -0.048}]:
            self.assertEqual(apply(None, 27, None, photos, None, None, info), {})

    def test_both_tire_footprints_are_protected(self):
        from unittest.mock import patch

        from underbody import clearance, grid

        uv = grid(500, 355, 50, 25)

        def samples(m, x, axle, side):
            return np.array([[525 + side * 12, 367]]), None

        with patch("underbody.wheel_samples", samples):
            weight = clearance(uv, None, None, -1)
        self.assertLess(weight[12, 13], 0.15)
        self.assertLess(weight[12, 37], 0.15)
        self.assertGreater(weight[12, 25], 0.99)


class InnerTireTests(unittest.TestCase):
    def test_neighboring_views_and_footprint(self):
        from publish_refinement import check_recess

        data = {
            "tire_inputs": [35, 1],
            "underbody_height_m": np.full((227, 188), -0.15),
            "recess_origin": [300, 320],
            "recess_weight": np.full((65, 118), 0.94),
            "recess_sources": [35, 1],
        }
        check_recess(data, 36, TRAIN)
        for key, value in [
            ("recess_sources", [35, 36]),
            ("recess_sources", [34, 1]),
            ("tire_inputs", [35, 2]),
            ("recess_origin", [990, 615]),
            ("recess_weight", np.ones((24, 60))),
            ("recess_weight", np.zeros((24, 60))),
            ("recess_weight", np.full((24, 60), np.nan)),
            ("recess_weight", np.full((250, 100), 0.34)),
        ]:
            with self.subTest(key=key), self.assertRaises(ValueError):
                check_recess({**data, key: value}, 36, TRAIN)
        with self.assertRaises(ValueError):
            check_recess(data, 36, [i for i in TRAIN if i != 1])

    @unittest.skipUnless(find_spec("cv2"), "OpenCV required")
    def test_protect_body_and_conflicting_highlights(self):
        from underbody import recess_weight

        self.assertGreater(recess_weight(10, 0.3, -0.25, 145, 10, 10), 0.90)
        for args in [
            (-10, 0.3, -0.25, 145, 10, 10),
            (10, 0.14, -0.23, 145, 10, 10),
            (10, 0.3, -0.23, 145, 79, 10),
            (10, 0.3, -0.23, 145, 10, 79),
            (10, 0.3, -0.23, 1, 23, 23),
        ]:
            self.assertLess(recess_weight(*args), 0.01)

    @unittest.skipUnless(find_spec("cv2"), "OpenCV required")
    def test_missing_lower_edge_requires_more_clearance(self):
        from underbody import recess_weight

        self.assertGreater(recess_weight(10, 0.28, -0.14, 110, 8, 9), 0.9)
        self.assertLess(recess_weight(np.inf, 0.28, -0.14, 110, 8, 9), 0.01)
