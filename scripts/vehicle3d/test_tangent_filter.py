"""Directional texture filtering and held-out-view exclusion."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class TangentFilterTests(unittest.TestCase):
    def test_edge_tangents(self):
        from tangent_filter import tensor

        p = np.zeros((49, 49, 3), "f")
        p[:, 24:] = 240
        for image, expected in [(p, [0, 1]), (p.transpose(1, 0, 2), [1, 0])]:
            tangent, coherence, _ = tensor(image)
            self.assertGreater(coherence[24, 24], 0.98)
            np.testing.assert_allclose(abs(tangent[24, 24]), expected, atol=1e-6)

    def test_empty_bins_and_flat_fields(self):
        from tangent_filter import fit, restore, solve

        a = np.ones((32, 32, 3), "f") * 128
        coef = solve(fit(a, a))
        np.testing.assert_array_equal(coef, np.zeros((12, 7)))
        np.testing.assert_allclose(restore(a, np.ones((12, 7), "f")), 0, atol=1e-4)

    def test_reject_degraded_filter(self):
        from tangent_filter import apply

        p = np.zeros((4, 4, 3), "f")
        for scores in [(0.8, 0.8), (0.8, 0.7)]:
            apply(p, {"tangent_validation": scores})
            self.assertFalse(p.any())

    def test_evidence(self):
        from publish_refinement import check_details
        from refine_photometric import TRAIN

        record = {
            "tangent_frames": TRAIN[::4],
            "tangent_validation": np.array([0.93, 0.94]),
            "tangent_coefficients": np.zeros((12, 7)),
        }
        check_details(record, 3, TRAIN)
        for k, v in [
            ("tangent_frames", [3, *TRAIN[4::4]]),
            ("tangent_validation", np.array([0.5, np.nan])),
            ("tangent_coefficients", np.full((12, 7), 0.1)),
            ("tangent_coefficients", np.ones((7, 12))),
        ]:
            with self.assertRaises(ValueError):
                check_details({**record, k: v}, 3, TRAIN)
        del record["tangent_validation"]
        with self.assertRaises(ValueError):
            check_details(record, 3, TRAIN)
