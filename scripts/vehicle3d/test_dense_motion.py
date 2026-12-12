"""Exercise the motion pipeline without downloading weights or evaluation photos."""

import unittest
from importlib.util import find_spec
from pathlib import Path

import numpy as np
from refine_photometric import TEST, TRAIN


@unittest.skipUnless(find_spec("cv2"), "Optional OpenCV dependency")
class MotionTests(unittest.TestCase):
    def test_only_training_frames_and_landmarks(self):
        from dense_motion import CONTACT_FRAMES, inputs, load_flow, refine

        self.assertLessEqual(set(CONTACT_FRAMES), set(TRAIN))
        for f in TEST:
            self.assertLessEqual(set(inputs(f)), set(TRAIN))
            self.assertEqual(inputs(f)[:2], [f - 1, f % 36 + 1])
        self.assertEqual(inputs(15), [14, 16, 13])
        self.assertEqual(inputs(36), [35, 1, 34, 2])
        self.assertLessEqual(set(CONTACT_FRAMES), set(inputs(3)))
        with self.assertRaisesRegex(ValueError, "checkpoint"):
            load_flow(Path(__file__))
        with self.assertRaisesRegex(ValueError, "training"):
            refine(
                21,
                np.zeros((652, 1160, 3), np.uint8),
                dict.fromkeys([19, 20, 21, 22]),
                None,
            )

    def test_orbit_recovers_points_across_wrap(self):
        from dense_motion import contact

        def point(f):
            angle = np.deg2rad(10 * f)
            return [580 + 220 * np.cos(angle), 350 + 25 * np.sin(angle)]

        track = [(f, *point(f)) for f in (31, 34, 35, 1, 2, 4)]
        np.testing.assert_allclose(contact(track, 36), point(36), atol=1e-8)

    def test_zero_motion_and_flat_regions_are_stable(self):
        from dense_motion import REGION, four_view_drift

        image = np.full((652, 1160, 3), 255, np.uint8)
        image[150:410, 310:810] = [28, 74, 112]
        y, x = np.mgrid[:652, :1160].astype("f")
        grid = np.stack([x, y], -1)[REGION]

        def stationary(a, b):
            return np.zeros_like(grid)

        np.testing.assert_array_equal(
            four_view_drift(image, [image] * 4, stationary, grid), image
        )

    def test_completion_requires_depth_support_and_preserves_body(self):
        from dense_motion import complete_edges

        image = np.full((80, 140, 3), 255, np.uint8)
        image[20:60, 40:100] = [28, 74, 112]
        white = np.full_like(image, 255)
        np.testing.assert_array_equal(complete_edges(image, image, white), image)
        result = complete_edges(image, image, np.zeros_like(image))
        np.testing.assert_array_equal(result[20:60, 40:100], image[20:60, 40:100])
        np.testing.assert_array_equal(result[:10], image[:10])
        self.assertLess(result[19, 70, 0], 255)
