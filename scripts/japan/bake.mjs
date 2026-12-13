import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import fs from "node:fs";
import { stopAt, stay } from "./tour.js";
const dir = ".runtime/japan/previews/";
fs.mkdirSync(dir, { recursive: true });
const areas = JSON.parse(
  fs
    .readFileSync("docs/japan/catalog.js", "utf8")
    .split("window.areas=")[1]
    .trim()
    .slice(0, -1),
);
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
const errors = [];
try {
  const ids = process.argv
    .slice(2)
    .filter((i) => /^\d+$/.test(i))
    .map(Number);
  const selected = ids.length
    ? ids
    : [66, 42, ...areas.map((a) => a.id).filter((n) => n !== 66 && n !== 42)];
  for (let from = 0; from < selected.length; from += 10) {
    const page = await browser.newPage({
      viewport: { width: 384, height: 240 },
    });
    page.on("pageerror", (e) => {
      errors.push(e.message);
      console.log(e.message.slice(0, 180));
    });
    page.on("console", (m) => {
      if (m.type() === "error") {
        console.log(m.text().slice(0, 250));
        errors.push(m.text());
      }
    });
    await page.goto(pathToFileURL("docs/japan/stage.html").href);
    await page.waitForFunction(() => window.preview);
    for (const id of selected.slice(from, from + 10)) {
      const r = areas[id];
      const steps = [0, 1, 2, 3, 4].map((i) => stopAt(r, i));

      for (const k of ["rent", "food", "inns"])
        if (r[k]) steps.push(stay(r, k));
      for (const step of steps) {
        if (step.relief != null)
          step.data = JSON.parse(
            fs
              .readFileSync(
                "docs/japan/data/relief-" + step.relief + ".js",
                "utf8",
              )
              .split("window.relief=")[1]
              .trim()
              .slice(0, -1),
          );

        if (step.data)
          step.data.detail = JSON.parse(
            fs
              .readFileSync(
                "docs/japan/data/near-" + step.relief + ".js",
                "utf8",
              )
              .split("window.relief.detail=")[1]
              .trim()
              .slice(0, -1),
          );
        for (const inside of step.inside ? [false, true] : [false]) {
          const path = dir + step.key + (inside ? "-in" : "") + ".webp";

          const data = await page.evaluate(
            ([s, b]) => window.preview(s, b),
            [step, inside],
          );
          const raw = Buffer.from(data.split(",")[1], "base64");
          if (errors.length || raw.length < 850)
            throw Error(step.name + " " + raw.length);
          fs.writeFileSync(path, raw);
        }
      }
      console.log(id, r.name);
    }
    await page.close();
  }
} finally {
  await browser.close();
}
