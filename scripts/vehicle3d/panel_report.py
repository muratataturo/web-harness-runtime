"""Local diagnostics on the same windows as the earlier Kicks audit."""

import base64
import json
from pathlib import Path

import numpy as np
from PIL import Image
from skimage.metrics import structural_similarity

# Window centres, in the 1160 x 652 reference. Never imported by synthesis.
REGIONS = [
    (21, "panorama", "屋根とルーフレール", (280, 98, 718, 166)),
    (21, "dashboard", "側窓越しの運転席", (604, 168, 739, 213)),
    (21, "hatch", "背面のライトとナンバー周辺", (209, 210, 308, 335)),
    (33, "eaves", "屋根の外縁と左右の支柱", (414, 104, 718, 147)),
    (15, "reartrim", "後方から見た側窓とドア", (637, 133, 762, 319)),
    (30, "gap", "ドア下の隙間", (388, 320, 487, 366)),
    (12, "reargap", "後方から見たドア下の隙間", (378, 318, 482, 371)),
    (30, "housing", "奥のドアミラー", (745, 150, 813, 199)),
    (30, "frontwheel", "手前の前輪", (477, 280, 551, 417)),
    (33, "othermirror", "反対側から見た奥のドアミラー", (366, 154, 426, 205)),
    (6, "opening", "前席の側窓と奥のミラー", (416, 125, 590, 194)),
    (3, "leftglass", "前方から見た前席の側窓", (466, 123, 649, 192)),
    (24, "rightglass", "前方から見た反対側の側窓", (526, 133, 720, 213)),
    (12, "receding", "後方から見た側面", (350, 105, 545, 415)),
    (12, "wheel", "手前の後輪", (473, 260, 541, 410)),
    (6, "sill", "ドア下端と接地影", (381, 292, 709, 405)),
    (30, "oblique", "前方から見た側面", (355, 111, 548, 419)),
    (30, "sidewindow", "前席の側窓と支柱", (390, 117, 510, 196)),
    (30, "mirror", "手前のドアミラー", (421, 170, 492, 210)),
    (30, "frontpane", "フロントガラス", (510, 117, 755, 196)),
    (33, "roofline", "屋根とルーフレール", (446, 96, 692, 132)),
    (33, "flank", "車体側面", (685, 159, 764, 374)),
    (33, "windshield", "フロントガラス", (417, 119, 671, 196)),
    (3, "rearcorner", "リアバンパー下端", (878, 306, 942, 357)),
    (6, "frontcorner", "フロントバンパー下端", (217, 332, 273, 379)),
    (21, "rearrim", "後輪のリムとスポーク", (350, 319, 460, 428)),
    (24, "frontrim", "前輪のリムとスポーク", (748, 302, 860, 416)),
    (36, "frontseats", "窓越しの前席", (365, 125, 625, 190)),
    (33, "frontplate", "前の車名プレート", (450, 267, 542, 325)),
    (12, "backplate", "後ろの車名プレート", (672, 208, 756, 263)),
    (21, "hoodline", "ボンネットの上端", (748, 137, 845, 194)),
    (21, "side", "前席の側窓", (575, 140, 754, 218)),
    # Training-derived projections of the far tread with a four-pixel margin.
    (9, "tread09", "奥の後輪と接地面", (780, 337, 901, 392)),
    (12, "tread12", "奥の後輪と接地面", (751, 347, 844, 407)),
    (15, "tread15", "奥の後輪と接地面", (351, 353, 428, 415)),
    (18, "tread18", "奥の後輪と接地面", (265, 342, 381, 404)),
    (30, "tread30", "奥の前輪と接地面", (758, 350, 852, 412)),
    (33, "tread33", "奥の前輪と接地面", (346, 349, 424, 408)),
    (36, "tread36", "奥の前輪と接地面", (251, 341, 369, 397)),
    # Extent of the estimated floor weight above 5%, padded by eight pixels.
    (9, "floor09", "後部の床と影", (724, 350, 808, 384)),
    (12, "floor12", "後部の床と影", (551, 354, 769, 394)),
    (15, "floor15", "後部の床と影", (413, 357, 660, 402)),
    (18, "floor18", "後部の床と影", (345, 375, 485, 413)),
    (30, "floor30", "前部の床と影", (556, 370, 779, 413)),
    (33, "floor33", "前部の床と影", (407, 360, 658, 401)),
    (36, "floor36", "前部の床と影", (343, 358, 479, 398)),
    # Central pane coverage above 50%, padded by eight pixels.
    (12, "rearPane12", "後部ガラス越しの車内", (583, 132, 779, 182)),
    (15, "rearPane15", "後部ガラス越しの車内", (424, 138, 625, 190)),
]


