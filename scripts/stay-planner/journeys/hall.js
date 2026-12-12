import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import * as T from "three";
export function decorate(extra) {
  const hall = new T.Group();
  hall.position.set(22, 0, -211);
  hall.rotation.y = -0.083;
  const groups = new Map();
  function add(color, x, y, z, g) {
    if (!groups.has(color)) groups.set(color, []);
    g.translate(x, y, z);
    groups.get(color).push(g);
  }
  const red = 0xac2616,
    white = 0xd8c6a5,
    black = 0x282022,
    stone = 0xaba89c,
    gold = 0xd7a34d,
    wood = 0x632319;
  const box = (c, x, y, z, w, h, d) =>
    add(c, x, y, z, new T.BoxGeometry(w, h, d));
  const post = (c, x, y, z, r, h) =>
    add(c, x, y, z, new T.CylinderGeometry(r, r, h, 16));
  box(black, 0, 7, -0.5, 35, 11, 1.4);
  for (let i = 0; i < 13; i++)
    box(stone, 0, i * 0.18, 6 - i * 0.44, 19, 0.22, 0.52);
  box(stone, 0, 1.16, 0.58, 35, 2.36, 1.4);
  for (let side of [-1, 1]) {
    for (let k = 0; k < 14; k++)
      post(red, side * (9.8 + k * 0.51), 3.02, 1.53, 0.064, 1.2);
    box(red, side * 13, 3.6, 1.53, 7.5, 0.12, 0.17);
    box(wood, side * 13, 3.72, 1.53, 7.5, 0.12, 0.17);
  }
  for (let i = -3; i <= 3; i++) {
    let x = i * 4.9;
    box(wood, x, 6.1, 0.32, 4.4, 7, 0.18);
    for (let j = -6; j <= 6; j++)
      box(black, x + j * 0.31, 7, 0.47, 0.15, 4.75, 0.15);
    for (let j = 0; j < 8; j++)
      box(wood, x, 4.9 + j * 0.59, 0.55, 4.3, 0.084, 0.1);
  }
  for (let i = -3.5; i <= 3.5; i++) {
    const x = i * 4.79;
    post(red, x, 7.2, 1.15, 0.52, 10);
    post(black, x, 2.5, 1.15, 0.55, 0.48);
    for (let j = 0; j < 4; j++) {
      box(
        j % 2 ? white : red,
        x,
        10.26 + j * 0.47,
        1.2,
        1.48 + j * 0.82,
        0.36,
        1.55 + j * 0.43,
      );
      for (let k = -j; k <= j; k++)
        box(red, x + k * 0.56, 10.68 + j * 0.47, 1.48, 0.29, 0.47, 2.62);
    }
  }
  for (let j = 0; j < 4; j++)
    box(j % 2 ? red : wood, 0, 9.34 + j * 0.32, 0.94, 35, 0.27, 0.61);
  box(black, 0, 13, 1.53, 39, 0.5, 5);
  box(wood, 0, 12.7, 1.61, 39, 0.16, 5);
  for (let j = -54; j <= 54; j++)
    box(j % 5 ? white : red, j * 0.35, 12.38, 1.7, 0.17, 0.28, 4.9);
  for (let j = -24; j <= 24; j++) {
    const x = j * 0.89,
      up = 1.28 * (x / 21) ** 6;
    box(0x474851, x, 13.5 + up, 1.31, 0.92, 0.82, 6.5);
    add(
      0x5d5c59,
      x,
      13.72 + up,
      4.54,
      new T.CylinderGeometry(0.32, 0.32, 0.25, 14).rotateX(Math.PI / 2),
    );
  }
  add(
    0xa5150f,
    0,
    7.35,
    2.75,
    new T.SphereGeometry(1.57, 32, 24).scale(1, 1.29, 1),
  );
  for (const y of [5.48, 9.24]) post(black, 0, y, 2.75, 0.96, 0.4);
  post(gold, 0, 5.23, 2.75, 0.77, 0.21);
  post(black, 0, 10.9, 2.75, 0.05, 3.5);
  for (let j = -8; j <= 8; j++) {
    const r = 1.575 * Math.sqrt(1 - ((j * 0.21) / 2.03) ** 2);
    add(
      wood,
      0,
      7.35 + j * 0.21,
      2.75,
      new T.TorusGeometry(r, 0.014, 4, 32).rotateX(Math.PI / 2),
    );
  }
  for (const [color, array] of groups) {
    const mesh = new T.Mesh(
      mergeGeometries(array),
      new T.MeshLambertMaterial({ color }),
    );
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hall.add(mesh);
  }
  extra.add(hall);
}
