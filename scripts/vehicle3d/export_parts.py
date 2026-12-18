"""Export a parts inspection scene and a separate fixed-colour audit model."""

import hashlib
import json
import os
import sys
from pathlib import Path

import bpy
import numpy as np
from mathutils import Vector

out = Path(os.environ["VEHICLE3D_OUT"])
cache = Path(os.environ["VEHICLE3D_CACHE"])
rig = json.loads((out / "component-rig.json").read_text())
geometry = rig.get("bundle", rig.get("orbit_fit", rig))
p = geometry["parameters"]
hull = out / "metric-hull.npz"
if hashlib.sha256(hull.read_bytes()).hexdigest() != rig["hull_sha256"]:
    raise ValueError("Stale component mesh")
data = np.load(hull)
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.name = "Component inspection | approximate"
scene["physical_accuracy_certified"] = False
scene.unit_settings.system = "METRIC"
scene.render.engine = "CYCLES"
scene.cycles.device = "CPU"
scene.cycles.samples = 48
scene.cycles.transparent_max_bounces = 32
scene.cycles.use_denoising = True
scene.world = bpy.data.worlds.new("Studio")
scene.world.use_nodes = True
scene.world.node_tree.nodes.get("Background").inputs[0].default_value = (
    0.34,
    0.43,
    0.53,
    1,
)


def material(name, rgb, opacity=1):
    m = bpy.data.materials.new(name)
    m.diffuse_color = (*rgb, opacity)
    m.use_nodes = True
    nodes = m.node_tree.nodes
    links = m.node_tree.links
    bsdf = nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*rgb, 1)
    if opacity < 1:
        mix = nodes.new("ShaderNodeMixShader")
        mix.inputs[0].default_value = opacity
        links.new(nodes.new("ShaderNodeBsdfTransparent").outputs[0], mix.inputs[1])
        links.new(bsdf.outputs[0], mix.inputs[2])
        links.new(mix.outputs[0], nodes.get("Material Output").inputs[0])
    return m


def mesh(name, verts, faces, mat):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    ob = bpy.data.objects.new(name, data)
    scene.collection.objects.link(ob)
    ob.data.materials.append(mat)
    return ob


def smooth(ob):
    for face in ob.data.polygons:
        face.use_smooth = True


vertices, faces = data["vertices"], data["faces"]
if "bundle" in rig:
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from mesh_topology import weld_body

    vertices, faces, body_paint = weld_body(vertices, faces, data["rgb"])

shell = mesh(
    f"{len(geometry['training_frames'])}-view visual hull",
    vertices.tolist(),
    faces.tolist(),
    material("Envelope", (0.025, 0.33, 0.65), 0.1),
)
smooth(shell)
if "panel_profile_m" in geometry:
    # Named editing regions on the welded surface keep the shell watertight.
    from mesh_topology import panel_groups

    for part, selection in panel_groups(vertices).items():
        shell.vertex_groups.new(name=part).add(selection.tolist(), 1.0, "REPLACE")
# Plane sections make the actual carved surface visible through the transparent skin.
shader = shell.data.materials[0].node_tree
separate = shader.nodes.new("ShaderNodeSeparateXYZ")
shader.links.new(
    shader.nodes.new("ShaderNodeNewGeometry").outputs["Position"], separate.inputs[0]
)


def op(kind, first, second=0.0):
    node = shader.nodes.new("ShaderNodeMath")
    node.operation = kind
    shader.links.new(first, node.inputs[0])
    if isinstance(second, float):
        node.inputs[1].default_value = second
    else:
        shader.links.new(second, node.inputs[1])
    return node.outputs[0]


sections = [
    op("LESS_THAN", op("FRACT", op("MULTIPLY", separate.outputs[i], freq)), 0.017)
    for i, freq in [(0, 5.0), (1, 5.0), (2, 7.0)]
]
lines = op("MAXIMUM", sections[0], op("MAXIMUM", sections[1], sections[2]))
factor = op("ADD", op("MULTIPLY", lines, 0.42), 0.042)
shader.links.new(
    factor, next(n for n in shader.nodes if n.type == "MIX_SHADER").inputs[0]
)
shell.visible_shadow = False
glass = material("Glazing bounds", (0.025, 0.28, 0.29), 0.78)
for name, face in zip(
    [
        "Front side L",
        "Rear side L",
        "Front side R",
        "Rear side R",
        "Windscreen",
        "Rear screen",
    ],
    rig["windows"],
    strict=True,
):
    mesh(name, face, [list(range(len(face)))], glass)

rubber = material("Nominal tire profile", (0.017, 0.021, 0.026))


