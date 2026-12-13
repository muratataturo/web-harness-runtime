import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { pathToFileURL } from "node:url";
const dir = ".runtime/japan/";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const width of [1280, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 880 },
    });
    // SwiftShader on CI can take seconds per frame. Step the same scene
    // deterministically instead of competing with a continuous WebGL loop.
    p.setDefaultTimeout(90000);
    if (process.env.CI) {
      const time = new Date("2026-12-13T00:00:00Z");
      await p.clock.install({ time });
      await p.clock.pauseAt(new Date(time.getTime() + 60000));
    }
    const paint = async (frames = 1) => {
      if (process.env.CI) await p.clock.runFor(16 * frames + 1);
    };
    const issues = [];
    p.on("pageerror", (err) => {
      issues.push(err.message);
      console.log("error", err.message.slice(0, 150));
    });
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 180));
    });
    await p.route(/^https?:/, (r) => {
      issues.push(r.request().url());
      return r.abort();
    });
    const standalone = process.argv.includes("--standalone");
    const url = pathToFileURL(
      standalone ? ".runtime/Japan.html" : "docs/japan/index.html",
    ).href;
    await p.goto(url);
    const ready = async () => {
      await p.waitForSelector("#enter:enabled");
      await p.locator("#photo").evaluate((el) => el.decode());
    };
    await ready();
    const shot = (name) =>
      p.screenshot({ path: dir + width + "-" + name + ".jpg", quality: 91 });
    await shot("atlas");
    assert.equal(await p.locator("#grid button").count(), 94);
    await p.click("#sky");
    await shot("air");
    await p.click("#draw");
    await p.click("#save");
    await p.selectOption("#length", "3");
    assert.equal(await p.locator(".day").count(), 3);
    await p.click("#pair");
    await ready();
    assert.equal(await p.locator("#city").textContent(), "竹原");
    await p.click("#save");
    assert.equal(await p.locator(".comp").count(), 2);
    await p.fill("#search", "首里");
    assert.equal(await p.locator("#grid button").count(), 1);
    await p.click("#grid button");
    await ready();
    assert.equal(await p.locator("#city").textContent(), "首里");
    await p.click("#clear");
    await p.selectOption("#type", "1");
    assert.equal(await p.locator("#grid button").count(), 47);
    await p.check("#verified");
    assert((await p.locator("#grid button").count()) >= 25);
    await p.click("#clear");
    for (const id of width === 1280 ? [66, 0, 93] : [43]) {
      await p.evaluate((i) => {
        location.hash = "area-" + i;
        scrollTo(0, 0);
      }, id);
      await p.waitForFunction(
        (i) =>
          document.querySelector("#city").textContent === window.areas[i].name,
        id,
      );
      await ready();
      await p.click("#enter");
      const f = p.frameLocator("iframe");
      await f.locator("h1").filter({ hasText: "駅周辺" }).waitFor();
      await paint();
      await f
        .locator("#load[hidden]")
        .waitFor({ state: "attached", timeout: 45000 });
      await f.locator("#stats").filter({ hasText: "上空" }).waitFor();
      await shot("walk" + id);
      console.log(width, id, "walk");
      await f.locator("nav button").nth(1).click();
      await f.locator("h1").filter({ hasText: "通りを歩く" }).waitFor();
      await paint();
      await f.locator("#stats").filter({ hasText: "散策" }).waitFor();
      await f.locator("#eye").click();
      // Walking HUD updates every fourth frame.
      await paint(4);
      await f.locator("#stats").filter({ hasText: "一人称" }).waitFor();
      await p.keyboard.down("w");
      if (process.env.CI) await paint(2);
      else await p.waitForTimeout(1000);
      await p.keyboard.up("w");
      await shot("eye" + id);
      assert(
        (await f.locator("#street").getAttribute("href")).includes(
          "viewpoint=",
        ),
      );
      await p.click("#close");
      await p.waitForSelector("iframe", { state: "detached" });
    }
    if (process.argv.includes("--all")) {
      for (let i = 0; i < 94; i++) {
        await p.evaluate((i) => {
          location.hash = "area-" + i;
        }, i);
        await p.waitForFunction(
          (i) =>
            document.querySelector("#city").textContent ===
            window.areas[i].name,
          i,
        );
        await ready();
        assert(
          await p.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
          String(i),
        );
      }
      console.log("all 94 OK", width);
    }
    assert.deepEqual(issues, []);
    await p.close();
  }
} finally {
  await browser.close();
}