def window_score(a, b, box):
    x, y, u, v = box
    crop = (x - 5, y - 5, u + 5, v + 5)
    if min(crop) < 0 or u + 5 > a.width or v + 5 > a.height or a.size != b.size:
        raise ValueError("No 11-pixel window around diagnostic region")
    return float(
        structural_similarity(
            np.array(a.crop(crop), dtype=float) / 255,
            np.array(b.crop(crop), dtype=float) / 255,
            channel_axis=2,
            data_range=1.0,
            gaussian_weights=True,
            sigma=1.5,
            use_sample_covariance=False,
        )
    )


def plate(file):
    im = Image.open(file).convert("RGBA")
    flat = Image.new("RGBA", im.size, "white")
    flat.alpha_composite(im)
    return flat.convert("RGB")


def layer_data(surface):
    with np.load(surface) as a:
        rgb = a["transmission"]
        light = a["reflection"]
        near = a["glass_depth"]
        far = a["interior_depth"]
        weight = a["glass_weight"]
        if (
            near.shape != far.shape
            or near.shape != light.shape
            or near.shape != weight.shape
            or rgb.shape != near.shape + (3,)
            or not all(np.isfinite(x).all() for x in [rgb, light, near, far, weight])
            or (far <= near).any()
            or (near <= 0).any()
            or (weight < 0).any()
            or (weight > 1).any()
        ):
            raise ValueError("Invalid glass estimate")
        valid = weight > 0.001
        if not valid.any():
            raise ValueError("Empty glass estimate")
        raw = np.dstack([rgb, light])
        raw[~valid] = 0
        return {
            "width": near.shape[1],
            "height": near.shape[0],
            "pixels": base64.b64encode(
                raw.round().clip(0, 255).astype("uint8").tobytes()
            ).decode("ascii"),
        }


