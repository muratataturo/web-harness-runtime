import { ground } from "./roam.js";
import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
import fs from "node:fs";
const dir = ".runtime/japan/";
fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
const standalone = process.argv.includes("--standalone");
try {
  for (const width of [1280, 390]) {
    const p = await browser.newPage({
      viewport: { width, height: width === 390 ? 844 : 820 },
      hasTouch: width === 390,
      reducedMotion: process.env.CI ? "reduce" : "no-preference",
      deviceScaleFactor: process.env.CI ? 0.48 : 1,
    });
    p.setDefaultTimeout(90000);
    const issues = [];
    p.on("pageerror", (e) => issues.push(e.message.slice(0, 160)));
    p.on("console", (m) => {
      if (m.type() === "error") issues.push(m.text().slice(0, 160));
    });
    await p.route(/^https?:/, (r) => {
      issues.push(r.request().url().slice(0, 140));
      return r.abort();
    });
    await p.goto(
      pathToFileURL(
        standalone ? ".runtime/Japan.html" : "docs/japan/index.html",
      ).href,
    );
    await p.waitForSelector("#enter:enabled");
    const compact = width === 390;
    if (compact) await p.selectOption("#length", "0");
    assert.equal(await p.locator(".coast button").count(), compact ? 8 : 10);
    await p
      .locator(".coast")
      .evaluate((el) => el.scrollIntoView({ block: "start" }));
    const shot = (name) =>
      p.screenshot({
        path: dir + "bay-" + width + "-" + name + ".jpg",
        quality: 92,
      });
    await shot("card");
    await p.click(compact ? "#harbor" : '.coast [data-bay="0"]');
    const f = p.frameLocator("iframe");
    const body = f.locator("body");
    await f.locator("#wait[hidden]").waitFor({ state: "attached" });
    const checkFit = async () =>
      assert(
        await body.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      );
    await checkFit();
    const track = f.locator("#track");
    const max = Number(await track.getAttribute("max"));
    assert(compact ? max < 1400 : max > 1600);
    const world = await f.locator("#view").elementHandle();
    const camera = async () =>
      (await world.getAttribute("data-camera")).split(",").map(Number);
    const changed = async (before) => {
      await f
        .locator('#view:not([data-camera="' + before + '"])')
        .waitFor({ timeout: 10000 });
    };
    const dragView = async () => {
      const bounds = await world.boundingBox();
      const x = bounds.x + bounds.width * 0.42,
        y = bounds.y + bounds.height * 0.5;
      const before = await world.getAttribute("data-camera");
      await p.mouse.move(x, y);
      await p.mouse.down();
      await p.mouse.move(x + 90, y - 53, { steps: 3 });
      await p.mouse.up();
      await changed(before);
    };
    const seek = async (d) => {
      await track.evaluate((el, d) => {
        el.value = d;
        el.dispatchEvent(new Event("input"));
      }, d);
      await f.locator('body[data-distance="' + d.toFixed(2) + '"]').waitFor();
    };
    const stop = async (i) => f.locator("nav button").nth(i).click();
    const at = async (i) => f.locator('body[data-at="' + i + '"]').waitFor();
    await at(0);
    const street = f.locator("#street");
    const station = await street.getAttribute("href");
    assert(station.startsWith("https://www.google.com/maps/@?"));
    await shot("station");
    if (compact && !process.env.CI) {
      // Two independent touches on the two pads, then release only the right one.
      const cdp = await p.context().newCDPSession(p);
      const finger = async (id, selector, dx, dy) => {
        const b = await f.locator(selector).boundingBox();
        return { id, x: b.x + b.width / 2 + dx, y: b.y + b.height / 2 + dy };
      };
      const drive = await finger(1, "#pad", 0, -21);
      const pan = await finger(2, "#gaze", 22, 0);
      const send = (type, ...touchPoints) =>
        cdp.send("Input.dispatchTouchEvent", { type, touchPoints });
      const initial = await camera();
      await send("touchStart", drive, pan);
      await p.waitForTimeout(730);
      await send("touchEnd", pan);
      await p.waitForTimeout(210);
      const looking = await camera();
      const from = Number(await body.getAttribute("data-distance"));
      await p.waitForTimeout(620);
      await send("touchEnd");
      await cdp.detach();
      assert(Math.abs(looking[0] - initial[0]) > 0.25);
      assert(Math.abs((await camera())[0] - looking[0]) < 0.12);
      assert(Number(await body.getAttribute("data-distance")) > from);
      console.log("Dual touch walk and pan", from);
      await stop(0);
    }
    if (!compact && !process.env.CI) {
      await f.locator("#pier").click();
      await f.locator('body[data-roam="port"]').waitFor();
      const audio = f.locator("#audio");
      await audio.click();
      assert.equal(await audio.getAttribute("aria-pressed"), "true");
      const start = await body.getAttribute("data-position");
      await p.keyboard.down("w");
      await f
        .locator('body:not([data-position="' + start + '"])')
        .waitFor({ timeout: 15000 });
      await p.keyboard.up("w");
      const pier = await body.getAttribute("data-position");
      await dragView();
      await f.locator("#aim").click();
      assert.equal(await body.getAttribute("data-position"), pier);
      assert.equal(await body.getAttribute("data-roam"), "port");
      await shot("pier");
      await f.locator("#light").click();
      await shot("dusk");
      await f.locator("#light").click();
      await audio.click();
      assert.equal(await audio.getAttribute("aria-pressed"), "false");
      await f.locator("#pier").click();
      await f.locator('body[data-roam="guide"]').waitFor();
    }
    if (!compact && process.argv.includes("--full")) {
      // No scene or waypoint jumps between the station gates and the end of the pier.
      await f.locator("#roam").click();
      await f.locator('body[data-roam="free"]').waitFor();
      const plazaZ = async () =>
        ground(
          ...(await body.getAttribute("data-position")).split(",").map(Number),
        ).z;
      const walkTo = async (key, goal, sign) => {
        const start = Date.now();
        await p.keyboard.down(key);
        try {
          let z = await plazaZ();
          while (sign * (goal - z) > 0) {
            assert(Date.now() - start < 120000, "stopped at " + z);
            await p.waitForTimeout(120);
            const next = await plazaZ();
            assert(sign * (next - z) >= -0.02, "reversed at " + next);
            z = next;
          }
          console.log("plaza", z, Date.now() - start);
        } finally {
          await p.keyboard.up(key);
        }
      };
      await p.keyboard.down("ShiftLeft");
      await walkTo("w", -24, -1);
      await f.locator('body[data-indoor="true"]').waitFor();
      await shot("concourse");
      await walkTo("s", 157, 1);
      await p.keyboard.up("ShiftLeft");
      await f.locator('body[data-roam="port"]').waitFor();
      await p.keyboard.press("f");
      await f.locator('body[data-roam="guide"]').waitFor();
      const start = Date.now();
      await f.locator("#speed").click();
      await f.locator("#speed").click();
      await f.locator("#auto").click();
      for (const i of [1, 2, 3, 4]) {
        await f
          .locator('body[data-at="' + i + '"]')
          .waitFor({ timeout: 300000 });
        console.log(
          "walk",
          i,
          await body.getAttribute("data-distance"),
          Date.now() - start,
        );
      }
      await f.locator('body[data-indoor="true"]').waitFor({ timeout: 120000 });
      await f
        .locator("#auto")
        .filter({ hasText: "自動で歩く" })
        .waitFor({ timeout: 120000 });
      assert(
        Math.abs(Number(await body.getAttribute("data-distance")) - max) < 0.02,
      );
      await f.locator("#speed").click();
      console.log("walk complete", Date.now() - start);
    }
    await seek(235);
    await f.locator("#speed").click();
    await f.locator("#speed").click();
    await f.locator("#auto").click();
    await at(1);
    // Exercise both touch and keyboard activation. Verify the distance stops.
    if (compact) await f.locator("#auto").tap();
    else await f.locator("#auto").press("Space");
    await f.locator("#auto").filter({ hasText: "自動で歩く" }).waitFor();
    const paused = await body.getAttribute("data-distance");
    await world.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => resolve(true)),
          ),
        ),
    );
    assert.equal(await body.getAttribute("data-distance"), paused);
    console.log("Paused at", width, paused);
    assert(Number(await body.getAttribute("data-distance")) > 236);
    await stop(1);
    await shot("arcade");
    if (!process.env.CI || !compact) {
      await f.locator("#light").click();
      await f.locator('body[data-dusk="true"]').waitFor();
      await shot("lanterns");
      await f.locator("#books").click();
      await f.locator('body[data-indoor="true"]').waitFor();
      assert.equal(await f.locator("#place").textContent(), "しまなみ文庫");
      assert(await street.isHidden());
      await shot("bookstore");
      await f.locator("#read").click();
      await f.locator('body[data-album="true"]').waitFor();
      await checkFit();
      await p.waitForTimeout(1280);
      await shot("album");
      await f.locator("#next").click();
      await f.locator("#pageNo").filter({ hasText: "2 / 7" }).waitFor();
      await p.waitForTimeout(750);
      if (compact) {
        await f.locator("#magnify").click();
        await f.locator("#artwork").waitFor();
        assert.equal(
          await f.locator("#folioTitle").textContent(),
          "駿河の茶畑",
        );
        await shot("print");
        await p.keyboard.press("Escape");
        assert(await f.locator("#artwork").isHidden());
      }
      await f.locator("#prev").click();
      await f.locator("#pageNo").filter({ hasText: "1 / 7" }).waitFor();
      await f.locator("#closeBook").click();
      await f.locator('body[data-album="false"]').waitFor();
      if (process.env.CI) await f.locator("#books").click();
      else {
        await p.keyboard.down("s");
        await f
          .locator('body[data-indoor="false"]')
          .waitFor({ timeout: 20000 });
        await p.keyboard.up("s");
      }
      await f.locator('body[data-indoor="false"]').waitFor();
      assert(await street.isVisible());
      await stop(2);
      await f.locator("#seat").click();
      await f.locator('body[data-seated="true"]').waitFor();
      await shot("seat");
      const seated = await camera(),
        place = await body.getAttribute("data-position");
      if (compact) {
        const cdp = await p.context().newCDPSession(p);
        const { x, y, width, height } = await world.boundingBox();
        const touch = (type, offsets) =>
          cdp.send("Input.dispatchTouchEvent", {
            type,
            touchPoints: offsets.map((delta, id) => ({
              x: x + width * 0.49 + delta,
              y: y + height * 0.47,
              id,
            })),
          });
        await touch("touchStart", [-38, 38]);
        await touch("touchMove", [-70, 70]);
        await touch("touchEnd", []);
        await f
          .locator('#scale:not(:text-is("1×"))')
          .waitFor({ timeout: 12000 });
        assert((await camera())[2] < seated[2] - 8);
        await touch("touchStart", [-50]);
        await touch("touchMove", [35]);
        await touch("touchEnd", []);
        await cdp.detach();
      } else {
        await dragView();
        const turned = await camera();
        assert(turned[0] < seated[0] - 0.4 && turned[1] > seated[1] + 0.2);
        await p.mouse.wheel(0, -320);
        await f
          .locator('#scale:not(:text-is("1×"))')
          .waitFor({ timeout: 12000 });
        assert((await camera())[2] < seated[2] - 7);
      }
      await p.waitForTimeout(350);
      assert(Math.abs((await camera())[0] - seated[0]) > 0.18);
      await shot("look");
      await f.locator("#aim").click();
      await f.locator('#scale:text-is("1×")').waitFor();
      await f.locator("body[data-seated=true]").waitFor();
      await world.evaluate(
        (el) =>
          new Promise((resolve) =>
            requestAnimationFrame(() =>
              requestAnimationFrame(() => resolve(true)),
            ),
          ),
      );
      assert.deepEqual(await camera(), seated);
      assert.equal(await body.getAttribute("data-position"), place);
      console.log("Seated camera, zoom, reset", width);
      await checkFit();
      await f.locator("#seat").click();
      await f.locator("#door").waitFor();
      await f.locator("#light").click();
    }
    if (!compact && !process.env.CI) {
      await seek(268);
      await f.locator("#door").click();
      await f.locator('body[data-indoor="true"]').waitFor();
      await shot("cafe");
      await f.locator("#door").click();
      await f.locator('body[data-indoor="false"]').waitFor();
    }
    await stop(3);
    await at(2);
    await stop(4);
    await at(3);
    if (!compact && !process.env.CI) {
      await f.locator("#spiral").click();
      await f.locator('body[data-roam="free"]').waitFor();
      await shot("spiral");
      await stop(4);
    }
    assert.notEqual(await street.getAttribute("href"), station);
    await f.locator("#light").click();
    await f.locator("#air").click();
    await shot("sky");
    if (!compact && process.argv.includes("--poster")) {
      const data = await world.evaluate((el) =>
        el.toDataURL("image/webp", 0.91),
      );
      fs.writeFileSync(
        "docs/japan/data/harbor.webp",
        Buffer.from(data.split(",")[1], "base64"),
      );
    }
    if (!compact) {
      await stop(5);
      await at(4);
      await f.locator("#light").click();
      await seek(1659);
      await f.locator("#auto").click();
      await f.locator('body[data-indoor="true"]').waitFor();
      await stop(6);
      assert(await street.isHidden());
      await shot("gallery");
    }
    assert(
      await world.evaluate(
        (el) => el === document.getElementById("view") && el.isConnected,
      ),
    );
    await checkFit();
    assert.deepEqual(issues, []);
    await p.click("#close");
    await p.waitForSelector("iframe", { state: "detached" });
    await p.click("#pair");
    await p.waitForSelector("#harbor[hidden]", { state: "attached" });
    assert.equal(await p.locator(".coast").count(), 0);
    console.log(width, max, standalone ? "standalone" : "local", "OK");
    await p.close();
  }
} finally {
  await browser.close();
}
