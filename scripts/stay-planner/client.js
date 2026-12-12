import { destinations } from "./world/atlas.js";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./style.css";
import { backgroundFor, verifiedTileLayer } from "../../web/map-background.js";
import { departures, initial, itinerary, themes, hotels } from "./plan.mjs";

const $ = (s) => document.querySelector(s);
const { routes, images, places } = JSON.parse($("#data").textContent);
const link = (url, text) =>
  `<a target="_blank" rel="noopener noreferrer" href="${url}">${text} ↗</a>`;
const img = (key, cls = "") =>
  `<img class="${cls}" src="${images[key][0]}" alt="${images[key][1]}">`;
const money = (v) => "¥" + v.toLocaleString("ja-JP");
const delta = (v) =>
  v === 0 ? "差額なし" : (v < 0 ? "−" : "＋") + money(Math.abs(v));
const date = (d) =>
  "12/" + d.slice(-2) + "（" + "日月火水木金土"[new Date(d).getUTCDay()] + "）";
const range = (p) => date(p.days[0].date) + " → " + date(p.days.at(-1).date);
const stay = (n) => n + "泊" + (n + 1) + "日";
const photo = {
  music: "instruments",
  river: "sunset",
  art: "facade",
  east: "zphoto",
  osu: "brico",
};
const names = {
  music: "音を集めて、湖の夕暮れへ",
  river: "街の音と湖の夕暮れ",
  art: "写真の光を、科学でほどく",
  east: "東山、冬の生き物を追って",
  osu: "からくり人形と町家の喫茶",
};
const hotelsUrl = ["hamamatsu", "nagoyafushimi"].map(
  (s) => "https://www.choice-hotels.jp/hotel/" + s + "/information/",
);
const options = (values, fmt) =>
  values.map((v) => `<option value="${v}">${fmt(v)}</option>`).join("");
let settings = { ...initial },
  base = itinerary({ ...initial, start: "2026-12-18" }, routes),
  selected = 1,
  map;
// Save the two snapshots in the URL so a reload or bookmark restores the comparison.
const encode = ({ start, nights, priority, room }) =>
  [start, nights, priority, room].join(",");
function decode(part) {
  const [start, nights, priority, room] = part.split(",");
  return itinerary(
    { start, nights: Number(nights), priority, room: Number(room) },
    routes,
  );
}
if (location.hash)
  try {
    const [before, after] = location.hash.slice(1).split("/");
    const original = decode(before),
      changed = decode(after);
    base = original;
    settings = changed.settings;
  } catch {
    /* An incomplete bookmark opens the default comparison. */
  }
