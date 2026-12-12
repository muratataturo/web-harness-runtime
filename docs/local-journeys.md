# 冬の浜松と名古屋で、前の体験を次の場所につなげる

[ふたりの寄り道帖](local-journeys.html) は2026年12月19日、大人2人向けの編集版。追加調査した候補を使い、浜松は一日、名古屋は午後の各5案を組んだ。下表の無人生成記録とは別に作成している。※の費用は価格を確認できない飲食に注文の上限を置いた試算。予約や購入は行っていない。

## 日程を変えたときの比較

[浜松から名古屋へ、旅の日程を比べる](stay-planner.html) で、出発日を1日ずつ動かすか「この案を比較元に」で基準を決める。比較元と変更案はURLの末尾に保存される。カードから各日の地図・移動・食事を確認できる。印刷すると比較と全日程がまとまる。

|出発と泊数|名古屋の午後をどう使うか|大人2人の概算|
|---|---|---:|
|12月18日発・2泊|19日 美術館と科学館 → 20日 東山|76,680円|
|12月19日発・2泊、東山優先|20日 東山 → 21日 大須|76,700円|
|12月19日発・2泊、白川公園優先|20日 美術館と科学館 → 21日 大須|75,200円|
|12月19日発・3泊|20日 東山 → 21日 大須 → 22日 美術館と科学館|104,480円|