def disk_material(f):
    path = cache / "references" / f"spin-{f:02}.jpg"
    index = rig["training_frames"].index(f)
    if hashlib.sha256(path.read_bytes()).hexdigest() != rig["training_sha256"][index]:
        raise ValueError("Rim texture changed")
    mat = material(f"Side photo {f}", (0.25, 0.25, 0.25))
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(str(path))
    tex.image.pack()
    mat.node_tree.links.new(
        tex.outputs[0], mat.node_tree.nodes.get("Principled BSDF").inputs["Base Color"]
    )
    return mat


def wheel(sign, axle, mat):
    name = ("Front" if axle == 1 else "Rear") + (" L" if sign > 0 else " R")
    y = sign * (p[5] + axle * p[6])
    x = p[4] * axle
    # Nominal 225/45 R19 cross-section. Shoulder profile is illustrative.
    r = 19 * 0.0254 / 2 + 0.225 * 0.45
    profile = [
        (0.244, 0),
        (0.26, 0.005),
        (0.305, 0.002),
        (r - 0.008, -0.01),
        (r, -0.028),
        (r, -0.195),
        (r - 0.008, -0.212),
        (0.305, -0.22),
        (0.244, -0.22),
    ]
    n = 96
    angles = np.arange(n) * 2 * np.pi / n
    verts = [
        (x + rad * np.cos(a), y + sign * offset, rad * np.sin(a))
        for rad, offset in profile
        for a in angles
    ]
    faces = []
    for i in range(len(profile)):
        for j in range(n):
            a, b = i * n, ((i + 1) % len(profile)) * n
            k = (j + 1) % n
            quad = [a + j, a + k, b + k, b + j]
            faces.append(quad if sign > 0 else quad[::-1])
    ob = mesh("Tire " + name, verts, faces, rubber)
    smooth(ob)
    if "bundle" in rig:
        model = geometry["rims"][name]
        path = out / model["file"]
        if hashlib.sha256(path.read_bytes()).hexdigest() != model["sha256"]:
            raise ValueError("Invalid baked wheel texture")
        mat = material("Rim atlas " + name, (0.22, 0.22, 0.22))
        tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
        tex.image = bpy.data.images.load(str(path))
        tex.image.pack()
        mat.node_tree.links.new(
            tex.outputs[0],
            mat.node_tree.nodes.get("Principled BSDF").inputs["Base Color"],
        )
        depths = model["offset_m"]
        pts = [(x, y + sign * depths[0], 0)]
        uv = [(0.5, 0.5)]
        faces = []
        for ring, offset in enumerate(depths):
            radius = min(0.253, 0.005 + 0.01 * ring)
            for j, a in enumerate(angles):
                dx, dz = radius * np.cos(a), radius * np.sin(a)
                pts.append((x + dx, y + sign * offset, dz))
                uv.append((0.5 + dx / 0.52, 0.5 + dz / 0.52))
                lo = 1 + ring * n + j
                hi = 1 + ring * n + (j + 1) % n
                face = [0, hi, lo] if not ring else [lo - n, hi - n, hi, lo]
                faces.append(face if sign > 0 else face[::-1])
        rim = mesh("Profiled rim " + name, pts, faces, mat)
        layer = rim.data.uv_layers.new()
        for loop in rim.data.loops:
            layer.data[loop.index].uv = uv[loop.vertex_index]
        smooth(rim)
        return
    # A textured disk is a plane of estimated visible rim colour, not CAD spokes.
    pts = np.array(
        [(x, y, 0)] + [(x + 0.253 * np.cos(a), y, 0.253 * np.sin(a)) for a in angles]
    )
    faces = [[0, (j + 1) % n + 1, j + 1] for j in range(n)]
    face = mesh(
        "Rim plane " + name,
        pts.tolist(),
        faces if sign > 0 else [f[::-1] for f in faces],
        mat,
    )
    layer = face.data.uv_layers.new()
    pitch = np.deg2rad(geometry["elevation_deg"]["5" if sign > 0 else "23"])
    X, Y, Z = pts.T
    depth = p[1] - sign * Y * np.cos(pitch) - (Z - p[3]) * np.sin(pitch)
    u = p[7] - sign * p[0] * (X + p[2]) / depth
    v = p[8] + p[0] * (sign * Y * np.sin(pitch) - (Z - p[3]) * np.cos(pitch)) / depth
    for loop in face.data.loops:
        i = loop.vertex_index
        layer.data[loop.index].uv = ((u[i] + 0.5) / 1160, 1 - (v[i] + 0.5) / 652)


for sign, f in [(1, 5), (-1, 23)]:
    mat = None if "bundle" in rig else disk_material(f)
    for axle in [1, -1]:
        wheel(sign, axle, mat)


