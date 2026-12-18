import unittest

import numpy as np
from part_geometry import blur
from phase_detail import displacement, estimate, shared


class PhaseDetailTest(unittest.TestCase):
    def setUp(self):
        rng = np.random.default_rng(931)
        self.p = rng.uniform(20, 230, size=(48, 64, 3)).astype("f")
        self.height = np.zeros(self.p.shape[:2], "f")
        self.shifts = np.zeros((3, 2), "f")
        sample = np.roll(self.p, 2, axis=1)
        self.pairs = [(sample, sample)] * 3

    def test_forward_and_reverse_motion(self):
        a = blur(self.p[:, :, 0], 1)
        b = np.roll(a, 1, axis=1)
        uv = displacement(a, b)
        self.assertLess(np.median(uv[6:-6, 6:-6, 0]), -0.6)
        self.assertLess(abs(np.median(uv[6:-6, 6:-6, 1])), 0.1)
        np.testing.assert_allclose(uv, -displacement(b, a), atol=1e-5)
        self.assertLessEqual(abs(uv).max(), 1.5)

    def test_aligned_and_textureless(self):
        for image in (self.p, self.p * 0):
            np.testing.assert_allclose(
                estimate(image, [(image, image)] * 3, self.shifts, self.height),
                0,
                atol=1e-5,
            )

    def test_opposite_signs_cancel(self):
        x = self.p[:, :, 0]
        one = np.ones_like(x)
        value, weight = shared((x, one, one), (-x, one, one))
        np.testing.assert_array_equal(value, 0)
        np.testing.assert_array_equal(weight, 0)

    def test_shift_suppresses_roof(self):
        self.shifts[0, 0] = 1.5
        low, high = [
            estimate(self.p, self.pairs, self.shifts, self.height + h) for h in (0, 1.7)
        ]
        self.assertGreater(abs(low).mean(), 0.1)
        self.assertLessEqual(abs(low).max(), 6)
        self.assertLess(abs(high).mean(), abs(low).mean() * 0.15)

    def test_missing_support_or_bad_geometry(self):
        for pairs, shifts, height in [
            (self.pairs[1:], self.shifts, self.height),
            (self.pairs, self.shifts.T, self.height),
            (self.pairs, self.shifts, self.height.T),
            (self.pairs, self.shifts, np.full_like(self.height, np.nan)),
            (self.pairs, np.full_like(self.shifts, np.inf), self.height),
        ]:
            with self.assertRaises(ValueError):
                estimate(self.p, pairs, shifts, height)
