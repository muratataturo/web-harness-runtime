export const outingPhotos = {
  view9: [
    "f3089b584069",
    "大草山展望台から見る浜名湖",
    "https://hamamatsu-daisuki.net/pickup/assets_c/2022/07/9m-thumb-1000xauto-4928.jpg",
  ],
  view11: [
    "2d4f9648e419",
    "自動演奏楽器",
    "https://hamamatsu-daisuki.net/pickup/assets_c/2022/07/11m-thumb-1000xauto-4934.jpg",
  ],
  sunset: [
    "888e80984ba9",
    "冬の弁天島・赤鳥居",
    "https://jp-hamamatsu.com/wp-content/uploads/2020/11/benten-sekisho-001.jpg",
  ],
  ramen: [
    "1a01ff128317",
    "ワコーのボンゴレラーメン",
    "https://kanzanji-monzen.com/wp-content/uploads/2023/08/blog5_wako_vongole2.jpg",
  ],
  karakuri: [
    "13b5f980c73f",
    "万松寺のからくり人形「信長」",
    "https://www.banshoji.or.jp/wp/wp-content/uploads/2018/05/karakuriningyo_s.jpg",
  ],
  brico: [
    "d5025fe67983",
    "町家を改装した珈琲ぶりこ",
    "https://osu.nagoya/photo/sp/3OoboP/202305172059056464c18930a92.webp",
  ],
  gate: [
    "1eec98445d4d",
    "東山動植物園・正門付近",
    "https://www.higashiyama.city.nagoya.jp/assets_c/2026/01/62c817c9110d983076e783f71068309cd8f86194-thumb-1024x681-20441.jpg",
  ],
  zphoto: [
    "123e96626ed8",
    "コモドオオトカゲ",
    "https://www.higashiyama.city.nagoya.jp/calendar/archives/2026/12/6ca65d44b987a1155af536c1243b504f227f2f46.jpg",
  ],
};
const orgel = "https://www.hamanako-orgel.jp/",
  rope = "https://www.kanzanji-ropeway.jp/news/calendar202612-202701/",
  access = orgel + "access/",
  zoo =
    "https://www.higashiyama.city.nagoya.jp/calendar/2026/12/post-2107.html";
const ticket = orgel + "price/";
const hama = [34.763387, 137.616828],
  higashi = [35.158862, 136.974303],
  brico = [35.158457, 136.903685];
