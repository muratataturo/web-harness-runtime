"""Synthetic checks with no evaluation photos or precomputed assets."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_joint
from refine_photometric import TRAIN


class EvidenceTests(unittest.TestCase):
    def test_split_bounds_and_wrap(self):
        field = np.ones((370, 880), "f")
        data = {
            "joint_sources": [35, 1],
            "joint_weight": field,
            "joint_tone": field,
            "joint_shift_px": np.zeros((370, 880, 2), "f"),
        }
        check_joint(data, 36, TRAIN)
        for change in [
            {"joint_sources": [35, 36]},
            {"joint_sources": [1, 35]},
            {"joint_tone": field * 3.1},
            {"joint_weight": field * np.nan},
            {"joint_weight": field[1:]},
            {"joint_shift_px": np.full((370, 880, 2), 0.75)},
            {"joint_unknown": True},
        ]:
            with self.subTest(change=next(iter(change))), self.assertRaises(ValueError):
                check_joint({**data, **change}, 36, TRAIN)
        with self.assertRaises(ValueError):
            check_joint(data, 36, set(TRAIN) - {1})


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class FitTests(unittest.TestCase):
    def setUp(self):
        self.data = np.random.default_rng(8).uniform(60, 180, (60, 90, 3)).astype("f")
        self.zero = np.zeros((60, 90, 2), "f")

    def test_known_translation_gain_and_exposure(self):
        import cv2
        from joint_projection import fit

        lum = self.data.mean(2)
        detail = lum - cv2.GaussianBlur(lum, (0, 0), 2.4)
        dx = cv2.Sobel(lum, cv2.CV_32F, 1, 0, scale=0.125)
        other = self.data + (0.2 * dx + 0.15 * detail + 4)[..., None]
        flow, gain, offset, error, _, _ = fit(self.data, other)
        self.assertAlmostEqual(float(np.median(flow[..., 0])), 0.2, delta=0.03)
        self.assertAlmostEqual(float(np.median(flow[..., 1])), 0, delta=0.01)
        self.assertAlmostEqual(float(np.median(gain)), 0.15, delta=0.02)
        self.assertAlmostEqual(float(np.median(offset)), 4, delta=0.2)
        self.assertLess(float(np.mean(error)), 0.5)

    def test_constant_and_zero_texture(self):
        from joint_projection import correction

        img = np.full_like(self.data, 100)
        shift, weight, tone = correction(img, [(img + 6, self.zero)] * 2)
        for array in [shift, weight, tone]:
            np.testing.assert_allclose(array, 0, atol=1e-6)

    def test_bilateral_evidence(self):
        from joint_projection import correction

        a = self.data
        shift, _, tone = correction(a, [(a + 5, self.zero), (a - 5, self.zero)])
        self.assertLess(float(np.abs(tone).max()), 1e-4)
        shift, _, tone = correction(a, [(a + 5, self.zero)] * 2)
        self.assertGreater(float(np.mean(tone)), 0.1)
        self.assertLess(float(np.abs(shift).max()), 1e-4)

    def test_reject_invalid_sources_and_depth(self):
        from joint_projection import observations

        depth = np.ones(self.data.shape[:2], "f")
        for ids, z in [
            ([1, 3], depth),
            ([1, 1], depth),
            ([1, 2], depth * 0),
            ([1, 2], depth * np.nan),
        ]:
            with self.assertRaises(ValueError):
                list(observations(self.data, None, None, dict.fromkeys(TRAIN), z, ids))