[東山動植物園](https://www.higashiyama.city.nagoya.jp/01_annai/01_01kaien/)、[美術館](https://art-museum.city.nagoya.jp/guide/calendar/)、[科学館](https://www.ncsm.city.nagoya.jp/visit/visitors_guide/admission.html) の休館条件と[東山の催事日](https://www.higashiyama.city.nagoya.jp/calendar/2026/12/post-2107.html)を使用。期間は2026年12月14〜24日出発、1〜3泊。編集済みの候補から、希望の体験を入れられる日を先に探し、同じ場所の重複を避けて各日の午後を割り当てる。別の出発日は優先体験、元案と共通する訪問先の数、催事、楽器博物館、日程の近さの順で提案する。

宿は1室1泊14,000円と仮定し、飲食の注文目安・交通・ロッカーの予備費も集計。実際の空室、席、運行変更、臨時休業と宿泊単価は未確定。予約操作は行わない。掲載例は調査した候補と共通の割当処理で再生成する。実行時のウェブ検索やモデルの出力は使用しない。

### 自律生成時の再検査

- `compare_trip_dates` に変更前後の出発日と日ごとの候補、定休曜日・休業日・開催日・確認期間を渡す。泊数や優先順位が変われば `afterDays` に変更後の全日分を指定。候補がない日は未割当として返す。
- `stage_plan` で `startDate`、各手順の `day`、各泊の `overnights`、費用と翌朝の接続を検査する。営業時間の照合は各手順の実施日を使い、古い `stepChecks.visitDate` は再調査の対象になる。日をまたぐ移動は日付境界で手順を分ける。
- `node scripts/stay-planner/generate.mjs --portable` で写真内蔵HTMLも生成できる。再現性は `node scripts/stay-planner/generate.mjs --check`、操作確認は `node scripts/stay-planner/check-ui.mjs`。テストは全99条件で日程・費用・宿の連続性を検査する。

## 行動範囲を変える4案

以前の6案を残し、2026年12月19日（土）に同じ発着駅と時間枠で行動範囲を広げる場合を追加した。以下は追加調査した編集データを比較・検査して生成したもので、下表の無人生成とは別の試行。最遠距離は出発駅と観光エリア代表点間の直線概算。経路の長さや正確な入口を示さない。

|案|最遠距離|大人2人の総額|移動の条件|
|---|---:|---:|---|
|[湖上と音楽](local-journeys.html#hamamatsu-3)|約13.2km|16,800円※|[土曜例のバス](https://transfer-cloud.navitime.biz/entetsu/trips?arrival-busstop=00460001&date=2026-11-14&departure-busstop=00460044)は帰り15:34、次便15:49。12月19日固有の変更は未確認。ロープウェイは[月別運行日](https://www.kanzanji-ropeway.jp/news/calendar202612-202701/)を確認。|
|[鳥居と夕日](local-journeys.html#hamamatsu-4)|約12.1km|13,160円※|[JR東海・弁天島駅](https://railway.jr-central.co.jp/time-schedule/srch/_pdf/data/202603/tokaido_Bentenjima_B_wh_u.pdf)の土休日ダイヤで17:06、次便17:29を使用。日没の見え方は天候による。|
|[東山の冬](local-journeys.html#nagoya-3)|約7.2km|5,080円※|[東山のイベント](https://www.higashiyama.city.nagoya.jp/calendar/2026/12/post-2107.html)に合わせる。地下鉄は約15分、次便待ちを約5分と置く試算。16:25と16:30は目安で個別の発車時刻ではない。|
|[大須のからくり](local-journeys.html#nagoya-4)|約1.3km|3,600円※|[万松寺の14時上演](https://www.banshoji.or.jp/keidai_info/keidai/)を目指して徒歩。信号と混雑を含む移動枠。|

交通を含む行程内の総額。追加購入、運休や荒天での代替交通は別。乗車時間の合計と、出入口・移動・待ち時間を含む全体の移動枠を分けた。

### 再生成時の判断

- runtime は候補を固める前に `compare_trip_ranges` で駅周辺と遠方の概算を比較できる。制限時間、予算、徒歩限定、次便の遅れを考慮する。入力は候補の見積であり、出典を作らない。最終化前の `stage_plan` で引用と時間を再検査する。
- 実際の観光先への到達距離には、出典の座標を確認できた地点を使う。途中の乗換や累積歩行距離で水増ししない。遠出希望でも1km未満のときは再比較を促す。1kmは振り返りの目安で、利用者の移動義務ではない。
- `node --import tsx --test test/trip-range.test.ts` で前回の記録を再検査し、全10案の入力を比較。浜松の予算を14,000円に下げると弁天島、名古屋で徒歩に限ると大須に切り替わる。次便で時刻枠を超える場合の失敗も確認する。

## 無人生成で確認できた変化

| 生成結果 | 観光施設数 | 最も長い施設の滞在割合 | 異なる施設への引用を伴う発見 | 記録 |
|---|---:|---:|---:|---|
| [浜松の前回](winter-itineraries.html) | 2 | 46.7% | 0 | 既存の冬の再生成 |
| [浜松の今回](hamamatsu-local.html) | 3 | 38.9% | 2 | [14手順・暫定](evidence/hamamatsu-local-e2e.json) |
| [名古屋の前回](winter-itineraries.html) | 1 | 55.6% | 0 | 既存の冬の再生成 |
| [名古屋の今回](nagoya-local.html) | 2 | 41.5% | 2 | [9手順・暫定](evidence/nagoya-local-e2e.json) |

観光施設数は15分以上の activity / evening の訪問先を名寄せした数。滞在割合は食事を含み、移動・待ち・休憩は除く。発見の件数は discoveries と施設の出典を照合した結果で、文章全体の楽しさは測れない。前回と今回は許可した調査先と依頼文も異なる。今回は候補の固有名を明示しており、都市名のみからの探索や主観的な満足度は未検証。

浜松では模型から暮らしの音を想像し、楽器産業の歴史につなげた。名古屋では偏光と屈折を見た後、坂田稔の写真の切り取りを観察する。浜松は日別営業の例外、名古屋は共通券の施設への対応付けとカフェ座席の検証が残った。未編集の回答と生成時点の判定を保存した。生成後、評価用の文言と未知サイトの重複判定を調整し、保存回答を再検査した。

## 追加調査と使い方

- 浜松では[楽器博物館の当日案内](https://www.gakkihaku.jp/calendar/)と[箏とフルートの公演](https://www.actcity.jp/event/detail/?id=31508)を確認。公演の残席は未確認。[展望回廊](https://www.act-okura.co.jp/facilities/gallery/)の埋め込み[日別カレンダー](https://calendar.google.com/calendar/embed?src=actokura%40gmail.com&ctz=Asia%2FTokyo&dates=20261201%2F20270101&mode=MONTH)で12月19日は11〜20時の個別指定を確認した。最終入場は終了30分前。延長時間を使うのは3案目。
- 名古屋では[市美術館の料金表](https://art-museum.city.nagoya.jp/guide/fee/)から共通券を二重計上せず、[科学館の設備案内](https://www.ncsm.city.nagoya.jp/visit/visitors_guide/facilities.html)から休憩室とカフェ席数を確認した。空席は保証できない。展示休止や満席に備えて切替時刻と代案を各案に記載した。
- 経路線は施設の代表点を結んだ略図。移動時間には館内移動や行列の余裕を含めた。Google マップでは端末によって経由点が省略されるため、各施設の地図も開ける。

## 再検査

- `node scripts/local-journeys/generate.mjs` で日付固定の編集データから再生成。`--check` で移動の欠落・時刻・営業時間・予算・休憩・写真ハッシュ・生成物の差分を確認する。
- `node scripts/local-journeys/check-ui.mjs` で地図の通信を遮断し、390px と1280pxで全コースの画像・ピン・行程リンクを確認する。
- `node --import tsx --test test/trip-variety.test.ts` は保存回答で引用の入替・同じ提案の再掲・同じ場所を手順で分割する失敗を検査する。独創性や地域性の要求を伴う旅程には不足を視覚成果物の検査から返す。通常の旅行でも local-variety の振り返りを残し、次の調査に引き継ぐ。
- 新規の無人生成はビルド後に `node scripts/itinerary-live-e2e.mjs --live --case hamamatsu-local` または `nagoya-local`。モデルと外部サイトを使う。保存した生成記録の厳格な合格判定はいずれも false。
