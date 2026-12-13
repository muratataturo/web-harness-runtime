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
function route(r, title, stops, slots) {
  const names = stops.map((s) =>
    s === r.dish ? town(r) + " " + s : r.pref + " " + s,
  );
  names[0] = r.lat + "," + r.lng;
  const query = new URLSearchParams({
    api: 1,
    origin: names[0],
    destination: names.at(-1),
    waypoints: names.slice(1, -1).join("|"),
  });
  return `<div class="day"><div class="dayhead"><b>${title}　${r.name}</b>${link("https://www.google.com/maps/dir/?" + query, "Google マップで経路")}</div>
 <ol>${stops.map((s, i) => `<li><small>${slots[i]}</small>${link(maps(i ? r.pref + " " + s : names[0]), s)}</li>`).join("")}</ol>
 <div class="snack">${link(maps(town(r) + " " + r.dish), "ご当地の味　" + r.dish)}　${link(maps(town(r) + " " + r.station + "駅 カフェ"), "カフェ休憩")}　${link(maps(town(r) + " " + r.station + "駅 夕食 郷土料理"), "駅近くで夕食")}</div></div>`;
}
function schedule() {
  const n = +$("length").value,
    r = current,
    p = pairs(r);
  const days =
    n === 0
      ? [route(r, "午後", r.route.slice(0, 3), ["13:00", "午後", "夕方"])]
      : [
          route(r, n === 1 ? "日帰り" : "DAY 1", r.route, [
            "09:00",
            "午前",
            "昼過ぎ",
            "午後",
          ]),
        ];
  if (n > 1) {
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
    days.push(
      route(
        p,
        "DAY 2",
        n === 2 ? p.route : p.route.slice(0, 3),
        n === 2
          ? ["到着", "到着後", "午後", "夕方"]
          : ["到着", "到着後", "午後"],
      ),
    );
    if (n === 3)
      days.push(
        route(
          p,
          "DAY 3",
          [p.route[0], p.route[3], p.dish],
          ["09:00", "午前", "昼食"],
        ),
      );
    days.push(`<button data-city="${p.id}">${p.name}の宿・街歩きへ →</button>`);
  }
  $("routes").innerHTML = days.join("");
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
$("enter").onclick = () => {
  const frame = document.createElement("iframe");
  frame.title = current.name + "の3D街歩き";
  const cfg = JSON.stringify({
    row: current,
    source: window.towns[current.id],
    photo: window.photos[current.id],
  }).replaceAll("<", "\\u003c");
  frame.srcdoc = window.walkFrame.replace(
    "<!--CONFIG-->",
    () => "<script>window.trip=" + cfg + "</script>",
  );
  $("viewer").append(frame);
  $("viewTitle").textContent = current.name + "　/　駅周辺の3D模型";
  $("viewer").showModal();
  frame.focus();
};
$("close").onclick = () => $("viewer").close();
$("viewer").onclose = () => $("viewer").querySelector("iframe")?.remove();
window.onhashchange = () => {
  if (!["#find", "#top", "#area-" + current.id].includes(location.hash))
    render();
};
render();
