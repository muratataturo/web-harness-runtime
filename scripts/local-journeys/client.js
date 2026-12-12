import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./style.css";
import { backgroundFor, verifiedTileLayer } from "../../web/map-background.js";
const { book, images, places } = JSON.parse(
  document.querySelector("#data").textContent,
);
const money = (n) => "¥" + n.toLocaleString("ja-JP");
const link = (url, label) =>
  `<a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`;
const img = (k) => `<img src="${images[k][0]}" alt="${images[k][1]}">`;
const main = document.querySelector("main");
let map;
function render() {
  const [, key, index] = /^#(hamamatsu|nagoya)(?:-([012]))?$/.exec(
    location.hash,
  ) || ["", "hamamatsu"];
  const city = book[key],
    selected = Number(index || 0),
    r = city.routes[selected];
  for (const a of document.querySelectorAll("nav a"))
    a.setAttribute("aria-current", a.hash === "#" + key ? "page" : "false");
  const waypoints = r.steps
    .filter((s) => s.role === "move")
    .map((s) => s.point)
    .filter((point, i, pts) => i === 0 || point !== pts[i - 1]);
  if (waypoints.at(-1) === 1) waypoints.pop();
  const routeNames = waypoints.map((point) =>
    r.points[point - 1].position.join(","),
  );
  const station = places[city.station][0];
  const dir =
    "https://www.google.com/maps/dir/?" +
    new URLSearchParams({
      api: 1,
      origin: station,
      destination: station,
      travelmode: "walking",
      waypoints: routeNames.join("|"),
    });
  const photos = [
    ...new Set([r.hero, ...r.steps.map((s) => s.img).filter(Boolean)]),
  ];
  map?.remove();
  main.innerHTML = `
 <article>
 <div class="head"><span class="eyebrow">2026.12.19 &nbsp; SAT &nbsp; / &nbsp; ${city.name}</span>
 <h1>${r.title}</h1><p>${r.pitch}</p>
 <div class="stats"><b>${city.start} – ${city.end}</b><b>大人2人 &nbsp; ${money(r.price)}${r.hasCap ? "以内※" : ""}</b></div></div>
 <figure>${img(r.hero)}<figcaption>${images[r.hero][1]}</figcaption></figure></article>
 <section class="choose" aria-label="コース選択">${city.routes.map((candidate, i) => `<a href="#${key}-${i}" aria-current="${selected === i ? "true" : "false"}">${img(candidate.hero)}<span><small>0${i + 1} &nbsp; ${candidate.tag}</small><strong>${candidate.short}</strong><small>2人 ${money(candidate.price)}${candidate.hasCap ? "※" : ""}</small></span></a>`).join("")}</section>
 <div class="lead"><div><span class="eyebrow">01 &nbsp; / &nbsp; YOUR DAY</span><h2>${city.name}で過ごす${key === "hamamatsu" ? "一日" : "午後"}</h2></div><button id="print">旅程を印刷</button></div>
 <div class="layout">
 <div class="timeline">${r.steps
   .map((s, i) => {
     const [name, , open, close, links] = places[s.id];
     if (s.role === "move")
       return `<div class="walk" id="step-${i}"><time>${s.start}</time><span>徒歩・移動枠 ${s.minutes}分 &nbsp; ${s.title}</span></div>`;
     return `<section id="step-${i}" class="step">
 <div class="when"><time>${s.start}</time><small>${s.minutes}分</small></div>
 <div class="entry"><button data-pin="${s.point}" aria-label="${name}を地図で見る"><i>${s.point}</i>${name} ⌖</button>
 <h3>${s.title}</h3>${s.img ? img(s.img) : ""}<p>${s.detail}</p>
 <small>${s.id === "show" ? "開場〜終演" : s.id === "tower" ? "12/19" : "通常"} ${open}–${close}　${s.cost ? "2人 " + money(2 * s.cost) + (s.role === "cap" ? " 予算枠" : "") : ""}</small>
 <div class="sources">${Object.entries(links)
   .map(([k, u]) => link(u, k))
   .join(
     "",
   )}${link("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name + " " + city.name), "地図")}</div></div></section>`;
   })
   .join("")}
 <div class="walk"><time>${city.end}</time>${station} 着</div>
 </div>
 <aside><div class="sticky"><div class="maphead"><b>歩くエリア</b>${link(dir, "Google マップで概略を見る")}</div>
 <div id="map" aria-label="地点の位置関係"></div><small id="caption">同じ敷地はまとめて表示。線は概略です。</small>
 <small>位置は施設代表点（© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>）。各入口は現地で確認。</small><div class="pins">${r.points
   .map(
     (p) =>
       `<button data-step="${Math.max(
         0,
         r.steps.findIndex((s) => s.point === p.number && s.role !== "move"),
       )}"><i>${p.number}</i>${p.labels.join(" / ")}</button>`,
   )
   .join("")}</div>
 <div class="backup"><b>予定が変わったら</b><p>${r.backup}</p></div></div></aside>
 </div>
 <section class="finish"><div><span class="eyebrow">02 &nbsp; / &nbsp; TRAVEL NOTES</span><h2>ふたり分の旅費</h2>
 ${r.steps
   .filter((s) => s.cost)
   .map(
     (s) =>
       `<div class="line"><span>${s.start}　${places[s.id][0]}${s.role === "cap" ? " ※" : ""}</span><b>${money(s.cost * 2)}</b></div>`,
   )
   .join("")}
 <div class="line"><strong>計 ${money(r.price)}</strong><b>予算の残り ${money(city.budget - r.price)}</b></div>
 <small>交通費・お土産別。${r.hasCap ? "※ 印の飲食は価格未確認のため注文の上限額で計算。" : ""}当日の変更・売切れ・空席は未確定です。</small></div>
 <div><h3>出発前に</h3><p>${city.note}</p><div class="sources">${key === "nagoya" ? link(places.gordo[4]["営業・デザート"], "地下街の喫茶店") : link(places.trico[4]["駅ビルの店舗案内"], "駅の喫茶店")}</div><p>12月12日調査。営業案内と日別の催事情報を基にした編集案です。営業変更と当日の展示は各リンクで再確認を。距離と所要時間は概算です。</p>
 <details><summary>写真の出典と無人生成の記録</summary><div class="sources">${photos.map((k) => link(images[k][2], images[k][1])).join("")}</div><a href="${key}-local.html">無人生成の未編集版を読む（暫定）</a></details></div></section>`;
  document.querySelector("#print").onclick = () => window.print();
  const coords = r.points.map((p) => p.position);
  map = L.map("map", { scrollWheelZoom: false, zoomSnap: 0.25 }).fitBounds(
    coords,
    { padding: [38, 38], maxZoom: 17 },
  );
  const thisMap = map;
  const provider = backgroundFor(
    coords.map(([lat, lon]) => ({ coordinates: { lat, lon } })),
  );
  if (provider) {
    const layer = verifiedTileLayer(L, provider, () => {
      if (thisMap !== map) return;
      layer.remove();
      document.querySelector("#caption").textContent =
        "背景地図を取得できないため、位置関係を示す略図です。線は歩行経路ではありません。";
    });
    layer.addTo(map);
  }
  const path = [
    places[city.station][1],
    ...r.steps.filter((s) => s.role === "move").map((s) => places[s.id][1]),
  ];
  L.polyline(path, { color: "white", opacity: 0.96, weight: 8 }).addTo(map);
  L.polyline(path, { color: "#10635c", weight: 4, dashArray: "6 7" }).addTo(
    map,
  );
  const pins = r.points.map((p) =>
    L.marker(p.position, {
      icon: L.divIcon({
        html: String(p.number),
        className: "spot",
        iconSize: [30, 30],
      }),
      title: p.labels.join("・"),
    })
      .addTo(map)
      .bindPopup(p.labels.join("<br>")),
  );
  main.querySelectorAll("[data-pin]").forEach(
    (b) =>
      (b.onclick = () => {
        const pin = pins[Number(b.dataset.pin) - 1];
        document.querySelector("#map").scrollIntoView({ block: "center" });
        map.panTo(pin.getLatLng());
        pin.openPopup();
      }),
  );
  main
    .querySelectorAll("[data-step]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          document
            .querySelector("#step-" + b.dataset.step)
            ?.scrollIntoView({ block: "center" })),
    );
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", render);
render();
