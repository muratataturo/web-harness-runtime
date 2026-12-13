// Public-domain prints for an illustrative exhibition. These are not collection records of Onomichi.
import fs from "node:fs";
import { createCanvas, loadImage } from "@napi-rs/canvas";
const cache = ".runtime/japan/woodcuts/";
fs.mkdirSync(cache, { recursive: true });
async function get(url, path) {
  if (fs.existsSync(cache + path)) return fs.readFileSync(cache + path);
  const res = await fetch(url, { signal: AbortSignal.timeout(18000) });
  if (!res.ok) throw Error(url + " " + res.status);
  const data = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(cache + path, data);
  return data;
}
const prints = [];
for (const id of [
  56686, 37320, 36494, 56135, 36492, 36505, 55741, 56235, 56217, 56241,
]) {
  try {
    const item = JSON.parse(
      await get(
        "https://collectionapi.metmuseum.org/public/collection/v1/objects/" +
          id,
        id + ".json",
      ),
    );
    console.log(item.objectID, item.isPublicDomain, item.title.slice(0, 65));
    if (
      !item.isPublicDomain ||
      !item.primaryImageSmall ||
      !item.artistDisplayName.includes("Hokusai")
    )
      continue;
    const img = await loadImage(await get(item.primaryImageSmall, id + ".jpg"));
    if (img.width < img.height) continue;
    const cv = createCanvas(560, Math.round((560 * img.height) / img.width));
    cv.getContext("2d").drawImage(img, 0, 0, cv.width, cv.height);
    prints.push({
      id,
      title: item.title,
      artist: item.artistDisplayName,
      url: item.objectURL,
      src:
        "data:image/webp;base64," +
        cv.toBuffer("image/webp", 82).toString("base64"),
    });
    if (prints.length === 7) break;
  } catch (e) {
    console.log(e.message.slice(0, 110));
  }
}
if (prints.length !== 7) throw Error("Missing prints");
fs.writeFileSync(
  "docs/japan/data/prints.js",
  "window.prints=" + JSON.stringify(prints) + ";\n",
);