$("main").innerHTML =
  `<header><strong>ふたりの寄り道帖</strong><span>冬の東海　／　2026</span><button id="print">全日程を印刷</button></header>
<section class="cover">${img("sunset")}<div><small>HAMAMATSU　⟶　NAGOYA</small><h1>湖の夕映えから、<br>名古屋の街へ。</h1><span>浜松駅 9:00 発　／　名古屋駅 18:00 着　<em>大人2人</em></span><div><a href="tokai-city.html" target="_blank" rel="noopener" class="walk-launch city-link">実寸の街を歩く ↗</a> <button id="walkAll" class="walk-launch">創作の島を冒険</button></div></div></section>
<div class="controls">
<div><label for="start">出発日　2026年12月</label><div class="date"><button id="back" aria-label="出発を1日早める">−</button><select id="start">${options(departures, date)}</select><button id="next" aria-label="出発を1日遅らせる">＋</button></div></div>
<div><label for="nights">旅の長さ</label><select id="nights">${options([1, 2, 3], stay)}</select></div>
<div><label for="priority">優先したい体験</label><select id="priority">${options(Object.keys(themes), (k) => themes[k].label)}</select></div>
<div><label for="room">宿の仮予算 / 室・泊（円）</label><input id="room" type="number" min="0" max="1000000" required></div>
<button id="pin">この案を比較元に</button><button id="reset">初期例に戻す</button></div>
<section id="changes" aria-live="polite"></section><section id="cards"></section>
<div id="suggestions"></div><section id="detail"></section>
<section id="ledger"></section><div id="paper"></div><footer>2026年12月12日調査　｜　出発日は12月14〜24日限定。営業時間・料金は臨時変更の可能性があります。<details><summary>施設の営業日・交通・宿泊・写真の出典</summary><div id="refs"></div></details></footer>`;
Object.assign(places, {
  nagono: [
    "なごのや",
    null,
    "11:00",
    "18:00",
    { 店舗: "https://www.nagoya-info.jp/useful/guide_detail/13/" },
  ],
  wings: [
    "世界の山ちゃん 伏見駅前店",
    null,
    null,
    null,
    { 店舗: "https://yamachan.co.jp/shop/aichi/fushimi.php" },
  ],
  eel: [
    "熱田うなぎ 天 伏見",
    null,
    null,
    null,
    { 店舗: "https://taisyuu-unagi.com/shop-fushimi/" },
  ],
  noodle: [
    "山本屋本店 栄本町通店",
    null,
    null,
    null,
    { 店舗: "https://yamamotoyahonten.co.jp/shop/?id=anchor-sakae" },
  ],
  katsu: [
    "矢場とん",
    null,
    null,
    null,
    { 店舗: "https://www.yabaton.com/stores" },
  ],
});
const refs = {
  楽器博物館の休館日: "https://www.gakkihaku.jp/calendar/",
  東山のクリスマス:
    "https://www.higashiyama.city.nagoya.jp/calendar/2026/12/post-2107.html",
  名古屋市美術館の休館日: "https://art-museum.city.nagoya.jp/guide/calendar/",
  科学館の休館日:
    "https://www.ncsm.city.nagoya.jp/visit/visitors_guide/admission.html",
  街歩き: "https://www.promotion.city.nagoya.jp/walkable/",
  山本屋本店: "https://yamamotoyahonten.co.jp/shop/?id=anchor-sakae",
  矢場とん: "https://www.yabaton.com/stores",
  弁天島へ:
    "https://railway.jr-central.co.jp/time-schedule/srch/_pdf/data/202603/tokaido_Hamamatsu_B_wh_d.pdf",
  浜松へ:
    "https://railway.jr-central.co.jp/time-schedule/srch/_pdf/data/202603/tokaido_Bentenjima_B_wh_u.pdf",
  新幹線: "https://www.jorudan.co.jp/norikae/route/浜松_名古屋.html",
  地下鉄: "https://www.jorudan.co.jp/norikae/route/名古屋_伏見（愛知）.html",
  [hotels[0]]: hotelsUrl[0],
  [hotels[1]]: hotelsUrl[1],
};
$("#refs").innerHTML =
  Object.entries(refs)
    .map(([name, url]) => link(url, name))
    .join("") +
  Object.values(images)
    .map(([, alt, url]) => link(url, "写真・" + alt))
    .join("");
