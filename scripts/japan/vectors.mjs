import { createCanvas, loadImage } from "@napi-rs/canvas";
import fs from "node:fs";
import { gzipSync } from "node:zlib";
import { VectorTile } from "@mapbox/vector-tile";
import { PbfReader } from "pbf";
import { tile } from "../stay-planner/city/regions.js";
const dir = ".runtime/japan/";
const rows = JSON.parse(fs.readFileSync(dir + "list.json"));
for (const [id, r] of rows.entries()) {
  const [u, v] = tile([r.lat, r.lng], 16);
  const cx = Math.round(u),
    cy = Math.round(v),
    unit = (40075016.68 * Math.cos((r.lat * Math.PI) / 180)) / 65536;
  const q = (x) => Math.round(x * unit * 4);
  const half = Math.floor(unit * 0.94);
  const data = {
    half,
    sx: q(u - cx) / 4,
    sz: q(v - cy) / 4,
    blocks: [],
    roads: [],
    water: [],
    rail: [],
  };
  const edges = new Map();
  for (let x = cx - 1; x <= cx; x++)
    for (let y = cy - 1; y <= cy; y++) {
      const layers = new VectorTile(
        new PbfReader(fs.readFileSync(dir + "tiles/" + x + "-" + y + ".pbf")),
      ).layers;
      for (const key of ["building", "road", "waterarea", "railway"]) {
        const layer = layers[key];
        if (!layer) continue;
        for (let i = 0; i < layer.length; i++) {
          const f = layer.feature(i),
            p = f.properties,
            c = Number(p.ftCode),
            e = f.extent;
          if (
            (key === "road" && (c < 2700 || c >= 2720)) ||
            p.railState === "トンネル"
          )
            continue;
          for (const line of f.loadGeometry()) {
            const points = line
              .map((pt) => [q(x - cx + pt.x / e), q(y - cy + pt.y / e)])
              .flat();
            if (key === "waterarea") {
              data.water.push(points);
              continue;
            }
            if (key === "road") {
              data.roads.push([[2, 4, 7, 15, 21][p.rnkWidth] || 5, ...points]);
              continue;
            }
            if (key === "railway") {
              data.rail.push(points);
              continue;
            }
            // Keep each edge once inside its tile. Join outlines split at tile seams.
            for (let j = 1; j < line.length; j++) {
              const a = line[j - 1],
                b = line[j],
                mx = (a.x + b.x) / 2,
                my = (a.y + b.y) / 2;
              if (mx < 0 || mx >= e || my < 0 || my >= e) continue;
              const [from, to] = [a, b].map(
                (t) =>
                  (x - cx + 1) * e + t.x + ((y - cy + 1) * e + t.y) * 10000,
              );
              if (from === to) continue;
              for (const [s, t] of [
                [from, to],
                [to, from],
              ]) {
                if (!edges.has(s)) edges.set(s, new Map());
                edges.get(s).set(t, c);
              }
            }
          }
        }
      }
    }
  for (const [start, neighbors] of edges) {
    while (neighbors.size) {
      const ring = [],
        code = neighbors.values().next().value;
      let current = start;
      do {
        const next = edges.get(current).keys().next().value;
        if (next === undefined) break;
        ring.push(
          q((current % 10000) / 4096 - 1),
          q(Math.floor(current / 10000) / 4096 - 1),
        );
        edges.get(current).delete(next);
        edges.get(next).delete(current);
        current = next;
      } while (current !== start);
      if (
        current === start &&
        ring.length >= 6 &&
        ring.every((n) => Math.abs(n) < half * 4)
      )
        data.blocks.push([code, ...ring]);
    }
  }
  const buf = gzipSync(JSON.stringify(data), { level: 9 });
  if (!data.blocks.length || !data.roads.length || buf.length > 750000)
    throw Error(r.name);
  const photo = fs.readFileSync(dir + "ortho/" + id + ".webp");
  const thumb = createCanvas(152, 152);
  thumb.getContext("2d").drawImage(await loadImage(photo), 0, 0, 152, 152);
  fs.writeFileSync(
    "docs/japan/data/" + id + ".webp",
    thumb.toBuffer("image/webp", 80),
  );
  fs.writeFileSync(
    "docs/japan/data/" + id + ".js",
    `window.towns[${id}]="${buf.toString("base64")}";window.photos[${id}]="data:image/webp;base64,${photo.toString("base64")}";\n`,
  );
  console.log(id, r.name, data.blocks.length, data.roads.length, buf.length);
}
