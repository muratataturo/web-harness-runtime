import fs from "node:fs";
import { createHash } from "node:crypto";
import { readPublicHtml } from "../../src/html-reader.ts";
import { verify } from "../neighborhood/collect.mjs";
import { yen } from "../neighborhood/sources.mjs";
const dir = ".runtime/japan/",
  role = process.argv[2];
const read = (n) => JSON.parse(fs.readFileSync(n + ".json"));
const rows = read(dir + "list"),
  found = {};
const host = {
  rent: "suumo.jp",
  inns: "www.jalan.net",
  food: "www.hotpepper.jp",
}[role];
if (!host) throw Error("rent / inns / food");
const seeds = read("scripts/japan/" + role);
async function get(url) {
  if (new URL(url).hostname !== host || !url.startsWith("https://"))
    throw Error("domain");
  const key = dir + createHash("sha256").update(url).digest("hex");
  if (fs.existsSync(key + ".json") && !process.argv.includes("--refresh"))
    return read(key);
  if (!process.argv.includes("--live")) throw Error("offline");
  await new Promise((r) => setTimeout(r, 750));
  const p = await readPublicHtml(url, [host], AbortSignal.timeout(16000));
  if ([401, 403, 429].includes(p.acquisition.status)) {
    console.error("アクセス制限", host);
    process.exit(1);
  }
  if (p.acquisition.status !== 200) throw Error(String(p.acquisition.status));
  fs.writeFileSync(key + ".json", JSON.stringify(p));
  return p;
}
async function detail(r) {
  const station = r.station + "駅";
  if (role === "rent") {
    const ek = read("scripts/japan/markets")[r.station];
    let nearby = [];
    let items = (seeds[r.station] || []).map((id) => ({
      url: "https://suumo.jp/chintai/bc_" + id + "/",
    }));
    if (!items.length || ek) {
      for (const address of [
        ...(ek ? ["https://suumo.jp/chintai/" + ek + "/"] : []),
        r.suumo,
      ]) {
        try {
          const list = await get(address);
          if (ek && address !== r.suumo && !list.title.includes(station))
            continue;
          if (address !== r.suumo) {
            nearby = list.links
              .filter(
                (l) =>
                  /^https:\/\/suumo.jp\/chintai\/bc_\d+\//.test(l.url) &&
                  (l.text === r.station || l.text.startsWith(station + " ")),
              )
              .slice(0, 2)
              .map(({ url }) => ({ url }));
            continue;
          }
          items.push(
            ...list.links.filter(
              (l) =>
                /^https:\/\/suumo.jp\/chintai\/bc_\d+\//.test(l.url) &&
                l.text.match(/駅 歩\d+分/),
            ),
          );
        } catch (e) {
          console.log(r.name, e.message.slice(0, 40));
        }
      }
      items.sort(
        (a, b) =>
          Number(b.text?.includes("/" + station + " 歩")) -
          Number(a.text?.includes("/" + station + " 歩")),
      );
    }
    for (const item of [...nearby, ...items.slice(0, 4)]) {
      try {
        const url = item.url.split("?")[0],
          p = await get(url);
        const proof = verify(p, url, "suumo");
        const block =
          p.text
            .normalize("NFKC")
            .split("賃料・初期費用")[1]
            ?.split("この物件にお問い合わせ")[0] || "";
        const bill = block.match(
          /^\s*([\d,.]+万?円)\s*管理費・共益費\s*([\d,.]+万?円|-)(?=\s)/,
        );
        const layout = block.match(/間取り\s*(\S+)\s*専有面積\s*([\d.]+)m2/);
        const walk = item.text
          ? item.text
              .normalize("NFKC")
              .split("/")
              .at(-1)
              .match(/^(.+駅 歩\d+分)/)?.[1]
          : block.match(new RegExp("/(" + station + " 歩[0-9]+分)"))?.[1];

        if (
          !walk ||
          !block.includes(walk) ||
          !bill ||
          !layout ||
          !block.includes(r.pref)
        )
          continue;
        return {
          ...proof,
          walk,
          layout: layout[1],
          sqm: +layout[2],
          rent: yen(bill[1]),
          fee: bill[2] === "-" ? null : yen(bill[2]),
        };
      } catch (e) {
        console.log(r.name, e.message.slice(0, 40));
      }
    }
  }
  if (role === "inns") {
    const extra = read("scripts/japan/more")[r.station] || [];
    let list;
    if (seeds[r.station])
      try {
        list = await get("https://www.jalan.net/" + seeds[r.station]);
        if (!list.title.startsWith(station)) list = null;
      } catch (e) {
        console.log(r.name, e.message.slice(0, 40));
      }
    const choices = (list?.links || []).filter(
      (l) =>
        /^https:\/\/www.jalan.net\/yad\d+\//.test(l.url) &&
        l.text.includes("大人2名"),
    );
    const rank = (l) =>
      l.text.includes(station) && /徒歩|駅前/.test(l.text)
        ? 0
        : l.text.includes(station)
          ? 1
          : 2;
    const options = choices
      .filter((l) => l.text.includes(station) || l.text.includes(r.name))
      .sort((a, b) => rank(a) - rank(b))
      .slice(0, 2);
    for (const id of extra)
      options.push({ url: "https://www.jalan.net/yad" + id + "/", text: "" });
    for (const l of options) {
      try {
        const url = l.url.split("?")[0],
          p = await get(url),
          proof = verify(p, url, "jalan");
        const name = p.title
          .split(/の宿泊| - 宿泊|の料金|の口コミ|【じゃらん/)[0]
          .trim();
        const amount = l.text.match(
          /1泊\s*大人2名\s*合計\(税込\)\s*([\d,]+円)～/,
        );
        const info = p.text.split("アクセス・パーキング")[1] || "";
        const access = info.split("アクセス\n")[1]?.split("\n")[0];
        if (
          !name ||
          !info.split("大きな地図")[0].includes(r.pref) ||
          !access?.includes(station)
        )
          continue;
        const match = access
          .normalize("NFKC")
          .match(
            new RegExp(
              station +
                "(?:より|から|下車|前|東口|西口|南口|北口|正面口|\\s|にて|を出て|で|約|すぐ|、|の|:|→|~|\\(|\\))*?(徒歩|車|バス|タクシー)(?:で|約|\\s)*([0-9]+)分",
            ),
          );
        return {
          ...proof,
          name,
          access: match
            ? station + "・" + match[1] + " 約" + match[2] + "分"
            : null,
          ...(amount && list
            ? {
                from: yen(amount[1]),
                source: list.url,
                priceAt: list.capturedAt,
              }
            : {}),
        };
      } catch (e) {
        console.log(r.name, e.message.slice(0, 40));
      }
    }
  }
  if (role === "food") {
    for (const id of seeds[r.station] || []) {
      try {
        const url = "https://www.hotpepper.jp/str" + id + "/",
          p = await get(url);
        const geo = p.text.match(
          /GeoCoordinates latitude=([\d.]+) longitude=([\d.]+)/,
        );
        if (!geo || /閉店|掲載終了|休業中/.test(p.title)) continue;
        const meters = Math.round(
          Math.hypot(
            (geo[1] - r.lat) * 110950,
            (geo[2] - r.lng) * 111320 * Math.cos((r.lat * Math.PI) / 180),
          ),
        );
        if (meters > 3000) continue;
        const name = p.title.split(/[(（【]|のご予約 - /)[0].trim();
        if (name)
          return { ...verify(p, url, "hotpepper-gourmet"), name, meters };
      } catch (e) {
        console.log(r.name, id, e.message.slice(0, 50));
      }
    }
  }
}
for (const r of rows) {
  try {
    const d = await detail(r);
    if (d) {
      found[r.station] = d;
      console.log(r.name, d.name || d.walk);
    } else console.log(r.name, "-");
  } catch (e) {
    console.log(r.name, e.message.slice(0, 100));
  }
}
if (!Object.keys(found).length) throw Error("No results");
fs.writeFileSync(dir + role + ".json", JSON.stringify(found));
