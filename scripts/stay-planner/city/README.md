# 実寸の街を歩く

[東海を歩く](../../../docs/tokai-city.html) はブラウザ用の地理データを同梱する。HTML を直接開く場合も隣の city-data ディレクトリを残す。WebGL 2 と DecompressionStream が必要。初回表示や移動に Google Maps の API キー、公開タイルサーバー、ネットワークは不要。「現地を見比べる」のみオンラインで、プレイヤーの座標と視線方位を Google Maps に渡す。近隣での画像提供や向きの一致は保証できない。Google の地図やパノラマは同梱していない。

|入口|対象|範囲|建物データ|外壁画像付き|
|---|---|---|---:|---:|
|#art / #osu|白川公園から大須までの連続した区画|904 × 1,106 m|2,611|341|
|#east|東山動植物園正門付近|604 × 530 m|436|0|
|#lake|弁天島海浜公園付近|980 × 672 m|208|0|

WASD または矢印キーで移動、Shift で加速。タッチは左下のパッドで移動。ドラッグで視線、ホイールで距離を変える。F で地上と上空、H で表示切替、P で風景の保存。ミニマップは北が上。移動先が建物や水面の場合は近くの空き地点を探す。歩行距離はゲーム内の水平移動だけを加算する。旅程の徒歩時間、歩道や横断可否の証明には使えない。

## データの出所と限界

- 国土交通省 Project PLATEAU [3D Tiles と MVT](https://docs.plateauview.mlit.go.jp/datasets/3d-tiles/) 名古屋市 2022 年度（中区 LOD2、千種区 LOD1）、浜松市 2023 年度（旧西区 LOD2）の建築物・道路を加工。名古屋の地表は [PLATEAU-Ortho 2023](https://docs.plateauview.mlit.go.jp/datasets/ortho/) を加工。[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。建物数は抽出したモデルのバッチ内 ID の件数で、区画境界と交差する建物を含む。小さな構造物や一続きの屋根も数える。
- 弁天島の地表は [国土地理院 シームレス空中写真](https://maps.gsi.go.jp/development/ichiran.html)を切り出し加工。湖岸と砂州のマスクは目視で近似した。空・水面・時間帯は演出。天候や日の方角は再現していない。
- 3D Tiles の RTC 中心を復元して地球固定座標から局所座標に変換。東が +X、上が +Y、南が +Z。元データには地面と高さのずれがあるため、各建物の下端を平地に合わせて 1/32 m 単位で格納した。これは格納の分解能で、測量精度ではない。異なる年度の地物や空中写真にはずれがある。丘の起伏や建物の内部は未収録。
- 「地図情報」で補完を解除できる。通常は植生色から樹木を推定し、外壁画像が欠ける建物には汎用素材を使う。店舗、通行人、門、噴水、高架、鳥居、路面の材質などの細部は表現上の補完。看板や店舗の営業を保証するものではない。補完を切ると大須の屋根は元モデルの閉じた形状に戻るため、上空から確認する。地表の着色や空・水面の演出は残る。
- [名古屋市の科学館紹介](https://www.city.nagoya.jp/kankou/kankouinfo/1013766/1013767/1013790/1013806.html)にある球体の直径 39.2 m、地上約 11 m を反映。[大須のアーケード施工事例](https://www.fujitaka-arcade.jp/kantou/ousu.htm)と[各地点の参考資料](../world/references.js)を参照。通路の高さと柱間隔は推定。
- Three.js のライセンスは view.js 冒頭。旅人や空は既存の創作の島と共通。

## 再生成と検証

リポジトリのルートで npm ci 後、通常の変更は次のコマンドで反映する。

```sh
node scripts/stay-planner/generate.mjs --portable
node scripts/stay-planner/city/build.mjs --check
node scripts/stay-planner/city/check.mjs
node scripts/stay-planner/city/check.mjs --portable
```

配布用は .runtime/city/Tokai.html の一枚で動く。旅程の .runtime/days/itinerary.html も渡すときは相対位置を保つ。check.mjs は Playwright の Chromium または CHROME_PATH の Chrome を使い、外部通信を禁止して歩行と画像保存を検査する。

地理データを再取得するときだけ `node scripts/stay-planner/city/prepare.mjs --download` を実行し、上の生成を再実行する。sources.mjs は対象自治体、範囲、データ版を固定し .runtime/city に原本をキャッシュする。更新時は境界、建物数、屋根の特定条件、撮影地点のスクリーンショットを確認する。日常のビルドと CI では配信サーバーにアクセスしない。

## 追加した補完素材

OpenAI ImageGen で作成した架空の素材を cwebp で圧縮。樹木と壁面は 1024 px 品質 86、店舗は 1280 px 品質 88 の正方形。次の生成指示を使用した。

### facades.webp

Generate a square physically based architecture texture atlas for a Japanese contemporary city simulation. Orthographic photographic facades shot perfectly straight on with zero perspective, no tilt. FOUR touching equal quadrants 2 by 2, NO spaces, NO margins, no edge borders. Each quadrant tile is square and depicts exactly 3 stories by 3 bays of one specific Japanese building, flat edge-to-edge facade. Upper left: silvery Japanese office glass curtain wall, reflective tinted sky blue windows with silver frames, narrow concrete bands. Upper right: aged ivory glazed ceramic tiled lowrise Japanese mansion apartments with balconies air conditioner grilles curtains sliding glass. Bottom left: understated older utilitarian grey concrete facade with ventilation grilles narrow metal windows and rain pipes. Bottom right: Japanese dark charcoal residential building with staggered balconies and wooden accents. All seamless repeating units, absolutely no roofs, no sky, no pavement, no foliage, no people, no signage, no text, no logos, strictly elevation views. Highly photorealistic crisp urban Japanese game environment albedo assets, diffuse white natural light, clean shadows and realistic fine material contrast.

### trees.webp

A game foliage texture cutout atlas, square 2 by 2 layout of four individual fully isolated photorealistic dense Japanese park tree canopies WITH light brown branching trunks down to ground level, each centered in a separate quadrant, 5% clear transparent margins around EACH complete tree, no overlap. Each tree whole visible silhouette, irregular edges fine leaves. Upper left spreading Japanese green zelkova, upper right dense dark blue-green evergreen camphor tree, bottom left golden yellow ginkgo, bottom right warm rust Japanese autumn maple. Photographic detail, sunlit foliage with internal shadow, soft neutral light from above, vivid high quality 3D game material. No ground, no cast shadow, NO people, no text, transparent background.

### shops.webp

Create a square texture atlas for use as 3D game material. A strict grid of 2 columns 4 rows, eight independent orthographic street-level elevation photographs of charming different little Japanese shopping arcade shops with open glass displays. Each tile twice as wide as tall. Each row exactly one story, head-on flat elevation full-bleed wall texture, with row top flush to underside of eaves and row bottom flush to shop threshold. Contents must be clear and inviting, contrast and detail, warm glowing lighting. Top row left Japanese paper lanterns and wooden sweet shop with neat pastries, top right Japanese cafe with lush plants. 2nd row Japanese pottery store and vintage camera shop. 3rd row quiet timber tea house and boutique shop with fabric bags. Bottom row Japanese flower shop with tons of potted flowers and izakaya with linen noren and red lanterns. Every shop unique and visually distinct. NO pavement, NO roads, NO upper floors, NO sky, NO borders or gutters, NO external context, NO cars, NO people, NO text words numbers letters logos or visible signs. Textures for a fictional urban game scene. Perfectly straight on. Full bleed square canvas.
