# Vehicle3D runtime

前回の `gpt-6.2-astra` → Blender → 図面・走行デモを再現するコードと、公式の複数画像から形状を復元・検証する自律ループです。既存のRecruit/楽天調査やChatのURL権限は変更しません。実行入口は `npm run vehicle3d -- ...` の別コマンドです。ChatやMCPからこのコマンドを直接呼ぶ接続は未実装です。

## セットアップ

Python 3.13とBlender 4.5.3で実行確認しています。Python依存は専用環境に入れてください。Blenderやモデル・写真の常設ダウンロードはスクリプト側で行いません。

```sh
python3.13 -m venv .venv
.venv/bin/pip install -r scripts/vehicle3d/requirements.txt
VEHICLE3D_PYTHON=.venv/bin/python npm run vehicle3d -- \
  --config examples/vehicle3d/kicks.json \
  --blender /Applications/Blender.app/Contents/MacOS/Blender \
  --output .runtime/vehicle3d/my-run
```

初回は日産公式360°マニフェスト、諸元PDF、36方向のJPEGと元の小画像を取得します。ネットワークとBlenderを使わないユニットテストは次で実行できます。

```sh
.venv/bin/python -m unittest discover -s scripts/vehicle3d -p 'test_*.py'
```

取得後は同じ `--cache-dir` と `--offline` で再実行可能です。`--output` は毎回新しいフォルダを指定します。既存の実行ログがあれば停止します。終了コード0は現在の実レンダーPSNR・SSIM・元画像一致・寸法拘束ゲートの通過、2は候補をデバッグ用に保存したが画像一致または寸法に未達あり、1は実行失敗です。**0でも実車精度の認証ではありません。**

## 自律実行する内容

1. 取得物のURL・SHA-256・バイト数・network/offline区分を記録。
2. 前回の生成コードを再実行し、改善前の実メッシュを作成。
3. 復元用12方向だけで白背景から輪郭を抽出し、推定アフィンカメラを枠合わせ。
4. 96・160・224格子のvisual hullを削り込み、Marching Cubesで実際の三角形メッシュ化。境界に接する復元は棄却し、Taubin型の平滑化を適用。
5. 選択用12方向でIoUを計測。改善前より0.01以上、現採用案より0.001超改善するときだけ採用。
6. 採用後に初めて、復元・カメラ校正・格子選択に使わなかった最終12方向を評価。色は復元用写真だけから、可視性・面法線を考慮して頂点に融合。
7. 最終12方向への簡易再投影は参考診断とし、モデルをBlenderで39枚実レンダリング。参照で固定した車体ROIと元画像のPSNR・SSIM、寸法拘束の残差を最終検査。閾値はこの試作用のポリシー値で、精密設計や人間の知覚品質の規格ではありません。
8. Blender/GLB/STL・画像・PSNR/SSIM中心の比較HTML・差分画像・イベントログ・JSONを保存。輪郭だけが改善しても最終採用しない。

最終12方向も同じ公式360°画像系列です。実物を別条件で撮影した独立計測ではありません。写真の色・照明と幾何形状の正しさは区別します。面・内部機構・材質・公差・強度は検証していません。

カメラは写真測量で較正した透視カメラではなく、未知の切り出しを補正するアフィン推定です。車体寸法で座標系を正規化するときはカメラにも逆変換し、投影を変えません。改善前も同じ変換でスコアが不変であることを確認します。全幅はミラーを含めず、中央車体帯（|x|<1m、z=0.65〜1.1m）の幅を使う代理定義です。**その残差が小さいことは寸法拘束の成立であり、実車に対する誤差の独立検証ではありません。**

## 前回の図面・走行デモも再現する

`VEHICLE3D_OUT` に保存先を指定して、以下を順に実行します。これは前回の手続き型93部品モデルに対するデモです。画像から復元した車体に内部機構や可動部品を認識して組み込む処理ではありません。

```sh
export VEHICLE3D_OUT=.runtime/vehicle3d/legacy
blender --background --factory-startup --python-exit-code 1 --python scripts/vehicle3d/build_scene.py
.venv/bin/python scripts/vehicle3d/simulate.py
blender --background --factory-startup --python-exit-code 1 --python scripts/vehicle3d/animate_scene.py
blender --background --factory-startup --python-exit-code 1 --python scripts/vehicle3d/export_dxf.py
.venv/bin/python scripts/vehicle3d/make_drawing.py
blender --background --factory-startup --python-exit-code 1 --python scripts/vehicle3d/check_animation.py
.venv/bin/python scripts/vehicle3d/verify_outputs.py
```

93部品モデルの寸法と運動学的走行条件は前回の仮定値を保っています。新しい日本仕様プロファイルの諸元とは区別してください。GIFは俯瞰の2D可視化、`driving.blend` は操舵と車輪回転を含む3Dアニメーションです。図面は概略三面図であり、製造図ではありません。RCバギーや直列6気筒エンジンの組立モデルは含みません。

## 保存と公開範囲

生成した `.blend` / `.glb` / `.stl`、格子データ、原寸写真、PDF、実行ログは `.runtime/` に置き、Gitでは追跡しません。前回の `artifacts/` も除外します。PRにはコード・設定・小さなJSONとHTML・縮小画像だけを含めます。`docs/vehicle3d/index.html` は縮小写真と表示用の粗い実メッシュを内包し、外部通信なしで開けます。

