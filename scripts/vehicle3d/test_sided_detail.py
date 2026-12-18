import unittest

import numpy as np
from adaptive_detail import CENTRES, fit
from sided_detail import FEATURES, Support, estimate, features, project


class SidedDetailTests(unittest.TestCase):
    def setUp(self):
        self.p = np.full((27, 39, 3), 128, "f")
        self.pairs = [(self.p, self.p)] * 3
        self.shifts = np.zeros((3, 2), "f")
        self.height = np.zeros(self.p.shape[:2], "f")
        self.obs = np.stack([self.p] * 4).astype("uint8")
        self.visibility = np.full(self.obs.shape[:3], 255, "uint8")

    def test_constant_and_bounded(self):
        args = (
            self.p,
            self.pairs,
            self.shifts,
            self.height,
            Support(self.obs, self.visibility),
        )
        weights = np.ones(FEATURES, "f") * 1000
        np.testing.assert_array_equal(estimate(*args, weights), 0)
        self.p[:, ::4] = 70
        self.assertEqual(abs(estimate(*args, weights)).max(), 7)
        for bad in (weights[:-1], weights.astype("d"), weights * np.nan):
            with self.assertRaises(ValueError):
                estimate(*args, bad)

    def test_mirrored_pair_order_is_symmetric(self):
        obs = np.random.default_rng(9).integers(0, 255, self.obs.shape, dtype="uint8")
        self.visibility[0] = 0
        self.visibility[3] = 80

        def signal(order):
            return features(
                self.p,
                self.pairs,
                self.shifts,
                self.height,
                Support(
                    obs[order],
                    self.visibility[
                        [
                            order[0] // 2,
                            order[2] // 2,
                            2 + order[0] // 2,
                            2 + order[2] // 2,
                        ]
                    ],
                ),
            )

        np.testing.assert_allclose(
            signal([0, 1, 2, 3]), signal([2, 3, 0, 1]), atol=1e-6
        )

    def test_training_omission(self):
        rows = {f: np.eye(FEATURES, FEATURES + 1) for f in CENTRES}
        rows[CENTRES[0]][:, -1] = 1
        np.testing.assert_array_equal(fit(rows, exclude=CENTRES[0], size=FEATURES), 0)
        self.assertGreater(fit(rows, size=FEATURES).min(), 0)
        with self.assertRaises(ValueError):
            fit(rows)

    def test_invalid_visibility(self):
        for v in (self.visibility.astype("f"), self.visibility[:3]):
            with self.assertRaises(ValueError):
                features(
                    self.p, self.pairs, self.shifts, self.height, Support(self.obs, v)
                )

    def test_replay_samples_near_before_far(self):
        from unittest.mock import patch

        layers = {
            "neighbour_offset_mm": np.zeros((2, *self.height.shape), "int16"),
            "visible_offset_mm": np.zeros((2, *self.height.shape), "int8"),
            "neighbour_shift": self.shifts[:2],
            "visible_weight": self.visibility,
        }
        with (
            patch("sided_detail.project_ray", return_value=None),
            patch("sided_detail.sample", side_effect=lambda im, uv: im),
        ):
            support = project(
                [self.p * i / 8 for i in range(4)], [None] * 4, self.height, layers
            )
        np.testing.assert_array_equal(
            support.observations[:, 12, 12, 0], [16, 0, 32, 48]
        )
