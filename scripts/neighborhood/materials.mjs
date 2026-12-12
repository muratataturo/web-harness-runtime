// Repack verified Poly Haven source files as local scripts for file:// use.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { createCanvas, loadImage } from "@napi-rs/canvas";
const dir = ".runtime/surfaces/";
const target = "docs/neighborhood/materials/";
const sources = JSON.parse(readFileSync("scripts/neighborhood/materials.json"));
const result = {};
mkdirSync(dir, { recursive: true });
mkdirSync(target, { recursive: true });
for (const [key, { name, files }] of Object.entries(sources)) {
  for (const [channel, source] of Object.entries(files)) {
    const path = dir + name + channel + ".jpg";
    if (!existsSync(path) && process.argv.includes("--download")) {
      if (new URL(source.url).origin !== "https://dl.polyhaven.org")
        throw Error("Unknown asset host");
      writeFileSync(
        path,
        execFileSync(
          "curl",
          [
            "-fsS",
            "--max-time",
            "60",
            "-A",
            "web-harness-runtime/0.3",
            source.url,
          ],
          { maxBuffer: 25000000 },
        ),
      );
    }
    const bytes = readFileSync(path);
    if (
      bytes.length !== source.size ||
      createHash("md5").update(bytes).digest("hex") !== source.md5
    )
      throw Error("Source changed " + path);
    const img = await loadImage(bytes);
    const w = channel === "sky" ? 2048 : channel === "Diffuse" ? 1024 : 512;
    const c = createCanvas(w, Math.round((w * img.height) / img.width));
    c.getContext("2d").drawImage(img, 0, 0, w, c.height);
    result[key + channel] =
      "data:image/webp;base64," +
      c
        .toBuffer("image/webp", channel === "nor_gl" ? 94 : 85)
        .toString("base64");
  }
}
const data = JSON.stringify(result);
const parts = Math.ceil(data.length / 810000);
if (
  parts !==
  readFileSync("docs/neighborhood/Visit.html", "utf8").match(
    /materials\/maps-\d+\.js/g,
  )?.length
)
  throw Error("Update the number of map scripts in Visit.html to " + parts);
for (let i = 0; i < parts; i++)
  writeFileSync(
    target + "maps-" + i + ".js",
    "window.surfaceParts.push(" +
      JSON.stringify(data.slice(i * 810000, (i + 1) * 810000)) +
      ");\n",
  );
