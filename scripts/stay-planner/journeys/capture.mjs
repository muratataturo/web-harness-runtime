import { chromium } from "@playwright/test";
import { pathToFileURL } from "node:url";
import { views } from "./views.js";
import { dir } from "./fetch.mjs";
const b = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--enable-unsafe-swiftshader"],
});
try {
  for (const id of process.argv.length > 2
    ? process.argv.slice(2)
    : Object.keys(views)) {
    const p = await b.newPage({ viewport: { width: 1280, height: 800 } });
    p.on("pageerror", (e) => console.log(e.message.slice(0, 200)));
    p.on("console", (m) => {
      if (m.type() === "error") console.log(m.text().slice(0, 300));
    });
    const home = dir + id + "/";
    await p.route(/^https?:/, (r) => r.abort());
    await p.goto(pathToFileURL(home + "Walk.html").href);
    await p.waitForSelector("#load", { state: "hidden" });
    await p.addStyleTag({ content: "#hud,#restore{opacity:0!important}" });
    for (const [key] of views[id]) {
      await p.locator("[data-key=" + key + "]").evaluate((el) => el.click());
      await p.waitForTimeout(340);
      console.log(id, key, await p.getAttribute("#street", "href"));
      await p.screenshot({ path: home + key + ".jpg", quality: 94 });
    }
    await p.close();
  }
} finally {
  await b.close();
}
