"""Check quantization support, direction, DC and provenance for transferred colours."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_codec


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class ResponseTests(unittest.TestCase):
    def setUp(self):
        self.image = np.full((652, 1160, 3), 110, "f")
        self.profile = ({0: [24] * 64}, 2)
        self.weight = np.zeros((370, 880), "f")
        self.weight[10:18, 20:28] = 1
        self.layers = {"reflected_weight": self.weight}
        self.patch = self.image[80:88, 160:168]
        self.patch[:, ::2] += 1

    def test_only_masked_block_and_only_weak_ac(self):
        from transfer_response import apply

        orig = self.image.copy()
        self.assertEqual(apply(self.image, {}, self.profile), {})
        np.testing.assert_array_equal(orig, self.image)
        self.image[80:88, 168:176] = self.patch
        self.weight[10:18, 28:36] = 1
        self.image[80:88, 168:176:2] += 85
        before = self.image.copy()
        info = apply(self.image, self.layers, self.profile)
        check_codec({**self.layers, **info})
        self.assertLess(self.patch.std(), 0.5)
        self.assertAlmostEqual(float(self.patch.mean()), 110.5, places=4)
        self.assertGreater(info["codec_gain"][2, 4], info["codec_gain"][2, 5])
        before[80:88, 160:176] = self.image[80:88, 160:176]
        np.testing.assert_array_equal(before, self.image)
        with self.assertRaises(ValueError):
            apply(self.image, {**self.layers, **info}, self.profile)

    def test_reject_unsupported_or_invalid_evidence(self):
        from transfer_response import apply

        info = apply(self.image, self.layers, self.profile)
        for bad in [
            {"codec_table": np.zeros((8, 8))},
            {"codec_gain": np.ones((54, 112)) * 0.2},
            {"codec_gain": np.full((54, 112), np.nan)},
            {"codec_extra": 1},
            {"reflected_weight": np.ones((2, 2))},
        ]:
            with self.assertRaises(ValueError):
                check_codec({**self.layers, **info, **bad})
        with self.assertRaises(ValueError):
            check_codec(info)
        with self.assertRaises(ValueError):
            apply(self.image, self.layers, ({0: [0] * 64}, 2))