function compare(p) {
  const gone = base.days
    .filter((b) => !p.days.some((d) => d.id === b.id))
    .map((d) => d.label);
  const gained = p.days
    .filter((d) => !base.days.some((b) => b.id === d.id))
    .map((d) => d.label);
  const mon = p.days.slice(1).find((d) => new Date(d.date).getUTCDay() === 1);
  const focus = p.highlight;
  let title = focus
    ? focus.label + "は" + date(focus.date) + "へ。"
    : themes[settings.priority].label + "はこの日程では休み。";
  if (focus?.event) title = date(focus.date) + "は冬の東山へ。";
  const kept = base.days.find((d) => d.id === focus?.id);
  const reasons = [
    kept && focus && kept.index !== focus.index
      ? focus.label +
        "を" +
        (kept.index + 1) +
        "日目から" +
        (focus.index + 1) +
        "日目へ。"
      : "",
    mon
      ? date(mon.date) + "は東山が休園、美術館と科学館も休館。午後を大須に。"
      : "",
    p.days[0].id === "river"
      ? "初日は楽器博物館が休館。駅前の散策に変更。"
      : "",
    p.days.slice(1).some((d) => d.date === "2026-12-18")
      ? "12/18は第3金曜で科学館が休館。"
      : "",
    p.event
      ? "14:30に冬衣装のズーボが登場予定。"
      : base.event
        ? "東山の週末イベントは今回の案から外れます。"
        : "",
  ].filter(Boolean);
  const comparison = (plan) =>
    `<span>${range(plan)}　${stay(plan.settings.nights)}</span><b>${money(plan.total)}</b>`;
  $("#changes").innerHTML =
    `<div class="insight"><small>01　/　日程を比べる</small><h2>${title}</h2>
<p>${reasons.join(" ") || "日程に合わせて、浜松での一泊と名古屋の午後を組み合わせました。"}</p>
<div class="tags">${gained.length ? "<span>追加　" + gained.join("・") + "</span>" : ""}${gone.length ? "<span>見送り　" + gone.join("・") + "</span>" : ""}${!gone.length && !gained.length ? "<span>訪問先はそのまま</span>" : ""}</div></div>
<div class="totals"><div>比較元 ${comparison(base)}</div><div>変更案 ${comparison(p)}</div><strong>2人分の概算　${delta(p.total - base.total)}</strong></div>`;
  const days = p.days.map((d, i) => {
    const prev = base.days[i],
      oldDay = base.days.find((b) => b.id === d.id);
    return `<button class="card" data-index="${i}" aria-pressed="${selected === i}"><span class="prior">${prev ? "元　" + date(prev.date) + " " + prev.label : "＋ 新たに追加した日"}</span>
<span class="picture">${img(photo[d.id])}<b>DAY 0${i + 1}</b></span><span class="copy"><b>${date(d.date)}　${d.index ? "名古屋" : "浜松"}</b>
<strong>${names[d.id]}</strong>
<span>${d.event ? "14:30 冬限定のグリーティング" : d.label + " ・ " + (i === 0 ? "弁天島" : d.id === "art" ? "科学館カフェ" : d.id === "east" ? "ズーボゲート" : "珈琲ぶりこ")}</span>
<span>${d.hotel ? "泊　" + d.hotel : "着　18:00 名古屋駅"}</span>
<span class="bottom">${oldDay ? (oldDay.index !== i ? "元の" + (oldDay.index + 1) + "日目から移動" : prev.date === d.date ? "同じ日程" : "日付変更") : "新しい体験"}<b>行程を見る ↓</b></span></span></button>`;
  });
  $("#cards").innerHTML = days.join("");
  $("#cards").style.setProperty("--days", days.length);
  $("#suggestions").innerHTML =
    base.days.length > days.length
      ? "<p>短縮で外れた日　" +
        base.days
          .slice(days.length)
          .map((d) => date(d.date) + " " + d.label)
          .join("、") +
        "（移動した体験は上に表示）</p>"
      : "";
  const variations = departures.map((start) =>
    itinerary({ ...settings, start }, routes),
  );
  const score = (q) =>
    Number(!!q.highlight) * 100 +
    q.days.filter((d) => base.days.some((b) => d.id === b.id)).length * 10 +
    Number(q.event) * 2 +
    Number(q.days[0].id === "music");
  const alt = variations
    .filter((q) => score(q) > score(p))
    .sort(
      (a, b) =>
        score(b) - score(a) ||
        Math.abs(Date.parse(a.settings.start) - Date.parse(settings.start)) -
          Math.abs(Date.parse(b.settings.start) - Date.parse(settings.start)),
    )[0];
  if (alt)
    $("#suggestions").innerHTML +=
      `<button data-start="${alt.settings.start}">${date(alt.settings.start)}発も試す　→　${alt.days
        .slice(1)
        .map((d) => d.label)
        .join(" ＋ ")}　${delta(alt.total - p.total)}</button>`;
  if (settings.nights < 3) {
    const longer = itinerary(
      { ...settings, nights: settings.nights + 1 },
      routes,
    );
    $("#suggestions").innerHTML +=
      `<button id="extend">1泊延ばす　→　${longer.days
        .filter((d) => !p.days.some((b) => b.id === d.id))
        .map((d) => d.label)
        .join("・")}も追加　${delta(longer.total - p.total)}</button>`;
  }
}
function timeline(day) {
  return day.steps
    .map((s) => {
      const info = places[s.id],
        urls =
          s.id === "east" && !day.event
            ? { 入園料: info[4]["入園料"] }
            : info?.[4];
      return `<article><time>${s.start}<small>${s.end}</small></time><div><h4>${s.title}</h4><p>${s.detail ?? ""}</p>${info?.[2] ? "<small>" + info[0] + "　" + info[2] + "–" + info[3] + "　</small>" : ""}${urls ? link(Object.values(urls)[0], info[0]) : ""}${s.cost ? "<em>2人 " + money(2 * s.cost) + "</em>" : ""}</div>${s.img ? img(s.img) : ""}</article>`;
    })
    .join("");
}
function showDay(p) {
  const d = p.days[selected];
  map?.remove();
  const ids = {
    east: ["station", "east"],
    art: ["station", "art", "science"],
    osu: ["station", "temple", "brico", "kannon"],
    music: ["jr", "music", "tea", "beach"],
    river: ["jr", "tea", "beach"],
  }[d.id];
  const coords = ids.map((k) => places[k][1]);
  $("#detail").innerHTML =
    `<div><small>02　/　DAY 0${selected + 1}　　${date(d.date)}</small><h2>${names[d.id]}</h2><button class="walk-launch" id="walkDay">創作の島で遊ぶ</button> <a class="walk-launch city-link" href="tokai-city.html#${destinations(p)[selected].key}" target="_blank" rel="noopener">${destinations(p)[selected].name}を実寸で歩く ↗</a>${timeline(d)}</div>
<aside><h3>${selected ? "伏見からの午後" : "浜松と浜名湖"}</h3><div id="map"></div>
<small id="caption">線は位置関係を示す直線です。地図の読み込み中は略図表示。</small><div id="pins">${ids.map((k, i) => `<button data-pin="${i}">${i + 1}　${places[k][0]}</button>`).join("")}</div>
${link("https://www.google.com/maps/dir/" + ids.map((k) => encodeURIComponent(places[k][0])).join("/"), "Google マップで経路を確認")}<p>地点 © ${link("https://www.openstreetmap.org/copyright", "OpenStreetMap contributors")}</p>
<strong>${d.hotel ? link(hotelsUrl[d.index ? 1 : 0], d.hotel) : "18:00　名古屋駅で解散"}</strong><p>${d.hotel ? "1室・2人で " + money(d.lodging) + " の仮置き。日付を変更したら空室と料金を再確認してください。" : "名古屋駅からご自宅までの交通費は含みません。"}</p></aside>`;
  function startWalk(index) {
    window.tokaiWalk(
      destinations(p).map((s) => ({
        ...s,
        photo: images[s.step?.img]?.[0],
        fieldPhotos: Object.fromEntries(
          Object.entries({
            lake: "sunset",
            osu: "brico",
            east: "gate",
            art: "rocket",
          }).map(([k, id]) => [k, images[id][0]]),
        ),
      })),
      index,
      (day) =>
        document.querySelector('[data-index="' + (day - 1) + '"]')?.click(),
    );
  }
  $("#walkAll").onclick = () => startWalk(0);
  $("#walkDay").onclick = () => startWalk(selected);
  const m = (map = L.map("map", {
    scrollWheelZoom: false,
    zoomSnap: 0.25,
  }).fitBounds(coords, { padding: [33, 33], maxZoom: 16 }));
  const provider = backgroundFor(
    coords.map(([lat, lon]) => ({ coordinates: { lat, lon } })),
  );
  const layer = verifiedTileLayer(L, provider, () => {
    if (m === map) {
      layer.remove();
      $("#caption").textContent =
        "背景地図を取得できないため略図で表示。線は実際の経路と異なります。";
    }
  });
  // Defer tile requests until the user actually opens the itinerary.
  const activate = () => {
    if (map !== m) return;
    if (
      navigator.onLine === false ||
      document.documentElement.hasAttribute("data-offline")
    ) {
      $("#caption").textContent =
        "オフラインのため略図で表示。線は実際の経路と異なります。";
      return;
    }
    layer.addTo(m);
  };
  requestAnimationFrame(() => {
    const walk = document.querySelector("#journey-walk[open]");
    if (walk) walk.addEventListener("close", activate, { once: true });
    else activate();
  });
  L.polyline(coords, { color: "#115752", dashArray: "5 6", weight: 3 }).addTo(
    m,
  );
  const markers = coords.map((xy, i) =>
    L.marker(xy, {
      icon: L.divIcon({
        html: String(i + 1),
        className: "spot",
        iconSize: [28, 28],
      }),
    })
      .bindPopup(places[ids[i]][0])
      .addTo(m),
  );
  function arrange() {
    const painted = [];
    markers.forEach((marker, i) => {
      const pt = m.latLngToLayerPoint(coords[i]);
      const group = painted.find((b) => b.pt.distanceTo(pt) < 30);
      if (group) {
        group.members.push(i);
        marker.setOpacity(0);
        marker.getElement().style.pointerEvents = "none";
      } else {
        marker.setOpacity(1);
        marker.getElement().style.pointerEvents = "auto";
        painted.push({ pt, members: [i] });
      }
    });
    for (const { members } of painted) {
      const marker = markers[members[0]];
      marker.getElement().textContent = members.map((i) => i + 1).join("·");
      marker.setPopupContent(
        members.map((i) => places[ids[i]][0]).join("<br>"),
      );
    }
  }
  arrange();
  m.on("zoomend", arrange);
  $("#pins").onclick = (e) => {
    if (e.target.dataset.pin) {
      const i = Number(e.target.dataset.pin);
      m.setView(coords[i], 16, { animate: false });
      markers[i].openPopup();
    }
  };
}
function render() {
  const p = itinerary(settings, routes);
  selected = Math.min(selected, settings.nights);
  const hash = "#" + encode(base.settings) + "/" + encode(settings);
  if (location.hash !== hash) history.replaceState(null, "", hash);
  for (const [k, v] of Object.entries(settings)) $("#" + k).value = v;
  $("#back").disabled = settings.start === departures[0];
  $("#next").disabled = settings.start === departures.at(-1);
  compare(p);
  showDay(p);
  $("#ledger").innerHTML =
    `<small>03　/　旅費と手配</small><h2>2人分の概算　${money(p.total)}</h2>
${p.days.map((d) => `<div><b>${date(d.date)}</b><span>移動・食事・体験　${money(d.total - d.lodging)}</span><span>${d.hotel ? d.hotel + "　" + money(d.lodging) : "宿泊なし"}</span><b>${money(d.total)}</b></div>`).join("")}
<p>浜松から名古屋への新幹線は${date(p.days[1].date)}、自由席を1人4,510円と仮定。宿は朝食込みの想定です。飲食は注文目安、ロッカーは予備費込み。現地までと解散後の交通費、お土産は別途。</p>
<p>日付変更後は、宿の空室・取消料、列車の時刻、臨時休業とイベント開催をご確認ください。予約や変更の手続きは行いません。</p>`;
  $("#paper").innerHTML = p.days
    .map(
      (d) =>
        `<section><h2>${date(d.date)}　${names[d.id]}</h2>${timeline(d)}</section>`,
    )
    .join("");
}
function change(next) {
  settings = { ...settings, ...next };
  render();
}
for (const k of Object.keys(settings))
  $("#" + k).onchange = (e) => {
    const input = e.target;
    if (!input.reportValidity()) {
      input.value = settings[k];
      return;
    }
    change({
      [k]: typeof initial[k] === "number" ? Number(input.value) : input.value,
    });
  };
$("#back").onclick = () =>
  change({ start: departures[departures.indexOf(settings.start) - 1] });
$("#next").onclick = () =>
  change({ start: departures[departures.indexOf(settings.start) + 1] });
$("#pin").onclick = () => {
  base = itinerary({ ...settings }, routes);
  render();
};
$("#reset").onclick = () => {
  base = itinerary({ ...initial, start: "2026-12-18" }, routes);
  selected = 1;
  change(initial);
};
$("#suggestions").onclick = (e) => {
  if (e.target.dataset.start) change({ start: e.target.dataset.start });
  if (e.target.id === "extend") change({ nights: settings.nights + 1 });
};
$("#cards").onclick = (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  selected = Number(card.dataset.index);
  document
    .querySelectorAll(".card")
    .forEach((c) => c.setAttribute("aria-pressed", String(c === card)));
  showDay(itinerary(settings, routes));
  $("#detail").scrollIntoView();
};
$("#print").onclick = () => window.print();
render();

if (new URLSearchParams(location.search).has("walk")) $("#walkAll").click();
