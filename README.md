# web-harness-runtime

自然言語の相談と複数の公開URLを受け取り、ページの詳細取得・引用・条件の照合を行う自律調査runtimeです。同じ調査を **Chat UI・CLI・MCP** から利用できます。Recruit／楽天の美容、宿泊、飲食、住居、車、求人などを対象にしています。予約・購入・応募は行いません。

## 街のしおり 日本編　47都道府県、94の街を歩く

![尾道の手描き風地図と旅のしおり。地図と空中写真を切り替えて駅周辺を歩けます](docs/screenshots/japan-atlas.jpg)

[ZIPをダウンロード](https://github.com/muratataturo/web-harness-runtime/archive/refs/heads/main.zip)して展開し、[日本編のHTML](docs/japan/index.html) を開きます。各都道府県から定番と穴場を1か所ずつ選びました。**尾道の坂道と竹原の格子戸、金沢の茶屋街と小松の建機、浜松の楽器と三島の湧き水**。気になる街を見つけたら、同じ県のもう一つの街にも寄り道できます。

### 夕暮れの尾道本通りで、古書店と喫茶店に寄る

[![提灯の明かりが足元に映る尾道本通り商店街の3D画面](docs/screenshots/onomichi-lanterns.jpg)](docs/japan/harbor.html#lanterns)

[夕景から歩く](docs/japan/harbor.html#lanterns)　｜　[古書店の机へ](docs/japan/harbor.html#books)　｜　[喫茶店のカウンター席へ](docs/japan/harbor.html#coffee)

| 時計の近くの古書店 | 喫茶店でひと休み |
| --- | --- |
| ![陳列台の両側を歩ける古書店](docs/screenshots/onomichi-books.jpg) | ![席から見たカフェオレと自家製プリン](docs/screenshots/onomichi-coffee.jpg) |

「本通り」で **自由歩行** に切り替えて大時計の下を左に進むと、古書店の入口です。店内では **画集を開く** を押し、机の上で北斎の作品7点をめくれます。**拡大** で作品を大きく表示できます。「喫茶店」で **席に着く** を選ぶと、目の前にカフェオレとプリンが並びます。**環境音** をオンにすると、店のベルや紙をめくる音も聞こえます。

**座ったまま通りを眺める**　ドラッグか右の視点パッドで周囲を見渡せます。ホイールやピンチで手元に寄り、正面ボタンで同じ席にいながら向きと倍率を戻せます。PCでは **M** でマウス追従、**Esc** で解除、**P** で表示中の景色をPNGに保存できます。[操作一覧](scripts/japan/README.md#視点と撮影)

提灯と路面の反射は夕方の演出です。店名・内装・メニューは架空で、石畳、カフェオレの泡、窓や陳列棚の一部に[生成した素材](scripts/japan/texture-prompts.md)を使っています。実在するイベントや商品の案内ではありません。

### 尾道の坂を歩いて展望台へ

[尾道の3Dコースを開く](docs/japan/harbor.html)　｜　[旅程を選んで出発](docs/japan/index.html#harbor)

[![尾道港の桟橋から見た夕日、フェリーと海面の反射](docs/screenshots/onomichi-pier.jpg)](docs/japan/harbor.html#port)

[桟橋から始める](docs/japan/harbor.html#port) を開き、**夕景** に切り替えてください。船が横切ると水面の映り込みも動きます。**環境音** で波や足音を聞けます。

| 尾道駅の南口 | 商店街の喫茶店の例 |
| --- | --- |
| ![尾道駅の広場とコンコースの入口](docs/screenshots/onomichi-station.jpg) | ![カウンターの菓子とコーヒー](docs/screenshots/onomichi-cafe.jpg) |

![千光寺公園の上空から見た夕暮れの街と尾道水道。3Dで描画した画面](docs/screenshots/onomichi-sky.jpg)

**「尾道の旅程を歩く」** から駅前を出発。商店街の喫茶店に寄り、石段を上って千光寺公園から尾道水道を眺めます。午後だけならここまでの約1.29km、日帰りなら美術館の展示室まで約1.65kmを、同じ3D空間で歩けます。

| 本通りのアーケード | 美術館の展示室の例 |
| --- | --- |
| ![のぼりと自転車のある商店街](docs/screenshots/onomichi-arcade.jpg) | ![メトロポリタン美術館の公開画像を使った架空の北斎展](docs/screenshots/onomichi-prints.jpg) |

- **自由歩行**（F）で視線の向きに合わせて WASD か左下のパッドで移動します。駅では正面が改札方面、背後が海です。展望台では **らせん階段** を選べます。**道に戻る** でガイドに復帰します。
- **自動で歩く** を押すと道なりに進みます。等速・4倍・12倍を切り替えられます。自分で動くには矢印キーや画面左下のパッドを使います。
- ドラッグで見回し、**上空** で街を俯瞰できます。**付近の実景** は屋外の現在位置と方位に合わせて Google ストリートビューを別タブで開きます。撮影地点のずれや未収録区間があります。
- 連続歩行は尾道のコース限定です。[地理院タイル](https://maps.gsi.go.jp/development/ichiran.html)を加工し、建物の高さ・外装・室内・歩く道は推定で補っています。距離は模型上の概算です。実際の経路や開催中の展覧会は[市立美術館の案内](https://www.onomichi-museum.jp/guide/)をご確認ください。


### 行程に沿って3Dで巡る

![尾道駅、商店街、千光寺公園、尾道市立美術館を巡る3Dの旅程カード](docs/screenshots/japan-route.jpg)

**「街の楽しみ方」で大きな画像を押すと外観や景観、右下の小窓を押すと室内**が開きます。尾道では駅の改札から商店街の店内、展望台、美術館の展示室へ。2泊3日にすると、次の街である竹原の昼食まで「次へ」で進めます。

| 尾道本通り商店街の通り | 浜松市楽器博物館の展示室 |
| --- | --- |
| ![商店街の通りの3D例](docs/screenshots/japan-arcade.jpg) | ![鍵盤楽器のある展示室の3D例](docs/screenshots/japan-music.jpg) |

94駅と282の立ち寄り先に3Dの視点を設けました。250地点は室内の例もあります。公園や水辺では散策や展望を楽しめます。施設の種類に合わせた共通模型を使っており、実物の外装や間取りの完全な再現ではありません。地点を結ぶ移動区間は Google マップで確認できます。

| 地図から全国を探す | 通りまで降りて歩く |
| --- | --- |
| 地名、駅、名物や見どころで検索。午後だけ、日帰り、1泊2日、2泊3日で行程を組み替え、Google マップで経路を開けます。 | ![尾道駅近くの夕暮れを一人称で歩く3D模型](docs/screenshots/japan-street.jpg) |
| 「比較に入れる」で気になる街の賃貸と宿の掲載例を並べられます。 | 地図と空中写真から作った駅周辺の模型です。建物の高さや外壁は推定です。「現地を見比べる」で同じ方角のストリートビューを開けます。 |

2026年12月13日の取得時点で、SUUMOは91エリア、じゃらんは93エリア、ホットペッパーグルメは94エリアに個別候補があります。3サービスが揃う90エリアに絞り込めます。料金や空きは掲載先でご確認ください。[地図の出典と集め方・再生成手順](scripts/japan/README.md)

## 住む前に、泊まる。横浜と浅草で暮らしを下見する

![横浜の下見プラン。物件・宿・飲食店の組み合わせから月々の住居費、旅費と歩行時間を比較する画面](docs/screenshots/neighborhood.jpg)

[ZIPをダウンロード](https://github.com/muratataturo/web-harness-runtime/archive/refs/heads/main.zip)して展開し、[下見プランのHTML](docs/neighborhood/index.html) を開きます。**SUUMOで住みたい部屋、じゃらんで試しに泊まる宿、ホットペッパー グルメで普段使いしたいお店**を選ぶと、1泊2日・2泊3日の予定と地図が変わります。

### 気になる建物の中へ

| 家具ありと空室を比べる | ダブルの客室を下見する | 店内を歩いて席を見る |
| --- | --- | --- |
| ![桜木町の1Kの3D模型](docs/neighborhood/views/100522651035.jpg) | ![横浜のダブル客室の3D模型](docs/neighborhood/views/322644.jpg) | ![浅草の金龍の3D模型](docs/neighborhood/views/J000126595.jpg) |

物件・宿・店の候補から **外観 → 入口へ** を選び、正面の扉まで歩くと室内に切り替わります。室内ではドラッグで見渡し、矢印キーや画面のパッドで移動します。住まいは「空室で見る」で家具のない状態と比較できます。

7物件・4宿・5店の下見用模型です。物件は掲載間取り図と専有面積、ホテルは客室タイプ、店は席数や掲載写真を参考にしています。家具や寸法、外装、窓からの景色は推定を含みます。街から対象階までは場面を切り替えます。

[内外装の変更前後を見比べる](docs/neighborhood/compare.html)　6つの場面で中央の線を動かすと、木目や布地、窓から落ちる光、外壁とバルコニーの違いがわかります。

| 桜木町の集合住宅・変更前 | 変更後 |
| --- | --- |
| ![旧版の建物外観](docs/neighborhood/comparison/100522651035-front-old.jpg) | ![外壁、窓、手すり、街路樹と舗装を更新した外観](docs/neighborhood/comparison/100522651035-front-new.jpg) |

### 街とのつながりを確かめる

| 横浜・汽車道で夕暮れを歩く | 浅草・雷門から仲見世を見渡す |
| --- | --- |
| ![汽車道で3D散策](docs/screenshots/neighborhood-port.jpg) | ![雷門で3D散策](docs/screenshots/neighborhood-senso.jpg) |

1. 家賃と旅費の上限を入れ、徒歩・旅費・広さのどれを優先するか選びます。「案を保存」で、別の街のプランとも比較できます。
2. 地図の番号から3Dへ。駅・宿・食事の視点を切り替え、「この店を試す」で再計算します。浅草で木曜に金龍を選ぶと、通常の営業日に合う別の店を提案します。
3. 下見後に実際の徒歩と休憩を記録すると、次回から街ごとに歩く速さと滞在時間を反映します。

物件は最寄り駅を起点にします。家賃は管理費込み、旅費は大人2名の宿泊参考額と食費枠です。物件・宿・飲食店は取得時点の掲載例です。指定日の料金、空き、募集の継続は各掲載先で確認してください。[データの更新・計算方法・3Dの出典](scripts/neighborhood/README.md)

## 街のしおり　旅先を3Dで下見する

![街のしおりの表紙イラスト。京都の五重塔、大阪の運河、横浜の観覧車、押上の東京スカイツリー、浅草の雷門](docs/screenshots/journeys-cover.jpg)

**9時から20時までの一日**と**午後だけ**。同じ街でも、使える時間に合わせて立ち寄り先や休憩、二人分の予算が変わります。京都・大阪・横浜・押上・浅草の5地域で、計16か所の視点から街を歩いてみましょう。

**試してみる**　[リポジトリをZIPで取得](https://github.com/muratataturo/web-harness-runtime/archive/refs/heads/main.zip)して展開し、[`docs/journeys/index.html`](docs/journeys/index.html) をブラウザで開きます。インストールやAPIキーは不要です。

### 大阪・道頓堀で午後を過ごすなら

![大阪の実画面。旅程の表紙から「午後だけ」を選んで二人分の予算を確認し、夕暮れの戎橋を3Dで歩く](docs/screenshots/journeys-osaka.jpg)

「午後だけ」を選ぶと、**13:15に純喫茶で集合し、17:30に川辺で解散**する6行程に切り替わります。クルーズ込みで二人分の目安は **6,500円**。満席なら「船に乗らない」にチェックすると、水辺を歩くコースに変わり、予算も **2,500円** に更新されます。

「3Dで街を歩く」を押したら、ドラッグで周囲を見渡し、矢印キーか画面のスティックで移動します。「現地を見比べる」からは、その場所と向きに近い Google ストリートビューを開けます。

### 5地域の一日プランを比べる

| 地域 | 見どころ | 2人分の目安 |
| --- | --- | ---: |
| [京都・東山](docs/journeys/kyoto.html) | 清水の舞台、町家のコーヒー、高台寺の竹林 | 13,400円 |
| [大阪・道頓堀](docs/journeys/osaka.html) | 朝の戎橋と、船上や夜の川岸から見る戎橋 | 14,760円 |
| [横浜・みなとみらい](docs/journeys/yokohama.html) | 赤レンガ倉庫で休憩し、夜の観覧車から汽車道を探す | 13,200円 |
| [東京・押上](docs/journeys/oshiage.html) | 十間橋で逆さツリーを探し、水族館と天望デッキへ | 16,000円 |
| [東京・浅草](docs/journeys/asakusa.html) | 浅草寺から押上の水族館へ。朝と夜の雷門を撮り比べる | 14,870円 |

予算は大人2人分で、施設の掲載額と食事などの見積もりを合わせたものです。出発地から現地までの交通費と買い物は別です。日付や空席は確定していないので、訪問前に各行程の施設リンクでご確認ください。

表紙は5地域をつないだイラストです。実画面の3Dは [国土交通省 PLATEAU](https://docs.plateauview.mlit.go.jp/datasets/3d-tiles/)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）と[国土地理院の空中写真](https://maps.gsi.go.jp/development/ichiran.html)を加工し、主要な街区を再現しています。地面は平坦で、外壁や看板の一部は補っています。

[生成手順とブラウザ検証](scripts/stay-planner/journeys/README.md)　｜　旅程と3Dはオフライン対応。3Dには WebGL 2、地図・ストリートビュー・施設情報の閲覧には通信が必要です。

## 車両3Dの復元と12方向の画質検証

[車両3Dの比較ページで全12視点を切り替える](docs/vehicle3d/photometric-refinement.html) · [計測結果と制限](docs/vehicle3d/README.md) · [再実行手順](scripts/vehicle3d/README.md#写真投影による改善runtime)

日産キックスの3D再構成で、前後それぞれ2枚から模様の動きを推定し、見えやすい側の細部を優先しました。学習から外した12方向のBlender描画で、写真投影の平均SSIMは **0.933389 → 0.933491**、集計PSNRは **26.340 → 26.345 dB** です。PSNR 21 dB以上は全方向、SSIM 0.95以上は0方向です。投影時の欠けは合計0画素でした。自由に回せる固定色の車体は **0.7884、19.99 dB** です。[部位別の拡大比較](docs/vehicle3d/photometric-panels.html)と[方向別の実測と制約](docs/vehicle3d/README.md)を確認できます。

[V64の追加試験](docs/vehicle3d/README.md#v64の奥行き補正と混合学習の比較)では、混合学習で平均SSIMが0.933541、最低が0.922498になりました。4方向でSSIM、11方向でPSNRが下がったため、公開比較ページはV63を維持しています。

[V65の追加試験](docs/vehicle3d/README.md#v65で模様の動きを追跡し固定成分と動く成分を推定)では、前後4枚の模様を追跡した2層案で平均SSIM 0.933548、最低0.922390、集計PSNR 26.347 dBでした。動きの弱い場所を保護した案はV63比で11方向のSSIMが上がりました。両目標の達成は引き続き0/12です。

[V66の追加試験](docs/vehicle3d/README.md#v66で奥行きと遮蔽を考慮して投影のずれを補正)では、奥行きと遮蔽を考慮した写真投影で平均SSIM 0.933609、最低0.922623、集計PSNR 26.343 dBでした。PSNRは12方向すべてで達成、SSIMは0方向です。車体の形状と公開比較ページはV63を維持しました。

[V67の追加試験](docs/vehicle3d/README.md#v67で学習写真と投影点の奥行きを再推定)では、学習写真と投影点の奥行きを再推定しました。最低SSIMが最も高い2回補正は平均0.933647、最低0.922954、集計PSNR 26.336 dBです。平均SSIMは1回補正の0.933659が最高でした。学習除外した12方向すべてでPSNRを達成し、SSIMは全方向で未達です。

[V68の追加試験](docs/vehicle3d/README.md#v68で学習写真の点を直接投影)では、学習写真から復元した点を投影し2回補正した案で平均SSIM 0.934100、最低0.923471、集計PSNR 26.358 dBでした。学習除外12方向でPSNRは全方向達成、SSIMは全方向で未達です。

[V69の追加試験](docs/vehicle3d/README.md#v69で奥行きが合う部分の再補正を弱める)では、元の推定で学習して2回補正した案で平均SSIM 0.934233、最低0.923438、集計PSNR 26.383 dBでした。学習除外12方向でPSNRはすべて達成、SSIMはすべて未達です。奥行きの一致度に応じて再補正を弱めると33番の低下幅が約59%縮まりました。

鑑賞用モデルでは37台の確認カメラで車体全体を表示します。投影元の公式36枚への適合度はSSIM 0.996、PSNR 42.34 dBです。この数値は除外12方向の採点には含めません。

大きなモデル・推論用重み・原寸写真・格子はGit対象外です。小さな比較画像・HTML・計測JSON、Blender再現コードを保存しています。元の `gpt-6.2-astra` による試作と [旧モデルの画像監査](docs/vehicle3d/image-audit.html) も残しています。今回の写真復元はCOLMAP/OpenCVとローカルBlenderを使用し、新たなMCP接続は追加していません。

## その他の実例と検証記録

[ふたりの寄り道帖・浜松と名古屋の10コース](docs/local-journeys.html) ｜ [無人生成の結果と検査方法](docs/local-journeys.md)

[浜松の一日と名古屋の午後を初回・再生成で比較](docs/winter-itineraries.html) — [検査と修正観点の引き継ぎ](docs/review-perspectives-runtime.md)。

[背景地図の403画像対策](docs/map-background-fix.md) — ファイル直開き対応、HTTP状態検査、失敗時の概略表示を実装。

[3案比較と10秒レビューの改善ループ](docs/proposal-comparison-runtime.md) — [旅行の実生成](docs/comparison-travel.html#proposal-comparison) / [人生計画の実生成](docs/comparison-life.html#proposal-comparison)。

[休憩場所の確認を修正した実生成](docs/hamamatsu-rest-confirmed.html#review-perspectives) — [修正観点を次回へ引き継ぐ仕組み](docs/review-perspectives-runtime.md) — [検証結果](docs/rest-review-results.md)。

[移動距離・滞在stateを反映した浜松の実生成](docs/hamamatsu-experience-state.html#journey-state) — [仕組みと履歴の扱い](docs/journey-state-runtime.md) — [実生成・自己改善の検証結果](docs/journey-state-results.md)。

[朝から夜の一日／午後だけの実生成を比較する](docs/experience-cases.html) — [時間帯・手順検査・追加調査のruntime](docs/experience-depth-runtime.md) — [実生成と検証結果](docs/experience-depth-results.md)。

[浜松・名古屋の実生成を比較する](docs/regional-cases.html) — [地域対応と未確認事項](docs/regional-itinerary-e2e.md)。

[無人生成のE2Eと改善内容](docs/autonomous-finalization.md) — [回答を編集せず生成した正式版](docs/autonomous-cafe-day.html#itinerary)。

[カフェを組み込む旅行runtime](docs/cafe-itinerary-runtime.md) — [資料照合して仕上げた正式版](docs/cafe-day.html#itinerary)。

[SNS・季節情報とユニークな提案](docs/social-discovery-runtime.md) — [実生成した追加提案](docs/asakusa-social-day.html#discoveries)。保存回答の白文字化を修正し、明暗両モードのコントラストをCIで検査します。

[3つの実生成ケースを見る](docs/visual-cases.html) — 上野11場面、浅草・押上10場面、人生計画9節目。[移動・休憩を含む品質契約](docs/journey-moments-quality.md)。

[地図・人生ロードマップと視覚改善ループ](docs/visual-artifact-quality.md) — [実モデルで生成した行程地図](docs/generated-answer.html) / [人生ロードマップの操作例](docs/life-roadmap.html)。Astryxを実コンポーネントとして組み込み、文章だけの回答を視覚品質ゲートで差し戻します。
[回答の具体性を検査・自律修正する仕組み](docs/answer-specificity.md) — 進め方・完了目安・切替条件・予算対象を検査し、実生成の11手順と記録を掲載。

[Offline経験集約・10秒UXループ・実際の生成回答](docs/offline-and-ux-loop.md) — 論文の採否、品質基準、旧新画面、生成した行程と予算。

[公開harnessの比較調査・品質改善・実生成での比較](docs/harness-quality-study.md) — 本文の部分読取、引用完全性、自己改善の計測と再現可能な評価。

## 調査の対象と実行環境

NemoClaw・OpenShell・NeMo Fabricと照合した現状分析、Recruit／楽天runtimeの成立範囲、境界強化の実装順序は[セキュリティ境界の設計](docs/security-boundary-design.md)を参照してください。

既定の`hardened`モードは公開HTML専用です。固定したサービス・host・pathで調査し、ブラウザ描画へ切り替えません。Recruit／楽天の実調査結果と検証範囲は[境界強化の実装・検証結果](docs/security-boundary-results.md)を参照してください。単一利用者向けで、共有SaaSとしてのtenant分離は未対応です。

**Recruit／楽天ともチャットUI経由の実調査を確認済みです。** フォーム送信、Auto調査、SSE進捗、回答・引用表示、再読み込みを実機検証し、[チャットの必須動作確認](docs/chat-runtime-acceptance.md)に記録しています。`npm run package:cli`は現在のコードに対する24時間以内の両familyのlive UI成功記録がなければ失敗します。全必須検証は`npm run release:verify`、CI専用の未検証packageは`node scripts/package-cli.mjs --preview`です。

```sh
npm run build
npm start -- security status
RUNTIME_PROFILE=recruit npm start -- security plan --url https://www.hotpepper.jp/strJ001100102/
RUNTIME_PROFILE=rakuten npm start -- run-file examples/rakuten-books.json --mode auto --json
npm run security:check
```

`RUNTIME_PROFILE=recruit`／`rakuten`を指定したプロセスは、別familyの入力URLを拒否します。`auto`（既定）は提示URLから権限を固定します。従来のブラウザ取得を検証するときだけ`RUNTIME_SECURITY_MODE=development`を明示してください。

Chatは白黒を基調に青・シアンを合わせたローカルUIです。調査の進捗を順次表示し、回答を行程フロー・写真付き候補カードで見渡せます。カードを押すとMarkdownの詳細、取得リンクを押すと「ページ画像／Web画面／本文・引用」を開けます。

## 実際の画面とアウトプット

次は、上野の一日遊びについて**保存済みの実調査結果を表示した実画面**です。行程を図解で見渡し、候補・予算・雨天代替を押して詳しく読めます。表示変換で新しい推薦を生成せず、元の回答にある未確認事項も残します。

![実際のChatで上野の行程を図解表示](docs/screenshots/chat-answer.jpg)

| クリックして読むMarkdown詳細 | 元のWeb画面を確認するプレビュー |
| --- | --- |
| ![Markdownの詳細ノート](docs/screenshots/chat-markdown.jpg) | ![agent-browserで撮影したホットペッパーグルメの画面](docs/screenshots/chat-source-screen.jpg) |
| 行程、条件の照合、予算、引用、未確認事項を読みやすく整形 | 「ページ画像／Web画面／本文・引用」を切替。元ページへのリンクも表示 |

- **入力例**：大人2人と5歳児で上野を一日楽しみたい。家族16,000円以内、休憩2回、雨天の案もほしい。
- **回答例**：動物園と昼食を中心に、疲れたら早めに帰り、元気なら科博を追加する行程。掲載料金と未確認の予算枠を分け、対象日の営業・空席は未確認として返却。
- **受け取れるもの**：図解、候補カード、Markdownの詳細、取得URLと引用、機械可読JSON、取得できた時間・トークン・費用の記録。

**[画面・出力・構成ガイド](docs/product-guide.md)**に、初期画面、承認、候補、写真、Web画面、スマートフォンの計8枚と、具体的な操作・出力・保存データの読み方を載せています。掲載画像は個人の履歴・認証を使わない一時環境で撮影し、写真・Web画面だけを表示用に別途取得しました。撮影情報は[manifest](docs/screenshots/chat-manifest.json)に記録しています。

## 全体の構成

```mermaid
flowchart TB
  CHAT["Chat UI"] --> DAEMON["共有daemon：相談・承認・進捗・結果"]
  RUNS["CLI runs"] --> DAEMON
  AGENTS["Codex / Claude Code / pi / OpenCode"] --> MCP["stdio MCP bridge"]
  MCP --> DAEMON
  SINGLE["CLI run / improve"] --> EXEC["共通executor：実行先を選択"]
  DAEMON --> EXEC
  EXEC --> LOCAL["ホスト上の調査プロセス"]
  EXEC --> VM["OpenShell MicroVM：Codex / pi"]
  LOCAL --> SOURCE["公開HTML / agent-browser"]
  VM --> SOURCE
  SOURCE --> RESULT["詳細・引用・条件を検証して回答を保存"]
  RESULT --> DAEMON
  DAEMON -->|SSEで状態更新| CHAT
```

Chat・CLIの`runs`・MCPは同じ相談を操作し、単発の`run`はexecutorを直接使います。Chat/APIの制御と表示用プレビューはホスト、調査プロセスは選んだlocalまたはMicroVMで動きます。localへ暗黙にfallbackしません。図解とMarkdownは保存された回答を整形した表示です。

詳細な境界、Auto/Approvalの状態遷移、1回の調査の流れ、コード配置は[構成ガイド](docs/product-guide.md#architecture)を参照してください。

## 1. キーなしでChatを体験する

必要なものはNode.js 22.13以降とnpmです。リポジトリのディレクトリで実行します。

```sh
npm ci
npm run build
npm run chat -- --port 4311
# ブラウザで http://127.0.0.1:4311/chat を開く
```

左側で「一日のお出かけ」「これからの暮らし」「根拠から選ぶ」を選び、「保存済み実測で体験」のまま相談を始めます。保存済みの公開サイト調査を再生するため、APIキー・モデルへのログイン・OpenShellは不要です。新しい質問に対する推論ではありません。条件を変えるときは「実調査」を選びます。

| 進め方 | 動作 |
| --- | --- |
| Approval | 調査前に推奨案と選択肢を表示。「この選択で進む」を押すまで実調査を始めません。調査後に未確認が残ると、受領・追加調査・同一候補のURL追加を選べます |
| Auto | 推奨方針をruntimeが選び、承認待ちを作りません。未確認は未確認と明記して部分回答を返します |

回答後は入力欄を折り畳みます。「条件を変えて、もう一度相談する」から再度開けます。上部の「取得リンク」から出典一覧へ移動できます。本文は保存済みの取得記録です。写真は掲載元の公開画像、Web画面はagent-browserによる実際のキャプチャで、調査本文とは別の取得日時を表示します。表示用の取得はローカルChat側で行い、調査の判断や引用を更新しません。取得できない画像・画面は代替の写真で埋めません。

従来のチーム会話型Workbenchは `http://127.0.0.1:4311/`。単独で試す場合は `npm run web`（既定ポート4310）です。Workbenchの体験モードは旅行・暮らしの架空テンプレートで、Chatの保存済み実測とは異なります。

終了は起動したターミナルでCtrl+C。同じ保存先を使うdaemonは1つにし、ブラウザ・CLI・MCPで共有してください。Chat/APIはloopback専用です。

## 2. 環境変数を設定する

保存済み実測の再生には `.env` は不要です。実調査で追加設定が必要なら、既存ファイルを上書きせず作成します。

```sh
test -e .env || cp .env.example .env
# .envをローカルのエディタで編集する
```

CLIは作業ディレクトリの `.env` を読みます。既にプロセスへ設定された環境変数を優先します。値を変更したらdaemonを再起動してください。`.env`、認証ファイル、キーの内容をチャット・Git・コマンド引数へ貼り付けないでください。[.env.example](.env.example)には空値と設定例だけを置いています。

### 共通設定

| 変数 | 既定値 | 用途 |
| --- | --- | --- |
| `RUNTIME_AGENT` | `codex` | `codex` / `claude-code` / `pi-openrouter` / `opencode` |
| `RUNTIME_EXECUTOR` | `local` | `local`はホストプロセス、`openshell`は設定済みsandbox。未接続時にlocalへ自動切替しません |
| `RUNTIME_DIR` | `.runtime` | タスク・相談・承認・ページ本文・画像・ログ等の保存先 |
| `HARNESS_URL` | `http://127.0.0.1:4310` | `runs` CLI / MCP bridgeの接続先daemon。このREADMEのChat例は4311なので、接続先を4311へ設定するか`--endpoint` / `--url`を明示 |
| `TRUSTED_URLS_FILE` | `RUNTIME_DIR/trusted-urls.json` | 実行時のtrusted URL台帳。未作成なら同梱台帳を期限確認して利用 |
| `AGENT_BROWSER_EXECUTABLE_PATH` | agent-browserのブラウザ | 既存Chrome/Chromiumを使う場合の実行ファイルの絶対パス |

### エンジン別設定

| 変数 | 必要な場合・意味 |
| --- | --- |
| `CODEX_BIN` | Codex CLIのパス。未指定はPATH上の`codex` |
| `CODEX_MODEL` | `codex-doctor`で利用可能なモデルを指定。未指定はアカウントの既定モデル |
| `CLAUDE_BIN` | Claude Code CLIのパス。未指定はPATH上の`claude` |
| `CLAUDE_MODEL` | 実装が対応する`claude-sonnet-5-5`（既定）または`claude-haiku-5-5`。利用できる契約・CLIが必要 |
| `OPENROUTER_API_KEY` | pi/OpenRouterでのみ必要な秘密値。Codex・Claudeのサブスク認証とは別 |
| `OPENROUTER_MODEL` | 現在のカタログに存在する無料・全料金ゼロ・ツール対応モデル。未指定は条件を満たすモデルを選択 |
| `OPENCODE_BIN` | 既存OpenCodeの実行パス。検証構成の既定値は`/private/tmp/strata-opencode/node_modules/.bin/opencode`。別環境では明示設定 |
| `OPENCODE_MODEL` | 既定は`strata-colab/qwen3.8-flash-next-iq2_xs`。既存Strataのモデル一覧に一致する必要あり |
| `STRATA_BASE_URL` | StrataのOpenAI互換endpoint。未指定は管理接続、なければ`http://127.0.0.1:18081/v1` |
| `STRATA_KEY_FILE` | Strataキーの絶対パス。未指定は管理接続、なければ`/private/tmp/strata-colab-api-key`。Git管理外に置く |
| `STRATA_API_KEY` | キーファイルの代わりに環境から渡す秘密値。指定時は`STRATA_KEY_FILE`より優先 |

CodexはChatGPTログイン、Claude Codeは自身のサブスクログインを使います。この接続でOpenAI / Anthropic APIキーを代用しません。モデル名は実装・実測時点の対応名で、契約や提供状況により使用できない場合は停止します。pi/OpenRouterは無料枠切れでも有料モデルへfallbackしません。

## 3. ローカルで実調査する

利用する公式エージェントCLIを別途導入・ログインしてください。Codexの場合：

```sh
codex login
npm run browser:install
npm start -- codex-doctor
RUNTIME_EXECUTOR=local RUNTIME_AGENT=codex npm run chat -- --port 4311
```

Chatで「実調査」を選び、質問と公開URLを入力します。`AGENT_BROWSER_EXECUTABLE_PATH`で既存Chromeを指定するならブラウザのダウンロードを省略できます。実調査はモデルの利用枠と外部サイト通信を使い、数分かかる場合があります。localはMicroVM隔離ではありません。

CLIから直接調べる例：

```sh
npm start -- run 'この本の書名・税込価格・ISBNを引用つきで教えて' \
  --agent codex --url https://books.rakuten.co.jp/rb/18577690/ \
  --mode auto --json

npm start -- run-file examples/recruit-day-out.json --mode approval --json
npm start -- run-file examples/recruit-life-plan.json --mode auto --json

# 既存の未達を診断・追加調査。条件を満たせなければ部分回答を保持
npm start -- improve TASK_ID --mode auto --iterations 1 --timeout 180 --json
npm start -- show TASK_ID --json
```

別のエンジンを使う場合：

```sh
npm start -- claude-doctor
npm start -- run-file examples/recruit-day-out.json \
  --agent claude-code --model claude-sonnet-5-5 --mode auto --json
npm start -- models --agent pi-openrouter
npm start -- quota
npm start -- run-file examples/recruit-day-out.json --agent pi-openrouter --mode auto --json
npm start -- doctor --agent opencode
npm start -- run-file examples/recruit-day-out.json --agent opencode --mode auto --json
```

通常のOpenCode調査は接続済みStrataを使います。元の会話へattachせず独立したセッションを作り、調査の開始や接続失敗だけでGPUの新規割当・再起動はしません。明示的な起動管理は次の`strata`コマンドを使います。詳しくは[エンジンと追加調査](docs/engines-and-depth.md)、[Codex / Strata](docs/codex-strata.md)。

### Strata × Qwen3.8をColabで起動・接続する

参照セッションのL4・IQ2_XS・64K・SSH転送・無操作停止をCLIに組み込みました。Colabの本人認証は別途必要です。`up`は計算ユニットとモデル取得の通信を使います。

```sh
npm run build
npm start -- strata install  # Python 3.12以降。既存CLIはCOLAB_BINで指定可能
npm start -- strata login    # 本人がGoogleへログイン
npm start -- strata plan     # 割当なしで設定確認
npm start -- strata up       # 専用L4を起動・接続。既定30分の無操作停止監視
npm start -- strata probe    # 認証 / SSE / tool call→resultを検証
npm start -- strata chat --port 4311
# 使い終わったらGPU全体の解放を確認
npm start -- strata stop
npm start -- strata status
```

管理接続はGit管理外の`connection.json`からOpenCode adapterへ自動的に渡します。通常の`run --agent opencode`や対話型`strata client pi` / `strata client opencode`は新規GPUを割り当てません。既存endpointだけ使う場合は`strata connect --url ... --key-file ...`を使い、他ツールが所有するColabは停止しません。

**[起動・接続・停止・環境変数の詳細](docs/strata-colab.md)**。OpenCodeの調査はホスト、推論はColabであり、OpenShell隔離とは別です。通信断やホストのスリープ中は停止監視を継続できないため、利用終了時は`stop`と`status`で確認します。

## 4. OpenShell / MicroVMでCodexを実行する

| 調査エンジン | local | OpenShell |
| --- | --- | --- |
| Codex | 対応 | VM内でログインした専用workerを直列で再利用し、実行後stop |
| pi / OpenRouter | 対応 | gateway providerを使い、調査ごとにsandboxを作成 |
| Claude Code / OpenCode | 対応 | 調査プロセスのVM内認証は未対応。MCPクライアントとしての利用は可能 |

Apple Silicon MacのローカルMicroVM手順です。Docker、`e2fsprogs`、OpenShell gateway用とChat用の別ターミナルが必要です。Linux / remote self-host環境は[OpenShell手順](docs/openshell.md)を参照してください。

```sh
# 初回：依存とイメージを準備
brew install e2fsprogs
npm run build
docker build -f infra/openshell/Dockerfile -t web-harness-runtime:local .
docker build -f infra/openshell/Dockerfile.codex -t web-harness-codex:local .
npm run sandbox:local -- setup
npm run sandbox:local -- start
# gatewayはこのターミナルで維持する
```

別ターミナルで初回登録・本人ログインを行います。ホストの認証ファイルをコピーしません。

```sh
npm run sandbox:local -- register
npm run sandbox:local -- codex-setup
npm run sandbox:local -- codex-login
# 公式のdevice-code画面で本人がログイン。コードや認証ファイルを共有しない
npm run sandbox:local -- run-codex chat --port 4311
```

導入済みならgatewayを起動し、最後の`run-codex chat`だけで再利用します。認証済みworkerを再作成しないでください。結果は回収後にVMをstopしますが、認証ディスクは保持します。piを使う場合は `.env` のOpenRouterキーを設定したうえで `npm run sandbox:local -- init-provider` を実行し、`npm run sandbox:local -- run chat --port 4311` を使います。

通常CLIから設定する場合の環境変数：

| 変数 | 用途 |
| --- | --- |
| `OPENSHELL_GATEWAY` | 登録済みgateway名。通常のopenshell executorでは必須 |
| `OPENSHELL_BIN` | OpenShell CLIの絶対パス。未指定はPATH上の`openshell` |
| `OPENSHELL_IMAGE` | pi用イメージ。既定は`web-harness-runtime:local` |
| `OPENSHELL_PROVIDER` | OpenRouter用gateway provider名。既定は`wh-pi-router`。登録済みprovider名と一致させる |
| `OPENSHELL_CODEX_SANDBOX` | Codex専用worker名。既定は`wh-codex` |
| `OPENSHELL_CODEX_IMAGE` | Codex用イメージ。既定は`web-harness-codex:local` |

Chat/APIと承認処理はホスト、調査プロセスはMicroVMです。表示用の画像・Web画面はローカルChat側で取得します。MicroVM内で成功した調査の取得経路は公開HTMLで、ChromiumのDOM取得には未解決の制約があります。直近の再実行ではポリシー適用待ちによる失敗もあり、接続障害を取得成功とは扱いません。[構成・実測・制約](docs/codex-strata.md)、[2モードとVM運用](docs/runtime-modes.md)。

## 5. daemonをCLI / MCPから操作する

Chatを先に起動しておきます。`runs`は相談IDを返し、同じ相談がChatの履歴にも出ます。

```sh
npm start -- runs start 'この本の税込価格と直筆サイン付きを確認して' \
  --url https://books.rakuten.co.jp/rb/18577690/ \
  --agent codex --mode approval --confirm-live --endpoint http://127.0.0.1:4311
npm start -- runs list --endpoint http://127.0.0.1:4311
npm start -- runs get RUN_ID --endpoint http://127.0.0.1:4311
# getのgate.id / revision / choices[].idを指定
npm start -- runs decide RUN_ID --gate GATE_ID --revision 1 --choice balance \
  --endpoint http://127.0.0.1:4311
npm start -- runs cancel RUN_ID --endpoint http://127.0.0.1:4311

# エージェント用設定を生成する。既存のユーザー設定は変更しない
npm start -- clients --url http://127.0.0.1:4311
```

`.runtime/clients/`にCodex / Claude Code / pi / OpenCode用設定ができます。生成された絶対パスを各クライアント設定へ組み込みます。MCPサーバーは `node /absolute/path/to/repository/dist/cli.js mcp --url http://127.0.0.1:4311` のstdio bridgeです。MCPのstdoutを壊さないよう、クライアントからは`npm start`ではなくNodeを直接起動します。

主なツールは `harness_start` / `harness_get` / `harness_decide` / `harness_cancel`。Approvalの選択は返されたgateとrevisionを使います。MCPクライアントを閉じてもdaemon側の調査は続きます。Chat / CLI / MCPの設定例、HTTP進捗配信、Docker・SSH tunnelでの利用は[詳細usage](docs/usage.md)を参照してください。

配布CLIの作成は `npm run package:cli`。`.runtime/releases/`へtarballを生成し、必要ファイルと秘密ファイルの非混入を検査します。別環境では依存・各エージェントのログイン・daemonの起動が別途必要です。

## 6. trusted URL・自己改善・評価

トップや一覧が開くだけでは取得成功にしません。個別対象の本文、文字品質、領域別の必須項目を確認してtrustedへ登録します。台帳はL0〜L4の情報量分類と有効期限を持ちます。詳細を取得できたことと、希望条件を満たすことは別です。

```sh
npm start -- trusted list --all
npm start -- trusted verify --family rakuten --parallel 2 --timeout 75
npm start -- trusted run '温泉とアクセスを重視して比較して' --source rakuten-travel
npm start -- run-file examples/recruit-day-out.json --self-improve --mode auto --json
npm start -- benchmark check
npm start -- feedback add TASK_ID --rating 4 --helpful yes
```

未達が残れば、同じ対象の子ページ・描画・引用を追加確認します。条件を勝手に変更せず、予算・回数の上限で止めます。未達ゼロを保証する機能ではありません。外部A2A標準の互換実装ではなく、内部メッセージによる割当・レビューです。口コミは店舗等への評判、feedbackは回答への評価として分けます。凍結ベンチマークは暫定ラベルであり、自由文全体の意味的正しさを保証しません。

- [trusted URLの仕様](docs/trusted-urls.md)
- [自己改善ループ](docs/self-improvement.md)
- [正解ラベル・口コミ・回答評価](docs/semantic-quality.md)
- [実回答・時間・費用・現在の制約](docs/delivery-results.md)
- [Recruit / 楽天の実測](docs/codex-family-results.md)
- [3ペルソナの一日遊び結果](docs/day-out-results.md)

## 7. 保存先と安全な共有

`.runtime/`にはページ本文、会話、承認、画像、ログ、VM設定や認証関連の状態が入ります。実際の利用では相談内容に個人情報が含まれ得るため、ディレクトリ全体を共有しないでください。`.env`、各エージェントの認証、鍵・証明書、DB、VMディスク、生成パッケージ・大きな成果物もGitへ入れません。`.gitignore`とDocker contextのallowlistで除外しています。

`docs/evidence/`は公開URLを調べた検証例です。ローカルユーザー名を含むパスは匿名化しています。時間・トークン・費用はその当時の実測で、再生時の費用ではありません。サブスクの追加API課金0を、VM/GPUや契約料金も含む総実費0とは扱いません。

共有前に `npm run release:check` を実行してください。追跡対象の秘密ファイル名、既知の認証情報パターン、個人ホームの絶対パス、1MiBを超えるファイルを検査します。実行ログやスクリーンショットの共有内容は別途確認が必要です。サイトのCAPTCHA・ログイン・アクセス制限を回避しません。

## 8. 検証と困ったとき

```sh
npm run check
npm test
npm run build
npm run release:check
npm run test:chat
UI_TEST_PORT=4326 npm run test:ui
```

ブラウザ試験は既存Chrome/Chromiumを検出します。なければ `npx playwright install chromium`、独自の場所なら`PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH`を設定します。結果はGit管理外の `.runtime/chat-qa/` と `.runtime/ui-qa/`。CIでは実アカウント・実キーを使いません。

| 状態 | 確認すること |
| --- | --- |
| ポートが使用中 | 既存daemonを利用するか`--port`と`HARNESS_URL`を揃えて変更。無関係なプロセスを停止しない |
| 認証・モデルが見つからない | 対象エージェントのdoctorとログイン状態・モデル一覧を確認。VMとホストの認証は別 |
| OpenRouterの無料枠切れ | `npm start -- quota`で返された回復時刻を確認。有料へ切替しない |
| `needs_input` | Approvalの選択待ち。Chatで選ぶか`runs get`のgateを`runs decide`へ渡す |
| ページ・画像・Web画面が取れない | 取得不可を確認し、保存本文または掲載元を開く。制限画面を確認済み情報として扱わない |
| daemon再起動で`interrupted` | 処理は自動再送しない。保存結果を確認して新しい調査を開始する |

単発調査の終了コードは成功0、部分回答2、失敗・時間切れ1、中断130。`retry`は新規調査で、元会話の途中再開ではありません。対象範囲と未検証項目は各実測文書に記載しています。

参照：[agent-browser](https://github.com/vercel-labs/agent-browser)、[pi](https://github.com/badlogic/pi-mono)、[NVIDIA OpenShell](https://github.com/NVIDIA/OpenShell)。UIはRecruit／楽天の非公式ローカル実装で、各社が提供・保証するサービスではありません。
