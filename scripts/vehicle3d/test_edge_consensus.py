import unittest

import edge_consensus as edge
import numpy as np
from publish_refinement import check_edges
from refine_photometric import TEST, TRAIN


class EdgeTests(unittest.TestCase):
    def test_sources(self):
        for f in TEST:
            ids = edge.sources(f)
            self.assertEqual(len(set(ids)), 3)
            self.assertTrue(set(ids).issubset(TRAIN))
        self.assertEqual(edge.sources(36), [35, 1, 28])
        for f in TRAIN:
            with self.assertRaises(ValueError):
                edge.sources(f)

    def test_unexpected_photo_or_depth(self):
        photos = dict.fromkeys(TRAIN)
        with self.assertRaises(ValueError):
            edge.apply(None, 3, None, photos | {3: None}, np.ones((432, 896)))
        with self.assertRaises(ValueError):
            edge.apply(None, 3, None, photos, np.full((432, 896), np.nan))

    def test_flat(self):
        p = np.full((60, 60, 3), 96, "f")
        np.testing.assert_allclose(edge.correction(p, p + 1), 0, atol=1e-5)

    def test_displaced_edge(self):
        p = np.full((60, 60, 3), 64, "f")
        p[:, 30:] = 190
        q = (p + np.roll(p, 1, axis=1)) * 0.5
        q[:, 0] = 64
        d = edge.correction(p, q)
        self.assertLess(np.mean(abs(p + d - q)), np.mean(abs(p - q)))

    def test_evidence(self):
        data = {
            "edge_sources": [2, 4, 25],
            "edge_delta": np.zeros((370, 880, 3), np.int8),
            "texture_delta": None,
        }
        check_edges(data, 3, TRAIN)
        for patch in [
            {"edge_sources": [2, 3, 25]},
            {"edge_delta": np.zeros(3)},
            {"edge_spare": 3},
        ]:
            with self.assertRaises(ValueError):
                check_edges(data | patch, 3, TRAIN)
        data["edge_delta"][0, 0, 0] = -128
        with self.assertRaises(ValueError):
            check_edges(data, 3, TRAIN)
