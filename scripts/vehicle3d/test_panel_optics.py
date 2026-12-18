"""Tests for the panel field, fixed split and window estimates."""

import tempfile
import unittest
from importlib.util import find_spec
from pathlib import Path

import numpy as np
from mesh_topology import panel_groups
from panel_report import layer_data, window_score
from PIL import Image


class DiagnosticTests(unittest.TestCase):
    def test_local_window_needs_context(self):
        a = Image.new("RGB", (24, 30), "navy")
        self.assertEqual(window_score(a, a, (6, 8, 18, 20)), 1)
        with self.assertRaises(ValueError):
            window_score(a, a, (4, 8, 18, 20))

    def test_inverted_layer_rejected(self):
        with tempfile.TemporaryDirectory() as d:
            f = Path(d) / "surface.npz"
            values = np.ones((5, 9), "f")
            np.savez(
                f,
                transmission=np.zeros((5, 9, 3)),
                reflection=values,
                glass_depth=2 * values,
                interior_depth=values,
                glass_weight=values,
            )
            with self.assertRaisesRegex(ValueError, "Invalid glass"):
                layer_data(f)

    def test_separate_mirror_and_door(self):
        xyz = np.array([[0.52, 0.95, 0.76], [0.46, 0.89, 0.38], [-0.9, -0.89, 0.4]])
        groups = panel_groups(xyz)
        for name, j in [("Mirror L", 0), ("Front door L", 1), ("Rear door R", 2)]:
            self.assertEqual(groups[name].tolist(), [j])


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class PanelTests(unittest.TestCase):
    def test_no_target_inputs(self):
        from panel_optics import apply

        with self.assertRaisesRegex(ValueError, "training"):
            apply(33, None, None, {31: None, 32: None, 33: None, 34: None}, None, None)

    def test_panel_ignores_mirror_landmarks(self):
        from cpu_body import panel, panel_profile

        pts = np.array([[0.51, 0.98, 0.74]] * 6)
        z, w = panel_profile(pts)
        np.testing.assert_array_equal(w, panel_profile(np.empty((0, 3)))[1])
        self.assertLess(
            panel(np.array([0.0]), np.array([0.97]), np.array([0.775]), z, w)[0], 0
        )
        self.assertGreater(
            panel(np.array([0.519]), np.array([0.933]), np.array([0.775]), z, w)[0], 0
        )

    def test_constant_exposure_reconstructs(self):
        from panel_optics import separate
        from part_geometry import grid

        uv = grid(4, 4, 16, 12)
        rays = np.dstack([uv, np.ones_like(uv[:, :, 0])])
        maps = [(rays, np.zeros(3, "f"))] * 4
        p = np.full((12, 16, 3), 60, "f")
        r, t, d, c = separate(
            maps, [np.full((60, 60, 3), 60, "uint8")] * 4, np.ones(p.shape[:2], "f"), p
        )
        np.testing.assert_allclose(t + r[:, :, None], p, atol=0.01)
        self.assertTrue((d > 1).all())
        self.assertTrue(((c > 0) & (c <= 1)).all())
