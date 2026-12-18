"""Door geometry, weighting evidence and source provenance."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_details
from refine_photometric import TRAIN


class DoorTests(unittest.TestCase):
    def test_untrusted_projections(self):
        patch = {
            "door_weight": np.full((20, 20), 0.62),
            "door_sources": [16, 11],
            "door_origin": [100, 150],
            "door_relief_m": np.zeros((384, 983), "f"),
        }
        check_details(patch, 12, TRAIN)
        for name, value in [
            ("door_weight", np.ones((20, 20))),
            ("door_sources", [16, 12]),
            ("door_sources", [16, 13]),
            ("door_relief_m", np.full((384, 983), 0.046)),
            ("door_relief_m", np.zeros((10, 25))),
            ("door_origin", [-1, 100]),
        ]:
            with self.assertRaises(ValueError):
                check_details({**patch, name: value}, 12, TRAIN)
        del patch["door_relief_m"]
        with self.assertRaises(ValueError):
            check_details(patch, 12, TRAIN)
        check_details({**patch, "door_sources": [13]}, 15, TRAIN)


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class GeometryTests(unittest.TestCase):
    def test_photo_split(self):
        from door_surface import TEST, calibrate, sources

        self.assertEqual(
            {i: sources(i) for i in TEST if sources(i)},
            {12: [16, 11], 15: [13], 30: [34, 29], 33: [31]},
        )
        with self.assertRaises(ValueError):
            sources(14)
        with self.assertRaises(ValueError):
            calibrate(None, None, dict.fromkeys([*TRAIN, 6]))

    def test_grid(self):
        from door_surface import triangulate

        faces = triangulate((4, 5))
        self.assertEqual(faces.shape, (24, 3))
        self.assertEqual(set(faces.ravel()), set(range(20)))
        self.assertTrue((np.ptp(faces % 5, axis=1) == 1).all())
        self.assertTrue((np.ptp(faces // 5, axis=1) == 1).all())

    def test_clip_and_flat(self):
        from door_surface import OFFSETS, relief

        cost = np.zeros((len(OFFSETS), 10, 10), "f")
        self.assertLess(abs(relief(cost)).max(), 0.0011)
        for j in (0, -1):
            loss = cost.copy()
            loss[j] = -1
            np.testing.assert_allclose(
                relief(loss), np.sign(OFFSETS[j]) * 0.045, atol=1e-5
            )

    def test_no_faces_across_holes(self):
        from surface_study import quads

        pts = np.arange(48, dtype="f").reshape(4, 4, 3)
        mask = np.ones((4, 4), dtype=bool)
        mask[1, 1] = False
        v, faces = quads(pts, mask)
        self.assertEqual(faces.shape, (5, 4))
        self.assertEqual(set(faces.ravel()), set(range(len(v))))
        self.assertNotIn(pts[1, 1, 0], v[:, 0])
        with self.assertRaises(ValueError):
            quads(pts, mask & False)

    def test_study_rejects_excessive_relief(self):
        from unittest.mock import patch

        from surface_study import doors

        with patch("door_surface.initial", return_value=np.ones((12, 12, 3))):
            for offset in [
                np.ones((1, 1)),
                np.full((12, 12), np.nan),
                np.full((12, 12), 0.046),
            ]:
                with self.assertRaises(ValueError):
                    doors(None, None, offset)
