import { build } from "esbuild";
import fs from "node:fs";
import { gunzipSync } from "node:zlib";
import assert from "node:assert/strict";
const root = "docs/japan/",
  work = ".runtime/japan/";
const read = (f) => fs.readFileSync(f, "utf8");
const src = (f) => read("scripts/japan/" + f);
const check = process.argv.includes("--check");
function emit(file, text) {
  assert(Buffer.byteLength(text) < 1048576, file);
  if (check) assert(read(root + file) === text, "Rebuild " + file);
  else fs.writeFileSync(root + file, text);
}
const get = (key) => JSON.parse(read(work + key + ".json"));
const notes = src("notes.txt")
  .trim()
  .split("\n")
  .flatMap((l) => l.split("|"));
const series = process.argv.includes("--publish")
  ? Object.fromEntries(["rent", "food", "inns"].map((k) => [k, get(k)]))
  : null;
const areas = process.argv.includes("--publish")
  ? get("list").map(({ suumo, ...r }, i) => {
      const data = { ...r };
      for (const key of ["rent", "food", "inns"])
        data[key] = series[key][r.station] ?? null;
      return data;
    })
  : JSON.parse(src("verified.json"));
if (process.argv.includes("--publish")) {
  assert(!check);
  if (
    fs.existsSync("scripts/japan/verified.json") &&
    !process.argv.includes("--accept-loss")
  ) {
    const old = JSON.parse(src("verified.json"));
    for (const r of old)
      for (const key of ["rent", "food", "inns"])
        if (r[key] && !areas.find((a) => a.station === r.station)?.[key])
          throw Error(r.name + " " + key + " を再確認");
  }
}
assert.equal(areas.length, 94);
assert.equal(new Set(areas.map((r) => r.pref)).size, 47);
assert.equal(new Set(areas.map((r) => r.name)).size, 94);
assert.equal(notes.length, 188);
const places = src("places.txt").trim().split("\n");
assert.equal(places.length, 47);
const validated = JSON.stringify(areas, null, 2) + "\n";
const packs = [];
for (const [i, r] of areas.entries()) {
  const meta = places[i >> 1].split(" "),
    offset = i % 2 ? 6 : 2;
  if (i % 2) assert.equal(r.pref, areas[i - 1].pref);
  assert.equal(r.pref, meta[0]);
  assert.equal(r.name, meta[offset]);
  assert.equal(r.station, meta[offset + 1]);
  assert.deepEqual(r.route, meta[offset + 3].split("|"));
  assert.equal(new Set(r.route).size, 4);
  assert.equal(r.route[0], r.station + "駅");
  assert(r.lng > 122 && r.lng < 146 && r.lat > 24 && r.lat < 46);
  for (const [key, rx] of Object.entries({
    rent: /^https:\/\/suumo.jp\/chintai\/bc_\d+\/$/,
    inns: /^https:\/\/www.jalan.net\/yad\d+\/$/,
    food: /^https:\/\/www.hotpepper.jp\/strJ\d+\/$/,
  })) {
    const d = r[key];
    if (!d) continue;
    assert(
      rx.test(d.url) && /^[a-f0-9]{64}$/.test(d.sha) && Date.parse(d.checked),
    );
    if (key === "rent")
      assert(d.rent > 0 && d.sqm > 0 && d.walk.includes("駅"));
    if (key === "food") assert(d.meters <= 3000);
    if (key === "inns" && d.from)
      assert(
        d.from > 0 &&
          /^https:\/\/www.jalan.net\/\d+\/STA_\d+\/$/.test(d.source),
      );
  }
  const pack = read(root + "data/" + i + ".js");
  const prefix = "window.towns[" + i + "]=";
  assert(
    pack.startsWith(prefix) &&
      pack.includes("window.photos[" + i + ']="data:image/webp;base64,') &&
      pack.length < 1048576,
  );
  const bytes = Buffer.from(
    JSON.parse(pack.slice(prefix.length, pack.indexOf(";"))),
    "base64",
  );
  const d = JSON.parse(gunzipSync(bytes));
  const u = ((r.lng + 180) / 360) * 65536,
    v = 32768 * (1 - Math.asinh(Math.tan((r.lat * Math.PI) / 180)) / Math.PI);
  const unit = (40075016.68 * Math.cos((r.lat * Math.PI) / 180)) / 65536;
  assert(
    Math.abs(d.sx - (u - Math.round(u)) * unit) < 0.13 &&
      Math.abs(d.sz - (v - Math.round(v)) * unit) < 0.13,
    r.name,
  );
  assert(
    d.blocks.length > 0 &&
      d.roads.length > 0 &&
      Math.max(Math.abs(d.sx), Math.abs(d.sz)) < d.half,
  );
  assert(fs.statSync(root + "data/" + i + ".webp").size > 1000);
  packs.push(pack);
  Object.assign(r, {
    id: i,
    note: notes[i * 2],
    dish: notes[i * 2 + 1],
    count: d.blocks.length,
  });
}
emit("catalog.js", "window.areas=" + JSON.stringify(areas) + ";\n");
for (const file of ["walk", "atlas"]) {
  const result = await build({
    entryPoints: ["scripts/japan/" + file + ".js"],
    bundle: true,
    loader: { ".webp": "dataurl" },
    format: "iife",
    minify: true,
    write: false,
    target: "es2022",
    legalComments: "inline",
  });
  const license =
    file === "walk" ? "/*! " + read("node_modules/three/LICENSE") + "*/\n" : "";
  emit(
    file + ".js",
    license + result.outputFiles[0].text.replace(/[ \t]+$/gm, ""),
  );
}
const script = (s) =>
  "<script>" + s.replaceAll(/<\/script/gi, "<\\/script") + "</script>";
