import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
// Approximate water boundaries traced in metres from the included GSI ortho.
// Exclude bridge crossings. The model cannot tell a safe footpath from a road.
function polygon(c, points, cut = false) {
  c.globalCompositeOperation = cut ? "destination-out" : "source-over";
  c.beginPath();
  for (const p of points) c.lineTo(...p);
  c.closePath();
  c.fill();
}
export const water = {
  osaka(c) {
    polygon(c, [
      [-305, -26],
      [-119, -34],
      [-24, -38],
      [305, -39],
      [305, -16],
      [-30, -16],
      [-120, -13],
      [-305, -6],
    ]);
    c.globalCompositeOperation = "destination-out";
    for (const [x, width] of [
      [-213, 10],
      [-117, 42],
      [-27, 17],
      [151, 9],
      [242, 19],
    ])
      c.fillRect(x - width / 2, -60, width, 66);
  },
  oshiage(c) {
    polygon(c, [
      [-367, 64],
      [-306, 50],
      [-230, 50],
      [-173, 63],
      [219, 17],
      [367, 74],
      [367, 87],
      [219, 30],
      [-172, 77],
      [-230, 65],
      [-306, 64],
      [-367, 78],
    ]);
    c.globalCompositeOperation = "destination-out";
    for (const x of [-230, -102, 70, 242, 313]) c.fillRect(x - 7, 0, 14, 100);
  },
  yokohama(c) {
    // Coordinates in the 1104 x 684 m aerial image.
    c.save();
    c.translate(-552, -342);
    for (const row of [
      [
        [555, 0],
        [1104, 0],
        [1104, 332],
        [1065, 385],
        [980, 325],
        [1094, 154],
        [1005, 92],
        [881, 259],
        [803, 231],
        [724, 204],
        [662, 147],
        [554, 217],
        [506, 160],
        [630, 79],
      ],
      [
        [489, 171],
        [542, 227],
        [521, 240],
        [476, 179],
      ],
      [
        [235, 346],
        [221, 322],
        [462, 187],
        [510, 248],
        [426, 303],
        [368, 393],
        [502, 485],
        [547, 475],
        [610, 516],
        [595, 548],
        [513, 526],
        [432, 520],
        [156, 613],
        [205, 462],
        [335, 302],
        [326, 292],
      ],
      [
        [140, 633],
        [229, 595],
        [468, 553],
        [601, 572],
        [714, 646],
        [694, 684],
        [615, 684],
        [533, 610],
        [474, 603],
        [425, 659],
        [287, 649],
        [281, 684],
        [208, 684],
      ],
      [
        [0, 412],
        [0, 346],
        [101, 302],
        [129, 329],
        [82, 398],
      ],
      [
        [939, 415],
        [1016, 456],
        [958, 546],
        [888, 477],
        [907, 415],
      ],
    ])
      polygon(c, row);
    polygon(
      c,
      [
        [1044, 0],
        [1066, 0],
        [908, 236],
        [887, 228],
      ],
      true,
    );
    c.restore();
  },
};
// Static detail uses merged batches, moving structures use local coordinates.
function builder(parent) {
  const groups = new Map();
  function add(g, x, y, z, color, light = 0, angle = 0) {
    g.rotateZ(angle);
    g.translate(x, y, z);
    const k = color + "-" + light;
    if (!groups.has(k)) groups.set(k, { color, light, geos: [] });
    groups.get(k).geos.push(g);
  }
  const box = (x, y, z, w, h, d, color, l = 0, a = 0) =>
    add(new T.BoxGeometry(w, h, d), x, y, z, color, l, a);
  const post = (x, y, z, r, h, color) =>
    add(new T.CylinderGeometry(r, r, h, 12), x, y, z, color);
  function finish() {
    for (const { geos, color, light } of groups.values()) {
      const mesh = new T.Mesh(
        mergeGeometries(geos),
        new T.MeshLambertMaterial({
          color,
          emissive: light,
          side: T.DoubleSide,
        }),
      );
      mesh.castShadow = !light;
      mesh.receiveShadow = true;
      mesh.layers.enable(1);
      parent.add(mesh);
    }
  }
  return { add, box, post, finish };
}
function wheel(root) {
  const hub = new T.Group();
  hub.position.set(-49, 55, -18);
  hub.rotation.y = -0.64;
  root.add(hub);
  const support = builder(hub);
  for (const d of [-1, 1])
    for (const s of [-1, 1])
      support.box(11 * s, -27, 6 * d, 2, 60, 2, 0x099699, 0, s * 0.39);
  support.finish();
  const ring = new T.Group();
  hub.add(ring);
  const b = builder(ring);
  for (const z of [-3, 3])
    for (const r of [47, 49.5])
      b.add(new T.TorusGeometry(r, 0.41, 6, 120), 0, 0, z, 0xd6ece9, 0x439b98);
  for (let j = 0; j < 60; j++) {
    const a = (j * Math.PI) / 30,
      x = Math.cos(a),
      y = Math.sin(a);
    b.box(24 * x, 24 * y, 0, 47, 0.12, 0.12, 0x94ded4, 0x46818f, a);
    b.box(49 * x, 49 * y, 0, 1.1, 1.1, 6, 0xdef0c9, 0xf3b965);
    b.add(
      new T.SphereGeometry(1.65, 10, 8),
      49 * x,
      49 * y,
      0,
      [0xe85350, 0x259bac, 0xfcb04f][j % 3],
      0x814322,
    );
  }
  b.box(0, 0, 0, 11, 7, 10, 0x282c31);
  b.finish();
  return (t) => (ring.rotation.z = (t * Math.PI) / 450);
}
function districtLights(root) {
  const b = builder(root);
  for (const s of [-1, 1])
    for (let i = 0; i < 50; i++) {
      const x = -98 + i * 5,
        z = s > 0 ? -15 : -40;
      if (Math.abs(x + 27) < 10) continue;
      b.post(x, 1, z, 0.06, 1.9, 0x39383a);
      b.box(x, 1.04, z, 5, 0.09, 0.11, 0xbba78c);
      if (i % 4 === 0) {
        b.post(x, 2, z, 0.1, 4, 0x2d2928);
        b.box(x, 4, z, 0.52, 0.87, 0.52, 0xffd791, 0xffb44d);
      }
    }
  for (const x of [-35, -19]) {
    b.box(x, 2.05, -27, 0.18, 0.15, 23, 0x663523);
    for (let i = 0; i < 47; i++)
      b.box(x, 1.53, -38 + i * 0.48, 0.09, 1, 0.09, 0x653528);
  }
  const words = [
    "たこ焼",
    "なにわ",
    "甘味",
    "お好み焼",
    "うどん",
    "串かつ",
    "純喫茶",
    "おでん",
  ];
  const maps = words.map((word, i) => {
    const canvas = document.createElement("canvas");
    canvas.width = 192;
    canvas.height = 512;
    const c = canvas.getContext("2d");
    c.fillStyle = [
      "#d82916",
      "#194e8e",
      "#ffcb65",
      "#5e2429",
      "#167373",
      "#eee3cc",
      "#cd2042",
      "#212036",
    ][i];
    c.fillRect(0, 0, 192, 512);
    c.strokeStyle = c.fillStyle = i === 2 || i === 5 ? "#371829" : "#fff0bf";
    c.lineWidth = 5;
    c.strokeRect(8, 8, 176, 496);
    c.font = "900 110px serif";
    c.textAlign = "center";
    c.textBaseline = "middle";
    Array.from(word).forEach((ch, j) =>
      c.fillText(ch, 96, 256 + 118 * (j - (word.length - 1) / 2)),
    );
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    return new T.MeshBasicMaterial({ map, side: T.DoubleSide });
  });
  for (let j = 0; j < 33; j++) {
    for (const d of [-1, 1]) {
      const x = -91 + 7 * j,
        z = d < 0 ? -44 : -15.7;
      if (Math.abs(x + 27) < 15 || Math.abs(x + 5) < 7) continue;
      const h = 6.5 + ((j * 17) % 7) * 0.5 + Math.sin(j) * 1.2,
        y = h * 0.5 + 3 + (j % 4);
      const m = new T.Mesh(
        new T.PlaneGeometry(h * 0.34, h),
        maps[(j * 5 + 4 + d) % 8],
      );
      m.position.set(x, y, z);
      m.rotation.y = d === 1 ? Math.PI : 0;
      m.layers.enable(1);
      root.add(m);
      b.box(x, y, z + d * 0.26, h * 0.34 + 0.14, h + 0.18, 0.42, 0x262632);
      b.box(x, 3.2, z, 6, 0.16, 0.18, 0xffcb8f, j % 2 ? 0xfe752e : 0x13c8a8);
    }
  }
  b.finish();
}
// Five tiers and a finial approximate the missing roof profile at Hokan-ji.
function pagoda(root) {
  const hub = new T.Group();
  hub.position.set(-71, 0, -6);
  root.add(hub);
  const b = builder(hub);
  for (let i = 0; i < 5; i++) {
    const y = 8 + i * 6,
      r = 9.2 - i * 0.78;
    b.box(0, y - 2, 0, 1.48 * r, 5, 1.48 * r, 0x703823);
    for (let j = 0; j < 11; j++) {
      const w = r * (1 - 0.064 * j);
      b.box(0, y + 0.17 * j + 0.013 * j * j, 0, 2 * w, 0.34, 2 * w, 0x30373e);
    }
    for (const d of [-1, 1]) {
      b.box(0, y - 0.5, r * 0.91 * d, r * 1.83, 0.66, 0.32, 0xad4a23);
      b.box(r * 0.91 * d, y - 0.5, 0, 0.32, 0.66, r * 1.83, 0xad4a23);
      for (let j = -3; j <= 3; j++) {
        b.post(j * r * 0.235, y - 2, 0.742 * r * d, 0.24, 3.4, 0xae4f27);
        b.post(0.742 * r * d, y - 2, j * r * 0.235, 0.24, 3.4, 0xae4f27);
      }
    }
  }
  b.post(0, 40, 0, 0.23, 12, 0xa07737);
  for (let i = 0; i < 9; i++)
    b.post(0, 36 + i * 0.77, 0, 1.35 - 0.086 * i, 0.25, 0xab813a);
  b.add(new T.SphereGeometry(0.51), 0, 45, 0, 0xe6b457);
  b.finish();
}
export const decorate = {
  kyoto: pagoda,
  yokohama: wheel,
  osaka: districtLights,
};
