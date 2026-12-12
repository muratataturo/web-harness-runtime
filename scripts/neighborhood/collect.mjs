import { readPublicHtml } from "../../src/html-reader.ts";
import { createResearchProfile } from "../../src/runtime-profile.ts";
import { verifyDetail } from "../../src/detail-contracts.ts";
import { entityKey } from "../../src/sources.ts";
import { homeFacts, cafeFacts, lodgingPrice, seeds } from "./sources.mjs";
import { regions } from "./regions.js";
import { axes } from "../stay-planner/city/regions.js";
import { writeFileSync, mkdirSync, renameSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const work = ".runtime/neighborhood/";
const hosts = {
  homes: "suumo.jp",
  hotels: "www.jalan.net",
  cafes: "www.hotpepper.jp",
};
const services = {
  homes: "suumo",
  hotels: "jalan",
  cafes: "hotpepper-gourmet",
};
export function verify(page, url, service) {
  const info = verifyDetail({ ...page, id: "neighborhood" }, service);
  if (
    info.status !== "verified" ||
    !entityKey(url) ||
    info.entityId !== entityKey(url) ||
    page.acquisition.status !== 200 ||
    /掲載を終了|募集終了|掲載が終了|掲載期間終了/.test(page.title)
  )
    throw Error("個別ページを検証できません " + info.status);
  return { url, checked: info.capturedAt, sha: info.bodySha256 };
}
export async function collect({ live = false, discover = false } = {}) {
  mkdirSync(work, { recursive: true });
  const report = [],
    all = {},
    stop = new Set();
  async function get(url) {
    const profile = createResearchProfile([url], "hardened");
    if (profile.id !== "recruit-public-research")
      throw Error("Recruit 以外の取得元");
    const host = new URL(url).hostname;
    const file =
      work +
      new URL(url).pathname.split("/").filter(Boolean).join("-") +
      ".json";
    if (!live) return JSON.parse(readFileSync(file));
    if (stop.has(host)) throw Error("アクセス拒否のため停止中");
    await new Promise((r) => setTimeout(r, 420));
    const p = await readPublicHtml(url, [host], new AbortController().signal);
    if ([401, 403, 429].includes(p.acquisition.status)) {
      stop.add(host);
      throw Error("アクセス拒否");
    }
    if (!url.includes("?") && p.acquisition.status === 200)
      writeFileSync(file, JSON.stringify(p));
    return p;
  }
  for (const [id, source] of Object.entries(seeds)) {
    const area = regions[id],
      { xy } = axes(area);
    const out = (all[id] = { homes: [], hotels: [], cafes: [] });
    async function visit(role, seed, additional = false) {
      const [num, name, node, station, marker] = Array.isArray(seed)
        ? seed
        : [seed];
      const sub = { homes: "chintai/bc_", hotels: "yad", cafes: "str" }[role];
      const url = "https://" + hosts[role] + "/" + sub + num + "/";
      try {
        const p = await get(url);
        const base = { id: String(num), ...verify(p, url, services[role]) };
        let data;
        if (role === "homes") {
          data = homeFacts(p.text, id);
          const building = p.title.match(/^【SUUMO】([^／（/]{1,40})（/)?.[1];
          if (building) data.building = building;
        } else if (role === "hotels") {
          const tin = p.text.match(/チェックイン時間\s*(\d+:\d+)/)?.[1],
            tout = p.text.match(/チェックアウト時間\s*～(\d+:\d+)/)?.[1];
          if (
            !tin ||
            !tout ||
            !p.title.includes(name) ||
            !p.text.includes(station)
          )
            throw Error("宿名・利用時間を確認");
          let price = null,
            priceAt = null;
          const plan = url + "plan/";
          if (p.links.some((l) => l.url.startsWith(plan))) {
            try {
              const list = await get(plan);
              if (
                list.acquisition.status === 200 &&
                new URL(list.url).pathname === new URL(plan).pathname &&
                entityKey(list.url) === entityKey(url) &&
                list.text.includes(name)
              ) {
                price = lodgingPrice(list.text, marker);
                priceAt = list.capturedAt;
              }
            } catch {
              report.push({ url: plan, reason: "料金表を未取得" });
            }
          }
          data = { name, node, tin, tout, price, priceAt, plan };
        } else {
          const cafe = cafeFacts(p.text);
          const [x, z] = xy(cafe.lat, cafe.lon);
          if (Math.abs(x) > area.halfX - 6 || Math.abs(z) > area.halfZ - 6)
            throw Error("街区外");
          if (name && !p.title.toLowerCase().includes(name.toLowerCase()))
            throw Error("店舗名変更");
          data = {
            ...cafe,
            name: name || p.title.split("(")[0].trim().slice(0, 42),
            story: node || "周辺で見つけた飲食店",
            budget: station || 3000,
          };
        }
        out[role].push({ ...base, ...data, additional });
        return p;
      } catch (e) {
        report.push({ url, reason: e.message });
        return null;
      }
    }
    const more = new Set();
    for (const role of Object.keys(out))
      for (const seed of source[role]) {
        const page = await visit(role, seed);
        if (discover && role === "homes")
          for (const l of page?.links || []) {
            const no = l.url.match(
              /^https:\/\/suumo\.jp\/chintai\/bc_(\d+)\/$/,
            )?.[1];
            if (
              no &&
              !source.homes.includes(Number(no)) &&
              (id === "port" ? /馬車道駅|桜木町駅/ : /浅草駅|田原町駅/).test(
                l.text,
              )
            )
              more.add(no);
          }
      }
    if (discover) {
      for (const no of [...more].slice(0, 3)) await visit("homes", no, true);
      if (live) {
        const search =
          "https://www.hotpepper.jp/CSP/psh010/doBasic?FWT=" +
          encodeURIComponent(source.keyword);
        try {
          const page = await get(search);
          const ids = new Set(
            page.links
              .map(
                (l) =>
                  l.url.match(
                    /^https:\/\/www\.hotpepper\.jp\/str(J\d+)\//,
                  )?.[1],
              )
              .filter((n) => n && !source.cafes.some((s) => s[0] === n)),
          );
          for (const no of [...ids].slice(0, 4))
            await visit("cafes", [no], true);
        } catch (e) {
          report.push({ url: search, reason: e.message });
        }
      }
    }
    console.log(
      id,
      Object.values(out).map((v) => v.length),
    );
  }
  writeFileSync(work + "report.json", JSON.stringify(report, null, 2));
  if (stop.size) throw Error("アクセス制限により更新中止。既存版を保持");
  if (
    Object.values(all).some((city) =>
      Object.values(city).some((set) => !set.length),
    )
  )
    throw Error(
      "3サービスの候補が揃わないため既存版を保持。" +
        work +
        "report.json を確認",
    );
  return all;
}
if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(process.argv[1]).href
) {
  const live = process.argv.includes("--live");
  const result = await collect({
    live,
    discover: process.argv.includes("--discover"),
  });
  const file = process.argv.includes("--publish")
    ? "docs/neighborhood/facts.js"
    : work + "facts.js";
  const js =
    "window.neighborhoodFacts = " +
    JSON.stringify(result, null, 2).replaceAll("<", "\\u003c") +
    ";\n";
  writeFileSync(file + ".tmp", js);
  renameSync(file + ".tmp", file);
  console.log(file);
}
