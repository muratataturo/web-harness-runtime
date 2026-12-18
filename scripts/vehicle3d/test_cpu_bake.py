"""Regression checks for depth visibility, the retry, and source isolation."""

import unittest
from importlib.util import find_spec
from unittest.mock import patch

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class BakeTests(unittest.TestCase):
    def test_nearest_face_and_perspective(self):
        from cpu_bake import raster

        # Both triangles project to the same three pixels, at different depths.
        near = np.array([[1, 1, 1], [10, 2, 2], [2, 10, 2]], "f")
        vertices = np.vstack([near * 2, near])
        pix, tri, w = raster(vertices, np.arange(6).reshape(2, 3), np.eye(3, 4))
        self.assertTrue((tri >= 3).all())
        self.assertEqual(len(pix), len(set(pix)))
        np.testing.assert_allclose(w.sum(1), 1, atol=1e-6)
        np.testing.assert_allclose(
            w[pix == 2 * 1160 + 2], [[2 / 3, 1 / 6, 1 / 6]], atol=1e-6
        )

    def test_shared_edge_only_once(self):
        from cpu_bake import raster

        quad = np.array([[0, 0, 1], [1, 0, 1], [0, 1, 1], [1, 1, 1]])
        pix, _, _ = raster(quad, np.array([[0, 1, 2], [1, 3, 2]]), np.eye(3, 4))
        self.assertEqual(sorted(pix), [0, 1, 1160, 1161])

    def test_plateau_alone_cannot_change_geometry(self):
        from cpu_bake import retry

        history = [18, 18.02]
        gap = ([0], np.array([-0.11]))
        self.assertFalse(retry(history, None))
        self.assertFalse(retry(history, ([0], np.array([-0.151]))))
        self.assertFalse(retry([18, 18.5], gap))
        self.assertTrue(retry(history, gap))

    def test_retry_rolls_back_a_worse_fit(self):
        from cpu_bake import bake

        v = np.array([[0, 0.8, -0.154], [1.5, 0.6, -0.1]], "f")
        base = np.full_like(v, 32)
        for score, accepted in [(17, False), (19, True)]:
            fits = [(base.copy(), [18, 18.01]), (2 * base, [17, score])]
            with (
                patch("cpu_bake.fit", side_effect=fits),
                patch(
                    "cpu_bake.profile", return_value=(np.array([0]), np.array([-0.11]))
                ),
            ):
                result, paint, report = bake(v, None, base, None, None)
            self.assertEqual(report["accepted"], accepted)
            self.assertAlmostEqual(result[0, 2], -0.11 if accepted else -0.154)
            np.testing.assert_array_equal(result[1], v[1])
            np.testing.assert_array_equal(paint, 2 * base if accepted else base)

    def test_reject_held_out_or_incomplete_inputs(self):
        from cpu_bake import fit, profile
        from oblique import apply
        from refine_photometric import TRAIN

        photos = dict.fromkeys([*TRAIN, 12])
        with self.assertRaises(ValueError):
            fit(None, None, None, None, photos)
        with self.assertRaises(ValueError):
            profile(photos, None)
        with self.assertRaises(ValueError):
            apply(12, None, None, None, None, dict.fromkeys([10, 11, 12, 13]), None)

    def test_oblique_correction_does_not_touch_broadside(self):
        from feature_tracks import frames
        from oblique import apply

        rgb = np.ones((2, 3, 3), "uint8")
        out, layers = apply(
            6, None, None, None, None, dict.fromkeys(frames(6)[:4]), rgb
        )
        self.assertIs(out, rgb)
        self.assertEqual(layers, {})


