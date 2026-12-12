import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const out = ".runtime/neighborhood/";
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const width of [1280, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 860 },
    });
    const issues = [];
    p.on("pageerror", (e) => {
      issues.push(e.message);
      console.log(e.message.slice(0, 140));
    });
    await p.route(/^https?:/, (r) => {
      issues.push(r.request().url());
      return r.abort();
    });
    const time = new Date("2026-12-12T03:00:00Z");
    await p.clock.install({ time });
    await p.clock.pauseAt(new Date(time.getTime() + 60000));
    const paint = () => p.clock.runFor(20);
    const fits = async () =>
      assert(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    const shot = (name) =>
      p.screenshot({ path: out + name + width + ".jpg", quality: 88 });
    p.setDefaultTimeout(30000);
    await p.goto(
      pathToFileURL(
        process.argv.includes("--standalone")
          ? ".runtime/Neighborhood.html"
          : "docs/neighborhood/index.html",
      ).href,
    );
    await fits();
    await shot("guide");
    for (const id of ["port", "senso"]) {
      console.log(id, width);
      await p.click("[data-city=" + id + "]");
      await p.fill("#date", "2026-12-17");
      await p.selectOption("#nights", "2");
      assert.equal(await p.locator(".tabs button").count(), 3);
      if (id === "senso") {
        await p.click("[data-id=J000126595]");
        assert.match(await p.innerText("#notice"), /代案/);
      }
      await p.click('[data-day="1"]');
      await p.locator(".map").scrollIntoViewIfNeeded();
      await fits();
      await shot(id + "-route");
      await p.click("#hero button");
      const f = p.frameLocator("iframe");
      await f
        .locator("h1")
        .filter({ hasText: id === "port" ? "汽車道" : "雷門" })
        .waitFor();
      await paint();
      await f.locator("#load").waitFor({ state: "hidden" });
      await shot(id + "-walk");
      assert.match(
        await f.locator("#street").getAttribute("href"),
        /map_action=pano/,
      );
      for (const k of ["駅前", "宿", "食事"]) {
        await f.getByRole("button", { name: k, exact: true }).click();
        await paint();
        await f.locator("h1").filter({ hasText: k }).waitFor();
      }
      assert.match(
        await f.locator("#source").getAttribute("href"),
        /^https:\/\/www\.hotpepper\.jp\/strJ/,
      );
      await shot(id + "-food");
      await f.locator("#nearby").click();
      await p.locator("#walk").waitFor({ state: "hidden" });
      await p.fill("#price", "19450");
      await p.click("#quote button");
      assert.match(await p.innerText("#summary"), /19,450/);
      await p.click("#save");
      await p.selectOption("#nights", "1");
      assert.doesNotMatch(await p.innerText("#summary"), /19,450/);
      await p.click('[data-restore="0"]');
      assert.match(await p.innerText("#summary"), /19,450/);
      await p.click(".learn summary");
      await p.fill("#meters", "500");
      await p.click("#learn button");
      assert.match(await p.innerText("#agenda"), /分速50/);
      await p.click(".learn summary");
      await fits();
    }
    await p.reload();
    assert.match(await p.innerText("#agenda"), /分速50/);
    assert.deepEqual(issues, []);
    await p.close();
  }
} finally {
  await browser.close();
}
