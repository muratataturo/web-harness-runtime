"""Verify visibility weighting, panel evidence and source isolation."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import FASCIA_VIEWS, check_details
from refine_photometric import TEST, TRAIN


class EvidenceTests(unittest.TestCase):
    def test_sources_bounds_and_moments(self):
        a = np.zeros((12, 18), "f")
        data = {
            "fascia_sources": [35, 1],
            "fascia_origin": [100, 120],
            "fascia_weight": a,
            "fascia_mix": a + 0.5,
            "fascia_shift_px": np.zeros(2),
            "fascia_offset_m": a,
            "fascia_spread_m": a,
        }
        check_details(data, 36, TRAIN)
        for change in [
            {"fascia_sources": [36, 1]},
            {"fascia_origin": [1144, 120]},
            {"fascia_mix": a + np.nan},
            {"fascia_weight": a + 0.45},
            {"fascia_shift_px": np.full(2, np.inf)},
            {"fascia_spread_m": a + 0.15},
            {"fascia_offset_m": a - 0.13},
            {"fascia_mix": a[1:]},
            {"fascia_extra": a},
        ]:
            with self.subTest(field=next(iter(change))), self.assertRaises(ValueError):
                check_details({**data, **change}, 36, TRAIN)
        with self.assertRaises(ValueError):
            check_details(data, 36, TRAIN[1:])


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class FasciaTests(unittest.TestCase):
    def test_training_and_omitted_views(self):
        from fascia_depth import apply, sources
        from novel_view import axis_distance

        self.assertEqual({f for f in TEST if abs(axis_distance(f)) <= 5}, FASCIA_VIEWS)
        for f in range(1, 37):
            if abs(axis_distance(f)) <= 5:
                pair = sources(f)
                self.assertTrue(set(pair) <= set(TRAIN))
                self.assertNotIn(f, pair)
                self.assertNotEqual(pair[0], pair[1])
            else:
                with self.assertRaises(ValueError):
                    sources(f)
        self.assertEqual(sources(36), [35, 1])
        self.assertEqual(sources(1), [35, 2])
        self.assertEqual(apply(None, 3, None, dict.fromkeys(TRAIN), None), {})
        with self.assertRaises(ValueError):
            apply(None, 9, None, dict.fromkeys(TRAIN + [9]), None)

    def test_area_and_folds(self):
        from fascia_depth import footprint
        from part_geometry import grid

        uv = grid(0, 0, 64, 64)
        for zoom, expected in [(1, 1), (0.25, 0.25), (-1, 0.025), (4, 2)]:
            a = footprint(uv * [zoom, 1])
            np.testing.assert_allclose(a[12:-12, 12:-12], expected, atol=1e-5)

    def test_flat_patch_is_preserved(self):
        from fascia_depth import correction, cost

        image = np.full((80, 96, 3), 70, "f")
        delta, w, shift = correction(image, np.ones(image.shape[:2], "f"), image)
        np.testing.assert_array_equal(delta, 0)
        np.testing.assert_array_equal(shift, 0)
        np.testing.assert_array_equal(cost(image, image), 0)
        self.assertTrue(np.isfinite(w).all())
