import unittest

import numpy as np
from visibility_report import partition


class VisibilityReportTests(unittest.TestCase):
    def test_gains_and_losses_use_fixed_roi_denominator(self):
        old = np.full((2, 3), 0.5)
        change = np.array([[0.25, -0.125, 0], [0, 0, 0.125]])
        groups = np.array([[1, 1, 0], [3, 2, 3]])
        rows = partition(old, old + change, groups)
        self.assertAlmostEqual(sum(r[0] for r in rows), 1)
        self.assertAlmostEqual(sum(r[3] for r in rows), change.mean())
        np.testing.assert_allclose(
            rows[1], [2 / 6, 0.5, 0.5625, 0.125 / 6, 0.25 / 6, -0.125 / 6]
        )

    def test_empty_and_invalid_groups(self):
        old = np.ones((2, 3))
        rows = partition(old, old, np.zeros_like(old))
        self.assertEqual(rows[1], [0, None, None, 0, 0, 0])
        for invalid in (old * 4, old.T, old * np.nan):
            with self.assertRaises(ValueError):
                partition(old, old, invalid)
