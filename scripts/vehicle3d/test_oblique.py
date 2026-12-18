"""Foreshortened rim and mirror checks, independent of the image collection."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class DetailTests(unittest.TestCase):
    def test_holdout_excluded(self):
        from cpu_bundle import TRAIN
        from mirror_hull import far_housing
        from oblique import rim_detail

        for f, photos in [(3, dict.fromkeys([*TRAIN, 3])), (1, dict.fromkeys(TRAIN))]:
            with self.assertRaises(ValueError):
                rim_detail(None, f, None, None, photos)
            with self.assertRaises(ValueError):
                far_housing(None, f, None, None, None, photos, None, None, {})

    def test_depth(self):
        from mirror_hull import unoccluded

        m = np.column_stack([np.eye(3), np.zeros(3)])
        body = np.array([[0, 0, 1], [6, 0, 1], [0, 6, 1]])
        points = np.array([[1, 1, 1], [2, 2, 2], [10, 10, 2]])
        cache = {}
        for _ in range(2):
            valid = unoccluded(m, points, body, np.array([[0, 1, 2]]), cache, 1)
            np.testing.assert_array_equal(valid, [True, False, True])
        self.assertEqual(list(cache), [1])

    def test_area_average(self):
        from oblique import rim_patch
        from part_geometry import camera

        x = [1800, 10, 0, 0.2, 1.32, 0.82, 0, 580, 326]
        m = camera(30, x, 4)
        photos = [(m, np.full((1114, 1980, 3), v, "uint8")) for v in (8, 88)]
        _, rgba = rim_patch(m, x, 1, 1, np.zeros(26), photos)
        a = rgba[:, :, 3]
        self.assertTrue(((a > 0) & (a < 1)).any())
        self.assertEqual(a.max(), 1)
        np.testing.assert_allclose(
            rgba[:, :, :3], np.repeat(a[:, :, None], 3, axis=2) * 48, atol=1e-5
        )

    def test_footprints(self):
        from cpu_bundle import TRAIN
        from publish_refinement import check_details

        data = {
            "housing_sources": [28, 29],
            "housing_visible": 0.4,
            "housing_weight": np.ones((18, 35)),
            "housing_origin": [350, 100],
            "rim_sources": [29, 31],
            "rim_weights": np.ones((2, 129, 129)),
            "rim_origins": np.array([[280, 220], [400, 290]]),
        }
        check_details(data, 30, TRAIN)
        for key, value in [
            ("rim_sources", [29, 30]),
            ("housing_visible", 0.05),
            ("housing_origin", [1130, 100]),
            ("housing_weight", np.array([[np.nan]])),
            ("housing_sources", [30]),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: value}, 30, TRAIN)

    def test_reject_lower_edge_overfit(self):
        from sill_gap import choose

        # The winner on all four views overfits the last one.
        loss = np.array(
            [[5.0, 5.0, 5.0, 5.0], [1.0, 1.0, 1.0, 14.0], [2.0, 2.0, 2.0, 1.0]]
        )
        choice, trial = choose(loss)
        np.testing.assert_equal(trial, [2, 2, 2, 14])
        self.assertEqual(choice, 0)
        loss[1, -1] = 7
        self.assertEqual(choose(loss)[0], 2)

    def test_gap_training_only(self):
        from cpu_bundle import TRAIN
        from sill_gap import calibrate

        self.assertFalse(calibrate(dict.fromkeys(TRAIN), None, {})["accepted"])
        with self.assertRaises(ValueError):
            calibrate(dict.fromkeys([*TRAIN, 12]), None, {})


class ScoreBreakdownTests(unittest.TestCase):
    def test_loss_sum(self):
        from compare_runs import deficit
        from image_metrics import region_metrics

        rng = np.random.default_rng(6)
        a = rng.integers(0, 256, (42, 38, 3), dtype=np.uint8)
        b = np.roll(a, 1, axis=0)
        score = region_metrics(a, b, np.ones(a.shape[:2], bool))["ssim"]
        parts = deficit(a, b, score)
        self.assertAlmostEqual(sum(parts), 1 - score)
        self.assertEqual(parts.index(max(parts)), 2)
        with self.assertRaises(ValueError):
            deficit(a, b, score + 0.01)
