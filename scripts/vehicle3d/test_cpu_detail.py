"""Regression tests for the optional CPU residual fit."""

import unittest
from importlib.util import find_spec
from unittest.mock import patch

import numpy as np


@unittest.skipUnless(
    find_spec("cv2") and find_spec("torch"), "Motion dependencies required"
)
class DetailTests(unittest.TestCase):
    def test_split(self):
        from cpu_detail import TEST, TRAIN, calibrate, composite, examples, pair

        for f in TRAIN + TEST:
            ids = pair(f)
            self.assertTrue(set(ids).issubset(TRAIN))
            self.assertNotIn(f, ids)
        self.assertEqual(pair(36), [35, 1])
        train = dict.fromkeys(TRAIN)
        leaked = {**train, 30: None}
        for a, b in [(leaked, train), (train, leaked)]:
            with self.assertRaises(ValueError):
                calibrate(None, None, None, a, b)
        with self.assertRaises(ValueError):
            next(examples(12, None, None, None, None))
        with self.assertRaises(ValueError):
            composite(None, 21, None, None, None, leaked, None)
        self.assertEqual(composite(None, 21, None, None, None, train, None), {})

    def test_loss_and_alignment(self):
        import torch
        from cpu_detail import loss, translation

        img = np.random.default_rng(23).integers(0, 255, (148, 160, 3), dtype="uint8")
        np.testing.assert_allclose(
            translation(img, np.roll(img, 1, axis=1)), [1, 0], atol=0.05
        )
        np.testing.assert_array_equal(translation(img * 0, img), [0, 0])
        a = torch.tensor(img.mean(2), dtype=torch.float32)[None, None]
        self.assertAlmostEqual(float(loss(a, a)), 0, places=5)
        self.assertGreater(float(loss(a, a.roll(1, dims=3))), 0.1)

    def test_adaptive_weight(self):
        from cpu_detail import adaptive_weight

        a = np.full((20, 20), 0.55, "f")
        delta = np.full_like(a, 9)
        np.testing.assert_allclose(adaptive_weight(a, a, delta), a)
        np.testing.assert_allclose(adaptive_weight(a, delta, delta), 0.99)
        np.testing.assert_array_equal(adaptive_weight(0 * a, delta, delta), 0)

    def test_alignment_depends_on_height_and_vertical_shift(self):
        from cpu_detail import registration

        m = np.eye(3, 4)
        m[2, 0] = -0.99
        offset = np.array([0.0, -1.0])
        crop = np.s_[70:73, 140:145]
        z = np.array([[0.4] * 5, [0.7] * 5, [0.9] * 5])
        ray = np.ones((3, 5, 3))
        with (
            patch("cpu_detail.surface", return_value=(z, None)),
            patch("cpu_detail.rays", return_value=(np.zeros(3), ray)),
            patch("cpu_detail.motion", return_value=np.zeros((3, 5, 2))),
        ):
            adjusted, evidence = registration(ray, ray, offset, m, crop, None, None)
            np.testing.assert_allclose(adjusted[:, 0, 1], [-1.0, -0.5, 0.0])
            np.testing.assert_allclose(evidence["detail_local_px"], adjusted - offset)
        self.assertEqual(
            registration(ray, ray, offset * 0.3, m, crop, None, None)[1], {}
        )
        self.assertEqual(registration(ray, ray, offset, -m, crop, None, None)[1], {})

    def test_only_supported_pixels_change(self):
        import torch
        from cpu_detail import TRAIN, composite

        im = np.full((60, 80, 3), 80, "f")
        stats = np.zeros((5, 32, 40), "f")
        stats[4, 8:22, 2:10] = 1
        patch_data = (np.s_[5:37, 11:51], stats, im[5:37, 11:51].copy())
        with (
            patch("cpu_detail.stereo", return_value=patch_data),
            patch("cpu_detail.turning_pose", return_value=np.eye(3, 4)),
        ):
            data = composite(
                im,
                6,
                None,
                None,
                None,
                dict.fromkeys(TRAIN),
                lambda x: torch.ones_like(x[:, :1]),
            )
        self.assertEqual(np.count_nonzero(im[:, :, 0] != 80), 14 * 8)
        self.assertEqual(data["detail_sources"], [5, 7])
        self.assertLessEqual(data["detail_weight"].max(), 0.550001)


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class EvidenceTests(unittest.TestCase):
    def test_report_rejects_wrong_inputs(self):
        from cpu_bundle import TRAIN
        from publish_refinement import check_details

        data = {
            "detail_weight": np.full((16, 19), 0.4),
            "detail_sources": [14, 16],
            "detail_origin": [162, 75],
            "detail_offset": [0.1, -1.0],
        }
        check_details(data, 15, TRAIN)
        for key, bad in [
            ("detail_weight", np.ones((3, 2))),
            ("detail_sources", [15, 16]),
            ("detail_offset", [np.nan, 0]),
            ("detail_local_px", np.full((16, 19, 2), np.nan)),
            ("detail_local_px", np.zeros((16, 19, 3))),
            ("detail_origin", [1160, 0]),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: bad}, 15, TRAIN)
        del data["detail_offset"]
        with self.assertRaises(ValueError):
            check_details(data, 15, TRAIN)
