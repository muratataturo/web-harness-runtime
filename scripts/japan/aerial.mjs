import fs from "node:fs";
import { tile } from "../stay-planner/city/regions.js";
import { createCanvas, loadImage } from "@napi-rs/canvas";
const dir = ".runtime/japan/";
fs.mkdirSync(dir + "ortho", { recursive: true });
const rows = JSON.parse(fs.readFileSync(dir + "list.json"));
for (const [id, r] of rows.entries()) {
  const [cx, cy] = tile([r.lat, r.lng], 16).map(Math.round);
  const canvas = createCanvas(512, 512),
    ctx = canvas.getContext("2d");
  let missing = false;
  for (let i = 0; i < 2; i++)
    for (let j = 0; j < 2; j++) {
      const x = cx - 1 + i,
        y = cy - 1 + j,
        path = dir + "tiles/" + x + "-" + y + ".jpg";
      if (!fs.existsSync(path)) {
        await new Promise((r) => setTimeout(r, 350));
        const res = await fetch(
          `https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/16/${x}/${y}.jpg`,
          { signal: AbortSignal.timeout(30000) },
        );
        if (res.status === 404) {
          missing = true;
          continue;
        }
        if (!res.ok) throw Error(r.name + " " + res.status);
        fs.writeFileSync(path, Buffer.from(await res.arrayBuffer()));
      }
      ctx.drawImage(await loadImage(path), 256 * i, 256 * j);
    }
  if (!missing)
    fs.writeFileSync(
      dir + "ortho/" + id + ".webp",
      canvas.toBuffer("image/webp", 87),
    );
  console.log(id, r.name, !missing);
}
