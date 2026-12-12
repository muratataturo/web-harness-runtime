import { readFileSync as read } from "node:fs";
export function asakusa({ docs, media, src, dir, json }) {
  const desk =
    "https://www.city.taito.lg.jp/bunka_kanko/kankoinfo/info/oyakudachi/kankocenter/";
  const temple = "https://www.senso-ji.jp/guide/guide04.html";
  const lunch = "https://www.maruka.net/";
  const fish = "https://www.sumida-aquarium.com/";
  const hours = fish + "about/access/";
  const routes = {
    approach:
      "https://www.google.com/maps/dir/?api=1&origin=浅草文化観光センター&destination=浅草寺本堂&waypoints=浅草雷門%7C仲見世商店街&travelmode=walking",
    rail: "https://www.google.com/maps/dir/?api=1&origin=雷門満留賀&destination=すみだ水族館&travelmode=transit",
    back: "https://www.google.com/maps/dir/?api=1&origin=東京ソラマチ&destination=浅草文化観光センター&travelmode=transit",
  };
  const images = { map: media("asakusa", "asakusa.webp", "webp") };
  for (const key of ["gate", "hall", "street", "sky"])
    images[key] = media("asakusa", key + ".jpg");
  const task = JSON.parse(read("examples/visual-asakusa-answer.json"));
  for (const key of ["aquarium", "maruka"])
    images[key] = docs
      ? "../answer-assets/" + task.answerPhotos[key].file
      : "data:image/png;base64," +
        read("docs/answer-assets/" + task.answerPhotos[key].file).toString(
          "base64",
        );
  const morning = [
    [
      "09:00",
      "浅草文化観光センター",
      "8階の無料展望テラスへ。雷門から本堂へ伸びる道を探して、最初の一枚を。展望テラスは通常9〜22時。",
      desk,
      "sky",
    ],
    [
      "09:20",
      "雷門前へ移動",
      "道路を渡り、門の正面に回る。信号待ちと撮影の準備に10分。",
      routes.approach,
    ],
    [
      "09:30",
      "雷門から仲見世を北へ",
      "大提灯を見上げてから、ゆっくり約250m。開店前ならシャッターの絵柄を探す。",
      "https://www.senso-ji.jp/guide/guide01.html",
      "gate",
    ],
    [
      "10:00",
      "宝蔵門を抜け、浅草寺の本堂へ",
      "宝蔵門の大提灯と雷門の違いを探す。本堂は通常17時まで。混んでいたら本堂前で折り返す。",
      temple,
      "hall",
    ],
    [
      "10:30",
      "仲見世を戻ってひと休み",
      "雷門へ約400mを歩いて戻る。観光センターに立ち寄り、6階が利用可能なら持参した飲み物で10分休憩。混雑時は移動を優先。",
      desk,
      "street",
    ],
    [
      "11:00",
      "雷門 満留賀へ",
      "浅草1-1-5へ。徒歩と入店待ちで20分を確保。11:20に入れなければ、近隣の店で2人3,500円以内を目安に。",
      lunch,
    ],
    [
      "11:20",
      "車えびの天ざるで昼食",
      "天ざるを1人1枚。まず蕎麦をそのまま、次はつゆで。11〜19時、ラストオーダー18:30。火曜、第1・第3水曜は定休。",
      lunch,
      "maruka",
      3500,
      "天ざる 1,750円 × 2",
    ],
  ];
  const noon = [
    [
      "12:20",
      "都営浅草線で押上へ",
      "都営浅草駅への徒歩、待ち時間、乗車、押上からの移動を合わせて40分の見積もり。押上駅から水族館は公式案内で徒歩5分。",
      routes.rail,
      null,
      800,
      "往路交通費の枠",
    ],
    [
      "13:00",
      "すみだ水族館・5階入口",
      "入場と館内移動の予備時間を20分。日時指定の販売状況と当日の営業時間を公式カレンダーで確認。",
      hours,
      null,
      5400,
      "大人 2,700円 × 2",
    ],
    [
      "13:20",
      "自然水景からクラゲの光へ",
      "6階へ。水草の奥で動く魚を追ってから、クラゲの水槽を斜め上と横から見比べる。",
      fish + "floor/",
      "aquarium",
    ],
    [
      "14:30",
      "ペンギンカフェで30分",
      "5階のペンギンプール前。ペンギンソフトとオットセイココアを一つずつ。通常は平日10〜20時、特定日9〜21時、注文は閉館30分前まで。満席なら休憩を先に。",
      fish + "cafe-shop/",
      null,
      1370,
      "ソフト 550円 ＋ ココア 820円",
    ],
    [
      "15:00",
      "ペンギンと東京大水槽",
      "泳ぐ姿と陸での歩き方を見比べる。東京大水槽で好きな魚を一匹ずつ選び、どこを泳いでいるか相手に当ててもらう。",
      fish + "floor/",
    ],
    [
      "16:10",
      "館内でひと休み、退館",
      "20分は休憩、続く30分はショップと移動に。空席がなければ先に3階へ。追加の買い物代は予算外。",
      fish + "cafe-shop/",
    ],
  ];
  const night = [
    [
      "17:00",
      "ソラマチで早めの夕食",
      "3階のフードコート「ソラマチ タベテラス」で、それぞれ1,500円以内を目安に選ぶ。店別の営業時間と価格は当日の店頭で確認。",
      "https://www.tokyo-solamachi.jp/information/",
      null,
      3000,
      "夕食の枠",
    ],
    [
      "18:00",
      "押上から浅草へ戻る",
      "往路の逆向きに都営浅草線を利用。徒歩・待ち時間を含む40分の見積もり。疲れたら押上で解散してよい。",
      routes.back,
      null,
      800,
      "復路交通費の枠",
    ],
    [
      "18:40",
      "朝と同じ展望テラスへ",
      "8階から雷門を見下ろし、朝と同じ構図で撮る。強風や臨時閉鎖なら1階で休憩して早めに駅へ。",
      desk,
    ],
    [
      "19:15",
      "最後の一枚を選んで浅草駅へ",
      "地上の雷門まで戻り、朝と夜の写真を一枚ずつ選ぶ。本堂の拝観は午前中に済ませ、夜は外から眺める。",
      routes.approach,
    ],
  ];
  const plans = [
    {
      name: "朝から夜まで",
      end: "20:00",
      rows: [...morning, ...noon, ...night],
      desc: "朝と夜、同じテラスから雷門を撮る。昼は隅田川を越えて、クラゲの光とペンギンの泳ぎを見に行こう。",
    },
    {
      name: "午前と昼食",
      end: "12:20",
      rows: morning,
      desc: "展望テラスから道を確かめたら、地上に降りて雷門の下へ。浅草寺にお参りして、天ざるで締めくくる。",
    },
    {
      name: "午後だけ",
      end: "17:00",
      rows: noon.slice(1),
      desc: "昼食を済ませて押上の水族館入口で集合。クラゲとペンギンをゆっくり眺め、館内のカフェでひと休み。",
    },
  ];
  const mins = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
  for (const plan of plans) {
    plan.rows = plan.rows.map((a, i) =>
      [...a.slice(0, 8)].concat(Array(8 - a.length).fill(null), [
        plan.rows[i + 1]?.[0] || plan.end,
      ]),
    );
    plan.cost = plan.rows.reduce((s, a) => s + (a[5] || 0), 0);
    if (plan.cost > 16000 || plan.rows.some((a) => mins(a[8]) <= mins(a[0])))
      throw Error("schedule");
    console.log(
      plan.name,
      plan.rows.length,
      plan.cost,
      plan.rows[0][0],
      plan.end,
    );
  }
  return src("asakusa.html")
    .replace("PAYLOAD", () => json({ images, routes, plans }))
    .replace("ENGINE", () =>
      json(docs ? null : read(dir + "asakusa/Walk.html", "utf8")),
    );
}
