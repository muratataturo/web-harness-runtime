import tempfile
import unittest
from hashlib import sha256
from importlib.util import find_spec
from pathlib import Path

import numpy as np
from refine_photometric import TRAIN, verify_orbit


class EvidenceTests(unittest.TestCase):
    def test_orbit_sources(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for folder in ["references", "high-res"]:
                (root / folder).mkdir()
                for i in TRAIN:
                    (root / folder / f"spin-{i:02}.jpg").write_bytes(bytes([i]))
            digests = [sha256(bytes([i])).hexdigest() for i in TRAIN]
            fit = dict(
                training_frames=TRAIN,
                training_sha256=digests,
                high_res_sha256=digests,
                elevation_deg=dict.fromkeys(map(str, TRAIN), 5),
            )
            meta = {"orbit_fit": fit}
            derived = {"3": {"surface_sha256": "abc"}}
            verify_orbit(meta, root, derived)
            with self.assertRaisesRegex(ValueError, "Incomplete"):
                verify_orbit(meta, root, {"3": {}})
            with self.assertRaisesRegex(ValueError, "Incomplete"):
                verify_orbit({}, root, derived)
            fit["elevation_deg"]["21"] = 1
            with self.assertRaisesRegex(ValueError, "camera split"):
                verify_orbit(meta, root, derived)
            del fit["elevation_deg"]["21"]
            (root / "high-res/spin-23.jpg").write_bytes(b"changed")
            with self.assertRaisesRegex(ValueError, "source hashes"):
                verify_orbit(meta, root, derived)


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class OrbitTests(unittest.TestCase):
    def setUp(self):
        self.params = np.r_[
            [2090, 12.1, 0.043, 0.45, 1.3275, 0.887, 0.003, 578, 245], np.full(24, 5.0)
        ]

    def test_reject_held_out(self):
        from orbit_refinement import align, fit, match

        with self.assertRaisesRegex(ValueError, "training photos"):
            match({3: None})
        with self.assertRaisesRegex(ValueError, "calibration frames"):
            fit(np.array([[3, 4, 0, 0, 1, 1]]), None, None, {})
        with self.assertRaisesRegex(ValueError, "training views"):
            align(21, None, {21: None}, None, None)

    def test_triangulation_and_wrap(self):
        from orbit_refinement import pose, triangulate
        from part_geometry import camera, project

        np.testing.assert_allclose(pose(36, self.params), camera(36, self.params, 5))
        points = np.array([[1.0, -0.5, 0.3], [-0.5, 0.8, 1.0], [0.2, 0.3, 0.4]])
        a, b = [pose(i, self.params) for i in (35, 1)]
        found = triangulate(
            *[np.broadcast_to(m, (len(points), 3, 4)) for m in (a, b)],
            project(a, points),
            project(b, points),
        )
        np.testing.assert_allclose(found, points, atol=1e-9)

    def test_depth_roundtrip(self):
        from orbit_refinement import depth_flow, pose, project_ray, rays_to
        from part_geometry import grid

        mapping = rays_to(
            pose(21, self.params), pose(22, self.params), grid(350, 240, 60, 30)
        )
        depth = np.full((30, 60), 11.5, "f")
        np.testing.assert_allclose(
            depth_flow(mapping, project_ray(mapping, depth)), depth, atol=1e-4
        )

    def test_glass_support(self):
        from glass_layers import panes
        from orbit_refinement import pose
        from part_geometry import grid

        for f in [3, 15, 21, 33]:
            z = panes(pose(f, self.params), grid(260, 85, 640, 162))
            visible = z[np.isfinite(z)]
            self.assertGreater(visible.size, 500)
            self.assertTrue(((visible > 9) & (visible < 15)).all())

    def test_global_drift_removed(self):
        from orbit_refinement import rectify

        rgb = np.random.default_rng(2).integers(0, 256, (60, 90, 3), dtype=np.uint8)
        pts = np.column_stack([np.arange(10, 30), np.arange(15, 35)])
        obs = np.tile([0.24, -1.57, 1.0], (6, len(pts), 1))
        np.testing.assert_array_equal(rectify(rgb, pts, obs), rgb)
