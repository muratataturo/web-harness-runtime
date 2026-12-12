import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { plans, alternatives } from "./plans.js";
import { views } from "./views.js";
import { dir } from "./fetch.mjs";
import { mkdirSync } from "node:fs";
const base = process.argv.includes("--docs") ? "docs/journeys/" : dir;
mkdirSync(dir, { recursive: true });
const b = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
const issues = [];
try {
  for (const width of [1280, 390]) {
    const p = await b.newPage({
      viewport: { width, height: width === 390 ? 844 : 800 },
    });
    p.setDefaultTimeout(60000);
    // Step WebGL once per selected viewpoint on software-rendered CI machines.
    // Keep real pointer actions, both viewport sizes, and all scene assertions.
    if (process.env.CI) {
      const time = new Date("2026-01-01T00:00:00Z");
      await p.clock.install({ time });
      await p.clock.pauseAt(new Date(time.getTime() + 60000));
    }
    const paint = async () => {
      if (process.env.CI) await p.clock.runFor(17);
    };
    p.on("pageerror", (e) => {
      issues.push(e.message.slice(0, 100));
      console.error(issues.at(-1));
    });
    await p.route(/^https?:/, (r) => {
      issues.push(r.request().url());
      return r.abort();
    });
    const shot = (s) =>
      p.screenshot({ path: dir + s + width + ".jpg", quality: 85 });
    const fits = async () =>
      assert.ok(
        await p.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    await p.goto(pathToFileURL(base + "index.html").href);
    await fits();
    await shot("index");
    for (const [id, plan] of Object.entries(plans)) {
      await p.locator('[href="' + id + '.html"]').click();
      await p.waitForSelector("article");
      await fits();
      await shot(id);
      const times = plan.rows.map((r) => r[0]);
      assert.deepEqual([...times].sort(), times);
      assert.equal(new Set(times).size, times.length);
      assert(plan.short.every((t) => times.includes(t)));
      for (const short of [true, false]) {
        await p.click(short ? "#short" : "#full");
        const [start, end] = short ? plan.short : ["09:00", "20:00"];
        assert.equal(
          await p.textContent("#note"),
          short ? plan.pmNote : plan.note,
        );
        const rows = plan.rows.filter(([t]) => t >= start && t < end);
        const total = rows.reduce((sum, r) => sum + Math.abs(r[3] || 0), 0);
        assert(total <= 16000);
        assert.equal(await p.locator("ol li").count(), rows.length + 1);
        assert.equal(
          new URL(await p.getAttribute("#route", "href")).searchParams.get(
            "origin",
          ),
          plan.routes[+short][0],
        );
        const cost = async () =>
          Number(
            (await p.textContent("strong")).split(" ")[0].replace(/\D/g, ""),
          );
        assert.equal(await cost(), total);
        const alt = rows.find((r) => r[0] === alternatives[id][0]);
        assert.equal(await p.isVisible("#skip"), !!alt);
        if (alt) {
          await p.check("#skip");
          assert.equal(await cost(), total - Math.abs(alt[3]));
          await p.uncheck("#skip");
        }
        await fits();
      }
      const btn = width === 390 ? ".hero button" : "#gallery button:last-child";
      const scene = width === 390 ? views[id][0] : views[id].at(-1);
      await p.click(btn);
      const f = p.frameLocator("iframe");
      await f.locator("h1").filter({ hasText: scene[1] }).waitFor();
      await paint();
      await f.locator("#load").waitFor({ state: "hidden" });
      assert(
        (await f.locator("#street").getAttribute("href")).includes(
          "map_action=pano",
        ),
      );
      await shot(id + "-walk");
      for (const [key, name] of views[id]) {
        await f.locator('[data-key="' + key + '"]').click();
        await paint();
        await f.locator("h1").filter({ hasText: name }).waitFor();
        await f
          .locator('[aria-pressed=true][data-key="' + key + '"]')
          .waitFor();
      }
      await p.click("#back");
      await p.locator("iframe").waitFor({ state: "detached" });
      await p.locator("#map").scrollIntoViewIfNeeded();
      await shot(id + "-map");
      assert(
        await p.evaluate(() =>
          [...document.images].every((im) => im.naturalWidth > 0),
        ),
      );
      const pins = await p
        .locator("#pins button")
        .evaluateAll((bs) => bs.map((b) => b.getBoundingClientRect().toJSON()));
      for (const [j, a] of pins.entries())
        for (const b of pins.slice(j + 1))
          assert(Math.hypot(a.left - b.left, a.top - b.top) >= 49);
      if (await p.locator("article .photo").count())
        await p.locator("article .photo").first().scrollIntoViewIfNeeded();
      await shot(id + "-photos");
      await p.click("header a");
      await p.waitForSelector(".cards");
      console.log("OK", id, width);
    }
    await p.locator('[href="asakusa.html"]').click();
    for (const i of [0, 1, 2, 0]) {
      await p.locator("nav button").nth(i).click();
      await p.waitForFunction(() =>
        [...document.images].every((im) => im.complete && im.naturalWidth > 0),
      );
      assert.equal(await p.locator("article").count(), [17, 7, 5][i]);
      assert.equal(
        await p.locator("dd").nth(2).textContent(),
        ["14,870円", "3,500円", "6,770円"][i],
      );
      await fits();
    }
    await p.click(".hero button");
    const frame = p.frameLocator("iframe");
    await frame.locator("[aria-pressed=true][data-key=gate]").waitFor();
    await paint();
    await frame.locator("#load").waitFor({ state: "hidden" });
    await shot("asakusa-walk");
    for (const [key] of views.asakusa) {
      await frame.locator("[data-key=" + key + "]").click();
      await paint();
      await frame
        .locator("[aria-pressed=true][data-key=" + key + "]")
        .waitFor();
    }
    await p.click("#close");
    await p.locator("iframe").waitFor({ state: "detached" });
    console.log("OK asakusa", width);
    await p.close();
  }
  assert.deepEqual(issues, []);
} finally {
  await b.close();
}
