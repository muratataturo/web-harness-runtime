export const minutes = (s) =>
  Number(s.split(":")[0]) * 60 + Number(s.split(":")[1]);
export const clock = (m) =>
  String(Math.floor(m / 60)).padStart(2, "0") +
  ":" +
  String(m % 60).padStart(2, "0");
export const addDays = (date, n) =>
  new Date(Date.parse(date + "T00:00Z") + 86400000 * n)
    .toISOString()
    .slice(0, 10);
export const quoteKey = (s, h) => [s.date, s.nights, h.id].join("/");
export const defaults = (date) => ({
  date,
  nights: 1,
  start: "11:00",
  pace: 70,
  dwell: 60,
  cap: 130000,
  budget: 35000,
  mode: "walk",
  quotes: {},
});
export function hours(c, date, arrival, dwell) {
  const enter = Math.max(arrival, minutes(c.open)),
    order = enter + 10;
  const day = new Date(date + "T00:00Z").getUTCDay();
  const issue = !c.days.includes(String(day))
    ? "通常の営業曜日外"
    : order >= minutes(c.last)
      ? "注文がラストオーダーに間に合いません"
      : order + dwell > minutes(c.close)
        ? "閉店までの滞在時間が不足"
        : "";
  return { issue, enter, order, leave: order + dwell };
}
export function itinerary(net, s, home, hotel, cafe) {
  const days = [];
  let here = home.node,
    time = 0,
    day;
  const port = net.anchor === "wheel";
  const across = home.node === net.market ? net.gate : net.market;
  const spot = port ? "deck" : "hall";
  const begin = (hour, title) => {
    time = minutes(hour);
    day = {
      date: addDays(s.date, days.length),
      title,
      steps: [],
      stops: [here],
      segments: [],
      meters: 0,
      walk: 0,
    };
    days.push(day);
  };
  const stay = (duration, title, detail, kind = "stay") => {
    if (duration <= 0) return;
    day.steps.push({
      time,
      end: time + duration,
      title,
      detail,
      kind,
      node: here,
    });
    time += duration;
  };
  const move = (k) => {
    if (here === k) return;
    const r = net.route(here, k),
      duration = Math.ceil(r.meters / s.pace) + 2;
    day.segments.push(r);
    day.meters += r.meters;
    day.walk += duration;
    day.stops.push(k);
    here = k;
    stay(
      duration,
      "徒歩で" + net.nodes[k][2] + "へ",
      `約${r.meters} m ・ 信号などの余裕を2分含む`,
      "walk",
    );
  };
  const check = () => {
    const round = 2 * home.mins;
    day.walk += round;
    stay(
      round + 15,
      home.name + "の暮らしを下見",
      `${home.station}駅から往復${round}分を仮置き。周辺の坂、夜道の明るさ、駐輪場所に15分。内見は別途予約。`,
      "home",
    );
  };
  const evening = () => {
    move(net.anchor);
    stay(
      35,
      port ? "汽車道から港の夕景を眺める" : "雷門前で人の流れを眺める",
      port
        ? "水辺の風の強さと、混雑時に抜けられる道を確かめる。"
        : "観光のピークが過ぎた後、駅へ抜ける道幅と街灯を見る。",
      "view",
    );
    move(home.node);
    stay(
      Math.max(0, 18 * 60 - time),
      "帰宅時間まで駅前を散策",
      "スーパーの品揃えと、遅くまで開く薬局を探す。座って休む時間もここで。",
    );
    stay(
      65,
      port
        ? "駅周辺で夕食。横浜の洋食を探す"
        : "駅周辺で夕食。天丼のお店を探す",
      "自由食。2人で4,000円を見込む。店・席は未手配。",
    );
    move(hotel.node);
    stay(
      15,
      "宿に戻って夜道を採点",
      "昼に選んだ道を夜にも歩き、音や見通しの違いをメモ。",
      "hotel",
    );
  };
  begin(s.start, "昼と夜を比べる");
  stay(
    10,
    net.nodes[here][2] + "で待ち合わせ",
    home.line + "の改札から地上へ。雨の日に使える出口もチェック。",
  );
  check();
  move(cafe.id);
  const slot = hours(cafe, s.date, time, s.dwell);
  if (slot.issue) return { home, hotel, cafe, slot, issue: slot.issue };
  stay(
    slot.enter - time,
    "開店まで周辺を散策",
    "近くのベンチや雨宿りの場所を探す。",
  );
  stay(10, "入店・注文の余裕", "混雑による待ち時間は現地で確認。");
  stay(
    s.dwell,
    cafe.story,
    cafe.name + "で休憩。会話のしやすさや平日の過ごし方を想像する。",
    "food",
  );
  move(hotel.node);
  stay(
    Math.max(0, minutes(hotel.tin) - time),
    "宿の周辺を歩いてひと休み",
    "チェックイン開始までにコンビニと朝食候補を探す。",
  );
  stay(
    30,
    hotel.name + "にチェックイン",
    "荷物を置いたら窓を開けて街の音を確かめる。",
    "hotel",
  );
  stay(
    Math.max(0, 16 * 60 - time),
    "休憩と買い物の下調べ",
    "通勤時間帯に歩くルートを宿で比較。",
  );
  evening();
  if (s.nights === 2) {
    begin("08:30", "休日を過ごす");
    stay(45, "宿の近くで朝食", "自由食。パンとコーヒーに2人で1,600円。");
    move(across);
    stay(
      60,
      "別の通勤ルートを試す",
      net.nodes[across][2] + "の乗換案内と、自転車置き場を確認。",
    );
    move(spot);
    stay(
      Math.max(60, 720 - time),
      port ? "観覧車のそばで休日の散歩" : "浅草寺の境内をゆっくり巡る",
      port
        ? "新港の水辺から大きな空を見上げる。"
        : "仲見世通りの混雑を避けられる脇道も探す。",
      "view",
    );
    stay(60, "周辺で昼ごはん", "自由食。2人で3,000円を確保。");
    move(home.node);
    stay(
      90,
      "普段の買い物を再現する",
      "食材を3品選び、自宅の近所と価格を見比べる。",
    );
    move(hotel.node);
    stay(
      Math.max(20, 960 - time),
      "宿で休憩",
      "買い物袋を持ったまま歩いた負担をメモ。",
    );
    evening();
  }
  begin("07:30", "朝の通勤を試す");
  stay(45, "朝食と荷造り", "宿の近くで朝食。2人で1,600円を見込む。");
  if (time + 10 > minutes(hotel.tout))
    return { home, hotel, cafe, issue: "チェックアウトに間に合いません" };
  stay(10, "チェックアウト", hotel.tout + "まで。荷物を持って駅へ。", "hotel");
  move(home.node);
  check();
  move(across);
  stay(
    20,
    "もう一つの駅で解散",
    net.nodes[across][2] + "までの歩きやすさと改札の混み具合を比較。",
  );
  const rent = home.rent + home.fee;
  const quote = s.quotes[quoteKey(s, hotel)];
  const lodging = quote ?? (hotel.price ? hotel.price * s.nights : null);
  const food = cafe.budget + s.nights * 5600 + (s.nights - 1) * 3000;
  const cost = lodging === null ? null : lodging + food;
  return {
    home,
    hotel,
    cafe,
    days,
    slot,
    rent,
    lodging,
    quote,
    food,
    cost,
    walk: days.reduce((n, d) => n + d.walk, 0),
    meters: days.reduce((n, d) => n + d.meters, 0),
  };
}
export function rank(items, net, s) {
  const results = items.homes.flatMap((home) =>
    items.hotels.flatMap((hotel) =>
      items.cafes.map((cafe) => itinerary(net, s, home, hotel, cafe)),
    ),
  );
  const valid = results.filter((x) => !x.issue);
  const penalty = (p) =>
    Math.max(0, p.rent - s.cap) / s.cap +
    (p.cost === null ? 10 : Math.max(0, p.cost - s.budget) / s.budget);
  const by = (p) =>
    s.mode === "area"
      ? -p.home.sqm
      : s.mode === "price"
        ? (p.cost ?? Infinity)
        : p.walk;
  return {
    results,
    valid: valid.sort(
      (a, b) =>
        penalty(a) - penalty(b) ||
        by(a) - by(b) ||
        a.walk - b.walk ||
        a.rent - b.rent ||
        (a.cost ?? Infinity) - (b.cost ?? Infinity),
    ),
  };
}
