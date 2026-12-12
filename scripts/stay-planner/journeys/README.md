# 街のしおり

京都・東山、大阪・道頓堀、横浜・新港、東京・押上、浅草の一日と午後の旅程を、3D散策を含むローカルHTMLに書き出す。旅程と地点は編集済みのデータ。任意の地名から自動で店を探したり、空席を照会したりする機能は含まない。

## リポジトリから開く

取得後に [docs/journeys/index.html](../../../docs/journeys/index.html) をブラウザで開く。旅程だけならビルド不要。3Dには WebGL 2 が必要。隣の city-data と answer-assets も参照するため、docs の構成を保つ。店舗写真の追加取得はローカル版専用。公開版の4地域では各施設の写真へリンクし、浅草では既存の回答画像を使う。

```sh
node scripts/stay-planner/journeys/generate.mjs --docs --check
node scripts/stay-planner/journeys/check.mjs --docs
```

## 生成と確認

リポジトリ直下で実行する。依存パッケージのほか curl と Playwright Chromium を使用する。既存の Chrome を使用する場合は実行ファイルのパスを `CHROME_PATH` に指定する。

```sh
J=scripts/stay-planner/journeys
node scripts/stay-planner/city/build.mjs --check
node "$J/fetch.mjs" --download
node "$J/prepare.mjs"
node "$J/walk.mjs"
node "$J/capture.mjs"
node "$J/generate.mjs"
node "$J/check.mjs"
```

- `.runtime/journeys/index.html` が入口。各地域の HTML は単体でも起動できる。Google マップ、ストリートビュー、施設情報のリンクを開く時は通信が必要。
- `fetch.mjs` は国土交通省 PLATEAU の建築物・道路と国土地理院のシームレス空中写真をキャッシュする。データ年度や範囲の変更時は、新しい作業ディレクトリで生成する。新港北東の水域に道路タイルのない区画が一つある。
- ローカル閲覧用の施設写真は任意。`fetch.mjs` の後、`generate.mjs` の前に `node "$J/photos.mjs" --download` で取得できる。写真の出典は各行に表示。各施設の写真は PLATEAU のライセンス対象外。配布時は別途権利を確認する。
- 浅草は市区町村データに合わせて GLB の地物 ID と複数テクスチャを使用する。雷門・仲見世・浅草寺と上空の4視点、午前・午後・一日の3案を含む。浅草の旅程は asakusa.mjs と asakusa.html で管理する。
- 公開用に上記の生成後、`node "$J/walk.mjs" --docs` と `node "$J/generate.mjs" --docs` を順に実行する。地物データは地域別に分割し、選択時のみ読み込む。公開版の検証も行う。
- `check.mjs` は HTTP 通信を遮断して 1280px と 390px で全5地域を開き、時間順、午後の範囲、2人16,000円の予算、代替案、画像、3D起動・視点切替、番号の重なり、旅程への復帰を検証する。WebGL 2 が必要。共通処理を変更した際は `node scripts/stay-planner/city/check.mjs` で東海版も確認する。

## 地域追加時

1. `areas.js` に中心座標、半幅、半奥行き、データ年度、建物と道路のURLを指定。`prepare.mjs` が作る `blocks.png` と航空写真で建物・水辺の位置を調べる。建物件数はモデルのレコード数で、屋根だけに画像があるものも画像ありに含む。
2. `views.js` で東を x 正、南を z 正とするメートル座標で視点を設定。`scenery.js` の補完物は実測と区別して説明に記載。`capture.mjs` 後には地中・壁面や見切れを目視確認する。
3. `plans.js` に時刻順の行、午後の開始・終了、徒歩の主要経由地、代替案、出典を設定。料金は2人の合計で、正数が掲載額、負数が見積枠。隣接する行の開始時刻の差を移動込みの所要時間にする。午後の終了時刻に始まる行は含まない。関連する別の行にも変更が及ぶ場合は `guide.js` の代替案処理も確認する。
4. 旅程だけの改訂なら `generate.mjs` と `check.mjs` から再実行する。
