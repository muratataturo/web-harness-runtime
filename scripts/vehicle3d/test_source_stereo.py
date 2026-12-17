import unittest
from unittest.mock import patch

import numpy as np
import source_stereo as stereo
from adaptive_detail import CENTRES


class SourceStereoTests(unittest.TestCase):
    def test_sources_exclude_centre_and_all_test_photos(self):
        for f in [*CENTRES, *stereo.TEST]:
            pairs = stereo.pairs(f)
            self.assertEqual(pairs[0], pairs[1][::-1])
            self.assertEqual(pairs[2], pairs[3][::-1])
            photos = {i for pair in pairs for i in pair}
            self.assertEqual(len(photos), 4)
            self.assertTrue(photos <= set(stereo.TRAIN) - {f})
        self.assertEqual(stereo.pairs(36), [(34, 35), (35, 34), (1, 2), (2, 1)])

    def test_rejects_contaminated_or_incomplete_sets(self):
        train = dict.fromkeys(stereo.TRAIN)
        for photos, depths, i, j in (
            (train, train, 2, 2),
            (train, train, 3, 4),
            (train, train, 1, 3),
            (train | {3: None}, train, 1, 2),
            (train, {}, 1, 2),
        ):
            with self.assertRaises(ValueError):
                stereo.fit_pair(None, depths, photos, i, j)

    def test_apply_support_preserves_measurements(self):
        data = np.ones((4, 5, 7, 9), "f")
        vis = np.full((4, 7, 9), 0.64, "f")
        match = np.full_like(vis, 0.125)
        for mode, expected in zip(
            stereo.MODES,
            [
                0.64,
                0.25,
                0.8 * (0.18 + 0.82 * 0.25),
                0.8 * (0.18 + 0.82 * 0.25),
                0.25,
                0.8 * (0.18 + 0.82 * 0.25),
            ],
            strict=True,
        ):
            out = stereo.apply_support(data, vis, match, mode)
            np.testing.assert_allclose(out[:, 1], expected)
            np.testing.assert_array_equal(out[:, [0, 2, 3, 4]], 1)
        np.testing.assert_array_equal(data, 1)
        with self.assertRaises(ValueError):
            stereo.apply_support(data, vis, match, "bad")

    def scene(self, dz, trust):
        z = np.full((13, 18), 3, "f")
        front = np.full((110, 200), 3 + dz, "f")
        return z, {p: (front, np.full_like(front, trust)) for p in stereo.pairs(2)}

    @patch("source_stereo.projection", return_value=np.eye(3, 4))
    def test_without_texture_depth_stays_fixed(self, projection):
        z, paired = self.scene(0.055, 0.0)
        np.testing.assert_allclose(stereo.refine(2, None, z, paired), z)
        for vis, support in stereo.visibility(2, None, z, np.zeros(2, "f"), paired):
            np.testing.assert_allclose(support, 0.0)

    @patch("source_stereo.projection", return_value=np.eye(3, 4))
    def test_known_signed_depth_changes_and_support(self, projection):
        for dz in (-0.04, 0.04):
            z, paired = self.scene(dz, 0.8)
            step = stereo.refine(2, None, z, paired) - z
            np.testing.assert_allclose(step, dz, atol=0.006)
            self.assertLessEqual(np.max(abs(step)), 0.08)
            for vis, support in stereo.visibility(2, None, z, np.zeros(2, "f"), paired):
                np.testing.assert_allclose(
                    support, 0.8 / (1 + (0.04 / 0.055) ** 2), atol=1e-5
                )
                if dz < 0:
                    self.assertLess(vis.mean(), 1.0)
                else:
                    np.testing.assert_allclose(vis, 1.0, atol=1e-6)

    def test_recovers_textured_plane_from_known_disparity(self):
        # The second camera sees the plane translated left by 96 high-res pixels.
        target = 3.12
        disparity = 96
        cameras = [np.eye(3, 4), np.eye(3, 4)]
        cameras[1][0, 3] = -disparity * target / float(stereo.SCALE[0])
        photo = np.random.default_rng(151).integers(
            0, 256, (1114, 1980, 3), dtype=np.uint8
        )
        photos = dict.fromkeys(stereo.TRAIN)
        photos[1], photos[2] = photo, np.roll(photo, -disparity, axis=1)
        buffers = dict.fromkeys(stereo.TRAIN)
        buffers[1] = np.zeros((652, 1160), "f")
        buffers[1][stereo.REGION] = 3.0
        with patch("source_stereo.projection", side_effect=cameras):
            z, trust = stereo.fit_pair(None, buffers, photos, 1, 2)
        inside = (slice(90, 420), slice(180, 980))
        self.assertLess(np.quantile(abs(z[inside] - target), 0.95), 0.012)
        self.assertGreater(trust[inside].mean(), 0.5)
        np.testing.assert_array_equal(z[:70], 0.0)
        np.testing.assert_array_equal(trust[:70], 0.0)

    def test_second_iteration_uses_bounded_intermediate_and_total(self):
        import surface_registration as reg

        self.assertEqual(reg.FIT_AS["stereo-twice"], "stereo-refit")
        observed = []

        def fake_signals(p, *args):
            observed.append(p.copy())
            return np.ones((*p.shape[:2], reg.FEATURES), "f")

        weights = np.full(reg.FEATURES, 9 / reg.FEATURES, "f")
        patch_rgb = np.full((4, 8, 3), 250, "f")
        with patch.object(reg, "signals", side_effect=fake_signals):
            delta, proof = reg.correction(
                12, patch_rgb, (None,) * 4, "stereo-twice", weights
            )
        self.assertEqual(len(observed), 2)
        np.testing.assert_array_equal(observed[1], 255)
        np.testing.assert_array_equal(delta, 12)
        np.testing.assert_array_equal(proof["registration_delta"], 12)