def fit_summary(bundle):
    """The training proxy is distinct from the reference ROI evaluation."""
    data = bundle.get("colour_fit")
    if not data:
        return ""
    steps = data["training_body_psnr_db"]
    summary = (
        f"頂点色の調整で {steps[0]:.2f} から {steps[-1]:.2f} dB に上がり、"
        f"最終ステップの変化は {steps[-1] - steps[-2]:+.4f} dB でした。"
    )
    if data["geometry_retry"]:
        result = "採用" if data["accepted"] else "棄却"
        summary += (
            "伸びが鈍り、複数の写真でドア下端にずれがあったため、"
            f"高さを見直して再試行しました。再試行後は {data['retry_training_body_psnr_db'][-1]:.2f} dB で、"
            f"この変更を{result}しました。"
        )
    if "floor_fit" in bundle and "cabin_fit" in bundle:
        floor = bundle["floor_fit"]["selected"]
        cabin = bundle["cabin_fit"]["selected"]
        summary += (
            "</p><p>学習写真を16枚と8枚に分けて組み替え、"
            f"車軸から床までの距離を{floor['height_mm']} mm、"
            f"床の明るさを{floor['quantile'] * 100:.0f}パーセンタイルに決めました。"
            "窓越しの明るさは12枚ずつ入れ替えて検証し、"
            f"室内は1 mあたり{cabin['cells']}区画、窓は{cabin['resolution']}区画を選びました。"
        )
    detail = bundle.get("detail_fit")
    if detail and detail["best_step"] is not None:
        summary += (
            "</p><p>全方向で車体の明るさを局所的に補正しました。学習写真24枚のうち18枚を補正の学習目標に、6枚を反復回数の選択に使いました。"
            f"内部の損失は {detail['baseline']:.5f} から {min(detail['losses']):.5f} へ下がり、{detail['best_step']} 回目の重みを採用しました。"
            "この損失は人工的にぼかしやずれを加えた小領域で測っています。正式なSSIMはBlender描画から別途計算しています。"
        )
    plates = bundle.get("plate_fit", {})
    if plates.get("accepted"):
        summary += f"</p><p>車名プレート付近の{plates['changed_vertices']}頂点を動かし、色を再推定しました。"
        for key, label in [("front", "前"), ("rear", "後ろ")]:
            plane = plates[key]
            if plane["accepted"]:
                summary += (
                    f"{label}は学習写真{len(plane['frames'])}枚のうち1枚ずつを外して平面を推定し、"
                    f"外した写真への四隅の投影誤差の中央値は{plane['omitted_corner_median_px']:.2f}画素でした。"
                )
    gap = bundle.get("gap_fit", {})
    if gap.get("accepted"):
        summary += (
            f"</p><p>ドア下の隙間が見える学習写真{len(gap['frames'])}方向のうち、1方向ずつを外して車体底面の幅と外縁の高さを推定しました。"
            f"境界の平均絶対誤差は {np.mean(gap['baseline_mae_px']):.2f} → {np.mean(gap['validation_mae_px']):.2f} 画素でした。"
            f"全方向で再推定した底面の半幅は {gap['half_width_mm']} mm、外縁との高低差は {gap['rise_mm']} mm です。実測寸法ではありません。"
        )
    if "aperture_fit" in bundle:
        fit = bundle["aperture_fit"]
        before, after = fit["validation_mae"]
        choice = (
            "推定し直した形を使いました" if fit["accepted"] else "元の形を残しました"
        )
        summary += (
            "</p><p>側窓が見える学習写真を5枚ずつに分け、手前と奥の窓を両方通る光線を調べました。"
            f"明るさから推定した通過度（0〜1）の平均絶対誤差は {before:.4f} → {after:.4f} となり、{choice}。"
            "この補正は写真投影だけに使用します。"
        )
    return (
        '<section id="fit"><h2>学習写真での再試行と検証</h2><p>'
        + summary
        + "</p><p>ここでのPSNRは学習24方向でメッシュの見える部分を使った内部計測です。"
        "形状によって画素数が変わります。合否は学習から外した12方向の固定範囲で判定します。</p></section>"
    )


def aperture_review(stereo, destination, bundle):
    if "aperture_fit" not in bundle:
        return ""
    plots = []
    for f in (3, 6, 21, 24):
        with np.load(stereo / f"surface-{f:02}.npz") as data:
            light = data["aperture_weight"]
            pillar = data["pillar_weight"]
            source = int(data["pillar_source"])
        # These are RGB blending weights, not measured transmittances.
        bg = np.array([16, 39, 51])
        mix = (
            bg + light[..., None] * [69, 195, 149] + pillar[..., None] * [374, 217, 90]
        )
        filename = f"refinement-aperture-{f:02}.webp"
        Image.fromarray(mix.round().clip(0, 255).astype("uint8")).save(
            destination / filename, lossless=True
        )
        plots.append(
            f'<figure><img src="{filename}" alt="{f}番で推定した側窓の合成範囲">'
            f"<figcaption>{f:02}番　支柱の参照元は{source:02}番</figcaption></figure>"
        )
    return (
        '<section class="apertures"><h2>側窓の補正範囲</h2>'
        "<p><b>青緑</b>は手前と奥の窓を両方通る範囲、<strong>橙</strong>は支柱などの色を補った範囲です。"
        "色が明るいほど合成の重みが大きく、暗い部分では元の予測を残しています。</p>"
        '<details><summary>4方向の重みを比較する</summary><div class="maps">'
        + "".join(plots)
        + "</div></details></section>"
    )


