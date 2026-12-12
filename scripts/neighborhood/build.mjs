import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
  readdirSync,
} from "node:fs";
import { build } from "esbuild";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { regions } from "./regions.js";
const out = "docs/neighborhood/",
  src = "scripts/neighborhood/";
const check = process.argv.includes("--check");
function emit(file, content) {
  if (Buffer.byteLength(content) >= 1048576) throw Error("Too large " + file);
  if (check) {
    if (!read(out + file).equals(Buffer.from(content)))
      throw Error("Rebuild " + file);
  } else write(out + file, content);
}
for (const [id, a] of Object.entries(regions)) {
  const dest = id + "/";
  if (!check) mkdirSync(out + dest, { recursive: true });
  if (!check && process.argv.includes("--assets")) {
    const raw = JSON.parse(read(".runtime/journeys/" + id + "/district.json"));
    const data = JSON.stringify(raw);
    const img = await loadImage(Buffer.from(raw.ground, "base64"));
    const ratio = 1400 / Math.max(img.width, img.height);
    const cv = createCanvas(
      Math.round(img.width * ratio),
      Math.round(img.height * ratio),
    );
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    emit(dest + "map.webp", cv.toBuffer("image/webp", 85));
    for (let i = 0; i < data.length; i += 900000)
      emit(
        dest + "mesh-" + i / 900000 + ".js",
        "window.cityParts.push(" +
          JSON.stringify(data.slice(i, i + 900000)) +
          ");\n",
      );
  }
  const tags = [],
    parts = [];
  for (
    let i = 0;
    i < readdirSync(out + dest).filter((f) => /^mesh-\d+\.js$/.test(f)).length;
    i++
  ) {
    const file = "mesh-" + i + ".js";
    const text = read(out + dest + file, "utf8");
    parts.push(JSON.parse(text.slice("window.cityParts.push(".length, -3)));
    tags.push('<script src="' + file + '"></script>');
  }
  const district = JSON.parse(parts.join(""));
  if (!district.counts.buildings || !read(out + dest + "map.webp").length)
    throw Error("Missing district " + id);
  console.log(id, district.counts);
  const html = read("scripts/stay-planner/city/index.html", "utf8")
    .replaceAll("東海", a.city)
    .replace(
      '<div id="stats">',
      '<a id="source" hidden target="_blank" rel="noopener noreferrer"></a><div id="stats">',
    )
    .replace("city-data/view.css", "../../city-data/view.css")
    .replace(
      /店先、人物.*?演出です。/,
      "建物の外観・観覧車・寺社・樹木や水面は一部推定。駅や宿のピンは付近の目印です。",
    )
    .replace(
      /名古屋市 2022[\s\S]*?を加工（/,
      a.city + " " + a.year + " 建築物・道路を加工（",
    )
    .replace("弁天島は", "地表は")
    .replace(
      /<script src="city-data\/shops.js"[\s\S]*?<\/body>/,
      `<style>#source{pointer-events:auto;color:white;background:#183f47;padding:5px 9px;font-size:12px;border-radius:10px;line-height:2.6}#nearby{position:fixed;top:76px;left:50%;transform:translateX(-50%);max-width:96%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:#143c3a;color:white;font-size:12px;padding:10px 14px;border-radius:25px;z-index:2}@media(max-width:860px){#nearby{top:128px}nav button{padding:10px 8px;font-size:11px}}@media(max-width:580px) and (min-height:571px){section{top:174px}}@media(max-height:570px){#nearby{top:58px}}</style>
 <button id="nearby">近くのお店を探す</button>
 <script src="../../city-data/art.js"></script>
 <script src="../facts.js"></script>
 <script>window.cityId="${id}";window.shops=window.cityArt[0];window.cityParts=[];</script>
 ${tags.join("\n")}
 <script>window.districts={${id}:JSON.parse(window.cityParts.join(""))};window.cityParts=[];</script>
 <script src="../scene.js"></script></body>`,
    );
  emit(dest + "Walk.html", html);
}
for (const name of ["scene", "guide", "visit"]) {
  const result = await build({
    entryPoints: [src + name + ".js"],
    bundle: true,
    loader: { ".webp": "dataurl" },
    write: false,
    format: "iife",
    legalComments: "inline",
    minify: true,
  });
  const license =
    name !== "guide"
      ? "/*! " + read("node_modules/three/LICENSE", "utf8") + "*/\n"
      : "";
  emit(
    name + ".js",
    license + result.outputFiles[0].text.replace(/[ \t]+$/gm, ""),
  );
}
