import { spaceFor } from "./spaces.js";
import { rank, defaults, clock, quoteKey, addDays } from "./plan.js";
import { network } from "./streets.js";
const $ = (q) => document.querySelector(q);
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const yen = (n) => (n == null ? "未取得" : n.toLocaleString("ja-JP") + "円");
const money = (n) => (n == null ? "未取得" : (n / 10000).toFixed(2) + "万円");
const data = window.neighborhoodFacts;
const roles = ["homes", "hotels", "cafes"];
const fields = ["date", "start", "nights", "cap", "budget", "mode"];
const today = new Date(Date.now() + 9 * 3600000).toISOString().slice(0, 10);
const nextSat = addDays(today, 7 - ((new Date(today).getUTCDay() + 1) % 7));
const memory = {};
function read(k) {
  try {
    return JSON.parse(localStorage.getItem("walk-v1-" + k)) ?? memory[k];
  } catch {
    return memory[k];
  }
}
function store(k, x) {
  memory[k] = x;
  try {
    localStorage.setItem("walk-v1-" + k, JSON.stringify(x));
    return true;
  } catch {
    return false;
  }
}
let id,
  items,
  net,
  s = defaults(nextSat),
  day = 0,
  plan,
  choices,
  saved = read("saved") || [];
const asset = (path) => window.embeddedMedia?.[path] ?? path;
const photo = () =>
  id === "port" ? "../journeys/yokohama/" : "../journeys/asakusa/";
const setCity = (key) => {
  id = key;
  items = data[key];
  net = network(key, items);
  Object.assign(s, { pace: 70, dwell: 60 }, read(key));
  for (const el of document.querySelectorAll("[data-city]"))
    el.setAttribute("aria-pressed", el.dataset.city === key);
  $("#hero").style.backgroundImage =
    `linear-gradient(90deg,#092b34ec, #0c343e9c 38%,transparent 76%),url(${asset(photo() + (key === "port" ? "wheel" : "gate") + ".jpg")})`;
  $("#hero").innerHTML =
    `<small>TRIAL STAY　 /　${net.en}</small><h1>住む前に、泊まる。</h1><p>${net.title}・${net.area}　｜　${id === "port" ? "港の夕景を、いつもの帰り道に。" : "観光客が来る前の、朝の顔を知る。"}</p><button data-walk="${net.anchor}">▷　${net.title}を3Dで歩く</button><span>3Dイメージ</span>`;
  $("#asOf").textContent =
    "掲載情報の取得日（日本時間） " +
    [
      ...new Set(
        roles.flatMap((k) =>
          items[k].map((x) =>
            new Date(Date.parse(x.checked) + 32400000)
              .toISOString()
              .slice(0, 10),
          ),
        ),
      ),
    ].join("、") +
    "。最新情報はリンク先でご確認ください。";
};
function refresh() {
  choices = rank(items, net, s);
  for (const k of fields) $("#" + k).value = s[k];
  $("#meters").value = s.pace * 10;
  $("#duration").value = 10;
  $("#dwell").value = s.dwell;
}
const selected = (p, k) =>
  p[{ homes: "home", hotels: "hotel", cafes: "cafe" }[k]].id;
const link = (href, text) =>
  `<a href="${esc(href)}" target="_blank" rel="noopener noreferrer">${text} ↗</a>`;
