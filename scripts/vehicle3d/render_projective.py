"""Render a fixed 3D surface with view-dependent projective photographic textures.

This is captured radiance, not recovered physical albedo. Texture selection depends
only on 3D viewing direction and training photographs, never on target RGB pixels.
"""

import hashlib
import json
import os
from pathlib import Path

import bpy
import numpy as np
from bpy_extras.object_utils import world_to_camera_view
from mathutils import Matrix

OUT = Path(os.environ["VEHICLE3D_OUT"]).resolve()
request = json.loads((OUT / "projective-request.json").read_text())
data = np.load(request["mesh"])
cameras = json.loads(Path(request["cameras"]).read_text())
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
mesh = bpy.data.meshes.new("Perspective reconstructed surface")
mesh.from_pydata(data["vertices"].tolist(), [], data["faces"].tolist())
mesh.update()
obj = bpy.data.objects.new("Vehicle_Projective", mesh)
scene.collection.objects.link(obj)
for p in mesh.polygons:
    p.use_smooth = True
material = bpy.data.materials.new("Training-view projective radiance")
material.use_nodes = True
nodes = material.node_tree.nodes
links = material.node_tree.links
nodes.clear()
geometry = nodes.new("ShaderNodeNewGeometry")


def math_node(operation, a, b=None):
    node = nodes.new("ShaderNodeMath")
    node.operation = operation
    for socket, value in zip(node.inputs, (a, b)):
        if value is None:
            continue
        if hasattr(value, "node"):
            links.new(value, socket)
        else:
            socket.default_value = value
    return node.outputs[0]


def vector_node(operation, a, b):
    node = nodes.new("ShaderNodeVectorMath")
    node.operation = operation
    for socket, value in zip(node.inputs, (a, b)):
        if hasattr(value, "node"):
            links.new(value, socket)
        else:
            socket.default_value = value
    return (
        node.outputs["Value"] if operation == "DOT_PRODUCT" else node.outputs["Vector"]
    )


weight_sum = None
color_sum = None
direction_sum = None
# Camera-ray origin disambiguates near-coincident cameras (notably 4 and 5)
# without switching textures at a frame boundary.
camera_data = nodes.new("ShaderNodeCameraData")
view_offset = nodes.new("ShaderNodeVectorMath")
view_offset.operation = "SCALE"
links.new(geometry.outputs["Incoming"], view_offset.inputs[0])
links.new(camera_data.outputs["View Distance"], view_offset.inputs[3])
eye = vector_node("ADD", geometry.outputs["Position"], view_offset.outputs[0])
orbit = float(np.linalg.norm(cameras["1"]["center"]))
projectors = []
max_cosine = None
derived = request.get("derived", {})
# Native CPU textures already include the camera response and pixel integration.
sampling = (
    "Closest" if request.get("native_filter") and "receiver" in request else "Linear"
)
for frame in request["source_frames"] + list(derived):
    c = cameras[str(frame)]
    R = np.array(c["R"])
    t = np.array(c["t"])
    K = np.array(c["K"])
    name = "input.png" if frame == "input" else f"spin-{int(frame):02}.png"
    path = Path(request["texture_dir"]) / name
    if frame in derived:
        path = OUT / f"derived-{int(frame):02}.png"
        if hashlib.sha256(path.read_bytes()).hexdigest() != derived[frame]["sha256"]:
            raise ValueError("Derived projector does not match request")
    image = bpy.data.images.load(str(path))
    image.pack()
    x = math_node(
        "ADD",
        vector_node("DOT_PRODUCT", geometry.outputs["Position"], R[0]),
        float(t[0]),
    )
    y = math_node(
        "ADD",
        vector_node("DOT_PRODUCT", geometry.outputs["Position"], R[1]),
        float(t[1]),
    )
    z = math_node(
        "ADD",
        vector_node("DOT_PRODUCT", geometry.outputs["Position"], R[2]),
        float(t[2]),
    )
    u = math_node(
        "ADD",
        math_node(
            "MULTIPLY", math_node("DIVIDE", x, z), float(K[0, 0] / image.size[0])
        ),
        float(K[0, 2] / image.size[0]),
    )
    v = math_node(
        "SUBTRACT",
        1.0,
        math_node(
            "ADD",
            math_node(
                "MULTIPLY", math_node("DIVIDE", y, z), float(K[1, 1] / image.size[1])
            ),
            float(K[1, 2] / image.size[1]),
        ),
    )
    combine = nodes.new("ShaderNodeCombineXYZ")
    links.new(u, combine.inputs["X"])
    links.new(v, combine.inputs["Y"])
    texture = nodes.new("ShaderNodeTexImage")
    texture.image = image
    texture.extension = "CLIP"
    texture.interpolation = sampling if frame in derived else "Linear"
    links.new(combine.outputs[0], texture.inputs["Vector"])
    direction = vector_node("SUBTRACT", c["center"], geometry.outputs["Position"])
    normalization = nodes.new("ShaderNodeVectorMath")
    normalization.operation = "NORMALIZE"
    links.new(direction, normalization.inputs[0])
    cosine = vector_node(
        "DOT_PRODUCT", geometry.outputs["Incoming"], normalization.outputs[0]
    )
    # Normalize before exponentiation so oblique orbit views never underflow.
    if frame == "input":
        # The thumbnail nearly coincides with full-resolution view 35.
        # Restrict its influence to a narrow cone around its calibrated camera.
        cosine = math_node(
            "ADD", math_node("MULTIPLY", math_node("SUBTRACT", cosine, 1.0), 24.0), 1.0
        )
    projectors.append((frame, texture, cosine))
    max_cosine = (
        cosine if max_cosine is None else math_node("MAXIMUM", max_cosine, cosine)
    )