def grazing_summary(stereo):
    items = []
    for f in range(3, 37, 3):
        with np.load(stereo / f"surface-{f:02}.npz") as data:
            if "grazing_source" not in data:
                continue
            camera, source = data["grazing_heights"]
            applied = "側面と屋根の縁" if max(camera, source) < 1.10 else "側面"
            items.append(
                f"<li>{f}番 ← 学習写真{int(data['grazing_source'])}番　{applied}（{camera:.2f} m、{source:.2f} m）</li>"
            )
    if not items:
        return ""
    return (
        '<section id="grazing"><h2>斜めから見た側面の細部</h2>'
        "<p>反対側の学習写真を使い、窓枠とドアの細部を補いました。括弧は投影先と学習写真のカメラの推定高さです。車軸から測って両方が1.10 m未満の場合だけ、屋根の縁にもこの追加補正を使います。</p>"
        + "<ul>"
        + "".join(items)
        + "</ul></section>"
    )


def depth_summary(stereo):
    rows = []
    for f in range(3, 37, 3):
        with np.load(stereo / f"surface-{f:02}.npz") as data:
            if "mixture_sources" not in data:
                continue
            left, right = data["mixture_sources"]
            labels = []
            if "peak_weight" in data:
                labels.append("屋根・ガラス・車体前後")
            if "dash_weight" in data:
                labels.append("窓越しの室内")
            if "screen_weight" in data:
                labels.append("フロントガラス越しの室内")
            rows.append(
                f"<li>{f}番 ← 学習写真{left}・{right}番　{'、'.join(labels)}</li>"
            )
    if not rows:
        return ""
    return (
        '<section id="depth"><h2>奥行きの候補を重ねた範囲</h2>'
        "<p>仰角の折り返しでは車体の奥行きの前後53通り、側窓では車幅方向80通り、フロントガラスでは車体の前後方向153通りを調べました。前後の学習写真で色が近い候補を重くし、カメラごとに見え方が大きく異なる部分では元の予測を残します。</p>"
        + "<ul>"
        + "".join(rows)
        + "</ul></section>"
    )


def publish_panels(cache, render, stereo, destination):
    cards = []
    scores = {}
    for f, key, title, box in REGIONS:
        label = f"{f:02}"
        ref = Image.open(cache / "references" / f"spin-{label}.jpg").convert("RGB")
        row = {"frame": f, "box_xyxy": box}
        figures = []
        for kind, desc, image in [
            ("photo", "参照写真", ref),
            ("projected", "写真投影", plate(render / f"frame-{label}.png")),
            ("fixed", "固定色", plate(render.parent / "baked" / f"frame-{label}.png")),
        ]:
            if kind != "photo":
                row[kind] = window_score(ref, image, box)
                desc += f"　{row[kind]:.4f}"
            filename = f"refinement-{key}-{kind}.webp"
            image.crop(box).save(destination / filename, lossless=True, method=5)
            figures.append(
                f'<figure><img src="{filename}" alt="{title} {desc}"><figcaption>{desc}</figcaption></figure>'
            )
        cards.append(
            f'<article class="{key}"><h2><a href="photometric-refinement.html#view-{label}">{label}番</a>　{title}</h2><div class="grid">{"".join(figures)}</div></article>'
        )
        scores[key] = row
    layers = {str(f): layer_data(stereo / f"surface-{f:02}.npz") for f in (21, 33)}
    rig = json.loads((render / "component-rig.json").read_text())
    summary = fit_summary(rig.get("bundle", {}))
    summary += depth_summary(stereo)
    summary += grazing_summary(stereo)
    summary += aperture_review(stereo, destination, rig.get("bundle", {}))
    tpl = Path(__file__).with_name("panels.html").read_text()
    (destination / "photometric-panels.html").write_text(
        tpl.replace("<!--fit-->", summary)
        .replace("<!--cards-->", "".join(cards))
        .replace("/*layers*/", json.dumps(layers))
    )
    (destination / "refinement-panels.json").write_text(
        json.dumps(scores, indent=2, allow_nan=False) + "\n"
    )
