"""Glazing visibility checks without any real photographs."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_sweep
from refine_photometric import TEST, TRAIN


class EvidenceTests(unittest.TestCase):
    def test_footprint_sources_and_depth_range(self):
        plane = np.zeros((15, 22), "f")
        evidence = {
            "sweep_sources": [35, 1, 28],
            "sweep_origin": [140, 70],
            "sweep_weight": plane,
            "sweep_offset_m": plane,
            "sweep_spread_m": plane,
        }
        check_sweep(evidence, 36, TRAIN)
        for change in [
            {"sweep_origin": [139, 70]},
            {"sweep_origin": [1000, 70]},
            {"sweep_sources": [35, 1, 36]},
            {"sweep_weight": plane + np.nan},
            {"sweep_offset_m": plane - 0.2},
            {"sweep_spread_m": plane + 1.31},
            {"sweep_spread_m": plane[2:]},
            {"sweep_extra": 0},
        ]:
            with self.subTest(key=next(iter(change))), self.assertRaises(ValueError):
                check_sweep({**evidence, **change}, 36, TRAIN)
        with self.assertRaises(ValueError):
            check_sweep(evidence, 36, set(TRAIN) - {28})


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class SweepTests(unittest.TestCase):
    def test_training_only(self):
        import glazing_sweep as sweep

        for f in [*TEST, 2, 8, 11, 17, 20, 26, 29, 35]:
            ids = sweep.sources(f)
            self.assertEqual(len(set(ids)), 3)
            self.assertNotIn(f, ids)
            self.assertTrue(set(ids).issubset(TRAIN))
        self.assertEqual(sweep.sources(36), [35, 1, 28])
        for f in [0, 1, 14, 32, 37]:
            with self.assertRaises(ValueError):
                sweep.sources(f)
        with self.assertRaises(ValueError):
            sweep.apply(None, 3, None, None, None, dict.fromkeys(TRAIN + [3]))

    def test_occluded_neighbour(self):
        from glazing_sweep import estimate

        prior = np.full((20, 30, 3), 160, "f")

        def samples(d):
            return prior, prior - 145, prior + 100 * abs(d - 0.56)

        rgb, offset, spread, peak = estimate(samples, prior)
        np.testing.assert_allclose(offset, 0.56, atol=0.02)
        self.assertLess(spread.max(), 0.05)
        self.assertTrue(np.isfinite(peak).all())
        self.assertLess(abs(rgb - prior).max(), 2)
        reverse = estimate(lambda d: (prior - 145, prior, samples(d)[2]), prior)
        np.testing.assert_allclose(reverse[0], rgb, atol=0.0001)

    def test_inconsistent_depth_or_texture_reduces_transfer(self):
        from glazing_sweep import correction

        prior = np.full((19, 27, 3), 80, "f")
        m = np.ones(prior.shape[:2], "f")

        def delta(spread, peak, angle):
            return correction(prior, prior + 7, m * spread, m * peak, m, angle)[0]

        a = delta(0, -2, 0)
        self.assertGreater(a.min(), 2)
        for q in [delta(1, -2, 0), delta(0, -30, 0), delta(0, -2, 8)]:
            self.assertLess(q.max(), a.min() / 4)
