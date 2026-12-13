import { itinerary, stay } from "./tour.js";
import { paint, unpack } from "./map.js";
const $ = (id) => document.getElementById(id);
const { areas } = window;
window.towns ??= {};
window.photos ??= {};
let current,
  drawn,
  satellite = false,
  saved = [];
const fmt = (n) => n.toLocaleString("ja-JP") + "円";
const safe = (t) =>
  String(t)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const time = (s) =>
  new Date(s).toLocaleDateString("ja-JP", { timeZone: "Asia/Tokyo" });
const kind = (r) => (r.id % 2 ? "穴場" : "定番");
const link = (url, title) =>
  `<a href="${safe(url)}" target="_blank" rel="noopener noreferrer">${safe(title)} ↗</a>`;
const town = (r) => r.pref + " " + r.name;
const maps = (q) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const pic = (r) => window.thumbs?.[r.id] ?? "data/" + r.id + ".webp";
const regions = [
  "北海道・東北",
  "関東",
  "中部",
  "近畿",
  "中国",
  "四国",
  "九州・沖縄",
];
regions.forEach((s) => $("region").add(new Option(s, s)));
const group = (r) =>
  regions[[14, 28, 46, 60, 70, 78, 94].findIndex((n) => r.id < n)];
const pairs = (r) => areas[r.id ^ 1];
const dataPromises = new Map();
async function load(id) {
  if (!window.towns[id]) {
    if (!dataPromises.has(id))
      dataPromises.set(
        id,
        new Promise((resolve, reject) => {
          const s = document.createElement("script");
          s.onload = resolve;
          s.onerror = reject;
          s.src = "data/" + id + ".js";
          document.head.append(s);
        }).finally(() => dataPromises.delete(id)),
      );
    await dataPromises.get(id);
  }
  return unpack(window.towns[id]);
}
function fit() {
  if (!drawn) return;
  const c = $("cart"),
    field = $("field");
  const { half, sx, sz } = drawn;
  const w = Math.max(c.clientWidth, c.clientHeight);
  const clamp = (x, z) =>
    Math.max(z - w, Math.min(0, (z - w) / 2 - (x * w) / (2 * half)));
  field.style.cssText = `width:${w}px;height:${w}px;left:${clamp(sx, c.clientWidth)}px;top:${clamp(sz, c.clientHeight)}px`;
  $("pin").style.cssText =
    `left:${50 + (50 * sx) / half}%;top:${50 + (50 * sz) / half}%`;
  $("scale").textContent = "100 m";
  $("scale").style.width = (w * 50) / half + "px";
  const unit = (40075016.68 * Math.cos((current.lat * Math.PI) / 180)) / 65536;
  $("photo").style.width = (100 * unit) / half + "%";
}
new ResizeObserver(fit).observe($("cart"));
function layer(photo) {
  satellite = photo;
  $("draw").setAttribute("aria-pressed", !photo);
  $("sky").setAttribute("aria-pressed", photo);
  $("photo").hidden = !photo;
}
$("draw").onclick = () => layer(false);
$("sky").onclick = () => layer(true);
$("photo").onerror = () => {
  layer(false);
  $("sky").disabled = true;
};
window.posters ??= {};
let tour = [],
  active = [],
  cursor = 0;
