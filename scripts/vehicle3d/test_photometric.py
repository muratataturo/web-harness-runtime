"""Protect camera prediction geometry and prevent training-only quality acceptance."""

import hashlib
import json
import tempfile
import unittest
from pathlib import Path

import numpy as np
from perspective_model import interpolate_cameras
from quality import passes
from refine_photometric import TEST, TRAIN, gate, verify_renders
from scipy.spatial.transform import Rotation


class PhotometricTests(unittest.TestCase):
    def test_clipping_includes_shadow_and_excludes_white(self):
        from PIL import Image
        from refine_photometric import clipped_projection

        projector = Image.new("RGBA", (4, 1))
        projector.putdata(
            [(240, 255, 255, 255), (241, 241, 241, 255), (0, 0, 0, 0), (0, 0, 0, 255)]
        )
        output = Image.new("RGBA", projector.size)
        output.putpixel((3, 0), (0, 0, 0, 1))
        self.assertEqual(clipped_projection(projector, output), 1)

    def test_camera_predictions_preserve_training_and_extrinsic_consistency(self):
        training = {}
        for frame, angle in [(1, 0), (4, 0.3), (19, 1.8), (34, 3.3)]:
            R = Rotation.from_rotvec([0, angle, 0]).as_matrix()
            t = np.array([frame / 100, 0.1, 3.0])
            training[frame] = dict(
                R=R.tolist(),
                t=t.tolist(),
                K=np.eye(3).tolist(),
                center=(-R.T @ t).tolist(),
            )
        predicted = interpolate_cameras(training)
        self.assertEqual(len(predicted), 36)
        for frame, original in training.items():
            self.assertIs(predicted[frame], original)
        for camera in predicted.values():
            R, t, C = (np.array(camera[key]) for key in ["R", "t", "center"])
            np.testing.assert_allclose(R @ C + t, 0, atol=1e-12)
            np.testing.assert_allclose(R @ R.T, np.eye(3), atol=1e-12)
        np.testing.assert_allclose(predicted[2]["t"], [0.02, 0.1, 3.0])

    def test_review_margin_is_based_on_all_vertices_and_never_moves_scoring_camera(
        self,
    ):
        from framing import fit_camera
        from perspective_model import project

        vertices = np.array(
            [[2.0, 0.0, 1.0], [2.0, 2.0, 0.0], [-1.0, 0.0, 1.0], [0.1, 3.0, -1.0]]
        )
        camera = dict(R=np.eye(3).tolist(), t=[0.5, 0.1, 4.0], K=np.eye(3).tolist())
        review = fit_camera(vertices, camera)
        uv, _ = project(vertices, review)
        normalized = uv / np.array(review["image_size"])
        self.assertGreaterEqual(normalized.min(), 0.1 - 1e-8)
        self.assertLessEqual(normalized.max(), 0.9 + 1e-8)
        np.testing.assert_allclose(normalized.min(0) + normalized.max(0), 1.0)
        self.assertEqual(camera["K"], np.eye(3).tolist())
        with self.assertRaises(ValueError):
            fit_camera(np.array([[0, 0, -5]]), camera)

    def test_thresholds_require_both_metrics(self):
        self.assertTrue(passes(dict(psnr_db=21.0, ssim=0.95)))
        self.assertFalse(passes(dict(psnr_db=23.8, ssim=0.949)))
        self.assertFalse(passes(dict(psnr_db=20.99, ssim=0.96)))
        self.assertFalse(passes(dict(psnr_db=17.872, ssim=0.714)))
        self.assertTrue(passes(dict(psnr_db=None, ssim=1.0, mse=0, perfect_match=True)))
        for psnr in [None, float("nan"), float("inf")]:
            with self.assertRaises(ValueError):
                passes(dict(psnr_db=psnr, ssim=1.0))

    def test_input_and_held_out_failures_are_distinct(self):
        for a, b, status in [
            (True, True, "accepted"),
            (False, True, "input-target-unmet"),
            (True, False, "novel-view-target-unmet"),
            (False, False, "both-targets-unmet"),
        ]:
            verdict = gate(
                dict(psnr_db=22, ssim=0.96 if a else 0.80),
                dict(pooled_psnr_db=22 if b else 18, mean_ssim=0.96),
                {f: dict(psnr_db=22 if b else 18, ssim=0.96) for f in TEST},
            )
            self.assertEqual(verdict["status"], status)
            self.assertEqual(verdict["accepted"], a and b)

    def test_strong_average_cannot_hide_one_missed_direction(self):
        good = dict(psnr_db=23.0, ssim=0.98)
        summary = dict(pooled_psnr_db=22.7, mean_ssim=0.977)
        views = dict.fromkeys(TEST, good)
        for missed in [dict(good, ssim=0.94999), dict(good, psnr_db=20.9999)]:
            views[36] = missed
            result = gate(good, summary, views)
            self.assertFalse(result["accepted"])
            self.assertEqual(result["views_passing"], 11)
            self.assertEqual(result["ssim_passing"] + result["psnr_passing"], 23)
            self.assertEqual(result["failed_frames"], [36])
        del views[36]
        with self.assertRaises(ValueError):
            gate(good, summary, views)

    def test_render_audit_detects_leaks_missing_views_and_stale_pixels(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)
            manifest = path / "projective-render-checks.json"
            rows = []
            for f in TEST + ["input"]:
                name = f if f == "input" else f"{f:02}"
                data = name.encode()
                (path / f"frame-{name}.png").write_bytes(data)
                rows.append(
                    dict(
                        frame=f,
                        max_projection_error_px=0.001,
                        sha256=hashlib.sha256(data).hexdigest(),
                    )
                )
            checks = dict(
                source_frames=TRAIN + ["input"], source_image_count=25, checks=rows
            )

            def check(**changes):
                manifest.write_text(json.dumps({**checks, **changes}))
                verify_renders(path)

            check()
            with self.assertRaises(ValueError):
                check(source_frames=TRAIN[:-1] + [3, "input"])
            with self.assertRaises(ValueError):
                check(checks=rows[:-1] + rows[:1])
            with self.assertRaises(ValueError):
                check(
                    checks=[dict(rows[0], max_projection_error_px=float("nan"))]
                    + rows[1:]
                )
            (path / "frame-03.png").write_bytes(b"changed")
            with self.assertRaises(ValueError):
                check()

    def test_review_camera_clipping_and_projector_provenance(self):
        with tempfile.TemporaryDirectory() as folder:
            directory = Path(folder)
            checks = dict(
                checks=[],
                source_frames=TRAIN + ["input"],
                source_image_count=25,
                derived={},
                review_margins={str(k): [0.1, 0.2, 0.1, 0.2] for k in range(1, 37)},
            )
            checks["review_margins"]["input"] = [0.1, 0.2, 0.1, 0.2]
            for f in TEST + ["input"]:
                name = "input" if f == "input" else f"{f:02}"
                digest = hashlib.sha256(name.encode()).hexdigest()
                (directory / f"frame-{name}.png").write_bytes(name.encode())
                checks["checks"].append(
                    dict(frame=f, sha256=digest, max_projection_error_px=0.001)
                )
                if f != "input":
                    (directory / f"derived-{name}.png").write_bytes(name.encode())
                    checks["derived"][str(f)] = dict(
                        pair=[f - 1, f % 36 + 1], sha256=digest
                    )

            def check():
                (directory / "projective-render-checks.json").write_text(
                    json.dumps(checks)
                )
                verify_renders(directory)

            check()
            checks["review_margins"]["13"][0] = -0.02
            with self.assertRaisesRegex(ValueError, "clipped"):
                check()
            checks["review_margins"]["13"][0] = 0.1
            checks["derived"]["36"]["pair"] = [35, 36]
            with self.assertRaisesRegex(ValueError, "projector"):
                check()

    def test_interpolator_uses_training_neighbors_and_checks_weights(self):
        try:
            from novel_view import interpolate, load_model, sources
        except ModuleNotFoundError as exc:
            if exc.name != "cv2":
                raise
            self.skipTest("Optional OpenCV dependency")

        for f in TEST:
            self.assertTrue(set(sources(f)).issubset(TRAIN))
            self.assertEqual(sources(f)[:2], [f - 1, f % 36 + 1])
        self.assertEqual(sources(36), [35, 1, 34, 2])
        self.assertEqual(sources(15), [14, 16, 13])
        self.assertEqual(sources(33), [32, 34, 31])
        with self.assertRaises(ValueError):
            sources(35)
        with self.assertRaisesRegex(ValueError, "hash"):
            load_model(Path(__file__))

        class Midpoint:
            def run(self, outputs, inputs):
                tensor = inputs["input"]
                self.shape = tensor.shape
                return [(tensor[:, :3] + tensor[:, 3:]) / 2]

        session = Midpoint()
        a = np.zeros((37, 93, 3), np.uint8)
        b = np.full_like(a, (20, 90, 110))
        y = interpolate(session, a, b)
        self.assertEqual(session.shape, (1, 6, 64, 128))
        np.testing.assert_array_equal(y, b // 2)

    def test_midpoint_composes_to_original_motion(self):
        try:
            from stereo_views import midpoint
        except ModuleNotFoundError as exc:
            if exc.name != "cv2":
                raise
            self.skipTest("Optional OpenCV dependency")
        left = dict(
            R=Rotation.from_rotvec([0.1, 0.35, 0.06]).as_matrix(),
            t=np.array([1.0, -0.2, 4]),
        )
        right = dict(
            R=Rotation.from_rotvec([-0.1, 0.6, 0.04]).as_matrix(),
            t=np.array([0.05, 0.2, 3.6]),
        )
        r, t = midpoint(left, right)
        step = r @ left["R"].T
        translation = t - step @ left["t"]
        np.testing.assert_allclose(step @ r, right["R"], atol=1e-12)
        np.testing.assert_allclose(step @ t + translation, right["t"], atol=1e-12)


if __name__ == "__main__":
    unittest.main()
