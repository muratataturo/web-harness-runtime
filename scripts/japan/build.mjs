import { stopAt, itinerary, stay } from "./tour.js";
import { build } from "esbuild";
import fs from "node:fs";
import { createHash } from "node:crypto";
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
const posters = [];
const terrains = {};
const specs = src("stops.txt")
  .trim()
  .split("\n")
  .map((l) => l.split(" "));
assert.equal(specs.length, 94);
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
  const [place, ...kinds] = specs[i];
  assert.equal(place, r.name);
  assert.equal(kinds.length, 3);
  Object.assign(r, {
    models: ["station", ...kinds],
    id: i,
    note: notes[i * 2],
    dish: notes[i * 2 + 1],
    count: d.blocks.length,
  });
}
for (const r of areas) {
  const path = "data/views-" + r.id + ".js";

  const steps = [0, 1, 2, 3, 4].map((i) => stopAt(r, i));
  for (const k of ["food", "inns", "rent"]) if (r[k]) steps.push(stay(r, k));
  if (steps.some((s) => s.relief != null)) {
    const payload = read(root + "data/relief-" + r.id + ".js");
    assert(payload.startsWith("window.relief=") && payload.length < 1048576);
    terrains[r.id] = JSON.parse(payload.slice("window.relief=".length, -2));
    assert(terrains[r.id].h > 0);
    const patch = read(root + "data/near-" + r.id + ".js");
    const prefix = "window.relief.detail=";
    assert(patch.startsWith(prefix) && patch.length < 1048576);
    terrains[r.id].detail = JSON.parse(patch.slice(prefix.length, -2));
    assert(
      terrains[r.id].detail.photo.startsWith("data:image/webp;base64,UklG"),
    );
  }
  const signature = createHash("sha256")
    .update(
      JSON.stringify(
        steps.map((s) => [s.key, s.kind, s.name, s.inside, s.item?.url]),
      ),
    )
    .digest("hex");
  const prefix = "// " + signature + "\nwindow.posters[" + r.id + "]=";
  const keys = steps.flatMap((s) =>
    s.inside ? [s.key, s.key + "-in"] : [s.key],
  );
  if (process.argv.includes("--posters")) {
    const images = Object.fromEntries(
      keys.map((key) => [
        key,
        "data:image/webp;base64," +
          fs
            .readFileSync(work + "previews/" + key + ".webp")
            .toString("base64"),
      ]),
    );
    emit(path, prefix + JSON.stringify(images) + ";\n");
  }
  if (!process.argv.includes("--prepare")) {
    const packed = read(root + path);
    assert(packed.startsWith(prefix) && packed.length < 1048576, r.name);
    const photos = JSON.parse(packed.slice(prefix.length, -2));
    assert.deepEqual(Object.keys(photos), keys);
    for (const url of Object.values(photos))
      assert(
        url.startsWith("data:image/webp;base64,UklG") && url.length > 1000,
      );
    posters.push(packed);
  }
  for (let d = 0; d <= 3; d++) {
    const steps = itinerary(areas, r, d).flatMap((day) => day.stops);
    assert.equal(steps.length, [3, 4, 8, 10][d]);
    for (const step of steps) assert(step.label && step.query && step.slot);
  }
}
emit("catalog.js", "window.areas=" + JSON.stringify(areas) + ";\n");
for (const file of ["walk", "atlas", "stage", "harbor"]) {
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
    file !== "atlas"
      ? "/*! " + read("node_modules/three/LICENSE") + "*/\n"
      : "";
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
const stage = src("stage.html");
const venue = (html) => "window.stageFrame=" + JSON.stringify(html) + ";\n";
const harbor = src("harbor.html").replace(
  "<!--SURFACES-->",
  stage
    .slice(
      stage.indexOf('<script src="../neighborhood/materials'),
      stage.indexOf('<script src="stage.js"'),
    )
    .trimEnd(),
);
const promenade = (html) =>
  "window.harborFrame=" + JSON.stringify(html) + ";\n";
emit("harbor.html", harbor);
for (const key of ["windows", "stock", "evening", "stone", "latte"]) {
  const image = read(root + "data/" + key + ".js");
  assert(
    image.startsWith("window." + key + '="data:image/webp;base64,UklG') &&
      image.length > 10000 &&
      image.length < 1048576,
    key,
  );
  assert(harbor.includes('src="data/' + key + '.js"'));
}
assert(read(root + "data/harbor.js").startsWith("window.harbor="));
emit("stage.html", stage);
emit("frame.js", wrap(frame) + venue(stage) + promenade(harbor));
const total = areas.reduce((n, r) => n + r.count, 0);
console.log(
  "94 areas",
  total,
  "outlines",
  ...["rent", "inns", "food"].map((k) => [k, areas.filter((r) => r[k]).length]),
);
if (!check && !process.argv.includes("--prepare")) {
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
  const localHarbor = inline(harbor);
  fs.writeFileSync(".runtime/Onomichi.html", localHarbor);
  fs.writeFileSync(
    ".runtime/Evening.html",
    localHarbor.replace(
      "<!--SETTINGS-->",
      "<script>window.plan={start:8}</script>",
    ),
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
          venue(inline(stage)) +
          promenade(localHarbor) +
          "window.harborPoster='data:image/webp;base64," +
          fs.readFileSync(root + "data/harbor.webp").toString("base64") +
          "';" +
          "window.terrains=" +
          JSON.stringify(terrains) +
          ";" +
          "window.posters={};" +
          posters.join("") +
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
