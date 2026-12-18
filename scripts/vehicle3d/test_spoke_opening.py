"""Only restore an opening when both training views see through the rim."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_opening
from refine_photometric import TRAIN


class EvidenceTests(unittest.TestCase):
    def test_wrong_sources_area_and_bounds(self):
        weight = np.zeros((88, 156), "f")
        weight[30:34, 50:66] = 1
        data = {
            "opening_sources": [8, 10],
            "recess_sources": [8, 10],
            "opening_origin": [770, 300],
            "opening_area": [56, 72],
            "opening_weight": weight,
            "opening_light": [220, 210],
        }
        check_opening(data, 9)
        with self.assertRaises(ValueError):
            check_opening(data, 18)
        for key, value in [
            ("opening_sources", [8, 9]),
            ("opening_origin", [1105, 290]),
            ("opening_area", [5, 123]),
            ("opening_area", [56, 84]),
            ("opening_weight", weight * 1.1),
            ("opening_light", [210, np.nan]),
        ]:
            with self.subTest(key=key), self.assertRaises(ValueError):
                check_opening({**data, key: value}, 9)


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class OpeningTests(unittest.TestCase):
    def test_missing_views_and_oblique_gate(self):
        from spoke_opening import apply

        photos = dict.fromkeys(TRAIN)
        for f in (12, 15, 30, 33):
            self.assertEqual(apply(None, f, None, photos, {"recess_weight": True}), {})
        with self.assertRaises(ValueError):
            apply(None, 9, None, {**photos, 9: None}, {})
        with self.assertRaises(ValueError):
            apply(None, 8, None, photos, {})
        self.assertEqual(apply(None, 27, None, photos, {}), {})

    def test_visible_component(self):
        from spoke_opening import component

        a = np.zeros((30, 30), "f")
        a[6:11, 14:22] = 240
        a[0:3, 0:4] = 246
        allowed = np.ones_like(a, bool)
        selected = component(a, allowed)
        self.assertEqual(selected.sum(), 40)
        allowed[:, 14:] = False
        self.assertIsNone(component(a, allowed))

    def test_disconnected_inputs(self):
        from spoke_opening import interpolate

        area = np.zeros((50, 50), bool)
        area[18:23, 12:22] = True
        self.assertIsNone(interpolate(area, np.roll(area, 16, axis=1)))

    def test_area_conservation(self):
        from spoke_opening import interpolate

        a = np.zeros((50, 50), bool)
        b = a.copy()
        a[18:23, 12:22] = True
        b[18:25, 13:24] = True
        val = interpolate(a, b)
        self.assertAlmostEqual(val.sum(), 63.5, delta=0.1)
        np.testing.assert_array_equal(val, interpolate(b, a))
        self.assertGreater(val[20, 17], 0.95)
        self.assertLess(val[2, 2], 0.001)
