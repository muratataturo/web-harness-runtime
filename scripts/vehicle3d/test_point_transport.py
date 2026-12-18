import unittest

import numpy as np
import point_transport as pt
from adaptive_detail import CENTRES


class TransportTests(unittest.TestCase):
    def test_training_only_and_wrapped_stereo_partners(self):
        for f in [*CENTRES, *pt.TEST]:
            side = pt.neighbours(f, False)
            cross = pt.neighbours(f, True)
            self.assertTrue(
                {v for pair in side + cross for v in pair} <= set(pt.TRAIN) - {f}
            )
            self.assertEqual([i for i, j in side], [i for i, j in cross])
            self.assertEqual(cross[0], cross[1][::-1])
        self.assertEqual(pt.neighbours(36, False), [(35, 34), (1, 2)])
        self.assertEqual(pt.neighbours(36, True), [(35, 1), (1, 35)])

    def test_either_neighbour_can_protect_a_matched_surface(self):
        for value, expected in [(0, 1), (0.25, 0.5), (0.5, 0), (0.8, 0)]:
            support = np.zeros((2, 20, 20), "f")
            support[0] = value
            for order in (support, support[::-1]):
                np.testing.assert_allclose(pt.second_weight(order), expected, atol=1e-6)

    def test_bilinear_coverage_conserves_single_point(self):
        uv = np.array([[1.25, 2.5]], "f")
        z, w = pt.scatter(uv, np.array([3.0], "f"), np.ones(1, "f"), (5, 5))
        np.testing.assert_allclose(z[2:4, 1:3], 3.0)
        np.testing.assert_allclose(
            w[2:4, 1:3], [[0.375, 0.125], [0.375, 0.125]], atol=2e-4
        )
        self.assertAlmostEqual(float(w.sum()), 1.0, places=3)
        self.assertEqual(z[0, 0], 0.0)

    def test_near_surface_wins_independent_of_input_order(self):
        uv = np.array([[1.0, 2.0], [1.0, 2.0]], "f")
        for depths in ([3.0, 4.0], [4.0, 3.0]):
            z, w = pt.scatter(uv, np.array(depths, "f"), np.ones(2, "f"), (5, 5))
            self.assertLess(abs(z[2, 1] - 3), 0.03)
            self.assertLess(w[2, 1], 0.4)

    def test_clipping_does_not_wrap_or_fill_other_pixels(self):
        z, w = pt.scatter(
            np.array([[-0.5, 0.0], [4.0, 2.0]], "f"),
            np.ones(2, "f"),
            np.ones(2, "f"),
            (3, 4),
        )
        self.assertEqual(np.count_nonzero(z), 1)
        self.assertAlmostEqual(float(w[0, 0]), 0.5, places=4)
        self.assertEqual(float(w[:, -1].max()), 0.0)

    def test_empty_and_invalid_points(self):
        z, w = pt.scatter(
            np.empty((0, 2), "f"), np.zeros(0, "f"), np.zeros(0, "f"), (3, 4)
        )
        np.testing.assert_array_equal(z, 0)
        np.testing.assert_array_equal(w, 0)
        for d in (0.0, -1.0, np.nan, np.inf):
            with self.assertRaises(ValueError):
                pt.scatter(np.ones((1, 2), "f"), np.array([d]), np.ones(1), (3, 4))
        with self.assertRaises(ValueError):
            next(
                pt.variants(
                    3,
                    None,
                    dict.fromkeys(pt.TRAIN),
                    dict.fromkeys(pt.TRAIN + [3]),
                    None,
                    ["points-side"],
                )
            )

    def test_zero_support_preserves_a_textured_prior(self):
        p = np.random.default_rng(48).integers(0, 256, (22, 32, 3), dtype=np.uint8)
        support = np.zeros((2, 3, 22, 32), "f")
        evidence = pt.signals(
            p, support, np.ones((22, 32), "f"), np.ones((22, 32), "f"), np.zeros(2, "f")
        )
        self.assertEqual(evidence.shape, (22, 32, 96))
        np.testing.assert_array_equal(evidence, 0.0)

    def test_groups_use_exact_window_centres_and_support_thresholds(self):
        from audit_rays import point_groups

        mask = np.ones((370, 880), "f")
        mask[0, 0] = 0
        stereo = np.zeros((2, *mask.shape), "f")
        stereo[0, 0, 3] = 0.5
        points = np.zeros((4, *mask.shape), "f")
        points[3, 0, 2:] = 0.25
        group = point_groups(stereo, points, mask, (135, 65, 149, 76))
        np.testing.assert_array_equal(group, [[0, 1, 2, 3]])
