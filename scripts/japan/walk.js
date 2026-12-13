import { Vector2, ShapeUtils } from "three";
import { start } from "../stay-planner/city/runtime.js";
import { axes } from "../stay-planner/city/regions.js";
import { paths, paint, unpack } from "./map.js";
async function mesh(blocks) {
  const points = [];
  for (const [code, ...coords] of blocks) {
    const ring = [];
    for (let i = 0; i < coords.length; i += 2)
      ring.push(new Vector2(coords[i] / 4, coords[i + 1] / 4));
    if (ShapeUtils.isClockWise(ring)) ring.reverse();
    const area = ShapeUtils.area(ring);
    if (area < 4) continue;
    // Illustrative heights only. GSI supplies outlines, not elevations.
    const h =
      code === 3102
        ? 3.3 * Math.min(12, 3 + Math.floor(Math.sqrt(area) / 7))
        : area < 45
          ? 3.3
          : 6.6;
    for (const [a, b, c] of ShapeUtils.triangulateShape(ring, [])) {
      for (const i of [a, b, c]) points.push(ring[i].x, h, ring[i].y);
    }
    for (let i = 0; i < ring.length; i++) {
      const { x, y } = ring[i],
        { x: u, y: v } = ring[(i + 1) % ring.length];
      points.push(x, 0, y, u, h, v, u, 0, v, x, 0, y, x, h, y, u, h, v);
    }
  }
  const stream = new Blob([
    Int16Array.from(points, (x) => Math.round(x * 32)),
  ]).stream();
  const bytes = new Uint8Array(
    await new Response(
      stream.pipeThrough(new CompressionStream("gzip")),
    ).arrayBuffer(),
  );
  let str = "";
  for (let i = 0; i < bytes.length; i += 8192)
    str += String.fromCharCode(...bytes.subarray(i, i + 8192));
  return btoa(str);
}
async function walk() {
  const { row, source, photo } = window.trip;
  const d = await unpack(source);
  const { sx, sz, half, water, blocks } = d;
  const [lat, lon] = axes({ lat: row.lat, lon: row.lng }).geo(-sx, -sz);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 2 * half;
  const ctx = canvas.getContext("2d");
  paint(ctx, d);
  if (photo) {
    const image = new Image();
    image.src = photo;
    try {
      await image.decode();
      const unit = (40075016.68 * Math.cos((row.lat * Math.PI) / 180)) / 65536;
      ctx.drawImage(image, half - unit, half - unit, 2 * unit, 2 * unit);
    } catch {
      /* Keep the local vector map when the ortho image cannot be decoded. */
    }
  }
  const ground = canvas.toDataURL("image/webp", 0.93).split(",")[1];
  ctx.clearRect(0, 0, 2 * half, 2 * half);
  paint(ctx, d, true);
  window.districts = {
    town: {
      ground,
      street: canvas.toDataURL().split(",")[1],
      data: [{ mesh: await mesh(blocks) }],
      counts: { buildings: blocks.length, textured: 0 },
    },
  };
  const town = {
    name: row.name,
    lat,
    lon,
    halfX: half,
    halfZ: half,
    credit: "国土地理院・国土交通省（加工）｜高さ・外壁は演出",
    views: {
      base: { range: 178, tilt: 0.77, hour: 0 },
      road: { range: 5.5, tilt: 0.09, hour: 1 },
    },
  };
  if (water.length)
    town.water = (c) => {
      paths(c, water);
      c.fill();
    };
  const closest = [];
  for (const [, ...line] of d.roads)
    for (let i = 0; i < line.length - 3; i += 2) {
      const x = line[i] / 4,
        z = line[i + 1] / 4,
        u = line[i + 2] / 4 - x,
        v = line[i + 3] / 4 - z;
      if (Math.hypot(u, v) > 12)
        closest.push([x, z, (Math.atan2(u, -v) * 180) / Math.PI]);
    }
  const dist = ([x, z]) => Math.hypot(x - sx, z - sz);
  const pos = closest.sort((a, b) => dist(a) - dist(b))[0] || [sx, sz, 0];
  await start({
    areas: { town },
    initial: "base",
    stops: [
      [
        "base",
        row.station + "駅周辺",
        row.pref + "　/　" + row.line,
        "town",
        sx,
        sz,
        row.name === "尾道" ? 145 : 25,
        "地図を押して移動。建物の高さと外壁はイメージです。",
      ],
      [
        "road",
        "通りを歩く",
        row.pref + "　/　" + row.name,
        "town",
        ...pos,
        "ドラッグで見渡し、矢印キーか左下のスティックで移動。",
      ],
    ],
  });
}
walk().catch((e) => {
  console.error(e);
  document.querySelector("#load").textContent =
    "3Dを開けませんでした。閉じて駅周辺の地図をご覧ください。";
});
