# 街のしおり 日本編

[全国版の入口](../../docs/japan/index.html) はローカルファイルで開けます。JavaScript、WebGL 2、Compression Streams に対応したブラウザを使用してください。検索、地図、空中写真、街歩き、比較はオフラインで動きます。現地の写真や経路、個別の募集情報を開くときだけ外部サイトに移動します。

## 収録範囲

- `places.txt` の各行が同一都道府県の定番と穴場の組です。各街に駅と立ち寄り先3か所、`notes.txt` に散歩のテーマと食べ物を収録しています。穴場は編集上の選定です。観光客数や混雑度の計測はしていません。
- 駅周辺の地図と街歩きの範囲は各駅を含む約0.8〜1km四方の街区です。駅の目印は駅線の両端の中点です。個人宅を地図上にピン留めしません。行程の立ち寄り先は範囲外の場合もあります。街間の距離は駅同士の大圏距離です。道路上の実移動距離、現地の時刻表や施設の営業日は Google マップや各施設で確認してください。
- 駅周辺の街歩きは[国土地理院の地理院地図Vector用タイル](https://github.com/gsi-cyberjapan/gsimaps-vector-experiment)の閉じた建物外周線をつなぎ、[シームレス空中写真](https://maps.gsi.go.jp/development/ichiran.html)を重ねています。建物外形の件数には分棟などを含みます。地面は平面です。高さ、外壁、樹木、道路幅は推定です。地図と空中写真の撮影・整備時期は異なります。駅は[国土交通省の国土数値情報（鉄道データ 2025年）](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html)を加工しました。
- [横浜・浅草編](../../docs/neighborhood/index.html)では個別の部屋・宿・店の模型も見られます。日本編では賃貸・宿・飲食店の掲載例を選ぶと外観と室内のイメージを開けます。掲載先の写真や図面に基づく実物の復元ではありません。

## 街の楽しみ方から3Dへ

- 各カードの大きい画像から外観や景観、小窓から室内を開きます。「全○地点を3Dで巡る」で出発し、「次へ」で翌日へ進めます。ドラッグで見渡し、矢印キーか左下のパッドで歩きます。建物では上部のボタンからも室内に移れます。画面下のボタンは同じ場所の視点を切り替えます。
- `tour.js` が画面の日程と3Dの順番を同時に組み立てます。午後は3、日帰りは4、1泊2日は8、2泊3日は10ステップで、同じ県の2つ目の街、3日目の昼食も含みます。移動区間には経路案内へのリンクを付け、尾道では別途、連続した3Dコースも開けます。
- `stops.txt` には各街の3地点を行程順で登録します。`scenery.js` が建物や地形の種類に応じて立体形状、表面材、視点、移動範囲を組み立てます。素材は[既存の内覧](../neighborhood/README.md)と共通です。94駅と282の立ち寄り先のうち、250地点に室内の例があります。公園・水辺・境内など126地点には屋外の視点があります。
- 例として尾道の[駅の方杖](https://www.kanebako-se.co.jp/works/view/363)、[商店街](https://onomichi-hondoori.jp/about-us/detail.php?ac=1)、[千光寺公園の展望台](https://jia-award.jia.or.jp/kenchikusen/2023/best-architecture/2315/)、[市立美術館の外装](https://satokoumuten.jp/works/尾道市立美術館　増築)、[浜松市楽器博物館の鍵盤楽器](https://www.gakkihaku.jp/collection/)を参照しています。その他の多くの地点は種類ごとの共通模型です。展示物、建物の配置、店内などは演出であり、実際の間取りや入場の可否を示しません。
- 函館・大月・尾道・竹原・徳島・鹿児島の展望シーンは[国土地理院の標高タイルとシームレス空中写真](https://maps.gsi.go.jp/development/ichiran.html)を加工し、近景と遠景の写真を標高メッシュ上で重ねています。視点、方角、展望台の高さは概算です。
- `build.mjs --check` で全94エリアと4種類の日程、地点名・種類・掲載先とプレビューの対応、室内の有無を確認します。`tour-check.mjs` はPC・スマホ幅で外観、室内、日をまたぐ移動、昼食への直接移動を確かめます。

## 尾道の連続歩行

[直接開く](../../docs/japan/harbor.html)場合は日帰りコースです。全国版からは「尾道の旅程を歩く」か、旅程の「坂の先に、尾道水道。」から出発します。尾道が2日目であれば、その日の行程に含まれる地点までを表示します。残りの地域と日をまたぐ移動は従来の地点別シーンです。

- 国土地理院の[標高タイル](https://maps.gsi.go.jp/development/demtile.html)と[空中写真、地図、街区](https://maps.gsi.go.jp/development/ichiran.html)を加工しています。`harbor-data.mjs` で DEM5A と z16 のタイルを揃え、512×512 の標高格子、背景写真、建物・道路・線路の形状を同梱します。街区の一部を省き、立体化に際して高さや窓、屋根を補っています。
- `promenade.js` のコースは駅南側の広場、[芙美子通り](https://onomichi-hondoori.jp/about-us/detail.php?ac=2)、[千光寺公園](https://www.city.onomichi.hiroshima.jp/site/onomichikanko/1316.html)、[尾道市立美術館](https://www.onomichi-museum.jp/guide/)を参考に手で調整しています。通行可能性を調査した道路網ではありません。坂道と歩廊の高さ、幅、曲がり方、架空の喫茶店と美術館の間取り、装飾も演出です。実世界のナビには利用しないでください。
- `basin.js` は街区の外形・地形・水面を、`quays.js` はコースに沿って歩道や屋根、家具などを生成します。`harbor.js` は同じシーンでカメラを進めます。ガイド中の左右移動は道幅や展示室の内側に限られます。屋外から[Google Maps URL](https://developers.google.com/maps/documentation/urls/get-started)を利用するのは「付近の実景」を選んだときです。
- 展示例には The Metropolitan Museum of Art の Public Domain 画像を使用しています。葛飾北斎《冨嶽三十六景》の [56686](https://www.metmuseum.org/art/collection/search/56686)、[37320](https://www.metmuseum.org/art/collection/search/37320)、[36494](https://www.metmuseum.org/art/collection/search/36494)、[56135](https://www.metmuseum.org/art/collection/search/56135)、[36492](https://www.metmuseum.org/art/collection/search/36492)、[36505](https://www.metmuseum.org/art/collection/search/36505)、[55741](https://www.metmuseum.org/art/collection/search/55741) を収録しました。尾道市立美術館の所蔵や現在の展示を示すものではありません。

### 視点と撮影

[商店街の夕景](../../docs/japan/harbor.html#lanterns) と [喫茶店の席](../../docs/japan/harbor.html#coffee) で試せます。右の視点パッドは尾道の連続歩行用です。旅程から開く各地点の外観や店内でも、共通の `look.js` でドラッグ、ズーム、キーボード操作ができます。

| 操作 | 方法 |
| --- | --- |
| 見回す | 画面をドラッグ、または I / J / K / L で上下左右を向きます。尾道では左のパッドで歩きながら、右のパッドを倒した方向に向き続けられます。 |
| 手を離して見回す | マウス追従に対応するブラウザで M を押します。Esc または M で解除します。追従できない場合もドラッグできます。 |
| 拡大と縮小 | ホイール、ピンチ、＋ / − で0.75〜3倍にします。 |
| 向きと倍率を戻す | R またはダブルクリック。尾道の「正面」も同じ動作です。現在地と移動モードは保持します。 |
| 撮影 | P で描画中の3D画面だけをPNGに保存します。尾道の H は操作表示の切り替えです。 |

道なりに歩くと、手動で向いた角度を道の向きに対して保ちます。自由歩行では向いた方向が前進方向です。行き先の選択や着席時は、その場所の初期構図に移ります。画集を開いている間は読書操作を優先します。

### 夕景と店内の操作

全国版の尾道の行程に「提灯の夕景」と「古書店」を追加しています。単体版ではファイル名の後ろに `#lanterns`、`#books`、`#coffee` を付けて開けます。入口は順に商店街の夕景、古書店、喫茶店の席です。店内にいても「本通り」から街歩きに戻れます。

- `shopfront.js` が間口ごとに棚、陳列台、吊り照明や器を配置します。棚の背景や壁面に加え、石畳とカフェオレの表面に生成画像を使います。[素材と生成指示](texture-prompts.md)を収録しています。各画像の WebP を Base64 に変換し、`data/stock.js`、`data/windows.js`、`data/stone.js`、`data/latte.js` で読み込みます。
- `lanterns.js` が夕方に提灯と揺れる短冊を描きます。`pavement.js` は足元の高さを基に別の視点から街を描き、舗装の表面の凹凸と視線に合わせて反射を合成します。平面近似なので、傾いた道路の遠くではずれが出ます。
- `roam.js` の古書店の入口は商店街の起点から9座標単位先の左側です。自由歩行で机を回れます。`album.js` が見開きと紙の曲面を描きます。矢印キーでページ移動、Escで拡大解除・終了ができます。画集の見出しと短文はこの体験用に付けました。作品は下記 The Met の公開画像です。
- `kissaten.js` が器、菓子、飲み物を描き、卓上専用の影を計算します。着席中は視界中央の奥行きに合わせてピントを移します。席と画集のカメラ移動は端末の「動きを減らす」設定に従います。`soundscape.js` でドアベル、食器、紙の音を合成します。
- `node --import tsx --test test/japan-harbor.test.ts` で歩行範囲、`node scripts/japan/harbor-check.mjs` でオフラインの入退店、画集のページ移動、着席、離席を確認できます。ローカル検査ではスマホ幅でも作品拡大と自由歩行での退店を確認します。

### 駅前から海へ寄り道する

[桟橋から始める](../../docs/japan/harbor.html#port) か、駅前で「自由歩行」（F）に切り替え、駅を背にして進みます。ドラッグで見回し、WASD または左下のパッドで移動します。Shift で早歩きできます。桟橋・展望台の階段は寄り道です。コースの距離には含みません。「道に戻る」は最寄りのコース上に視点を戻します。H で操作表示を隠せます。

- [駅舎の構造と写真](https://www.kanebako-se.co.jp/works/view/363)、[芙美子通り](https://onomichi-hondoori.jp/about-us/detail.php?ac=2)、[千光寺頂上展望台の建築資料](https://jia-award.jia.or.jp/kenchikusen/2023/best-architecture/2315/)、[尾道市の港湾資料](https://www.city.onomichi.hiroshima.jp/soshiki/32/26631.html)を参考にしています。写真自体は同梱していません。駅構内の配置、桟橋の形、喫茶店とメニュー、人物、船の動きは演出です。らせん階段は途中までです。現地での移動には各施設の案内を確認してください。
- `roam.js` は主経路と駅前広場、海沿い、桟橋、喫茶店、展望台、展示室の歩ける範囲を定義します。`jetty.js` と `peak.js` は歩行判定と同じ座標を参照します。一部の柱や植栽、券売機に衝突判定があります。人物や全ての家具、街区全域に対する衝突判定はありません。
- `daylight.js` で表示負荷に応じて移動中の描画解像度を調整します。夕空は Poly Haven の [Industrial Sunset 02 (Pure Sky)](https://polyhaven.com/a/industrial_sunset_02_puresky)（[CC0](https://polyhaven.com/license)）を縮小して `data/evening.js` に収録しました。`tide.js` は港で反射用カメラを動かします。`travelers.js` が歩行をアニメーション化します。OS の「動きを減らす」が有効な場合、操作停止中の再描画を控えます。
- 「環境音」は初期状態でオフです。`soundscape.js` が波、船、鳥、足音を Web Audio で合成します。現地録音は使いません。

### 再生成と検証

`node scripts/japan/build.mjs` は単体で開ける `.runtime/Onomichi.html`、夕景から始まる `.runtime/Evening.html` と全国版の `.runtime/Japan.html` を生成します。通常のビルドは同梱済みのデータを使い、ネットワークに接続しません。データ更新時は `node scripts/japan/harbor-data.mjs --fetch` と `node scripts/japan/prints.mjs` を実行します。経路編集用の参照図は `--fetch --reference`、道路と空中写真の照合図は `--grid` でローカルに作成できます。

```sh
node scripts/japan/build.mjs
node scripts/japan/harbor-check.mjs
node scripts/japan/harbor-check.mjs --standalone
# 改札前から桟橋までキー操作し、駅前から展示室まで自動歩行で全区間を検査
node scripts/japan/harbor-check.mjs --full
# 撮影した上空の夕景で表紙を更新して単体版を再生成
node scripts/japan/harbor-check.mjs --poster
node scripts/japan/build.mjs
```

## 掲載例の扱い

`verified.json` は3サービスの個別ページを確認した時点の記録です。`collect.mjs` で runtime の公開ページ取得処理と個別ページ検証を通し、掲載先、取得日時、本文の SHA-256、確認した項目を残します。取得した本文や物件住所の全文は配布しません。

| サービス             | 採用条件と読み方                                                                                                                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| SUUMO                | 都道府県、賃料、管理費欄、間取り、専有面積、駅徒歩の記載を照合。起点駅を優先し、他駅の例は実際の掲載駅と徒歩分数を表示。管理費が「-」の場合は賃料のみ。              |
| じゃらん             | 所在県とアクセス欄の駅名が一致した宿。アクセス時間は駅名と移動方法が連続して読み取れる場合に表示。料金は同じ宿の一覧に大人2名1泊の合計税込下限が明記された場合のみ。 |
| ホットペッパーグルメ | 掲載された代表座標から駅まで直線3km以内の店舗。カフェに加えて食事処も収録。徒歩時間や営業中の保証はありません。                                                      |

個別候補がない場合は対象サービスのドメインを指定した外部検索に切り替わります。金額は掲載例で、相場や指定日の見積もりとは異なります。比較リストはブラウザ内に保存します。保存領域が使えない場合はページを閉じるまで保持します。

## 生成と検証

リポジトリ直下で `npm ci` 後に実行します。通常のビルドには取得時のキャッシュも外部通信も不要です。

```sh
node scripts/japan/build.mjs
node scripts/neighborhood/standalone.mjs
node scripts/japan/build.mjs --check
node scripts/japan/check.mjs --all
node scripts/japan/check.mjs --standalone
node scripts/japan/tour-check.mjs
node scripts/japan/tour-check.mjs --standalone
```

`.runtime/Japan.html` が全国版、`.runtime/Neighborhood.html` が横浜・浅草編です。相互に移動するには同じディレクトリに置きます。Playwright 用の Chromium、または `CHROME_PATH` に指定した Chrome を使用します。`--all` は94街区の地図と写真をPCとスマホ幅で開きます。3D操作は尾道、函館、首里、三島で確認します。

## データ更新

手元で再取得するときだけ次を実行します。地図は使用する街区だけを取得します。駅名、地方、同名駅の座標、行程、各サービスの候補IDを見直してから更新してください。

```sh
mkdir -p .runtime/japan
curl -fsS https://nlftp.mlit.go.jp/ksj/gml/data/N02/N02-25/N02-25_GML.zip -o .runtime/japan/train.zip
unzip -p .runtime/japan/train.zip '*Station.geojson' > .runtime/japan/train.json
node scripts/japan/stations.mjs
node scripts/japan/aerial.mjs
node scripts/japan/vectors.mjs
node scripts/japan/hills.mjs
node --import tsx scripts/japan/collect.mjs rent --live
node --import tsx scripts/japan/collect.mjs inns --live
node --import tsx scripts/japan/collect.mjs food --live
node scripts/japan/build.mjs --publish --prepare
node scripts/japan/bake.mjs
node scripts/japan/build.mjs --posters
```

地理データは `.runtime/japan/tiles` にキャッシュします。収集は `--live` で未取得分のみ、`--live --refresh` で再取得、フラグなしで保存済みのページを再検証します。401・403・429を受けた場合はそのサービスの取得を停止します。`--publish` は既存の個別候補が欠落すると止まります。掲載終了などを確認した場合のみ `--accept-loss` を追加します。出力後にビルド検証と画面テストを再実行してください。

シーンだけを変更したときは `node scripts/japan/build.mjs --prepare`、`node scripts/japan/bake.mjs`、`node scripts/japan/build.mjs --posters` の順でプレビューを更新します。プレビューは実際の WebGL 画面を撮影し、10エリアごとにページを閉じます。
