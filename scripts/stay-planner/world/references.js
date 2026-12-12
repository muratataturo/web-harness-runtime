// Reviewed locations only. Do not substitute the nearest unverified panorama.
export const views = {
  lake: {
    point: [34.688079, 137.603982],
    pano: 240,
    name: "弁天島海浜公園",
    subject: "冬の赤鳥居",
    source:
      "https://www.pref.shizuoka.jp/_res/projects/default_project/_page_/001/071/881/08shiryo53.pdf#page=41",
    note: "砂浜から湖を見ると、赤鳥居の左に浜名大橋が延びます。公開パノラマは昼の景色。ゲームでは鳥居までの距離を縮め、夕景を演出しています。",
  },
  art: {
    point: [35.164188, 136.899853],
    pano: 185,
    name: "白川公園・科学館前",
    subject: "科学館の屋外展示",
    source:
      "https://www.ncsm.city.nagoya.jp/visit/visitors_guide/guide_japanese_2025nov.pdf",
    note: "広場から噴水越しに見える銀色のドームと、左側の斜めの構造物を目印に。噴水の稼働や周囲の建物は撮影時と異なる場合があります。",
  },
  osu: {
    point: [35.158437, 136.903697],
    name: "東仁王門通・珈琲ぶりこ",
    subject: "珈琲ぶりこの外観",
    source: "https://osu.nagoya/ja/shop.php?s=3OoboP",
    note: "商店街の写真をもとに瓦のひさし、格子戸、緑ののれんを表現しました。隣の店舗や通行人は演出です。",
  },
  east: {
    point: [35.158862, 136.974303],
    name: "東山動植物園・正門",
    subject: "園内の遊覧施設とスカイタワー",
    source: "https://www.higashiyama.city.nagoya.jp/document/map_omote.pdf",
    note: "正門の段差と横に長い看板が目印です。奥のスカイタワーと高架は園内の見どころを近づけて配置しています。",
  },
};
export function fieldLinks(key) {
  const view = views[key];
  if (!view) return "";
  const link = (url, title) =>
    `<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`;
  const map = "https://www.google.com/maps/";
  return (
    (view.pano
      ? link(
          map +
            "@?api=1&map_action=pano&viewpoint=" +
            view.point.join(",") +
            "&heading=" +
            view.pano +
            "&pitch=0&fov=92",
          "ストリートビュー",
        )
      : "") +
    link(map + "search/?api=1&query=" + view.point.join(","), "Google マップ") +
    link(view.source, key === "osu" ? "商店街の写真" : "公式資料")
  );
}
