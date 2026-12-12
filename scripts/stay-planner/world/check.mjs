import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import assert from "node:assert/strict";
import { renderAnswerHtml } from "../../../src/answer-html.ts";
const out = ".runtime/walk/";
mkdirSync(out, { recursive: true });
const demo = JSON.parse(
  readFileSync("examples/visual-nagoya-afternoon-answer.json", "utf8"),
);
writeFileSync(out + "runtime.html", renderAnswerHtml(demo));
const b = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const errors = [];
  const page = await b.newPage({
    viewport: process.env.CI
      ? { width: 756, height: 474 }
      : { width: 1280, height: 780 },
    acceptDownloads: true,
  });
  page.setDefaultTimeout(process.env.CI ? 90000 : 30000);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (msg) => {
    if (/Shader Error|WebGL: INVALID|Content Security Policy/i.test(msg.text()))
      errors.push(msg.text().slice(0, 250));
  });
  await page.route(/^https?:/, (r) => r.abort());
  const snap = (name) =>
    page.screenshot({ path: out + name + ".jpg", quality: 92 });
  const op = (name) => page.click('[data-op="' + name + '"]:visible');
  const state = () =>
    page.evaluate(() =>
      JSON.parse(document.querySelector(".view").dataset.state),
    );
  const ready = (key) =>
    page.waitForFunction(
      (key) =>
        JSON.parse(
          document.querySelector(".view")?.dataset.state ?? "[]",
        )[6] === key,
      key,
      { timeout: 30000 },
    );
  await page.goto(pathToFileURL("docs/stay-planner.html").href);
  await page.click("#walkAll");
  await ready("lake");
  // Require a real, nonblank WebGL frame even when offline or using software GL.
  const checkFrame = async () => {
    const shot = readFileSync(out + "postcard.png");
    const colors = await page.evaluate(async (encoded) => {
      const image = new Image();
      image.src = "data:image/png;base64," + encoded;
      await image.decode();
      const tile = document.createElement("canvas");
      tile.width = 64;
      tile.height = 40;
      const ctx = tile.getContext("2d");
      ctx.drawImage(image, 0, 0, 64, 40);
      const rgba = ctx.getImageData(0, 0, 64, 40).data,
        values = new Set();
      for (let i = 0; i < rgba.length; i += 4)
        values.add(
          (rgba[i] >> 4) * 256 + (rgba[i + 1] >> 4) * 16 + (rgba[i + 2] >> 4),
        );
      return values.size;
    }, shot.toString("base64"));
    assert.ok(
      colors > 32,
      "Expected a textured scene, got " + colors + " quantized colours",
    );
  };
  await snap("arrival");
  await op("field");
  assert.match(
    await page.locator(".fieldLinks").innerText(),
    /ストリートビュー/,
  );
  await page.locator(".memory").evaluate((img) => img.decode());
  await page.keyboard.press("Escape");
  await page.locator(".sheet").waitFor({ state: "hidden" });
  assert.ok(await page.locator("#journey-walk").isVisible());
  await page.keyboard.down("Shift");
  await page.keyboard.down("w");
  await page.waitForFunction(
    () => JSON.parse(document.querySelector(".view").dataset.state)[2] < -5,
    null,
    { timeout: process.env.CI ? 150000 : 60000 },
  );
  await page.keyboard.up("w");
  await page.keyboard.up("Shift");
  await page.keyboard.press("e");
  assert.match(await page.locator(".sheet").innerText(), /弁天島の記憶/);
  await op("next");
  await ready("east");
  await op("field");
  assert.equal(await page.locator(".fieldLinks a").count(), 2);
  await page.keyboard.press("Escape");
  await page.locator(".sheet").waitFor({ state: "hidden" });
  assert.ok(await page.locator("#journey-walk").isVisible());
  await op("sound");
  await op("sound");
  await op("time");
  await op("help");
  await page.keyboard.press("Escape");
  await page.locator(".sheet").waitFor({ state: "hidden" });
  assert.ok(await page.locator("#journey-walk").isVisible());
  await op("list");
  await page.click('[data-warp="4"]');
  await ready("hill");
  await page.keyboard.down("Shift");
  await page.keyboard.down("w");
  await page.keyboard.down("Space");
  await page.waitForFunction(
    () => JSON.parse(document.querySelector(".view").dataset.state)[4],
  );
  await page.waitForFunction(
    () => JSON.parse(document.querySelector(".view").dataset.state)[2] < 101,
  );
  assert.equal((await state())[4], true, "glider stays open beyond launch");
  await snap("glide");
  for (const k of ["Shift", "w", "Space"]) await page.keyboard.up(k);
  const download = page.waitForEvent("download");
  await op("photo");
  const photo = await download;
  await photo.saveAs(out + "postcard.png");
  await checkFrame();
  assert.ok(readFileSync(out + "postcard.png").length > 5000);
  await op("exit");
  assert.ok(await page.isHidden("#journey-walk"));
  await page.selectOption("#nights", "3");
  await page.click('[data-index="3"]');
  await page.click("#walkDay");
  await ready("art");
  await snap("garden");
  assert.equal(await page.locator(".trail [data-route]").count(), 4);
  for (const [route, key] of [
    [1, "east"],
    [2, "osu"],
    [3, "art"],
  ]) {
    await page.click('[data-route="' + route + '"]');
    await ready(key);
    await page.keyboard.down("Shift");
    await page.keyboard.down("w");
    await page.waitForFunction(
      () => !document.querySelector(".cardinal").hidden,
      null,
      { timeout: process.env.CI ? 150000 : 60000 },
    );
    await page.keyboard.up("w");
    await page.keyboard.up("Shift");
    await page.keyboard.press("e");
    await page.locator(".sheet").waitFor({ state: "visible" });
    assert.match(await page.locator(".sheet").innerText(), /の記憶/);
    if (key !== "art") await op("resume");
  }
  await op("festival");
  await ready("lake");
  await page.waitForTimeout(1800);
  await snap("festival");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.click('[data-route="0"]');
  await ready("lake");
  await snap("phone");
  const stick = await page.locator(".stick").boundingBox();
  await page.mouse.move(stick.x + 52, stick.y + 10);
  await page.mouse.down();
  await page.waitForFunction(
    () => JSON.parse(document.querySelector(".view").dataset.state)[2] < 19,
  );
  await page.mouse.up();
  await op("exit");
  await page.goto(pathToFileURL(out + "runtime.html").href);
  await page.click("#walk-generated");
  await ready("art");
  assert.equal((await state())[6], "art");
  await op("exit");
  assert.deepEqual(errors, []);
  await page.close();
  console.log(
    "Journey world: keyboard, discovery, night count, glide, map, capture, narrow viewport, saved answer OK",
  );
} finally {
  await b.close();
}
