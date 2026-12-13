import * as T from "three";
import { architect } from "../neighborhood/architecture.js";

// The texture atlas is reserved for distant details. Window bays, shelves, book piles,
// hanging lamps and counters occupy different depths, including the store behind the door.
export async function shopMaterials() {
  async function quadrants(src, lit) {
    const img = new Image();
    img.src = src;
    await img.decode();
    return Array.from({ length: 4 }, (_, i) => {
      const tex = new T.Texture(img);
      tex.colorSpace = T.SRGBColorSpace;
      tex.anisotropy = 8;
      tex.repeat.set(0.489, 0.489);
      tex.offset.set((i % 2) * 0.5 + 0.005, i < 2 ? 0.505 : 0.005);
      tex.needsUpdate = true;
      return new T.MeshStandardMaterial({
        map: tex,
        emissiveMap: tex,
        emissive: 0xffe6ce,
        emissiveIntensity: lit ? 1.25 : i % 2 === 0 ? 0.41 : 0.04,
        roughness: 0.68,
      });
    });
  }
  const [stock, windows] = await Promise.all([
    quadrants(window.stock, true),
    quadrants(window.windows, false),
  ]);
  return { stock, windows };
}

export function arcadeDetails(world, route, art, bookAt) {
  const a = architect(),
    { box, tube, texture, leaf, soft } = a;
  const walnut = texture("wood", "#6a3824"),
    pine = texture("wood", "#cc905a"),
    metal = "#283332";
  const porcelain = new T.MeshStandardMaterial({
    color: 0xc6dce5,
    roughness: 0.22,
  });
  const amber = new T.MeshStandardMaterial({
    color: 0xcf7630,
    roughness: 0.19,
  });
  const linen = texture("linen", "#f9deb1");
  const brass = new T.MeshStandardMaterial({
    color: 0xa77b4b,
    metalness: 0.68,
    roughness: 0.26,
  });
  const bulb = new T.MeshStandardMaterial({
    color: 0xffc078,
    emissive: 0xffa14d,
    emissiveIntensity: 5,
  });
  const lit = new T.MeshStandardMaterial({
    color: 0xffbd72,
    emissive: 0xffd88a,
    emissiveIntensity: 2.1,
  });
  const bookColors = [
    "#853321",
    "#244552",
    "#435549",
    "#d9bf94",
    "#86582a",
    "#b3966c",
    "#34333e",
  ];
  const glass = a.glazing("#9ba4a0", 0.104);
  const sections = [];
  function group(distance, k) {
    const p = route.frame(distance, 3),
      g = new T.Group();
    g.position.set(p.x, p.y, p.z);
    g.rotation.y = p.yaw + (k > 0 ? Math.PI : 0);
    world.add(g);
    sections.push({ g, distance });
    return g;
  }
  function pendant(g, x, y, z, top = 3.24) {
    tube(g, metal, x, (y + top) / 2, z, 0.013, top - y, 0.013);
    tube(g, brass, x, y + 0.16, z, 0.067, 0.17, 0.067);
    leaf(g, bulb, x, y - 0.026, z, 0.224, 0.225, 0.224);
    for (let i = 0; i < 6; i++)
      tube(
        g,
        i === 5 ? lit : metal,
        x,
        y + 0.14 - 0.022 * i,
        z,
        0.116 + 0.058 * i,
        0.027,
        0.116 + 0.058 * i,
      );
  }
  function books(g, x, y, z, n, tilt = 0) {
    for (let i = 0; i < n; i++) {
      const w = 0.117,
        h = 0.225 + a.rand() * 0.131;
      const u = x + Math.cos(tilt) * w * i,
        v = z - Math.sin(tilt) * w * i;
      const spine = bookColors[Math.floor(a.rand() * bookColors.length)];
      for (let j = -1; j <= 1; j++) {
        const hh = h + (j === 0 ? 0 : a.rand() * 0.064 - 0.032),
          size = w / 3;
        box(
          g,
          j === 0
            ? spine
            : bookColors[Math.floor(a.rand() * bookColors.length)],
          u + j * size * Math.cos(tilt),
          y + hh / 2,
          v - j * size * Math.sin(tilt),
          size - 0.002,
          hh,
          0.213 + a.rand() * 0.019,
          tilt,
        );
      }
      for (const off of [0.057, h - 0.043])
        box(
          g,
          brass,
          u + 0.111 * Math.sin(tilt),
          y + off,
          v + 0.111 * Math.cos(tilt),
          w - 0.024,
          0.011,
          0.006,
          tilt,
        );
    }
  }
  function display(g, x, y, z, j) {
    if (j === 1) {
      books(g, x - 0.58, y, z, 11);
      return;
    }
    for (let i = -3; i <= 3; i++) {
      const u = x + 0.175 * i;
      if (j === 3) {
        tube(g, amber, u, y + 0.116, z, 0.134, 0.231, 0.134);
        tube(g, brass, u, y + 0.261, z, 0.055, 0.071, 0.055);
        tube(g, linen, u, y + 0.106, z, 0.136, 0.082, 0.136);
      } else if (j === 2) {
        const n = 1 + Math.floor(a.rand() * 4);
        for (let k = 0; k < n; k++) {
          const v = y + 0.04 + k * 0.054;
          leaf(g, porcelain, u, v, z, 0.162, 0.091, 0.162);
          tube(g, metal, u, v + 0.024, z, 0.15, 0.009, 0.15);
        }
      } else {
        tube(g, i % 2 ? porcelain : pine, u, y + 0.078, z, 0.149, 0.155, 0.149);
        tube(g, brass, u, y + 0.165, z, 0.159, 0.036, 0.159);
        tube(g, linen, u, y + 0.069, z, 0.15, 0.062, 0.15);
      }
    }
  }
  function bookstore(g) {
    const boards = texture("floor", "#d5a277");
    art.coat(boards);
    box(g, boards, 0, -0.098, -7.56, 6, 0.2, 8.04);
    box(g, walnut, 0, 3.45, -7.57, 6, 0.32, 8.13);
    for (let j = -4; j <= 4; j++)
      box(g, pine, j * 0.657, 3.246, -7.47, 0.081, 0.13, 7.73);
    box(g, walnut, 0, 1.65, -11.47, 6, 3.34, 0.2);
    for (const k of [-1, 1]) {
      box(g, art.stock[1], k * 1.42, 1.59, -11.26, 2.81, 3.18, 0.15);
      box(g, walnut, k * 2.904, 1.68, -7.6, 0.19, 3.44, 7.6);
      for (let i = 0; i < 3; i++) {
        box(
          g,
          art.stock[1],
          k * 2.74,
          1.51,
          -5.12 - i * 2.46,
          2.47,
          2.94,
          0.142,
          (-k * Math.PI) / 2,
        );
        box(g, pine, k * 2.586, 1.54, -3.94 - i * 2.46, 0.35, 3.12, 0.107);
      }
      for (let i = 0; i < 7; i++) {
        box(g, walnut, k * 2.579, 0.23 + i * 0.414, -7.61, 0.414, 0.048, 7.6);
        if (i % 2 === 0)
          books(
            g,
            k * 2.56,
            0.256 + i * 0.414,
            -8.22 - k * 1.39,
            24,
            (-k * Math.PI) / 2,
          );
      }
      box(g, walnut, k * 1.947, 1.52, -3.923, 1.91, 3.04, 0.153);
      box(g, art.stock[1], k * 1.947, 1.47, -3.812, 1.75, 2.69, 0.114);
      box(g, glass, k * 1.947, 1.51, -3.723, 1.79, 2.85, 0.046);
      box(g, brass, k, 1.49, -3.85, 0.058, 2.97, 0.218);
      for (let i = 0; i < 3; i++) pendant(g, k * 1.64, 2.59, -5 - i * 2.76);
    }
    box(g, pine, 0, 1.232, -11.03, 5.48, 0.08, 0.56);
    books(g, -2.51, 1.28, -10.943, 44);
    for (let i = 0; i < 3; i++) {
      const x = [-1.17, 0.38, 1.27][i];
      pendant(g, x, 2.26, -7.44);
      box(g, walnut, x, 0.435, -7.51, 0.16, 0.87, 0.62);
    }
    soft(g, pine, 0, 0.918, -7.51, 2.74, 0.12, 1.225);
    const covers = ["島を渡る", "瀬戸内紀行", "坂と海", "尾道散歩"];
    for (let i = -4; i <= 4; i++) {
      for (const k of [-1, 1]) {
        if (k === 1 && Math.abs(i) < 2) continue;
        const n = 1 + Math.floor(a.rand() * 6),
          z = -7.48 + k * 0.286;
        const x = i * 0.282;
        for (let j = 0; j < n; j++) {
          const y = 1 + j * 0.055,
            turn = (a.rand() - 0.5) * 0.17;
          box(g, "#ecdbbc", x, y, z, 0.244, 0.044, 0.349, turn);
          box(
            g,
            bookColors[(i + 4 + j) % 7],
            x,
            y + 0.026,
            z,
            0.25,
            0.009,
            0.358,
            turn,
          );
        }
        if (k === 1 && i % 2 === 0)
          box(
            g,
            a.sign(covers[(i / 2 + 2) % 4], "#362a22", "#ecd8b3"),
            x,
            1.012 + n * 0.055,
            z + 0.125,
            0.244,
            0.078,
            0.012,
          );
      }
    }
    for (let i = 0; i < 2; i++)
      a.pot(g, i ? 2 : -2, 0, i ? -10.2 : -4.74, 1.53);
    box(
      g,
      a.sign("しまなみ文庫", "#f3d8aa", "#243738"),
      0,
      2.52,
      -11.04,
      1.87,
      0.456,
      0.086,
    );
  }
  for (let i = 0; i < 41; i++) {
    const d = route.streetStart + i * 6 + 3;
    for (const k of [-1, 1]) {
      const g = group(d, k);
      if (k < 0 && d === bookAt) {
        bookstore(g);
        a.finish();
        continue;
      }
      if (k < 0 && i === 3) continue;
      if ((i * 3 + k) % 8 === 2) continue;
      const j = (i * 3 + (k === 1 ? 2 : 0)) % 8;
      const which = [0, 1, 3, 2, 0, 3, 2, 0][j];
      box(g, art.stock[which], 0, 1.51, -6.93, 5.92, 3.06, 0.08);
      box(g, walnut, 0, 3.114, -5.45, 6, 0.14, 3.2);
      box(g, walnut, 0, -0.05, -5.45, 6, 0.12, 3.2);
      for (const s of [-1, 1]) {
        box(g, walnut, s * 2.954, 1.48, -5.45, 0.1, 3.087, 3.2);
        pendant(g, s * 1.29, 2.25, -4.77, 3.12);
        box(g, pine, s * 1.742, 0.617, -4.568, 1.779, 0.091, 0.61);
        box(g, walnut, s * 1.742, 0.31, -4.568, 1.734, 0.592, 0.56);
        display(g, s * 1.742, 0.664, -4.57, which);
        box(g, pine, s * 1.742, 1.36, -4.64, 1.779, 0.048, 0.44);
        display(g, s * 1.742, 1.389, -4.68, (which + 2) % 4);
        box(g, lit, s * 1.742, 1.324, -4.46, 1.69, 0.019, 0.024);
      }
      a.finish();
    }
  }
  const lights = [0, 1, 2, 3].map(() => new T.PointLight(0xffae5f, 0, 6, 1.75));
  world.add(...lights);
  const inside = route.frame(bookAt, 3);
  return (s, dusk, book) => {
    for (const { g, distance } of sections)
      g.visible = Math.abs(s - distance) < 62;
    for (const [i, light] of lights.entries()) {
      const j = Math.floor((s - route.streetStart) / 6) + (i - 1);
      // Fade each lamp at a fixed side of the arcade as the light pool advances.
      const anchor = route.streetStart + 6 * j + 3;
      const falloff = 1 - T.MathUtils.smoothstep(Math.abs(anchor - s), 4, 9);
      light.intensity = j < 0 || j >= 41 ? 0 : (dusk ? 10 : 5.4) * falloff;
      const p = route.frame(anchor, 3),
        o = j % 2 === 0 ? 2.62 : -2.62;
      light.position.set(p.x + o * p.sin, p.y + 2.33, p.z + o * p.cos);
      if (book) {
        const z = -(i > 1 ? 9.38 : 5.6),
          x = i % 2 ? 1.46 : -1.46;
        light.position.set(
          inside.x + x * inside.cos + z * inside.sin,
          inside.y + 2.57,
          inside.z - x * inside.sin + z * inside.cos,
        );
        light.intensity = 5.34;
      }
    }
  };
}