class ComparisonTests(unittest.TestCase):
    def test_local_deficit_respects_ssim_window_border(self):
        from compare_runs import scored_box

        roi = (10, 10, 100, 90)
        self.assertEqual(scored_box((0, 20, 99, 84), roi), (15, 20, 95, 84))
        with self.assertRaises(ValueError):
            scored_box((0, 0, 10, 10), roi)

    def test_changed_reference_rejected(self):
        import json
        from pathlib import Path
        from tempfile import TemporaryDirectory

        from compare_runs import read_scores

        with TemporaryDirectory() as tmp:
            path = Path(tmp)
            (path / "refinement-metrics.json").write_text(
                json.dumps({"rows": [{"frame": 3, "source_sha256": "wrong"}]})
            )
            (path / "spin-03.jpg").write_bytes(b"modified")
            with self.assertRaisesRegex(ValueError, "changed since scoring"):
                read_scores(path, path, {})

    def test_changed_pixels_bound_counts_overlapping_windows_once(self):
        from compare_runs import revision_bound

        changed = np.zeros((28, 29), bool)
        local = np.full((18, 19), 0.84)
        self.assertAlmostEqual(revision_bound(local, changed)["ceiling"], 0.84)
        changed[13, 13:15] = True
        info = revision_bound(local, changed)
        self.assertEqual(info["windows"], 11 * 12)
        self.assertAlmostEqual(info["ceiling"], 0.84 + 0.16 * 132 / local.size)
        self.assertAlmostEqual(info["outside_gap"], 0.95 - info["ceiling"])
        changed[:] = True
        self.assertEqual(revision_bound(local, changed)["outside_gap"], 0)
        with self.assertRaises(ValueError):
            revision_bound(local[:-1], changed)

    def test_nearby_window_mean(self):
        from compare_runs import nearby_window_mean, window_diagnostics
        from skimage.metrics import structural_similarity

        a = np.random.default_rng(4).integers(0, 256, (14, 15, 3), dtype="uint8")
        b = np.roll(a, (1, -1), axis=(0, 1))

        def score(r, s):
            return structural_similarity(
                r, s, channel_axis=2, gaussian_weights=True, use_sample_covariance=False
            )

        local = np.array(
            [
                [
                    score(a[y : y + 11, x : x + 11], b[y : y + 11, x : x + 11])
                    for x in range(5)
                ]
                for y in range(4)
            ]
        )
        expected = np.mean(
            [
                max(
                    score(a[y : y + 11, x : x + 11], b[v : v + 11, u : u + 11])
                    for v in range(max(0, y - 1), min(y + 2, 4))
                    for u in range(max(0, x - 1), min(x + 2, 5))
                )
                for y in range(4)
                for x in range(5)
            ]
        )
        self.assertAlmostEqual(nearby_window_mean(a, b, local), expected)
        total, parts = window_diagnostics(
            a, b, local, {"inside": (1, 0, 5, 3), "all": (0, 0, 5, 4)}
        )
        self.assertAlmostEqual(total, expected)
        self.assertAlmostEqual(parts["all"]["nearby_window_mean"], expected)
        self.assertAlmostEqual(parts["inside"]["nearby_window_mean"], 1.0)
        self.assertAlmostEqual(parts["inside"]["ssim"], local[:3, 1:].mean())
        self.assertLessEqual(parts["inside"]["affine_ceiling"], 1.0)
        with self.assertRaises(ValueError):
            window_diagnostics(a, b, local, {"outside": (-1, 0, 3, 2)})
        self.assertAlmostEqual(score(a, b), local.mean())
        self.assertLess(local.mean(), expected)
        self.assertLess(expected, 1)
        with self.assertRaises(ValueError):
            nearby_window_mean(a, b, local[:-1])

    def test_affine_ceiling(self):
        from compare_runs import affine_ceiling

        flat = np.array([0.0])
        v = np.array([0.01])
        self.assertAlmostEqual(affine_ceiling(flat, v, flat), 1)
        self.assertAlmostEqual(affine_ceiling(v, 4 * v, 2 * v), 1)
        for b, cov in [(flat, flat), (v, -v)]:
            self.assertAlmostEqual(affine_ceiling(v, b, cov), 0.0009 / 0.0109)
        gains = np.linspace(0, 4, 100001)
        ratios = (2 * gains * 0.003 + 0.0009) / (0.0109 + 0.01 * gains**2)
        self.assertAlmostEqual(affine_ceiling(v, v, 0.3 * v), ratios.max(), places=8)

    def test_change_grouped_before_threshold_crossing(self):
        from compare_runs import change_balance

        a = np.array([0.96, 0.95, 0.86, 0.92])
        b = np.array([0.93, 0.96, 0.89, 0.98])
        score = change_balance(b, a)
        self.assertEqual(score["previous_high_fraction"], 0.5)
        self.assertAlmostEqual(score["change_from_high"], -0.005)
        self.assertAlmostEqual(score["change_from_low"], 0.0225)
        for prev in (a, a * 0, a * 0 + 1):
            row = change_balance(b, prev)
            self.assertAlmostEqual(
                row["change_from_low"] + row["change_from_high"], (b - prev).mean()
            )
        with self.assertRaises(ValueError):
            change_balance(a, b * np.nan)

    def test_slow_progress_and_cancellation(self):
        from compare_runs import change_balance

        prev = np.array([0.90, 0.90])
        audit = change_balance(np.array([0.92, 0.881]), prev)
        self.assertAlmostEqual(audit["gain"], 0.01)
        self.assertAlmostEqual(audit["loss"], 0.0095)
        self.assertAlmostEqual(audit["gap_without_losses"], 0.04)
        self.assertTrue(audit["slow_progress"])
        self.assertFalse(change_balance(prev + 0.05, prev)["slow_progress"])
        self.assertFalse(change_balance(prev + 0.01, prev)["slow_progress"])
        with self.assertRaises(ValueError):
            change_balance(prev, prev[:1])

    def test_best_window_mean_is_diagnostic(self):
        from compare_runs import best_window_mean

        a = np.array([[0.8, 0.9], [0.7, 0.9]])
        b = np.array([[0.9, 0.8], [0.8, 0.7]])
        self.assertAlmostEqual(best_window_mean([a, b]), 0.875)
        self.assertAlmostEqual(best_window_mean([a, a]), a.mean())
        with self.assertRaises(ValueError):
            best_window_mean([a, b[:1]])
