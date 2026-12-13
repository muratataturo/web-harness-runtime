"""Validate the sources, rim geometry and audit record of the cockpit pass."""

import unittest
from importlib.util import find_spec

import numpy as np


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class CockpitTests(unittest.TestCase):
    def test_sources(self):
        from cockpit import MARKS, SOURCES, TRAIN, composite, fit_wheel

        self.assertEqual(set(SOURCES), {i for i, *_ in MARKS})
        self.assertTrue(set(SOURCES).issubset(TRAIN))
        photos = dict.fromkeys(TRAIN)
        leaked = {**photos, 21: None}
        with self.assertRaises(ValueError):
            fit_wheel(None, leaked)
        with self.assertRaises(ValueError):
            composite(None, 21, None, leaked, None)
        with self.assertRaises(ValueError):
            composite(None, 20, None, photos, None)
        self.assertEqual(composite(None, 24, None, photos, None), {})

    def test_rim_radius_and_plane(self):
        from cockpit import ring

        p = np.array([0.41, -0.35, 0.66, 0.174, 0.41, 0.013])
        points = ring(p, np.linspace(-1.5, 1.5, 31)) - p[:3]
        np.testing.assert_allclose(np.linalg.norm(points, axis=1), p[3])
        np.testing.assert_allclose(
            points @ [np.cos(p[4]), 0, -np.sin(p[4])], 0, atol=1e-12
        )

    def test_evidence(self):
        from cockpit import TRAIN
        from publish_refinement import check_details

        data = {
            "cockpit_sources": [19, 20, 22],
            "cockpit_origin": [565, 125],
            "cockpit_weight": np.full((28, 80), 0.5),
            "cockpit_wheel": [0.41, -0.35, 0.66, 0.174, 0.41, 0.013],
            "cockpit_display": [0.60, 0.03, 0.7],
        }
        check_details(data, 21, TRAIN)
        for key, value in [
            ("cockpit_sources", [19, 21, 22]),
            ("cockpit_sources", [19, 20, 23]),
            ("cockpit_display", [np.nan, 0, 1]),
            ("cockpit_wheel", [0.41, -0.35, 0.66, 0.54, 0.41, 0.013]),
            ("cockpit_origin", [1150, 200]),
            ("cockpit_weight", np.ones((28, 80))),
        ]:
            with self.assertRaises(ValueError):
                check_details({**data, key: value}, 21, TRAIN)
        with self.assertRaises(ValueError):
            check_details(data, 24, TRAIN)
        del data["cockpit_origin"]
        with self.assertRaises(ValueError):
            check_details(data, 21, TRAIN)
