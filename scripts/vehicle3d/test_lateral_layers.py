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

    def test_window_mask(self):
        from lateral_layers import frame_mask

        points = np.array(
            [
                [
                    [0, 0.7, 0.94],
                    [0, 0.93, 0.94],
                    [0, 0.7, 1.25],
                    [0, 0.7, 0.94],
                    [0, 0.7, 0.94],
                ]
            ]
        )
        mirror = np.zeros((1, 5))
        mirror[0, 3] = 1
        for sign in [-1, 1]:
            mask = frame_mask(
                points * [1, sign, 1], sign, np.array([[1, 1, 1, 1, 0]]), mirror
            )
            self.assertGreater(mask[0, 0], 0.99)
            self.assertLess(mask[0, 1:].max(), 0.001)

    def test_mirror_bounds(self):
        from lateral_layers import mirror_cover

        layers = {"mirror_origin": [28, 10], "mirror_weight": np.zeros((26, 34))}
        cover = mirror_cover(layers, (52, 80))
        self.assertGreater(cover[23, 45], 0.999)
        self.assertLess(cover[23, 3], 0.001)
        with self.assertRaises(ValueError):
            mirror_cover(layers, (44, 50))

    def test_window_split(self):
        from lateral_layers import TRAIN, window_frame

        photos = dict.fromkeys(TRAIN)
        with self.assertRaises(ValueError):
            window_frame(None, 30, None, None, None, {**photos, 30: None}, {})
        self.assertEqual(window_frame(None, 9, None, None, None, photos, {}), {})

    def test_frame_and_residual_evidence(self):
        from lateral_layers import TRAIN
        from publish_refinement import check_details

        weight = np.full((370, 880), 0.5, "f")
        data = {
            "lateral_frame_source": 34,
            "lateral_frame_weight": weight,
            "residual_offset_px": np.zeros((370, 880, 2), "f"),
            "residual_weight": weight,
        }
        check_details(data, 30, TRAIN)
        for key, value in [
            ("lateral_frame_source", 30),
            ("lateral_frame_source", 35),
            ("lateral_frame_weight", weight[:3]),
            ("residual_offset_px", weight),
            ("residual_weight", weight * np.nan),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: value}, 30, TRAIN)
        for key in data:
            with self.assertRaises(ValueError):
                check_details({k: v for k, v in data.items() if k != key}, 30, TRAIN)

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