`physical_accuracy_certified` は常にfalseです。実車精度の認定へ進むには、カメラの内部・外部パラメータ、独立した実測またはOEM CAD、凹面・下面・内部構造と公差の裏付けが必要です。写真から得られない部品をモデルの生成能力だけで確定しません。

## 既存モデルの画像一致を監査する

```sh
.venv/bin/python scripts/vehicle3d/audit_images.py \
  --run .runtime/vehicle3d/my-run \
  --cache-dir .runtime/vehicle3d/cache \
  --output .runtime/vehicle3d/image-audit \
  --blender /Applications/Blender.app/Contents/MacOS/Blender
```

旧モデル、提示済みモデル、照明なし診断を、最終テスト12方向と元画像用に各13枚レンダリングします。全画面・参照車体の固定ROI・参照前景・前景の和集合についてPSNR/SSIMを併記。主指標は固定ROIで、白背景や共通領域の切り詰めで良く見せません。元画像への枠合わせはターゲットフィットと明記し、独立テストに混ぜません。既存PNGを再集計する `--skip-render` は、元モデルとPNGのハッシュ照合を通った場合だけ使用できます。レンダー後の位置合わせ・色補正は行いません。

アフィン行列は実メッシュ座標へ適用します。BlenderオブジェクトのLRS分解でshearが落ちることを避け、実際の頂点の投影で0.01px以内の一致を検査します。物理カメラの較正ではなく、既存の推定投影の再現です。参照写真の照明と異なることも誤差に残し、照明なし診断を別表示して原因を切り分けます。


## 写真投影による改善runtime

固定した車体ROIで SSIM 0.95 以上、PSNR 21 dB 以上を目標にします。鑑賞用と性能検証用は別ファイルです。Blenderで鑑賞する場合は `showcase/projective.blend` を開いてレンダー表示にし、タイムラインの1〜36で公式の方向、37で元画像の方向を選択します。フレームごとにカメラを切り替えます。確認用の画角は全頂点から求め、上下左右の余白を各10%程度以上確保します。採点はこの余白を付ける前の元解像度と画角で実施します。

検証用では毎回3の倍数の12枚を外し、残りの24枚からカメラと形状を推定します。小さな元画像も外観に使用します。評価写真は描画が完了してから開きます。今回、元画像への適合は42.48 dB / 0.997、12方向の集計は25.13 dB / 0.917でした。PSNRは全12方向、SSIMは0方向が達成し、終了コードは2です。鑑賞用の全写真への適合は総合判定に含めません。

既存の取得runtimeが保存したcache（reference.jpg・references/spin-01.jpg〜36.jpg）とローカルBlenderが必要です。追加依存は任意です。SfM・格子復元はCPUとメモリを使用し、機種により十数分以上かかります。M4 Pro/24 GBで実行しました。

```sh
export VEHICLE3D_CPU_ONLY=1
python3.13 -m venv .venv
.venv/bin/pip install -r scripts/vehicle3d/requirements-motion.txt
curl -fL https://huggingface.co/FuryTMP/RIFE_fp32/resolve/main/RIFE_fp32.onnx \
  -o .runtime/vehicle3d/rife.onnx
curl -fL https://download.pytorch.org/models/raft_large_C_T_SKHT_V2-ff5fadd5.pth \
  -o .runtime/vehicle3d/raft.pth
.venv/bin/python scripts/vehicle3d/multiscale.py --cache-dir .runtime/vehicle3d/cache
.venv/bin/python scripts/vehicle3d/refine_photometric.py \
  --cache-dir .runtime/vehicle3d/cache \
  --output .runtime/vehicle3d/photometric-replay \
  --blender /path/to/Blender --stereo --rife .runtime/vehicle3d/rife.onnx \
  --raft .runtime/vehicle3d/raft.pth --high-res
# 上の実行で全画像が生成され、画質未達で終了コード2になった場合も実行可能
.venv/bin/python scripts/vehicle3d/part_study.py \
  --cache-dir .runtime/vehicle3d/cache \
  --render .runtime/vehicle3d/photometric-replay/render \
  --stereo .runtime/vehicle3d/photometric-replay/stereo \
  --output .runtime/vehicle3d/parts \
  --rife .runtime/vehicle3d/rife.onnx --blender /path/to/Blender
# 車輪位置の推定後、24方向のカメラ、表面奥行き、窓の2層の試作を再計算
.venv/bin/python scripts/vehicle3d/orbit_study.py \
  --cache-dir .runtime/vehicle3d/cache \
  --render .runtime/vehicle3d/parts/render \
  --stereo .runtime/vehicle3d/parts/stereo \
  --output .runtime/vehicle3d/orbit \
  --raft .runtime/vehicle3d/raft.pth --blender /path/to/Blender
# 既存のorbitがある場合はここから実行可能。出力先は新規ディレクトリ
.venv/bin/python scripts/vehicle3d/cpu_study.py \
  --cache-dir .runtime/vehicle3d/cache \
  --render .runtime/vehicle3d/orbit/render \
  --stereo .runtime/vehicle3d/orbit/stereo \
  --output .runtime/vehicle3d/cpu \
  --blender /path/to/Blender
# 固定色の車体を独立に採点（未達なら終了コード2）
.venv/bin/python scripts/vehicle3d/audit_baked.py \
  --cache-dir .runtime/vehicle3d/cache \
  --output .runtime/vehicle3d/cpu --blender /path/to/Blender
# 既存レンダーの再計測のみ（未達なら終了コード2）
.venv/bin/python scripts/vehicle3d/refine_photometric.py \
  --cache-dir .runtime/vehicle3d/cache \
  --evaluate-only .runtime/vehicle3d/cpu/render
# 鑑賞用は全36方向と指定写真を使用。検証用を上書きせず別の場所に保存
.venv/bin/python scripts/vehicle3d/build_showcase.py \
  --cache-dir .runtime/vehicle3d/cache \
  --validation .runtime/vehicle3d/photometric-replay/render \
  --output .runtime/vehicle3d/photometric-replay/showcase \
  --blender /path/to/Blender
# 小さい資料だけを生成
.venv/bin/python scripts/vehicle3d/publish_refinement.py \
  --cache-dir .runtime/vehicle3d/cache \
  --render .runtime/vehicle3d/cpu/render \
  --stereo .runtime/vehicle3d/cpu/stereo \
  --showcase .runtime/vehicle3d/photometric-replay/showcase \
  --ssim-dir .runtime/vehicle3d/photometric-replay/overlays
```

