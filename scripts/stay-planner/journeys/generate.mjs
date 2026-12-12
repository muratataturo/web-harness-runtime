import {
  readFileSync as read,
  writeFileSync as write,
  existsSync,
  copyFileSync,
} from "node:fs";
import { areas } from "./areas.js";
import { plans, alternatives } from "./plans.js";
import { views, details } from "./views.js";
import { dir } from "./fetch.mjs";
import { createCanvas, loadImage } from "@napi-rs/canvas";
import { photos as references } from "./photos.mjs";
import { asakusa } from "./asakusa.mjs";
const docs = process.argv.includes("--docs");
const check = process.argv.includes("--check");
const out = docs ? "docs/journeys/" : dir;
if (check && !docs) throw Error("Use --docs --check");
function save(path, content) {
  if (check) {
    if (read(out + path, "utf8") !== content) throw Error("Regenerate " + path);
  } else write(out + path, content);
}
function media(id, file, type = "jpeg") {
  const key = id + "/" + file;
  if (!docs) return img(dir + key, type);
  if (!check) copyFileSync(dir + key, out + key);
  if (!existsSync(out + key)) throw Error("Missing " + key);
  return key;
}
const src = (f) => read(new URL(f, import.meta.url), "utf8");
const img = (file, type = "jpeg") =>
  "data:image/" + type + ";base64," + read(file).toString("base64");
const json = (data) => JSON.stringify(data).replaceAll("<", "\\u003c");
const style = src("guide.css");
const doc = (title) =>
  `<!doctype html><html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} ｜ 街のしおり</title><style>${style}</style>`;
const credit = `<a href="https://docs.plateauview.mlit.go.jp/datasets/3d-tiles/" target="_blank" rel="noopener">国土交通省 Project PLATEAU</a> 建築物・道路を加工（<a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>）と <a href="https://maps.gsi.go.jp/development/ichiran.html" target="_blank" rel="noopener">国土地理院 シームレス空中写真</a> を加工。`;
const covers = [];
async function card(key, plan, path) {
  let cover = path;
  if (!docs) {
    const photo = await loadImage(path);
    const c = createCanvas(840, 525);
    c.getContext("2d").drawImage(photo, 0, 0, c.width, c.height);
    cover =
      "data:image/jpeg;base64," +
      c.toBuffer("image/jpeg", 89).toString("base64");
  }
  covers.push(
    `<a class="card" href="${key}.html"><img alt="" src="${cover}"><div><small>0${covers.length + 1}　/　${plan.en}</small><h2>${plan.name}　↗</h2>${plan.title}</div></a>`,
  );
}
for (const [id, plan] of Object.entries(plans)) {
  const root = dir + id + "/",
    area = areas[id];
  const counts = docs
    ? JSON.parse(read(out + id + "/counts.json"))
    : JSON.parse(read(root + "district.json")).counts;
  const food = {};
  for (const [i, [areaId, time, credit, url]] of references.entries()) {
    const path = dir + "photo" + i;
    if (areaId !== id) continue;
    if (docs || !existsSync(path)) {
      food[time] = { credit, url };
      continue;
    }
    const source = await loadImage(path);
    const width = Math.min(960, source.width);
    const canvas = createCanvas(
      width,
      Math.round((width * source.height) / source.width),
    );
    canvas.getContext("2d").drawImage(source, 0, 0, width, canvas.height);
    food[time] = {
      credit,
      url,
      src:
        "data:image/jpeg;base64," +
        canvas.toBuffer("image/jpeg", 88).toString("base64"),
    };
  }
  const photos = views[id].map(([key, name, x, z, , , , , caption]) => ({
    key,
    name,
    x: 50 + (50 * x) / area.halfX,
    z: 50 + (50 * z) / area.halfZ,
    caption,
    src: media(id, key + ".jpg"),
  }));
  await card(id, plan, (docs ? id + "/" : root) + plan.hero + ".jpg");
  const engine = docs ? null : read(root + "Walk.html", "utf8");
  const header =
    doc(plan.name) +
    `<body style="--ink:${plan.color}"><header><a href="index.html">‹　街のしおり</a><small>${plan.en}　 /　JAPAN</small></header>
 <main><section class="hero"><div><small>${plan.name}　 /　大人 2 人</small><h1>${plan.title}</h1><p>${plan.lead}</p>
 <div class="buttons"><button class="primary" data-view="${plan.hero}">▶　3Dで街を歩く</button><a class="btn" href="#plan">行程を見る ↓</a></div></div>
 <figure id="cover"></figure></section>
 <section id="plan"><small>01　 /　 YOUR DAY</small><div class="tabs"><h2>今日の歩き方</h2><div><button aria-pressed="true" id="full">一日</button><button id="short" aria-pressed="false">午後だけ</button></div></div>
 <div class="layout"><aside><div id="summary" aria-live="polite"></div>
 <label><input type="checkbox" id="skip">${alternatives[id][1]}</label>
 <a id="route" class="primary" target="_blank" rel="noopener">主要地点を Google マップで開く ↗</a>
 <p id="note"></p><p>料金は大人2人分。掲載額と予算枠の合計で、現地までの交通費や買い物は別。日付指定・予約なし。通常営業時間を基にした案で、空席・催事・臨時休業は出発前に各リンクで確認してください。</p>
 <a href="#map">3Dの収録範囲を見る ↓</a></aside><ol id="list"></ol></div></section>
 <section id="map"><small>02　 /　 FIELD NOTES</small><h2>この街の、三つの視点</h2>
 <div id="gallery"></div>
 <div class="terrain"><figure><img src="${media(id, id + ".webp", "webp")}" alt="${area.name}の空中写真、北が上"><div id="pins"></div></figure>
 <div><h3>${area.name}</h3><p>航空写真の番号を選ぶと、その地点から散策できます。ドラッグで見回し、矢印キーか画面のスティックで移動。「現地を見比べる」で現在位置に近いストリートビューを開けます。</p>
 <p>3Dの範囲は東西${area.halfX * 2} m、南北${area.halfZ * 2} m。${area.year}年度の建物データ${counts.buildings}件のうち、画像付きは${counts.textured}件（屋根のみも含む）。${details[id]} 地面は平坦で、樹木・空・画像のない外壁を補っています。</p>
 <p>${credit}</p></div></div></section></main>
 <footer>街のしおり　 /　${plan.en}　　<a href="index.html">地域を選び直す ↑</a></footer>
 <dialog><button id="back">←　旅程に戻る</button></dialog>
 <script>const food=${json(food)},plan=${json(plan)},alt=${json(alternatives[id])},photos=${json(photos)};${src("guide.js")}</script>`;
  save(
    id + ".html",
    header +
      `<script type="application/json" id="world">${json(engine)}</script></body></html>`,
  );
}
save("asakusa.html", asakusa({ docs, media, src, dir, json }));
await card(
  "asakusa",
  {
    en: "ASAKUSA",
    name: "東京・浅草",
    title: "雷門から仲見世を抜け、浅草寺へ。午後は押上の水族館へ。",
  },
  (docs ? "" : dir) + "asakusa/gate.jpg",
);
save(
  "index.html",
  doc("旅先を選ぶ") +
    `<body><header>街のしおり<small>FIELD GUIDES　 /　 JAPAN</small></header>
 <main class="home"><h1>どの街を歩こう。</h1><p>一日でも、午後だけでも。気になる街の行程を開いて、3Dで下見しよう。</p>
 <div class="cards">${covers.join("")}</div><p class="fine">表紙は各地の3D散策の画面です。${credit} 京都・大阪・東京は2025年度、横浜は2024年度。</p></main></body></html>`,
);
