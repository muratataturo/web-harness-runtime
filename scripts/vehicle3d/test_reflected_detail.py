import unittest
from unittest.mock import patch

import numpy as np
from refine_photometric import TRAIN
from reflected_detail import estimate, sources, validate_cache


class ReflectedDetailTest(unittest.TestCase):
    def setUp(self):
        rng = np.random.default_rng(143)
        self.p = rng.uniform(60, 120, (32, 40, 3)).astype("f")
        self.shifts = np.zeros((3, 2), "f")
        a = np.flip(self.p, 0)
        b = np.flip(self.p, 1)
        c = self.p + 22
        self.pairs = [(a, b), (c, c), (c, c)]

    def test_direct_agreement_needs_no_repair(self):
        for p in (np.zeros_like(self.p), self.p):
            delta = estimate(p, [(p, p)] * 3, self.shifts)
            np.testing.assert_allclose(delta, 0, atol=1e-4)

    def test_shared_tone_and_registration(self):
        change = estimate(self.p, self.pairs, self.shifts)
        self.assertGreater(change.mean(), 1)
        self.assertLessEqual(abs(change).max(), 7)
        self.shifts[1:] = 10
        np.testing.assert_allclose(
            estimate(self.p, self.pairs, self.shifts), 0, atol=1e-6
        )

    def test_opposing_signs_cancel(self):
        z = np.ones(self.p.shape[:2], "f")
        pairs = [self.pairs[0]] + [(self.p + 10, self.p - 10)] * 2
        with patch("reflected_detail.refine", side_effect=[z, -z]):
            np.testing.assert_allclose(
                estimate(self.p, pairs, self.shifts), 0, atol=1e-6
            )

    def test_neighbour_order(self):
        a, b = self.pairs[0]
        pairs = [(a, b), (a, a + 2), (b, b - 1)]
        inv = [(b, a), pairs[2], pairs[1]]
        np.testing.assert_allclose(
            estimate(self.p, pairs, self.shifts),
            estimate(self.p, inv, self.shifts),
            atol=1e-4,
        )

    def test_invalid_pairs(self):
        for pairs, shifts in [
            (self.pairs[1:], self.shifts),
            (self.pairs, self.shifts.T),
            (self.pairs, np.full_like(self.shifts, np.nan)),
            (self.pairs[:2] + [(self.p, self.p[:10])], self.shifts),
        ]:
            with self.assertRaises(ValueError):
                estimate(self.p, pairs, shifts)

    def test_cache_requires_training_sources_and_single_pass(self):
        base = {"plane_depth_mm": True, "pair_sources": sources(3)}
        with patch("publish_refinement.check_details") as check:
            validate_cache(base, 3, TRAIN)
            check.assert_called_once_with(base, 3, TRAIN)
            for data, f, photos in [
                (base, 3, [*TRAIN, 3]),
                (base, 1, TRAIN),
                (base | {"symmetric_delta": 0}, 3, TRAIN),
                (base | {"pair_sources": [1, 2, 3]}, 3, TRAIN),
                ({}, 3, TRAIN),
            ]:
                with self.assertRaises(ValueError):
                    validate_cache(data, f, photos)
            self.assertEqual(check.call_count, 1)


class TrainingStressTest(unittest.TestCase):
    def test_keeps_both_regions_without_mutating_inputs(self):
        from audit_pairs import mixed_patch

        prior = np.full((84, 180, 3), 16, "f")
        clean = np.full_like(prior, 230)
        mixed = mixed_patch(2, prior, clean)
        self.assertEqual(mixed.min(), 16)
        self.assertEqual(mixed.max(), 230)
        self.assertTrue(((mixed > 16) & (mixed < 230)).any())
        np.testing.assert_array_equal(mixed_patch(2, prior, clean), mixed)
        np.testing.assert_array_equal(prior, 16)
        np.testing.assert_array_equal(clean, 230)

    def test_rejects_holdout_and_inconsistent_shape(self):
        from audit_pairs import mixed_patch
        from refine_photometric import TEST

        patch = np.zeros((48, 80, 3), "f")
        for frame in TEST:
            with self.assertRaises(ValueError):
                mixed_patch(frame, patch, patch)
        with self.assertRaises(ValueError):
            mixed_patch(2, patch, patch[:30])
