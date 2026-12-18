import base64
import io
import json
import tempfile
import unittest
from pathlib import Path

import numpy as np
from depth_report import build, pack
from PIL import Image
from refine_photometric import TEST


class DepthReportTests(unittest.TestCase):
    def test_lossless_signed_channels(self):
        dz = np.array([[-80, 0, 80], [1, -1, 17]], dtype=np.int8)
        delta = np.array([[10, -10, 0], [1, -1, 4]], dtype=np.int8)
        data = base64.b64decode(pack(dz, delta))
        with Image.open(io.BytesIO(data)) as image:
            decoded = np.array(image, dtype=int)
        np.testing.assert_array_equal(decoded[..., 0] - 80, dz)
        np.testing.assert_array_equal(decoded[..., 1] - 10, delta)

    def test_reject_incomplete_or_stale_data(self):
        with tempfile.TemporaryDirectory() as name:
            root = Path(name)
            (root / "render").mkdir()
            (root / "stereo").mkdir()
            (root / "render/projective-request.json").write_text(
                json.dumps({"derived": {str(TEST[0]): {"surface_sha256": "wrong"}}})
            )
            metrics = root / "render/refinement-metrics.json"
            metrics.write_text('{"rows":[]}')
            with self.assertRaisesRegex(ValueError, "twelve"):
                build(root)
            metrics.write_text(json.dumps({"rows": [{"frame": i} for i in TEST]}))
            (root / f"stereo/surface-{TEST[0]:02}.npz").write_bytes(b"updated")
            with self.assertRaisesRegex(ValueError, "changed"):
                build(root)
            self.assertFalse((root / "depth.html").exists())
