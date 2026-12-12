import {
  allocateDays,
  datesForStay,
  exclusion,
} from "../../src/trip-calendar.ts";

export const departures = datesForStay("2026-12-14", 10);
export const initial = {
  start: "2026-12-19",
  nights: 2,
  priority: "east",
  room: 14000,
};
const music = { id: "music", label: "楽器博物館", closedDates: ["2026-12-23"] };
const river = { id: "river", label: "駅前の音探し" };
const art = {
  id: "art",
  label: "白川公園の二館",
  closedWeekdays: [1],
  closedDates: ["2026-12-18"],
};
const east = { id: "east", label: "東山動植物園", closedWeekdays: [1] };
const osu = { id: "osu", label: "大須の町家" };
export const themes = { east, art, osu };
const festive = ["2026-12-19", "2026-12-20"];
export const hotels = [
  "コンフォートホテル浜松",
  "コンフォートホテル名古屋伏見",
];
const step = (start, end, title, detail, cost = 0, id, img) => ({
  start,
  end,
  title,
  detail,
  cost,
  id,
  img,
});
function hamamatsu(id) {
  return [
    step(
      "09:00",
      "09:45",
      "浜松駅の南口で待ち合わせ",
      "浜松の宿で荷物を預け、北口の動く歩道からアクトシティ方面へ。",
      0,
      "jr",
    ),
    id === "music"
      ? step(
          "09:45",
          "11:30",
          "楽器博物館で世界の音を集める",
          "アジアの打楽器から鍵盤楽器へ。水面の揺れに一番似ている音を、ふたり別々に選んでみよう。",
          800,
          "music",
          "instruments",
        )
      : step(
          "09:45",
          "11:30",
          "楽器博物館の休館日は街を録音室に",
          "アクトシティの外から駅北口まで、建物に反響する音を三つ拾い、駅前でひと休み。",
          0,
          "jr",
        ),
    step(
      "11:30",
      "11:50",
      "駅へ戻り、エキマチの餃子店へ",
      "行列が長ければ先に注文できる駅弁に切り替える。",
    ),
    step(
      "11:50",
      "12:55",
      "石松餃子 JR浜松駅店",
      "もやしと焼き餃子を一緒に。昼食は一人2,000円を目安に。",
      2000,
      "dumpling",
      "gyoza",
    ),
    step(
      "12:55",
      "13:15",
      "アクトタワーのホテルへ",
      "連絡通路から1階のカフェへ。",
    ),
    step(
      "13:15",
      "14:15",
      "ザ・シーズンカフェで一服",
      "ショーケースからケーキを一つ。混雑時は駅に戻って飲み物を買い、先に座って休もう。",
      1800,
      "tea",
      "cake",
    ),
    step(
      "14:15",
      "15:35",
      "浜松駅からJRで湖へ",
      "普通列車で弁天島駅まで約12分。15:04発を目安に、南側の海浜公園へ歩く。",
      240,
      "jr",
    ),
    step(
      "15:35",
      "16:45",
      "赤鳥居の向こう、日が沈むまで",
      "弁天島海浜公園で鳥居と空の色を10分おきに一枚ずつ。曇天なら水面に残る光を。強風時は浜松駅でお茶を延長。",
      0,
      "beach",
      "sunset",
    ),
    step(
      "16:45",
      "17:55",
      "弁天島駅から浜松へ",
      "17:06発を目安に、遅れたら17:29発へ。駅ビルで夕食。",
      240,
      "jr",
    ),
    step(
      "17:55",
      "19:15",
      "喫茶と洋食トリコ",
      "温かい洋食を選んで、今日一番の一枚を見せ合う。20:30ラストオーダー。",
      2200,
      "trico",
    ),
    step(
      "19:15",
      "19:45",
      hotels[0],
      "南口へ歩いてチェックイン。朝に備え、新幹線の時刻を確認。",
    ),
  ];
}
function morning(index, last) {
  const start = [
    step(
      "07:30",
      "08:30",
      hotels[index === 1 ? 0 : 1],
      "宿で朝食。" +
        (last || index === 1
          ? "チェックアウトして荷物を持って出発。"
          : "連泊なので大きな荷物は部屋へ。"),
    ),
  ];
  if (index === 1)
    return [
      ...start,
      step(
        "08:30",
        "10:30",
        "浜松 → 名古屋 → 伏見",
        "浜松駅から「こだま」または停車する「ひかり」の普通車自由席で約30〜45分。名古屋駅で地下鉄東山線・藤が丘方面に乗り換え、伏見へ。待ち時間込みの枠。",
        4510 + 210,
        "station",
      ),
      step(
        "10:30",
        "11:15",
        "伏見で荷物を預けて本町通へ",
        "駅ロッカーの予備費は一人600円。満杯なら宿の預かり可否を確認。",
        600,
      ),
      step(
        "11:15",
        "12:30",
        "山本屋本店 栄本町通店",
        "土鍋の味噌煮込うどんを早めに。正午までに座れなければ伏見で軽食に変更。",
        2000,
        "noodle",
      ),
      step(
        "12:30",
        "13:00",
        "伏見駅へ",
        "化粧室と次の待ち合わせの時間を確保。",
        0,
        "station",
      ),
    ];
  return [
    ...start,
    step(
      "08:30",
      "09:00",
      last ? "伏見駅のロッカーに荷物を預ける" : "伏見駅から納屋橋方面へ",
      "駅から徒歩で出発。荷物を預けられないときは宿に相談。",
      last ? 600 : 0,
      "station",
    ),
    index === 2
      ? step(
          "09:00",
          "11:15",
          "堀川を北へ、四間道の白壁を探す",
          "納屋橋から川沿いに歩き、五条橋を目印に四間道へ。蔵の石垣と屋根神様を公道から眺めて円頓寺商店街へ。冷えたら早めに伏見へ。",
        )
      : step(
          "09:00",
          "11:15",
          "栄の街を上向きに歩く",
          "広小路通を東へ。久屋大通公園からテレビ塔を見上げ、ガラスに映る塔も探してみよう。屋外のみ。",
        ),
    index === 2
      ? step(
          "11:15",
          "12:15",
          "円頓寺で喫茶ランチ",
          "なごのやでタマゴサンドと温かい飲み物を。11時開店、不定休のため休みなら商店街の別の喫茶店へ。",
          1800,
        )
      : step(
          "11:15",
          "12:15",
          "栄でみそかつランチ",
          "矢場とん 栄セントライズ店を候補に。待ちが15分を超えたら広小路通の定食店へ。",
          2300,
          "katsu",
        ),
    step(
      "12:15",
      "13:00",
      "徒歩で伏見駅へ",
      "信号待ちを含めて45分。先に到着したら次の行き先を確認。",
      0,
      "station",
    ),
  ];
}
function finish(index, last) {
  if (last)
    return [
      step(
        "17:00",
        "18:00",
        "伏見 → 名古屋駅で旅を結ぶ",
        "ロッカーで荷物を回収。東山線の高畑方面で名古屋駅へ。改札を出たところで解散。",
        210,
        "station",
      ),
    ];
  return [
    step(
      "17:00",
      "17:55",
      hotels[1],
      index === 1
        ? "駅で荷物を回収してチェックイン。部屋でひと休み。"
        : "連泊の部屋に戻り、買ったものを整理。",
    ),
    step(
      "17:55",
      "19:25",
      index === 1 ? "伏見の夜、手羽先を二人で" : "炭火の香り、伏見でうなぎ丼",
      index === 1
        ? "世界の山ちゃん 伏見駅前店へ。8番出口から徒歩約2分。胡椒の辛さを相談して手羽先を頼もう。満席なら駅周辺で持ち帰りを。"
        : "熱田うなぎ 天 伏見は駅から徒歩約5分。上のうなぎ丼を一人一つ。20:30まで、鰻がなくなり次第終了なので売り切れなら駅前の定食店へ。",
      2800,
      index === 1 ? "wings" : "eel",
    ),
    step("19:25", "19:45", hotels[1], "宿へ戻って翌日の持ち物を整理。"),
  ];
}
export function itinerary(settings, routes) {
  const { start, nights, room, priority } = settings;
  if (
    !departures.includes(start) ||
    ![1, 2, 3].includes(nights) ||
    !Object.hasOwn(themes, priority) ||
    !Number.isInteger(room) ||
    room < 0 ||
    room > 1000000
  )
    throw Error("比較条件の範囲外です");
  const dates = datesForStay(start, nights);
  const focus = themes[priority];
  const available = dates.slice(1).filter((d) => !exclusion(focus, d));
  // Reserve the best feasible slot for the requested highlight before filling the other days.
  const best =
    (priority === "east" &&
      available.filter((d) => festive.includes(d)).at(-1)) ||
    available.at(-1);
  const choices = [
    [music, river],
    ...dates.slice(1).map((date) => {
      const others = [art, east, osu].filter((o) => o !== focus);
      return date === best ? [focus, ...others] : [...others, focus];
    }),
  ];
  const assigned = allocateDays(start, choices);
  const days = assigned.map(({ id, date, reason, label }, index) => {
    if (!id) throw Error("候補不足 " + date);
    const event = id === "east" && festive.includes(date);
    const last = index === nights;
    const steps = !index
      ? hamamatsu(id)
      : [
          ...morning(index, last),
          ...routes[id].map((s) => {
            if (id === "east" && s.start === "14:10" && !event)
              return step(
                "14:10",
                "14:55",
                "冬の動物たちの日なた探し",
                "北園から正門側へ。暖かい場所で休む動物を一頭探し、どんな姿で体温を逃がさないかを観察。",
                0,
                "east",
              );
            if (id === "art" && s.start === "13:25")
              return {
                ...s,
                detail:
                  "名古屋市美術館で芸術と科学の杜 共通観覧券を購入。名品コレクション展Ⅲの写真から光の輪郭が印象的な一枚を探し、次の科学館で再現してみよう。",
              };
            return s;
          }),
          ...finish(index, last),
        ];
    const lodging = last ? 0 : room;
    return {
      date,
      id,
      label,
      event,
      reason,
      index,
      steps,
      hotel: last ? null : hotels[index ? 1 : 0],
      lodging,
      total: lodging + steps.reduce((v, s) => v + s.cost * 2, 0),
    };
  });
  return {
    settings,
    days,
    total: days.reduce((v, d) => v + d.total, 0),
    highlight: days.find((d) => d.id === priority),
    event: days.some((d) => d.event),
  };
}
