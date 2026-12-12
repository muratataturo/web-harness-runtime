import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { regions, axes } from "./regions.js";
const out = ".runtime/city/";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage({
    viewport: process.env.CI
      ? { width: 700, height: 530 }
      : { width: 1280, height: 800 },
  });
  const issues = [];
  page.setDefaultTimeout(90000);
  page.on("pageerror", (e) => issues.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error" || /WebGL: INVALID/.test(m.text()))
      issues.push(m.text().slice(0, 260));
  });
  await page.route(/^https?:/, (r) => {
    issues.push("external request");
    return r.abort();
  });
  await page.goto(
    pathToFileURL(
      process.argv.includes("--portable")
        ? out + "Tokai.html"
        : "docs/tokai-city.html",
    ).href,
  );
  async function ready() {
    await page.waitForFunction(
      () =>
        document.querySelector("#load").hidden ||
        document.querySelector("#load").textContent.includes("できません"),
    );
    assert.deepEqual(issues, []);
    assert.ok(await page.isHidden("#load"));
  }
  const snap = (key) =>
    page.screenshot({ path: out + "screen-" + key + ".jpg", quality: 90 });
  async function position() {
    const url = new URL(await page.getAttribute("#street", "href"));
    assert.equal(url.hostname, "www.google.com");
    return url.searchParams.get("viewpoint").split(",").map(Number);
  }
  await ready();
  for (const [slug, region, x, z] of [
    ["art", "sakae", -160, -225],
    ["osu", "sakae", 184, 381],
    ["east", "east", -124, -62],
    ["lake", "lake", 136, 5],
  ]) {
    if (slug !== "art") await page.click("[data-key=" + slug + "]");
    await ready();
    assert.equal(
      await page.getAttribute("[data-key=" + slug + "]", "aria-pressed"),
      "true",
    );
    const [u, v] = axes(regions[region]).xy(...(await position()));
    assert.ok(Math.hypot(u - x, v - z) < 3, slug + " starting position");
    await snap(slug);
    if (slug === "osu") {
      await page.keyboard.down("w");
      await page.waitForFunction(
        () =>
          Number(
            document
              .querySelector("#stats")
              .textContent.match(/歩行 (\d+)/)?.[1],
          ) >= 3,
      );
      await page.keyboard.up("w");
      const [next] = axes(regions.sakae).xy(...(await position()));
      assert.ok(next < u - 2, "walk west beneath the roof");
      await page.click("#eye");
      assert.equal(await page.getAttribute("#eye", "aria-pressed"), "true");
      await page.click("#details");
      await page.uncheck("#fill");
      await page.keyboard.press("Escape");
      await page.waitForFunction(() =>
        document.querySelector("#stats").textContent.includes("補完なし"),
      );
      await page.click("#details");
      await page.check("#fill");
      await page.keyboard.press("Escape");
    }
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click("#mode");
  await page.waitForFunction(() =>
    document.querySelector("#stats").textContent.includes("散策"),
  );
  await page.waitForTimeout(1200);
  await snap("mobile");
  const file = page.waitForEvent("download");
  await page.click("#snap");
  assert.match((await file).suggestedFilename(), /jpg$/);
  assert.deepEqual(issues, []);
  console.log(
    "Four viewpoints, geolocation, offline walk, arcade clearance, materials and photo capture verified.",
  );
} finally {
  await browser.close();
}
