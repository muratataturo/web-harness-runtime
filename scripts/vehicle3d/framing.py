"""View-independent coverage shell and fitted inspection cameras, in SfM units."""

import numpy as np
from scipy import ndimage
from skimage.measure import marching_cubes

from reconstruction import smooth_mesh


def coverage_shell(vertices, level=3.25):
    """Give projected alpha edges room to end before the visual hull does.

    This is a photographic support surface, not an estimate of body dimensions.
    Work in units of the hull's longest extent so the SfM scale cancels out.
    """
    step = np.ptp(vertices, axis=0).max() / 320
    origin = vertices.min(0) - 12 * step
    indices = np.rint((vertices - origin) / step).astype(int)
    surface = np.zeros(indices.max(0) + 13, bool)
    surface[tuple(indices.T)] = True
    solid = ndimage.binary_fill_holes(ndimage.binary_dilation(surface, iterations=2))
    distance = ndimage.distance_transform_edt(~solid)
    v, f, _, _ = marching_cubes(
        ndimage.gaussian_filter(distance, 1.2).astype("f"), level
    )
    v = smooth_mesh(origin + v * step, f)
    return v.astype("f"), f.astype("i")


def fit_camera(vertices, camera, width=1440, height=900, margin=0.10):
    """Recenter the full projected mesh with a safety margin on each edge."""
    if not 0 < margin < 0.5:
        raise ValueError("Expected margin in (0, 0.5)")
    points = vertices @ np.asarray(camera["R"]).T + camera["t"]
    if not np.isfinite(points).all() or np.min(points[:, 2]) <= 0:
        raise ValueError("Mesh behind camera")
    uv = points[:, :2] / points[:, 2, None]
    size = np.array([width, height])
    lo, hi = uv.min(0), uv.max(0)
    focal = float(np.min(size / (hi - lo)) * (1 - 2 * margin))
    cx, cy = size / 2 - focal * (lo + hi) / 2
    return dict(
        camera,
        K=[[focal, 0, float(cx)], [0, focal, float(cy)], [0, 0, 1]],
        image_size=size.tolist(),
    )


def texture_mask(image):
    """Preserve studio penumbra beyond the hard bbox used to fit geometry."""
    rgb = np.asarray(image.convert("RGB"))
    labels, n = ndimage.label(ndimage.binary_closing(rgb.min(2) < 251, iterations=2))
    if not n:
        raise ValueError("No projector foreground")
    sizes = np.bincount(labels.ravel())
    sizes[0] = 0
    return ndimage.binary_fill_holes(labels == sizes.argmax())


def prepare_projectors(request, stereo, output):
    """Make virtual projectors from stereo estimates, never from test photographs."""
    import json
    import hashlib
    from pathlib import Path
    from PIL import Image

    cameras = json.loads(Path(request["cameras"]).read_text())
    vertices, faces = coverage_shell(np.load(request["mesh"])["vertices"])
    mesh = output / "support.npz"
    np.savez_compressed(mesh, vertices=vertices, faces=faces)
    virtual = {}
    for f in range(3, 37, 3):
        with np.load(stereo / f"depth-{f:02}.npz") as layer:
            K, R, t = (layer[k] for k in ("K", "R", "t"))
        cameras[str(f)] = dict(
            K=K.tolist(),
            R=R.tolist(),
            t=t.tolist(),
            center=(-R.T @ t).tolist(),
            interpolated=True,
        )
        rgb = Image.open(stereo / f"frame-{f:02}.png").convert("RGBA")
        rgb.putalpha(Image.fromarray(texture_mask(rgb).astype(np.uint8) * 255))
        file = output / f"derived-{f:02}.png"
        rgb.save(file)
        virtual[str(f)] = dict(
            pair=[f - 1, f % 36 + 1],
            sha256=hashlib.sha256(file.read_bytes()).hexdigest(),
        )
    fitted = {
        str(frame): fit_camera(vertices, cameras[str(frame)]) for frame in range(1, 37)
    }
    fitted["input"] = fit_camera(vertices, cameras["input"])
    path = output / "projection-cameras.json"
    path.write_text(json.dumps(cameras, indent=2))
    return dict(
        request,
        mesh=str(mesh),
        cameras=str(path),
        derived=virtual,
        review=fitted,
        weight_power=512,
        input_confidence=36,
    )