def point(ob, position):
    ob.location = position
    ob.rotation_euler = (
        (Vector((0, 0, 0.4)) - ob.location).to_track_quat("-Z", "Y").to_euler()
    )


bpy.ops.mesh.primitive_plane_add(size=100, location=(0, 0, -0.345))
floor = bpy.context.object
floor.name = "Studio floor"
floor.data.materials.append(material("Slate", (0.008, 0.013, 0.025)))
for i, position in enumerate([(4, -4, 6), (-2, 4, 4), (-3, -3, 3)]):
    bpy.ops.object.light_add(type="AREA")
    light = bpy.context.object
    point(light, position)
    light.data.energy = ([400, 550, 270] if "bundle" in rig else [850, 1100, 450])[i]
    light.data.size = 5
bpy.ops.object.camera_add()
scene.camera = bpy.context.object
point(scene.camera, (4.8, -8.5, 2.12) if "bundle" in rig else (4.2, -8.5, 3.3))
scene.camera.data.type = "ORTHO"
scene.camera.data.ortho_scale = 5.75
scene.render.resolution_x = 1280
scene.render.resolution_y = 760
scene.render.resolution_percentage = 100
for area in bpy.context.screen.areas:
    if area.type == "VIEW_3D":
        space = area.spaces.active
        space.region_3d.view_perspective = "CAMERA"
        space.region_3d.view_distance = 4.5
        space.overlay.show_overlays = False
        space.shading.type = "RENDERED"
scene.render.filepath = "//components.png"
bpy.ops.wm.save_as_mainfile(filepath=str(out / "components.blend"))
bpy.ops.render.render(write_still=True)

if "bundle" in rig:
    # Independent single-mesh inspection, no view-dependent texture switching.
    for ob in scene.objects:
        if ob.type == "MESH" and ob.data.materials and ob.data.materials[0] == glass:
            ob.hide_set(True)
            ob.hide_render = True
    attr = shell.data.color_attributes.new(
        name="Paint", type="FLOAT_COLOR", domain="POINT"
    )
    rgb = body_paint.astype("f") / 255
    linear = np.where(rgb <= 0.04045, rgb / 12.92, ((rgb + 0.055) / 1.055) ** 2.4)
    attr.data.foreach_set("color", np.c_[linear, np.ones(len(rgb), dtype="f")].ravel())
    paint = material("Training-view colour bake", (0.2, 0.3, 0.4))
    nodes = paint.node_tree.nodes
    links = paint.node_tree.links
    node = nodes.new("ShaderNodeVertexColor")
    node.layer_name = attr.name

    def fixed_colour(mat, socket):
        # Colours already include the studio illumination in the training photos.
        tree = mat.node_tree
        emit = tree.nodes.new("ShaderNodeEmission")
        tree.links.new(socket, emit.inputs[0])
        tree.links.new(emit.outputs[0], tree.nodes.get("Material Output").inputs[0])

    fixed_colour(paint, node.outputs[0])
    shell.data.materials[0] = paint
    shell.visible_shadow = True
    for ob in scene.objects:
        if ob.name.startswith("Profiled rim "):
            mat = ob.active_material
            image = next(n for n in mat.node_tree.nodes if n.type == "TEX_IMAGE")
            fixed_colour(mat, image.outputs[0])

    # Keep the shaded sidewalls, with a matte rubber surface.
    tire = rubber.node_tree.nodes.get("Principled BSDF")
    tire.inputs["Roughness"].default_value = 0.85
    tire.inputs["Base Color"].default_value = (0.009, 0.009, 0.009, 1)
    tire.inputs["Specular IOR Level"].default_value = 0.035
    floor_path = out / "contact-shadow.png"
    if hashlib.sha256(floor_path.read_bytes()).hexdigest() != geometry["shadow_sha256"]:
        raise ValueError("Stale studio shadow")
    floor.location.z = geometry.get("floor_fit", {}).get("z_m", -0.345)
    floor.scale = (0.0641, 0.0361, 1)
    mat = floor.active_material
    tex = mat.node_tree.nodes.new("ShaderNodeTexImage")
    tex.image = bpy.data.images.load(str(floor_path))
    tex.image.pack()
    fixed_colour(mat, tex.outputs[0])
    scene.world.node_tree.nodes.get("Background").inputs[0].default_value = (1, 1, 1, 1)
    scene.view_settings.view_transform = "Standard"
    scene.cycles.use_denoising = False
    scene.cycles.samples = 16
    scene.cycles.filter_width = 1.1
    scene.name = "Fixed colour | calibrated studio"
    scene.render.filepath = "//bodywork.png"
    bpy.ops.wm.save_as_mainfile(filepath=str(out / "bodywork.blend"))
    bpy.ops.render.render(write_still=True)
