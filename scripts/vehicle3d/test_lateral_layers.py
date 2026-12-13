"""Audit lateral projections and test training-only image access."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class LateralTests(unittest.TestCase):
    def test_inputs(self):
        from lateral_layers import TRAIN, apply

        photos = dict.fromkeys(TRAIN)
        with self.assertRaises(ValueError):
            apply(None, 3, None, {**photos, 3: None}, None)
        with self.assertRaises(ValueError):
            apply(None, 4, None, photos, None)

    def test_agreement_preserves_surface(self):
        from lateral_layers import sidewall
        from part_geometry import camera

        x = np.array([1800, 10, 0, 0.2, 1.32, 0.82, 0, 580, 285] + [0] * 96)
        m = camera(24, x, 8)
        image = np.full((652, 1160, 3), 80, "f")
        photos = dict.fromkeys([23, 25], np.full((1114, 1980, 3), 80, "uint8"))
        record = sidewall(image, 24, x, m, photos)
        self.assertLess(record["sidewall_weight"].max(), 0.005)
        np.testing.assert_allclose(image, 80, atol=0.01)

    def test_audit(self):
        from lateral_layers import TRAIN
        from publish_refinement import check_details

        data = {
            "lateral_origin": [410, 100],
            "lateral_sources": [25, 23, 25],
            "lateral_weights": np.ones((3, 124, 450)) * 0.8,
            "sidewall_origin": [230, 310],
            "sidewall_weight": np.ones((76, 188)) * 0.88,
        }
        check_details(data, 24, TRAIN)
        for key, val in [
            ("lateral_origin", [1010, 100]),
            ("lateral_sources", [25, 24, 25]),
            ("lateral_weights", np.ones((2, 124, 450)) * 0.7),
            ("sidewall_weight", np.full((76, 188), np.nan)),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: val}, 24, TRAIN)
        del data["sidewall_origin"]
        with self.assertRaises(ValueError):
            check_details(data, 24, TRAIN)