`part_study.py` は追跡補正まで完了した出力を読み込み、新しいディレクトリに保存します。学習用20方向から車輪中心40点を求め、ホイールベース2.655 mを仮定してカメラ姿勢と車輪位置を同時に推定します。輪郭から復元した立体の奥行き、車輪面、窓6枚の範囲で探索した奥行きを中間視点の合成に使います。評価に使うカメラ・投影面は固定です。参照写真と採点範囲が前回と一致することを検査し、方向別の差を表示します。1方向でも未達なら終了コード2です。

- `parts/render/projective.blend` が検証用です。フレーム21などに合わせてレンダー表示にします。
- `parts/render/components.blend` は位置関係を確認するための簡略形状です。車体表面、タイヤ、写真を貼ったホイール面、窓の位置を確認できます。室内の形状やガラスの反射と透過は分離できていません。
- `parts/render/component-rig.json` に学習画像の番号・ハッシュ、推定値、車輪の再投影誤差を記録します。`parts/stereo/cabin-*.npz` は合成時の奥行きと信頼度です。

`orbit_study.py` は上記の `parts` を入力として、学習24方向の写真に含まれる対応点と車輪中心の制約でカメラを再推定します。前後4方向を使った三角測量と、視差から求めた奥行きの前後20 cmの探索で車体表面を補正します。検証用の投影面・カメラと採点範囲は前段と同じです。開発時に評価した分割を繰り返し使用しています。評価用の12枚は合成には使いません。

- この段階の採点ファイルは `orbit/render/projective.blend` です。部品配置用の `orbit/render/components.blend` は学習24方向の立体を使います。確認用のカメラは1〜36が公式の方向で、37が元画像の方向です。
- `orbit/render/component-rig.json` の `orbit_fit` に対応点数、カメラ仰角、車輪の再投影誤差、学習写真のハッシュを保存します。元の20方向の推定値は初期値として残します。
- `orbit/stereo/surface-*.npz` は奥行き、領域左上、投影位置補正量を保持します。`glass-*.npz` は試作した2層の深度・反射・透過と有効範囲です。`glass-*.png` は試作用で、Blenderの投影素材から独立しています。投影前の比較結果は `stereo-metrics.json` の `glass_trial` に記録します。
- 4段階とも画質未達なら終了コード2になります。各段階で比較結果が保存されたことを確認してから次のコマンドへ進みます。出力先は毎回新しく指定します。

### CPUでの追加最適化

今回の実行には保存済みの `orbit` 出力を使用しました。前段で生成した深度と投影画像にはRAFTとRIFEの推定が含まれます。`cpu_study.py` はOpenCVのOpenCLを無効にし、NumPy、SciPy、OpenCVとBlender CyclesのCPU描画を使います。この段階でニューラルネットの推論や重みの読み込みは行いません。前段から作り直す際は上の `VEHICLE3D_CPU_ONLY=1` でRAFTのMetal利用を無効にできます。

