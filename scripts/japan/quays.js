import * as T from "three";
import { architect } from "../neighborhood/architecture.js";
import { facadeMap } from "../neighborhood/surfaces.js";

// All objects share the same East/South grid. Place local +X along the path.
export function quays(world, { route: r, h, random, nearest, prints }) {
  const a = architect(),
    { texture, sign } = a;
  const stone = texture("cement", "#d5cec0"),
    dark = texture("wood", "#5c3825"),
    oak = texture("wood", "#ce995f"),
    plaster = texture("plaster", "#f6ece0"),
    floor = texture("floor", "#d79c6a"),
    tile = texture("tile", "#eaded1");
  const ink = "#243134",
    slate = "#374353",
    red = "#ad3520",
    bronze = "#ba8546",
    lit = "+#ffedbb";
  const warm = new T.MeshStandardMaterial({
    color: "#ffb74e",
    emissive: "#ff9520",
    emissiveIntensity: 3,
  });
  const glass = a.glazing("#7797a0", 0.49),
    night = a.glazing("#567482");
  const sides = [-1, 1];
  const bins = new Map();
  let p, g;
  function at(s, spread = 1) {
    p = r.frame(s, spread);
    const chunk = Math.floor(s / 72);
    if (!bins.has(chunk)) {
      const group = new T.Group();
      world.add(group);
      bins.set(chunk, group);
    }
    g = bins.get(chunk);
  }
  const shape =
    (f) =>
    (mat, x, y, z, w, b, d, rotation = 0, tilt = 0) =>
      f(
        g,
        mat,
        p.x + x * p.cos + z * p.sin,
        p.y + y,
        p.z - x * p.sin + z * p.cos,
        w,
        b,
        d,
        p.yaw + rotation,
        tilt,
      );
  const box = shape(a.box),
    tube = shape(a.tube);
  function lamp(x, z, y) {
    tube(ink, x, y + 0.41, z, 0.032, 0.62, 0.032);
    tube(warm, x, y, z, 0.32, 0.49, 0.32);
    for (let k = -3; k <= 3; k++)
      tube(
        k === -3 || k === 3 ? ink : bronze,
        x,
        y + k * 0.079,
        z,
        0.33,
        k % 3 === 0 ? 0.04 : 0.009,
        0.33,
      );
  }
  function planter(x, z, n = 1) {
    tube(stone, x, 0.23, z, 0.52, 0.46, 0.52);
    tube(dark, x, 0.46, z, 0.49, 0.025, 0.49);
    for (let i = 0; i < 13; i++) {
      const k = i * 2.4;
      shape(a.leaf)(
        i % 3 ? "#445b27" : "#749136",
        x + 0.18 * Math.cos(k),
        0.57 + n * random() * 0.26,
        z + 0.18 * Math.sin(k),
        0.14,
        n * (0.35 + random() * 0.3),
        0.036,
        k,
        0.54,
      );
    }
  }
  function signboard(text, color, back) {
    const tex = a.canvas(1024, 256, (c, w, h) => {
      c.fillStyle = back;
      c.fillRect(0, 0, w, h);
      c.strokeStyle = color;
      c.lineWidth = 3;
      c.strokeRect(13, 13, w - 26, h - 26);
      c.fillStyle = color;
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.font = "bold 132px serif";
      c.fillText(text, w / 2, h * 0.51, w * 0.87);
    });
    return new T.MeshBasicMaterial({ map: tex });
  }
  function road() {
    const surface = [],
      uv = [];
    for (let s = 0; s < r.end; s += 0.65) {
      const next = Math.min(s + 0.65, r.end);
      const u = r.frame(s),
        v = r.frame(next);
      const w = r.width(s),
        w2 = r.width(next);
      const coord = (p, x) => [p.x + p.sin * x, p.y, p.z + p.cos * x];
      const A = coord(u, -w),
        B = coord(u, w),
        C = coord(v, w2),
        D = coord(v, -w2);
      surface.push(...A, ...B, ...C, ...A, ...C, ...D);
      uv.push(
        s / 2,
        -w / 2,
        s / 2,
        w / 2,
        next / 2,
        w2 / 2,
        s / 2,
        -w / 2,
        next / 2,
        w2 / 2,
        next / 2,
        -w2 / 2,
      );
    }
    const buf = new T.BufferGeometry();
    buf.setAttribute("position", new T.Float32BufferAttribute(surface, 3));
    buf.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    buf.computeVertexNormals();
    const path = new T.Mesh(buf, tile);
    path.receiveShadow = true;
    world.add(path);
    for (let s = 0; s < r.end; s += 1.45) {
      at(s);
      const w = r.width(s),
        deck = Math.abs(s - r.marks.展望台) < 32;
      box(stone, 0, -0.59, 0, 1.64, 1.1, w * 2 - 0.08, 0, p.slope);
      if (s > r.streetEnd && Math.abs(p.slope) > 0.155) {
        const num = Math.ceil((Math.abs(Math.sin(p.slope)) * 1.45) / 0.145);
        for (let j = 0; j < num; j++) {
          const q = ((j + 0.5) * 1.45) / num - 0.725;
          box(
            stone,
            q * Math.cos(p.slope),
            q * Math.sin(p.slope) - 0.07,
            0,
            1.47 / num,
            0.28,
            w * 2,
          );
        }
      }
      for (const k of sides) {
        const z = k * (w - 0.07);
        box(deck ? ink : stone, 0, 0.05, z, 1.58, 0.14, 0.15, 0, p.slope);
        if (s < r.streetEnd) {
          box(
            s < r.streetStart ? bronze : dark,
            0,
            0.009,
            z * 0.7,
            1.51,
            0.014,
            s < r.streetStart ? 0.24 : 0.08,
            0,
            p.slope,
          );
          continue;
        }
        if (s > r.end - 20) continue;
        tube(deck ? ink : dark, 0, 0.56, z, 0.069, 1.15, 0.069);
        for (const y of deck
          ? [0.16, 0.32, 0.48, 0.64, 0.8, 0.96, 1.12]
          : [0.44, 1.08])
          box(
            y > 1 ? oak : ink,
            0,
            y,
            z,
            1.58,
            y > 1 ? 0.067 : 0.021,
            y > 1 ? 0.09 : 0.026,
            0,
            p.slope,
          );
      }
      if (deck) box(ink, 0, -6, 0, 0.18, 11.6, 0.26);
    }
  }
  road();
  const names = [
    "尾道珈琲",
    "しまなみ文庫",
    "果実と氷",
    "帆布の店",
    "港の食堂",
    "瀬戸内商店",
    "暮らしの器",
    "茶　房",
  ];
  const signs = names.map((n, i) =>
    signboard(n, "#ffe5b2", [ink, "#623524", "#874329", "#203f55"][i % 4]),
  );
  const fabric = ["#a62f21", "#173e4c", "#eee1c7", "#d88742", "#464c35"];
  const cafe = r.streetStart + 21;
  for (let i = 0; i < 41; i++) {
    const distance = r.streetStart + i * 6 + 3;
    at(distance, 3);
    for (const k of sides) {
      const open = k === -1 && i === 3;
      const j = (i * 3 + (k === 1 ? 2 : 0)) % 8;
      const color = fabric[(i + (k + 1) * 2) % 5];
      const y = 6.75 + random() * 2;
      const face = k > 0 ? Math.PI : 0;
      if (!open && (i * 2 + k + 3) % 5 === 0) {
        box(dark, 0, 0.51, k * 2.96, 2.1, 0.96, 0.61);
        box(oak, 0, 1.02, k * 2.96, 2.19, 0.09, 0.7);
        for (let m = 0; m < 18; m++)
          shape(a.leaf)(
            m % 3 ? "#de8129" : "#e9af38",
            random() * 1.74 - 0.87,
            1.15 + random() * 0.11,
            k * (2.73 + random() * 0.41),
            0.23,
            0.2,
            0.22,
          );
      }
      box(
        facadeMap("fronts", j % 4),
        0,
        y - 1,
        k * 7,
        6.22,
        y - 3.1,
        6.6,
        face,
      );
      if (!open) {
        box(facadeMap("stores", j), 0, 1.54, k * 4.2, 6.18, 3.11, 0.26, face);
        for (let u = -2; u <= 2; u++)
          box(dark, u * 1.44, 1.64, k * 3.94, 0.117, 3.3, 0.25);
        box(glass, 0, 1.46, k * 3.97, 5.43, 2.66, 0.036);
        box(oak, 0, 0.4, k * 3.84, 5.98, 0.16, 0.41);
      }
      box(dark, 0, 3.12, k * 3.6, 6.1, 0.21, 1.21);
      box(oak, 0, 3.25, k * 3.51, 6.12, 0.079, 1.24);
      box(
        open ? signs[0] : signs[j],
        0,
        3.65,
        k * 3.68,
        3.51,
        0.85,
        0.14,
        face,
      );
      for (let u = 0; u < 9; u++) {
        const x = (u - 4) * 0.59;
        const h = 0.46 + 0.11 * Math.cos(i * 3 + u * 2);
        box(color, x, 3 - h / 2, k * 3.28, 0.574, h, 0.044);
        box("#ebd097", x, 2.98 - h, k * 3.248, 0.54, 0.027, 0.024);
      }
      lamp(-2.21, k * 3.08, 2.49);
      if ((i + k) % 3 === 0) planter(1.95, k * 2.85, 1.35);
      if (i % 2 === 0) {
        box(ink, -2.58, 3.03, k * 3.53, 0.13, 6.06, 0.14);
        box(slate, -2.58, 5.91, k * 3.63, 0.32, 0.35, 0.63);
      }
      for (let u = 0; u < 7; u++) {
        const z = (0.28 + u * 0.55) * k;
        const y = 7.93 - 0.115 * z * z;
        box(glass, 0, y, z, 6.23, 0.064, 0.58, Math.PI / 2, 0.23 * z);
        box(ink, 0, y - 0.09, z, 6.23, 0.062, 0.044);
        for (const x of [-2.94, 0])
          box(ink, x, y - 0.07, z, 0.62, 0.12, 0.086, Math.PI / 2, 0.23 * z);
      }
    }
    box(ink, 0, 5.9, 0, 0.12, 0.11, 7.68);
    if (i % 2 === 0) tube(warm, 0, 5.6, 0, 0.52, 0.1, 0.52);
  }
  at(r.streetStart, 5);
  box(ink, 0, 5.97, 0, 7.84, 1.77, 0.42, -Math.PI / 2);
  box(
    signboard("尾 道 本 通 り", "#ffebc9", "#613421"),
    -0.24,
    5.97,
    0,
    7.44,
    1.48,
    0.12,
    -Math.PI / 2,
  );
  // Accessible bay with a continuous floor, counter, china and slatted ceiling.
  at(cafe, 3);
  box(floor, 0, -0.085, -7.3, 6, 0.18, 7.5);
  box(plaster, 0, 1.8, -11, 6.1, 3.6, 0.2);
  box(dark, 0, 3.3, -7.5, 6.2, 0.21, 7);
  for (const k of sides) {
    box(plaster, k * 3, 1.75, -7.5, 0.19, 3.55, 7);
    box(dark, k * 2.35, 0.54, -7.5, 0.96, 1.08, 5.1);
    box(oak, k * 2.35, 1.12, -7.5, 1.22, 0.096, 5.4);
    for (let j = 0; j < 5; j++) {
      const z = -5.3 - j;
      tube(ink, k * 1.53, 0.36, z, 0.1, 0.72, 0.1);
      tube(dark, k * 1.53, 0.76, z, 0.54, 0.1, 0.54);
      tube(plaster, k * 2.13, 1.24, z, 0.135, 0.14, 0.135);
      lamp(k * 2, z, 2.42);
    }
  }
  box(dark, 0, 1.5, -10.75, 5.82, 3.17, 0.15);
  for (let i = 0; i < 6; i++) {
    const y = 0.37 + i * 0.46;
    box(oak, 0, y, -10.49, 5.95, 0.076, 0.48);
    for (let j = -10; j <= 10; j++) {
      if (i >= 2 && Math.abs(j) < 6) continue;
      const x = j * 0.27;
      const color = [plaster, night, bronze, red, ink][
        Math.floor(random() * 5)
      ];
      const height = 0.14 + random() * 0.21;
      tube(color, x, y + 0.04 + height / 2, -10.36, 0.19, height, 0.19);
      tube(oak, x, y + 0.06 + height, -10.36, 0.195, 0.035, 0.195);
      tube(plaster, x, y + 0.12, -10.36, 0.193, 0.063, 0.193);
    }
  }
  box(signs[0], 0, 2.32, -10.2, 2.85, 0.82, 0.14);
  box(dark, 0, 0.54, -9.77, 5.49, 1.13, 0.59);
  box(oak, 0, 1.14, -9.65, 5.52, 0.11, 0.88);
  box(night, 0.54, 1.54, -9.64, 1.12, 0.69, 0.62);
  for (let j = -1; j <= 1; j++) {
    tube(ink, 0.54 + j * 0.36, 1.61, -9.31, 0.11, 0.14, 0.13);
    tube(plaster, 0.54 + j * 0.36, 1.27, -9.19, 0.113, 0.149, 0.113);
  }
  for (let i = 0; i < 25; i++)
    box(dark, i * 0.24 - 2.88, 3.12, -7.36, 0.082, 0.12, 7.44);
  for (const k of sides) {
    for (let i = 0; i < 5; i++)
      box(oak, k * 2.84, 1.76, -5.3 - i, 0.24, 3.31, 0.098);
    box(artForCafe(k), k * 2.71, 1.95, -7, 2.15, 1.4, 0.07, (-k * Math.PI) / 2);
  }
  function artForCafe(k) {
    return new T.MeshBasicMaterial({ map: prints[k === 1 ? 2 : 6] });
  }
  planter(-1.21, -9.09, 1.9);
  planter(1.31, -9.08, 1.68);

  at(0);
  p.x -= p.sin * 10;
  p.z -= p.cos * 10;
  // Onomichi station. Deep eaves, glazed second floor and paired timber braces.
  box(tile, 0, -0.22, -2, 92, 0.42, 48);
  for (let k of sides) {
    a.tree(
      g,
      p.x + k * 13 * p.cos + p.sin * 3,
      p.y - 0.36,
      p.z - k * 13 * p.sin + p.cos * 3,
      10,
      k + 1,
    );
    a.tree(
      g,
      p.x + k * 10 * p.cos + p.sin * 7,
      p.y - 0.36,
      p.z - k * 10 * p.sin + p.cos * 7,
      6,
      k + 1,
    );
    for (let i = 0; i < 9; i++)
      box(oak, k * (4.3 + i * 1.97), 2, -11.28, 0.18, 4, 0.35);
    for (let i = 0; i < 6; i++) {
      box(lit, k * (4.78 + i * 3.95), 2.26, -11.49, 2.57, 1.54, 0.07);
      for (let j = 0; j < 10; j++)
        box(
          dark,
          k * (3.61 + i * 3.95 + j * 0.26),
          2.26,
          -11.4,
          0.19,
          1.68,
          0.08,
        );
    }
  }

  for (let i = -5; i <= 5; i++) {
    if (!i) continue;
    if (i % 2) planter(i * 3.2, -4, 1.95);
    for (let j = 0; j < 4; j++)
      box(oak, i * 3.2, 0.52, -3.41 + j * 0.113, 2.36, 0.06, 0.11);
    for (let k of sides) box(ink, i * 3.2 + k, 0.26, -3.21, 0.09, 0.51, 0.43);
  }

  box(dark, 0, 4.4, -18, 54, 8.8, 12);
  box(night, 0, 4.63, -11.85, 53, 7.46, 0.28);
  for (let i = -26; i <= 26; i += 1.3)
    box(ink, i, 4.55, -11.61, 0.09, 7.8, 0.12);
  box(oak, 0, 8.75, -16, 58, 0.55, 22);
  box(ink, 0, 9.04, -16, 59, 0.16, 22.6);
  box(dark, 0, 3.98, -9, 54, 0.47, 6.5);
  for (let i = -24; i <= 24; i += 6) {
    box(ink, i, 4.24, -8, 0.33, 8.54, 0.36);
    for (let j = -1; j < 2; j += 2) {
      box(oak, i + j * 1.06, 6.72, -8, 4.45, 0.27, 0.33, 0, j * 0.94);
      box(dark, i + j * 1.06, 6.72, -7.81, 4.45, 0.082, 0.084, 0, j * 0.94);
    }
  }
  box(
    signboard("尾 道 駅", "#fff7d3", "#14262e"),
    0,
    4.2,
    -5.49,
    6.84,
    1.76,
    0.2,
  );
  for (let i = -2; i <= 2; i++) {
    box(ink, i * 1.42, 0.48, -9, 0.35, 0.96, 2.04);
    box("+#7cddad", i * 1.42, 0.95, -7.98, 0.31, 0.15, 0.08);
  }
  for (let i = -12; i <= 12; i++)
    box(lit, i * 1.96, 3.7, -7.2, 0.73, 0.035, 0.21);
  for (let s = 10; s < r.streetStart - 8; s += 10) {
    at(s);
    for (const k of sides) {
      tube(ink, 0, 2.3, k * 4.23, 0.095, 4.6, 0.095);
      box(ink, 0, 4.61, k * 3.94, 0.18, 0.12, 1.19);
      box(lit, 0, 4.51, k * 3.52, 0.19, 0.06, 0.6);
      box(
        k === 1 ? "#245e69" : red,
        0,
        3.19,
        k * 3.83,
        0.64,
        1.63,
        0.056,
        Math.PI / 2,
      );
      if (s < 44) continue;
      if (k === -1 || s > 124) {
        box(
          facadeMap("fronts", Math.floor(s / 10) % 4),
          0,
          4.9,
          k * 15,
          10.24,
          10.71,
          12,
          k === 1 ? Math.PI : 0,
        );
        box(
          facadeMap("stores", Math.floor(s / 10) % 8),
          0,
          1.48,
          k * 8.88,
          10.09,
          3.08,
          0.44,
          k === 1 ? Math.PI : 0,
        );
        box(ink, 0, 3.23, k * 8.29, 10.24, 0.18, 2.31);
      }
    }
  }
  // Stone walls, tiled houses, handrails and utility poles on the hillside.
  for (let s = r.streetEnd + 6; s < r.end - 35; s += 7.6) {
    if (Math.abs(s - r.marks.展望台) < 49) continue;
    at(s);
    const side = h(p.x + p.sin * 5, p.z + p.cos * 5) > p.y ? 1 : -1;
    const rise = Math.max(
      1.1,
      Math.min(4, h(p.x + p.sin * 5 * side, p.z + p.cos * 5 * side) - p.y),
    );
    for (let i = -2; i <= 2; i++) {
      box(
        stone,
        i * 1.5,
        rise / 2 - 1 + i * 1.5 * Math.sin(p.slope),
        side * 3.44,
        1.57,
        rise + 2.4,
        1.05,
      );
      box(
        slate,
        i * 1.5,
        rise + 0.24 + i * 1.5 * Math.sin(p.slope),
        side * 3.44,
        1.61,
        0.15,
        1.18,
      );
    }
    if (s < r.marks.坂道 + 245 && random() > 0.22) {
      box(plaster, 0, 2.2, side * 8, 7.8, 8.1, 6.85);
      box(dark, 0, 2.16, side * 4.5, 6.32, 2.16, 0.2);
      for (let i = -11; i <= 11; i++)
        box(oak, i * 0.27, 2.22, side * 4.38, 0.09, 2.24, 0.12);
      for (const k of sides) {
        box(slate, k * 1.9, 6.79, side * 7.63, 4.62, 0.24, 8.21, 0, -k * 0.37);
        for (let i = -10; i <= 10; i++)
          box(
            ink,
            k * 1.9,
            6.94,
            side * 7.63 + i * 0.4,
            4.59,
            0.064,
            0.085,
            0,
            -k * 0.37,
          );
      }
    }
    if (Math.floor(s / 7.6) % 3 === 0) {
      tube(dark, 0, 1.19, side * 2.2, 0.128, 2.38, 0.128);
      lamp(0, side * 2.2, 2.41);
      box(ink, 0, 2.73, side * 2.2, 0.62, 0.08, 0.62);
    }
  }
  // Low, glazed gallery set into the ridge. Its open front connects to the path.
  at(r.end, 8);

  const art = prints.map((map) => new T.MeshBasicMaterial({ map }));
  box(tile, 4, -0.46, 0, 32, 0.9, 45);
  box(floor, 14, -0.16, 0, 19, 0.33, 34);
  box(stone, 24, 3, 0, 1, 9, 36);
  box(stone, 14, 8.17, 0, 26, 0.58, 42);
  box(ink, 14, 8.59, 0, 26.7, 0.16, 42.7);
  box(oak, 14, 7.82, 0, 26, 0.15, 42);
  for (const k of sides) {
    box(plaster, 14, 3.8, k * 17, 20, 8, 0.34);
    box(glass, 5, 3.85, k * 9.5, 0.14, 7.7, 15);
    box(stone, 6, 2, k * 15, 6, 7.9, 7);
    for (let i = 0; i < 8; i++)
      box(ink, 4.89, 3.9, k * (2 + i * 1.5), 0.11, 7.8, 0.12);
    for (let i = 0; i < 5; i++) {
      box(stone, 13, 2.3, k * (3.8 + i * 2), 0.4, 4.6, 2.06);
      if (i === 2) {
        box(
          signboard("冨嶽三十六景", "#ffefcf", ink),
          12.76,
          2.26,
          k * 7.8,
          4.72,
          1.28,
          0.08,
          -Math.PI / 2,
        );
        for (let j = -4; j <= 4; j++)
          box(oak, 12.73, 1.15, k * 7.8 + j * 0.48, 0.08, 1, 0.11);
      }
    }
  }
  for (let i = -3; i <= 3; i++) {
    const item = art[i + 3],
      height = (item.map.image.height / item.map.image.width) * 2.74;
    box(dark, 23.37, 2.05, i * 4, 0.21, height + 0.52, 3.28);
    box(plaster, 23.23, 2.05, i * 4, 0.05, height + 0.42, 3.17);
    box(item, 23.19, 2.05, i * 4, 2.74, height, 0.035, -Math.PI / 2);
    box(plaster, 23.39, 0.57, i * 4, 0.04, 0.17, 0.45);
    tube(ink, 22, 5.46, i * 4, 0.25, 0.47, 0.25);
    tube(warm, 22, 5.21, i * 4, 0.2, 0.04, 0.2);
    box(dark, 22, 6.58, i * 4, 0.05, 2.3, 0.04);
    box(lit, 14, 7.68, i * 4, 17, 0.08, 0.13);
  }
  box(
    signboard("尾道市立美術館", "#f6ebdd", "#293c3e"),
    4.75,
    4.42,
    0,
    6.42,
    1.55,
    0.24,
    -Math.PI / 2,
  );
  // Small ferries break up the channel without being part of the walking surface.
  g = world;
  for (let i = 0; i < 6; i++) {
    p = {
      x: 347 + i * 208,
      y: 0.31,
      z: 1502 - i * 90 + random() * 64,
      yaw: 0.39,
      cos: Math.cos(0.39),
      sin: Math.sin(0.39),
    };
    const hull = i % 2 ? red : "#206678";
    box(hull, 0, 0.72, 0, 27, 1.57, 8);
    box(plaster, 0, 1.69, 0, 27.6, 0.43, 8.3);
    box(plaster, -1, 3.42, 0, 17, 3.04, 6.52);
    box(night, -1, 4, 0, 17.23, 1.2, 6.74);
    box(plaster, -1, 5.19, 0, 18.6, 0.52, 7.53);
    box(plaster, 3, 6.03, 0, 6.54, 1.23, 5.03);
    tube(ink, 0, 7.5, 0, 0.18, 5, 0.18);
  }
  // Human-scale details. Rim, spokes and frame are physical geometry even up close.
  function bicycle(x, z, color) {
    const pipe = (x1, y1, x2, y2, t, mat) =>
      box(
        mat,
        x + (x1 + x2) / 2,
        (y1 + y2) / 2,
        z,
        Math.hypot(x2 - x1, y2 - y1),
        t,
        t,
        0,
        Math.atan2(y2 - y1, x2 - x1),
      );
    for (const k of sides) {
      const center = k * 0.54;
      for (let j = 0; j < 24; j++) {
        const a = (j * Math.PI) / 12,
          b = a + Math.PI / 12;
        pipe(
          center + 0.32 * Math.sin(a),
          0.34 + 0.32 * Math.cos(a),
          center + 0.32 * Math.sin(b),
          0.34 + 0.32 * Math.cos(b),
          0.045,
          ink,
        );
        if (j % 2 === 0)
          pipe(
            center,
            0.34,
            center + 0.31 * Math.sin(a),
            0.34 + 0.31 * Math.cos(a),
            0.008,
            stone,
          );
      }
    }
    for (const [x1, y1, x2, y2] of [
      [-0.54, 0.34, -0.19, 0.78],
      [-0.54, 0.34, -0.06, 0.33],
      [-0.06, 0.33, -0.23, 0.91],
      [-0.06, 0.33, 0.38, 0.72],
      [-0.19, 0.78, 0.38, 0.72],
      [0.54, 0.34, 0.32, 1.01],
    ])
      pipe(x1, y1, x2, y2, 0.043, color);
    box(dark, x - 0.24, 0.93, z, 0.26, 0.073, 0.19);
    box(ink, x + 0.34, 1.02, z, 0.044, 0.052, 0.54);
    box(oak, x + 0.54, 0.88, z, 0.34, 0.25, 0.38);
    for (let j = 0; j < 4; j++)
      box(dark, x + 0.54, 0.8 + j * 0.068, z, 0.35, 0.014, 0.39);
  }
  function display(x, z) {
    box(oak, x, 1, z, 1.23, 2, 0.74);
    box("#a7221f", x, 1, z, 1.21, 1.99, 0.79);
    const front = z > 0 ? -1 : 1;
    for (let j = 0; j < 3; j++) {
      box(lit, x, 1.09 + j * 0.292, z + front * 0.41, 1.09, 0.259, 0.032);
      for (let k = -4; k <= 4; k++) {
        const value = [red, bronze, ink, stone, "#224873"][(j * 7 + k + 4) % 5];
        tube(
          value,
          x + k * 0.114,
          1.08 + j * 0.292,
          z + front * 0.45,
          0.086,
          0.153,
          0.086,
        );
        tube(
          plaster,
          x + k * 0.114,
          1.168 + j * 0.292,
          z + front * 0.45,
          0.07,
          0.026,
          0.07,
        );
      }
    }
    box(ink, x, 0.39, z + front * 0.41, 0.76, 0.17, 0.045);
  }
  const fliers = ["珈　琲", "帆　布", "地の魚", "和菓子", "氷"].map(
    (title, i) =>
      new T.MeshBasicMaterial({
        map: a.canvas(256, 768, (c, w, h) => {
          c.fillStyle = ["#7d311c", "#163440", "#174348", "#724021", "#27718e"][
            i
          ];
          c.fillRect(0, 0, w, h);
          c.strokeStyle = "#f2dfb6";
          c.lineWidth = 6;
          c.strokeRect(15, 14, 226, 740);
          c.fillStyle = "#fff4ce";
          c.textAlign = "center";
          c.font = "bold 144px serif";
          Array.from(title).forEach((letter, j) =>
            c.fillText(letter, 128, 240 + j * 178),
          );
          c.beginPath();
          c.arc(128, 667, 37, 0, Math.PI * 2);
          c.fill();
        }),
      }),
  );
  for (const [i, s] of [
    8, 15, 32, 66, 118, 164, 225, 252, 293, 346, 397, 451,
  ].entries()) {
    at(s);
    const k = i % 2 ? 1 : -1;
    const edge = s < r.streetStart ? 4.3 : 2.83;
    bicycle(0, k * edge, [bronze, "#256a74", red][i % 3]);
  }
  for (const s of [98, 213, 304, 414]) {
    at(s);
    display(0, s < r.streetStart ? 5.89 : 3.1);
  }
  for (let i = 0; i < 16; i++) {
    at(r.streetStart + i * 15 + 6);
    const z = (i % 2 ? 1 : -1) * 2.96;
    tube(ink, 0, 1.19, z, 0.042, 2.48, 0.042);
    box(fliers[i % 5], -0.02, 1.54, z, 0.56, 1.71, 0.047, -Math.PI / 2 + 0.25);
  }
  // Sag each utility line between adjacent posts instead of repeating a flat skyline.
  const strands = [];
  let prev;
  for (let s = 46; s < r.streetStart - 6; s += 26) {
    at(s);
    tube(stone, 0, 4.37, -5.42, 0.23, 9.1, 0.23);
    box(ink, 0, 8.19, -5.41, 0.16, 0.15, 2.6);
    tube(slate, 0, 7.37, -5.12, 0.46, 0.89, 0.46);
    const hold = { ...p };
    if (prev)
      for (const u of [-6.4, -5.5, -4.5]) {
        const point = (t) =>
          new T.Vector3(
            T.MathUtils.lerp(prev.x + prev.sin * u, hold.x + hold.sin * u, t),
            T.MathUtils.lerp(prev.y, hold.y, t) + 8.26 - 3.43 * t * (1 - t),
            T.MathUtils.lerp(prev.z + prev.cos * u, hold.z + hold.cos * u, t),
          );
        for (let i = 0; i < 12; i++)
          strands.push(point(i / 12), point((i + 1) / 12));
      }
    prev = hold;
  }
  world.add(
    new T.LineSegments(
      new T.BufferGeometry().setFromPoints(strands),
      new T.LineBasicMaterial({ color: 0x2b2522 }),
    ),
  );
  // Mossy retaining walls, stone edging, vines and small clusters of flowers.
  const rough = texture("brick", "#85786c");
  for (let s = r.streetEnd + 6; s < r.end - 42; s += 5.7) {
    if (Math.abs(s - r.marks.展望台) < 43) continue;
    at(s);
    const k = h(p.x + p.sin * 5, p.z + p.cos * 5) > p.y ? 1 : -1;
    const y = Math.max(
      0.9,
      Math.min(3, h(p.x + p.sin * 4 * k, p.z + p.cos * 4 * k) - p.y),
    );
    if (Math.sin(s * 0.032) > 0.14)
      box(rough, 0, y * 0.5 - 1, k * 2.87, 5.9, y + 1.89, 0.36, 0, p.slope);
    for (let j = -2; j <= 2; j++) {
      const x = j * 0.86,
        y = x * Math.sin(p.slope);
      const z = (2.16 + 0.34 * random()) * k;
      for (let l = 0; l < 9; l++)
        shape(a.leaf)(
          ["#364a1d", "#455e2a", "#678447"][l % 3],
          x + random() * 0.34,
          y + 0.18 + random() * 0.38,
          z + random() * 0.16,
          0.19,
          0.81,
          0.12,
          l * 1.2,
          random() * 2 - 1,
        );
      if (Math.cos(s * 0.027) > 0.68)
        for (let l = 0; l < 6; l++)
          shape(a.leaf)(
            ["#9d81b8", "#bec7e6", "#8d9dc8"][l % 3],
            x + random() * 0.29,
            y + 0.68 + random() * 0.19,
            z - k * 0.15,
            0.19,
            0.17,
            0.21,
          );
    }
  }

  a.finish();
  for (const group of bins.values())
    for (const m of group.children) {
      if (m.isInstancedMesh) m.computeBoundingSphere();
    }
  // Crossed alpha-tested crowns and low undergrowth in depth layers.
  const vegetation = [[], [], [], []];
  const matrix = new T.Matrix4();
  function tree(x, y, z, size, kind) {
    for (let k = 0; k < 3; k++) {
      matrix
        .makeRotationY((k * Math.PI) / 3 + x * 3)
        .scale(new T.Vector3(size * 0.95, size, size))
        .setPosition(x, y + size * 0.46, z);
      vegetation[kind].push(matrix.clone());
    }
  }
  for (let s = 0; s < r.end; s += 2.6) {
    if (
      s < 38 ||
      (s >= r.streetStart && s < r.streetEnd) ||
      Math.abs(s - r.marks.展望台) < 42 ||
      s > r.end - 22
    )
      continue;
    const p = r.frame(s);
    for (const k of sides) {
      const d = r.width(s) + random() * 2.8 + 1.28;
      const x = p.x + k * p.sin * d,
        z = p.z + k * p.cos * d;
      const { d: near } = nearest(x, z);
      if (near < r.width(s) + 2.1 || Math.hypot(x - 794, z - 673) < 30)
        continue;
      const v = s < r.streetStart ? p.y - 0.5 : Math.min(p.y, h(x, z));
      if (random() > 0.53)
        tree(x, v - 0.25, z, 3 + random() * 5, Math.floor(random() * 2));
      if (s > r.streetEnd)
        tree(
          x,
          v - 0.42,
          z,
          1.4 + random() * 2.2,
          2 + Math.floor(random() * 2),
        );
    }
  }
  for (let i = 0; i < 8100; i++) {
    const x = random() * 1400 + 80,
      z = random() * 1010 + 40,
      y = h(x, z);
    if (
      y < 36 ||
      nearest(x, z).d < 10 ||
      Math.hypot(x - 954, z - 602) < 25 ||
      Math.hypot(x - 794, z - 673) < 29
    )
      continue;
    tree(x, y - 1.44, z, 6 + random() * 10, i % 2);
  }
  for (const [i, trees] of vegetation.entries()) {
    const mat = facadeMap("trees", i).clone();
    mat.emissiveIntensity = 0.12;
    const mesh = new T.InstancedMesh(new T.PlaneGeometry(), mat, trees.length);
    trees.forEach((m, j) => mesh.setMatrixAt(j, m));
    mesh.castShadow = mesh.receiveShadow = true;
    world.add(mesh);
  }
  return { cafe, bins };
}
