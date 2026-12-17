import unittest

import numpy as np
import texture_motion as tm
from adaptive_detail import CENTRES
from audit_rays import motion_groups
from part_geometry import blur
from refine_photometric import TEST, TRAIN


class TestTextureMotion(unittest.TestCase):
    def setUp(self):
        self.image = blur(
            np.random.default_rng(4).normal(0, 40, (64, 100)).astype("f"), 0.8
        )
        self.offsets = (-2, -1, 1, 2)

    def test_exact_training_split(self):
        for f in (*CENTRES, *TEST):
            ids, deltas = tm.sources(f)
            self.assertEqual(len(set(ids)), 4)
            self.assertTrue(set(ids) <= set(TRAIN))
            self.assertNotIn(f, ids)
            self.assertEqual(deltas, self.offsets if f in TEST else (-3, -1, 2, 3))
        self.assertEqual(tm.sources(36)[0], [34, 35, 1, 2])
        with self.assertRaises(ValueError):
            tm.tracks(3, None, dict.fromkeys([*TRAIN, 3]), None, None)

    def test_bidirectional_whole_pixel_motion(self):
        for times in [self.offsets, (-3, -1, 2, 3)]:
            for step in (-1, 1):
                inputs = np.stack([np.roll(self.image, step * t, 1) for t in times])
                z = tm.estimate(inputs, times)
                box = np.s_[10:-10, 15:-15]
                self.assertAlmostEqual(float(np.median(z[11][box])), 1, delta=0.12)
                self.assertLess(
                    np.mean(abs(z[5] - z[6])[box]),
                    0.25 * np.mean(abs(z[1] - z[2])[box]),
                )
                self.assertGreater(float(np.median(z[8][box])), 0.8)

    def test_fixed_and_moving_layers(self):
        base = blur(
            np.random.default_rng(17).normal(0, 30, self.image.shape).astype("f"), 1
        )
        velocity = np.zeros((*base.shape, 2), "f")
        velocity[..., 0] = 2
        inputs = np.stack([base + np.roll(self.image, t * 2, 1) for t in self.offsets])
        surface, motion, error = tm.layers(inputs, velocity, self.offsets)
        box = np.s_[10:-10, 12:-12]
        self.assertLess(np.mean(error[box]), np.abs(inputs - base).mean() * 0.5)
        expected = base + self.image
        self.assertLess(
            np.abs((surface + motion - expected)[box]).mean(),
            np.abs((inputs.mean(0) - expected)[box]).mean() * 0.55,
        )

    def test_static_does_not_use_dynamic_estimates(self):
        values = tm.estimate(np.stack([self.image] * 4), self.offsets)
        patch = np.repeat((self.image + 128)[..., None], 3, 2)
        height = np.zeros_like(self.image)
        shift = np.zeros(2, "f")
        a = tm.features(patch, values, height, shift, "static")
        values[4:] = 3
        b = tm.features(patch, values, height, shift, "static")
        self.assertEqual(a.shape, (*height.shape, tm.FEATURES))
        np.testing.assert_array_equal(a, b)

    def test_reject_invalid_inputs(self):
        with self.assertRaises(ValueError):
            tm.estimate(np.stack([self.image] * 4), (-1, 0, 1, 2))
        with self.assertRaises(ValueError):
            tm.estimate(np.full((4, 20, 20), np.nan), self.offsets)
        with self.assertRaises(ValueError):
            tm.sources(0)

    def test_gate_has_two_independent_signals(self):
        blank = np.zeros((24, 30), "f")
        self.assertFalse(tm.gate(blank, blank).any())
        np.testing.assert_allclose(tm.gate(blank + 0.5, blank), 0.5, atol=1e-6)
        np.testing.assert_allclose(tm.gate(blank, blank - 4), 0.5, atol=1e-6)
        np.testing.assert_allclose(tm.gate(blank + 0.5, blank + 4), 0.75, atol=1e-6)

    def test_grouping_uses_window_centres_only(self):
        speed = np.zeros((370, 880), "f")
        confidence = speed.copy()
        speed[:, :2] = 0.5
        confidence[:, 1] = 0.5
        groups = motion_groups(speed, confidence, (134, 65, 148, 76))
        np.testing.assert_array_equal(groups, [[0, 1, 2, 0]])
        with self.assertRaises(ValueError):
            motion_groups(speed, confidence[:-1], (134, 65, 148, 76))
