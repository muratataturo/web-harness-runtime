import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
export function architect() {
  let seed = 796;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const mats = new Map(),
    bins = new Map(),
    cube = new T.BoxGeometry(),
    round = new RoundedBoxGeometry(1, 1, 1, 2, 0.09),
    cyl = new T.CylinderGeometry(0.5, 0.5, 1, 18),
    plant = new T.SphereGeometry(0.5, 9, 7);
  function canvas(w, h, draw) {
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    draw(cv.getContext("2d"), w, h);
    const map = new T.CanvasTexture(cv);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 4;
    return map;
  }
  function material(key) {
    if (key?.isMaterial) return key;
    if (!mats.has(key)) {
      const glow = key.startsWith("+");
      const mat = glow
        ? new T.MeshBasicMaterial({ color: key.slice(1) })
        : new T.MeshStandardMaterial({ color: key, roughness: 0.76 });
      mats.set(key, mat);
    }
    return mats.get(key);
  }
  function texture(kind, base, repeatX = 1, repeatY = 1) {
    const key = kind + base + repeatX + "/" + repeatY;
    if (mats.has(key)) return mats.get(key);
    const map = canvas(512, 512, (c, w, h) => {
      c.fillStyle = base;
      c.fillRect(0, 0, w, h);
      const brick = kind === "brick",
        plank = kind === "wood";
      const rows = plank ? 14 : brick ? 12 : 8,
        cols = plank ? 2 : brick ? 6 : 8;
      const a = w / cols,
        b = h / rows;
      for (let j = 0; j < rows; j++)
        for (let i = -1; i < cols; i++) {
          const x = (i + (j % 2 && kind !== "tile" ? 0.5 : 0)) * a,
            y = j * b;
          c.fillStyle = "rgba(55,28,10," + rand() * 0.18 + ")";
          c.fillRect(x, y, a, b);
          c.strokeStyle = brick ? "#dfc1a496" : "#311c1229";
          c.lineWidth = brick ? 3 : 1;
          c.strokeRect(x, y, a, b);
          if (plank)
            for (let k = 0; k < 52; k++) {
              c.strokeStyle = rand() > 0.6 ? "#ffffff26" : "#542d1718";
              c.beginPath();
              const v = y + b * rand();
              c.moveTo(x, v);
              c.bezierCurveTo(
                x + a * 0.4,
                v + rand() * 5,
                x + a * 0.8,
                v - rand() * 5,
                x + a,
                v,
              );
              c.stroke();
            }
        }
      for (let i = 0; i < 28000; i++) {
        c.fillStyle = rand() < 0.5 ? "#44302014" : "#ffffff16";
        c.fillRect(rand() * w, rand() * h, 2, 1);
      }
    });
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.repeat.set(repeatX, repeatY);
    const mat = new T.MeshStandardMaterial({ map, roughness: 0.68 });
    mats.set(key, mat);
    return mat;
  }
  function sign(label, color = "#f7deaa", bg = "#143634") {
    return new T.MeshBasicMaterial({
      map: canvas(1024, 160, (c) => {
        c.fillStyle = bg;
        c.fillRect(0, 0, 1024, 160);
        c.font = "bold 78px sans-serif";
        c.fillStyle = color;
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.shadowColor = color;
        c.shadowBlur = 14;
        c.fillText(label, 512, 86, 952);
      }),
    });
  }
  const tmp = new T.Object3D();
  function add(group, shape, color, x, y, z, w, h, d, ry = 0, rz = 0) {
    const mat = material(color);
    if (!bins.has(group)) bins.set(group, new Map());
    const target = bins.get(group),
      key = mat.uuid + shape.uuid;
    if (!target.has(key)) target.set(key, { shape, mat, sets: [] });
    tmp.position.set(x, y, z);
    tmp.scale.set(w, h, d);
    tmp.rotation.set(0, ry, rz);
    tmp.updateMatrix();
    target.get(key).sets.push(tmp.matrix.clone());
  }
  const box = (g, ...a) => add(g, cube, ...a),
    soft = (g, ...a) => add(g, round, ...a),
    tube = (g, ...a) => add(g, cyl, ...a);
  function pot(g, x, y, z, h) {
    tube(g, "#ba8160", x, y + h * 0.14, z, h * 0.26, h * 0.28, h * 0.26);
    tube(g, "#5d4934", x, y + h * 0.49, z, 0.026, h * 0.48, 0.026);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4,
        r = h * (0.06 + 0.11 * rand());
      add(
        g,
        plant,
        ["#486f4c", "#305a40", "#749454"][i % 3],
        x + r * Math.cos(a),
        y + h * (0.48 + 0.4 * rand()),
        z + r * Math.sin(a),
        h * 0.12,
        h * 0.38,
        h * 0.09,
        -a,
        -0.4 - rand(),
      );
    }
  }
  function finish() {
    for (const [group, instances] of bins)
      for (const { shape, mat, sets } of instances.values()) {
        const o = new T.InstancedMesh(shape, mat, sets.length);
        sets.forEach((m, i) => o.setMatrixAt(i, m));
        o.receiveShadow = true;
        o.castShadow = !mat.isMeshBasicMaterial;
        group.add(o);
      }
    bins.clear();
  }
  return {
    box,
    soft,
    tube,
    pot,
    finish,
    texture,
    sign,
    rand,
    canvas,
    leaf: (g, ...args) => add(g, plant, ...args),
  };
}
export function facade(p, a) {
  const root = new T.Group(),
    { box, pot, sign, texture, rand, tube } = a;
  const tower = p.finish === "tower",
    dark = ["slate", "ink", "neon"].includes(p.finish);
  const wall = dark ? "#5d6065" : p.finish === "brick" ? "#cfb292" : "#eee6da",
    trim = dark ? "#403935" : "#baa892";
  const floors = p.floors ?? (p.hotel ? (p.item.id === "302874" ? 35 : 12) : 1);
  const count = p.cafe ? 3 : tower ? 17 : p.hotel ? 12 : p.floors > 10 ? 4 : 3;
  const w = p.cafe ? p.width : count * 2.88,
    depth = p.cafe ? 4 : Math.min(w, 15);
  box(root, wall, 0, floors * 1.5, -depth / 2, w, floors * 3, depth);
  const glass = ["#35526a", "#587988", "#88a1a8", "#3f647d", "+#ffdc99"];
  for (let i = 1; i < floors; i++) {
    const y = i * 3 + 1.5;
    for (let j = 0; j < count; j++) {
      const x = ((j + 0.5) * w) / count - w / 2;
      box(root, glass[Math.floor(rand() * 4.4)], x, y, 0.025, 2.13, 1.95, 0.1);
      box(root, "#253947", x, y, 0.11, 0.085, 2, 0.09);
      if (p.home) {
        box(root, trim, x, y - 1.34, 0.55, 2.88, 0.22, 1.34);
        box(
          root,
          tower ? "#607c91" : wall,
          x,
          y - 0.87,
          1.19,
          2.87,
          0.84,
          0.12,
        );
        box(root, "#424449", x, y - 0.4, 1.19, 2.88, 0.07, 0.09);
      }
    }
    if (i + 1 === p.floor)
      box(root, "+#ffd58f", 0, y - 0.31, 1.26, w, 0.075, 0.1);
    for (const side of [-1, 1])
      for (let j = 0; j < 4; j++)
        box(
          root,
          glass[(i + j) % 4],
          side * (w / 2 + 0.02),
          y,
          (-depth * (j + 0.5)) / 4,
          0.08,
          1.5,
          1.36,
        );
  }
  for (const side of [-1, 1])
    box(
      root,
      trim,
      side * (w * 0.5 - 0.23),
      floors * 1.5,
      0.5,
      0.46,
      floors * 3,
      1.2,
    );
  box(root, trim, 0, floors * 3 + 0.13, 0, w + 0.4, 0.26, 1.45);
  if (p.home && p.item.id === "100539969708") {
    for (let j = 0; j < 12; j++)
      box(
        root,
        "#302a28",
        w * 0.25 + 0.096 * j,
        floors * 1.5 + 1.5,
        1.38,
        0.045,
        (floors - 1) * 3,
        0.065,
      );
  }
  if (tower)
    for (const s of [-1, 1])
      for (let i = 0; i < 6; i++)
        box(
          root,
          "#74939e",
          s * (w * 0.5 - i * 0.23),
          floors * 1.5,
          1.4,
          0.2,
          floors * 3,
          0.08,
        );
  const brick = texture(
    "brick",
    p.finish === "neon" ? "#964334" : "#826249",
    w / 2,
    2,
  );
  box(root, brick, 0, 1.5, 0.26, w, 3, 0.5);
  for (const s of [-1, 1]) {
    for (let i = 1; i <= 3; i++) {
      const x = s * (1 + ((i - 0.5) * (w / 2 - 1.3)) / 3);
      box(
        root,
        p.cafe ? (p.finish === "neon" ? "#542d28" : "#98765c") : "#364757",
        x,
        1.35,
        0.57,
        (w / 2 - 1.3) / 3 - 0.075,
        2.34,
        0.1,
      );
      if (p.cafe) {
        box(
          root,
          "#6c432e",
          x,
          0.9,
          0.75,
          (w / 2 - 1.3) / 3 - 0.09,
          0.085,
          0.3,
        );
        tube(root, "#bb9462", x, 1.08, 0.74, 0.17, 0.31, 0.17);
        tube(root, "+#ffdf9d", x, 1.91, 0.8, 0.24, 0.17, 0.24);
        tube(root, "#3e332a", x, 2.16, 0.8, 0.018, 0.41, 0.018);
      }
      box(root, "+#f3c786", x, 2.35, 0.63, (w / 2 - 1.3) / 3 - 0.1, 0.11, 0.08);
    }
    box(root, "#28404c", s * 0.46, 1.2, 0.61, 0.87, 2.4, 0.11);
    box(root, "#eac18e", s * 0.12, 1.16, 0.72, 0.045, 0.69, 0.05);
    pot(root, s * 1.74, 0, 1.55, 1.7);
  }
  box(root, "#303938", 0, 2.89, 1.24, Math.min(w, 6.8), 0.27, 2.52);
  box(
    root,
    sign(
      p.title,
      p.finish === "neon" ? "#ffbd81" : "#fee4c3",
      p.finish === "neon"
        ? "#7a2827"
        : p.finish === "oak"
          ? "#875638"
          : "#203935",
    ),
    0,
    2.73,
    2.52,
    5,
    0.62,
    0.04,
  );
  box(root, texture("tile", "#b5aea5", 5, 4), 0, -0.1, 6, 90, 0.2, 12);
  box(root, "#565958", 0, -0.11, 26, 100, 0.2, 28);
  box(root, "#809184", 0, -0.43, 2, 550, 0.32, 550);
  for (let i = -8; i <= 8; i++)
    box(root, "#efe9cb", i * 5, 0.01, 17, 2.8, 0.02, 0.14);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 5; i++) {
      const x = s * (w * 0.5 + 5 + i * 9),
        h = 7 + rand() * 22;
      box(root, i % 2 ? "#aaaaa5" : "#c3b8a9", x, h * 0.5, -5, 8, h, 11);
      for (let j = 1; j * 3 < h; j++)
        box(root, "#546675", x, j * 3, 0.6, 6.6, 1.48, 0.08);
    }
    for (let i = 0; i < 4; i++) {
      const x = s * (w * 0.5 + 1.5 + i * 6);
      tube(root, "#765843", x, 1.85, 6, 0.36, 3.7, 0.36);
      for (let k = 0; k < 38; k++)
        softTree(
          root,
          a,
          x + rand() * 3.6 - 1.8,
          3.7 + rand() * 2,
          4.8 + rand() * 2.4,
          k,
        );
    }
  }
  return { root, w, height: floors * 3 };
}
function softTree(g, a, x, y, z, i) {
  a.leaf(
    g,
    ["#4c713c", "#829b4e", "#648740"][i % 3],
    x,
    y,
    z,
    1.75,
    1.7,
    1.76,
    i,
    0.32,
  );
}
