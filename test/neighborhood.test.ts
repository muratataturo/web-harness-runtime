import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { verify } from "../scripts/neighborhood/collect.mjs";
import {
  cafeFacts,
  homeFacts,
  lodgingPrice,
} from "../scripts/neighborhood/sources.mjs";
import {
  rank,
  defaults,
  quoteKey,
  hours,
  itinerary,
} from "../scripts/neighborhood/plan.js";
import { network } from "../scripts/neighborhood/streets.js";
const data = JSON.parse(
  readFileSync("docs/neighborhood/facts.js", "utf8")
    .split(" = ")[1]
    .trim()
    .slice(0, -1),
);
const date = "2026-12-17";
test("全候補で代表点と3D街区が対応し、木・土の全日程を移動できる", () => {
  for (const id of ["port", "senso"]) {
    const items = data[id],
      net = network(id, items);
    for (const group of Object.values(items) as any[][]) {
      assert.ok(group.length);
      for (const item of group) {
        assert.match(item.sha, /^[a-f0-9]{64}$/);
        const [x, y] = net.nodes[item.node ?? item.id];
        assert(x >= 0 && x <= net.width && y >= 0 && y <= net.height);
      }
    }
    for (const start of ["10:00", "11:00", "12:30", "14:30", "15:30"])
      for (const on of [date, "2026-12-19"])
        for (const nights of [1, 2]) {
          const s = { ...defaults(on), start, nights };
          const { results, valid } = rank(items, net, s);
          assert.equal(
            results.length,
            items.homes.length * items.hotels.length * items.cafes.length,
          );
          assert(valid.length > 0);
          for (const p of valid) {
            assert.equal(p.days.length, nights + 1);
            assert.equal(p.rent, p.home.rent + p.home.fee);
            assert.equal(
              p.cost,
              p.lodging === null ? null : p.lodging + p.food,
            );
            for (const [i, d] of p.days.entries()) {
              assert(d.walk >= 1 && d.meters > 0);
              assert.equal(d.segments.length, d.stops.length - 1);
              assert(d.steps.at(-1).end < 1440);
              for (let j = 1; j < d.steps.length; j++)
                assert.equal(d.steps[j].time, d.steps[j - 1].end);
              if (i > 0) assert.equal(d.stops[0], p.days[i - 1].stops.at(-1));
            }
          }
        }
  }
});
test("価格と面積の優先順、日付別の見積もり、歩行記録を反映", () => {
  const items = data.port,
    n = network("port", items);
  const s = { ...defaults(date), budget: 999999, cap: 999999 };
  for (const [mode, field, sign] of [
    ["area", "sqm", -1],
    ["price", "cost", 1],
    ["walk", "walk", 1],
  ] as const) {
    const { valid } = rank(items, n, { ...s, mode });
    const scores = valid.map((p) => sign * (p[field] ?? p.home[field]));
    assert.equal(scores[0], Math.min(...scores));
  }
  const p = rank(items, n, s).valid[0];
  const hotel = { ...p.hotel, price: null };
  const go = (settings) => itinerary(n, settings, p.home, hotel, p.cafe);
  assert.equal(go(s).cost, null);
  const q = { ...s, quotes: { [quoteKey(s, hotel)]: 15555 } };
  assert.equal(go(q).cost, p.food + 15555);
  assert.equal(go({ ...q, date: "2026-12-18" }).cost, null);
  assert.equal(go({ ...q, nights: 2 }).cost, null);
  assert(go({ ...q, pace: 50 }).walk > p.walk);
});
test("平日限定・開店待ち・注文の余裕・滞在が閉店時刻を超える場合", () => {
  const c = cafeFacts(
    "GeoCoordinates latitude=35.1 longitude=139.2\n月～金: 11:30～14:00 （料理L.O. 13:30）",
  );
  assert(hours(c, "2026-12-19", 735, 45).issue);
  assert.equal(hours(c, date, 630, 60).order, 700);
  assert(hours(c, date, 800, 15).issue);
  assert(hours(c, date, 790, 45).issue);
  assert(!hours(c, date, 770, 60).issue);
  assert.throws(() => cafeFacts("休業中"));
});
test("詳細IDの変更、管理費不明、朝食付きや人数違いのプランを採用しない", () => {
  const url = "https://suumo.jp/chintai/bc_100522651035/";
  const text =
    "賃料・初期費用\n9.7万円\n管理費・共益費 10000円\n間取り 1K 専有面積 22.8m2\nブルーライン/桜木町駅 歩3分\n所在地 神奈川県横浜市中区花咲町１\nこの物件にお問い合わせ";
  const page = {
    url,
    title: "賃貸マンション",
    text: text + "\n物件情報".repeat(80),
    links: [],
    acquisition: { status: 200 },
    capturedAt: new Date().toISOString(),
  };
  assert.equal(verify(page, url, "suumo").url, url);
  assert.throws(() => verify(page, url.replace("035", "036"), "suumo"));
  assert.throws(() => verify({ ...page, title: "募集終了" }, url, "suumo"));
  assert.equal(homeFacts(text, "port").rent, 97000);
  assert.throws(() => homeFacts(text.replace("10000円", "-"), "port"));
  const offer =
    "\n素泊まり\n食事： 食事なし\n合計(税込)\n1泊 大人2名\n5,000円～\n10,000円～";
  assert.equal(lodgingPrice(offer, "素泊まり"), 10000);
  for (const bad of [
    offer.replace("食事なし", "朝食あり"),
    offer.replace("大人2名", "大人1名"),
    offer.replace("10,000", "12,000"),
  ])
    assert.equal(lodgingPrice(bad, "素泊まり"), null);
});

