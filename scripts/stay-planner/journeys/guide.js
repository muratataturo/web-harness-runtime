const el = (id) => document.getElementById(id);
const photo = (key) => photos.find((p) => p.key === key);
const yen = (value) => "¥" + value.toLocaleString("ja-JP");
const mins = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
function render(short) {
  const [start, end] = short ? plan.short : ["09:00", "20:00"];
  const rows = plan.rows.filter(([t]) => t >= start && t < end);
  el("note").textContent = short ? plan.pmNote : plan.note;
  el("full").setAttribute("aria-pressed", !short);
  el("short").setAttribute("aria-pressed", short);
  const skip = el("skip");
  skip.parentElement.hidden = !rows.some(([t]) => t === alt[0]);
  let fee = 0,
    budget = 0;
  const alternative = !skip.parentElement.hidden && skip.checked;
  el("list").innerHTML =
    rows
      .map(([time, name, text, cost = 0, url, key], i) => {
        if (alternative && time === alt[0]) {
          name = alt[2];
          text = alt[3];
          cost = 0;
          url = null;
          key = null;
        }
        if (alternative && plan.en === "OSAKA") {
          if (time === "14:15") {
            name = "太左衛門橋を渡る";
            text = "約450 m歩いて北岸へ。船に乗らず、橋の上から航跡を見送る。";
            url = null;
          }
          if (time === "16:00") {
            name = "北岸で小休止";
            text = "太左衛門橋の近くで座って一休み。水分補給を済ませる。";
            url = null;
          }
        }
        if (alternative && plan.en === "OSHIAGE" && time === "15:05")
          text = "東武橋から塔を見上げて4階へ戻る。往復約800 m。";
        if (alternative && plan.en === "YOKOHAMA" && time === "18:35")
          text = "運河に沿って約1 km歩き、観覧車の見える場所へ。";
        if (cost > 0) fee += cost;
        else budget -= cost;
        const reference = alternative && time === alt[0] ? null : food[time];
        const duration = mins(rows[i + 1]?.[0] || end) - mins(time);
        return `<li><time>${time}<span>${duration}分</span></time><article><h3>${name}</h3><p>${text}</p>
 ${reference?.src ? `<figure class="photo"><img src="${reference.src}" alt="${reference.credit}の公式写真"><a href="${reference.url}" target="_blank" rel="noopener">写真出典　${reference.credit} ↗</a></figure>` : reference ? `<a href="${reference.url}" target="_blank" rel="noopener">${reference.credit}の写真 ↗</a>` : ""}
 ${cost ? "<b>" + (cost < 0 ? "予算枠 " : "掲載額 ") + yen(Math.abs(cost)) + "</b>" : ""}
 ${url ? '<a rel="noopener" target="_blank" href="' + url + '">施設情報 ↗</a>' : ""}
 ${key ? '<button class="tile" data-view="' + key + '"><img src="' + photo(key).src + '" alt=""><span>▶　' + photo(key).name + "を3Dで見る</span></button>" : ""}</article></li>`;
      })
      .join("") +
    `<li><time>${end}</time><article><h3>${short ? plan.routes[1].at(-1) : plan.finish}で解散</h3></article></li>`;
  el("summary").innerHTML =
    `<small>${start} — ${end}　 /　${rows.length} 行程</small><strong>${yen(fee + budget)} <small>／ 2人</small></strong>掲載額 ${yen(fee)} ＋ 予算枠 ${yen(budget)}`;
  const route = [...plan.routes[+short]];
  if (alternative && plan.en === "KYOTO")
    route.splice(
      route.findIndex((name) => name.startsWith("高台寺")),
      1,
      "ねねの道 京都",
    );
  el("route").href =
    "https://www.google.com/maps/dir/?" +
    new URLSearchParams({
      api: "1",
      travelmode: "walking",
      origin: route[0],
      waypoints: route.slice(1, -1).join("|"),
      destination: route.at(-1),
    });
}
el("full").onclick = () => render(false);
el("short").onclick = () => render(true);
el("skip").onchange = () =>
  render(el("short").getAttribute("aria-pressed") === "true");
el("cover").innerHTML =
  `<img alt="${photo(plan.hero).name}の3D風景" src="${photo(plan.hero).src}"><figcaption>3D PREVIEW　 /　${photo(plan.hero).name}</figcaption>`;
el("gallery").innerHTML = photos
  .map(
    ({ key, name, caption, src }, i) =>
      `<button data-view="${key}"><img alt="" src="${src}"><h3>0${i + 1}　${name} ↗</h3>${caption}</button>`,
  )
  .join("");
// Place controls around tightly grouped sites without changing their geographic anchors.
const pins = el("pins");
pins.innerHTML = photos
  .map(
    ({ key, name, x, z }, i) =>
      `<i style="left:${x}%;top:${z}%"></i><button aria-label="${name}" data-view="${key}">${i + 1}</button>`,
  )
  .join("");
new ResizeObserver(() => {
  const rect = pins.parentElement.getBoundingClientRect();
  const placed = [];
  photos.forEach(({ x, z }, i) => {
    const left = (x * rect.width) / 100,
      top = (z * rect.height) / 100;
    const line = pins.children[i * 2],
      button = line.nextElementSibling;
    for (let r = 0; r < 240; r += 24) {
      let found = false;
      for (let d = 0; d < 8; d++) {
        const a = -Math.PI / 2 + (d * Math.PI) / 4,
          u = left + r * Math.cos(a),
          v = top + r * Math.sin(a);
        if (
          u < 24 ||
          v < 24 ||
          u > rect.width - 24 ||
          v > rect.height - 24 ||
          placed.some(([p, q]) => Math.hypot(p - u, q - v) < 50)
        )
          continue;
        placed.push([u, v]);
        button.style.left = u + "px";
        button.style.top = v + "px";
        line.style.width = r + "px";
        line.style.transform = "rotate(" + a + "rad)";
        found = true;
        break;
      }
      if (found) break;
    }
  });
}).observe(pins.parentElement);
const dialog = document.querySelector("dialog");
document.addEventListener("click", (event) => {
  const key = event.target.closest("[data-view]")?.dataset.view;
  if (!key || !photo(key)) return;
  const frame = document.createElement("iframe");
  frame.title = plan.name + " 3D街歩き";
  const world = JSON.parse(el("world").textContent);
  if (!world)
    frame.src = new URL(
      "Walk.html#" + key,
      new URL(photo(key).src, document.baseURI),
    ).href;
  else
    frame.srcdoc = world.replace(
      "<body>",
      "<body><script>window.initialStop=" + JSON.stringify(key) + "<\/script>",
    );
  dialog.append(frame);
  dialog.showModal();
  frame.focus();
});
el("back").onclick = () => dialog.close();
dialog.onclose = () => dialog.querySelector("iframe")?.remove();
render(false);