for frame, texture, cosine in projectors:
    log_weight = math_node(
        "MULTIPLY",
        math_node("SUBTRACT", cosine, max_cosine),
        float(request["weight_power"]),
    )
    direction_weight = math_node("POWER", 2.718281828, log_weight)
    if frame == "input":
        direction_weight = math_node(
            "MULTIPLY", direction_weight, float(request["input_confidence"])
        )
    separation = vector_node("SUBTRACT", eye, cameras[str(frame)]["center"])
    squared = vector_node("DOT_PRODUCT", separation, separation)
    direction_weight = math_node(
        "DIVIDE", direction_weight, math_node("ADD", squared, (orbit * 0.00025) ** 2)
    )
    direction_sum = (
        direction_weight
        if direction_sum is None
        else math_node("ADD", direction_sum, direction_weight)
    )
    weight = math_node("MULTIPLY", direction_weight, texture.outputs["Alpha"])
    weight_sum = weight if weight_sum is None else math_node("ADD", weight_sum, weight)
    scale = nodes.new("ShaderNodeVectorMath")
    scale.operation = "SCALE"
    links.new(texture.outputs["Color"], scale.inputs[0])
    links.new(weight, scale.inputs[3])
    color_sum = (
        scale.outputs[0]
        if color_sum is None
        else vector_node("ADD", color_sum, scale.outputs[0])
    )
denominator = math_node("MAXIMUM", weight_sum, 1e-12)
color = vector_node("DIVIDE", color_sum, denominator)
emission = nodes.new("ShaderNodeEmission")
links.new(color, emission.inputs["Color"])
opacity = math_node("DIVIDE", weight_sum, math_node("MAXIMUM", direction_sum, 1e-12))
transparent = nodes.new("ShaderNodeBsdfTransparent")
mix = nodes.new("ShaderNodeMixShader")
links.new(opacity, mix.inputs[0])
links.new(transparent.outputs[0], mix.inputs[1])
links.new(emission.outputs[0], mix.inputs[2])
output = nodes.new("ShaderNodeOutputMaterial")
links.new(mix.outputs[0], output.inputs["Surface"])
mesh.materials.append(material)
if "receiver" in request:
    floor = bpy.data.meshes.new("Studio floor")
    floor.from_pydata(request["receiver"], [], [(0, 1, 2, 3)])
    floor.update()
    receiver = bpy.data.objects.new("Projected contact shadow", floor)
    scene.collection.objects.link(receiver)
    floor.materials.append(material)
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 12
scene.cycles.pixel_filter_type = "BLACKMAN_HARRIS"
# The CPU pass projects already filtered textures at the native pixel pitch.
scene.cycles.filter_width = 0.30 if request.get("native_filter") else 0.65
if request.get("native_filter"):
    scene.render.dither_intensity = 0
