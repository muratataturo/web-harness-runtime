import { createCanvas, loadImage } from "@napi-rs/canvas";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { regions } from "./regions.js";
import { tiles, cache } from "./sources.mjs";
import { decode } from "./decode.mjs";

const dest = "docs/city-data/";
mkdirSync(dest, { recursive: true });
// 1/32 metre coordinates, UVs at 16-bit precision. Rebase each building
// against its lowest vertex because the walkable surface is planar.
function batch({ pos, ids, index, uv }, area, counts, arcade = false) {
  const boxes = new Map();
  for (let i = 0; i < ids.length; i++) {
    const x = pos[i * 3],
      y = pos[i * 3 + 1],
      z = pos[i * 3 + 2],
      id = ids[i];
    if (!boxes.has(id)) boxes.set(id, { x, z, right: x, bottom: z, y });
    const b = boxes.get(id);
    b.x = Math.min(b.x, x);
    b.y = Math.min(b.y, y);
    b.z = Math.min(b.z, z);
    b.right = Math.max(b.right, x);
    b.bottom = Math.max(b.bottom, z);
  }
  const bytes = Buffer.alloc(index.length * (uv ? 10 : 6));
  let offset = 0,
    used = new Set();
  for (let i = 0; i < index.length; i += 3) {
    const id = ids[index[i]],
      b = boxes.get(id);
    // The entire connected Osu arcade canopy is modelled as a solid block.
    // Preserve the source geometry separately for inspection mode.
    const roof =
      area === regions.sakae &&
      Math.round(b.x) === 27 &&
      Math.round(b.right) === 405 &&
      Math.round(b.z) === 169 &&
      Math.round(b.bottom) === 412;
    if (roof !== arcade) continue;
    if (
      b.x > area.halfX ||
      b.right < -area.halfX ||
      b.z > area.halfZ ||
      b.bottom < -area.halfZ
    )
      continue;
    used.add(id);
    for (let j = 0; j < 3; j++) {
      const v = index[i + j],
        k = v * 3;
      for (const value of [pos[k], pos[k + 1] - b.y, pos[k + 2]]) {
        bytes.writeInt16LE(Math.round(value * 32), offset);
        offset += 2;
      }
      if (uv)
        for (const value of [uv[v * 2], uv[v * 2 + 1]]) {
          bytes.writeUInt16LE(
            Math.max(0, Math.min(65535, Math.round(value * 65535))),
            offset,
          );
          offset += 2;
        }
    }
  }
  counts.buildings += used.size;
  counts.triangles += offset / (uv ? 30 : 18);
  if (uv) counts.textured += used.size;
  return offset
    ? gzipSync(bytes.subarray(0, offset), { level: 9 }).toString("base64")
    : null;
}
async function atlas(bytes) {
  const img = await loadImage(bytes);
  const w = Math.min(img.width, 3072);
  const c = createCanvas(w, Math.round((w * img.height) / img.width));
  const ctx = c.getContext("2d");
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(img, 0, 0, c.width, c.height);
  return c.toBuffer("image/webp", 79).toString("base64");
}
async function prepare(name, area) {
  const set = tiles(name);
  const counts = { buildings: 0, triangles: 0, textured: 0 };
  const data = [];
  for (const file of set.models) {
    const { image, parts } = decode(file, area);
    for (const p of parts) {
      for (const arcade of [false, true]) {
        const mesh = batch(p, area, counts, arcade);
        if (mesh)
          data.push({ mesh, photo: p.uv ? await atlas(image) : null, arcade });
      }
    }
  }
  if (name === "sakae" && data.filter((part) => part.arcade).length !== 1)
    throw Error("Arcade footprint changed");
  const width = Math.round(256 * set.w),
    height = Math.round(256 * set.h);
  const surface = createCanvas(width, height),
    c = surface.getContext("2d");
  for (const { path, u, v } of set.photos)
    c.drawImage(
      await loadImage(path),
      Math.round(u * 256),
      Math.round(v * 256),
    );
  const roads = createCanvas(width, height),
    mask = roads.getContext("2d");
  mask.fillStyle = "#fff";
  for (const { path, u, v } of set.roads) {
    const { Road } = new VectorTile(new PbfReader(readFileSync(path))).layers;
    if (!Road) continue;
    mask.save();
    mask.translate(u * 256, v * 256);
    mask.beginPath();
    mask.rect(0, 0, 1024, 1024);
    mask.clip();
    for (let i = 0; i < Road.length; i++) {
      const f = Road.feature(i);
      mask.beginPath();
      for (const path of f.loadGeometry()) {
        path.forEach(({ x, y }, j) =>
          mask[j ? "lineTo" : "moveTo"](
            (x * 1024) / f.extent,
            (y * 1024) / f.extent,
          ),
        );
        mask.closePath();
      }
      mask.fill("evenodd");
    }
    mask.restore();
  }
  const ground = surface.toBuffer("image/webp", 87);
  writeFileSync(cache + name + ".webp", ground);
  const street = roads.toBuffer("image/png");
  writeFileSync(cache + name + "-road.png", street);
  const json = JSON.stringify({
    counts,
    data,
    ground: ground.toString("base64"),
    street: street.toString("base64"),
  });
  const parts = Array.from(
    { length: Math.ceil(json.length / 940000) },
    (_, i) => json.slice(i * 940000, (i + 1) * 940000),
  );
  parts.forEach((s, i) =>
    writeFileSync(
      dest + name + "-" + i + ".js",
      "window.cityParts.push(" + JSON.stringify(s) + ");\n",
    ),
  );
  console.log(name, counts, parts.length);
  return { files: parts.length, counts };
}
const manifest = {};
for (const [name, area] of Object.entries(regions))
  manifest[name] = await prepare(name, area);
writeFileSync(dest + "manifest.json", JSON.stringify(manifest, null, 2) + "\n");
