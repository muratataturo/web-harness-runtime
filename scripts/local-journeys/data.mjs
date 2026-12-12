import {
  outingPhotos,
  outingPlaces,
  lakeTrips,
  nagoyaTrips,
} from "./outings.mjs";
// Dated editorial candidates. Selections are suggestions, hours/prices come from the linked pages.
const hotel = "https://www.act-okura.co.jp/",
  science = "https://www.ncsm.city.nagoya.jp/",
  floor = science + "visit/exhibition_guide/floormap/",
  museum = "https://www.gakkihaku.jp/",
  art = "https://art-museum.city.nagoya.jp/";
export const photos = {
  ...outingPhotos,
  instruments: [
    "85ddd53",
    "浜松市楽器博物館",
    museum + "images/about/ph01.jpg",
  ],
  skyline: [
    "3217c3e9",
    "展望回廊から見た浜松の街",
    hotel + "media/southcorridor_202301.JPG",
  ],
  cake: [
    "454fc15",
    "苺ショートケーキ",
    hotel + "media/seafoncafe_shortcake.jpg",
  ],
  village: [
    "3d65bd77",
    "浜松ジオラマファクトリーの作品",
    "https://hamamatsu-diorama.com/img_new/top-main.jpg",
  ],
  gyoza: [
    "c971ee70",
    "石松餃子の盛り付け例",
    "https://www.1402.jp/img/menu/ishimatsu.jpg",
  ],
  cafe: [
    "9460ec32",
    "科学館のカフェ",
    "https://www.nomura-medias.co.jp/wordpress/wp-content/uploads/2026/09/fuji_cafe1.jpg",
  ],
  wave: [
    "f99340545",
    "S402 縦波と横波",
    science + "exhibit_files/output/S402-photo.jpg",
  ],
  facade: [
    "ec145564",
    "名古屋市美術館",
    art + "data/57eeced64f7cc2f8561997d9d3605dc2-e1678187494544.jpg",
  ],
  light: [
    "f8ea3338",
    "S409 屈折",
    science + "exhibit_files/output/S409-photo.jpg",
  ],
  tram: [
    "83e1fc7d",
    "名古屋市電1401号",
    science + "exhibit_files/output/X102-photo.jpg",
  ],
  rocket: [
    "912e406a",
    "H-IIBロケット",
    science + "exhibit_files/output/X103-photo.jpg",
  ],
};
const h = [34.704006, 137.734814],
  a = [34.706615, 137.738224],
  b = [34.705611, 137.737242],
  n = [35.164893, 136.899701];
