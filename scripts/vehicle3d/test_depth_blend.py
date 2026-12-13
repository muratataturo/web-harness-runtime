"""Depth candidate combination and split integrity."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class DepthBlendTests(unittest.TestCase):
    def test_equal_hypotheses(self):
        from depth_blend import mixture

        ref = np.full((9, 12, 3), 90, "f")
        a, b = ref - 5, ref + 5
        delta, confidence, offset, _ = mixture(
            ref, [(-0.2, a, a, 0), (0.4, b, b, 0)], 1
        )
        np.testing.assert_allclose(delta, 0, atol=1e-5)
        np.testing.assert_allclose(confidence, 1, atol=1e-5)
        np.testing.assert_allclose(offset, 0.1, atol=1e-6)

    def test_disagreement_and_empty(self):
        from depth_blend import mixture

        ref = np.full((9, 12, 3), 100, "f")
        with self.assertRaises(ValueError):
            mixture(ref, [], 1)
        _, _, offset, _ = mixture(
            ref, [(0, ref, ref, 0), (1, ref + 80, ref - 80, 0)], 1
        )
        self.assertLess(offset.max(), 0.001)

    def test_split(self):
        from cpu_bundle import TRAIN
        from depth_blend import composite
        from publish_refinement import check_details

        with self.assertRaises(ValueError):
            composite(None, 21, None, None, None, dict.fromkeys([*TRAIN, 21]), None)
        data = {
            "mixture_sources": [20, 22],
            "dash_origin": [400, 100],
            "aperture_origin": [400, 100],
            "dash_weight": np.full((10, 20), 0.5),
            "dash_lateral_m": np.zeros((10, 20)),
        }
        check_details(data, 21, TRAIN)
        for key, value in [
            ("mixture_sources", [21, 22]),
            ("mixture_sources", [20, 23]),
            ("dash_origin", [410, 100]),
            ("dash_lateral_m", np.full((10, 20), 0.9)),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: value}, 21, TRAIN)
