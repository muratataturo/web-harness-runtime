import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const out = ".runtime/days";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  headless: true,
});
try {
  for (const width of [1280, 390]) {
    const errors = [];
    const page = await browser.newPage({ viewport: { width, height: 940 } });
    page.on("pageerror", (e) => errors.push(e.message));
    await page.route(/^https?:/, (route) =>
      route.fulfill({ status: 403, body: "Access blocked" }),
    );
    await page.goto(
      pathToFileURL(
        process.argv.includes("--portable")
          ? out + "/itinerary.html"
          : "docs/stay-planner.html",
      ).href,
    );
    const text = (selector) =>
      page.locator(selector).innerText({ timeout: 2500 });
    await page
      .waitForFunction(
        () =>
          document
            .querySelector("#caption")
            ?.textContent.includes("取得できない"),
        null,
        { timeout: 3500 },
      )
      .catch(() =>
        assert.fail(JSON.stringify(errors) + " map fallback missing"),
      );
    await page.screenshot({ path: out + "/screen" + width + ".png" });
    if (width === 1280)
      await page.pdf({
        path: out + "/comparison.pdf",
        format: "A4",
        printBackground: true,
      });
    assert.match(await text("#changes"), /休園/);
    assert.match(await text("#changes"), /76,700/);
    assert.match(await text("#detail"), /ズーボ/);
    await page.click("#back");
    assert.match(await text("#changes"), /差額なし/);
    await page.click("#next");
    await page.click("#extend");
    assert.equal(await page.locator(".card").count(), 4);
    await page.click('[data-index="3"]');
    assert.match(await text("#detail"), /屈折/);
    await page.selectOption("#nights", "1");
    assert.equal(await page.locator(".card").count(), 2);
    await page.selectOption("#priority", "art");
    assert.match(await text("#detail"), /美術館/);
    await page.click("#pin");
    await page.fill("#room", "15000");
    await page.locator("#room").blur();
    assert.match(await text("#changes"), /＋¥1,000/);
    await page.reload();
    assert.match(await text("#changes"), /＋¥1,000/);
    await page.click("#next");
    assert.match(await text("#changes"), /この日程では休み/);
    await page.click("#reset");
    await page.selectOption("#start", "2026-12-23");
    await page.click('[data-index="0"]');
    assert.match(await text("#detail"), /楽器博物館の休館日/);
    await page.click("#next");
    assert.ok(await page.isDisabled("#next"));
    for (const n of ["1", "2", "3"]) {
      await page.selectOption("#nights", n);
      assert.ok(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        "overflow " + width,
      );
    }
    assert.deepEqual(errors, []);
    await page.close();
    console.log("stay planner OK", width);
  }
} finally {
  await browser.close();
}