const frame = src("frame.html").replace(
  "<!--HUD-->",
  read("scripts/stay-planner/city/index.html")
    .split("<body>")[1]
    .split("<dialog>")[0]
    .replaceAll("東海を歩く", "街のしおり")
    .replace("実寸の旅", "全国編"),
);
const wrap = (html) => "window.walkFrame=" + JSON.stringify(html) + ";\n";
emit("frame.js", wrap(frame));
const total = areas.reduce((n, r) => n + r.count, 0);
console.log(
  "94 areas",
  total,
  "outlines",
  ...["rent", "inns", "food"].map((k) => [k, areas.filter((r) => r[k]).length]),
);
if (!check) {
  fs.mkdirSync(work, { recursive: true });
  const inline = (html) =>
    html
      .replace(
        /<link rel="stylesheet" href="([^"]+)"\s*\/?>/g,
        (_, file) => "<style>" + read(root + file) + "</style>",
      )
      .replace(/<script src="([^"]+)"><\/script>/g, (_, file) =>
        script(read(root + file)),
      );
  const photos = areas.map(
    (r) =>
      "data:image/webp;base64," +
      fs.readFileSync(root + "data/" + r.id + ".webp").toString("base64"),
  );
  const page = inline(
    read(root + "index.html")
      .replace('<script src="frame.js"></script>', "<!--LOCAL-->")
      .replace("../neighborhood/index.html", "Neighborhood.html")
      .replace(
        "../journeys/index.html",
        "https://github.com/muratataturo/web-harness-runtime/tree/main/docs/journeys",
      ),
  );
  fs.writeFileSync(
    ".runtime/Japan.html",
    page.replace("<!--LOCAL-->", () =>
      script(
        wrap(inline(frame)) +
          "window.towns={};window.photos={};" +
          packs.join("") +
          "window.thumbs=" +
          JSON.stringify(photos),
      ),
    ),
  );
}

if (process.argv.includes("--publish"))
  fs.writeFileSync("scripts/japan/verified.json", validated);