1. `cpu_bundle.py` で3方向以上に共通する特徴点を選び、カメラと3D点を同時に調整します。最大15反復で、ロバスト損失が小さくなる更新だけを採用します。`component-rig.json` の `bundle.camera_corrections` は学習番号順に仰角、方位角補正（度）、投影中心の水平・垂直補正（画素）を格納します。
2. `cpu_surface.py` で各光線の奥行きを23 mm、6 mmの刻みで順に探索します。前後4枚を再投影し、角度に対する色変化を1次の調和関数で近似します。遮蔽や繰り返し模様で写真が一致しない領域では補正を弱めます。
3. `cpu_body.py` で24方向の輪郭の符号付き距離から12 mm間隔の格子を切り出し、車輪開口部と床下を推定します。各ホイールは26個の同心円で奥行きを求めます。格子間隔は寸法精度を示す値ではありません。
4. `cpu_mesh.py` は各頂点から見えやすい5方向を選び、法線方向の色の一致度から位置を調整します。三角形の向きが反転する場合や元の面に投影した面積が25%未満になる場合は、その周辺の変位を弱めます。12回で解消しなければ停止します。書き出し時に `mesh_topology.py` で座標が同一の頂点を統合し、退化した面を除きます。残る全辺に2枚の三角形が反対向きに接することも検査します。`component-rig.json` の頂点数と面数は統合前の格子復元時の値です。
5. `cpu_capture.py` は前後の仰角の変化が逆向きで両側とも0.5度を超える地点を検出します。両側から1ステップ外挿した平均を使い、推定した奥行きで投影を補正します。側窓は反射と奥の室内が混ざるため、学習写真で推定した窓の範囲で補正を弱めます。さらに学習24枚に共通するJPEG量子化表と色差サンプリングを使い、鮮鋭度を変えた3通りの推定を平均して元の予測と半分ずつ合成します。対象は投影素材だけです。
6. `cpu/render/projective.blend` が正式採点用です。前段と同じ投影面と採点カメラで、フィルター幅を0.30、ディザを0にしました。`cpu/control/render` で比較用に幅0.65と既定ディザでも再描画します。投影用の画像は2条件で共通です。
7. `cpu/render/bodywork.blend` は頂点色を持つ車体と車輪を自由な角度から確認できます。`components.blend` は部品配置用です。いずれも採点用ファイルとは別に保存しています。ボンネットや窓の色ににじみがあり、内装・反射・床下の正確さは未検証です。

固定色モデルは `audit_baked.py` で同じ12方向から描画します。調整後の学習カメラから推定した透視カメラを使用し、車体の頂点色・ホイールの模様・照明は固定します。OpenCVの画素中心からBlenderの画面端基準に移すため、投影中心に0.5画素を足します。写真の明暗を二重に付けないよう、車体とホイールは発光シェーダーに固定色を渡し、タイヤには拡散・鏡面反射を残します。床の1 cm間隔の点を学習24方向へ投影し、下記の方法で接地影を作りました。`contact-shadow.png` は車体に対して固定し、Blenderファイルにも格納します。`cpu/baked/metrics.json` が別計測の結果です。公開時に3Dファイル、カメラ、出力画像のハッシュと参照写真・採点範囲の一致を確認します。

### 床、窓とミラーの推定

- `studio_floor.py` は学習写真を16枚と8枚に分け、組み合わせを3回変えて、床の見える範囲で明度の平均絶対誤差を測ります。車軸から320〜345 mmを5 mm刻みで調べ、最小値の前後2 mmを1 mm刻みで再探索します。各高さで56、65、74パーセンタイルを試します。今回選んだ329 mm、65パーセンタイルで24枚から影を作り直し、固定色の床にも使います。タイヤ底部が少し床に埋まる近似です。投影時は円柱で手前と奥のタイヤの遮蔽を判定します。
- `cabin_rays.py` は前席付近を6平面で囲み、入射窓、車内30点、出射窓を通る方向の明度を疎行列で推定します。学習写真を12枚ずつ入れ替えたときの平均絶対誤差が最小値から明度1以内で、最も粗い格子を使います。室内の実測形状ではありません。床と窓の候補値は `component-rig.json` の `bundle.floor_fit` と `bundle.cabin_fit` に記録します。学習24方向から推定済みのカメラと車体形状は各分割で共有します。
- `mirror_hull.py` は学習写真の暗い領域と左右対称性を使い、3 mm間隔の格子からミラーを復元します。近い角度の学習写真を重ねます。窓越しの明度補正とこのミラーは写真投影だけに適用します。

### 輪郭の欠けと反対側の写真の扱い

`perimeter.py` は明るい輪郭付近の光線に沿って9.45〜14.85 mの361点を調べ、各点を学習24方向に投影します。各写真のRGB最小値を調べ、24枚の最大値が最も低い奥行きを選びます。全方向で背景の白が写りにくい位置を求める近似です。色は両隣の写真から求めます。バンパー下では反対側の角や床を拾わないように高さと左右の位置を制限します。アルファの生成、参照前景、ROI、採点カメラは変えていません。

正面・背面から20度以内で反対側との仰角差が小さい場合、反対側の写真を左右対称な車体に投影します。フロントガラス内では車体中央付近に前席のヘッドレストを近似する平面を置きます。元画像との明度や細部の差に応じて補正を弱めます。車内の左右非対称な装備や窓越しの奥行きは一意に特定できません。

`surface-*.npz` に原寸の重み `boundary_weight` を記録します。反対側の写真を使う場合は、入力番号 `opposite_source` と左上（140,70）から幅880、高さ370の重み `opposite_weight` と奥行き `opposite_depth` も保存します。比較ページの生成時にハッシュ、入力番号、重みと奥行きを検査します。条件や探索の範囲はこの撮影系列向けです。

### 手前と奥の側窓を分けて推定する

`side_aperture.py` は学習写真の2・4・5・7・8・20・22・23・25・26番を使います。手前側と奥側のガラスの傾き、支柱、下端、上端の折れ線を計16個のパラメーターで近似します。両方の窓を通る光線と明るく写った部分が一致するように最小二乗法で推定します。ミラーの周囲は当てはめから外します。