import { spaceFor } from "../scripts/neighborhood/spaces.js";
import { interior } from "../scripts/neighborhood/interior.js";
test("内覧の全視点を家具や壁を通り抜けずに移動できる", () => {
  // Reuse the scene's collision geometry without starting a WebGL renderer.
  const noop = () => undefined;
  const renderer = {
    box: noop,
    soft: noop,
    tube: noop,
    pot: noop,
    sign: noop,
    texture: noop,
    leaf: noop,
    canvas: () => null,
    rand: () => 0.5,
  };
  let modeled = 0;
  for (const city of Object.values(data))
    for (const [role, items] of Object.entries(city))
      for (const item of items) {
        const p = spaceFor(item, role);
        if (!p) continue;
        modeled++;
        assert(
          readFileSync("docs/neighborhood/views/" + item.id + ".jpg").length >
            1000,
        );
        if (!p.cafe)
          assert(
            Math.abs(p.width * p.depth - (p.home ? item.sqm : p.sqm)) < 0.001,
          );
        if (p.cafe)
          assert.equal(
            p.rows * p.cols * 2 + (p.counter || 0) + (p.terrace || 0),
            p.terrace ? 20 : p.seats,
          );
        const r = interior(p, renderer);
        const targets = r.views.map(([, x, z]) => {
          assert(r.clear(x, z), item.id);
          return [Math.round(x * 10), Math.round(z * 10)];
        });
        const pending = [targets[0]],
          visited = new Set();
        while (pending.length) {
          const [x, z] = pending.pop();
          const key = x + "," + z;
          if (visited.has(key) || !r.clear(x / 10, z / 10)) continue;
          visited.add(key);
          pending.push([x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]);
        }
        for (const target of targets)
          assert(visited.has(target.join(",")), item.id);
        assert(!r.clear(p.width, p.depth / 2));
      }
  assert(modeled > 0);
  assert.equal(spaceFor({ id: "unknown" }, "homes"), null);
});

test("内覧用の全素材と新旧比較の画像をオフラインで読み込める", () => {
  const root = "docs/neighborhood/";
  const html = readFileSync(root + "Visit.html", "utf8");
  const parts = Array.from(
    html.matchAll(/src="(materials\/maps-\d+\.js)"/g),
    (m) => {
      const data = readFileSync(root + m[1], "utf8");
      assert(data.startsWith("window.surfaceParts.push("));
      return JSON.parse(data.slice("window.surfaceParts.push(".length, -3));
    },
  );
  const media = JSON.parse(parts.join(""));
  const manifest = JSON.parse(
    readFileSync("scripts/neighborhood/materials.json", "utf8"),
  );
  for (const [id, asset] of Object.entries(manifest)) {
    for (const channel of Object.keys(asset.files)) {
      const url = media[id + channel];
      assert(url.startsWith("data:image/webp;base64,"));
      const image = Buffer.from(url.split(",")[1], "base64");
      assert.equal(image.subarray(8, 12).toString(), "WEBP");
    }
  }
  for (const id of [
    "100522651035",
    "100522651035-front",
    "322644",
    "J001284849",
    "J000126595",
    "100537522060-front",
  ]) {
    const sample = (tag: string) =>
      readFileSync(root + "comparison/" + id + "-" + tag + ".jpg");
    assert(!sample("old").equals(sample("new")));
  }
});
