import fs from "node:fs";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { gzipSync } from "node:zlib";
const dir = ".runtime/japan/tiles/";
fs.mkdirSync(dir, { recursive: true });
async function fetchTile(layer, z, x, y, ext) {
  const file = dir + (z === 16 ? "" : layer + "-") + x + "-" + y + "." + ext;
  if (!fs.existsSync(file)) {
    if (!process.argv.includes("--fetch")) throw Error(file);
    await new Promise((r) => setTimeout(r, 340));
    const r = await fetch(
      `https://cyberjapandata.gsi.go.jp/xyz/${layer}/${z}/${x}/${y}.${ext}`,
      { signal: AbortSignal.timeout(20000) },
    );
    if (r.status === 404 && layer === "dem5a_png")
      return fetchTile("dem5b_png", z, x, y, ext);
    if (!r.ok) throw Error(file + " " + r.status);
    fs.writeFileSync(file, Buffer.from(await r.arrayBuffer()));
  }
  return fs.readFileSync(file);
}
// Origin at a GSI tile corner. Coordinate units are 1/512 of a z16 tile.
const west = 57014,
  north = 26088;
if (process.argv.includes("--reference")) {
  const map = createCanvas(1280, 1280),
    c = map.getContext("2d");
  for (let x = 1; x < 6; x++)
    for (let y = 1; y < 6; y++) {
      const img = await loadImage(
        await fetchTile("std", 17, west * 2 + x, north * 2 + y, "png"),
      );
      c.drawImage(img, (x - 1) * 256, (y - 1) * 256);
    }
  c.fillStyle = "red";
  c.font = "12px sans-serif";
  for (let i = 300; i < 1536; i += 100)
    for (let j = 300; j < 1536; j += 100) {
      c.fillRect(i - 257, j - 257, 3, 3);
      c.fillText(i + "," + j, i - 274, j - 260);
    }
  fs.writeFileSync(".runtime/japan/grid.jpg", map.toBuffer("image/jpeg", 94));
  process.exit();
}
const dem = createCanvas(512, 512),
  d = dem.getContext("2d");
for (let x = 0; x < 2; x++)
  for (let y = 0; y < 2; y++) {
    const img = await loadImage(
      await fetchTile("dem5a_png", 15, west / 2 + x, north / 2 + y, "png"),
    );
    d.drawImage(img, x * 256, y * 256);
  }
const aerial = createCanvas(1024, 1024),
  ctx = aerial.getContext("2d");
const tiles = [];
for (let x = 0; x < 4; x++)
  for (let y = 0; y < 4; y++) {
    const arg = [16, west + x, north + y];
    ctx.drawImage(
      await loadImage(await fetchTile("seamlessphoto", ...arg, "jpg")),
      256 * x,
      256 * y,
    );
    const data = await fetchTile("experimental_bvmap", ...arg, "pbf");
    tiles.push({ x, y, layers: new VectorTile(new PbfReader(data)).layers });
  }
console.log("tiles", tiles.length);

const src = d.getImageData(0, 0, 512, 512).data;
const heights = Int16Array.from({ length: 512 ** 2 }, (_, i) => {
  const v = src[i * 4] * 65536 + src[i * 4 + 1] * 256 + src[i * 4 + 2];
  return v >= 8388608 ? 0 : Math.round(v / 10);
});
const blocks = [],
  roads = [],
  rails = [];
for (const { x, y, layers } of tiles)
  for (const key of ["building", "road", "railway"]) {
    const l = layers[key];
    for (let j = 0; j < (l?.length || 0); j++) {
      const f = l.feature(j),
        c = Number(f.properties.ftCode);
      if (key === "road" && (c < 2700 || c >= 2720)) continue;
      for (const line of f.loadGeometry()) {
        const pts = line.flatMap((p) => [
          Math.round(512 * (x + p.x / f.extent)),
          Math.round(512 * (y + p.y / f.extent)),
        ]);
        if (key === "building") {
          if (pts.length < 8 || pts[0] !== pts.at(-2) || pts[1] !== pts.at(-1))
            continue;
          if (pts[0] > 200 && pts[0] < 1610 && pts[1] > 180 && pts[1] < 1650)
            blocks.push([c, ...pts.slice(0, -2)]);
        } else if (key === "road")
          roads.push([[2, 4, 7, 15, 21][f.properties.rnkWidth] || 5, ...pts]);
        else if (f.properties.railState !== "トンネル") rails.push(pts);
      }
    }
  }
if (process.argv.includes("--grid")) {
  const grid = createCanvas(1150, 1100),
    c = grid.getContext("2d");
  c.translate(-400, -300);
  c.drawImage(aerial, 0, 0, 2048, 2048);
  for (const [, ...line] of roads) {
    c.beginPath();
    for (let i = 0; i < line.length; i += 2) c.lineTo(...line.slice(i, i + 2));
    c.strokeStyle = "#faf87eaf";
    c.stroke();
  }
  c.font = "12px sans-serif";
  for (let i = 400; i <= 1550; i += 50)
    for (let j = 300; j <= 1400; j += 50) {
      c.fillStyle = "#ff4848";
      c.fillRect(i - 2, j - 2, 4, 4);
      if (i % 100 === 0 && j % 100 === 0) {
        c.fillStyle = "black";
        c.fillRect(i - 20, j - 16, 59, 13);
        c.fillStyle = "white";
        c.fillText(i + "," + j, i - 20, j - 5);
      }
    }
  fs.writeFileSync(
    ".runtime/japan/vectors.jpg",
    grid.toBuffer("image/jpeg", 95),
  );
}
const b64 = (b) => gzipSync(b, { level: 9 }).toString("base64");
const payload = {
  dem: b64(heights),
  base: b64(JSON.stringify({ blocks, roads, rails })),
  photo:
    "data:image/webp;base64," +
    aerial.toBuffer("image/webp", 78).toString("base64"),
};
console.log(
  blocks.length,
  roads.length,
  rails.length,
  payload.base.length,
  payload.photo.length,
);
const file = "window.harbor=" + JSON.stringify(payload) + ";\n";
if (file.length > 1048576) throw Error("size");
fs.writeFileSync("docs/japan/data/harbor.js", file);
