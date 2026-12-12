import * as T from "three";
import { land, rng } from "./atlas.js";
// These locations are separate studies. The connecting trails stay fictional.
export function waterfront({ scene, box, beam, block, add }) {
  const rngLocal = rng(628),
    stone = 0xaca79a;
  // Sand spit and flat opposite shore. Keep the bridge left of the offshore gate.
  add("orb", -21, -0.6, -99, 54, 0.94, 15, 0xceaa7f, null, "mirror");
  for (let j = 0; j < 150; j++) {
    const x = j * 2.4 - 163,
      h = 1 + rngLocal() * 3.6;
    add(
      "rock",
      x,
      h * 0.22,
      -157 + rngLocal() * 5,
      3.2,
      h * 0.7,
      3.1,
      0x415042,
      null,
      "mirror",
    );
  }
  for (let j = -18; j <= 18; j++) {
    const x = -84 + j * 4,
      deck = (i) => [-84 + i * 4, 3.6 + Math.exp(-((i * i) / 77)) * 6.45, -121];
    if (j < 18) {
      const a = deck(j),
        b = deck(j + 1);
      box(
        x + 2,
        (a[1] + b[1]) / 2,
        -121,
        4.08,
        1.12,
        5,
        0x8d9194,
        [0, 0, Math.atan2(b[1] - a[1], 4)],
        "mirror",
      );
      beam(
        [x, a[1] + 0.83, -118.6],
        [x + 4, b[1] + 0.83, -118.6],
        0.086,
        stone,
        "mirror",
      );
    }
    if ((Math.abs(j) >= 5 && j % 3 === 0) || Math.abs(j) === 5) {
      const y = deck(j)[1];
      box(x, y / 2 - 0.4, -121, 1.16, y, 3, stone, null, "mirror");
      box(x, y - 1, -121, 2.4, 0.86, 4, stone, null, "mirror");
    }
  }
  // The four legs bracing the two columns distinguish this landmark from a shrine gate.
  for (const s of [-1, 1])
    for (const t of [-1, 1]) {
      const a = s * 6 + t * 1.57;
      add(
        "tube",
        a,
        2.51,
        -88 + t * 1.83,
        0.45,
        5.3,
        0.45,
        0xcd452a,
        null,
        "mirror",
      );
      box(a, 5.19, -88 + t * 1.83, 1.44, 0.32, 1.34, 0x812a1e, null, "mirror");
      for (const h of [1.7, 3.65])
        beam([a, h, -88 + t * 1.83], [s * 6, h, -88], 0.16, 0xba351d, "mirror");
    }
  // The breakwater curves out into the shallows beside the beach.
  for (let j = 0; j < 19; j++) {
    const a = j * 0.067;
    box(
      -17 + 14 * (1 - Math.cos(a)),
      0.32,
      -6 - 14 * Math.sin(a),
      0.82,
      1.48,
      1.03,
      0x8b8275,
      [0, -a, 0],
      "mirror",
    );
  }
  for (let j = -22; j <= 22; j++) {
    box(
      j * 2,
      1.225,
      13,
      1.98,
      0.148,
      5.68,
      j % 2 ? 0xd6cabc : 0xe2d5c6,
      null,
      "cement",
    );
    for (const z of [10.15, 15.85])
      box(j * 2, 1.28, z, 2, 0.15, 0.27, stone, null, "cement");
  }
  const fronds = [],
    cols = [];
  const point = (p, c) => {
    fronds.push(...p);
    cols.push(...new T.Color(c).toArray());
  };
  for (const s of [-1, 1])
    for (let j = 0; j < 6; j++) {
      const x = s * (6.5 + j * 7.6),
        z = j % 2 ? 16.9 : 8.1,
        y = 1.23,
        h = 5.4 + rngLocal() * 1.9;
      block(x, z, 0.68, 0.68, h);
      const at = (f) => [x + s * 0.32 * f * f, y + h * f, z];
      for (let n = 0; n < 22; n++)
        beam(
          at(n / 22),
          at((n + 1) / 22),
          0.215 + rngLocal() * 0.044,
          n % 2 ? 0x73604a : 0x89725c,
        );
      const [cx, cy] = at(1);
      for (let k = 0; k < 17; k++) {
        const a = k * 2.4,
          r = 2.14 + rngLocal() * 1.81,
          lift = 1.8 - k * 0.216;
        const curve = (u) => [
          cx + r * Math.cos(a) * u,
          cy + lift * u + 4.1 * u * (1 - u),
          z + r * Math.sin(a) * u,
        ];
        for (let i = 0; i < 7; i++)
          beam(curve(i / 7), curve((i + 1) / 7), 0.032, 0x697230);
        for (let i = 1; i < 37; i++) {
          const f = i / 37,
            [px, py, pz] = curve(f);
          for (const d of [-1, 1]) {
            const w =
              d *
              (0.2 + Math.sin(Math.PI * f) * 0.52) *
              (0.81 + rngLocal() * 0.29);
            point([px, py, pz], 0x487541);
            point(curve(f + 0.036), 0x2e5334);
            point(
              [
                px - w * Math.sin(a) + Math.cos(a) * 0.42,
                py - Math.abs(w) * 0.91,
                pz + w * Math.cos(a) + Math.sin(a) * 0.42,
              ],
              k % 2 ? 0x94ad48 : 0x819844,
            );
          }
        }
      }
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(fronds, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  const crowns = new T.Mesh(
    geo,
    new T.MeshLambertMaterial({ side: T.DoubleSide, vertexColors: true }),
  );
  crowns.castShadow = true;
  scene.add(crowns);
}
export function signboard(
  scene,
  text,
  x,
  y,
  z,
  w,
  h,
  angle = 0,
  bg = "#f8eee0",
  fg = "#20644f",
) {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 128;
  const q = c.getContext("2d");
  q.fillStyle = bg;
  q.fillRect(0, 0, 1024, 128);
  q.fillStyle = fg;
  q.textAlign = "center";
  q.font = "bold 81px sans-serif";
  q.fillText(text, 512, 93, 978);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  const board = new T.Mesh(
    new T.PlaneGeometry(w, h),
    new T.MeshBasicMaterial({ map }),
  );
  board.position.set(x, y, z);
  board.rotation.y = angle;
  scene.add(board);
}

export function streetDetails({ box, beam, block, scene, add }) {
  // Diffuse arched shopping arcade and horizontal steel ties above the street.
  const white = 0xe6e3d7;
  const roof = new T.MeshLambertMaterial({
    color: 0xd8edee,
    emissive: 0x86785c,
    side: T.DoubleSide,
    transparent: true,
    opacity: 0.76,
  });
  for (let j = 0; j < 16; j++) {
    const a = ((j + 0.5) * Math.PI) / 16;
    const panel = new T.Mesh(new T.PlaneGeometry(1.063, 51), roof);
    panel.rotation.order = "ZXY";
    panel.rotation.x = -Math.PI / 2;
    panel.rotation.z = a - Math.PI / 2;
    panel.position.set(-63 + 5.24 * Math.cos(a), 12 + 5.24 * Math.sin(a), 54);
    scene.add(panel);
  }
  for (let j = 0; j < 13; j++) {
    const z = 29 + j * 4.17;
    const arc = (i) => [
      -63 + 5.18 * Math.cos((i * Math.PI) / 16),
      12 + 5.18 * Math.sin((i * Math.PI) / 16),
      z,
    ];
    for (let i = 0; i < 16; i++) beam(arc(i), arc(i + 1), 0.082, white);
    beam(arc(0), arc(16), 0.073, white);
    for (let i = 1; i < 8; i++) {
      const p = arc(i * 2);
      beam([p[0], 12, z], p, 0.028, white);
      beam(p, [p[0], p[1], z + 4.17], 0.063, white);
    }
    for (const x of [-67.59, -58.41]) {
      box(x, 9.09, z, 0.17, 6.26, 0.22, white, null, "cement");
      box(x, 11.7, z, 0.58, 0.22, 4.22, white, null, "cement");
      box(x, 11.54, z, 0.19, 0.1, 3.04, 0xfff7d5, null, "lamp");
    }
  }
  signboard(
    scene,
    "大須　東仁王門通",
    -63,
    11.46,
    46,
    4.5,
    0.91,
    0,
    "#8b2828",
    "#fff6dc",
  );
  // Machiya coffee shop. Warm second storey, eaves, lattice and a short green noren.
  const wood = 0x493429;
  const facade = (dx, y, dz, w, h, d, c) =>
    box(-58.3 - dx, y + 6, 49.4 + dz, w, h, d, c);
  facade(0, 3, 0, 0.66, 6.1, 6.84, wood);
  for (let j = 0; j < 22; j++) {
    facade(0.4, 1.37, 3.05 - j * 0.29, 0.14, 2.62, 0.063, 0x987153);
    facade(
      0.37,
      4.46,
      3.1 - j * 0.3,
      0.08,
      1.75,
      0.259,
      j % 4 ? 0xf6c17d : 0x6e4e32,
    );
    facade(0.64, 3.72, 3.1 - j * 0.3, 0.55, 0.13, 0.297, 0x525357);
  }
  for (let j = 0; j < 6; j++)
    facade(0.58, 2.34, 1.99 - j * 0.36, 0.055, 0.78, 0.35, 0x9dc360);
  for (const h of [3.97, 4.24, 4.52])
    facade(0.75, h, 0, 0.18, 0.076, 6.75, wood);
  for (let j = 0; j < 24; j++)
    add(
      "tube",
      -59,
      9.25,
      46.14 + j * 0.283,
      0.122,
      1.36,
      0.122,
      0x4e5151,
      [0, 0, 1.34],
    );
  signboard(
    scene,
    "珈琲ぶりこ",
    -59.5,
    9.87,
    51.86,
    2.32,
    0.62,
    -0.33,
    "#392920",
    "#ffdf9c",
  );
  for (const z of [47, 48.32]) {
    add("tube", -59.72, 6.92, z, 0.45, 0.06, 0.45, wood);
    add("tube", -59.72, 6.5, z, 0.065, 0.87, 0.065, wood);
  }
  block(-58.98, 49.4, 2.4, 6.66, 6, 6);
}
export function entrance({ box, beam, scene, block }) {
  const m = 0xd2dfd9;
  // Broad low gate with a central opening, canopy and ticket counters.
  for (const s of [-1, 1]) {
    const x = 64 + s * 9.8;
    box(x, 7.89, 47, 10, 3.84, 5.9, m, null, "cement");
    block(x, 47, 10, 6, 4, 6);
    for (let j = -3; j <= 3; j++) {
      box(x + j * 1.3, 8.12, 50, 0.997, 1.78, 0.15, 0x31535a, null, "cement");
      box(x + j * 1.3, 7.22, 50.18, 1.25, 0.16, 0.59, 0xf3f2f0, null, "cement");
    }
  }
  for (let j = -4; j <= 4; j++)
    box(64 + j * 3.72, 8.17, 50, 0.18, 4.33, 0.23, m, null, "cement");
  box(64, 10.15, 48, 31, 0.36, 5.38, 0xf1f1e5, null, "cement");
  signboard(
    scene,
    "東山動植物園　　Higashiyama Zoo & Botanical Gardens",
    64,
    10.26,
    50.78,
    26,
    1.69,
  );
  for (let i = 0; i < 6; i++)
    box(
      64,
      6.09 + i * 0.072,
      52.63 - i * 0.424,
      28,
      0.167,
      0.487,
      0xb3b3a3,
      null,
      "cement",
    );
  // Distant, slender observation tower. Elevated track behind the entrance.
  const tx = 73;
  for (let j = 0; j < 25; j++) {
    box(tx, 6.63 + 1.15 * j, 4, 3.07, 1.14, 3.07, 0x566e7b, null, "cement");
    box(tx, 7.22 + 1.15 * j, 4, 3.12, 0.106, 3.13, m, null, "cement");
  }
  for (const s of [-1, 1]) {
    beam([tx + s * 1.52, 6, 5.55], [tx + s * 1.52, 35, 5.55], 0.114, m);
    beam([tx + s * 1.52, 35, 5.55], [tx, 37.54, 4], 0.133, m);
  }
  box(66, 13.03, 28, 54, 0.68, 1.41, 0x78bba9, null, "cement");
  for (let i = 0; i < 5; i++)
    box(44 + 10 * i, 9.4, 28, 0.72, 7.3, 0.84, 0x82b9ad, null, "cement");
  for (let i = 0; i < 3; i++) {
    const x = 63 + i * 4.76;
    box(x, 14.47, 28, 4.59, 2, 1.98, 0xf3efe4, null, "cement");
    box(x, 15.48, 28, 4.38, 0.126, 1.94, 0xab3738, null, "cement");
    for (let j = -2; j <= 2; j++)
      box(x + j * 0.82, 14.73, 29, 0.7, 0.9, 0.08, 0x394657, null, "cement");
  }
}
export function plaza({ box, beam, block, add }) {
  const white = 0xd6d5cc;
  for (const [x, z, w, d] of [
    [64, 59, 24, 46],
    [-13, 104, 32, 40],
  ]) {
    for (let j = 0; j < d; j++)
      box(
        x,
        6.012,
        z - d * 0.5 + j + 0.5,
        w,
        0.106,
        0.992,
        j % 7 ? 0xbcbaad : 0x908b87,
        null,
        "cement",
      );
    for (let j = -w / 2; j < w / 2; j++)
      box(x + j, 6.068, z, 0.02, 0.005, d, 0x888580, null, "cement");
  }
  block(-23, 94, 12.6, 5.9, 0.64, 6);
  box(-23, 6.22, 94, 13, 0.38, 6, 0xa29c8b, null, "cement");
  box(-23, 6.43, 94, 12.4, 0.11, 5.55, 0x56aabe, null, "cement");
  beam([-17.4, 6.45, 94], [-19, 15.6, 94], 0.272, white);
  beam([-19, 15.6, 94], [-29, 6.46, 94], 0.272, white);
  // West of the planetarium, the horizontal H-IIB exhibit.
  add("tube", -25.8, 7.85, 89.89, 0.81, 14, 0.81, 0xf6f5eb, [
    0,
    0,
    Math.PI * 0.5,
  ]);
  add("tube", -24.76, 7.85, 89.89, 0.83, 5.82, 0.83, 0xe38b49, [
    0,
    0,
    Math.PI * 0.5,
  ]);
}
