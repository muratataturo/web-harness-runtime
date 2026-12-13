# 街のしおり 日本編

[全国版の入口](../../docs/japan/index.html) はローカルファイルで開けます。JavaScript、WebGL 2、Compression Streams に対応したブラウザを使用してください。検索、地図、空中写真、街歩き、比較はオフラインで動きます。現地の写真や経路、個別の募集情報を開くときだけ外部サイトに移動します。

## 収録範囲

- `places.txt` の各行が同一都道府県の定番と穴場の組です。各街に駅と立ち寄り先3か所、`notes.txt` に散歩のテーマと食べ物を収録しています。穴場は編集上の選定です。観光客数や混雑度の計測はしていません。
- 地図と3Dの範囲は各駅を含む約0.8〜1km四方の街区です。駅の目印は駅線の両端の中点です。個人宅を地図上にピン留めしません。行程の立ち寄り先は範囲外の場合もあります。街間の距離は駅同士の大圏距離です。道路上の実移動距離、現地の時刻表や施設の営業日は Google マップや各施設で確認してください。
- 3Dは[国土地理院の地理院地図Vector用タイル](https://github.com/gsi-cyberjapan/gsimaps-vector-experiment)の閉じた建物外周線をつなぎ、[シームレス空中写真](https://maps.gsi.go.jp/development/ichiran.html)を重ねています。建物外形の件数には分棟などを含みます。地面は平面です。高さ、外壁、樹木、道路幅は推定です。地図と空中写真の撮影・整備時期は異なります。駅は[国土交通省の国土数値情報（鉄道データ 2025年）](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html)を加工しました。
- [横浜・浅草編](../../docs/neighborhood/index.html)では個別の部屋・宿・店の模型も見られます。日本編は街のスケールを比べるための駅周辺の模型です。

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
node --import tsx scripts/japan/collect.mjs rent --live
node --import tsx scripts/japan/collect.mjs inns --live
node --import tsx scripts/japan/collect.mjs food --live
node scripts/japan/build.mjs --publish
```

地理データは `.runtime/japan/tiles` にキャッシュします。収集は `--live` で未取得分のみ、`--live --refresh` で再取得、フラグなしで保存済みのページを再検証します。401・403・429を受けた場合はそのサービスの取得を停止します。`--publish` は既存の個別候補が欠落すると止まります。掲載終了などを確認した場合のみ `--accept-loss` を追加します。出力後にビルド検証と画面テストを再実行してください。
