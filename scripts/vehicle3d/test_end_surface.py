"""End geometry and training-only source selection."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_details
from refine_photometric import TRAIN


class EvidenceTests(unittest.TestCase):
    def test_position_and_provenance(self):
        data = {
            "end_sources": [8, 10, 11, 13, 14, 16, 17, 19, 20],
            "end_texture": 20,
            "end_origin": [175, 112],
            "end_position_m": np.full((269, 461), -2.07),
            "end_weight": np.full((110, 75), 0.7),
        }
        check_details(data, 21, TRAIN)
        for key, changed in [
            ("end_texture", 21),
            ("end_sources", [*data["end_sources"][:-1], 21]),
            ("end_origin", [-1, 3]),
            ("end_weight", np.full((8, 8), 0.71)),
            ("end_position_m", np.full((269, 461), np.nan)),
            ("end_position_m", -data["end_position_m"]),
        ]:
            with self.subTest(key=key), self.assertRaises(ValueError):
                check_details({**data, key: changed}, 21, TRAIN)
        for f in (3, 6, 9, 20):
            with self.assertRaises(ValueError):
                check_details(data, f, TRAIN)

    @unittest.skipUnless(find_spec("cv2"), "OpenCV required")
    def test_outermost_point_and_empty_grid(self):
        from end_surface import prior

        pts = np.array([[2.05, 0.1, 0.55], [1.88, 0.1, 0.55], [-2, 0.1, 0.55]])
        for sign, expected in [(1, 2.05), (-1, -2)]:
            p = prior(pts, sign)
            self.assertEqual(p.shape, (269, 461, 3))
            np.testing.assert_allclose(p[..., 0], expected, atol=1e-5)
        with self.assertRaises(ValueError):
            prior(pts[:2], -1)

    @unittest.skipUnless(find_spec("cv2"), "OpenCV required")
    def test_omitted_views_only(self):
        from end_surface import apply

        good = dict.fromkeys(TRAIN)
        for f in (6, 9, 12, 15, 18, 24, 27, 30, 33, 36):
            self.assertEqual(apply(None, f, None, None, good), {})
        for f, photos in [(3, {**good, 3: None}), (2, good), (21, {})]:
            with self.assertRaises(ValueError):
                apply(None, f, None, None, photos)

    @unittest.skipUnless(find_spec("cv2"), "OpenCV required")
    def test_outward_normals(self):
        from surface_study import end_mesh

        for sign in (1, -1):
            p, faces = end_mesh(np.full((269, 461), 2.0 * sign), sign)
            a, b, c, _ = p[faces[0]]
            self.assertGreater(sign * np.cross(b - a, c - a)[0], 0)
            with self.assertRaises(ValueError):
                end_mesh(np.zeros((461, 269)), sign)
