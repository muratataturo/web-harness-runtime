"""Checks for the last training-pair correction before Cycles projection."""

import unittest
from importlib.util import find_spec
from unittest.mock import patch

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class ResidualTests(unittest.TestCase):
    def test_opposite_or_missing_motion(self):
        from stereo_residual import agreement

        a = np.array([[[0.5, 0.0]]], dtype="f")
        for b in (-a, 0 * a):
            np.testing.assert_array_equal(agreement(a, b, 0)[1], 0)
        offset, weight = agreement(a, a, 0)
        np.testing.assert_allclose(offset, 0.75 * a)
        self.assertTrue(0 < agreement(a, a, 80)[1].item() < weight.item() < 1)

    def test_uniform_translation_and_blank(self):
        from stereo_residual import local_fields

        fields = np.ones((2, 64, 64, 2), "f")
        flat = np.zeros((64, 64, 3), "f")
        self.assertIsNone(local_fields(flat, fields))
        patch = np.random.default_rng(10).uniform(0, 255, size=flat.shape).astype("f")
        np.testing.assert_allclose(local_fields(patch, fields), 0, atol=1e-6)

    def test_no_holdout_or_invalid_depth(self):
        from stereo_residual import TRAIN, apply

        photos = dict.fromkeys(TRAIN)
        with self.assertRaisesRegex(ValueError, "training"):
            apply(None, 3, None, {**photos, 3: None}, None)
        with self.assertRaisesRegex(ValueError, "training"):
            apply(None, 2, None, photos, None)
        with self.assertRaisesRegex(ValueError, "depth"):
            apply(None, 3, None, photos, np.full((432, 896), np.nan))

    def test_wrap_pair_only(self):
        from stereo_residual import TRAIN, apply

        x = np.r_[
            [2090, 12.1, 0.043, 0.45, 1.3275, 0.887, 0.003, 578, 245],
            np.full(24, 5.0),
            np.zeros(72),
        ]

        class Sources(dict):
            def __getitem__(self, i):
                seen.append(i)
                return np.zeros((100, 100, 3), "uint8")

        seen = []
        image = np.zeros((652, 1160, 3), "f")
        depth = np.full((432, 896), 12.0, "f")
        with patch("stereo_residual.cv2.DISOpticalFlow_create") as dis:
            dis.return_value.calc.return_value = np.zeros((370, 880, 2), "f")
            self.assertEqual(apply(image, 36, x, Sources.fromkeys(TRAIN), depth), {})
        self.assertEqual(seen, [35, 1])
        np.testing.assert_array_equal(image, 0)
