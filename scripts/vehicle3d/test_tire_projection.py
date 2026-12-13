"""Validate far-wheel visibility, training provenance and tire geometry."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_details
from refine_photometric import TRAIN


class TireEvidenceTests(unittest.TestCase):
    def test_wrap_and_visibility(self):
        data = {
            "tire_inputs": [35, 1],
            "tire_exit_m": -0.11,
            "tire_weight_0": np.full((12, 32), 0.9),
            "tire_origin_0": [255, 345],
        }
        check_details(data, 36, TRAIN)
        for key, value in [
            ("tire_inputs", [35, 36]),
            ("tire_inputs", [35, 2]),
            ("tire_exit_m", -0.048),
            ("tire_exit_m", np.nan),
            ("tire_origin_0", [1140, 400]),
            ("tire_origin_0", [100, 90]),
            ("tire_weight_0", np.ones((5, 5))),
            ("tire_weight_0", np.zeros((5, 5))),
            ("tire_weight_1", np.full((8, 8), 0.75)),
        ]:
            with self.subTest(key=key), self.assertRaises(ValueError):
                check_details({**data, key: value}, 36, TRAIN)
        data["tire_inputs"] = [11, 13]
        with self.assertRaises(ValueError):
            check_details(data, 12, TRAIN)
        data.update(tire_weight_1=np.full((4, 5), 0.5), tire_origin_1=[336, 300])
        check_details(data, 12, TRAIN)


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class TireTests(unittest.TestCase):
    def test_section(self):
        from tire_projection import tire

        x = [0, 0, 0, 0, 1.33, 0.88, 0.001]
        a, b = [tire(x, -1, s) for s in (1, -1)]
        np.testing.assert_allclose(a, b * [1, -1, 1])
        np.testing.assert_allclose(a[:, 0], a[:, -1])
        self.assertAlmostEqual(np.ptp(a[..., 1]), 0.22)
        self.assertAlmostEqual(np.hypot(a[..., 0] + x[4], a[..., 2]).max(), 0.353)

    def test_split_and_side_view(self):
        from tire_projection import apply

        photos = dict.fromkeys(TRAIN)
        for i in (3, 6, 21, 24):
            self.assertEqual(apply(None, i, None, photos), {})
        with self.assertRaises(ValueError):
            apply(None, 12, None, {**photos, 12: None})
        with self.assertRaises(ValueError):
            apply(None, 11, None, photos)

    def test_obstructed_view(self):
        from unittest.mock import patch

        from tire_projection import apply

        with (
            patch("tire_projection.turning_pose", return_value=np.eye(3, 4)),
            patch("tire_projection.wheel_samples", return_value=(None, None)),
            patch("tire_projection.exit_height", return_value=-0.01),
        ):
            self.assertEqual(apply(None, 27, None, dict.fromkeys(TRAIN)), {})

    def test_inspection_tire_seam_and_normals(self):
        from surface_study import tire_mesh

        x = [0, 0, 0, 0, 1.33, 0.88, 0.001]
        for sign in (1, -1):
            points, quads = tire_mesh(x, 1, sign)
            self.assertEqual(len(quads), 52 * 241)
            self.assertTrue({0, 240, 241, 481} == set(quads[240]))
            a, b, c, _ = points[quads[0]]
            self.assertGreater(np.cross(b - a, c - a)[1] * sign, 0)
