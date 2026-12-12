import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
import { build } from "esbuild";
import { areas } from "./areas.js";
import { views, details } from "./views.js";
import { dir } from "./fetch.mjs";
const src = (f) => read("scripts/stay-planner/city/" + f, "utf8");
const bundle = await build({
  entryPoints: ["scripts/stay-planner/journeys/scene.js"],
  bundle: true,
  loader: { ".webp": "dataurl" },
  write: false,
  format: "iife",
  legalComments: "inline",
  minify: true,
});
const docs = process.argv.includes("--docs");
const out = "docs/journeys/";
const runtime =
  "/*! " +
  read("node_modules/three/LICENSE", "utf8") +
  "*/\n" +
  bundle.outputFiles[0].text.replace(/[ \t]+$/gm, "");
if (docs) {
  mkdirSync(out, { recursive: true });
  write(out + "scene.js", runtime);
}
for (const [id, area] of Object.entries(areas)) {
  const home = dir + id + "/",
    raw = JSON.parse(read(home + "district.json"));
  const settings =
    "window.shops=window.cityArt[0];window.journey=" +
    JSON.stringify({ id, area, views: views[id] }) +
    ";";
  let scripts;
  if (docs) {
    // External scripts work over file://. Load the active district only.
    const dest = out + id + "/";
    mkdirSync(dest, { recursive: true });
    const data = JSON.stringify(raw);
    const tags = [];
    for (let i = 0; i < data.length; i += 900000) {
      const file = "mesh-" + tags.length + ".js";
      write(
        dest + file,
        "window.cityParts.push(" +
          JSON.stringify(data.slice(i, i + 900000)) +
          ");\n",
      );
      tags.push('<script src="' + file + '"></script>');
    }
    write(dest + "counts.json", JSON.stringify(raw.counts) + "\n");
    scripts = `<script src="../../city-data/art.js"></script><script>${settings}window.cityParts=[];</script>
     ${tags.join("\n")}
     <script>window.districts={${id}:JSON.parse(window.cityParts.join(""))};window.cityParts=[];</script>
     <script src="../scene.js"></script>`;
  } else {
    const js =
      read("docs/city-data/art.js", "utf8") +
      settings +
      "window.districts=" +
      JSON.stringify({ [id]: raw }) +
      ";" +
      runtime;
    scripts =
      "<script>" + js.replaceAll("</script", "<\\/script") + "</script>";
  }
  let html = src("index.html")
    .replaceAll("東海", area.city)
    .replace(
      /店先、人物.*?演出です。/,
      "樹木・路面・空・画像のない外壁は補完です。" + details[id],
    )
    .replace(
      /名古屋市 2022[\s\S]*?を加工（/,
      area.city + " " + area.year + " 建築物・道路を加工（",
    )
    .replace("弁天島は", "地表は")
    .replace(
      /<link rel="stylesheet".+>/,
      () =>
        "<style>" +
        src("view.css") +
        " @media(max-width:480px){nav button{padding-inline:9px}} </style>",
    )
    .replace(
      /<script src="city-data\/shops.js"[\s\S]*?<\/body>/,
      () => scripts + "</body>",
    );
  write((docs ? out + id + "/" : home) + "Walk.html", html);
}
