import { tile } from "../stay-planner/city/regions.js";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import fs from "node:fs";
import { gzipSync } from "node:zlib";
const sites = [
  [66, 34.41071, 133.19749, 175],
  [0, 41.75943, 140.70443, 52],
  [37, 35.619219, 138.949269, 200],
  [67, 34.34703, 132.91133, 247],
  [70, 34.0673, 134.5378, 70],
  [90, 31.596656, 130.550882, 118],
];
const cache = ".runtime/japan/hills";
fs.mkdirSync(cache, { recursive: true });
async function image(layer, z, x, y) {
  const ext = layer === "dem_png" ? "png" : "jpg";
  const path = `${cache}/${z}-${x}-${y}.${ext}`;
  if (!fs.existsSync(path)) {
    await new Promise((r) => setTimeout(r, 350));
    const res = await fetch(
      `https://cyberjapandata.gsi.go.jp/xyz/${layer}/${z}/${x}/${y}.${ext}`,
      { signal: AbortSignal.timeout(20000) },
    );
    if (res.status === 404) return;
    if (!res.ok) throw Error(String(res.status));
    fs.writeFileSync(path, Buffer.from(await res.arrayBuffer()));
  }
  return loadImage(path);
}
for (const [id, lat, lng, bearing] of sites) {
  const [x, y] = tile([lat, lng], 13);
  const x0 = Math.round(x) - 1,
    y0 = Math.round(y) - 1;
  const photo = createCanvas(1024, 1024),
    c = photo.getContext("2d");
  c.fillStyle = "#386882";
  c.fillRect(0, 0, 1024, 1024);
  const dem = createCanvas(512, 512),
    d = dem.getContext("2d");
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      const pix = await image("seamlessphoto", 14, x0 * 2 + i, y0 * 2 + j);
      if (pix) c.drawImage(pix, i * 256, j * 256);
      if (i < 2 && j < 2) {
        const elev = await image("dem_png", 13, x0 + i, y0 + j);
        if (elev) d.drawImage(elev, i * 256, j * 256);
      }
    }
  const src = d.getImageData(0, 0, 512, 512).data;
  const heights = Int16Array.from({ length: 512 * 512 }, (_, i) => {
    const a = i * 4,
      n = src[a] * 65536 + src[a + 1] * 256 + src[a + 2];
    return n >= 8388608 ? 0 : Math.round(n / 10);
  });
  const u = (x - x0) * 256,
    v = (y - y0) * 256;
  const h = heights[Math.floor(v) * 512 + Math.floor(u)] / 10;
  if (!h) throw Error("標高未取得 " + id);
  const data = {
    u,
    v,
    h,
    bearing,
    scale: (40075016.68 * Math.cos((lat * Math.PI) / 180)) / 2 ** 21,
    dem: gzipSync(heights).toString("base64"),
    photo:
      "data:image/webp;base64," +
      photo.toBuffer("image/webp", 84).toString("base64"),
  };
  const pack = "window.relief=" + JSON.stringify(data) + ";\n";
  console.log(id, h, pack.length);
  if (pack.length >= 1048576) throw Error("size");
  fs.writeFileSync("docs/japan/data/relief-" + id + ".js", pack);
}
// A second layer covers the near field, where a single distant texture blurs the town.
for (const [id, lat, lng, bearing] of sites) {
  const [u, v] = tile([lat, lng], 16);
  const angle = (bearing * Math.PI) / 180;
  const x = Math.round(u + Math.sin(angle)) - 2,
    y = Math.round(v - Math.cos(angle)) - 2;
  const near = createCanvas(1024, 1024),
    ctx = near.getContext("2d");
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 4; j++) {
      const file = ".runtime/japan/tiles/" + (x + i) + "-" + (y + j) + ".jpg";
      const patch = fs.existsSync(file)
        ? await loadImage(file)
        : await image("seamlessphoto", 16, x + i, y + j);
      if (patch) ctx.drawImage(patch, i * 256, j * 256);
    }
  const detail = {
    x: (x - (Math.round(u / 8) - 1) * 8) / 16,
    y: (y - (Math.round(v / 8) - 1) * 8) / 16,
    photo:
      "data:image/webp;base64," +
      near.toBuffer("image/webp", 87).toString("base64"),
  };
  const pack = "window.relief.detail=" + JSON.stringify(detail) + ";\n";
  if (pack.length >= 1048576) throw Error("size");
  fs.writeFileSync("docs/japan/data/near-" + id + ".js", pack);
  console.log(id, "near", pack.length);
}
