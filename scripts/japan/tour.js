// The route cards and the scene navigator share the same ordered stops.
const pairs = {
  "駅舎・コンコース": "station",
  "外観・展示室": "gallery glass museum column music brick craft rail dome",
  "外観・ホール": "hall western school library theater church bath",
  "外観・和室": "house tea",
  "通り・店内例":
    "street arcade lane old market stalls warehouse chinatown shop",
  "外観・客席例": "meal",
  "外観・客室例": "hotel",
  "外観・居室例": "home",
  "遠景・展望": "peak tower lookout cable twin light deck",
  "水辺・散策": "bridge canal port lake beach stream riverside",
  "全景・園路": "park garden trees ruins works",
  "街並み・散策": "clock samurai slope",
  "外観・境内": "temple shrine buddha pagoda gate",
  "外観・展示例": "castle",
};
const labels = Object.fromEntries(
  Object.entries(pairs).flatMap(([label, ids]) =>
    ids.split(" ").map((id) => [id, label]),
  ),
);
const outdoor = new Set(
  "peak tower lookout cable twin light deck bridge canal port lake beach stream riverside park garden trees ruins works clock samurai slope temple shrine buddha pagoda gate".split(
    " ",
  ),
);
const references = {
  尾道駅: [
    "屋根を支える斜めの方杖",
    "https://www.kanebako-se.co.jp/works/view/363",
  ],
  尾道本通り商店街: [
    "五つの通りが続く商店街",
    "https://onomichi-hondoori.jp/about-us/detail.php?ac=1",
  ],
  千光寺公園: [
    "頂上展望台 PEAK の歩廊",
    "https://jia-award.jia.or.jp/kenchikusen/2023/best-architecture/2315/",
  ],
  尾道市立美術館: [
    "ガラスと打ち放しコンクリート",
    "https://satokoumuten.jp/works/尾道市立美術館　増築",
  ],
  浜松市楽器博物館: ["鍵盤楽器の展示", "https://www.gakkihaku.jp/collection/"],
  浜松市茶室松韻亭: [
    "庭に面する茶室",
    "https://www.city.hamamatsu.shizuoka.jp/bunka/culture_art/shointei/index.html",
  ],
};
export function stopAt(r, index) {
  const name = index === 4 ? r.dish : r.route[index],
    kind = index === 4 ? "meal" : r.models[index];
  if (!name || !Object.hasOwn(labels, kind))
    throw Error("シーン定義を確認 " + name);
  const label = labels[kind],
    [motif, ref] = references[name] || [];
  return {
    key: r.id + "-" + index,
    city: r.name,
    name,
    kind,
    relief: ["peak", "deck", "lookout", "cable"].includes(kind) ? r.id : null,
    label,
    inside: !outdoor.has(kind),
    motif,
    ref,
    query:
      index === 0 ? r.lat + "," + r.lng : r.pref + " " + r.name + " " + name,
  };
}
export function itinerary(areas, r, n) {
  const p = areas[r.id ^ 1];
  const day = (row, title, indices, slots) => ({
    row,
    title,
    stops: indices.map((i, k) => ({
      ...stopAt(row, i),
      slot: slots[k],
      day: title,
    })),
  });
  if (n === 0) return [day(r, "午後", [0, 1, 2], ["13:00", "午後", "夕方"])];
  const days = [
    day(
      r,
      n === 1 ? "日帰り" : "DAY 1",
      [0, 1, 2, 3],
      ["09:00", "午前", "昼過ぎ", "午後"],
    ),
  ];
  if (n === 2)
    days.push(
      day(p, "DAY 2", [0, 1, 2, 3], ["到着", "到着後", "午後", "夕方"]),
    );
  if (n === 3)
    days.push(
      day(p, "DAY 2", [0, 1, 2], ["到着", "到着後", "午後"]),
      day(p, "DAY 3", [0, 3, 4], ["09:00", "午前", "昼食"]),
    );
  return days;
}
export function stay(r, role) {
  const item = r[role];
  const kind = { food: "meal", inns: "hotel", rent: "home" }[role];
  const name =
    role === "rent" ? item.layout + " ・ " + item.sqm + "㎡" : item.name;
  return {
    key: r.id + "-" + kind,
    day: "暮らしの下見",
    city: r.name,
    name,
    kind,
    inside: true,
    label: labels[kind],
    ref: item.url,
    motif: "掲載条件を確認",
    item,
  };
}
