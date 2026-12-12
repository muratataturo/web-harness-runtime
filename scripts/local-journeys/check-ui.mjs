import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
});
try {
  for (const width of [1280, 390]) {
    const p = await browser.newPage({ viewport: { width, height: 890 } });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    await p.route(/^https?:/, (r) => r.abort());
    await p.goto(pathToFileURL("docs/local-journeys.html").href);
    for (const city of ["hamamatsu", "nagoya"]) {
      await p.locator('nav a[href="#' + city + '"]').click();
      for (const [label, expected] of [
        ["徒歩で広げる", city === "hamamatsu" ? 1 : 4],
        ["予算を抑える", city === "hamamatsu" ? 4 : 2],
        ["遠くへ", 3],
      ]) {
        await p
          .locator(".suggest")
          .getByText(label, { exact: true })
          .click({ timeout: 3000 });
        await p
          .locator(
            '.choose a[aria-current=true][href="#' +
              city +
              "-" +
              expected +
              '"]',
          )
          .waitFor({ timeout: 3000 });
      }
      for (let i = 0; i < 5; i++) {
        await p.locator('.choose a[href="#' + city + "-" + i + '"]').click();
        await p
          .locator(
            '.choose a[aria-current=true][href="#' + city + "-" + i + '"]',
          )
          .waitFor({ timeout: 2500 });
        await p.waitForTimeout(150);
        const state = await p.evaluate(() => [
          document.documentElement.scrollWidth,
          [...document.querySelectorAll("main img:not(.leaflet-tile)")].filter(
            (im) => !im.naturalWidth,
          ).length,
          document.querySelectorAll(".spot").length,
        ]);
        console.log(city, i, ...state);
        assert.equal(state[0], width);
        assert.equal(state[1], 0);
        assert(state[2] >= 2);
        if (i === 3 || (i === 4 && city === "hamamatsu")) {
          assert.equal(await p.locator(".miss").count(), 1);
          assert.match(
            await p.locator(".maphead a").getAttribute("href"),
            /travelmode=transit/,
          );
        }
        await p
          .locator("#caption")
          .getByText("略図")
          .waitFor({ timeout: 3000 });
        await p.screenshot({
          path: ".runtime/travel/" + city + width + i + ".png",
        });
        await p.locator("[data-pin]").first().click();
        await p.locator(".leaflet-popup").waitFor({ timeout: 2500 });
        await p.locator("[data-step]").last().click();
        assert.deepEqual(errors, []);
      }
    }
    await p.close();
  }
} finally {
  await browser.close();
}
