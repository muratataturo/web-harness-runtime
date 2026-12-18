import unittest

import numpy as np
from audit_rays import by_degree, by_pattern
from part_geometry import grid
from ray_refinement import (
    FEATURES,
    confidence,
    contrast_only,
    features,
    observations,
    simulate,
    solve,
)
from refine_photometric import TEST, TRAIN


class TestRayDepth(unittest.TestCase):
    def setUp(self):
        self.zero = np.zeros(2, "f")
        self.z = np.full((64, 96), 2, "f")
        uv = grid(0, 0, 96, 64)
        # Opposing horizontal baselines, coincident texture at a depth of 2 m.
        self.maps = [
            (
                np.dstack((uv[..., 0] - b / 2, uv[..., 1], self.z / 2)),
                np.array([b, 0, 0], "f"),
            )
            for b in (-120, 120)
        ]
        self.photo = np.random.default_rng(5).integers(
            0, 256, (112, 166, 3), dtype="uint8"
        )

    def test_recovers_both_signs(self):
        for error in (-0.026, 0.026):
            data = solve([self.photo] * 2, self.maps, self.z + error, self.zero)
            a, u, b, v, dz, _, _ = data[:, 8:-8, 8:-8]
            self.assertAlmostEqual(float(np.median(dz)), -1000 * error, delta=3)
            self.assertLess(np.mean(abs(u - v)), np.mean(abs(a - b)) * 0.25)

    def test_fixed_depth_and_feature_count(self):
        z = self.z + 0.026
        data = solve([self.photo] * 2, self.maps, z, self.zero, fixed=True)
        self.assertFalse(data[4:].any())
        np.testing.assert_array_equal(data[[0, 2]], data[[1, 3]])
        p = self.photo[:64, :96].astype("f")
        inputs = features(p, data, z, self.zero)
        self.assertEqual(inputs.shape, (*z.shape, FEATURES))
        self.assertTrue(np.isfinite(inputs).all())
        gate = confidence(p, data, self.zero)
        self.assertTrue(((gate >= 0) & (gate <= 1.00001)).all())

    def test_no_texture_no_displacement(self):
        flat = np.full_like(self.photo, 180)
        result = solve([flat, flat], self.maps, self.z, self.zero)
        self.assertFalse(result[4:].any())

    def test_contrast_ignores_flat_regions_and_uniform_changes(self):
        flat = np.full((64, 96, 3), 128, "f")
        self.assertFalse(contrast_only(flat, self.photo[:64, :96, 0].astype("f")).any())
        patch = self.photo[:64, :96]
        self.assertLess(abs(contrast_only(patch, self.z)).max(), 1e-5)
        delta = contrast_only(patch, patch.mean(2, dtype="f") - 128)
        self.assertEqual(abs(delta).max(), 9)

    def test_bad_depth(self):
        for depth in (np.nan, 0, -1):
            with self.assertRaises(ValueError):
                solve([self.photo] * 2, self.maps, self.z * depth, self.zero)

    def test_forbid_evaluation_photos(self):
        with self.assertRaises(ValueError):
            simulate(TEST[0], None, None, None)
        with self.assertRaises(ValueError):
            observations(
                TEST[0], None, None, dict.fromkeys([*TRAIN, TEST[1]]), None, None
            )


class TestLossByDegree(unittest.TestCase):
    def test_affine_error(self):
        # A centred ramp on one window has no brightness or higher-order loss.
        a = np.full((11, 11, 3), 128.0)
        x = np.arange(-5, 6, dtype=float)
        b = a + x[None, :, None]
        w = np.exp(-0.5 * (x / 1.5) ** 2)
        variance = np.average(x * x, weights=w) / 255**2
        expected = 0.03**2 / (variance + 0.03**2)
        np.testing.assert_allclose(
            by_degree(a, b, expected), [0, 1 - expected, 0, 0, 0, 0], atol=1e-10
        )
        with self.assertRaises(ValueError):
            by_degree(a, b, 1.0)

    def test_same_texture(self):
        a = np.random.default_rng(2).integers(0, 256, (24, 35, 3), dtype="uint8")
        np.testing.assert_allclose(by_degree(a, a, 1), 0, atol=1e-12)


class TestLossByPattern(unittest.TestCase):
    def test_constant_image_has_only_brightness_loss(self):
        a = np.full((11, 11, 3), 64.0)
        b = 2 * a
        score = (2 * 64 * 128 + 6.5025) / (64**2 + 128**2 + 6.5025)
        np.testing.assert_allclose(
            by_pattern(a, b, score), [1 - score, 0, 0, 0], atol=1e-10
        )
        with self.assertRaises(ValueError):
            by_pattern(a, b, 1)

    def test_orthogonal_gradient_and_contrast(self):
        x = np.arange(-5, 6, dtype=float)
        w = np.exp(-0.5 * (x / 1.5) ** 2)
        pattern = x**2 - np.average(x**2, weights=w)
        gradient = 2 * x
        gradient[[0, -1]] = 0

        def rgb(y):
            return np.broadcast_to(128 + y[None, :, None], (11, 11, 3)).copy()

        for i, error in enumerate([pattern, gradient]):
            truth = pattern + error
            loss = np.average(error**2, weights=w) / (
                np.average(pattern**2 + truth**2, weights=w) + 58.5225
            )
            expected = np.zeros(4)
            expected[i + 1] = loss
            for axis in (0, 1):
                result = by_pattern(
                    rgb(truth).swapaxes(axis, 1),
                    rgb(pattern).swapaxes(axis, 1),
                    1 - loss,
                )
                np.testing.assert_allclose(result, expected, atol=1e-10)

    def test_missing_texture_stays_in_residual(self):
        ramp = np.arange(-5, 6, dtype=float)
        flat = np.full((11, 11, 3), 128.0)
        truth = flat + ramp[:, None, None]
        variance = np.average(ramp**2, weights=np.exp(-0.5 * (ramp / 1.5) ** 2))
        score = 58.5225 / (variance + 58.5225)
        np.testing.assert_allclose(
            by_pattern(truth, flat, score), [0, 0, 0, 1 - score], atol=1e-10
        )