学習10枚を交互に5枚ずつに分け、入力と検証を入れ替えます。画素のRGB平均から150を引き、54で割って0〜1に制限した値を通過度の目安に使います。平均絶対誤差が減れば10枚で再推定し、増えた場合や同点なら初期形状を保ちます。初期形状は学習写真を見て設定し、カメラは学習24枚からの推定を共有しています。`component-rig.json` の `bundle.aperture_fit` で採否と数値を確認できます。

横から見た4方向では窓の奥の明るい背景を高さに応じて近似し、22番で見える奥側のミラーを再投影します。隣接する学習写真で支柱とその周辺を補います。撮影時の照明やガラスの物性は未検証です。`surface-*.npz` の `aperture_origin` は補正範囲の左上、`aperture_weight` と `pillar_weight` は合成比、`pillar_source` は支柱の入力番号です。`photometric-panels.html` で重みを比較できます。

### 仰角の折り返しと窓越しの奥行きを推定する

`depth_blend.py` は前後の学習写真から複数の奥行き候補を投影します。各候補で2枚の色差と、それらの平均色と元の推定画像との色差を7×7画素の範囲で求めます。反射の影響を抑えるために色差に対数を使い、誤差が大きいほど重みを指数関数で減らします。色と位置を重み付きで足し合わせ、画像をすべてメモリに保持しないようにしています。

- 仰角の折り返しを `cpu_capture.peak_pitch` が検出すると、屋根・ガラスと車体前後の上部で、車体の奥行きから手前228 mm〜奥396 mmまで12 mm刻みの53候補を比較します。車体から遠い候補にペナルティを与えます。今回は21番で適用しました。
- 側面に近い方向では、手前と奥の窓の形、ミラーの位置からダッシュボードなどが見える範囲を求めます。車体中心からカメラ側を正とする車幅方向に−840 mm〜740 mmまで20 mm刻みの80平面を比較します。左右非対称な車内なので反対側の写真は使いません。
- 斜め前（視線の前後方向の成分が前方から0.60〜0.96）のフロントガラスでは、後方1.74 mから前方約1 mまで18 mm刻みで153平面を調べます。車軸の中点を原点とし、前席のヘッドレスト、ダッシュボード、後席を想定した位置に近い候補を優先します。平均位置は `screen_longitudinal_m`、合成比は `screen_weight`、範囲の左上は `screen_origin` に記録します。
- `surface-*.npz` の `mixture_sources` は隣接する学習写真の番号です。`peak_offset_m` と `dash_lateral_m` は上記候補の加重平均で、測定した寸法ではありません。`peak_weight` と `dash_weight` は合成比です。比較ページを生成するときに入力番号、合成範囲と数値を検査します。

### 反対側の写真から側面の細部を補う

`perimeter.grazing_detail` は、前後の正面から20度以内で反対側の学習写真との仰角差が約3度以内のとき、最後にもう一度側面を再投影します。車体の外側までの奥行きを使い、ドア・下端・側窓周辺の低周波成分の差を55%抑えます。元画像と大きく食い違う部分の重みを下げます。ナンバーなど車体中央の文字には適用しません。床やドア下の隙間に対する既存の合成比に応じて、側面の補正を弱めます。

屋根の上面が片方のカメラにだけ見えると、屋根の縁を重ねたときに二重に見える場合があります。屋根付近の追加補正は両方のカメラが車軸から高さ1.10 m未満と推定された場合に限ります。しきい値はこの車両に合わせた近似です。元の反対側投影に加えた処理で、側面の左右で異なる細部が残ることがあります。

`surface-*.npz` に学習側の番号 `grazing_source`、投影先と学習側の高さ `grazing_heights`、幅880・高さ370の合成比 `grazing_weight` を保存します。部位比較ページの生成時に学習写真の番号、座標系、値の範囲を検査します。

### ドア下の隙間から見える床を推定する

`sill_gap.py` は正面・背面から40度以内の学習写真でドア下端を110か所ずつ調べ、タイヤを除いた暗部と明部の境界が12か所以上ある写真を使います。両側の外縁と底面のうち、画面上で低いほうの縁が床を隠すと仮定しています。元の1本の縁に加え、底面の半幅400〜800 mmを50 mm刻み、外縁との高低差15〜85 mmを5 mm刻みとする135通りを比較します。

学習写真のうち上記の条件を満たした8方向から1方向ずつを外し、残りの方向で選んだ寸法で外した方向の境界位置を予測します。各方向の平均絶対誤差を等しく重み付けし、改善した場合だけ全8方向で推定し直します。カメラと元の下端形状は分割間で共有します。今回の推定値は半幅700 mm、高低差70 mmです。実車の寸法を保証するものではありません。写真投影で正面・背面から20度以内に限り、隙間に推定済みの床と影を描きます。結果は `bundle.gap_fit`、合成範囲の重みは `surface-*.npz` の `gap_weight` で確認できます。

### 斜めの車輪と奥のミラーを再投影する

正面または背面から20度以内では、リムが細く見え、1画素に複数の模様が入ります。`oblique.py` は推定済みの同心円26本から241×241点の格子を作り、1画素あたり3×3点で手前の三角形を選びます。同じ側の近い学習写真2枚を投影し、被覆率を掛けた色を面積平均します。元の予測との明るさの差を弱め、模様の細かな成分を補います。

