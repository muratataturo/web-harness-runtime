import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const dir = ".runtime/neighborhood/rooms/";
mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const p = await browser.newPage({ viewport: { width: 1140, height: 766 } });
  p.setDefaultTimeout(65000);
  const errors = [];
  p.on("console", (msg) => {
    if (msg.type() === "error" && /shader|webgl/i.test(msg.text()))
      errors.push(msg.text().slice(0, 280));
  });
  p.on("pageerror", (e) => {
    console.error(e.message.slice(0, 120));
    errors.push(e.message);
  });
  await p.route(/^https?:/, (r) => {
    errors.push(r.request().url());
    return r.abort();
  });
  await p.goto(
    pathToFileURL(
      process.argv.includes("--standalone")
        ? ".runtime/Neighborhood.html"
        : "docs/neighborhood/index.html",
    ).href,
  );
  const frame = p.frameLocator("iframe");
  const wait = (mode) =>
    frame.locator('#space[data-mode="' + mode + '"]').waitFor();
  const shot = (name) =>
    p.screenshot({ path: dir + name + ".jpg", quality: 85 });
  for (const city of ["port", "senso"]) {
    await p.click("[data-city=" + city + "]");
    const list = await p
      .locator("[data-preview]")
      .evaluateAll((buttons) => buttons.map((b) => b.dataset.preview));
    console.log(city, list.length);
    const selection = list;
    for (const n of selection) {
      console.log(n);
      await p.click('[data-preview="' + n + '"]');
      await wait("front");
      await shot(n + "-front");
      if (n === list[0]) {
        await frame.locator("#door").click();
        await frame.locator('#space[data-position="0.00,10.00"]').waitFor();
        await frame.locator("#space").click({ position: { x: 610, y: 365 } });
        await p.keyboard.down("w");
        try {
          await wait("inside");
        } finally {
          await p.keyboard.up("w");
        }
      } else await frame.locator("#enter").click();
      await wait("inside");
      await shot(n);
      if (process.argv.includes("--views")) {
        mkdirSync("docs/neighborhood/views/", { recursive: true });
        const url = await frame.locator("#space").evaluate((el) => {
          const c = document.createElement("canvas");
          c.width = 600;
          c.height = 345;
          c.getContext("2d").drawImage(el, 0, 0, c.width, c.height);
          return c.toDataURL("image/jpeg", 0.88);
        });
        writeFileSync(
          "docs/neighborhood/views/" + n + ".jpg",
          Buffer.from(url.split(",")[1], "base64"),
        );
      }
      const pos = () => frame.locator("#space").getAttribute("data-position");
      const before = await pos();
      await frame.locator('[data-view="1"]').click();
      await frame
        .locator('#space:not([data-position="' + before + '"])')
        .waitFor();
      if (await frame.locator("#furniture").isVisible())
        await frame.locator("#furniture").click();
      await frame.locator("[data-mode=plan]").first().click();
      await wait("plan");
      await shot(n + "-plan");
      await p.click("#close");
    }
  }
  await p.setViewportSize({ width: 390, height: 844 });
  await p.click("#pick [data-space=homes]");
  await wait("inside");
  await shot("phone");
  await p.click("#switch [data-space=hotels]");
  await wait("inside");
  await frame.locator("#summary").filter({ hasText: "ダブル" }).waitFor();
  await p.click("#outdoor");
  await frame.locator("#enter").waitFor();
  await frame.locator("#enter").click();
  await wait("inside");
  await frame.locator("#summary").filter({ hasText: "ダブル" }).waitFor();
  await p.click("#close");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
