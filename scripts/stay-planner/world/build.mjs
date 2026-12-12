import { build } from "esbuild";
import { readFileSync, writeFileSync } from "node:fs";
const result = await build({
  entryPoints: ["scripts/stay-planner/world/entry.js"],
  bundle: true,
  loader: { ".webp": "dataurl" },
  format: "iife",
  minify: true,
  legalComments: "inline",
  write: false,
  outfile: "web/tokai-world.js",
});
for (const file of result.outputFiles) {
  const js = file.path.endsWith(".js");
  const contents =
    (js
      ? "/*! " + readFileSync("node_modules/three/LICENSE", "utf8") + "*/\n"
      : "") +
    file.text.replace(/[ \t]+$/gm, "").replaceAll("</script", "<\\/script");
  if (process.argv.includes("--check")) {
    if (readFileSync(file.path, "utf8") !== contents)
      throw Error("Rebuild with node scripts/stay-planner/world/build.mjs");
  } else writeFileSync(file.path, contents);
}
