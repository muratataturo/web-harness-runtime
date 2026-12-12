import { build } from "esbuild";
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { planBook } from "./compile.mjs";
import { photos, places } from "./data.mjs";
const book = planBook();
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
  entryPoints: ["scripts/local-journeys/client.js"],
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
const html = `<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>ふたりの寄り道帖 ｜ 浜松・名古屋</title><style>${asset(".css")}</style><body><header><div>ふたりの寄り道帖 <small>冬号 &nbsp; 01</small></div><nav aria-label="行き先"><a href="#hamamatsu">浜松</a><a href="#nagoya">名古屋</a></nav></header><main></main><script type="application/json" id="data">${JSON.stringify({ book, images, places }).replaceAll("<", "\\u003c")}</script><script>${asset(".js").replaceAll("</script", "<\\/script")}</script></body></html>\n`;
const file = "docs/local-journeys.html";
if (process.argv.includes("--check")) {
  if (readFileSync(file, "utf8") !== html)
    throw Error("Run node scripts/local-journeys/generate.mjs");
} else writeFileSync(file, html);
for (const city of Object.values(book))
  console.log(
    city.name,
    city.routes.map((r) => [r.short, r.price, r.steps.length]),
  );