const pending = new Map();
function previews(row) {
  const id = row.id;
  if (!window.posters[id] && !pending.has(id)) {
    const script = document.createElement("script");
    script.src = "data/views-" + id + ".js";
    pending.set(
      id,
      new Promise((resolve) => {
        script.onload = script.onerror = () => {
          script.remove();
          pending.delete(id);
          resolve();
        };
      }),
    );
    document.head.append(script);
  }
  return pending.get(id);
}
async function fillPreviews(rows) {
  await Promise.all(rows.map(previews));
  for (const el of document.querySelectorAll("[data-poster]")) {
    const key = el.dataset.poster;
    const url = window.posters[key.split("-")[0]]?.[key];
    if (url) el.src = url;
    else el.hidden = true;
  }
}
function card(stop, attr) {
  const [front, inside] = stop.label.split("・");
  const key = stop.key;
  return `<div class="preview">
 <button class="scene" ${attr} aria-label="${safe(stop.name)}の${front}を3Dで見る"><img data-poster="${key}" alt=""><span>◈ 3D　${front}</span></button>
 ${stop.inside ? `<button class="inset" ${attr} data-room="true" aria-label="${safe(stop.name)}の${inside}を見る"><img data-poster="${key}-in" alt=""><span>${inside}</span></button>` : ""}
 </div>`;
}
function panorama(art) {
  const options = [
    [0, "駅から歩く"],
    [7, "桟橋"],
    [8, "提灯の夕景"],
    [9, "古書店"],
    [1, "商店街"],
    [2, "喫茶店"],
    [3, "石段"],
    [4, "展望台"],
    ...(art
      ? [
          [5, "美術館"],
          [6, "展示室"],
        ]
      : []),
  ];
  return `<div class="coast" style="background-image:linear-gradient(90deg,#071d2ef0, #13253268 54%,#081f310a),linear-gradient(0deg,#071c2cb8,transparent 47%),url('${window.harborPoster || "data/harbor.webp"}')">
 <small>ONOMICHI　/　3D WALK</small>
 <h4>坂の先に、尾道水道。</h4>
 <p>${art ? "約1.65 km　駅前から商店街、展望台を経て美術館へ" : "約1.29 km　駅前から商店街を通って展望台へ"}</p>
 <div>${options.map(([i, label]) => `<button data-bay="${i}" data-art="${art}">${label}</button>`).join("")}</div>
 <span>地形・空中写真等　国土地理院（加工）　建物と道順は推定です。現地の案内には使えません。</span>
 </div>`;
}
function route({ row: r, title, stops }, start) {
  const names = stops.map((s) => s.query);
  const query = new URLSearchParams({
    api: 1,
    origin: names[0],
    destination: names.at(-1),
    waypoints: names.slice(1, -1).join("|"),
  });
  return `<div class="day"><div class="dayhead"><b>${title}　${r.name}</b>${link("https://www.google.com/maps/dir/?" + query, "Google マップで経路")}</div>
 ${r.id === 66 && stops[1]?.key === "66-1" ? panorama(stops.length === 4) : ""}
 <ol>${stops
   .map(
     (s, i) => `<li>
 <small>${String(i + 1).padStart(2, "0")}　${s.slot}</small>
 ${card(s, 'data-step="' + (start + i) + '"')}
 <div class="caption"><button data-step="${start + i}">${safe(s.name)} <span>→</span></button>${link(maps(s.query), "地図")}</div>
 </li>`,
   )
   .join("")}</ol>
 <div class="snack">${link(maps(town(r) + " " + r.dish), "ご当地の味　" + r.dish)}　${link(maps(town(r) + " " + r.station + "駅 カフェ"), "カフェ休憩")}　${link(maps(town(r) + " " + r.station + "駅 夕食 郷土料理"), "駅近くで夕食")}</div></div>`;
}
function schedule() {
  const r = current,
    p = pairs(r),
    plan = itinerary(areas, r, +$("length").value);
  tour = plan.flatMap((day) => day.stops);
  const days = [route(plan[0], 0)];
  if (plan.length > 1) {
    const rad = Math.PI / 180;
    const km = Math.round(
      12742 *
        Math.asin(
          Math.sqrt(
            Math.sin(((r.lat - p.lat) * rad) / 2) ** 2 +
              Math.cos(r.lat * rad) *
                Math.cos(p.lat * rad) *
                Math.sin(((r.lng - p.lng) * rad) / 2) ** 2,
          ),
        ),
    );
    const query = new URLSearchParams({
      api: 1,
      origin: r.lat + "," + r.lng,
      destination: p.lat + "," + p.lng,
      travelmode: "transit",
    });
    days.push(
      `<div class="transfer">${link("https://www.google.com/maps/dir/?" + query, r.station + "駅 → " + p.station + "駅（直線約" + km + "km）の乗り継ぎを確認")}　移動時間に応じて到着後の予定を調整してください。</div>`,
    );

    let offset = plan[0].stops.length;
    for (const day of plan.slice(1)) {
      days.push(route(day, offset));
      offset += day.stops.length;
    }
    days.push(`<button data-city="${p.id}">${p.name}の宿・街歩きへ →</button>`);
  }
  $("tour").textContent = "▶　全" + tour.length + "地点を3Dで巡る";
  $("routes").innerHTML = days.join("");
  $("harbor").hidden = r.id !== 66;
  $("harbor").dataset.art = String(plan[0].stops.length === 4);
  fillPreviews(plan.map((day) => day.row));
}
$("length").onchange = schedule;
const total = (d) =>
  d
    ? fmt(d.rent + (d.fee ?? 0)) +
      (d.fee == null ? "（賃料のみ）" : "（管理費込）")
    : "候補なし";
