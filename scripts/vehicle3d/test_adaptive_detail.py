import unittest
from unittest.mock import patch

import numpy as np
from adaptive_detail import CENTRES, FEATURES, estimate, fit, gradients, smooth
from audit_pairs import training_cases
from refine_photometric import TEST, TRAIN


class AdaptiveDetailTest(unittest.TestCase):
    def test_derivative_matches_rgb_ssim(self):
        rng = np.random.default_rng(88)
        target, current = rng.uniform(30, 220, size=(2, 48, 64, 3))
        delta = rng.normal(size=target.shape[:2])
        # Keep finite differences inside the complete Gaussian windows.
        delta[:10] = delta[-10:] = 0
        delta[:, :10] = delta[:, -10:] = 0
        g, h = gradients(target, current)

        def score(image):
            u, v = smooth(target), smooth(image)
            lum = (2 * u * v + 6.5025) / (u * u + v * v + 6.5025)
            cs = (2 * (smooth(target * image) - u * v) + 58.5225) / (
                smooth(target**2 + image**2) - u**2 - v**2 + 58.5225
            )
            return (lum * cs)[5:-5, 5:-5].mean(2).sum()

        step = 0.001 * delta[..., None]
        actual = (score(current + step) - score(current - step)) / 0.002
        self.assertAlmostEqual(actual, 2 * (g * delta).sum(), places=6)
        self.assertGreater(h.min(), 0)

    def test_excluded_centre_has_no_effect_on_fit(self):
        rows = {f: np.eye(FEATURES, FEATURES + 1) for f in CENTRES}
        omit = CENTRES[0]
        baseline = fit(rows, exclude=omit)
        rows[omit][:, -1] += 20
        np.testing.assert_array_equal(baseline, fit(rows, exclude=omit))
        self.assertGreater(fit(rows).mean(), 0)
        with self.assertRaises(ValueError):
            fit(rows, exclude=TEST[0])
        rows[TEST[0]] = rows.pop(omit)
        with self.assertRaises(ValueError):
            fit(rows)

    def test_rejects_bad_source_before_reading(self):
        self.assertTrue(set(CENTRES).issubset(TRAIN))
        for wrong in (TEST[0], CENTRES[0]):
            with (
                patch("audit_pairs.sources", return_value=[wrong]),
                patch("audit_pairs.Image.open") as opened,
            ):
                with self.assertRaises(ValueError):
                    next(training_cases(None, None, None, None))
                opened.assert_not_called()

    def test_constant_patch_and_bounded_correction(self):
        p = np.full((31, 44, 3), 128, "f")
        shifts = np.zeros((3, 2), "f")
        height = np.zeros(p.shape[:2], "f")
        weights = np.ones(FEATURES, "f") * 100
        expected = estimate(p, [(p, p)] * 3, shifts, height, weights)
        np.testing.assert_array_equal(expected, 0)
        p[:, ::4] = 30
        change = estimate(p, [(p, p)] * 3, shifts, height, weights)
        self.assertEqual(abs(change).max(), 7)
        with self.assertRaises(ValueError):
            estimate(p, [(p, p)] * 3, shifts, height, weights.astype("d"))
