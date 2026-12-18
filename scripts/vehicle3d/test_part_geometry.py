import unittest
from importlib.util import find_spec
from unittest.mock import patch

import numpy as np
from refine_photometric import TRAIN


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class PartTests(unittest.TestCase):
    params = (2232, 12.85, 0.045, 0.30, 1.3275, 0.88, 0.0025, 578, 260)

    def test_training_only(self):
        import part_geometry as pg

        self.assertEqual(len(pg.LANDMARK_VIEWS), 20)
        self.assertLessEqual(set(pg.LANDMARK_VIEWS), set(TRAIN))
        with self.assertRaisesRegex(ValueError, "training views"):
            pg.calibrate({21: np.zeros((652, 1160))})
        with self.assertRaisesRegex(ValueError, "training pair"):
            pg.refine(
                21, np.zeros((652, 1160, 3)), dict.fromkeys([20, 21]), self.params, {}
            )
        with self.assertRaisesRegex(ValueError, "calibration views"):
            pg.metric_hull({3: None}, self.params, {})

    def test_synthetic_wheel_fit_and_angles(self):
        import part_geometry as pg

        def landmark(images, f, j):
            pitch = 4 if pg.side(f) == 1 else 10
            matrix = pg.camera(f, self.params, pitch)
            return pg.project(matrix, pg.centers(self.params, f)[int(j < 0)])

        frames = dict.fromkeys(pg.LANDMARK_VIEWS, np.zeros((652, 1160), np.uint8))
        with patch.object(pg, "locate", side_effect=landmark):
            p, e, err = pg.calibrate(frames)
        self.assertLess(err.max(), 1e-5)
        self.assertEqual(set(e), set(range(1, 37)))
        self.assertAlmostEqual(e[36], 4)
        self.assertAlmostEqual(e[21], 10)
        np.testing.assert_allclose(p, self.params, atol=1e-5)

    def test_depth_holes_use_nearest_surface(self):
        from part_geometry import camera, hull_depth, project, rays

        matrix = camera(23, self.params, 10)
        pixels = np.float32([[310, 200], [820, 320]])
        eye, r = rays(matrix, pixels)
        points = eye + r * 12
        np.testing.assert_allclose(project(matrix, points), pixels, atol=1e-6)
        z = hull_depth(matrix, points)
        np.testing.assert_allclose(z, 12, atol=1e-5)
        with self.assertRaisesRegex(ValueError, "behind"):
            project(matrix, eye - r)

    def test_large_disagreements_do_not_replace_pixels(self):
        from part_geometry import fuse

        dark = np.zeros((320, 60, 3), np.uint8)
        light = np.full_like(dark, 255)
        np.testing.assert_array_equal(fuse(21, dark, light, light), dark)
        np.testing.assert_array_equal(fuse(12, light, light, light), light)
