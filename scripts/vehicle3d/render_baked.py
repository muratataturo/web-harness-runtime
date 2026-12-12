"""Render one unchanged baked mesh. Only camera and output path vary per frame."""

import hashlib
import json
import os
from pathlib import Path

import bpy
import numpy as np
from mathutils import Matrix

out = Path(os.environ["VEHICLE3D_OUT"])
views = json.loads((out / "poses.json").read_text())
model = Path(bpy.data.filepath)
scene = bpy.context.scene
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 16
scene.cycles.filter_width = 0.30
scene.render.dither_intensity = 0
scene.render.film_transparent = True
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.resolution_x = 1160
scene.render.resolution_y = 652
scene.render.resolution_percentage = 100
bpy.data.objects["Studio floor"].is_shadow_catcher = True
# Use a diffuse white studio sweep for the white background audit.
floor = bpy.data.objects["Studio floor"].active_material
surface = floor.node_tree.nodes.get("Principled BSDF")
surface.inputs["Base Color"].default_value = (0.85, 0.85, 0.85, 1)
surface.inputs["Roughness"].default_value = 1
surface.inputs["Specular IOR Level"].default_value = 0
camera = scene.camera
camera.data.type = "PERSP"
camera.data.sensor_fit = "HORIZONTAL"
camera.data.sensor_width = 36


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


evidence = dict(
    model=digest(model),
    poses=digest(out / "poses.json"),
    device=scene.cycles.device,
    frames={},
)
for label, view in views.items():
    transform = np.eye(4)
    transform[:3, :] = view["extrinsics"]
    camera.matrix_world = Matrix(
        (np.linalg.inv(transform) @ np.diag([1, -1, -1, 1])).tolist()
    )
    camera.data.lens = view["focal"] * 36 / 1160
    camera.data.shift_x = (580 - view["cx"]) / 1160
    camera.data.shift_y = (view["cy"] - 326) / 1160
    path = out / f"frame-{int(label):02}.png"
    scene.render.filepath = str(path)
    bpy.ops.render.render(write_still=True)
    evidence["frames"][label] = digest(path)
(out / "checks.json").write_text(json.dumps(evidence, indent=2) + "\n")
