import * as T from "three";
import { architect } from "../neighborhood/architecture.js";

// One physical leaf turns about its binding. The front and back sample independent
// textures so the artwork is never reversed or stretched in screen space.
export function album(scene, r, s, prints) {
  const p = r.frame(s, 3),
    g = new T.Group(),
    a = architect();
  g.position.set(p.x - 7.27 * p.sin, p.y + 0.979, p.z - 7.27 * p.cos);
  g.rotation.y = p.yaw;
  scene.add(g);
  const titles = [
    "武蔵の多摩川",
    "駿河の茶畑",
    "身延川の向こう",
    "品川の御殿山",
    "山下白雨",
    "遠江の山中",
    "佃島の舟",
  ];
  const notes = [
    "川を渡る舟の先に、白い山。",
    "茶畑の緑を越えて、富士を探す。",
    "流れる川と、動かない山。",
    "桜の向こう、遠くの稜線。",
    "一枚の中に、晴天と雷雨。",
    "大きな梁の隙間をのぞいて。",
    "帆柱の間から浮かぶ富士。",
  ];
  a.soft(g, "#14383c", 0, 0.009, 0, 0.686, 0.018, 0.334);
  for (const k of [-1, 1]) {
    a.box(g, "#d2b98b", k * 0.167, 0.03, 0, 0.325, 0.026, 0.316);
    for (let i = 0; i < 4; i++)
      a.box(
        g,
        "#aa8d5d",
        k * 0.167,
        0.022 + i * 0.005,
        0,
        0.3258,
        0.0008,
        0.317,
      );
  }
  a.box(g, "#ad3125", -0.16, 0.017, 0.177, 0.032, 0.002, 0.062);
  a.finish();
  const pages = prints.map(({ image }, i) =>
    [-1, 1].map((k) => {
      const map = a.canvas(768, 736, (c) => {
        c.fillStyle = "#f6ecd0";
        c.fillRect(0, 0, 768, 736);
        for (let n = 0; n < 37000; n++) {
          c.fillStyle = n % 2 ? "#4423130a" : "#fff9de2f";
          c.fillRect(a.rand() * 768, a.rand() * 736, 2.4, 1.3);
        }
        c.textAlign = "center";
        c.fillStyle = "#242b29";
        if (k < 0) {
          c.font = "32px serif";
          c.fillText("葛 飾 北 斎　／　冨 嶽 三 十 六 景", 384, 112);
          c.fillStyle = "#a53d2a";
          c.fillRect(352, 183, 64, 64);
          c.fillStyle = "#fff7e2";
          c.font = "bold 38px serif";
          c.fillText("〇一二三四五六七"[i + 1], 384, 228);
          c.fillStyle = "#153139";
          c.font = "bold 68px serif";
          c.fillText(titles[i], 384, 376);
          c.font = "33px serif";
          c.fillText(notes[i], 384, 483);
          c.font = "26px serif";
          c.fillText("しまなみ文庫   ・   尾道", 384, 652);
        } else {
          const h = (668 * image.height) / image.width;
          c.drawImage(image, 50, 355 - h / 2, 668, h);
          c.font = "26px serif";
          c.fillText(
            "The Met   /   Public Domain     " + window.prints[i].id,
            384,
            664,
          );
        }
        const shade = c.createLinearGradient(
          k < 0 ? 768 : 0,
          0,
          k < 0 ? 686 : 82,
          0,
        );
        shade.addColorStop(0, "#4d2c11a1");
        shade.addColorStop(0.58, "#4d2c1110");
        shade.addColorStop(1, "#fffaf900");
        c.fillStyle = shade;
        c.fillRect(0, 0, 768, 736);
      });
      map.anisotropy = 8;
      return new T.MeshBasicMaterial({ map });
    }),
  );
  const w = 0.33,
    h = 0.316;
  const page = new T.PlaneGeometry(w, h, 40, 1);
  page.rotateX(-Math.PI / 2);
  const bottom = pages[0].map((m, i) => {
    const obj = new T.Mesh(page, m);
    obj.position.set((i - 0.5) * w, 0.044, 0);
    g.add(obj);
    return obj;
  });
  const sheet = page.clone();
  const reverse = sheet.clone();
  reverse.setIndex([...sheet.index.array].reverse());
  for (let i = 0; i < reverse.attributes.uv.count; i++)
    reverse.attributes.uv.setX(i, 1 - reverse.attributes.uv.getX(i));
  const faces = [sheet, reverse].map((geo) => {
    const obj = new T.Mesh(geo, pages[0][0]);
    obj.visible = false;
    obj.frustumCulled = false;
    g.add(obj);
    return obj;
  });
  let fraction = 0,
    target = 0;
  function change(step) {
    target = T.MathUtils.clamp(target + step, 0, pages.length - 1);
  }
  function update(sNear, dt, reduce) {
    g.visible = sNear;
    if (!sNear) return;
    fraction = reduce
      ? target
      : fraction + T.MathUtils.clamp(target - fraction, -dt * 1.68, dt * 1.68);
    const from = Math.floor(fraction),
      to = Math.ceil(fraction),
      t = fraction - from;
    bottom[0].material = pages[from][0];
    bottom[1].material = pages[to][1];
    faces[0].material = pages[from][1];
    faces[1].material = pages[to][0];
    for (const f of faces) f.visible = from !== to;
    if (from === to) return;
    const angle = Math.PI * T.MathUtils.smoothstep(t, 0, 1);
    let x = 0,
      y = 0.045;
    for (let i = 0; i <= 40; i++) {
      if (i) {
        const theta = angle + 0.64 * Math.sin(angle) * (0.5 - (i - 0.5) / 40);
        x += (Math.cos(theta) * w) / 40;
        y += (Math.sin(theta) * w) / 40;
      }
      for (const m of faces) {
        const attr = m.geometry.attributes.position;
        for (const j of [i, i + 41]) {
          attr.setX(j, x);
          attr.setY(j, y);
        }
        attr.needsUpdate = true;
      }
    }
  }
  return {
    get title() {
      return titles[target];
    },
    get note() {
      return notes[target];
    },
    change,
    update,
    get turning() {
      return target !== fraction;
    },
    get page() {
      return target + 1;
    },
    length: pages.length,
  };
}
