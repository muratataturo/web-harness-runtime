"""Controls for the non-neural CPU refinement pass."""

import unittest
from importlib.util import find_spec
from itertools import combinations

import numpy as np
from PIL import Image
from refine_photometric import TRAIN, verify_orbit


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class CpuTests(unittest.TestCase):
    def setUp(self):
        self.initial = np.r_[
            [2090, 12.1, 0.043, 0.45, 1.3275, 0.887, 0.003, 578, 245], np.full(24, 5.0)
        ]
        self.params = np.r_[self.initial, np.zeros(72)]

    def test_receiver_training_only(self):
        from cpu_bundle import projection
        from studio_floor import receiver

        cameras = {}
        for i in TRAIN:
            p = projection(i, self.params)
            p[:2] += 0.5 * p[2]
            cameras[str(i)] = {"K": np.eye(3), "R": p[:, :3], "t": p[:, 3]}
        floor = receiver(self.params, cameras)
        np.testing.assert_allclose(floor[:, 2], -0.345, atol=1e-9)
        np.testing.assert_allclose(floor.mean(0)[:2], 0, atol=1e-9)
        self.assertGreater(np.ptp(floor[:, 0]), 8)
        self.assertGreater(np.ptp(floor[:, 1]), 3)
        with self.assertRaisesRegex(ValueError, "Degenerate"):
            receiver(
                self.params,
                {str(i): dict(cameras["1"], R=np.zeros((3, 3))) for i in TRAIN},
            )

    def test_joint_update(self):
        from cpu_bundle import matrices, solve
        from part_geometry import LANDMARK_VIEWS, centers, project

        true = self.params.copy()
        true[9:33] += 0.08 * np.sin(np.arange(24))
        truth = matrices(true)
        # Triplets spanning each gap constrain shared structure and intrinsics.
        rng = np.random.default_rng(512)
        pairs = []
        for start in range(0, 24, 3):
            group = TRAIN[start : start + 3]
            points = rng.uniform([-1.7, -0.8, -0.15], [1.7, 0.8, 1], (12, 3))
            for f, g in combinations(group, 2):
                pairs.extend(
                    [
                        [f, g, *a, *b]
                        for a, b in zip(
                            project(truth[f], points),
                            project(truth[g], points),
                            strict=True,
                        )
                    ]
                )
        wheels = {f: project(truth[f], centers(true, f)) for f in LANDMARK_VIEWS}
        x, xyz, meta = solve(np.asarray(pairs), self.initial, wheels)
        self.assertEqual(len(xyz), 96)
        self.assertEqual(meta["observations"], 288)
        self.assertLess(meta["after"]["mean_px"], meta["before"]["mean_px"])
        self.assertLess(meta["after"]["wheel_mean_px"], meta["before"]["wheel_mean_px"])
        self.assertTrue((np.diff(meta["objective"]) < 0).all())
        self.assertTrue(np.isfinite(x).all())

    def test_held_out_photo_rejected(self):
        from cpu_body import carve, texture
        from cpu_bundle import matrices, tracks
        from cpu_surface import stereo

        with self.assertRaisesRegex(ValueError, "Non-training"):
            tracks(np.asarray([[2, 3, 1, 1, 1, 1]]), matrices(self.params))
        with self.assertRaisesRegex(ValueError, "silhouettes"):
            carve({21: None}, self.params)
        with self.assertRaisesRegex(ValueError, "rim views"):
            texture(self.params, {3: None}, 1, 1)
        with self.assertRaisesRegex(ValueError, "surface views"):
            stereo(21, self.params, {21: None}, None, None, None)

    def test_harmonic_reconstructs_even_component(self):
        from cpu_surface import harmonic

        angles = np.deg2rad([-20, -10, 10, 20])
        samples = np.broadcast_to(
            (105 + 35 * np.cos(angles))[:, None, None, None], (4, 10, 10, 3)
        ).astype("f")
        np.testing.assert_allclose(harmonic(samples), 140, atol=0.0001)

    def test_uniform_motion(self):
        from cpu_surface import motion

        a = np.full((24, 36, 3), 210, dtype="f")
        np.testing.assert_array_equal(motion(a, a), np.zeros((24, 36, 2)))

    def test_white_studio_and_bright_paint(self):
        from cpu_body import foreground

        a = np.full((80, 90, 3), 255, dtype="uint8")
        with self.assertRaisesRegex(ValueError, "silhouette"):
            foreground(Image.fromarray(a))
        a[15:65, 12:70] = [222, 237, 249]
        a[30:45, 30:45] = 255
        m = foreground(Image.fromarray(a))
        self.assertTrue(m[40, 40])
        self.assertFalse(m[5, 5])

    def test_rim_axis_signs(self):
        from cpu_body import wheel_xyz

        uv = np.zeros((2, 3, 2))
        for sign in (-1, 1):
            for axle in (-1, 1):
                points = wheel_xyz(sign, axle, self.params, uv, -0.016)
                self.assertAlmostEqual(points[0, 0, 0], axle * self.params[4])
                self.assertAlmostEqual(
                    points[0, 0, 1],
                    sign * (self.params[5] + axle * self.params[6] - 0.016),
                )

    def test_bundle_record_required(self):
        with self.assertRaisesRegex(ValueError, "bundle missing"):
            verify_orbit({}, None, {"3": {"prior_surface_sha256": "abc"}})
        with self.assertRaisesRegex(ValueError, "Invalid CPU bundle"):
            verify_orbit({"bundle": {"training_frames": TRAIN + [21]}}, None, {})

    def test_peak_requires_two_strong_opposite_slopes(self):
        from cpu_bundle import projection
        from cpu_capture import peak_pitch, turning_pose

        for samples in ([1, 2, 4, 5], [1, 1.2, 1.1, 1], [6, 5, 4, 3]):
            self.assertEqual(peak_pitch(samples), 0.0)
        self.assertAlmostEqual(peak_pitch([2, 3, 3, 2]), 2 / 3)
        self.assertAlmostEqual(peak_pitch([3, 2, 2, 3]), -2 / 3)
        np.testing.assert_array_equal(
            turning_pose(3, self.params), projection(3, self.params)
        )
        self.params[9:13] = [2, 3, 3, 2]
        self.assertFalse(
            np.allclose(turning_pose(3, self.params), projection(3, self.params))
        )

    def test_capture_rejects_extra_photo(self):
        from cpu_capture import jpeg_profile
        from cpu_mesh import contact_shadow, fit

        images = {i: None for i in TRAIN + [3]}
        with self.assertRaisesRegex(ValueError, "training JPEGs"):
            jpeg_profile(images)
        with self.assertRaisesRegex(ValueError, "training photos"):
            contact_shadow(images, self.params)
        with self.assertRaisesRegex(ValueError, "Training images"):
            fit(None, None, images, self.params)

    def test_jpeg_consistency(self):
        from pathlib import Path
        from tempfile import TemporaryDirectory

        from cpu_capture import camera_response, jpeg_profile

        with TemporaryDirectory() as d:
            im = Image.new("RGB", (17, 15), "white")
            p = Path(d) / "native.jpg"
            im.save(p, quality=80)
            files = dict.fromkeys(TRAIN, p)
            profile = jpeg_profile(files)
            rgb = np.asarray(im)
            np.testing.assert_array_equal(camera_response(rgb, profile), rgb)
            other = Path(d) / "other.jpg"
            im.save(other, quality=50)
            files[TRAIN[-1]] = other
            with self.assertRaisesRegex(ValueError, "Inconsistent JPEG"):
                jpeg_profile(files)

    def test_displacement_regularization(self):
        from cpu_mesh import deform, smooth_matrix

        points = np.array(
            [[0, 0.8, 0.45], [0.01, 0.8, 0.45], [0.01, 0.8, 0.46], [0, 0.8, 0.46]], "f"
        )
        triangles = np.array([[0, 1, 2], [2, 3, 0]])
        np.testing.assert_allclose(smooth_matrix(points, triangles) @ np.ones(4), 1)
        change = np.zeros_like(points)
        change[2, 2] = -0.08
        after = deform(points, triangles, change)

        def sides(v):
            a, b, c = v[triangles].transpose(1, 0, 2)
            return np.cross(b - a, c - a)

        self.assertTrue(((sides(after) * sides(points)).sum(1) > 0).all())
        self.assertTrue(np.any(after != points))


class TopologyTest(unittest.TestCase):
    def test_exact_weld_and_open_edge(self):
        from mesh_topology import weld_body

        pts = np.array([[0, 0, 0], [1, 0, 0], [0, 1, 0], [0, 0, 1], [0, 0, 0]], "f")
        faces = np.array([[4, 2, 1], [0, 1, 3], [0, 3, 2], [3, 1, 2], [0, 4, 1]])
        colors = np.arange(15).reshape(5, 3)
        v, t, c = weld_body(pts, faces, colors)
        np.testing.assert_array_equal(v, pts[:4])
        np.testing.assert_array_equal(c, colors[:4])
        self.assertEqual(t.shape, (4, 3))
        with self.assertRaisesRegex(ValueError, "Open"):
            weld_body(pts, faces[1:], colors)