側面に近い方向（視線の車幅方向成分の絶対値が0.75以上）にも同じ再投影を適用します。元の推定と再投影で、ガウシアンぼかしとの差の絶対値を周囲で平均し、再投影の方が細かな模様が強い場合だけ差に応じて補います。

`mirror_hull.py` は前方から見える奥のミラーについて、車体の奥行きとミラー表面までの距離を比べます。投影面積の1割以上が見えるときに、学習写真側でも車体に隠れる点を除外し、角度が近く暗い外装が写っている画素を重視します。1割のしきい値や外装の色はこの車両と撮影環境向けの仮定です。

`surface-*.npz` には車輪2個の入力番号・範囲左上・補正係数を `rim_sources`、`rim_origins`、`rim_weights` として、ミラーの対応する情報と可視率を `housing_sources`、`housing_origin`、`housing_weight`、`housing_visible` として保存します。比較ページの生成時に、入力が学習用か、座標・重み・可視率が範囲内かを検査します。これらは写真投影用で、固定色の車体形状は変えません。

### 前後の車名プレートを車体メッシュに反映する

`plate_fit.py` は前後のバンパー付近で明るい無彩色の四角形を検出し、車幅中央に置いた長方形の前後位置、高さ、幅、縦寸法、傾きをロバスト最小二乗で推定します。検出が5枚以上あり、各方向を一度ずつ外した四隅の誤差の中央値が2画素未満、最大が4画素未満で、寸法と位置が初期推定の範囲内なら採用候補です。学習写真のカメラは各回で共通です。

外周へ向かうほど変形を弱め、特に前側では後退量を12 mmに制限してから倍率を掛けます。変形後の面積ベクトルの元の法線方向への成分が元の5%を下回る三角形があれば倍率を下げます。`cpu_bake.fit` は車体全体で遮蔽を判定し、動いた頂点と隣接頂点の色を解き直し、動いた頂点にだけ結果を反映します。局所的な色の反復計算で学習PSNRが伸びなければ形状も元に戻します。これは変形後の局所的な内部指標で、変形前後を比較する正式な採点は別に行います。結果は `bundle.plate_fit` に記録します。

### 局所的な変更で届く範囲を検証する

`compare_runs.py` は採点済みの画像について、同じROI内で前回とRGBが異なる画素に重なる11×11画素の窓を抽出します。窓の重複を一度だけ数え、該当する窓をすべて局所SSIM 1と仮定した場合の上限と、ほかの窓で必要な改善分を `revision-bounds.json` と原寸比較画面に出します。実際に変更した画素だけに限定した理論上限です。合成時のマスクや次回の学習には渡しません。

### 改善が鈍ったときの再試行

`cpu_study.py` の中で次の処理が自動で動きます。学習から外した12枚は、再試行の判定にも頂点の調整にも使いません。

1. `cpu_bake.py` は学習24方向から各画素に最も近い三角形を選択し、透視投影を考慮した重心座標を疎行列に記録します。大きな誤差の重みを下げつつ、元の頂点色に近づける項を加え、固定色を10回更新します。
2. 最後の1回のPSNRの伸びが0.1 dB未満なら、ドア下端の推定位置を見直します。低い角度の学習写真2・4・5・7・8番から45か所で暗部と明部の境界を探し、少なくとも3方向で検出した点が全体の60%以上ある場合に限って使います。ここで使うPSNRの対象は、学習画像で車体メッシュが見える画素です。形状によって画素数が変わり、正式な評価値とは異なります。
3. 当初の下端を車軸から154 mm下と仮定しています。高さの差の中央値が上方に15 mmを超えた場合、下端の頂点を移動して固定色をもう一度推定します。再試行の内部PSNRが上がらなければ元の形状と最初の色推定を使います。これらのしきい値は今回の実装で選んだ値です。`render/component-rig.json` の `bundle.colour_fit` で反復ごとのPSNR、再試行と採否、推定した高さを確認できます。
4. 写真投影では `oblique.py` が正面・背面から20度の視点で、同じ側の学習写真2枚を使い、車体表面の奥行きの前後252 mmを7 mm刻みで探索します。10度と20度の車輪は学習写真から推定した26個の同心円の深さを使って投影します。`surface-*.npz` に車輪の入力番号、側面の推定時は領域左上・奥行き・重み・入力番号を保存します。

### 新旧の原寸比較

今回と前回のCPU実行結果を残しておきます。`publish_refinement.py` に `--destination .runtime/vehicle3d/cpu/comparison --ssim-dir .runtime/vehicle3d/cpu/overlays` を指定してから次を実行します。前回の出力先を `cpu-previous` とした例です。

```sh
.venv/bin/python scripts/vehicle3d/compare_runs.py \
  --current .runtime/vehicle3d/cpu \
  --previous .runtime/vehicle3d/cpu-previous \
  --cache-dir .runtime/vehicle3d/cache
```

`cpu/native.html` をブラウザで開くと、前回と今回のBlender描画、評価写真、局所SSIMを切り替えられます。生成前に両モデルの12枚のハッシュと採点範囲を照合します。部位の割合は車体全体のSSIM低下分に占める割合です。11画素窓が採点範囲に収まる中心だけを数え、重なる部位は別々に表示します。