export const places = {
  ...outingPlaces,
  trico: [
    "喫茶と洋食トリコ",
    h,
    "09:00",
    "21:00",
    { 駅ビルの店舗案内: "https://www.may-one.co.jp/shop/5611/" },
  ],
  souvenir: [
    "まるたや メイワンエキマチ店",
    h,
    "08:00",
    "21:00",
    { 店舗案内: "https://www.marutaya.net/about/shop_mayone.html" },
  ],
  jr: ["浜松駅", h],
  music: [
    "浜松市楽器博物館",
    a,
    "09:30",
    "17:00",
    {
      利用案内: museum + "guide/",
      当日の楽器: museum + "calendar/",
      携帯いす: museum + "about/equipment/",
    },
  ],
  show: [
    "音楽工房ホール",
    a,
    "14:00",
    "16:00",
    { "公演・問い合わせ": "https://www.actcity.jp/event/detail/?id=31508" },
  ],
  miniature: [
    "浜松ジオラマファクトリー",
    [34.704633, 137.729399],
    "10:00",
    "20:00",
    {
      作品: "https://hamamatsu-diorama.com/",
      入館方法: "https://zazacity.jp/shop/dioramafactory/",
    },
  ],
  tea: [
    "ザ・シーズンカフェ",
    b,
    "11:00",
    "17:00",
    {
      営業時間: hotel + "restaurant/cafe/",
      メニュー: hotel + "restaurant-plan/cafemenu202303/",
      当日の受取会場: hotel + "restaurant-plan/christmascake2026/",
    },
  ],
  tower: [
    "オークラアクトシティホテル浜松 展望回廊",
    b,
    "11:00",
    "20:00",
    {
      展望回廊: hotel + "facilities/gallery/",
      "12月の営業カレンダー":
        "https://calendar.google.com/calendar/embed?src=actokura%40gmail.com&ctz=Asia%2FTokyo&dates=20261201%2F20270101&mode=MONTH",
    },
  ],
  dinner: [
    "ザ・シーズンカフェ＆ラウンジ",
    b,
    "17:00",
    "22:30",
    {
      営業時間: hotel + "restaurant/lounge/",
      夜のメニュー: hotel + "restaurant-plan/cafe_cocktailtime/",
    },
  ],
  dumpling: [
    "石松餃子 JR浜松駅店",
    h,
    "11:00",
    "22:00",
    {
      店舗: "https://www.1402.jp/shop/hamamatsu.html",
      餃子の違い: "https://www.1402.jp/menu.html",
    },
  ],
  gordo: [
    "GORDO CAFE 伏見地下街",
    [35.169232, 136.89735],
    "07:30",
    "18:00",
    {
      "営業・デザート":
        "https://fushimi-underground-mall.nagoya/floor/gordo-cafe/",
      伏見珈琲館:
        "https://fushimi-underground-mall.nagoya/floor/fushimi-coffee/",
    },
  ],
  station: ["伏見駅 名古屋市", [35.169232, 136.89735]],
  art: [
    "名古屋市美術館",
    [35.163882, 136.90099],
    "09:30",
    "17:00",
    {
      名品コレクション展Ⅲ: art + "exhibitions/post/permanent-3-2026/",
      共通観覧券: art + "guide/fee/",
    },
  ],
  park: [
    "名古屋市科学館 屋外展示場",
    n,
    "09:30",
    "17:00",
    { 屋外の展示: floor + "open_air.html" },
  ],
  science: [
    "FUJIなごや科学館",
    n,
    "09:30",
    "17:00",
    {
      料金: science + "visit/visitors_guide/admission.html",
      展示番号: floor + "science_4f.html",
      休憩室: science + "visit/visitors_guide/facilities.html",
    },
  ],
  cafe: [
    "FUJIなごや科学館 カフェ",
    n,
    "09:30",
    "17:00",
    {
      営業時間: "https://www.nomura-medias.co.jp/shop_list/1083/",
      品書き:
        "https://www.nomura-medias.co.jp/wordpress/wp-content/uploads/2026/09/774.pdf",
      出口: science + "visit/visitors_guide/facilities.html",
    },
  ],
};
// End time, destination, title, detail, per-adult cost, image, role.
const move = (end, to, label) => [end, to, label, "", 0, null, "move"];
const seat = [
  "10:45",
  "music",
  "携帯いすで15分ひと休み",
  "受付で貸出を確認。座ってから15分を確保し、空きがなければ次の展示を短縮する。",
  0,
  null,
  "rest",
];
const first = [
  move(
    "09:30",
    "music",
    "浜松駅北口からアクトシティ方面へ。開館まで入口を確認",
  ),
  [
    "10:30",
    "music",
    "先に、音を想像する",
    "弦のある楽器を一人ひとつ選ぶ。長さや胴の形だけで「雨だれ」「波」など鳴りそうな音を一言ずつ予想。11時の案内場所も受付で聞こう。",
    800,
    "instruments",
  ],
  seat,
  [
    "11:30",
    "music",
    "11時のアルパで答え合わせ",
    "南米のハープがこの時間の主役。耳に残った一音を言葉にして交換する。案内変更なら展示の試聴で。前後の移動・集合を含む枠。",
  ],
];
const tea = (end) => [
  end,
  "tea",
  "苺の赤を目印に休憩",
  "ホテル2階。苺ショート750円とセットのコーヒー750円を一人ずつ。受取客で混んでいたら待ちは10分まで。売切時は同額以内のケーキを相談。",
  1500,
  "cake",
  "food",
];
const lunch = (end) => [
  end,
  "tea",
  "熱々のドリアで昼ごはん",
  "ホテル2階で茄子とチキンのミートソースドリア。食事の注文は14時まで。昼の席はいったん返して次の場所へ。",
  1800,
  null,
  "food",
];
const gyo = (end) => [
  end,
  "dumpling",
  "キャベツ派か、肉派か",
  "メイワン エキマチウエスト1階。石松餃子と肉餃子が両方あれば二人で分け、最初のひとつはタレなしで。行列は15分まで。店頭で値段を見て一人2,000円以内で注文。",
  2000,
  "gyoza",
  "cap",
];
const dio = (end) => [
  end,
  "miniature",
  "指先ほどの街で、主人公を探す",
  "ザザシティ浜松西館1階。隣の時計工房ノマキで入館券を購入。山田卓司の作品から誰かがさっきまでいたような痕跡を一つ選び、相手に当ててもらう。",
  300,
  "village",
];
const tower = (tip) => [
  "17:25",
  "tower",
  "45階で、街の灯りを待つ",
  tip +
    " 12月19日は延長営業で最終入場19:30。視界が悪ければ入場前に見送り、下で二人のメモを一枚にまとめる。",
  1200,
  "skyline",
];
const supper = [
  move("17:55", "dinner", "エレベーターで2階へ。混雑と手洗いの余白込み"),
  [
    "19:30",
    "dinner",
    "五目あんかけ焼きそばで温まる",
    "昼と同じホテルの夜メニュー。席を待つのは18:20まで。食後に今日の景色に一曲だけ選ぶなら何か、二人の答えを交換。",
    2000,
    null,
    "food",
  ],
  move("20:00", "jr", "ホテルから浜松駅へ。改札前でお土産を見る余白込み"),
];
const nStart = (to) =>
  move("13:25", to, "伏見駅4・5番出口方面から白川公園へ。信号と入館待ちを含む");
