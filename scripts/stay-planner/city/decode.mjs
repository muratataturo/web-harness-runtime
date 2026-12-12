import { readFileSync } from "node:fs";
import { axes } from "./regions.js";
import vm from "node:vm";
const draco = "node_modules/three/examples/jsm/libs/draco/gltf/";
const init = vm.runInNewContext(
  readFileSync(draco + "draco_wasm_wrapper.js", "utf8") + ";DracoDecoderModule",
  {
    console,
    WebAssembly,
    TextDecoder,
    TextEncoder,
    URL,
    setTimeout,
    clearTimeout,
  },
);
const D = await init({
  wasmBinary: readFileSync(draco + "draco_decoder.wasm"),
});
export function decode(file, area) {
  const { ecef } = axes(area);
  const bytes = readFileSync(file);
  const standalone = bytes.toString("ascii", 0, 4) === "glTF";
  const gl = standalone
    ? 0
    : 28 + [12, 16, 20, 24].reduce((sum, i) => sum + bytes.readUInt32LE(i), 0);
  if (bytes.toString("ascii", gl, gl + 4) !== "glTF")
    throw Error("Expected a GLB in " + file);
  const header = gl + 20,
    size = bytes.readUInt32LE(gl + 12),
    bin = header + size + 8;
  const data = JSON.parse(bytes.toString("utf8", header, header + size));
  const view = (i) => {
    const v = data.bufferViews[i],
      base = bin + (v.byteOffset ?? 0);
    return bytes.subarray(base, base + v.byteLength);
  };
  const center = data.nodes?.[0]?.translation;
  const [X, Y, Z] = standalone
    ? [center[0], -center[2], center[1]]
    : data.extensions.CESIUM_RTC.center;
  const images = (data.images ?? []).map((img) => view(img.bufferView));
  const parts = [];
  for (const mesh of data.meshes)
    for (const p of mesh.primitives) {
      const dr = p.extensions.KHR_draco_mesh_compression;
      const decoder = new D.Decoder(),
        model = new D.Mesh(),
        buffer = new D.DecoderBuffer();
      const src = view(dr.bufferView);
      buffer.Init(src, src.byteLength);
      const result = decoder.DecodeBufferToMesh(buffer, model);
      if (!result.ok()) throw Error(result.error_msg());
      const n = model.num_points();
      function attr(name) {
        if (!(name in dr.attributes)) return null;
        const att = decoder.GetAttributeByUniqueId(model, dr.attributes[name]);
        const tmp = new D.DracoFloat32Array();
        decoder.GetAttributeFloatForAllPoints(model, att, tmp);
        const out = Float32Array.from({ length: tmp.size() }, (_, i) =>
          tmp.GetValue(i),
        );
        D.destroy(tmp);
        return out;
      }
      const pos = attr("POSITION"),
        uv = attr("TEXCOORD_0"),
        ids = attr(standalone ? "_FEATURE_ID_0" : "_BATCHID");
      const face = new D.DracoInt32Array(),
        index = new Uint32Array(model.num_faces() * 3);
      for (let i = 0; i < model.num_faces(); i++) {
        decoder.GetFaceFromMesh(model, i, face);
        for (let j = 0; j < 3; j++) index[i * 3 + j] = face.GetValue(j);
      }
      for (let j = 0; j < n; j++) {
        const k = j * 3;
        pos.set(ecef(X + pos[k], Y - pos[k + 2], Z + pos[k + 1]), k);
      }
      const tex =
        data.materials?.[p.material]?.pbrMetallicRoughness?.baseColorTexture
          ?.index;
      const image = standalone
        ? (data.textures?.[tex]?.source ?? null)
        : uv
          ? 0
          : null;
      parts.push({ pos, uv: image == null ? null : uv, ids, index, image });
      for (const obj of [face, buffer, model, decoder]) D.destroy(obj);
    }
  return { image: images[0] ?? null, images, parts };
}
