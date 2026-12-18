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

    def test_full_size_pair_is_training_only_even_across_wrap(self):
        from multiscale import pair_files

        files = [path.name for f in TEST for path in pair_files(Path("."), f)]
        self.assertCountEqual(files, [f"spin-{i:02}.jpg" for i in TRAIN])
        with self.assertRaises(ValueError):
            pair_files(Path("."), 2)

    def test_wrong_photo_in_manifest_is_rejected_before_download(self):
        import json
        from tempfile import TemporaryDirectory

        from multiscale import fetch_training

        with TemporaryDirectory() as directory:
            cache = Path(directory)
            paths = {"highRes": {"large": ["/spin-03.jpg"] * 36}}
            (cache / "spin.json").write_text(
                json.dumps({"colours": [{"key": "YBU", "imagePaths": paths}]})
            )
            with self.assertRaisesRegex(ValueError, "Unexpected training photo"):
                fetch_training(cache)

    def test_plate_preserves_letter_orientation_and_flank(self):
        from multiscale import protect_plate

        original = np.full((400, 680, 3), 255, np.uint8)
        original[40:360, 90:590] = [34, 72, 98]
        original[190:224, 226:292] = 221
        original[198:216, 236:241] = 25
        mirrored = original.copy()
        mirrored[190:224, 226:292] = original[190:224, 226:292][:, ::-1]
        mirrored[200, 560] = [1, 2, 3]
        corrected = protect_plate(mirrored, original, original)
        np.testing.assert_array_equal(
            corrected[190:224, 226:292], original[190:224, 226:292]
        )
        np.testing.assert_array_equal(corrected[200, 560], mirrored[200, 560])
        with self.assertRaisesRegex(ValueError, "plate"):
            protect_plate(original, np.full_like(original, 35), original)

    def test_inconsistent_motion_suppresses_color_transfer(self):
        from dense_motion import REGION
        from multiscale import aligned_color

        img = np.full((652, 1160, 3), 75, np.uint8)
        y, x = np.mgrid[REGION].astype("f")
        uv = np.stack([x, y], axis=-1)
        _, valid = aligned_color(img, img, lambda a, b: np.zeros_like(uv), uv)
        _, invalid = aligned_color(img, img, lambda a, b: np.full_like(uv, 12), uv)
        self.assertGreater(valid.min(), 0.99)
        self.assertLess(invalid.max(), 0.001)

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

    def test_feature_track_manifest_checks_all_observations(self):
        import hashlib
        from tempfile import TemporaryDirectory

        import feature_tracks as ft

        for f in TEST:
            self.assertLessEqual(set(ft.frames(f)), set(TRAIN))
        self.assertEqual(ft.frames(36), [34, 35, 1, 2])
        self.assertEqual(ft.frames(12), [10, 11, 13, 14, 16])
        self.assertEqual(ft.frames(30), [28, 29, 31, 32, 34])
        with self.assertRaises(ValueError):
            ft.frames(1)
        with TemporaryDirectory() as directory:
            cache = Path(directory)
            (cache / "high-res").mkdir()
            files = ft.files(cache, 12)
            for file in files:
                file.write_bytes(file.name.encode())
            row = {
                "track_frames": ft.frames(12),
                "track_sha256": [
                    hashlib.sha256(file.read_bytes()).hexdigest() for file in files
                ],
            }
            ft.verify(cache, 12, row, True)
            files[-1].write_bytes(b"changed")
            with self.assertRaisesRegex(ValueError, "track sources"):
                ft.verify(cache, 12, row, True)
            row["track_frames"][1] = 12
            with self.assertRaisesRegex(ValueError, "track sources"):
                ft.verify(cache, 12, row, True)

    def test_subpixel_fit_preserves_elevation_and_rejects_bad_tracks(self):
        from feature_tracks import displacement

        points = np.array(
            [(x, y) for x in range(10, 40, 4) for y in (16, 48)], dtype="f"
        )
        confidence = np.ones((4, len(points)), dtype="f")

        # An exact cubic trajectory, with a shared one-pixel elevation shift.
        def motion(t):
            return np.column_stack(
                [
                    np.full(len(points), 0.4 + 3 * t + 0.1 * t**3),
                    1 + (points[:, 1] - 32) / 32 + t,
                ]
            )

        tracks = [motion(t) for t in (-2, -1, 1, 2)]
        field = displacement(points, tracks, confidence, (64, 64), sigma=4)
        self.assertGreater(field[16, 22, 0], 0.25)
        self.assertLess(field[16, 22, 1], -0.3)
        self.assertGreater(field[48, 22, 1], 0.3)
        confidence[2] = 0
        np.testing.assert_array_equal(
            displacement(points, tracks, confidence, (64, 64)), 0
        )

    def test_tracking_rejects_wrong_split_and_leaves_flat_photo_alone(self):
        from feature_tracks import frames, refine

        image = np.full((652, 1160, 3), 128, np.uint8)
        photo = np.full((1114, 1980, 3), 128, np.uint8)
        photos = dict.fromkeys(frames(15), photo)
        np.testing.assert_array_equal(refine(15, image, photos, None), image)
        photos[15] = photo
        with self.assertRaisesRegex(ValueError, "training"):
            refine(15, image, photos, None)
