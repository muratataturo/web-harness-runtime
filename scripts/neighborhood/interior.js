import * as T from "three";
export function interior(p, a) {
  const { box, tube, soft, pot, sign, texture, rand } = a,
    { width: w, depth: d, finish: f } = p,
    L = w / 2;
  const root = new T.Group(),
    roof = new T.Group(),
    outside = new T.Group(),
    decor = new T.Group();
  root.add(roof, outside, decor);
  const blocks = [],
    views = [],
    h = p.cafe ? 3.25 : 2.55;
  const deep = f === "neon",
    warm = f === "wine" || f === "honey";
  const accent =
    {
      slate: "#36506a",
      tower: "#384762",
      honey: "#b76838",
      mint: "#4c8774",
      wine: "#964343",
      neon: "#bd5434",
      ink: "#383238",
      indigo: "#384566",
      blue: "#4b7293",
      oak: "#748279",
      river: "#447782",
    }[f] || "#608478";
  const light = texture("plaster", deep ? "#914938" : "#fffaf8"),
    wood = texture("wood", deep ? "#a25929" : warm ? "#cd9057" : "#d6b381");
  const black = "#353836",
    white = "#faf8f0",
    brass = "#ba9053",
    fabric = deep ? "#503328" : "#b7afa4";
  const block = (x, z, u, v, g = root) =>
    blocks.push({ x, z, w: u, d: v, movable: g === decor });
  function wall(x, z, u, v, color = light) {
    box(root, color, x, h / 2, z, u, h, v);
    box(root, black, x, 0.048, z, u + 0.012, 0.096, v + 0.012);
    block(x, z, u, v);
  }
  const floor = texture(
    deep ? "tile" : "floor",
    deep ? "#b98265" : warm ? "#eac197" : "#fffaff",
    Math.ceil(w / 3),
    Math.ceil(d / 2.6),
  );
  box(root, floor, 0, -0.04, d / 2, w, 0.08, d);
  box(roof, light, 0, h + 0.05, d / 2, w, 0.1, d);
  wall(
    -L - 0.05,
    d / 2,
    0.1,
    d + 0.1,
    deep ? texture("brick", "#934e3c", 4, 2) : light,
  );
  wall(
    L + 0.05,
    d / 2,
    0.1,
    d + 0.1,
    deep ? texture("brick", "#874033", 4, 2) : light,
  );
  wall(0, d + 0.05, w, 0.1);
  const door =
    p.home && p.item.id === "100540393584" ? -0.76 : p.hotel ? L - 0.55 : 0;
  box(root, wood, door, 1.03, d - 0.025, 0.9, 2.06, 0.06);
  box(root, brass, door + 0.31, 1, d - 0.11, 0.17, 0.045, 0.08);
  const jamb = p.cafe ? 0.18 : 0.24;
  for (const s of [-1, 1]) {
    wall(s * (L - jamb * 0.5), 0, jamb, 0.12);
  }
  if (!p.cafe) a.curtains?.(root, L, p.hotel ? accent : "#cbbdab");
  if (a.glazing)
    box(root, a.glazing("#a4becc", 0.078), 0, 1.15, 0, w, 0.0 + 2.3, 0.011);
  box(root, black, 0, 2.34, 0, w, 0.14, 0.12);
  box(root, light, 0, (h + 2.4) / 2, 0, w, h - 2.4, 0.125);
  box(root, black, 0, 0.048, 0, w, 0.096, 0.13);
  const panes = p.terrace ? 3 : p.cafe ? p.cols + 1 : 2;
  for (let i = 1; i < panes; i++)
    box(root, black, (i / panes - 0.5) * w, 1.17, 0, 0.045, 2.34, 0.073);
  if (p.home || p.terrace) {
    box(outside, "#999796", 0, -0.08, -0.65, w, 0.14, 1.3);
    box(outside, black, 0, 1, -1.23, w, 0.045, 0.065);
    for (let i = 0; i <= 12; i++)
      box(outside, black, (i / 12 - 0.5) * w, 0.5, -1.23, 0.023, 1, 0.025);
  }
  // Context only. No claimed view from an individual room.
  const elevation = p.cafe ? 1 : p.floor > 20 ? 34 : (p.floor || 7) * 1.35;
  box(
    outside,
    p.terrace ? "#6cabb9" : "#839486",
    0,
    -elevation,
    -35,
    200,
    1,
    117,
  );
  a.streetscape?.(outside, a, 0, -elevation, p.terrace ? -42 : -24, 5);
  a.streetscape?.(outside, a, 0, -6, -59, 6);
  if (a.tree)
    for (let i = -4; i <= 4; i++)
      a.tree(
        outside,
        4 * i + 1.5,
        -elevation,
        p.terrace ? -26 : -12 + rand() * 5,
        5 + rand() * 3,
        i + 4,
      );
  box(outside, texture("road"), 0, -elevation + 0.52, -14, 130, 0.15, 9);
  for (let i = -8; i <= 8; i++)
    box(outside, "#efe9cd", i * 4, -elevation + 0.617, -14, 2, 0.014, 0.11);
  function pendant(x, z, y) {
    tube(roof, black, x, (h + y) / 2, z, 0.017, h - y, 0.017);
    const gilt = new T.MeshStandardMaterial({
      color: deep ? "#84412b" : "#cf9e50",
      metalness: 0.74,
      roughness: 0.27,
    });
    tube(roof, gilt, x, y + 0.12, z, 0.11, 0.12, 0.11);
    tube(roof, gilt, x, y + 0.19, z, 0.044, 0.056, 0.044);
    tube(roof, gilt, x, y, z, 0.312, 0.17, 0.312);
    tube(roof, gilt, x, y - 0.088, z, 0.338, 0.014, 0.338);
    tube(roof, gilt, x, y + 0.062, z, 0.322, 0.011, 0.322);
    tube(roof, "+#ffebbb", x, y - 0.1, z, 0.29, 0.027, 0.29);
  }
  for (let i = 1; i <= Math.ceil(d / 3); i++) {
    const z = (i * d) / (Math.ceil(d / 3) + 1);
    tube(roof, "+#ffecd2", 0, h - 0.05, z, 0.29, 0.055, 0.29);
  }
  function bed(x, z, width, rot = 1, length = 1.99) {
    const g = p.home ? decor : root;
    const base = new T.Group();
    base.position.set(x, 0, z);
    base.rotation.y = rot ? (rot * Math.PI) / 2 : Math.PI;
    g.add(base);
    block(x, z, rot ? length : width, rot ? width : length, g);
    box(base, "#534237", 0, 0.21, 0, width, 0.34, length);
    box(base, wood, 0, 0.63, 0.5 * length - 0.04, width + 0.04, 1.16, 0.1);
    soft(base, white, 0, 0.44, 0, width, 0.24, length);
    a.bedding?.(base, width, length, accent);
    for (let j = 0; j < 12; j++)
      box(
        base,
        "#956947",
        (-0.46 + j * 0.084) * width,
        0.93,
        0.5 * length - 0.102,
        0.013,
        0.46,
        0.02,
      );
  }
  function chair(x, z, side, g = decor) {
    for (const end of [-1, 1])
      box(
        g,
        wood,
        x + end * 0.205,
        0.563,
        z + side * 0.181,
        0.036,
        0.45,
        0.047,
      );
    box(g, black, x, 0.394, z, 0.464, 0.024, 0.437);
    soft(
      g,
      texture("linen", f === "bakery" ? fabric : accent),
      x,
      0.46,
      z,
      0.48,
      0.11,
      0.47,
    );
    soft(
      g,
      texture("linen", fabric),
      x,
      0.72,
      z + side * 0.204,
      0.49,
      0.51,
      0.094,
    );
    for (const i of [-0.18, 0.18])
      for (const j of [-0.17, 0.17])
        box(g, black, x + i, 0.22, z + j, 0.036, 0.44, 0.036);
  }
  function cup(x, y, z) {
    tube(decor, white, x, y + 0.013, z, 0.182, 0.022, 0.182);
    tube(decor, "#f8e5c7", x, y + 0.075, z, 0.105, 0.116, 0.105);
    tube(decor, "#533321", x, y + 0.134, z, 0.092, 0.005, 0.092);
    tube(decor, "#d09562", x, y + 0.137, z, 0.058, 0.006, 0.058);
  }
  function table(x, z, u, v) {
    box(decor, wood, x, 0.73, z, u, 0.065, v);
    tube(decor, black, x, 0.36, z, 0.079, 0.7, 0.079);
    tube(decor, black, x, 0.03, z, 0.43, 0.05, 0.43);
    cup(x + 0.12, 0.76, z - 0.12);
  }
  function kitchen(side, z, size = 1.5) {
    const x = side * (L - 0.28);
    box(root, wood, x, 0.43, z, 0.54, 0.86, size);
    box(root, "#dbdbd6", x, 0.88, z, 0.58, 0.06, size);
    box(root, black, x, 0.92, z - size * 0.24, 0.43, 0.025, 0.44);
    tube(root, "#899399", x, 0.933, z - size * 0.24, 0.29, 0.012, 0.29);
    box(root, "#8b9390", x, 0.92, z + size * 0.24, 0.38, 0.03, 0.43);
    tube(
      root,
      black,
      x + side * 0.18,
      1.04,
      z + size * 0.24,
      0.034,
      0.28,
      0.034,
    );
    box(
      root,
      black,
      x + side * 0.08,
      1.18,
      z + size * 0.24,
      0.24,
      0.036,
      0.034,
    );
    box(root, wood, x + side * 0.055, 2.05, z, 0.39, 0.77, size);
    box(root, "+#ffe3ab", x, 1.65, z, 0.35, 0.03, size);
    for (let i = -1; i <= 1; i++)
      box(root, brass, x - side * 0.28, 0.747, z + 0.42 * i, 0.06, 0.04, 0.18);
    block(x, z, 0.58, size);
  }
  function bath(side, size, length) {
    const x = side * (L - size / 2),
      z = d - length - 0.14,
      edge = side * (L - size);
    box(
      root,
      texture("tile", "#d1d6cd"),
      x,
      0.015,
      z + length / 2,
      size,
      0.03,
      length,
    );
    wall(x, z, size, 0.075);
    wall(edge, z + 0.24, 0.075, 0.48);
    wall(edge, z + length - 0.26, 0.075, 0.52);
    const bw = Math.min(size - 0.18, 1.34);
    soft(root, white, x, 0.26, z + 0.42, bw, 0.48, 0.68);
    soft(root, "#b5d0d6", x, 0.51, z + 0.42, bw - 0.12, 0.035, 0.53);
    block(x, z + 0.42, bw, 0.68);
    tube(root, white, x, 0.216, d - 0.52, 0.44, 0.43, 0.58);
    box(root, white, x, 0.52, d - 0.23, 0.5, 0.74, 0.2);
    block(x, d - 0.48, 0.5, 0.66);
    box(root, "#93afb5", side * (L - 0.028), 1.51, z + 1.05, 0.028, 0.8, 0.56);
  }
  const paint = new T.MeshStandardMaterial({
    map: a.canvas(384, 512, (c) => {
      c.fillStyle = "#e5d8bc";
      c.fillRect(0, 0, 384, 512);
      c.fillStyle = "#bb6044";
      c.beginPath();
      c.arc(216, 145, 76, 0, Math.PI * 2);
      c.fill();
      for (let j = 0; j < 4; j++) {
        c.fillStyle = ["#899d8c", "#416d66", "#294746", "#d7b66e"][j];
        c.beginPath();
        c.moveTo(0, 512);
        for (let x = 0; x <= 384; x += 4)
          c.lineTo(x, 289 + j * 53 + Math.cos(x * 0.012 + j * 4) * 58);
        c.lineTo(384, 512);
        c.fill();
      }
    }),
  });
  function print(side, z, y) {
    box(decor, wood, side * (L - 0.024), y, z, 0.04, 1.03, 0.78);
    box(decor, paint, side * (L - 0.052), y, z, 0.027, 0.94, 0.69);
  }
  if (!p.cafe) {
    if (p.hotel) {
      const screen = a.glazing?.("#182235") || black;
      const tvSide = f === "ink" ? 1 : -1;
      box(root, black, tvSide * (L - 0.047), 1.42, 1.31, 0.092, 0.602, 1.064);
      box(root, screen, tvSide * (L - 0.101), 1.42, 1.31, 0.024, 0.545, 1.014);
      box(
        root,
        "+#f87943",
        tvSide * (L - 0.104),
        1.127,
        1.76,
        0.012,
        0.011,
        0.021,
      );
    } else print(-1, 1.53, 1.53);
    box(root, white, -L + 0.19, 2.25, 0.88, 0.35, 0.36, 0.98);
    box(root, black, -L + 0.36, 2.14, 0.88, 0.018, 0.045, 0.91);
  }
  if (p.cafe) {
    const spacing = 2.14,
      row = 1.96;
    const barX = L - 0.59;
    box(root, wood, barX, 0.53, d * 0.5, 1, 1.06, d - 2);
    box(
      root,
      deep ? black : "#f3ead4",
      barX,
      1.08,
      d * 0.5,
      1.14,
      0.076,
      d - 1.85,
    );
    block(barX, d / 2, 1.14, d - 1.85);
    for (let j = 0; j < 3; j++) {
      box(root, wood, L - 0.2, 1.51 + j * 0.44, d / 2, 0.4, 0.06, d - 2);
      box(
        root,
        "+#ffd8a1",
        L - 0.36,
        1.47 + j * 0.44,
        d * 0.5,
        0.027,
        0.017,
        d - 2,
      );
      for (let i = 0; i < Math.floor((d - 2) / 0.186); i++) {
        if (rand() < 0.17) continue;
        const bz = 1.13 + i * 0.186,
          by = 1.54 + j * 0.44;
        const sy = 0.137 + 0.071 * rand();
        const color = [
          accent,
          "#575a3b",
          "#422a21",
          "#734230",
          "#33372d",
          "#e5ddc8",
        ][Math.floor(rand() * 6)];
        tube(root, color, L - 0.25, by + sy * 0.5, bz, 0.096, sy, 0.096);
        tube(root, color, L - 0.25, by + sy + 0.038, bz, 0.039, 0.092, 0.039);
        tube(root, brass, L - 0.25, by + sy + 0.083, bz, 0.047, 0.028, 0.047);
        tube(
          root,
          rand() > 0.3 ? "#dfccb0" : accent,
          L - 0.25,
          by + sy * 0.39,
          bz,
          0.099,
          0.074,
          0.099,
        );
      }
    }
    if (deep || f === "bakery") {
      const steel = new T.MeshStandardMaterial({
        color: "#bdc2c1",
        roughness: 0.18,
        metalness: 0.66,
      });
      const mid = d * 0.56;
      box(root, steel, barX, 1.358, mid, 0.51, 0.482, 1.11);
      box(root, black, barX - 0.263, 1.349, mid, 0.021, 0.235, 1.01);
      box(root, steel, barX - 0.332, 1.165, mid, 0.21, 0.054, 1.07);
      for (let i = -1; i <= 1; i++) {
        const bz = mid + i * 0.314;
        tube(root, steel, barX - 0.33, 1.443, bz, 0.102, 0.077, 0.102);
        tube(root, white, barX - 0.33, 1.234, bz, 0.085, 0.077, 0.085);
        tube(root, white, barX, 1.638, bz, 0.095, 0.078, 0.095);
      }
    }
    const banner = sign("COFFEE   /   FRESHLY BREWED", "#ffe1aa", "#392923");
    box(root, banner, L - 0.11, 2.824, d * 0.57, 0.11, 0.39, 2.714);
    for (let i = 0; i < 4; i++) {
      const z = 1.4 + (i * (d - 2.8)) / 3;
      pot(root, barX, 1.12, z, 0.59);
    }
    for (let i = 0; i < (p.counter || 0); i++) {
      const z = d * 0.5 + (i - (p.counter - 1) / 2) * 1.04;
      tube(decor, black, L - 1.61, 0.33, z, 0.072, 0.66, 0.072);
      tube(decor, accent, L - 1.61, 0.7, z, 0.49, 0.12, 0.49);
      block(L - 1.61, z, 0.5, 0.5, decor);
    }
    const start = -L + 1.05;
    for (let j = 0; j < p.cols; j++)
      for (let i = 0; i < p.rows; i++) {
        const x = start + j * spacing,
          z = 1.43 + i * row;
        table(x, z, 0.95, 0.73);
        if ((i + j) % 3 === 1) {
          const linen = texture("linen", "#baaba1");
          box(decor, linen, x - 0.14, 0.771, z + 0.17, 0.48, 0.012, 0.18);
          tube(decor, "#ebe1d0", x - 0.19, 0.788, z + 0.17, 0.21, 0.025, 0.21);
          for (let k = 0; k < 4; k++)
            soft(
              decor,
              "#af582c",
              x - 0.24 + k * 0.035,
              0.829,
              z + 0.17,
              0.06,
              0.068,
              0.127,
              0.15 * k,
            );
        }
        chair(x, z - 0.58, -1);
        chair(x, z + 0.58, 1);
        if ((i + j) % 3 === 0) {
          const menu = sign("MENU", "#f3cd8d", "#534236");
          box(decor, black, x - 0.338, 0.871, z - 0.16, 0.193, 0.226, 0.038);
          box(decor, menu, x - 0.338, 0.91, z - 0.138, 0.176, 0.075, 0.009);
          box(decor, wood, x - 0.338, 0.789, z - 0.16, 0.22, 0.057, 0.112);
        } else if ((i + j) % 2 === 0 && f === "mint") {
          tube(decor, white, x - 0.24, 0.78, z, 0.32, 0.03, 0.32);
          for (let k = 0; k < 3; k++)
            tube(
              decor,
              "#d5924c",
              x - 0.24,
              0.82 + 0.038 * k,
              z,
              0.238,
              0.038,
              0.238,
            );
          soft(decor, "#fff2c9", x - 0.24, 0.92, z, 0.082, 0.03, 0.08);
        }
        if (j === 0 && (f === "bakery" || f === "oak" || f === "river")) {
          soft(decor, fabric, -L + 0.22, 0.43, z, 0.42, 0.39, 1.92);
          soft(decor, accent, -L + 0.08, 0.85, z, 0.16, 0.65, 1.92);
        }
        block(x, z, 1, 1.68, decor);
        if ((i + j) % 3 === 1) pot(decor, x - 0.23, 0.77, z, 0.34);
        if (i % 2 === 0) pendant(x, z, 2.05);
      }
    if (p.terrace)
      for (const side of [-1, 1]) {
        const x = side * 1.42;
        table(x, -0.6, 0.77, 0.58);
        chair(x - 0.61, -0.58, 1);
        chair(x + 0.61, -0.58, -1);
        block(x, -0.6, 1.75, 0.82, decor);
      }
    if (f === "bakery" || f === "oak")
      box(
        root,
        f === "bakery"
          ? texture("brick", "#ba7e52", 4, 3)
          : texture("tile", "#efe9d6", 4, 3),
        L - 0.02,
        h * 0.5,
        d * 0.5,
        0.04,
        h,
        d,
      );
    const label = sign(
      p.title,
      deep ? "#ffbb79" : "#ffe9b5",
      deep ? "#812e31" : "#25504c",
    );
    box(root, label, -L + 0.03, 2, d / 2, 0.064, 0.6, 3.35);
    box(root, label, 0, 2.21, d - 0.06, 3, 0.48, 0.045);
    if (f === "bakery") {
      box(root, wood, -L + 1.5, 0.51, d - 1.4, 2.46, 1, 0.84);
      block(-L + 1.5, d - 1.4, 2.46, 0.84);
      for (let i = 0; i < 6; i++)
        soft(
          root,
          "#c78542",
          -L + 0.57 + i * 0.38,
          1.06,
          d - 1.4,
          0.27,
          0.18,
          0.48,
        );
    }
    for (let i = 1; i < p.rows; i += 2)
      if (Math.abs(1.5 + i * 1.96 - d / 2) > 2) print(-1, 1.5 + i * 1.96, 1.73);
    for (const s of [-1, 1]) pot(decor, s * (L - 0.47), 0, 0.49, 1.74);
    const aisle = start + spacing * (Math.floor(p.cols / 2) - 0.5);
    views.push(
      [
        "客席",
        aisle,
        d - (deep ? 4.6 : 2),
        deep ? -0.56 : f === "bakery" ? 0.32 : -0.24,
        -0.16,
      ],
      ["窓辺", aisle, 1.2, Math.PI, -0.09],
      [
        p.counter ? "カウンター側" : "奥の席",
        start + (p.cols - 1.5) * spacing,
        d * 0.65,
        -1.17,
        -0.18,
      ],
    );
    if (p.terrace) views.push(["テラス", 0, -0.67, 0, -0.1]);
  } else if (p.hotel) {
    const side = f === "ink" ? -1 : 1;
    bath(-1, Math.min(1.39, w - 0.94), 1.99);
    const z = 1.17;
    bed(
      side * (L - (f === "indigo" ? 1.015 : 1)),
      z,
      p.bed,
      side,
      f === "indigo" ? 2.03 : 1.99,
    );
    const deskZ = d - 2.43;
    const carpet = texture("linen", f === "ink" ? "#745337" : "#626374");
    box(root, carpet, 0, 0.013, d / 2, w, 0.018, d);
    box(root, wood, side * (L - 0.19), 0.346, 2.132, 0.372, 0.66, 0.38);
    box(root, brass, side * (L - 0.19), 0.54, 2.321, 0.136, 0.022, 0.019);
    box(root, wood, side * (L - 0.081), 1.3, 1.36, 0.158, 0.086, 2.21);
    box(root, "+#ffdc93", side * (L - 0.136), 1.249, 1.36, 0.035, 0.014, 2.17);
    box(root, wood, -L + 0.52, 0.76, deskZ, 1.04, 0.077, 0.47);
    block(-L + 0.52, deskZ, 1.04, 0.47);
    const mirror = a.glazing?.("#adb4bc") || black;
    box(root, mirror, -L + 0.49, 1.51, deskZ + 0.17, 0.81, 0.68, 0.034);
    pot(decor, -L + 0.19, 0.8, deskZ, 0.4);
    pendant(side * (L - 0.34), 2.12, 1.58);
    for (let i = 0; i < 17; i++)
      box(
        root,
        f === "ink" ? "#483d3f" : accent,
        side * (L - 0.02),
        1.48,
        0.36 + i * 0.105,
        0.04,
        1.99,
        0.065,
      );
    views.push(
      ["客室", L - 0.49, d - 1.72, 0.39, -0.18],
      ["ベッド脇", L - 0.42, 2.18, 0.89, -0.32],
      ["入口", L - 0.48, d - 0.32, 0.03, -0.08],
    );
  } else {
    const multi = p.item.layout.endsWith("LDK"),
      dk = p.item.layout === "1DK",
      one = p.item.layout === "1K";
    const side = p.side;
    bath(side, multi ? 1.72 : 1.18, multi ? 2.47 : 2.61);
    if (multi) {
      const split = -L + 1.94;
      const two = p.item.layout === "2LDK";
      wall(split, 1.19, 0.09, 2.38);
      wall(-L + 0.97, 3.37, 1.94, 0.085);
      bed(-L + 0.68, 1.61, 0.99, 0);
      if (two) {
        wall(split, 4.68, 0.09, 2.62);
        wall(-L + 0.97, 6.9, 1.94, 0.085);
        bed(-L + 0.68, 4.79, 0.94, 0);
        kitchen(1, 4.72, 1.87);
      } else kitchen(1, 5.96, 1.84);
      table(1.55, 3.29, 1.13, 0.78);
      chair(1.55, 3.96, 1);
      block(1.55, 3.5, 1.2, 1.57, decor);
      soft(
        decor,
        texture("linen", accent),
        L - 0.46,
        0.43,
        1.45,
        0.8,
        0.68,
        1.73,
      );
      soft(
        decor,
        texture("linen", fabric),
        L - 0.09,
        0.78,
        1.45,
        0.16,
        0.84,
        1.73,
      );
      block(L - 0.46, 1.45, 0.82, 1.73, decor);
      pot(decor, 0.04, 0, 0.55, 1.4);
      pendant(1.55, 3.29, 1.98);
      views.push(
        ["リビング", 0.44, 4.65, -0.12, -0.15],
        ["寝室", -L + 1.51, 2.95, 0.44, -0.24],
        ["玄関", 0, d - 0.55, -0.04, -0.12],
      );
      if (two) views.push(["洋室2", -L + 1.51, 6.39, 0.42, -0.2]);
    } else {
      const hab = p.item.id === "100540393584";
      kitchen(hab ? 1 : -side, d - (hab ? 3.87 : 2.5), 1.47);
      if (one || dk) {
        const z = dk ? 2.65 : 4.38;
        for (const sign of [-1, 1])
          wall((sign * (L + 0.48)) / 2, z, L - 0.48, 0.085);
      }
      if (one) {
        const z = side > 0 ? 3.75 : 0.47;
        box(root, wood, -L + 0.24, 1.15, z, 0.48, 2.3, 0.79);
        block(-L + 0.24, z, 0.48, 0.79);
      }
      const mirror = f === "slate" || f === "honey";
      const sideBed = mirror ? -1 : 1;
      bed(sideBed * (L - 0.55), 1.38, 0.94, 0);
      table(sideBed * (-L + 0.35), 1.23, 0.57, 1.16);
      chair(sideBed * (-L + 0.73), 1.53, 1);
      block(sideBed * (-L + 0.49), 1.3, 0.94, 1.25, decor);
      pot(decor, sideBed * (-L + 0.33), 0, 2.45, 1.18);
      const rug = texture("linen", "#cbaf86");
      box(decor, rug, 0, 0.026, 1.63, 1.08, 0.029, 1.82);
      for (const s of [-1, 1]) {
        for (let j = 0; j < 3; j++)
          box(
            decor,
            "#805443",
            0,
            0.043,
            1.63 + s * (0.765 + 0.034 * j),
            1.06,
            0.003,
            0.015,
          );
        for (let j = 0; j < 58; j++)
          box(
            decor,
            rug,
            j * 0.018 - 0.51,
            0.024,
            1.63 + s * 0.93,
            0.01,
            0.007,
            0.08,
          );
      }
      const tx = sideBed * (-L + 0.35);
      box(decor, black, tx, 0.781, 1.22, 0.388, 0.026, 0.252);
      box(decor, "#364957", tx, 0.91, 1.12, 0.387, 0.245, 0.022);
      box(decor, "#829da7", tx, 0.91, 1.133, 0.36, 0.224, 0.004);
      for (let i = 0; i < 8; i++)
        box(
          decor,
          "#6e7679",
          tx,
          0.796,
          1.149 + i * 0.019,
          0.338,
          0.005,
          0.013,
        );
      for (let i = 0; i < 4; i++) {
        box(
          decor,
          ["#384853", "#b8946d", "#9e6940", "#375c52"][i],
          tx,
          0.79 + i * 0.034,
          1.66,
          0.242,
          0.033,
          0.164,
        );
        box(decor, "#ebdfc8", tx, 0.79 + i * 0.034, 1.667, 0.238, 0.021, 0.158);
      }
      box(root, wood, sideBed * (L - 0.12), 1.57, 1.39, 0.23, 0.042, 1.44);
      for (let i = 0; i < 11; i++) {
        const h = 0.14 + rand() * 0.14;
        box(
          decor,
          ["#84736a", "#b39464", "#334453", "#819080", "#e3d5b9"][i % 5],
          sideBed * (L - 0.12),
          1.59 + h * 0.5,
          1.104 + i * 0.048,
          0.18,
          h,
          0.043,
        );
      }
      pot(decor, sideBed * (L - 0.13), 1.59, 0.849, 0.36);

      views.push(
        ["洋室", 0, dk ? 3.46 : 3.74, 0, -0.17],
        ["窓辺", 0, 0.42, Math.PI, -0.11],
        ["玄関", hab ? -0.56 : 0, d - 0.52, 0, -0.09],
      );
    }
  }
  // A soft contact shadow grounds objects without recomputing a screen-space pass.
  const ao = new T.MeshBasicMaterial({
    map: a.canvas(96, 96, (c) => {
      const g = c.createRadialGradient(48, 48, 4, 48, 48, 48);
      g.addColorStop(0, "#25150799");
      g.addColorStop(0.6, "#2515074d");
      g.addColorStop(1, "#25150700");
      c.fillStyle = g;
      c.fillRect(0, 0, 96, 96);
    }),
    transparent: true,
    depthWrite: false,
  });
  const plane = new T.PlaneGeometry(1, 1);
  for (const b of blocks)
    if (b.w > 0.15 && b.d > 0.15) {
      const shadow = new T.Mesh(plane, ao);
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(b.x, 0.024, b.z);
      shadow.scale.set(b.w * 1.6 + 0.32, b.d * 1.55 + 0.32, 1);
      (b.movable ? decor : root).add(shadow);
    }
  function clear(x, z, show = true) {
    const r = 0.16;
    if (p.terrace && z <= r) return Math.abs(x) < 0.36 && z > -1.03;
    return (
      Math.abs(x) < L - r &&
      z > r &&
      z < d - r &&
      !blocks.some(
        (b) =>
          (show || !b.movable) &&
          Math.abs(x - b.x) < b.w / 2 + r &&
          Math.abs(z - b.z) < b.d / 2 + r,
      )
    );
  }
  return { root, roof, outside, decor, blocks, views, clear };
}
