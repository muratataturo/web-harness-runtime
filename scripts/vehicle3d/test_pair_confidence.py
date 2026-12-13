import unittest

import numpy as np
from pair_confidence import modulate, proposal, refine, registration
from PIL import Image
from publish_refinement import check_confidence
from visibility_pairs import coverage


class ConfidenceTests(unittest.TestCase):
    def test_identity_and_occlusion(self):
        image = np.full((32, 32, 3), 128, "f")
        side = np.zeros(image.shape[:2], "f")
        change = proposal(image, [(image, image)] * 3, side)
        result, data = refine(image, image, change, side, np.zeros((3, 2)))
        np.testing.assert_array_equal(result, image)
        self.assertEqual(data["confidence_trust"], 1)
        textured = image.copy()
        textured[:, ::2] += 40
        consistent = proposal(image, [(image + 4, image + 4)], side)
        hidden = proposal(image, [(image + 4, textured)], side)
        self.assertLess(np.abs(hidden).mean(), consistent.mean())
        np.testing.assert_array_equal(
            proposal(image, [(image + 4, image + 4)], side + 1), 0
        )

    def test_large_shift_protects_high_surfaces(self):
        y = np.zeros((32, 32), "f")
        changes = np.array([[0, 1.2], [0, 1.2], [0, 0]], "f")
        motion, trust = registration(changes)
        self.assertLess(trust, 0.01)
        gain = modulate(y, np.array([0, 0.95, 1.35])[:, None, None], motion, trust)
        self.assertLess(gain[2].mean(), gain[1].mean())
        self.assertLess(gain[1].mean(), gain[0].mean())
        changes[0] = 0
        self.assertEqual(registration(changes)[1], 1)

    def test_coverage_preserves_intermediate(self):
        paper = np.full((32, 32, 3), 255, "uint8")
        paper[16:24, 8:24] = 0
        mid = paper.copy()
        mid[8:24, 8:24] = 0
        mask = coverage(paper, Image.fromarray(paper), Image.fromarray(mid))
        self.assertTrue(mask[12, 12])
        self.assertFalse(mask[0, 0])

    def test_evidence(self):
        z = np.zeros((370, 880, 3), np.int8)
        data = {
            "pair_sources": [2, 4, 25],
            "pair_shift_px": np.zeros((3, 2)),
            "confidence_trust": 1.0,
            "confidence_delta": z,
            "confidence_local": z,
        }
        check_confidence(data)
        for update in [
            {"confidence_trust": np.nan},
            {"confidence_trust": 0.5},
            {"confidence_delta": z + 19},
            {"confidence_local": z - 13},
            {"confidence_unknown": True},
        ]:
            with self.assertRaises(ValueError):
                check_confidence(data | update)
        del data["confidence_trust"]
        with self.assertRaises(ValueError):
            check_confidence(data)