function show(p, message = "") {
  plan = p;
  day = 0;
  const warn = p
    ? [
        p.rent > s.cap ? "家賃上限を" + yen(p.rent - s.cap) + "超過" : "",
        p.cost === null
          ? "宿泊費を入力してください"
          : p.cost > s.budget
            ? "旅費上限を" + yen(p.cost - s.budget) + "超過"
            : "",
        p.cafe.irregular ? "飲食店は不定休です" : "",
      ].filter(Boolean)
    : ["利用可能な組み合わせがありません。日付や集合時刻を変更してください"];
  $("#notice").textContent = [message, ...warn].filter(Boolean).join("　");
  $("#notice").classList.toggle("warn", !!warn.length);
  $("#feedback").textContent =
    message && !message.startsWith("予算を優先")
      ? $("#notice").textContent
      : "";
  $("#save").disabled = !p;
  if (!p) {
    for (const x of ["summary", "pick", "options", "agenda", "route"])
      $("#" + x).replaceChildren();
    compare();
    return;
  }
  const { home: h, hotel: b, cafe: c } = p;
  const same = choices.results.filter((x) => x.home === h && x.hotel === b);
  const reason = { walk: "徒歩合計", area: "専有面積", price: "旅費合計" }[
    s.mode
  ];
  const metric = (label, value, note) =>
    `<div><small>${label}</small><strong>${value}</strong><span>${note}</span></div>`;
  $("#summary").innerHTML =
    metric(
      "月々の住居費",
      money(p.rent),
      esc(h.layout) + " ・ " + h.sqm + "㎡ / 管理費込み",
    ) +
    metric(
      "2人の旅費目安",
      yen(p.cost),
      "宿 " + yen(p.lodging) + " ＋ 食 " + yen(p.food),
    ) +
    metric(
      "徒歩合計",
      p.walk + "分",
      "街歩き " + (p.meters / 1000).toFixed(1) + " km ＋ 駅往復",
    ) +
    metric(
      "時間条件に合う案",
      choices.valid.length + " / " + choices.results.length,
      choices.valid[0] === p ? reason + "を優先" : "手動で選択中",
    );
  $("#pick").innerHTML = [
    ["住", (h.building || h.name) + " " + h.layout, h.node],
    ["泊", b.name, b.node],
    ["食", c.name, c.id],
  ]
    .map(([label, title, key], i) => {
      const role = roles[i],
        item = [h, b, c][i];
      return spaceFor(item, role)
        ? `<button data-space="${role}" style="background-image:linear-gradient(0deg,#0a2228f5,transparent 94%),url(${asset("views/" + item.id + ".jpg")})"><small>${["住まい", "客室", "店内"][i]}　▷ 3D内覧</small><span>${esc(title)}</span></button>`
        : `<button data-walk="${key}">${label}　${esc(title)}　周辺を歩く</button>`;
    })
    .join("");
  const group = (key, i, title, mark, rows) =>
    `<div class="group"><div class="heading"><h2><em>0${i}</em> ${title}</h2><small>${mark}</small></div>${items[
      key
    ]
      .map((x) => {
        const [name, price, info, bottom] = rows(x);
        return `<article class="${x.id === selected(p, key) ? "chosen" : ""}"><button data-key="${key}" data-id="${x.id}" aria-pressed="${x.id === selected(p, key)}"><b>${esc(name)}</b><strong>${price}</strong><span>${esc(info)}</span></button><div>${spaceFor(x, key) ? `<button class="tour" data-space="${key}" data-preview="${x.id}">▷ 外観・${key === "hotels" ? "客室" : key === "cafes" ? "店内" : "室内"}</button>` : ""}${esc(bottom)}　${link(x.plan || x.url, key === "homes" ? "募集を見る" : key === "hotels" ? "宿泊プラン" : "お店を見る")}</div></article>`;
      })
      .join("")}</div>`;
  $("#options").innerHTML =
    group("homes", 1, "暮らす", "SUUMO", (x) => [
      (x.building || x.name) + "　" + x.layout + " / " + x.sqm + "㎡",
      money(x.rent + x.fee),
      [
        x.building ? x.name : null,
        x.age,
        x.direction ? x.direction + "向き" : null,
        x.line + " " + x.station + "駅 徒歩" + x.mins + "分",
      ]
        .filter(Boolean)
        .join(" ・ "),
      "家賃 " + yen(x.rent) + " ＋ " + yen(x.fee),
    ]) +
    group("hotels", 2, "泊まる", "じゃらん", (x) => [
      x.name,
      x.price ? yen(x.price) + "〜" : "要確認",
      "1泊2人の参考額 ・ IN " + x.tin + " / OUT " + x.tout,
      s.quotes[quoteKey(s, x)]
        ? "入力済み " + yen(s.quotes[quoteKey(s, x)])
        : "食事なし・日付未指定",
    ]) +
    `<form id="quote"><label>${s.date}から${s.nights}泊の宿泊総額を入力（2人分）<input id="price" type="number" min="1" max="9999999" placeholder="空欄なら掲載例で試算" value="${p.quote ?? ""}"></label><button>反映</button></form>` +
    group("cafes", 3, "ひと息つく", "ホットペッパー グルメ", (x) => [
      x.name,
      "予算 " + yen(x.budget),
      x.story + " ｜ " + x.open + "–" + x.close + "　L.O. " + x.last,
      same.find((v) => v.cafe === x).issue ||
        (x.irregular
          ? "不定休・要確認"
          : x.days === "12345"
            ? "平日の昼のみ"
            : x.days === "012356"
              ? "木曜休み"
              : "通常営業の範囲内"),
    ]);
  $("#quote").onsubmit = (e) => {
    e.preventDefault();
    const key = quoteKey(s, b);
    if ($("#price").value) s.quotes[key] = +$("#price").value;
    else delete s.quotes[key];
    refresh();
    choose("hotels", b.id);
  };
  compare();
  draw();
}
function choose(key, num) {
  const match = (x) =>
    x &&
    roles.every(
      (k) => selected(x, k) === (k === key ? num : selected(plan, k)),
    );
  const attempt = choices.results.find(match);
  if (!attempt) return;
  if (!attempt.issue) return show(attempt, "選んだ条件で再計算しました。");
  const alt = choices.valid.find(
    (x) => x.home === attempt.home && x.hotel === attempt.hotel,
  );
  show(
    alt || plan,
    attempt.cafe.name +
      "は" +
      attempt.issue +
      "。" +
      (alt ? "代案は" + alt.cafe.name + "です。" : "現在の案を維持します。"),
  );
}
function draw() {
  const d = plan.days[day];
  const order = [...new Set(d.stops)];
  const { width: w, height: h } = net;
  const points = d.segments
    .flatMap((x) => x.points)
    .map((x) => x.join(","))
    .join(" ");
  const stops = order
    .map((k, i) => {
      const [x, y, name] = net.nodes[k];
      return `<button data-walk="${k}" title="${esc(name)}" style="left:${(100 * x) / w}%;top:${(100 * y) / h}%" aria-label="${esc(name)}を3Dで見る">${i + 1}</button>`;
    })
    .join("");
  const subset = d.stops.slice(0, 5);
  const direction = subset.slice(1, -1).map(net.geo).join("|");
  const maps =
    "https://www.google.com/maps/dir/?" +
    new URLSearchParams({
      api: "1",
      travelmode: "walking",
      origin: net.geo(order[0]),
      destination: net.geo(subset.at(-1)),
      ...(direction ? { waypoints: direction } : {}),
    });
  $("#route").innerHTML =
    `<div class="heading"><h2>${d.title}</h2><small>DAY　0${day + 1}</small></div>
 <div class="tabs">${plan.days.map((x, i) => `<button aria-pressed="${day === i}" data-day="${i}">${i + 1}日目　${x.date.slice(5).replace("-", "/")}</button>`).join("")}</div>
 <div class="map" style="aspect-ratio:${w}/${h};background-image:url(${asset(id + "/map.webp")})"><svg viewBox="0 0 ${w} ${h}"><polyline points="${points}" stroke="white" stroke-width="8"/><polyline points="${points}" stroke="#00778a" stroke-width="5"/></svg>${stops}<small>国土地理院 空中写真（加工）</small></div>
 <div class="pins">${order.map((k, i) => `<button data-walk="${k}"><b>${i + 1}</b>${esc(net.nodes[k][2])} ↗</button>`).join("")}</div>
 <p>番号から3Dへ。線は概略です。${link(maps, (d.stops.length > 5 ? "最初の5地点" : "この順路") + "をGoogle マップで確認")}</p>`;
  $("#agenda").innerHTML =
    `<div class="heading"><h2>${d.date.replaceAll("-", " / ")}</h2><small>徒歩 ${d.walk}分</small></div>
 <p>分速${s.pace} m ・ 店内${s.dwell}分　／　${day === 0 ? "注文予定 " + clock(plan.slot.order) + " ・ 空席は要確認" : "街歩き 約" + d.meters + " m"}</p>` +
    d.steps
      .map(
        (x) =>
          `<div class="step ${x.kind}"><time>${clock(x.time)}<span>${x.end - x.time}分</span></time><div><b>${esc(x.title)}</b><p>${esc(x.detail)}</p>${x.kind === "view" ? `<button data-walk="${x.node}" class="viewpic" style="background-image:url(${asset(photo() + (id === "port" ? (day ? "pier" : "sky") : day ? "hall" : "street") + ".jpg")})">▷　3Dで周辺を見る</button>` : ""}</div></div>`,
      )
      .join("");
}
function compare() {
  const delta = (a, b) =>
    a == null || b == null
      ? "比較不可"
      : a === b
        ? "同額"
        : (a > b ? "+" : "−") + yen(Math.abs(a - b));
  $("#saved").innerHTML = saved.length
    ? `<h3>保存した案 <small>現在の案との差額 ・ 最大4件</small></h3>` +
      saved
        .map(
          (v, i) =>
            `<div><button data-restore="${i}">${esc(v.label)} ↗</button><span>月 ${yen(v.rent)}（${delta(v.rent, plan?.rent)}）　旅 ${yen(v.cost)}（${delta(v.cost, plan?.cost)}）　徒歩 ${v.walk}分</span><button data-remove="${i}" aria-label="保存を解除">×</button></div>`,
        )
        .join("")
    : "";
}
let timer;
new MutationObserver(() => {
  clearTimeout(timer);
  if ($("#feedback").textContent)
    timer = setTimeout(() => {
      $("#feedback").replaceChildren();
    }, 4200);
}).observe($("#feedback"), { childList: true });
$("#save").onclick = () => {
  const ids = roles.map((k) => selected(plan, k));
  const v = {
    id,
    s: structuredClone(s),
    ids,
    label:
      net.title +
      " " +
      plan.home.name +
      "・" +
      s.date.slice(5) +
      " " +
      s.nights +
      "泊",
    walk: plan.walk,
    cost: plan.cost,
    rent: plan.rent,
  };
  saved = [
    v,
    ...saved.filter((x) => JSON.stringify(x) !== JSON.stringify(v)),
  ].slice(0, 4);
  const ok = store("saved", saved);
  compare();
  $("#notice").textContent = ok
    ? "このブラウザに保存しました。別の条件に変えて比較できます。"
    : "この画面でのみ比較できます。";
};
const modal = $("#walk"),
  frame = $("iframe");
