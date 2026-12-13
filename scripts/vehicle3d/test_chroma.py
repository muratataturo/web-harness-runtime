"""Chroma resampling, JPEG profile and archive checks."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_chroma


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class ChromaTests(unittest.TestCase):
    def setUp(self):
        self.image = np.full((652, 1160, 3), 120, "f")
        self.profile = ({1: [18] * 64}, 2)

    def test_grey_texture_and_solid_colour(self):
        from transfer_response import chroma

        self.image[100:220:2] = 143
        before = self.image.copy()
        chroma(self.image, {}, self.profile)
        np.testing.assert_allclose(before, self.image, atol=0.0001)
        self.image[:] = [50, 90, 140]
        before = self.image.copy()
        chroma(self.image, {}, self.profile)
        np.testing.assert_allclose(before, self.image, atol=0.0001)

    def test_colour_noise_is_limited_and_local(self):
        from transfer_response import TILE, chroma

        self.image[:, ::2, 0] += 60
        before = self.image.copy()
        info = chroma(self.image, {}, self.profile)
        check_chroma(info)
        delta = info["chroma_delta"]
        self.assertEqual(abs(delta).max(), 6)
        self.assertLess(self.image[TILE][..., 0].std(), before[TILE][..., 0].std())
        before[TILE] -= delta
        np.testing.assert_array_equal(before, self.image)
        with self.assertRaises(ValueError):
            chroma(self.image, info, self.profile)

    def test_reject_invalid_profile(self):
        from transfer_response import chroma

        for profile in [({}, 2), (self.profile[0], 1), ({1: [0] * 64}, 2)]:
            with self.assertRaises(ValueError):
                chroma(self.image, {}, profile)

    def test_reject_invalid_evidence(self):
        from transfer_response import chroma

        info = chroma(self.image, {}, self.profile)
        for key, value in [
            ("chroma_table", np.ones((8, 8)) * 2.5),
            ("chroma_sampling", 0),
            ("chroma_delta", np.full((432, 896, 3), np.nan)),
            ("chroma_delta", np.zeros((432, 896))),
            ("chroma_other", 2),
        ]:
            with self.assertRaises(ValueError):
                check_chroma({**info, key: value})