scene.cycles.max_bounces = 0
scene.cycles.transparent_max_bounces = 64
scene.cycles.use_denoising = False
scene.render.film_transparent = True
scene.view_settings.view_transform = "Standard"
scene.view_settings.look = "None"
scene.view_settings.exposure = 0
scene.view_settings.gamma = 1
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGBA"
scene.render.resolution_percentage = 100
bpy.ops.object.camera_add()
camera = bpy.context.object
scene.camera = camera
camera.data.type = "PERSP"
camera.data.sensor_fit = "HORIZONTAL"
camera.data.sensor_width = 36
camera.data.clip_start = 0.001
camera.data.clip_end = 1000
checks = []
for frame in request["render_frames"]:
    c = cameras[str(frame)]
    K = np.array(c["K"])
    R = np.array(c["R"])
    t = np.array(c["t"])
    width, height = c.get("image_size", [1160, 652])
    transform = np.eye(4)
    transform[:3, :3] = R
    transform[:3, 3] = t
    camera.matrix_world = Matrix(
        (np.linalg.inv(transform) @ np.diag([1, -1, -1, 1])).tolist()
    )
    camera.data.lens = float(K[0, 0]) * 36 / width
    camera.data.shift_x = (width / 2 - K[0, 2]) / width
    camera.data.shift_y = (K[1, 2] - height / 2) / width
    scene.render.resolution_x = width
    scene.render.resolution_y = height
    bpy.context.view_layer.update()
    max_error = 0.0
    for index in range(0, len(mesh.vertices), max(1, len(mesh.vertices) // 20)):
        vertex = mesh.vertices[index]
        p = np.array(vertex.co)
        q = R @ p + t
        expected = K[:2, :2] @ (q[:2] / q[2]) + K[:2, 2]
        projected = world_to_camera_view(scene, camera, vertex.co)
        actual = np.array([projected.x * width, (1 - projected.y) * height])
        error = float(np.linalg.norm(actual - expected))
        if not np.isfinite(error):
            raise ValueError("Nonfinite camera projection")
        max_error = max(max_error, error)
    if max_error > 0.02:
        raise ValueError(f"Perspective camera projection mismatch: {max_error}")
    label = frame if frame == "input" else f"{frame:02}"
    file = OUT / f"frame-{label}.png"
    scene.render.filepath = str(file)
    bpy.ops.render.render(write_still=True)
    checks.append(
        {
            "frame": frame,
            "max_projection_error_px": max_error,
            "sha256": hashlib.sha256(file.read_bytes()).hexdigest(),
        }
    )
scene["method"] = (
    "All photographs used for display only"
    if request.get("showcase")
    else "Training-only perspective reconstruction with view-dependent photographic radiance"
)
scene["physical_albedo_recovered"] = False


def setup_review():
    """Save separately fitted inspection cameras without moving the audit views."""
    from mathutils import Vector

    margins = {}
    display = {}
    vertices = data["vertices"].astype(float)
    scene.frame_start = 1
    scene.frame_end = len(request["review"])
    scene.render.film_transparent = False
    world = bpy.data.worlds.new("White studio")
    world.use_nodes = True
    world.node_tree.nodes.get("Background").inputs["Color"].default_value = (1, 1, 1, 1)
    scene.world = world
    camera.name = "Native scoring camera"
    camera.hide_set(True)
    for number, (label, pose) in enumerate(request["review"].items(), 1):
        width, height = pose["image_size"]
        scene.render.resolution_x = width
        scene.render.resolution_y = height
        K = np.array(pose["K"])
        transform = np.eye(4)
        transform[:3, :3] = pose["R"]
        transform[:3, 3] = pose["t"]
        optics = bpy.data.cameras.new(f"Review {label}")
        optics.sensor_fit = "HORIZONTAL"
        optics.sensor_width = 36
        optics.lens = float(K[0, 0]) * 36 / width
        optics.shift_x = (width / 2 - K[0, 2]) / width
        optics.shift_y = (K[1, 2] - height / 2) / width
        optics.clip_start = 0.001
        optics.clip_end = 1000
        cam = bpy.data.objects.new(optics.name, optics)
        scene.collection.objects.link(cam)
        cam.matrix_world = Matrix(
            (np.linalg.inv(transform) @ np.diag([1, -1, -1, 1])).tolist()
        )
        cam.hide_set(True)
        display[label] = cam
        marker = scene.timeline_markers.new(f"View {label}", frame=number)
        marker.camera = cam
        bpy.context.view_layer.update()
        # Verify the actual Blender camera, including its focal length limits.
        corners = np.array([list(point) for point in optics.view_frame(scene=scene)])
        corners = corners[:, :2] / -corners[:, 2, None]
        view = np.array(cam.matrix_world.inverted())
        # Check the 3D transform without a BLAS call on a strided 3x3 slice.
        points = np.einsum("ij,nj->ni", view[:3, :3], vertices) + view[:3, 3]
        if not np.isfinite(points).all():
            raise ValueError(f"Invalid review coordinates for {label}")
        depth = -points[:, 2]
        if depth.min() <= optics.clip_start or depth.max() >= optics.clip_end:
            raise ValueError(f"Review camera {label} clips depth")
        uv = (points[:, :2] / depth[:, None] - corners.min(0)) / np.ptp(corners, axis=0)
        edges = np.r_[uv.min(0), 1 - uv.max(0)]
        if not np.isfinite(edges).all() or edges.min() < 0.099:
            raise ValueError(f"Review camera {label} clips the mesh: {edges}")
        margins[label] = edges.tolist()
    scene.frame_set(1)
    scene.camera = display["1"]
    for area in bpy.context.screen.areas:
        if area.type == "VIEW_3D":
            space = area.spaces.active
            space.region_3d.view_perspective = "CAMERA"
            space.region_3d.view_camera_zoom = 10
            space.region_3d.view_camera_offset = (0, 0)
            space.region_3d.view_location = Vector(vertices.mean(0))
            space.region_3d.view_distance = 2.6
            space.overlay.show_overlays = False
            space.shading.type = "RENDERED"
    bpy.ops.object.select_all(action="DESELECT")
    bpy.context.view_layer.objects.active = obj
    obj.select_set(True)
    scene.cycles.preview_samples = 12
    scene.cycles.use_preview_denoising = False
    scene.render.filepath = "//vehicle-preview.png"
    return margins


review_margins = setup_review() if request.get("review") else {}

bpy.ops.wm.save_as_mainfile(filepath=str(OUT / "projective.blend"))
(OUT / "projective-render-checks.json").write_text(
    json.dumps(
        {
            "checks": checks,
            "source_frames": request["source_frames"],
            "source_image_count": len(request["source_frames"]),
            "renderer": bpy.app.version_string,
            "device": scene.cycles.device,
            "filter_width": scene.cycles.filter_width,
            "dither": scene.render.dither_intensity,
            "derived_sampling": sampling,
            "receiver": request.get("receiver"),
            "derived": derived,
            "review_margins": review_margins,
            "review_vertices": len(mesh.vertices),
        },
        indent=2,
    )
)

if review_margins:
    for number in request.get("preview_numbers", (1, 5, 14, 37)):
        scene.frame_set(number)
        scene.render.filepath = str(OUT / f"review-{number:02}.png")
        bpy.ops.render.render(write_still=True)
