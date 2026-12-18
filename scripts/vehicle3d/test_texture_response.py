"""Synthetic tests for the training-only local luma model."""

import unittest
from importlib.util import find_spec
from unittest.mock import patch

import numpy as np
from publish_refinement import check_texture
from refine_photometric import TRAIN


def evidence():
    return {
        "texture_fit": [f for f in TRAIN if f not in TRAIN[::4]],
        "texture_check": TRAIN[::4],
        "texture_table": np.ones((8, 8), "f"),
        "texture_validation": np.tile([0.85, 0.86], (18, 1)),
        "texture_coefficients": np.zeros((63, 8), "f"),
        "texture_delta": np.ones((432, 896), "f"),
    }


class EvidenceTests(unittest.TestCase):
    def test_reject_bad_split_or_unsafe_residual(self):
        valid = evidence()
        check_texture(valid, TRAIN)
        for change in [
            {"texture_fit": TRAIN},
            {"texture_check": [3, 6, 9, 12, 15, 18]},
            {"texture_table": np.zeros((8, 8))},
            {"texture_coefficients": np.full((63, 8), np.nan)},
            {"texture_delta": valid["texture_delta"] * 8},
            {"texture_validation": valid["texture_validation"][:, ::-1]},
            {"texture_extra": 3},
        ]:
            with self.subTest(field=next(iter(change))), self.assertRaises(ValueError):
                check_texture({**valid, **change}, TRAIN)


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class TextureTests(unittest.TestCase):
    def test_uniform_and_bounded(self):
        import texture_response as tex

        v, group = tex.features(np.full((32, 32, 3), 64, "f"), np.ones((8, 8), "f"))
        np.testing.assert_allclose(v, 0, atol=1e-4)
        coef = np.ones((63, 8), "f")
        np.testing.assert_array_equal(tex.residual(v + 20, group, coef), 7)
        np.testing.assert_array_equal(tex.residual(v - 20, group, coef), -7)

    def test_failure_preserves_pixels_and_no_second_pass(self):
        import texture_response as tex

        data = evidence()
        data["texture_validation"] = data["texture_validation"][:, ::-1]
        image = np.random.default_rng(10).uniform(0, 255, (652, 1160, 3)).astype("f")
        original = image.copy()
        layers = tex.apply(image, {}, data)
        np.testing.assert_array_equal(original, image)
        check_texture(layers, TRAIN)
        with self.assertRaises(ValueError):
            tex.apply(image, layers, data)

    def test_synthetic_training_and_split(self):
        import texture_response as tex

        rng = np.random.default_rng(42)
        target = rng.uniform(20, 210, (42, 40, 3)).astype("f")
        p = target + rng.normal(0, 3, target.shape).astype("f")

        def run(ids):
            with patch.object(
                tex,
                "examples",
                lambda cache: ((f, p, target) for f in ids for _ in range(3)),
            ):
                return tex.fit(None, np.full((8, 8), 6, "f"))

        result = run(TRAIN)
        self.assertTrue(np.any(result["texture_coefficients"]))
        self.assertEqual(result["texture_validation"].shape, (18, 2))
        for ids in (TRAIN[:-1], TRAIN + [3]):
            with self.assertRaises(ValueError):
                run(ids)