比較画面の下に、方向ごとのSSIM低下分を表示します。標準のSSIMを局所輝度の一致 L、コントラストの一致 C、構造の一致 S の積とし、各窓で `1 − L`、`L × (1 − C)`、`L × C × (1 − S)` に分けて平均します。この順序での寄与で、個々の原因を断定する値ではありません。正式な固定ROIのSSIMと合計が1になることを誤差1e-9以内で検査します。

### 側面とガラスの検証

現在の `cpu_study.py` には次の処理も含まれます。既存の `orbit` から新しい出力先に生成し、上記の `audit_baked.py` と公開処理まで実行してください。

- `cpu_body.panel_profile` は高さごとの車体半幅の初期値を置き、初期値の前後4 cm以内で学習写真から三角測量した点が4個以上あれば、中央値を45%混ぜます。左右対称を仮定して補間し、ミラーと支持部は楕円体で別々に表現します。ドアやミラーの境界は概算です。Blenderで車体を選び、編集モードで頂点グループを選択すると、ガラス・ドア・フェンダーなど13領域を確認できます。車体は連続したメッシュで、開閉機構はありません。
- 固定色の車体では、正面付近の学習3方向（31・32・34）を投影し、中央の写真と3枚の中央値を使ってフロントガラスの色を補います。見る方向で透過色を変える処理は固定色モデルに含めません。
- `panel_optics.py` は15・33番で左右の対称性を仮定し、車体と車輪の奥行きから、反対側の写真を見え始めの側面だけに再投影します。中央のナンバーは反転しません。3・6・21・24番は前席の側窓、30・33・36番はフロントガラスを補正します。対象は視線の向きから決めます。
- 前後4方向をガラス面に投影し、明度の変化から反射成分を推定します。ガラス奥の候補を4.5 cm刻みで探索して透過色を求めます。`cpu/stereo/surface-*.npz` の `glass_origin` は元画像内の左上、`glass_depth` と `interior_depth` はカメラ奥行き、`reflection` は明度、`transmission` はRGB、`glass_weight` は元の予測との合成比です。2層は画像上の加算近似で、物理的な反射率や室内の構造を一意に復元できません。
- 生成した `photometric-panels.html` で反射と透過を個別に表示できます。表示の変更は得点に影響しません。`refinement-panels.json` は診断用矩形とその局所SSIMを記録します。矩形の座標を推定コードへ渡す処理はありません。

初段の実行段階は `events.jsonl`、ログ・モデル・RGBA写真は出力ディレクトリに残ります。再構築では必ず新しい出力先を使います。既存の画像は `--evaluate-only` で再計測できます。学習画像の番号、全13枚のハッシュと投影誤差を検証し、欠落・重複・混入があれば停止します。数値はライブラリ・OS・SfM解の違いで変わり得ます。

`sfm_refine.py` は公式24枚の近隣フレームだけを特徴点対応付けし、`perspective_model.py` が透視投影の占有格子を作成。灰色のガラスを保持する学習用マスクを使用しますが、評価関数・ROIは変更していません。`localize_input.py` は元画像をSfM点群へ対応付け、`render_projective.py` は固定メッシュと学習写真だけで視線に応じた投影色を計算します。レンダーごとにカメラ投影の誤差が0.02 px未満か検査します。`refine_photometric.py` が元解像度PNGを再採点します。元画像も投影元に含めるため、その高得点は学習への適合です。元画像のコピーや2D変形を独立3D再現の証拠として扱いません。

検証用の `--stereo` では、両隣の学習カメラ間の剛体変換を半分ずつ適用し、中間視点を生成します。メッシュを少し広げて透明マスクの端に余裕を作り、24方向、元画像、合成した12方向の色をカメラ位置・方向に応じて投影します。元のサムネイルは近い方向だけで使います。鑑賞用では合成12方向を対応する実写真で置き換えます。いずれも固定した投影面を使うため、自由な角度での輪郭や模様のずれが残ります。設計用寸法や物理的材質を保証するモデルではありません。検証は改善中に何度も比較した固定分割の結果です。

