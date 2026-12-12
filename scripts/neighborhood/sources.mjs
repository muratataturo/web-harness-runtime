// Station or public street anchors, never apartment coordinates.
export const seeds = {
  port: {
    homes: [100522651035, 100539969708, 100537522060, 100528609478],
    hotels: [
      [
        322644,
        "横浜桜木町ワシントンホテル",
        "wash",
        "桜木町",
        "【素泊まり】「桜木町",
      ],
      [
        302874,
        "アパホテル＆リゾート〈横浜ベイタワー〉",
        "apa",
        "馬車道",
        "【スタンダード】素泊まり",
      ],
    ],
    cafes: [
      ["J003340648", "belle-ville", "パンケーキと港の風景", 3000],
      ["J001284849", "ALOHAcafe", "駅前でハワイの味", 3000],
      ["J002647758", "BRICKS STUDIO", "平日の焼き立てパン", 4000],
    ],
    keyword: "横浜 ワールドポーターズ カフェ",
  },
  senso: {
    homes: [100540393584, 100534366433],
    hotels: [
      [383360, "浅草東武ホテル", "tobu", "浅草", "ベーシックプラン（素泊り）"],
      [
        328827,
        "浅草セントラルホテル",
        "central",
        "浅草",
        "スタンダード【素泊まり】",
      ],
    ],
    cafes: [
      ["J000126595", "金龍", "雷門そばでトーストと珈琲", 2400],
      ["J000103462", "Cafe MEURSAULT", "隅田川沿いでケーキ", 3600],
    ],
    keyword: "浅草 雷門 カフェ",
  },
};
export function yen(text) {
  const match = text.replaceAll(",", "").match(/^(\d+(?:\.\d+)?)(万?)円$/);
  if (!match) throw Error("金額の単位を確認できません");
  return Math.round(Number(match[1]) * (match[2] ? 10000 : 1));
}
export function homeFacts(text, area) {
  const block =
    text
      .normalize("NFKC")
      .split("賃料・初期費用")[1]
      ?.split("この物件にお問い合わせ")[0] || "";
  const bill = block.match(
    /^\s*([\d,.]+万?円)\s*管理費・共益費\s*([\d,.]+万?円|-)(?=\s)/,
  );
  const layout = block.match(/間取り\s*([^\s]+)\s*専有面積\s*([\d.]+)m2/),
    place = block.match(/所在地\s*(\S+)/)?.[1];
  if (!bill || bill[2] === "-" || !layout || !place)
    throw Error("募集条件が不足");
  const station =
    area === "port"
      ? /([^\n/]+)\/(桜木町|馬車道)駅 歩(\d+)分/g
      : /([^\n/]+)\/(浅草)駅 歩(\d+)分/g;
  const stops = Array.from(block.matchAll(station), (m) => ({
    line: m[1].trim(),
    station: m[2],
    mins: +m[3],
  }));
  if (
    !stops.length ||
    !(
      area === "port"
        ? /横浜市中区(北仲通|花咲町|野毛町|相生町)/
        : /台東区(花川戸|浅草[1-2]|西浅草2|雷門)/
    ).test(place)
  )
    throw Error("対象街区外");
  const stop = stops.sort((a, b) => a.mins - b.mins)[0];
  const node =
    area === "port"
      ? stop.station === "馬車道"
        ? "bash"
        : "sakura"
      : stop.line.includes("つくば")
        ? "tx"
        : "east";
  const age = block.match(/築年数\s*(築\d+年|新築)/)?.[1],
    direction = block.match(/向き\s*([東西南北]+)/)?.[1];
  return {
    age,
    direction,
    name: place.replace(/^.*区/, ""),
    rent: yen(bill[1]),
    fee: yen(bill[2]),
    layout: layout[1],
    sqm: +layout[2],
    ...stop,
    node,
  };
}
export function lodgingPrice(text, marker) {
  const start = text.indexOf("\n" + marker);
  if (start < 0) return null;
  const plan =
    text
      .slice(start)
      .split(/\n食事：/)[1]
      ?.split(/\n食事：/)[0] || "";
  const rows = plan.split("合計(税込)\n1泊 大人2名")[1];
  if (!rows || !plan.trimStart().startsWith("食事なし")) return null;
  const pairs = Array.from(
    rows.matchAll(/\n([\d,]+円)～\n([\d,]+円)～/g),
    (m) => [yen(m[1]), yen(m[2])],
  ).filter(([a, b]) => a > 0 && a * 2 === b);
  return pairs.length ? Math.min(...pairs.map((p) => p[1])) : null;
}
export function cafeFacts(text) {
  const geo = text.match(/GeoCoordinates latitude=([\d.]+) longitude=([\d.]+)/);
  const slots = [
    ...new Set(
      text
        .normalize("NFKC")
        .split("\n")
        .filter((l) => /^月.{0,45}\d\d?:\d\d[~ -]+\d\d?:\d\d.*料理/.test(l))
        .map((l) =>
          l
            .match(
              /^(月.+?)(\d\d?:\d\d)[~ -]+(\d\d?:\d\d).*?料理(?:L\.O\.)?\s*(\d\d?:\d\d)/,
            )
            ?.slice(1)
            .join("|"),
        )
        .filter(Boolean),
    ),
  ];
  if (!geo || slots.length !== 1 || /【閉店】|掲載終了|休業中/.test(text))
    throw Error("店舗の座標または営業時間を再確認");
  const [day, open, close, last] = slots[0].split("|");
  const days = day.startsWith("月~金:")
    ? "12345"
    : day.startsWith("月~水、金~日")
      ? "012356"
      : day.startsWith("月~日") || day.startsWith("月・火・水・木・金・土・日")
        ? "0123456"
        : null;
  if (!days) throw Error("曜日別の営業時間を再確認");
  return {
    lat: +geo[1],
    lon: +geo[2],
    open,
    close,
    last,
    days,
    irregular: text.includes("不定休"),
  };
}
