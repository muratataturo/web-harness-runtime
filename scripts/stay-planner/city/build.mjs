import { build } from "esbuild";
import {
  readFileSync as read,
  writeFileSync as write,
  mkdirSync,
} from "node:fs";
const base = "scripts/stay-planner/city/";
const doc = "docs/city-data/";
const get = (f) => read(f, "utf8");
const result = await build({
  entryPoints: [base + "runtime.js"],
  format: "iife",
  bundle: true,
  write: false,
  loader: { ".webp": "dataurl" },
  legalComments: "inline",
  minify: true,
});
const js =
  "/*! " +
  get("node_modules/three/LICENSE") +
  "*/\n" +
  result.outputFiles[0].text
    .replace(/[ \t]+$/gm, "")
    .replaceAll("</script", "<\\/script");
const css = get(base + "view.css");
const html = get(base + "index.html");
const interiors =
  'window.shops="data:image/webp;base64,' +
  read(base + "shops.webp").toString("base64") +
  '";\n';
const materials =
  "window.cityArt=" +
  JSON.stringify(
    ["facades", "trees"].map(
      (name) =>
        "data:image/webp;base64," +
        read(base + name + ".webp").toString("base64"),
    ),
  ) +
  ";\n";
for (const [file, content] of [
  [doc + "shops.js", interiors],
  [doc + "art.js", materials],
  [doc + "view.js", js],
  [doc + "view.css", css],
  ["docs/tokai-city.html", html],
]) {
  if (process.argv.includes("--check")) {
    if (get(file) !== content)
      throw Error("Rebuild " + file + " with node " + base + "build.mjs");
  } else write(file, content);
}
const manifest = JSON.parse(get(doc + "manifest.json"));
const data = {};
for (const [key, { files, counts }] of Object.entries(manifest)) {
  const parts = Array.from({ length: files }, (_, i) => {
    const src = get(doc + key + "-" + i + ".js");
    const match = src.match(/^window\.cityParts\.push\((".+")\);\s*$/);
    return JSON.parse(match[1]);
  });
  const raw = JSON.parse(parts.join(""));
  if (
    JSON.stringify(raw.counts) !== JSON.stringify(counts) ||
    !raw.ground ||
    !raw.street ||
    !raw.data.length
  )
    throw Error("Broken data " + key);
  data[key] = raw;
}
if (process.argv.includes("--portable")) {
  mkdirSync(".runtime/city/", { recursive: true });
  const bundle = materials + interiors + js;
  write(
    ".runtime/city/Tokai.html",
    html
      .replace('<script src="city-data/shops.js"></script>', "")
      .replace('<script src="city-data/art.js"></script>', "")
      .replace(/<link rel="stylesheet".+>/, () => `<style>${css}</style>`)
      .replace(
        '<script src="city-data/view.js"></script>',
        () =>
          `<script>window.districts=${JSON.stringify(data).replaceAll("<", "\\u003c")};${bundle}</script>`,
      ),
  );
}
