import { build } from "esbuild";
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { planBook } from "../local-journeys/compile.mjs";
import { photos, places } from "../local-journeys/data.mjs";
const nagoya = planBook().nagoya.routes;
const routes = Object.fromEntries(
  Object.entries({
    art: "写真と光",
    east: "東山の冬",
    osu: "大須のからくり",
  }).map(([k, name]) => [k, nagoya.find((r) => r.short === name).steps]),
);
const fileNames = readdirSync("docs/answer-assets");
const images = {};
for (const [name, [prefix, alt, url]] of Object.entries(photos)) {
  const [file, ...rest] = fileNames.filter((f) => f.startsWith(prefix));
  if (
    !file ||
    rest.length ||
    !file.startsWith(
      createHash("sha256")
        .update(readFileSync("docs/answer-assets/" + file))
        .digest("hex"),
    )
  )
    throw Error(prefix);
  images[name] = ["answer-assets/" + file, alt, url];
}
const result = await build({
  entryPoints: ["scripts/stay-planner/client.js"],
  format: "iife",
  bundle: true,
  minify: true,
  write: false,
  loader: { ".png": "dataurl" },
  outfile: "app.js",
  legalComments: "inline",
});
const asset = (ext) =>
  result.outputFiles.find((f) => f.path.endsWith(ext)).text;
const used = [
  "sunset",
  "gate",
  "facade",
  "karakuri",
  "brico",
  "zphoto",
  "instruments",
  "gyoza",
  "cake",
  "light",
  "cafe",
  "wave",
  "rocket",
];
const data = {
  routes,
  places,
  images: Object.fromEntries(used.map((k) => [k, images[k]])),
};
const html = `<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>冬の寄り道帖 ｜ 浜松から名古屋へ</title><style>${asset(".css")}${readFileSync("web/tokai-world.css", "utf8")}</style><body><main></main><script type="application/json" id="data">${JSON.stringify(data).replaceAll("<", "\\u003c")}</script><script>${readFileSync("web/tokai-world.js", "utf8")}</script><script>${asset(".js").replaceAll("</script", "<\\/script")}</script></body></html>\n`;
const file = "docs/stay-planner.html";
if (process.argv.includes("--check")) {
  if (readFileSync(file, "utf8") !== html)
    throw Error("Run node scripts/stay-planner/generate.mjs");
} else writeFileSync(file, html);
if (process.argv.includes("--portable")) {
  mkdirSync(".runtime/days", { recursive: true });
  const output = ".runtime/days/itinerary.html";
  await import("./city/build.mjs");
  let standalone = html.replaceAll("tokai-city.html", "../city/Tokai.html");
  for (const [src] of Object.values(data.images)) {
    const mime = src.endsWith(".png")
      ? "png"
      : src.endsWith(".webp")
        ? "webp"
        : "jpeg";
    standalone = standalone.replaceAll(
      src,
      "data:image/" +
        mime +
        ";base64," +
        readFileSync("docs/" + src).toString("base64"),
    );
  }
  writeFileSync(output, standalone);
  writeFileSync(
    ".runtime/days/offline.html",
    standalone
      .replace('<html lang="ja">', '<html lang="ja" data-offline>')
      .replace(
        "</body>",
        "<script>document.getElementById('walkAll').click()</script></body>",
      ),
  );
  writeFileSync(
    ".runtime/days/explore.html",
    standalone.replace(
      "</body>",
      "<script>document.getElementById('walkAll').click()</script></body>",
    ),
  );
}
