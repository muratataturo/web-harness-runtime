import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { mkdirSync } from "node:fs";
import assert from "node:assert/strict";
const dir = ".runtime/japan/";
mkdirSync(dir, { recursive: true });
const standalone = process.argv.includes("--standalone");
const url = pathToFileURL(
  standalone ? ".runtime/Japan.html" : "docs/japan/index.html",
).href;
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const width of [1280, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 820 },
      deviceScaleFactor: process.env.CI ? 0.65 : 1,
    });
    p.setDefaultTimeout(90000);
    const issues = [];
    p.on("pageerror", (e) => {
      console.log(e.message.slice(0, 160));
      issues.push(e.message);
    });
    p.on("console", (m) => {
      if (m.type() === "error") {
        console.log(m.text().slice(0, 160));
        issues.push(m.text().slice(0, 160));
      }
    });
    await p.route(/^https?:/, (r) => {
      issues.push(r.request().url());
      return r.abort();
    });
    await p.goto(url);
    const shot = (key) =>
      p.screenshot({
        path: dir + "tour-" + width + "-" + key + ".jpg",
        quality: 92,
      });
    const pictures = async () => {
      await p.waitForFunction(() =>
        [...document.querySelectorAll(".preview img")].every(
          (i) => i.complete && i.naturalWidth > 0,
        ),
      );
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    };
    await p.waitForSelector("#enter:enabled");
    await pictures();
    await p
      .locator("#tour")
      .evaluate((b) => b.closest("section").scrollIntoView());
    await shot("route");
    const f = p.frameLocator("iframe");
    async function scene(name, inside = false) {
      await f
        .locator(
          "body[data-mode=" +
            (inside ? "inside" : "outside") +
            "] #loading[hidden]",
        )
        .waitFor({ state: "attached" });
      const stop = await f.locator("#world").evaluate((c) => ({
        name: window.sceneStop.name,
        key: window.sceneStop.key,
        w: c.width,
        fit: document.documentElement.scrollWidth <= innerWidth,
      }));
      assert.equal(stop.name, name);
      assert(stop.w > 200 && stop.fit);
      assert.equal(await p.innerText("#viewTitle"), name);
      console.log(width, stop.key, stop.name, inside ? "inside" : "outside");
    }
    await p.click("#tour");
    await scene("尾道駅");
    await p.click("#next");
    await scene("尾道本通り商店街");
    await shot("arcade");
    await f.locator("#inside").click();
    await scene("尾道本通り商店街", true);
    await shot("shop");
    await p.click("#next");
    await scene("千光寺公園");
    assert(await f.locator("#inside").isHidden());
    await f.locator("[data-view='1']").click();
    await shot("lookout");
    await p.click("#next");
    await scene("尾道市立美術館");
    await f.locator("#inside").click();
    await scene("尾道市立美術館", true);
    await shot("art");
    await p.click("#next");
    await p.waitForSelector("iframe", { state: "detached" });
    await p.selectOption("#length", "0");
    assert.equal(await p.locator("#routes .scene").count(), 3);
    await p.selectOption("#length", "2");
    assert.equal(await p.locator("#routes .scene").count(), 8);
    await p.selectOption("#length", "3");
    await pictures();
    assert.equal(await p.locator("#routes .scene").count(), 10);
    await p.click(".scene[data-step='3']");
    await scene("尾道市立美術館");
    await p.click("#next");
    await scene("竹原駅");
    assert.match(await p.innerText("#progress"), /DAY 2/);
    await p.click("#close");
    await p.click(".inset[data-step='9']");
    await scene(await p.evaluate(() => window.areas[67].dish), true);
    assert.match(await p.innerText("#progress"), /DAY 3/);
    await p.click("#close");
    if (!process.env.CI) {
      for (const role of ["rent", "inns", "food"]) {
        await p.click('.inset[data-stay="' + role + '"]');
        await scene(await p.innerText("#viewTitle"), true);
        await p.click("#close");
      }
      await p.evaluate(() => (location.hash = "area-42"));
      await p.waitForFunction(
        () => document.getElementById("city").textContent === "浜松",
      );
      await p.selectOption("#length", "1");
      await pictures();
      await p.click(".inset[data-step='1']");
      await scene("浜松市楽器博物館", true);
      await shot("music");
      await f.locator("#outside").click();
      await scene("浜松市楽器博物館");
      await p.click("#close");
    }
    assert.deepEqual(issues, []);
    await p.close();
  }
} finally {
  await browser.close();
}