export const outingPlaces = {
  pal: ["浜名湖パルパル バス停", hama],
  hill: [
    "浜名湖オルゴールミュージアム",
    [34.76995, 137.6204],
    "10:00",
    "16:30",
    {
      "12月の実演":
        "https://www.hamanako-orgel.jp/news/12月のミニコンサート演奏開始時間のご案内/",
      運行日: rope,
      往復セット券: ticket,
      展望台: "https://hamamatsu-daisuki.net/pickup/3106/",
    },
  ],
  wako: [
    "らーめんカフェ ワコー",
    [34.76685, 137.612],
    "11:00",
    "19:00",
    { 土日の営業時間: "https://kanzanji-monzen.com/shop_wako" },
  ],
  beach: [
    "弁天島海浜公園",
    [34.688461, 137.603753],
    null,
    null,
    {
      冬の見頃と位置: "https://www.kts-the-ocean.com/post-7975/",
      弁天夕照: "https://jp-hamamatsu.com/benten-sekisho/",
    },
  ],
  east: [
    "東山動植物園 正門",
    higashi,
    "09:00",
    "16:50",
    {
      "12月19日の催し": zoo,
      入園料: "https://www.higashiyama.city.nagoya.jp/01_annai/01_01kaien/",
      駅の出口: "https://www.higashiyama.city.nagoya.jp/01_annai/01_02koutsu/",
    },
  ],
  gate: [
    "ズーボゲート",
    [35.158242, 136.975056],
    "09:00",
    "16:45",
    {
      メニューと時間:
        "https://www.higashiyama.city.nagoya.jp/facilities/zoo/main-gate/000001.html",
    },
  ],
  temple: [
    "万松寺",
    [35.159145, 136.904892],
    null,
    null,
    { 信長の上演: "https://www.banshoji.or.jp/keidai_info/keidai/" },
  ],
  brico: [
    "珈琲ぶりこ",
    brico,
    "10:00",
    "20:00",
    { 商店街の店舗案内: "https://osu.nagoya/ja/shop.php?s=3OoboP" },
  ],
  kannon: [
    "大須観音",
    [35.1597515, 136.8993511],
    null,
    null,
    { 境内への道: "https://www.osu-kannon.jp/access/" },
  ],
};
const ride = (end, id, title, detail, cost, service) => [
  end,
  id,
  title,
  detail,
  cost,
  null,
  "move",
  service,
];
const busLinks = {
  バス乗り場: access,
  土曜の往路例:
    "https://transfer-cloud.navitime.biz/entetsu/trips?arrival-busstop=00460044&date=2026-10-24&departure-busstop=00460001",
  土曜の帰路例:
    "https://transfer-cloud.navitime.biz/entetsu/trips?arrival-busstop=00460001&date=2026-11-14&departure-busstop=00460044",
};
const trainLinks = {
  "浜松発・JR東海":
    "https://railway.jr-central.co.jp/time-schedule/srch/_pdf/data/202603/tokaido_Hamamatsu_B_wh_d.pdf",
  "弁天島発・JR東海":
    "https://railway.jr-central.co.jp/time-schedule/srch/_pdf/data/202603/tokaido_Bentenjima_B_wh_u.pdf",
  運賃: "https://www.jorudan.co.jp/norikae/route/%E6%B5%9C%E6%9D%BE_%E5%BC%81%E5%A4%A9%E5%B3%B6.html",
};
const subLinks = {
  "運賃・所要":
    "https://www.jorudan.co.jp/norikae/route/%E4%BC%8F%E8%A6%8B%EF%BC%88%E6%84%9B%E7%9F%A5%EF%BC%89_%E6%9D%B1%E5%B1%B1%E5%85%AC%E5%9C%92%EF%BC%88%E6%84%9B%E7%9F%A5%EF%BC%89.html",
  東山線の運行間隔:
    "https://www.kotsu.city.nagoya.jp/jp/sp/ABOUT/TRP0004649/2025%E5%B9%B41%E6%9C%8820%E6%97%A5-%E5%9C%B0%E4%B8%8B%E9%89%84%E6%9D%B1%E5%B1%B1%E7%B7%9A%E3%83%80%E3%82%A4%E3%83%A4%E6%94%B9%E6%AD%A3%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6.pdf#page=2",
  正門への道: "https://www.higashiyama.city.nagoya.jp/01_annai/01_02koutsu/",
};
const lakeLinks = { "12月の運行": rope, 乗車時間: access, セット券: ticket };
const teaAtStation = (end) => [
  end,
  "trico",
  "駅でワッフルと温かい一杯",
  "メイワン1階。二人で今日の写真を並べて、残す一枚を決めよう。ワッフルかプリンに飲み物をつけ、店頭価格を確かめて一人1,500円以内に。",
  1500,
  null,
  "cap",
];
export function lakeTrips({ move, first, gyo, lunch }) {
  return [
    {
      tag: "遠鉄バス＋空中散歩",
      short: "湖上と音楽",
      hero: "view9",
      title: "湖を渡って、\n時計の中に入る。",
      pitch:
        "湖上をゴンドラで渡り、毎正時の鐘、10分のオルガン、40分のオルゴールへ。最後は湖畔のテラスを目印に、貝の香る一杯を。",
      note: "遠鉄バスは別日の土曜ダイヤ例で計画。12月19日の臨時変更は当日確認。浜名湖パルパルの入園は不要。ロープウェイは当日の運行情報を確認してから乗車。山頂での工作・土産代は別。",
      backup:
        "朝の運休なら浜松駅で「鳥居と夕日」に切替。山頂で下り待ちが延びたら昼食を短縮し、15:15には浜名湖パルパルの浜松駅方面へ。15:34を逃したら15:49発の例で16:37着。駅の買い物を削れば夕食に間に合う。",
      steps: [
        ride(
          "10:20",
          "pal",
          "遠鉄バス30系統で浜名湖へ",
          "浜松駅北口1番のりばで行先を確認。9:33発の土曜例で10:16に浜名湖パルパル着。混雑時は9:57発、10:41着を目安にして鐘を省く。",
          700,
          { mode: "バス", depart: "09:33", ride: 43, links: busLinks },
        ),
        ride(
          "10:55",
          "hill",
          "湖の上を渡る4分間",
          "県道側からかんざんじ駅へ。大人1,700円の往復・入館セット券を購入。湖岸の遊園地が小さくなるところで、二人それぞれ好きな方向を一枚。",
          1700,
          { mode: "ロープウェイ", ride: 4, links: lakeLinks },
        ),
        [
          "11:30",
          "hill",
          "11時の鐘と11時10分のオルガン",
          "屋上でカリヨンの最初の音を聴いて、すぐ館内へ。11:10からフェアグラウンドオルガンを含む実演。移動が間に合わなければ屋上は後回し。",
          0,
          "view9",
        ],
        [
          "12:10",
          "hill",
          "11時40分、音楽を刻んだ円盤",
          "次はディスクオルゴールを含む約15分。鐘・オルガン・円盤のうち、さっき上から見た湖に一番似合う音を選んでみよう。",
          0,
          "view11",
        ],
        ride(
          "12:40",
          "pal",
          "かんざんじ駅へ下る",
          "往復券を使う。ゴンドラの待ち時間と乗降を見込んだ30分。",
          0,
          { mode: "ロープウェイ", ride: 4, links: lakeLinks },
        ),
        move(
          "13:05",
          "wako",
          "湖岸沿いを舘山寺町3305-7方面へ。入口と待ち時間を確認",
        ),
        [
          "14:00",
          "wako",
          "湖のすぐ横でボンゴレラーメン",
          "メニューと値段を確認し、名物の貝のラーメンを一人1,800円までで。風が強ければ店内席へ。13:20でも席がなければ帰りのバスを早め、駅で昼食を。",
          1800,
          "ramen",
          "cap",
        ],
        [
          "14:15",
          "wako",
          "食後に15分、座って休む",
          "着席からの時間を確保。混んでいれば食事中に休み、早めに店を出る。",
          0,
          null,
          "rest",
        ],
        [
          "14:45",
          "wako",
          "湖の高さから同じ景色を探す",
          "店を出て湖畔の公道からゴンドラを探す。午前の写真で小さく写った建物を手がかりに、逆向きの一枚を撮る。荒天なら早めにバス停へ。",
        ],
        move("15:15", "pal", "来た道でバス停へ。浜松駅行きの乗り場を確認"),
        ride(
          "16:45",
          "jr",
          "浜名湖パルパルから浜松駅へ",
          "浜松駅方面のバスで、土曜例は15:34発、16:22着。次の便と降車の余白を確保。",
          700,
          {
            mode: "バス",
            depart: "15:34",
            ride: 48,
            next: "15:49",
            nextRide: 48,
            links: busLinks,
          },
        ),
        move("16:55", "trico", "浜松駅メイワン1階へ"),
        teaAtStation("17:40"),
        move("17:55", "dumpling", "駅の西側へ。夕食前に行列を確認"),
        gyo("19:15"),
        move("19:25", "souvenir", "メイワンのエキマチへ"),
        [
          "19:45",
          "souvenir",
          "二人で選ぶ浜松みやげ",
          "まるたや洋菓子店で、旅を話したい相手にお菓子を一つ選ぶ。購入分は別枠。",
        ],
        move("20:00", "jr", "改札前で解散。帰りのきっぷと荷物を確認"),
      ],
    },
    {
      tag: "JR＋夕景撮影",
      short: "鳥居と夕日",
      hero: "sunset",
      title: "一枚の朱色を、\n冬の湖に探しに。",
      pitch:
        "午前は楽器の木肌、午後は湖の赤鳥居。日没前だけJRで西へ。冬至に近いこの時期、立つ場所で太陽と鳥居の重なりが変わる。",
      note: "公園は屋外観賞。防風の上着を一枚。日没と鳥居の重なりは撮影場所・雲次第。JRは2026年3月改正の土休日ダイヤ、到着は約12分で計算。駅と浜辺の徒歩、改札、待ち時間も移動枠に含めた。",
      backup:
        "14:35に空を確認。厚い雲や強風ならJR代を使わず、駅西の浜松ジオラマファクトリーへ。晴れなら16:45に浜辺を離れ、17:06を逃しても17:29発で17:41頃には浜松へ。",
      steps: [
        ...first,
        move("11:50", "tea", "楽器の木目と色を覚えてホテルへ"),
        lunch("12:45"),
        move("13:10", "souvenir", "駅まで戻り、メイワンのエキマチへ"),
        [
          "13:40",
          "souvenir",
          "夕焼け色の包みを探す",
          "まるたや洋菓子店で帰りに買いたい一品を選ぶ。持ち歩きが長いので購入は帰路に。",
        ],
        move("13:50", "trico", "駅ビル1階の喫茶店へ"),
        teaAtStation("14:35"),
        ride(
          "15:35",
          "beach",
          "浜松から弁天島へ、普通列車で3駅",
          "浜松15:04発の豊橋行き。乗り遅れたら15:25発。弁天島駅から国道を渡り、海浜公園の鳥居が見える遊歩道へ。",
          240,
          { mode: "JR", depart: "15:04", ride: 12, links: trainLinks },
        ),
        [
          "16:45",
          "beach",
          "鳥居を動かすのは、自分の足",
          "15時台に空と鳥居の位置を確認。16時台は遊歩道を少しずつ横移動し、太陽が鳥居の内側に来る構図を探す。引きの一枚と、水面に映る朱色の一枚を撮り比べる。",
          0,
          "sunset",
        ],
        ride(
          "17:55",
          "jr",
          "弁天島から浜松へ",
          "16:45に撮影を終え、改札へ。17:06発、17:18頃に浜松着。次便でも夕食まで余裕あり。",
          240,
          {
            mode: "JR",
            depart: "17:06",
            ride: 12,
            next: "17:29",
            nextRide: 12,
            links: trainLinks,
          },
        ),
        move("18:05", "dumpling", "メイワンのエキマチウエストへ"),
        gyo("19:25"),
        move(
          "20:00",
          "jr",
          "取り置きは前提にせず、気になったお菓子を見に戻って改札へ",
        ),
      ],
    },
  ];
}
export function nagoyaTrips(move) {
  return [
    {
      tag: "地下鉄一本",
      short: "東山の冬",
      title: "小さなパンと、\n大きなトカゲ。",
      hero: "gate",
      pitch:
        "地下鉄で街の東へ。北園でコモドオオトカゲの身のこなしを観察して、正門では名古屋の牛乳を使うソフトと動物パンを探す。",
      note: "普通観覧券のみ。12月19日13:30のアニマルトークには無理に合わせない。14:30のグリーティングは雨天中止。地下鉄は個別便を指定せず、片道15分と約5分刻みの待ち時間を想定。往復とも改札と徒歩の余白を含む。",
      backup:
        "14:10に北園を出られなければグリーティングを省略。雨なら自然動物館を優先。16:05には退園して東山公園駅へ。16:25頃までの乗車を目標に、一本遅い16:30頃でも16:45頃に伏見へ着く想定。",
      steps: [
        ride(
          "13:40",
          "east",
          "東山線・藤が丘方面で東山公園駅へ",
          "伏見から乗換なし。東山公園駅3番出口から正門へ徒歩約3分。発券の列を見て帰りの出口を確認。",
          270,
          { mode: "地下鉄", ride: 15, links: subLinks },
        ),
        [
          "14:10",
          "east",
          "北園へ、足跡の主を探しに",
          "入園後は案内図でコモドオオトカゲ舎を確認。足の向き、舌、しっぽを一つずつ観察。見えない時は展示解説で体の長さを確かめ、二人の身長と比べてみよう。",
          800,
          "zphoto",
        ],
        [
          "14:55",
          "east",
          "冬衣装のズーボに会えるかな",
          "正門の噴水前へ戻り、14:30のクリスマスグリーティングを目指す。行列が長ければ写真は見送り、園内マップで次に会いたい動物を一頭決める。",
        ],
        move("15:00", "gate", "正門すぐそばの緑の壁面が目印"),
        [
          "15:45",
          "gate",
          "名古屋のミルクと、食べる動物図鑑",
          "一人1,200円まで。動物パンかソフトクリームに飲み物を添える。動物パンの顔を見比べ、今日見た姿に似た一個を。品揃えは季節による。",
          1200,
          null,
          "cap",
        ],
        [
          "16:00",
          "gate",
          "席でひと休み",
          "座れた時点から15分。満席なら園内の空いたベンチで先に休み、冷える日は早めに駅へ。",
          0,
          null,
          "rest",
        ],
        ride(
          "17:00",
          "station",
          "正門から東山公園駅、東山線・高畑方面へ",
          "16:05に退園。3番出口側から駅へ戻り、伏見で下車。運転間隔に余裕を取り、改札に戻るまでが旅程。",
          270,
          {
            mode: "地下鉄",
            ride: 15,
            depart: "16:25",
            next: "16:30",
            nextRide: 15,
            estimate: true,
            links: subLinks,
          },
        ),
      ],
    },
    {
      tag: "街を横断・徒歩",
      short: "大須のからくり",
      title: "信長が踊る街で、\n昭和の喫茶へ。",
      hero: "brico",
      pitch:
        "伏見から大須へ歩く。万松寺のからくり人形を観て、町家で抹茶ぱふぇ。帰りは看板の文字を道しるべに、別の通りを歩こう。",
      note: "往復で約4kmを見込む街歩き。信号や混雑で前後する。万松寺は上演だけ、大須観音は屋外からの観賞。拝観や買い物は別枠。疲れたら大須観音駅から鶴舞線で伏見へ一駅（別料金）。",
      backup:
        "13:50に万松寺へ届かなければ上演には走らず、白龍を見て喫茶へ。16時の回まで待つと徒歩で戻る余裕が減る。喫茶の待ちは15分までにして、15:25には店を出る。",
      steps: [
        move(
          "13:45",
          "temple",
          "白川公園の東側を南へ。大須の商店街を抜け万松寺へ",
        ),
        [
          "14:20",
          "temple",
          "14時、信長のからくりが動き出す",
          "上演前に白龍を見てから、からくり人形「信長」の前へ。人形の手と顔のどちらが先に動くか、一人ずつ担当を決めて観察。寺の行事で休演の場合あり。",
          0,
          "karakuri",
        ],
        move("14:30", "brico", "東仁王門通の町家を探す"),
        [
          "15:10",
          "brico",
          "喫茶で見つける、もう一つの時代",
          "珈琲ぶりこで抹茶ぱふぇかクリームチーズケーキにコーヒーを。一人1,800円まで。町家の古い部分と新しく足された部分を一つずつ探す。",
          1800,
          "brico",
          "cap",
        ],
        [
          "15:25",
          "brico",
          "歩き直す前に座って休む",
          "入店が遅れたら注文を簡単に。着席して15分を確保してから商店街へ戻る。",
          0,
          null,
          "rest",
        ],
        move(
          "15:50",
          "kannon",
          "仁王門通方面を西へ。古い書体の看板を探しながら大須観音へ",
        ),
        [
          "16:15",
          "kannon",
          "商店街とお寺の境目で立ち止まる",
          "門の赤と店の看板を同じ画面に入れられる場所を、参拝の邪魔にならない所から探そう。人の顔が入らないよう、少し上を向くのがコツ。",
        ],
        move(
          "17:00",
          "station",
          "伏見通を北へ。信号待ちを見込み、伏見駅の改札へ戻る",
        ),
      ],
    },
  ];
}
