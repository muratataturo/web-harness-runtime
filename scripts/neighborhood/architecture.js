import {
  surface,
  glazing,
  bedding,
  curtains,
  facadeMap,
  tree,
  streetscape,
} from "./surfaces.js";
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
  function texture(kind, base = "#ffffff") {
    const key = kind + base;
    if (!mats.has(key)) mats.set(key, surface(kind, base));
    return mats.get(key);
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
    tube(
      g,
      texture("cement", "#cda587"),
      x,
      y + h * 0.14,
      z,
      h * 0.245,
      h * 0.28,
      h * 0.245,
    );
    tube(g, "#684835", x, y + h * 0.279, z, h * 0.22, 0.012, h * 0.22);
    tube(
      g,
      texture("cement", "#cca487"),
      x,
      y + h * 0.266,
      z,
      h * 0.269,
      h * 0.033,
      h * 0.269,
    );
    tube(g, "#5d4934", x, y + h * 0.49, z, 0.026, h * 0.48, 0.026);
    for (let i = 0; i < 39; i++) {
      const a = i * 2.4,
        r = h * (0.06 + 0.11 * rand());
      add(
        g,
        plant,
        ["#537443", "#296040", "#88a857"][i % 3],
        x + r * Math.cos(a),
        y + h * (0.48 + 0.4 * rand()),
        z + r * Math.sin(a),
        h * 0.086,
        h * 0.32,
        h * 0.012,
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
        o.castShadow = !mat.isMeshBasicMaterial && !mat.transparent;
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
    bedding,
    curtains,
    glazing,
    streetscape,
    tree,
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
  const wall = texture(
      "cement",
      dark ? "#858997" : p.finish === "brick" ? "#dfbeb2" : "#f6fbff",
    ),
    trim = dark ? "#403935" : "#baa892";
  const hotelFloors = { 322644: 25, 302874: 35, 383360: 14, 328827: 8 };
  const floors = p.floors ?? hotelFloors[p.item.id] ?? 1;
  const count = p.cafe
    ? 3
    : tower
      ? 17
      : p.hotel
        ? { 322644: 18, 302874: 16, 383360: 9, 328827: 7 }[p.item.id]
        : p.floors > 10
          ? 4
          : 3;
  const w = p.cafe ? p.width : count * 2.88,
    depth = p.cafe ? 4 : Math.min(w, 15);
  box(root, wall, 0, floors * 1.5, -depth / 2, w, floors * 3, depth);
  const glass = ["#6c8898", "#3c515b", "#75929e", "#52646d"].map((t) =>
    glazing(t),
  );
  glass.push(
    new T.MeshStandardMaterial({
      color: "#fccb84",
      emissive: "#eeaa63",
      emissiveIntensity: 0.45,
    }),
  );
  const metal = "#4e5358",
    slab = texture("cement", "#cdc9ba");
  const tinted = glazing("#67859b", 0.68),
    frame = glazing("#3e4c5a");
  const skin = facadeMap("fronts", dark ? 3 : p.hotel ? 0 : 1, 1, 1);
  for (let i = 1; i < floors; i++) {
    const y = i * 3 + 1.5;
    for (let j = 0; j < count; j++) {
      const x = ((j + 0.5) * w) / count - w / 2;
      box(root, skin, x, y, 0.025, 2.47, 2.34, 0.074);
      box(
        root,
        rand() > 0.895 ? glass[4] : tinted,
        x,
        y,
        0.093,
        2.13,
        1.95,
        0.018,
      );
      for (let s of [-1, 1]) {
        box(root, metal, x + s * 1.09, y, 0.152, 0.063, 2.17, 0.19);
        box(root, metal, x, y + s * 1.035, 0.152, 2.23, 0.092, 0.19);
      }
      box(root, slab, x, y + 1.25, 0.21, 2.88, 0.17, 0.58);
      if (!tower && p.home) {
        box(root, wall, x - 1.28, y, 0.6, 0.134, 2.96, 1.28);
        if (rand() < 0.72) {
          box(root, "#9c978c", x - 0.68, y - 0.82, 0.35, 0.74, 0.56, 0.45);
          tube(root, "#69655c", x - 0.68, y - 0.82, 0.57, 0.43, 0.075, 0.43);
        }
      }

      box(root, "#253947", x, y, 0.11, 0.085, 2, 0.09);
      if (p.home) {
        box(root, trim, x, y - 1.34, 0.55, 2.88, 0.22, 1.34);
        box(
          root,
          tower || p.finish === "slate" ? frame : slab,
          x,
          y - 0.87,
          1.19,
          2.87,
          0.84,
          0.12,
        );
        box(root, "#424449", x, y - 0.4, 1.19, 2.88, 0.07, 0.09);
        if (!tower) {
          for (let k = 0; k < 10; k++)
            box(
              root,
              metal,
              x - 1.39 + k * 0.294,
              y - 0.32,
              1.26,
              0.022,
              0.31,
              0.032,
            );
          box(root, metal, x, y - 0.145, 1.26, 2.88, 0.038, 0.056);
          if (rand() > 0.78) pot(root, x + 0.87, y - 1.22, 0.87, 1.54);
        }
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
  box(root, p.cafe ? brick : slab, 0, 1.5, 0.26, w, 3, 0.5);
  const lobby = facadeMap(
    "stores",
    p.cafe ? (dark ? 3 : 1) : p.hotel ? 5 : 2,
    Math.max(1, Math.round(w / 10)),
  );
  if (p.cafe) box(root, lobby, 0, 1.36, 0.519, w - 0.62, 2.56, 0.03);
  else {
    const oak = texture("wood", p.hotel ? "#ccb398" : "#795943");
    const stone = texture("tile", "#b4b2b1");
    const backdrop = facadeMap("fronts", p.hotel ? 0 : 3, Math.ceil(w / 9), 1);
    box(root, backdrop, 0, 1.36, 0.52, w - 0.25, 2.64, 0.026);
    box(root, stone, 0, 1.34, 0.59, 5.26, 2.6, 0.062);
    box(root, oak, 0, 1.28, 0.655, 1.9, 2.44, 0.093);
    for (const s of [-1, 1]) {
      for (let i = 0; i < 14; i++)
        box(
          root,
          "#3a281e",
          s * (0.14 + i * 0.053),
          1.23,
          0.726,
          0.019,
          2.18,
          0.048,
        );
      box(root, metal, s * 0.94, 1.22, 0.76, 0.073, 2.48, 0.21);
      box(root, "+#ffe1b5", s * 1.08, 1.37, 0.672, 0.03, 2.51, 0.03);
      box(root, "#c3b292", s * 1.99, 1.44, 0.697, 0.17, 0.46, 0.14);
      box(root, "+#fff1c8", s * 1.99, 1.44, 0.779, 0.13, 0.32, 0.05);
      for (let i = 0; i < 6; i++)
        box(root, metal, s * (2.7 + i * 0.13), 1.44, 0.825, 0.048, 2.85, 0.26);
    }
    box(root, "#282725", 1.43, 1.33, 0.75, 0.21, 0.387, 0.092);
    box(root, "#949da0", 1.43, 1.43, 0.81, 0.17, 0.125, 0.03);
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++)
        box(
          root,
          "#d5cbc5",
          1.37 + 0.052 * i,
          1.32 - 0.052 * j,
          0.814,
          0.032,
          0.035,
          0.04,
        );
    if (p.hotel) {
      for (const s of [-1, 1])
        for (let i = 0; i < 5; i++)
          box(root, metal, s * (3.74 + i * 3.24), 1.56, 2, 0.28, 3.12, 0.38);
      box(root, stone, 0, 3.04, 1.64, w, 0.28, 3.87);
      box(root, "+#ffe8c4", 0, 2.89, 3.41, w, 0.029, 0.05);
    }
  }
  const displayGlass = glazing("#86b6c9", 0.52);
  for (let j = -3; j <= 3; j++)
    box(root, metal, w * 0.145 * j, 1.38, 0.69, 0.081, 2.7, 0.12);
  for (let i = 0; i < 16; i++)
    box(root, "#865335", i * 0.37 - 2.77, 2.73, 1.51, 0.304, 0.071, 1.91);
  if (p.hotel) {
    const cap = texture("cement", "#eee5db");
    const y = p.item.id === "322644" ? 12.6 : 5.9;
    box(root, cap, 0, y * 0.5, 0.42, w + 0.63, y, 0.18);
    box(
      root,
      facadeMap("fronts", 0, Math.floor(w / 8), 1),
      0,
      (y + 3.4) * 0.5,
      0.536,
      w - 0.27,
      y - 3.4,
      0.12,
    );
    box(root, cap, 0, y, 0.46, w + 1.27, 0.52, 2.3);
    for (let i = -3; i <= 3; i++)
      box(
        root,
        metal,
        i * w * 0.14,
        (y + 3.4) * 0.5,
        0.721,
        0.32,
        y - 3.4,
        0.35,
      );
  }
  if (p.cafe) {
    const top = facadeMap("fronts", dark ? 2 : 0, 1, 1);
    box(root, top, 0, 6.84, -4, w, 7.77, 8);
    box(root, wall, 0, 3.15, 0.43, w + 0.45, 0.26, 1.55);
  }
  for (const s of [-1, 1]) {
    for (let i = 1; i <= 3; i++) {
      const x = s * (1 + ((i - 0.5) * (w / 2 - 1.3)) / 3);
      box(
        root,
        displayGlass,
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
    box(root, displayGlass, s * 0.46, 1.2, 0.79, 0.87, 2.4, 0.05);
    box(root, "#eac18e", s * 0.12, 1.16, 0.88, 0.045, 0.69, 0.05);
    pot(root, s * 1.74, 0, 1.55, 1.7);
  }
  for (const side of [-1, 1]) {
    box(root, metal, side * 0.97, 1.31, 0.82, 0.125, 2.61, 0.35);
    box(root, metal, side * 0.032, 1.23, 0.68, 0.053, 2.44, 0.06);
    box(root, slab, side * 2.71, 1.36, 0.95, 0.28, 2.72, 1.1);
  }
  box(root, texture("tile", "#e7ded1"), 0, 0.037, 1.58, 4.85, 0.075, 2.14);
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
  box(root, texture("tile", "#fffbfa"), 0, -0.1, 6, 90, 0.2, 12);
  box(root, texture("road"), 0, -0.11, 26, 100, 0.2, 28);
  box(root, texture("road"), 0, -0.43, 2, 750, 0.32, 750);
  for (let i = -8; i <= 8; i++)
    box(root, "#efe9cb", i * 5, 0.01, 17, 2.8, 0.02, 0.14);
  streetscape(root, a, w, 0, 0.37, 8);
  if (floors > 14) {
    for (let lane = 0; lane < 8; lane++) {
      const z = 26 + lane * 22;
      box(root, texture("tile", "#c7c7be"), 0, -0.135, z, 340, 0.228, 5.2);
      for (let i = -15; i <= 15; i++) {
        box(root, "#dfdfce", i * 10, -0.003, z - 7, 5, 0.036, 0.116);
        if (lane < 4 && i % 2 === 0)
          tree(
            root,
            i * 10 + 3,
            -0.02,
            z,
            4.7 + rand() * 2.4,
            (i + lane + 40) % 2,
          );
      }
    }

    for (let lane = 0; lane < 4; lane++) {
      const z = -35 - 26 * lane;
      for (let i = -11; i <= 11; i++) {
        const h = 15 + Math.floor(rand() * 5) * 9;
        const x = i * 18 + rand() * 3;
        box(
          root,
          facadeMap("fronts", Math.floor(rand() * 4), 2, Math.round(h / 9)),
          x,
          h / 2,
          z,
          16.5,
          h,
          16.5,
        );
        box(root, "#9c9e98", x, h + 0.28, z, 16.76, 0.54, 16.76);
        box(root, "#adac9e", x + 3, h + 1.56, z, 3.28, 2.6, 4.15);
      }
    }
  }

  const stone = texture("cement", "#dddce3");
  for (let side of [-1, 1]) {
    const x = side * (w * 0.5 + 1.07);
    tree(root, x, 0, 5.8, 7.8, side > 0 ? 0 : 1);
    box(root, stone, x, 0.16, 5.8, 2.3, 0.32, 1.7);
    box(root, "#40362b", x, 0.34, 5.8, 2.16, 0.09, 1.59);
    for (let i = 0; i < 7; i++)
      a.pot(
        root,
        x + (i % 4) * 0.47 - 0.74,
        0.31,
        5.45 + Math.floor(i / 4) * 0.69,
        0.62 + 0.25 * rand(),
      );
    for (let i = 0; i < 6; i++) {
      const u = side * (w * 0.5 + 1.41 + i * 8.5);
      tube(root, "#55575a", u, 2.41, 10.7, 0.125, 4.82, 0.125);
      tube(root, "#323334", u, 0.43, 10.7, 0.28, 0.86, 0.28);
      box(root, "#434749", u, 4.87, 10.31, 0.31, 0.13, 1.04);
      box(root, "+#ffefcf", u, 4.79, 10.21, 0.26, 0.06, 0.68);
    }
  }
  box(root, stone, 0, 0.015, 11.92, 180, 0.2, 0.25);
  for (let i = -26; i < 27; i++) {
    box(root, "#ce9f3b", i * 1.5, 0.028, 9.5, 1.47, 0.052, 0.29);
    for (let r = 0; r < 3; r++)
      box(root, "#e7bb59", i * 1.5, 0.057, 9.41 + r * 0.078, 1.45, 0.026, 0.04);
  }
  return { root, w, height: floors * 3 };
}
