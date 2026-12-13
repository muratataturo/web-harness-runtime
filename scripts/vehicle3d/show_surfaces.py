"""Blender part of surface_study.py. Save as a new scene, never overwrite a measurement."""

import os
from pathlib import Path

import bpy
import numpy as np
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Vector

source = Path(bpy.data.filepath)
dest = source.parents[1] / "surface-study.blend"
if (
    source.name != "bodywork.blend"
    or dest.exists()
    or dest.with_suffix(".webp").exists()
):
    raise ValueError("Expected a new inspection scene")
scene = bpy.context.scene
scene.name = "Projection surfaces | separated for inspection"
scene["physical_accuracy_certified"] = False
scene["inspection_only"] = True
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 6
scene.cycles.use_denoising = True
panels = bpy.data.collections.new("Projection guides | Alt G to assemble")
scene.collection.children.link(panels)


def panel(name, points, faces, offset, color):
    data = bpy.data.meshes.new(name)
    data.from_pydata(points.tolist(), [], faces.tolist())
    data.update()
    if data.validate():
        raise ValueError("Invalid panel mesh")
    ob = bpy.data.objects.new(name, data)
    panels.objects.link(ob)
    ob.location = offset
    mat = bpy.data.materials.new(name)
    mat.use_nodes = True
    mat.diffuse_color = (*color, 1)
    bsdf = mat.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*color, 1)
    bsdf.inputs["Roughness"].default_value = 0.47
    bsdf.inputs["Metallic"].default_value = 0.28
    ob.data.materials.append(mat)
    ob.visible_shadow = False
    for poly in data.polygons:
        poly.use_smooth = True
    return ob


with np.load(os.environ["VEHICLE_PANELS"]) as arrays:
    roof = panel(
        "Roof | height envelope",
        arrays["roof"],
        arrays["roof_faces"],
        (0, 0, 1.35),
        (0.012, 0.145, 0.205),
    )
    for sign, side in [(1, "L"), (-1, "R")]:
        face = arrays["flank_faces"]
        panel(
            "Side relief | " + side,
            arrays["flank"] * [1, sign, 1],
            face[:, ::-sign],
            (0, sign * 1.43, 0),
            (0.49, 0.132, 0.018),
        )
        for end in ("front", "rear"):
            key = f"tire_{end}_{side}"
            if key in arrays:
                panel(
                    "Tire | " + end + " " + side,
                    arrays[key],
                    arrays[key + "_faces"],
                    (0, sign * 1.43, 0),
                    (0.024, 0.051, 0.102),
                )
    for name, sign in [("front", 1), ("rear", -1)]:
        key = "curve_" + name
        if key in arrays:
            panel(
                "Bumper envelope | " + name,
                arrays[key],
                arrays[key + "_faces"],
                (1.94 * sign, 0.44 * sign, 1.24),
                (0.35, 0.11, 0.48),
            )
        if name in arrays:
            panel(
                "End panel | " + name,
                arrays[name],
                arrays[name + "_faces"],
                (1.43 * sign, 0, 0),
                (0.078, 0.22, 0.105),
            )
bpy.ops.object.select_all(action="DESELECT")
for ob in panels.objects:
    ob.select_set(True)
bpy.context.view_layer.objects.active = roof
camera = scene.camera
center = Vector((0, 0, 0.87))
camera.location = center + Vector((6.5, -8.5, 5.1))
camera.rotation_euler = (center - camera.location).to_track_quat("-Z", "Y").to_euler()
camera.data.ortho_scale = 8.1
scene.render.resolution_x = 1280
scene.render.resolution_y = 920
scene.render.resolution_percentage = 100
scene.render.image_settings.file_format = "WEBP"
scene.render.image_settings.quality = 92
scene.render.filepath = "//surface-study.webp"
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        space = area.spaces.active
        space.shading.type = "SOLID"
        space.shading.color_type = "MATERIAL"
        space.overlay.show_overlays = False
        space.region_3d.view_perspective = "CAMERA"
bpy.context.view_layer.update()
if "Bumper envelope | front" in panels.objects:
    corners = [
        world_to_camera_view(scene, camera, ob.matrix_world @ Vector(corner))
        for ob in panels.objects
        for corner in ob.bound_box
    ]
    extent = max(max(abs(v.x - 0.5), abs(v.y - 0.5)) for v in corners)
    camera.data.ortho_scale *= max(1, extent / 0.45)
    bpy.context.view_layer.update()
for ob in scene.objects:
    if ob.type == "MESH" and not ob.hide_render and ob.name != "Studio floor":
        for corner in ob.bound_box:
            uv = world_to_camera_view(scene, camera, ob.matrix_world @ Vector(corner))
            if min(uv.x, uv.y, 1 - uv.x, 1 - uv.y) < 0.035 or uv.z <= 0:
                raise ValueError(f"Insufficient framing for {ob.name}")
bpy.ops.wm.save_as_mainfile(filepath=str(dest))
bpy.ops.render.render(write_still=True)
