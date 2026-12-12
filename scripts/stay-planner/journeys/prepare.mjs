import { tiles } from "./fetch.mjs";
import { areas } from "./areas.js";
import { decode } from "../city/decode.mjs";
import { existsSync, writeFileSync, readFileSync } from "node:fs";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { gzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { pathToFileURL } from "node:url";
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  for (const name of process.argv.length > 2
    ? process.argv.slice(2)
    : Object.keys(areas))
    await prepare(name, areas[name]);
}
export async function prepare(name, region) {
  const set = await tiles(name, region),
    { area, home } = set;
  const features = [];
  const { halfX: X, halfZ: Z } = area;
  const counts = { buildings: 0, textured: 0, triangles: 0 },
    data = [];
  const c = createCanvas(X * 2, Z * 2),
    ctx = c.getContext("2d");
  ctx.translate(X, Z);
  let pixels = 0;
  for (const file of set.models) {
    if (!existsSync(file)) throw Error(file);
    const { parts, images } = decode(file, area),
      boxes = new Map();
    for (const { pos, ids, uv, index } of parts)
      for (let i of index) {
        let [x, y, z] = pos.subarray(i * 3, i * 3 + 3);
        if (!boxes.has(ids[i]))
          boxes.set(ids[i], { x, y, z, r: x, t: y, b: z, texture: false });
        let a = boxes.get(ids[i]);
        a.x = Math.min(a.x, x);
        a.y = Math.min(a.y, y);
        a.z = Math.min(a.z, z);
        a.r = Math.max(a.r, x);
        a.t = Math.max(a.t, y);
        a.b = Math.max(a.b, z);
        if (uv) a.texture = true;
      }
    for (const [id, a] of boxes) {
      if (a.x > X || a.z > Z || a.r < -X || a.b < -Z) {
        boxes.delete(id);
        continue;
      }
      counts.buildings++;
      if (a.texture) counts.textured++;
      features.push({ ...a, file: file.split("/").pop(), id });
    }
    const packed = new Map();
    for (const { pos, ids, uv, index, image } of parts) {
      const bytes = Buffer.alloc(index.length * (uv ? 10 : 6));
      let offset = 0;
      ctx.fillStyle = uv ? "#0094b7" : "#aaa";
      ctx.beginPath();
      for (let i = 0; i < index.length; i += 3) {
        const b = boxes.get(ids[index[i]]);
        if (!b) continue;
        const [j, k, l] = index.subarray(i, i + 3).map((n) => n * 3);
        if (
          (pos[k] - pos[j]) * (pos[l + 2] - pos[j + 2]) >
          (pos[k + 2] - pos[j + 2]) * (pos[l] - pos[j])
        ) {
          ctx.moveTo(pos[j], pos[j + 2]);
          ctx.lineTo(pos[k], pos[k + 2]);
          ctx.lineTo(pos[l], pos[l + 2]);
          ctx.closePath();
        }
        counts.triangles++;
        for (let u of index.subarray(i, i + 3)) {
          for (let val of [pos[u * 3], pos[u * 3 + 1] - b.y, pos[u * 3 + 2]]) {
            bytes.writeInt16LE(Math.round(val * 32), offset);
            offset += 2;
          }
          if (uv)
            for (let val of [uv[u * 2], uv[u * 2 + 1]]) {
              bytes.writeUInt16LE(
                Math.round(Math.min(1, Math.max(0, val)) * 65535),
                offset,
              );
              offset += 2;
            }
        }
      }
      ctx.fill();
      if (!offset) continue;
      if (!packed.has(image)) packed.set(image, []);
      packed.get(image).push(bytes.subarray(0, offset));
    }
    for (const [idx, blocks] of packed) {
      let photo = null;
      if (idx !== null) {
        const img = await loadImage(images[idx]);
        const factor = Math.min(
          1,
          (region.atlasSize ??
            (name === "asakusa" ? 1536 : name === "oshiage" ? 896 : 2048)) /
            Math.max(img.width, img.height),
        );
        const can = createCanvas(
          Math.round(img.width * factor),
          Math.round(img.height * factor),
        );
        pixels += can.width * can.height;
        const cc = can.getContext("2d");
        cc.imageSmoothingQuality = "high";
        cc.drawImage(img, 0, 0, can.width, can.height);
        photo = can.toBuffer("image/webp", 84).toString("base64");
      }
      data.push({
        mesh: gzipSync(Buffer.concat(blocks)).toString("base64"),
        photo,
      });
    }
  }
  ctx.fillStyle = "red";
  ctx.font = "10px sans-serif";
  for (let z = -300; z <= 300; z += 25) {
    ctx.fillText(z, 0, z);
    ctx.fillRect(-190, z, 380, 0.4);
  }
  for (let x = -175; x < 190; x += 25) {
    ctx.fillText(x, x, 0);
    ctx.fillRect(x, -337, 0.4, 674);
  }
  writeFileSync(home + "blocks.png", c.toBuffer("image/png"));
  writeFileSync(home + "features.json", JSON.stringify(features));
  console.log(counts, pixels);

  {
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
    writeFileSync(home + name + ".webp", ground);
    const street = roads.toBuffer("image/png");
    writeFileSync(home + name + "-road.png", street);

    writeFileSync(
      home + "district.json",
      JSON.stringify({
        counts,
        data,
        ground: ground.toString("base64"),
        street: street.toString("base64"),
      }),
    );
  }
}
