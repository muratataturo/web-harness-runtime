"""Check scoring partitions and the provenance of the near mirror."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class BudgetTests(unittest.TestCase):
    def test_disjoint_windows(self):
        from budget import contributions

        labels = np.array([[1, 1, 0], [0, 0, 7]], dtype="uint8")
        local = np.array([[0.25, 0.75, 0.5], [0.75, 0.75, 1]])
        loss, runs = contributions(labels, local, local.mean())
        self.assertEqual(len(loss), 8)
        self.assertAlmostEqual(loss[1], 1 / 6)
        self.assertAlmostEqual(loss[0], 1 / 6)
        self.assertEqual(loss[7], 0)
        np.testing.assert_array_equal(np.repeat(runs[::2], runs[1::2]), labels.ravel())
        self.assertEqual(runs, [1, 2, 0, 3, 7, 1])

    def test_both_signs_share_one_mask(self):
        from budget import balance

        labels = np.array([[1, 1], [1, 7]])
        old = np.array([[0.0, 1.0], [0.5, 0.5]])
        new = np.array([[0.5, 0.5], [1.0, 0.0]])
        parts = balance(labels, new, old, 0)
        np.testing.assert_allclose(parts[1], [0.25, 0.125])
        np.testing.assert_allclose(parts[7], [0, 0.125])
        with self.assertRaises(ValueError):
            balance(labels, new, old, 0.01)
        with self.assertRaises(ValueError):
            balance(labels, new, old[:1], 0)

    def test_budget_rejects_mismatches(self):
        from budget import contributions

        labels = np.zeros((3, 2), dtype="uint8")
        for zones, score in [(labels, 1), (labels[:2], 0), (labels + 8, 0)]:
            with self.assertRaises(ValueError):
                contributions(zones, labels.astype(float), score)

    def test_mirror_rejects_test_sources(self):
        from mirror_hull import TRAIN, near_finish

        sources = dict.fromkeys(TRAIN)
        with self.assertRaises(ValueError):
            near_finish(None, 12, None, None, None, {**sources, 12: None})
        self.assertEqual(near_finish(None, 24, None, None, None, sources), {})

    def test_mirror_receipt(self):
        from publish_refinement import check_details
        from refine_photometric import TRAIN

        row = {
            "near_mirror_sources": [29, 31, 34],
            "near_mirror_origin": [410, 170],
            "near_mirror_weight": np.full((50, 65), 0.8),
        }
        check_details(row, 30, TRAIN)
        for key, value in [
            ("near_mirror_sources", [29, 30, 34]),
            ("near_mirror_sources", [29, 31, 35]),
            ("near_mirror_weight", np.ones((3, 3))),
            ("near_mirror_origin", [-1, 0]),
        ]:
            with self.assertRaises(ValueError):
                check_details({**row, key: value}, 30, TRAIN)
        del row["near_mirror_weight"]
        with self.assertRaises(ValueError):
            check_details(row, 30, TRAIN)