const sSeat = [
  "14:35",
  "science",
  "座って15分。ここで折り返し",
  "理工館3階休憩室は84席。満席なら生命館1階の170席へ。移動分は次の展示から引いて、座った時間を守る。",
  0,
  null,
  "rest",
];
const nEnd = (tip) => [
  move("15:45", "cafe", "理工館1階から一度退館。館外のカフェ入口へ"),
  [
    "16:35",
    "cafe",
    "最後の一口まで、二人の実験室",
    tip +
      " ソフトクリーム620円とコーヒー420円を各一つ。60席。食事の注文は16:30、飲み物は16:45まで。",
    1040,
    "cafe",
    "food",
  ],
  move("17:00", "station", "白川公園から伏見駅へ。16:35には席を立つ"),
];
export const cities = {
  hamamatsu: {
    name: "浜松",
    station: "jr",
    start: "09:00",
    end: "20:00",
    budget: 20000,
    note: "徒歩中心。駅・楽器博物館・アクトタワーの間は片道約0.3〜0.7km、ザザ西館とタワーの間は約0.8〜1kmが目安。館内歩行は別。ホテル2階は昼28席、夜48席。12月19日はクリスマスケーキの受取日。満席時は飲食の代替分を下の予算の残りから確保。",
    routes: [
      {
        tag: "この日だけ",
        short: "アルパと箏",
        title: "弦の余韻を、\n夜景まで連れて。",
        hero: "instruments",
        pitch:
          "南米のハープ、箏、フルート。音の消え際に耳を澄ませて、日暮れの浜松に似合う音を二人で選ぶ。",
        backup:
          "事前に公演の残席を主催者に確認。券が取れなければ「模型と夜景」へ。昼の行列が長ければ駅で軽食を一人2,000円以内で調達し、13:35の移動を優先。",
        steps: [
          ...first,
          move("11:50", "dumpling", "駅の西側へ戻る"),
          gyo("12:45"),
          move("13:05", "tea", "駅からアクトタワー2階へ"),
          tea("13:35"),
          move("14:00", "show", "研修交流センターへ。開場前にチケットを準備"),
          [
            "16:00",
            "show",
            "クリスマスとっておき演奏会 vol.3",
            "14時開場、14時半開演。全席自由。pomecoloの箏とフルートを、ソロと合奏で聴き比べる。朝のアルパに一番近く感じたのはどの音？",
            1000,
          ],
          move(
            "16:30",
            "tower",
            "終演後、ホテルへ。45階への移動と入場待ち込み",
          ),
          tower(
            "線路を目で追い、車両の動きを箏の一音かフルートの息に見立ててみよう。",
          ),
          ...supper,
        ],
      },
      {
        tag: "街歩き",
        short: "模型と夜景",
        title: "手のひらの街を、\n45階からもう一度。",
        hero: "village",
        pitch:
          "模型の小さな生活の跡を覚えておいて、実際の街に探す。駅の西と東を歩く、演奏会の券がいらない一日。",
        backup:
          "西館が休みなら昼食後に「楽器に浸る」の午後へ。駅前の夕食が15分以上待ちなら18:20にホテルへ引き返し、夜の焼きそばを19:30までに。",
        steps: [
          ...first,
          move("11:50", "tea", "アクトタワー2階へ"),
          lunch("12:45"),
          move("13:15", "miniature", "駅北側から鍛冶町へ。西館を目指す"),
          dio("14:10"),
          move("14:40", "tea", "往路と違う看板を一つ探しながらホテルへ"),
          tea("15:35"),
          move("16:05", "tower", "館内の案内に沿って展望回廊へ"),
          tower(
            "模型の中で見た路地や窓に似た形を探してみて。小さく見える電車にも人が乗っている。",
          ),
          move("18:00", "dumpling", "降りて駅へ。エレベーター待ちを含む"),
          gyo("19:25"),
          move(
            "20:00",
            "jr",
            "駅で土産選び。模型の街に置きたいものを選んで改札へ",
          ),
        ],
      },
      {
        tag: "駅と屋内中心",
        short: "楽器に浸る",
        title: "音の形を、\n二人で描く。",
        hero: "skyline",
        pitch:
          "昼まで二種類の弦をじっくり。午後は駅の喫茶店で音の絵葉書を描く。夕食の後は、土曜の延長営業を生かして夜景を見に行こう。",
        backup:
          "紙と鉛筆を一人ひとつ。トリコが満席なら駅の買い物を先にして15時に再訪。タワーが通常営業に戻ったときは16時に駅を出て展望を先に、夕食を18時に変更。",
        steps: [
          ...first,
          [
            "12:55",
            "music",
            "12時半のスクエアピアノまで",
            "弦をはじく音、鍵盤から生まれる音。アルパの音を線で描いてからスクエアピアノも別の線で。予定変更時は展示の形を二種類写し取ろう。",
          ],
          move("13:15", "tea", "ホテルへ。14時の料理注文締切に注意"),
          lunch("14:10"),
          move(
            "14:35",
            "trico",
            "浜松駅メイワン1階へ。移動中は駅の音に耳を澄ます",
          ),
          [
            "15:35",
            "trico",
            "駅の喫茶店で音の絵葉書を仕上げる",
            "店内で粉から作るワッフルか濃厚プリンに飲み物を添える。二枚の絵に浜松駅で聞いた音を描き足して交換。店頭の価格を確認し、一人1,800円を上限に。",
            1800,
            null,
            "cap",
          ],
          move("15:45", "souvenir", "メイワンのエキマチへ"),
          [
            "16:20",
            "souvenir",
            "まるたやで贈り物を選び合う",
            "相手が今日描いた線に似たお菓子を選ぶ。持ち歩き時間と要冷蔵かを確認し、買うなら別枠の予算の残りから。",
          ],
          move(
            "17:00",
            "dinner",
            "アクトタワーへ戻り、手洗いを済ませて17時の夜営業を待つ",
          ),
          [
            "18:05",
            "dinner",
            "夜景の前に早めの夕食",
            "2階のラウンジで五目あんかけ焼きそば。18:05までに会計して、45階へ向かう。",
            2000,
            null,
            "food",
          ],
          move(
            "18:25",
            "tower",
            "案内に沿って展望回廊へ。エレベーター待ち込み",
          ),
          [
            "19:20",
            "tower",
            "夜の線路に、最後の一筆を",
            "12月19日は20時まで。朝に描いた音の線に、駅や線路の灯りを重ねて一枚の絵に。窓の外が見えなければ北側の楽器製造史へ。希望者は現金600円で記念メダルも。",
            1200,
            "skyline",
          ],
          move(
            "20:00",
            "jr",
            "混雑を見越して40分前に降りる。浜松駅改札前で解散",
          ),
        ],
      },
      ...lakeTrips({ move, first, gyo, lunch }),
    ],
  },
  nagoya: {
    name: "名古屋",
    station: "station",
    start: "13:00",
    end: "17:00",
    budget: 10000,
    note: "駅から白川公園へ片道約0.6〜0.9km。公園内の2館は徒歩移動。美術館・科学館とも最終入場16:30。特別展・プラネタリウムを除く。科学館カフェが15:55までに空かなければ伏見地下街のGORDO CAFEへ。16:20着、16:50退店。価格未確認のため一人1,500円以内に変更し、2人で最大920円を追加。",
    routes: [
      {
        tag: "冬の常設展",
        short: "写真と光",
        title: "一枚の写真から、\n光の実験へ。",
        hero: "facade",
        pitch:
          "白川公園で美術と科学をはしご。坂田稔の写真から光の向きを想像したら、隣の科学館で見え方を変えてみる。",
        backup:
          "共通観覧券は一人750円。別々に買うと450円＋500円で、二人なら400円増。13:35でも入場できなければ美術館を見送り、科学館の「声と波」へ。",
        steps: [
          nStart("art"),
          [
            "14:05",
            "art",
            "坂田稔の写真を一枚だけ選ぶ",
            "名品コレクション展Ⅲの「郷土の美術」へ。芸術と科学の杜 共通観覧券を窓口で。13:30のギャラリートークは集合場所と所要を聞き、時間が合えば参加。写真の明るい端を指で空中になぞる。",
            750,
            "facade",
          ],
          move(
            "14:20",
            "science",
            "白川公園を横切り科学館へ。共通券を提示して理工館3階へ",
          ),
          sSeat,
          [
            "15:30",
            "science",
            "光を曲げると、輪郭はどうなる？",
            "4階のS409「屈折」で、背景の線がどこでずれて見えるかを探す。次にS408「偏光」。写真の光を再現するなら、どちらを使いたい？ 混雑時はS407「ボールの色選び」へ。",
            0,
            "light",
          ],
          ...nEnd(
            "窓からの光を横と正面から見て、ソフトクリームの白に影が出る角度を探そう。",
          ),
        ],
      },
      {
        tag: "晴れ・地下喫茶",
        short: "市電と宇宙",
        title: "市電を降りたら、\n次は宇宙。",
        hero: "rocket",
        pitch:
          "白川公園に並ぶ、街を走った電車と宇宙を目指したロケット。今日の二人は、この間に架空の停留所を一つだけ作る。",
        backup:
          "風が強ければ屋外を省き「声と波」に切替。屋外展示が一部見られなければX105「太陽系40mプラン」の距離を歩幅で数える。",
        steps: [
          nStart("park"),
          [
            "14:00",
            "park",
            "市電とロケットの間を歩く",
            "屋外のX102名古屋市電1401号とX103 H-IIBロケットを外から見比べ、動き出す向きを体でまねる。乗車・搭乗は予定に含めない。",
            0,
            "tram",
          ],
          move("14:20", "science", "科学館の展示室券を買い、理工館3階へ"),
          sSeat,
          [
            "15:30",
            "science",
            "目的地までどう加速する？",
            "展示室のみの料金。4階S415「モーター」からS418「加速度と距離」へ。市電の乗客が立っていられる出発のしかたを二人で考える。",
            500,
            "rocket",
          ],
          move(
            "16:00",
            "gordo",
            "地上の市電から今度は地下へ。伏見駅に戻って地下街を歩く",
          ),
          [
            "16:50",
            "gordo",
            "伏見地下街で、空想の停留所を命名",
            "デザートサービスは14:00〜17:30。店頭で甘味と飲み物を一人1,500円以内で選ぶ。一人が駅名を決め、もう一人が「次は…」の車内放送を一文で書く。満席なら同じ地下街の伏見珈琲館へ（17:30まで）。",
            1500,
            null,
            "cap",
          ],
          move("17:00", "station", "地下街から伏見駅の改札へ"),
        ],
      },
      {
        tag: "雨・屋内中心",
        short: "声と波",
        title: "二人の声を、\n目で聴く午後。",
        hero: "wave",
        pitch:
          "一つの館でゆっくり過ごしたい日。水面の波から声の振動まで、手描きの波形をお土産にする。",
        backup:
          "声を使う展示が休止ならS405とS402だけで線を描く。退館後にカフェへ移る区間と駅の往復は傘を用意。",
        steps: [
          nStart("science"),
          [
            "14:10",
            "science",
            "まず水の動きを覚える",
            "展示室券で理工館4階へ。S401「水の波を見る」、S402「縦波と横波」で、波が進む向きと揺れる向きを別々の矢印で描く。",
            500,
            "wave",
          ],
          move("14:20", "science", "階を一つ下りて、休憩室へ"),
          sSeat,
          [
            "15:30",
            "science",
            "同じ「あ」でも、形は違う？",
            "4階へ戻りS404「声の振動を見る」とS405「音の波を見る」を巡る。展示の案内に従って、気づいた波の形を紙に残す。",
          ],
          ...nEnd(
            "朝のあいさつを思い浮かべて波形に描き、絵だけで相手に当ててもらおう。",
          ),
        ],
      },
      ...nagoyaTrips(move),
    ],
  },
};