function offers() {
  const { rent: h, inns: j, food: f } = current;
  const service = (label, host, role, d, title, line) =>
    `<div class="offer"><small>${label}</small><b>${safe(d ? title : role + "を探す")}</b><p>${safe(d ? line : "個別候補なし。外部検索で周辺を確認できます。")}</p>${d ? link(d.url, label + "で確認") : link("https://www.google.com/search?q=" + encodeURIComponent("site:" + host + " " + town(current) + " " + current.station + "駅 " + role), "サイト内を検索")}${d ? `<small>${time(d.checked)} 取得</small>` : ""}</div>`;
  $("offers").innerHTML =
    service(
      "SUUMO",
      "suumo.jp/chintai",
      "賃貸",
      h,
      total(h),
      h && `${h.layout} ・ ${h.sqm}㎡　${h.walk}`,
    ) +
    service(
      "じゃらん",
      "jalan.net/yad",
      "宿",
      j,
      j?.name,
      j &&
        [
          j.access || "アクセスは宿の詳細へ",
          j.from
            ? "大人2名1泊 " + fmt(j.from) + "〜（税込）"
            : "料金は日付を指定して確認",
        ].join("　"),
    ) +
    service(
      "ホットペッパーグルメ",
      "hotpepper.jp",
      "喫茶・食事",
      f,
      f?.name,
      f &&
        current.station +
          "駅から直線で約" +
          Math.round(f.meters / 10) * 10 +
          "m",
    );
  for (const [i, role] of ["rent", "inns", "food"].entries())
    if (current[role]) {
      const el = $("offers").children[i];
      el.firstElementChild.insertAdjacentHTML(
        "afterend",
        card(stay(current, role), 'data-stay="' + role + '"'),
      );
    }
  $("disclosure").innerHTML =
    "掲載時の一例です。賃貸は月額で、同じ地域の別の駅も含みます。宿・お店は3D範囲外の場合もあります。" +
    (j?.from
      ? link(
          j.source,
          "じゃらんの料金出典（" + time(j.priceAt) + "・日付未指定の下限）",
        )
      : "");
  compare();
}
try {
  saved = JSON.parse(localStorage.getItem("atlas.saved") || "[]").filter(
    (i) => Number.isInteger(i) && areas[i],
  );
} catch {
  saved = [];
}
function compare() {
  $("save").textContent = saved.includes(current.id)
    ? "✓ 比較から外す"
    : "＋ 比較に入れる";
  $("comparison").innerHTML = saved.length
    ? `<h4>比較中の街</h4>${saved
        .map((id) => {
          const a = areas[id];
          return `<div class="comp"><button data-city="${id}">${a.name} →</button><span>家賃　${total(a.rent)}</span><span>宿　${a.inns?.from ? fmt(a.inns.from) + "〜" : "料金未取得"}</span><button data-remove="${id}" aria-label="${a.name}を外す">×</button></div>`;
        })
        .join("")}`
    : "";
}
function save(id) {
  saved = saved.includes(id) ? saved.filter((i) => i !== id) : [...saved, id];
  try {
    localStorage.setItem("atlas.saved", JSON.stringify(saved));
  } catch {}
  compare();
}
$("save").onclick = () => save(current.id);
function filtered() {
  const q = $("search")
    .value.normalize("NFKC")
    .trim()
    .toLowerCase()
    .split(/\s+/);
  return areas.filter(
    (r) =>
      (!$("region").value || group(r) === $("region").value) &&
      ($("type").value === "" || r.id % 2 === +$("type").value) &&
      (!$("verified").checked || (r.inns && r.rent && r.food)) &&
      q.every((k) =>
        [
          town(r),
          ...r.route,
          r.note,
          r.dish,
          r.line,
          r.food?.name,
          r.inns?.name,
        ]
          .join(" ")
          .normalize("NFKC")
          .toLowerCase()
          .includes(k),
      ),
  );
}
function grid() {
  const rows = filtered();
  $("random").disabled = !rows.length;
  $("total").textContent = rows.length + " / 94 エリア";
  $("grid").innerHTML =
    rows
      .map(
        (r) =>
          `<button data-city="${r.id}" aria-pressed="${current === r}"><img src="${pic(r)}" loading="lazy" alt=""><span><small>${r.pref}　/　${kind(r)}</small><b>${r.name}</b><em>${r.note}</em></span></button>`,
      )
      .join("") || "該当する街がありません。条件を減らしてみてください。";
}
for (const id of ["region", "type", "search", "verified"]) $(id).oninput = grid;
$("clear").onclick = () => {
  $("region").value = $("type").value = $("search").value = "";
  $("verified").checked = false;
  grid();
};
$("random").onclick = () => {
  const list = filtered(),
    other = list.filter((r) => r !== current);
  choose(
    other.length
      ? other[Math.floor(Math.random() * other.length)].id
      : list[0].id,
  );
};
$("pair").onclick = () => choose(current.id ^ 1);
document.addEventListener("click", (e) => {
  const el = e.target.closest("button");
  if (el?.dataset.city != null) choose(+el.dataset.city);
  if (el?.dataset.remove != null) save(+el.dataset.remove);
});
function choose(id) {
  if (current !== areas[id]) $("enter").disabled = true;
  location.hash = "area-" + id;
  if (current !== areas[id] || !drawn) render();
  window.scrollTo(0, 0);
}
async function render() {
  const r =
    areas[Number(location.hash.match(/^#area-(\d+)$/)?.[1])] ?? areas[66];
  current = r;
  drawn = null;
  $("enter").disabled = true;
  $("field").hidden = true;
  $("mapstatus").textContent = "地図を準備しています";
  $("index").textContent = String(r.id + 1).padStart(2, "0") + " / 94";
  $("pref").textContent = group(r) + "　〉 " + r.pref + "　・　" + kind(r);
  $("city").textContent = r.name;
  $("note").textContent = r.note;
  $("station").textContent =
    r.station + "駅周辺　・　建物外形 " + r.count.toLocaleString() + " 件";
  $("pair").textContent =
    r.pref + "の" + kind(pairs(r)) + "　" + pairs(r).name + "も見る　→";
  $("real").href =
    "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=" +
    r.lat +
    "," +
    r.lng;
  $("pin").textContent = r.station + "駅";
  $("sky").disabled = false;

  layer(satellite);
  schedule();
  offers();
  grid();
  try {
    const data = await load(r.id);
    if (current !== r) return;
    $("photo").src = window.photos[r.id];
    drawn = data;
    paint($("plan").getContext("2d"), data);
    $("field").hidden = false;
    fit();
    $("mapstatus").textContent = "";
    $("enter").disabled = false;
  } catch {
    if (current === r)
      $("mapstatus").textContent =
        "地図ファイルを読み込めません。実景を見る、から場所を確認できます。";
  }
}
const viewer = $("viewer");
function mount(title, html) {
  const frame = document.createElement("iframe");
  frame.title = title;
  frame.srcdoc = html;
  viewer.querySelector("iframe")?.remove();
  viewer.append(frame);
  if (!viewer.open) viewer.showModal();
  frame.focus();
}
function showStep(index, inside = false) {
  const stop = active[index];
  if (!stop) return;
  cursor = index;
  viewer.classList.add("touring");
  $("viewTitle").textContent = stop.name;
  $("progress").textContent =
    stop.city +
    "　" +
    stop.day +
    "　" +
    (stop.slot || "") +
    "　" +
    (index + 1) +
    " / " +
    active.length;
  $("prior").disabled = index === 0;
  $("next").textContent =
    index === active.length - 1 ? "行程に戻る" : "次へ　→";
  $("destination").hidden = !stop.query;
  if (stop.query) $("destination").href = maps(stop.query);
  const cfg = JSON.stringify({
    ...stop,
    startInside: inside && stop.inside,
    data: window.terrains?.[stop.relief],
  }).replaceAll("<", "\\u003c");
  mount(
    stop.name + "の3D模型",
    window.stageFrame.replace(
      "<!--STOP-->",
      () =>
        (stop.relief != null && !window.terrains
          ? '<script src="data/relief-' +
            stop.relief +
            '.js"></script><script src="data/near-' +
            stop.relief +
            '.js"></script>'
          : "") +
        "<script>window.sceneStop=" +
        cfg +
        "</script>",
    ),
  );
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.bay !== undefined) {
    viewer.classList.remove("touring");
    const art = b.dataset.art === "true";
    const start = Number(b.dataset.bay);
    $("viewTitle").textContent = art
      ? "尾道　駅前から美術館まで"
      : "尾道　駅前から展望台まで";
    mount(
      "尾道の連続した街歩き",
      window.harborFrame.replace(
        "<!--SETTINGS-->",
        () =>
          "<script>window.plan=" + JSON.stringify({ art, start }) + "</script>",
      ),
    );
    return;
  }
  if (b.dataset.step !== undefined) {
    active = tour;
    showStep(Number(b.dataset.step), !!b.dataset.room);
  } else if (b.dataset.stay) {
    active = ["rent", "inns", "food"]
      .filter((k) => current[k])
      .map((k) => stay(current, k));
    showStep(
      active.findIndex((s) => s.item === current[b.dataset.stay]),
      !!b.dataset.room,
    );
  }
});
$("prior").onclick = () => showStep(cursor - 1);
$("next").onclick = () =>
  cursor === active.length - 1 ? viewer.close() : showStep(cursor + 1);
$("enter").onclick = () => {
  viewer.classList.remove("touring");
  const cfg = JSON.stringify({
    row: current,
    source: window.towns[current.id],
    photo: window.photos[current.id],
  }).replaceAll("<", "\\u003c");
  $("viewTitle").textContent = current.name + "　/　駅周辺の3D模型";
  mount(
    current.name + "の3D街歩き",
    window.walkFrame.replace(
      "<!--CONFIG-->",
      () => "<script>window.trip=" + cfg + "</script>",
    ),
  );
};
$("close").onclick = () => viewer.close();
viewer.onclose = () => {
  if (!viewer.open) viewer.querySelector("iframe")?.remove();
};
window.onhashchange = () => {
  if (!["#find", "#top", "#area-" + current.id].includes(location.hash))
    render();
};
render();
