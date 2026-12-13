"""Check the training split, geometry and provenance of windshield layers."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class WindshieldTests(unittest.TestCase):
    def test_split(self):
        from windshield import CLEAR, SOURCES, TRAIN, composite

        self.assertTrue(set(SOURCES).issubset(TRAIN))
        for inputs in CLEAR.values():
            self.assertTrue(set(inputs).issubset(SOURCES))
        photos = dict.fromkeys(TRAIN)
        with self.assertRaises(ValueError):
            composite(None, 30, None, {**photos, 30: None})
        with self.assertRaises(ValueError):
            composite(None, 31, None, photos)
        self.assertEqual(composite(None, 21, None, photos), {})

    def test_project_line(self):
        from part_geometry import project
        from windshield import edge

        m = np.array([[10, 2, 0, 150], [0, 0, -20, 80], [1, 1, 0, 10]])
        z = np.linspace(0.81, 1.04, 8)
        for sign in (-1, 1):
            line = [0.52, 0.59, -1.83, -0.4]
            xyz = np.c_[0.52 - 1.83 * (z - 0.91), sign * (0.59 - 0.4 * (z - 0.91)), z]
            u, v = project(m, xyz).T
            np.testing.assert_allclose(edge(m, line, sign, v), u, atol=1e-10)

    def test_evidence(self):
        from publish_refinement import check_details
        from windshield import SOURCES, TRAIN

        data = {
            "windshield_origin": [400, 100],
            "windshield_weight": np.full((50, 210), 0.81),
            "windshield_sources": SOURCES,
            "windshield_wheel": [0.41, -0.35, 0.66, 0.174, 0.41, 0.013],
            "windshield_pillars": [
                [0.52, 0.59, -1.83, -0.4],
                [-0.16, 0.72, -0.17, -0.4],
            ],
        }
        check_details(data, 30, TRAIN)
        for key, value in [
            ("sources", (*SOURCES, 30)),
            ("origin", [1100, 120]),
            ("pillars", np.full((2, 4), np.nan)),
            ("weight", np.ones((50, 210))),
            ("wheel", np.zeros(6)),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, "windshield_" + key: value}, 30, TRAIN)
        with self.assertRaises(ValueError):
            check_details(data, 21, TRAIN)
        del data["windshield_origin"]
        with self.assertRaises(ValueError):
            check_details(data, 30, TRAIN)
