import unittest
from unittest.mock import patch

import numpy as np
import visibility_pairs as vp
from edge_consensus import separation
from part_geometry import grid
from PIL import Image
from publish_refinement import check_edges, check_pairs
from refine_photometric import TRAIN


class VisibilityTests(unittest.TestCase):
    def test_no_foreign_photos(self):
        photos = dict.fromkeys(TRAIN)
        z = np.ones((432, 896))
        for i, d in [(3, photos | {3: None}), (2, photos)]:
            with self.assertRaises(ValueError):
                vp.apply(None, i, None, None, None, d, z)

    def test_separation(self):
        a = np.eye(3, 4)
        b = a.copy()
        b[2, :3] = [0, 1, 0]
        self.assertAlmostEqual(separation(a, b), 90)
        self.assertAlmostEqual(separation(b, b), 0)

    def test_uniform_pair_and_occlusion(self):
        y = np.full((20, 24, 3), 90, "f")
        uv = grid(2, 2, 24, 20)
        z = np.full(y.shape[:2], 12, "f")
        photos = np.full((3, 48, 56, 3), 90, "uint8")
        rays = (np.dstack((uv, np.ones_like(z))), np.zeros(3, "f"))
        with patch.object(vp, "OFFSETS", np.array([-0.1, 0, 0.1], "f")):
            _, dz, w = vp.search(y, photos, [rays] * 3, z, z)
            np.testing.assert_allclose(w, 1 / 3)
            np.testing.assert_allclose(dz, 0)
            photos[2] = 190
            _, _, w = vp.search(y, photos, [rays] * 3, z, z)
            self.assertGreater(w[0].min(), 0.99)
        delta, shift = vp.transfer(y, y, y, w[0])
        np.testing.assert_allclose(delta, 0, atol=1e-5)
        np.testing.assert_allclose(shift, 0)

    def test_motion(self):
        a = np.random.default_rng(3).integers(0, 255, (120, 240, 3), dtype="uint8")
        np.testing.assert_allclose(
            vp.displacement(a, np.roll(a, 2, axis=1)), [2, 0], atol=0.08
        )

    def test_side(self):
        p = np.array([[[0, 0, 0.4], [0, 0, 0.95], [2, 0, 0.4]]])
        paint = vp.paint_mask(p)[0]
        self.assertGreater(paint[0], 0.99)
        self.assertLess(paint[1:].max(), 0.01)

    def test_bright_boundary_is_retained(self):
        before = np.full((32, 32, 3), 255, "f")
        before[8:24, 5:21] = 100
        after = np.full_like(before, 255, dtype=np.uint8)
        after[8:24, 10:26] = 100
        mask = vp.coverage(before, Image.fromarray(after))
        self.assertTrue(mask[8:24, 5:26].all())
        self.assertFalse(mask[:7].any())
        self.assertFalse(mask[25:].any())

    def test_audit(self):
        shape = (3, 370, 880)
        data = {
            "pair_sources": [2, 4, 25],
            "edge_sources": [2, 4, 25],
            "edge_angle_deg": 2.5,
            "pair_offset_mm": np.zeros(shape, np.int16),
            "pair_weight": np.full(shape, 85, np.uint8),
            "pair_shift_px": np.zeros((3, 2)),
            "pair_delta": np.zeros((370, 880, 3), np.int8),
        }
        check_pairs(data)
        for change in [
            {"pair_sources": [2, 3, 25]},
            {"pair_shift_px": np.full((3, 2), np.nan)},
            {"pair_offset_mm": np.full(shape, 1, np.int16)},
            {"pair_weight": np.full(shape, 80, np.uint8)},
        ]:
            with self.assertRaises(ValueError):
                check_pairs(data | change)
        with self.assertRaises(ValueError):
            check_edges(data | {"edge_angle_deg": np.nan}, 3, TRAIN)