今回の `--rife` は [RIFE](https://github.com/hzwer/ECCV2022-RIFE) の[公開ONNXモデル](https://huggingface.co/FuryTMP/RIFE_fp32)をCPUで実行します。モデルはGitに含めず、読み込む前にSHA-256が `6a31074c0f588648982b5e828aee6c27e005015a712a46ea63da48c65fa9a26b` と一致するか検査します。ステレオ推定だけで実行するには `--rife`、`--raft`、`--high-res` をすべて省きます。配布元の事前学習データと評価写真との重複は未確認です。

- 奥行きの平滑化幅を25、35、45画素に変え、両隣の学習写真を中間カメラに投影してRIFEで補間し、3枚を平均します。36等分の回転を仮定して投影位置を補正します。
- 正面32番・背面14番の隣では、正面・背面の学習写真で対称軸を推定し、反対側の学習写真から側面を補います。左右非対称な細部や反射に誤りが残り得ます。軸から3ステップ以上離れた方向では前後2枚ずつの特徴点を追跡し、補間した軌道から共通の位置ずれを推定します。
- 各方向の学習写真番号とハッシュは `stereo/stereo-metrics.json` に記録します。採点時は投影前の画像とBlenderの出力を区別し、公開時には中間画像と投影素材のRGBも照合します。判定は元画像と12方向すべてに対して丸める前の値を使います。

### 車体とタイヤの動きの補正

`--raft` を併用すると、[torchvisionのRAFT Large](https://docs.pytorch.org/vision/stable/models/generated/torchvision.models.optical_flow.raft_large.html) で予測画像と学習写真の画素の対応を求めます。重みは `C_T_SKHT_V2` で、読み込み前にSHA-256を検証します。実行にはMacのMPSまたはCPUを使います。RIFE単体に戻すには `--raft` と `--high-res` を省きます。公開モデルの事前学習については上記と同じ制約があります。

- 奥行きの推定とRIFE補間のあと、車両周辺の896×432画素で動きを推定します。正面と背面の隣では、左右反転した学習写真との上下のずれを求め、中央のナンバー付近を残して側面を補います。他の方向では前後4枚の軌道を3次補間し、色の不一致や軌道の不整合が大きな点の影響を抑えます。
- 側面に近い角度では前後輪の接地と車体端の動きも確認します。奥のタイヤが見える側では、学習写真に手作業で付けた接地点から、角度に対する正弦・余弦の最小二乗近似でタイヤ下端を投影します。接地点・半径・補正範囲はこの36枚組に依存します。車輪の立体形状や実寸は推定していません。
- 車体端の欠けには、ステレオ推定で裏付けがある外周7画素未満に限って推定色を重ねます。画像の採点方法や透明度の判定条件は共通です。処理はスコア計算前に完了し、カメラの復元と補間には評価用の12枚を渡しません。
- `requirements-motion.txt` はローカルで再構築する場合に使います。CIの単体テストはダウンロードした重みを必要とせず、学習写真の範囲、車輪軌道、静止画の安定性、端の補正を調べます。

### 高解像度の学習写真を使う場合

`multiscale.py` は[日産の外観ビューア](https://www3.nissan.co.jp/vehicles/new/kicks/exterior.html)の取得済みマニフェストから、各評価方向の前後1枚ずつに限って高解像度版を取得します。画像の保存先は `cache/high-res` です。24枚とも従来の学習写真と同じ方向で、追加の撮影角度はありません。高解像度版の評価用12方向は取得しません。

- `--high-res` は通常版と1980×1114画素版を使います。後者では車体を含む1600×768画素の領域を元のカメラ座標に対応付け、通常の順序と、入力を逆順にして左右反転した順序で補間します。反転を戻して1160×652画素に変換し、通常版に1/2、高解像度の2候補に各1/4の重みを付けます。
- 正面と背面の隣では、明るく彩度の低い矩形からナンバーの位置を検出し、反転した側面の文字が混ざらないようにしています。さらに動きの往復誤差、反転時の差、色差を使い、対応が安定した領域で前後の学習写真の色を反映します。
- `feature_tracks.py` は合成後の画像から特徴点を選び、前後2枚ずつの学習写真との対応をRAFTで初期化します。高解像度の写真上でLucas–Kanade法により往復追跡し、軌道の整合性と往復誤差で重みを付けて3次補間します。信頼できる点が8個以上ある場合、上下方向の共通移動量を中央値で取り除き、局所的なずれを補正します。平坦な塗装面では細かなノイズを抑えます。
- 正面・背面から20度の12番と30番では反対側の16番と34番も使用します。対応する部分の色を最大35%まで側面に重ね、ナンバーは反転させません。向きと範囲はこの車両の画像系列に依存します。
- 各方向の追跡に使用した写真は `track_frames` と `track_sha256` に記録します。再採点でも高解像度版24枚のハッシュを照合します。元の比較手順に戻すには取得コマンドと `--high-res` を省きます。公開画像は表示用で、採点は従来どおりBlenderの元解像度PNGで行います。

技術資料は [COLMAP](https://colmap.github.io/pycolmap/index.html)、[OpenCV姿勢推定](https://docs.opencv.org/doc/doxygen/html/d5/d1f/calib3d_solvePnP.html)、[scikit-image指標](https://scikit-image.org/docs/stable/api/skimage.metrics.html)。

### 視点別の奥行き推定を再実行する

構築時の `--stereo` で合成した中間方向をBlenderにも投影します。Python単独の結果も別に記録し、総合判定はBlenderの値を使います。構築後は以下のコマンドで診断だけ再実行できます。指定した出力先は新規作成します。1方向でも未達なら終了コード2です。

```sh
.venv/bin/python scripts/vehicle3d/stereo_views.py \
  --cache-dir .runtime/vehicle3d/cache \
  --mesh .runtime/vehicle3d/photometric-replay/model/perspective-mesh.npz \
  --cameras .runtime/vehicle3d/photometric-replay/input-pose/cameras-with-input.json \
  --rife .runtime/vehicle3d/rife.onnx \
  --raft .runtime/vehicle3d/raft.pth --high-res \
  --output .runtime/vehicle3d/stereo-repeat
```

学習写真から奥行きを推定して全12方向を作成した後に、評価写真を開いて採点します。各 `depth-*.npz` にカメラ空間の奥行き、画素原点、K、R、tを格納します。SfMの相対座標なので、単位はメートルではありません。結果と再現上の制約は[比較資料](../../docs/vehicle3d/README.md)にあります。