function loadView(address) {
  if (!window.embeddedViews) {
    frame.src = address;
    return;
  }
  const [name] = address.split("?");
  const url = new URL(address, location.href);
  const state = JSON.stringify({
    search: url.search,
    hash: url.hash,
  }).replaceAll("<", "\\u003c");
  frame.srcdoc = window.embeddedViews[name].replace(
    "/*ROUTE*/null",
    () => state,
  );
}
let preview, streetKey;
function mark(active) {
  for (const el of document.querySelectorAll("#switch button"))
    el.setAttribute("aria-pressed", String(el.dataset.space === active));
  $("#adopt").hidden = !active || preview.item.id === selected(plan, active);
  for (const el of document.querySelectorAll("#switch [data-space]")) {
    const role = el.dataset.space;
    el.disabled = !spaceFor(
      items[role].find((x) => x.id === selected(plan, role)),
      role,
    );
  }
  if (!modal.open) modal.showModal();
  frame.focus();
}
function openRoom(role, num, inside = false) {
  if (!plan) return;
  const item = items[role].find((x) => x.id === (num || selected(plan, role)));
  if (!item || !spaceFor(item, role)) return;
  preview = { role, item };
  streetKey = item.node || item.id;
  frame.title = "3D内覧 " + item.name;
  loadView(
    "Visit.html?" +
      new URLSearchParams({
        city: id,
        role,
        id: item.id,
        view: num && !inside ? "front" : "inside",
      }),
  );
  mark(role);
}
$("#outdoor").onclick = () => openWalk(streetKey, preview);
$("#adopt").onclick = () => {
  const { role, item } = preview;
  modal.close();
  choose(role, item.id);
  $("#notice").scrollIntoView({ block: "center" });
};
function openWalk(k, tour = null) {
  if (!plan) return;
  loadView(
    id +
      "/Walk.html?" +
      new URLSearchParams(
        Object.fromEntries(
          roles.map((role) => [
            role,
            tour?.role === role ? tour.item.id : selected(plan, role),
          ]),
        ),
      ) +
      "#" +
      k,
  );
  preview = tour;
  streetKey = k;
  frame.title = "3D街歩き";
  mark(undefined);
}
$("#close").onclick = () => modal.close();
modal.onclose = () => {
  frame.removeAttribute("srcdoc");
  frame.src = "about:blank";
};
window.addEventListener("message", (e) => {
  if (
    modal.open &&
    e.source === frame.contentWindow &&
    e.data?.type === "neighborhood-enter" &&
    roles.includes(e.data.role)
  ) {
    openRoom(
      e.data.role,
      preview?.role === e.data.role ? preview.item.id : undefined,
      true,
    );
    return;
  }
  if (
    !modal.open ||
    e.source !== frame.contentWindow ||
    e.data?.type !== "neighborhood-pick" ||
    !items.cafes.some((c) => c.id === e.data.id)
  )
    return;
  modal.close();
  choose("cafes", e.data.id);
  $("#notice").scrollIntoView({ block: "center" });
});
function regenerate() {
  refresh();
  show(
    choices.valid[0],
    "予算を優先し、通常の営業時間と注文時刻で絞り込みました。空室・空席・募集状況は各サイトでご確認ください。",
  );
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const a = b.dataset;
  if (a.city) {
    setCity(a.city);
    regenerate();
  }
  if (a.key) {
    choose(a.key, a.id);
    const target = document.querySelector('[data-id="' + a.id + '"]');
    target?.focus({ preventScroll: true });
  }
  if (a.day !== undefined) {
    day = +a.day;
    draw();
  }
  if (a.space) openRoom(a.space, a.preview);
  if (a.walk) openWalk(a.walk);
  if (a.remove !== undefined) {
    saved.splice(+a.remove, 1);
    store("saved", saved);
    compare();
  }
  if (a.restore !== undefined) {
    const v = saved[+a.restore];
    setCity(v.id);
    s = structuredClone(v.s);
    refresh();
    const p = choices.valid.find((x) =>
      roles.every((k, i) => selected(x, k) === v.ids[i]),
    );
    show(
      p || choices.valid[0],
      p
        ? "保存した条件を現在の掲載データで再計算しました。"
        : "掲載情報が変わったため、同条件で選び直しました。",
    );
  }
});
function apply() {
  if (!$("#form").reportValidity()) return;
  for (const k of fields)
    s[k] = ["cap", "budget", "nights"].includes(k)
      ? +$("#" + k).value
      : $("#" + k).value;
  regenerate();
}
$("#form").onsubmit = (e) => {
  e.preventDefault();
  apply();
};
$("#form").onchange = apply;
function learn(pace, dwell) {
  const ok = store(id, { pace, dwell });
  Object.assign(s, { pace, dwell });
  regenerate();
  $("#feedback").textContent = $("#notice").textContent =
    (ok ? "歩行記録を保存しました。" : "この画面だけに反映しました。") +
    $("#notice").textContent;
}
$("#learn").onsubmit = (e) => {
  e.preventDefault();
  const pace = Math.round(+$("#meters").value / +$("#duration").value);
  if (pace < 30 || pace > 120) {
    $("#feedback").textContent = $("#notice").textContent =
      "分速30〜120 mの範囲で記録してください。";
    return;
  }
  learn(pace, +$("#dwell").value);
};
$("#reset").onclick = () => learn(70, 60);
setCity("port");
regenerate();
