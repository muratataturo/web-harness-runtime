import unittest

import numpy as np
import plane_support as planes
from depth_agreement import BracketingViews
from part_geometry import grid


class PlaneTests(unittest.TestCase):
    def setUp(self):
        h, w = 29, 41
        z = np.full((h, w), 8, "f")
        uv = grid(2, 2, w, h)
        ray = (np.dstack((uv, np.ones_like(z))), np.zeros(3, "f"))
        p = np.full((h, w, 3), 128, "f")
        images = np.full((2, 65, 90, 3), 128, "uint8")
        self.views = BracketingViews(
            [(p, p)], np.zeros((3, h, w), "int16"), np.zeros((3, 2), "f"), z, 0
        )
        self.args = (p, images, [ray, ray], z, self.views)

    def test_constant_colour_and_depth(self):
        detail, low, diff, depth = planes.neighbourhoods(*self.args)
        for delta in (detail, low, diff):
            np.testing.assert_array_equal(delta, 0)
        self.assertEqual(depth.shape, (10, 14))
        np.testing.assert_allclose(depth, 8, atol=3e-6)

    def test_strip_edges_and_camera_order(self):
        rng = np.random.default_rng(133)
        p, images, maps, z, views = self.args
        p[:] = rng.uniform(90, 160, p.shape)
        images[:] = rng.integers(80, 170, size=images.shape)
        maps[0] = (maps[0][0], np.array([15, 5, 0.3], "f"))
        z[:, 15:] += 0.3
        views.shifts_px[0] = (0.125, -0.36)
        expected = planes.neighbourhoods(*self.args, batch=14)
        self.assertTrue(np.any(expected[0]))
        for args in (self.args, (p, images[::-1], maps[::-1], z, views)):
            actual = planes.neighbourhoods(*args, batch=3)
            for a, b in zip(actual[:3], expected[:3], strict=True):
                np.testing.assert_allclose(a, b, atol=2e-6)
            # Accumulating 13 float32 depths can differ by a few ULPs on
            # different SIMD paths. Also check the stored depth in millimetres.
            a, b = actual[3], expected[3]
            np.testing.assert_array_max_ulp(a, b, maxulp=8)
            np.testing.assert_array_equal((1000 * a).round(), (1000 * b).round())

    def test_bad_depth_or_missing_camera(self):
        p, images, maps, z, v = self.args
        for bad in (z * 0, z * np.nan, z * 0.001, z.T):
            with self.assertRaises(ValueError):
                planes.neighbourhoods(p, images, maps, bad, v)
        with self.assertRaises(ValueError):
            planes.neighbourhoods(p, images[:1], maps, z, v)

    def test_agreement_preserves_texture(self):
        p = self.args[0]
        p[:, ::3] += 15
        self.views.pairs[:] = [(p, 255 - p)]
        np.testing.assert_allclose(planes.confidence(p, self.views), 0, atol=1.0e-5)
        self.views.pairs[:] = [(255 - p, 255 - p)]
        expected = planes.confidence(p, self.views)
        self.assertGreater(expected.mean(), 0.2)
        self.views.shifts_px[0, 0] = 1.5
        self.assertLess(planes.confidence(p, self.views).max(), 0.001)

    def test_tyre_projection(self):
        # Orthographic side camera at 150 pixels/m.
        m = np.array([[150, 0, 0, 580], [0, 0, -150, 320], [0, 0, 0, 1]], float)
        x = np.array([0, 0, 0, 0, 1.30, 0.8, 0])
        mask = planes.protect(m, x, 6)
        self.assertEqual(mask.shape, (370, 880))
        self.assertLess(abs(mask[250, 245]), 1e-5)
        self.assertLess(abs(mask[250, 635]), 1e-5)
        self.assertGreater(mask[250, 440], 0.999)
