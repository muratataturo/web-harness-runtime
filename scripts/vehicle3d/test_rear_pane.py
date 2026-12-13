"""Check rear glazing projections independently of the vehicle cache."""

import unittest
from importlib.util import find_spec

import numpy as np
from publish_refinement import check_rear_pane
from refine_photometric import TRAIN


class EvidenceTests(unittest.TestCase):
    def test_sources_bounds_and_depths(self):
        data = {
            "rear_pane_origin": [450, 130],
            "rear_pane_sections_m": [-1.55, -1.3],
            "rear_pane_weight": np.full((20, 40), 0.85, "f"),
            "rear_pane_source": 16,
        }
        check_rear_pane(data, 12, TRAIN)
        check_rear_pane({**data, "rear_pane_source": 13}, 15, TRAIN)
        for change in [
            {"rear_pane_source": 12},
            {"rear_pane_origin": [1140, 130]},
            {"rear_pane_sections_m": [-1.55, -1.34]},
            {"rear_pane_weight": [[np.nan]]},
            {"rear_pane_weight": [[0.86]]},
            {"rear_pane_extra": True},
        ]:
            with self.subTest(change=next(iter(change))), self.assertRaises(ValueError):
                check_rear_pane({**data, **change}, 12, TRAIN)
        with self.assertRaises(ValueError):
            check_rear_pane(data, 9, TRAIN)
        with self.assertRaises(ValueError):
            check_rear_pane(data, 12, set(TRAIN) - {17})


@unittest.skipUnless(find_spec("cv2"), "OpenCV required")
class RearPaneTests(unittest.TestCase):
    def test_training_isolation(self):
        import rear_pane as rp

        for pair in rp.PAIRS:
            self.assertEqual(2, len(set(pair)))
            self.assertTrue(set(pair).issubset(TRAIN))
        with self.assertRaises(ValueError):
            rp.calibrate(None, dict.fromkeys([*TRAIN, 12]))
        with self.assertRaises(ValueError):
            rp.apply(None, 14, None, dict.fromkeys(TRAIN), None)
        with self.assertRaises(ValueError):
            rp.apply(None, 15, None, dict.fromkeys([*TRAIN, 15]), None)

    def test_omit_both_cameras_in_both_roles(self):
        from rear_pane import SECTIONS, select

        loss = np.repeat(np.arange(len(SECTIONS))[:, None], 2, axis=1)
        cases = {(11, 17): loss, (13, 14): loss[::-1], (14, 16): loss[::-1]}
        np.testing.assert_array_equal(select(cases), [0.1, 0.1])
        np.testing.assert_array_equal(select(cases, (13, 16)), [-1.9, -1.9])
        with self.assertRaises(ValueError):
            select(cases, (11, 14))

    def test_preserve_detail_and_replace_mean(self):
        from rear_pane import combine

        pattern = np.indices((48, 48)).sum(0) % 2 * 30.0
        detail = np.repeat(pattern[..., None], 3, axis=-1)
        result = combine(detail, np.full_like(detail, 90))
        np.testing.assert_allclose(result, detail + 75.0, atol=0.01)
        np.testing.assert_array_equal(combine(detail, detail), detail)

    def test_negative_depth_rejected(self):
        from rear_pane import section

        with self.assertRaises(ValueError):
            section(np.zeros(3), np.ones((5, 5, 3)), None, None, -1)
