# 住む前に、泊まる。

[街のしおりの下見版](../../docs/neighborhood/index.html) は横浜の桜木町・馬車道と東京の浅草が対象です。リポジトリを展開したままブラウザで開けます。3DにはWebGL 2が必要です。表示中の画面に外部タイルやAPIキーは必要ありません。

## 仕組み

1. `collect.mjs` は [SUUMO](https://suumo.jp/)、[じゃらん](https://www.jalan.net/)、[ホットペッパー グルメ](https://www.hotpepper.jp/) の個別候補を、既存の `recruit-public-research` プロファイルと詳細検証で照合します。賃料・管理費・徒歩分数、宿の利用時刻、店の位置・通常の曜日・閉店・料理の最終注文を抽出します。検索リストを物件として採用せず、取得拒否やいずれかの区分が空のときは公開版を維持します。宿の料金が読み取れなければ総額を未取得とします。
2. `streets.js` は国土地理院の空中写真をもとに選んだ代表点をつなぎ、区間ごとの最短経路を求めます。店は掲載座標から近い点に接続します。駅と宿は周辺の代表点です。住居の位置は置かず、物件の駅徒歩を下見の往復ごとに2倍して時間に加えます。経路には歩道・信号・立入制限の完全な情報は含まれません。
3. `plan.js` は物件・宿・店の組み合わせごとに、初日の集合から翌日または翌々日の解散までを試算します。分速70 m、移動ごとに予備2分、入店から注文まで10分、飲食60分が初期値です。通常の営業枠に入らない案を除き、住居費と旅費の上限超過率の合計が小さい順、次に指定の優先条件で比較します。上限を超える場合は超過額を表示します。
4. `guide.js` と `scene.js` は同じ地点と候補IDを参照します。店の距離は3D内の操作位置からの直線距離です。選び直すと時刻・費用・経路を再計算します。価格の入力は宿・初日・泊数ごとに区別します。保存案は直近4件、自己計測の分速と滞在時間は街ごとにブラウザ内に残ります。保存案を開くとその時点の設定と現在の掲載データで再計算します。ローカル保存が無効な環境ではページを閉じるまで有効です。

## 再生成と検証

リポジトリ直下で `npm ci` を実行後、次のコマンドを使います。

```sh
# 公開ページから候補を更新して .runtime/neighborhood/ に結果を保存
node --import tsx scripts/neighborhood/collect.mjs --live --discover
# 取得済みの候補を再処理。追加検索を伴う公開更新には --live を追加
node --import tsx scripts/neighborhood/collect.mjs --discover --publish
# 街区の再取得とメッシュの再生成が必要な場合のみ
node scripts/neighborhood/terrain.mjs --download
node scripts/neighborhood/build.mjs --assets
# 通常のコード更新と検証
node scripts/neighborhood/build.mjs
node scripts/neighborhood/build.mjs --check
node --import tsx --test test/neighborhood.test.ts
npx playwright install chromium
node scripts/neighborhood/check.mjs
```

`--discover` は物件の関連リンクを各街3件まで、飲食店の検索結果を各街4件まで追加調査します。宿は代表点がある登録施設のみです。オフライン再処理では保存済みの物件リンクをたどり、飲食店の検索は省略します。取得本文と除外理由は `.runtime/neighborhood/` に留め、公開用の `facts.js` には抽出した値・確認日時・URL・本文ハッシュなどを収録します。掲載終了やページ構成の変更で更新できない場合は `report.json` と `sources.mjs` の候補を確認してください。

宿泊は大人2名・1泊・食事なしの掲載例を基準にした試算です。指定日料金や空室、飲食店の空席、物件の募集継続は各サービスで確認してください。2名での下見は物件への2人入居可否を示しません。飲食の予算枠、過ごし方、演出は提案です。祝日や臨時の営業時間変更は含みません。ログイン・予約・問い合わせの送信は行いません。

3Dは [国土交通省 PLATEAU](https://docs.plateauview.mlit.go.jp/datasets/3d-tiles/) 横浜市2024年度、東京都台東区2025年度の建築物・道路（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）と[国土地理院シームレス空中写真](https://maps.gsi.go.jp/development/ichiran.html)を加工しています。路面や水面、樹木、観覧車、寺社、壁面などに推定表現を含みます。実際の通行可否や眺望は現地で確認してください。
