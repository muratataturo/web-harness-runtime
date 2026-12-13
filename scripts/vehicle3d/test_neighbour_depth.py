import unittest

import neighbour_depth as nd
import numpy as np
from audit_pairs import neighbours
from part_geometry import grid
from publish_refinement import check_neighbours
from refine_photometric import TRAIN


class NeighbourTests(unittest.TestCase):
    def test_split_and_depth(self):
        z = np.ones((432, 896), "f")
        photos = dict.fromkeys(TRAIN)
        for f, files, depth in (
            (2, photos, z),
            (3, photos | {3: None}, z),
            (3, photos, z * 0),
            (3, photos, z * np.nan),
        ):
            with self.assertRaises(ValueError):
                nd.apply(None, f, None, None, None, files, depth)
        with self.assertRaises(ValueError):
            neighbours(2, None, None, None, None, dict.fromkeys([35, 1, 2, 5]))

    def test_uniform_projection(self):
        z = np.full((24, 32), 10, "f")
        grid3 = np.dstack((grid(1, 1, 32, 24), np.ones_like(z)))
        maps = [(grid3, np.zeros(3, "f"))] * 4
        photos = np.full((4, 60, 84, 3), 60, "uint8")
        p = np.full((24, 32, 3), 60, "f")
        obs, shifts, mm = nd.project_pairs(p, photos, maps, z, z)
        # The even stride tests the two samples on either side of zero.
        np.testing.assert_array_equal(abs(mm), 10)
        np.testing.assert_array_equal(shifts, 0)
        np.testing.assert_array_equal(nd.guide(p, obs, shifts), 0)
        np.testing.assert_array_equal(nd.sharpen(p, p, p), 0)

    def test_only_near_colours_transfer(self):
        p = np.full((24, 32, 3), 128, "f")
        shifts = np.zeros((2, 2), "f")
        out = nd.guide(p, [(p + 5, p), (p, p + 5)], shifts)
        np.testing.assert_array_equal(out, 0)
        obs = [(p, p + 5), (p + 5, p)]
        out = nd.guide(p, obs, shifts)
        self.assertGreater(out.min(), 0)
        self.assertLess(nd.guide(p, obs, shifts + 2).max(), out.min())

    def test_texture_symmetry_and_bounds(self):
        p = np.full((48, 64, 3), 128, "f")
        p[:, ::2] += 5
        a, b = 2 * p - 128, 1.5 * p - 64
        d = nd.sharpen(p, a, b)
        self.assertTrue(np.isfinite(d).all())
        self.assertGreater(d.max(), 0)
        self.assertLessEqual(abs(d).max(), 10)
        np.testing.assert_allclose(d, nd.sharpen(p, b, a))

    def test_neighbour_audit(self):
        shape = (370, 880)
        data = {
            "neighbour_sources": [34, 35, 1, 2],
            "confidence_trust": 0.2,
            "neighbour_offset_mm": np.full((2, *shape), -10, np.int16),
            "neighbour_shift": np.zeros((2, 2)),
            "neighbour_trust": 1.0,
            "neighbour_delta": np.zeros((*shape, 3), np.int8),
            "neighbour_detail": np.zeros(shape, np.int8),
        }
        check_neighbours(data, 36, TRAIN)
        for change in [
            {"neighbour_sources": [35, 34, 1, 2]},
            {"neighbour_sources": [34, 36, 1, 2]},
            {"neighbour_offset_mm": np.zeros((2, *shape), np.int16)},
            {"neighbour_shift": np.full((2, 2), np.nan)},
            {"neighbour_trust": 0.0},
            {"neighbour_delta": np.full((*shape, 3), -128, np.int8)},
            {"neighbour_detail": np.full(shape, 11, np.int8)},
        ]:
            with self.assertRaises(ValueError):
                check_neighbours(data | change, 36, TRAIN)
