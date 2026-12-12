import { waterfront, streetDetails, plaza, entrance } from "./field.js";
import * as T from "three";
import { land } from "./atlas.js";
const ink = 0x273142,
  wood = 0x734136,
  rust = 0xd33d1c,
  ivory = 0xffe5ac,
  brass = 0xffb33e,
  slate = 0x42526a;
export function buildings({ scene, add, box, beam, block, rand, pick }) {
  const tau = 2 * Math.PI;
  function gate(x, y, z, k, kind) {
    function tile(a, b, w, h, d, c, tilt = 0) {
      box(x + a * k, y + b * k, z, w * k, h * k, d * k, c, [0, 0, tilt], kind);
    }
    for (const sign of [-1, 1]) {
      const a = sign * 3;
      add(
        "tube",
        x + a * k,
        y + 3.7 * k,
        z,
        0.375 * k,
        8.9 * k,
        0.375 * k,
        rust,
        [0, 0, sign * 0.046],
        kind,
      );
      for (const [h, r, w, c] of [
        [0.25, 0.57, 0.8, ink],
        [0.84, 0.425, 0.25, brass],
        [7.87, 0.55, 0.4, wood],
      ]) {
        add(
          "tube",
          x + (a - sign * 0.046 * (h - 3.7)) * k,
          y + h * k,
          z,
          r * k,
          w * k,
          r * k,
          c,
          null,
          kind,
        );
      }
      for (let j = 0; j < 7; j++) {
        const f = j / 7;
        for (const [lift, c, thick] of [
          [0, rust, 0.44],
          [0.32, ink, 0.24],
        ])
          tile(
            sign * (f + 0.071) * 5.34,
            8.2 + lift + f * f * 0.53,
            0.87,
            thick,
            1.07 + lift,
            c,
            sign * 0.212 * f,
          );
      }
    }
    tile(0, 6.47, 8.92, 0.56, 0.55, rust);
    tile(0, 7.28, 0.67, 1.44, 0.4, rust);
  }
  gate(0, 0, -88, 2, "mirror");
  waterfront({ scene, box, beam, block, add });
  // Lanterns and textile signs mark the shopping street.
  function sign(text, x, y, z, angle, w, h) {
    const c = document.createElement("canvas");
    c.width = 256;
    c.height = 512;
    const q = c.getContext("2d");
    q.fillStyle = "#153039";
    q.fillRect(0, 0, 256, 512);
    q.strokeStyle = "#edc37a";
    q.lineWidth = 6;
    q.strokeRect(9, 9, 238, 494);
    q.font = "bold 124px serif";
    q.textAlign = "center";
    q.fillStyle = "#fff2c6";
    const chars = Array.from(text);
    chars.forEach((ch, i) =>
      q.fillText(ch, 128, 256 + (i - (chars.length - 1) / 2) * 139 + 38),
    );
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    const panel = new T.Mesh(
      new T.PlaneGeometry(w, h),
      new T.MeshBasicMaterial({ map: tex, side: T.DoubleSide }),
    );
    panel.position.set(x, y, z);
    panel.rotation.y = angle;
    scene.add(panel);
  }
  function townhouse(x, z, s, i) {
    if (s === 1 && i === 2) return;
    const y = 6,
      w = 6.69,
      d = 8;
    block(x, z, d, w, 8);
    box(x, y + 3.42, z, d, 6.84, w, 0xf0bf84);
    for (const side of [-1, 1]) {
      box(x + side * 2.3, y + 7.7, z, 5.7, 0.29, w + 0.48, ink, [
        0,
        0,
        -side * 0.4,
      ]);
      for (let j = 0; j < 19; j++)
        box(
          x + side * 2.3,
          y + 7.86,
          z - 3.48 + j * 0.385,
          5.7,
          0.105,
          0.128,
          slate,
          [0, 0, -side * 0.4],
        );
    }
    const face = (a, b, c, width, height, depth, col, r) =>
      box(x - s * a, y + b, z + c, width, height, depth, col, r);
    face(4.19, 3.7, 0, 2.86, 0.25, 7.3, ink, [0, 0, s * 0.23]);
    for (let j = 0; j < 6; j++) {
      face(4.03, 1.58, -2.75 + j * 1.1, 0.13, 2.89, 1.05, 0xfac16c);
      face(4.02, 5.4, -2.75 + j * 1.1, 0.1, 1.87, 1, ink);
    }
    for (let j = 0; j < 24; j++) {
      face(4.16, 1.62, -3.22 + j * 0.28, 0.117, 3, 0.085, wood);
      face(4.11, 5.44, -3.22 + j * 0.28, 0.1, 1.97, 0.068, wood);
    }
    for (const h of [0.25, 1.45, 3.05, 4.43, 5.53, 6.52])
      face(4.18, h, 0, 0.19, 0.12, w, wood);
    for (const j of [-1, 1]) {
      face(4.38, 1.71, j * 3.12, 0.24, 3.42, 0.25, wood);
      if (i % 3 === 1)
        add(
          "orb",
          x - s * 5.18,
          8.63,
          z + j * 2.63,
          0.33,
          0.53,
          0.33,
          0xff7439,
          null,
          "lamp",
        );
      if (i % 3 === 1) face(5.18, 3.18, j * 2.63, 0.28, 0.2, 0.28, ink);
    }
    const cloth = pick([0x275767, 0xb53c32, 0xbb6339, 0x364072]);
    for (let j = -2; j <= 2; j++)
      face(4.45, 2.69, j * 0.87, 0.068, 1.04, 0.84, cloth);
    if (i % 2 === 0)
      sign(
        (s === 1
          ? ["手芸", "古着", "雑貨", "大須"]
          : ["喫茶", "甘味", "茶屋", "衣料"])[(i / 2) % 4],
        x - s * 5.3,
        11.1,
        z - 0.6,
        s * 0.32,
        1.1,
        2.25,
      );
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 7; i++) townhouse(-63 + s * 9, 33 + i * 6.96, s, i);
  const local = { box, beam, add, block, scene };
  streetDetails(local);
  entrance(local);
  plaza(local);
  // Urban science centre, tiled sphere and twin wings.
  for (const s of [-1, 1]) {
    const x = -13 + s * 13;
    block(x, 81, 11, 15, 25);
    box(x, 18, 81, 11, 24, 15, 0x72858d, null, "cement");
    for (let i = 0; i < 8; i++) {
      box(
        x,
        7.8 + i * 2.96,
        81.2,
        11.18,
        1.71,
        15.16,
        0x334851,
        null,
        "cement",
      );
      box(x, 8.66 + i * 2.96, 81, 11.51, 0.23, 16, 0xe6dfcc);
    }
    for (let i = 0; i < 9; i++)
      box(
        x - 5 + i * 1.25,
        18,
        88.85,
        0.225,
        24,
        0.63,
        0x859093,
        null,
        "cement",
      );
  }
  add("orb", -13, 21, 81, 10.6, 10.6, 10.6, 0xd6e4ec, null, "glass");
  for (let j = -10; j <= 10; j++) {
    const a = j * 0.132;
    const g = new T.TorusGeometry(Math.cos(a) * 10.599, 0.032, 4, 64);
    const ring = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0x8193a3 }));
    ring.rotation.x = Math.PI / 2;
    ring.position.set(-13, 21 + Math.sin(a) * 10.6, 81);
    scene.add(ring);
  }
  block(-13, 81, 16, 14, 26);
  for (let j = 0; j < 9; j++)
    box(-13, 6 + j * 0.12, 86 - j * 0.72, 16, 1, 0.74, 0xd7bbb0);
  for (let i = 0; i < 38; i++) {
    const x = rand() * 170 - 85,
      z = 125 + rand() * 11,
      h = 6 + rand() * 24;
    if (Math.abs(x + 13) < 12 || Math.abs(x - 43) < 23 || land(x, z) < 4)
      continue;
    const w = 4 + rand() * 6;
    block(x, z, w, w, h);
    box(x, 5 + h / 2, z, w, h, w, pick([0x8997a8, 0xadb3b9, 0xa9bcc8]));
    for (let j = 1; j < h / 3; j++)
      box(x, 5 + j * 3, z, w + 0.1, 0.86, w + 0.1, 0x6f869b);
  }
  for (let i = 0; i < 10; i++) {
    const x = 46 + Math.sin(i * 0.62) * 4,
      z = 106 + Math.cos(i * 0.62) * 4;
    add("rock", x, land(x, z) + 0.31, z, 0.45, 0.74, 0.53, 0xccbb90);
  }
  const birds = [];
  const material = new T.MeshBasicMaterial({
    color: 0xfff3d5,
    side: T.DoubleSide,
  });
  for (let j = 0; j < 18; j++) {
    const g = new T.Group();
    for (const s of [-1, 1]) {
      const shape = new T.BufferGeometry();
      shape.setAttribute(
        "position",
        new T.Float32BufferAttribute(
          [
            0,
            0,
            0.14,
            s * 0.33,
            0.06,
            -0.19,
            s * 0.99,
            0.12,
            0.18,
            0,
            0,
            0.14,
            0,
            0,
            -0.17,
            s * 0.33,
            0.06,
            -0.19,
          ],
          3,
        ),
      );
      g.add(new T.Mesh(shape, material));
    }
    scene.add(g);
    birds.push(g);
  }
  return (t) =>
    birds.forEach((b, i) => {
      const a = 0.124 * t + i * 0.39;
      b.position.set(
        Math.sin(a) * (23 + i * 0.76),
        8 + Math.sin(a * 2 + i) * 1.2 + i * 0.28,
        Math.cos(a) * 12 - 23,
      );
      b.rotation.y = a + Math.PI / 2;
      b.rotation.z = 0.1 * Math.cos(a);
      b.children[0].rotation.z = Math.sin(t * 4 + i) * 0.44;
      b.children[1].rotation.z = -b.children[0].rotation.z;
    });
}
