import * as T from "three";
import { architect } from "../neighborhood/architecture.js";
import { origin } from "./roam.js";

// Public south facade, gallery of shop windows and glass skylight.
// See scripts/japan/README.md for the architect's photos. Interior layout is illustrative.
export function station(scene, shops) {
  const g = new T.Group(),
    a = architect();
  g.position.set(origin.x, 4.11, origin.z);
  g.rotation.y = origin.yaw;
  scene.add(g);
  const b = (...args) => a.box(g, ...args),
    t = (...args) => a.tube(g, ...args);
  const stone = a.texture("cement", "#d8d5d0"),
    wall = a.texture("plaster", "#ede7d8"),
    floor = a.texture("tile", "#cebda5"),
    oak = a.texture("wood", "#b58866");
  const steel = "#828c8c",
    light = "#eaeee9",
    dark = "#3e4546",
    roof = "#404852";
  const glass = a.glazing("#90b2bd", 0.27),
    window = a.glazing("#7797a8", 0.55);
  const lamp = new T.MeshStandardMaterial({
    emissive: "#fff0c9",
    emissiveIntensity: 2.3,
    color: "#ffffff",
  });
  const panel = (draw, w = 1024, h = 192) =>
    new T.MeshBasicMaterial({ map: a.canvas(w, h, draw) });
  const name = panel((c) => {
    c.fillStyle = "#bbbdb9";
    c.fillRect(0, 0, 1024, 192);
    c.fillStyle = "#105787";
    c.textAlign = "center";
    c.font = "bold 101px sans-serif";
    c.fillText("尾 道 駅", 512, 133);
    c.font = "600 49px sans-serif";
    c.fillText("ONOMICHI", 181, 120);
    c.fillText("STATION", 827, 120);
  });
  shops.coat(floor);
  b(floor, 0, -0.225, -11, 64, 0.43, 51);
  b(dark, 0, 3.97, -35, 57, 8, 0.31);
  b(dark, 0, 7, -24.7, 12, 4, 0.24);
  for (let i = -8; i < 9; i++) {
    b(steel, i * 0.57, 7, -24.49, 0.054, 3.41, 0.17);
    b(light, i * 0.57, 2, -34.57, 0.081, 3.21, 0.17);
  }
  for (const y of [1.35, 2.15, 2.71]) b(lamp, 0, y, -34.63, 10, 0.055, 0.09);
  for (const k of [-1, 1]) {
    b(dark, k * 2.81, 1.26, -23.55, 0.93, 2.5, 0.84);
    b(
      a.sign(k === 1 ? "きっぷ" : "ご案内"),
      k * 2.81,
      2.33,
      -23.1,
      1.34,
      0.31,
      0.05,
    );
    b(lamp, k * 2.81, 1.67, -23.1, 0.69, 0.63, 0.09);
    b(steel, k * 2.81, 1.06, -22.99, 0.92, 0.21, 0.38);
    b(wall, k * 3.71, 2.11, -25.45, 0.22, 4.22, 10.28);
  }
  b(light, 0, 4.3, -27, 57, 0.41, 19);
  b(wall, 0, 7, -30, 57, 5, 10.5);
  b(roof, 0, 9.62, -26.6, 58, 0.29, 21.4);
  for (const k of [-1, 1]) {
    b(stone, k * 28.4, 4.3, -25, 0.32, 8.6, 20);
    b(wall, k * 17.4, 6.81, -21.2, 22.2, 4.58, 9);
    b(window, k * 17.25, 6.7, -16.56, 22, 3, 0.16);
    b(stone, k * 17.46, 4.5, -25, 22, 1.27, 19);
    b(floor, k * 17, 2.34, -26.5, 23, 0.26, 0.25);
    for (let j = 0; j <= 14; j++) {
      const x = k * (5.77 + 1.53 * j);
      b(light, x, 6.54, -16.37, 0.105, 3.64, 0.17);
      b(steel, x, 5.66, -15.88, 0.049, 1.18, 0.049);
      b(dark, x, 5.16, -15.88, 1.54, 0.075, 0.44);
    }
    for (let j = 0; j < 4; j++)
      b(steel, k * 17.3, 5.46 + 0.19 * j, -15.85, 23, 0.044, 0.044);
    // Glass shop fronts with shelves several metres behind them.
    for (let j = 0; j < 4; j++) {
      const x = k * (7.52 + j * 5.89);
      b(stone, x - k * 2.96, 2.05, -16, 0.64, 4.1, 1);
      for (let n = 0; n < 19; n++)
        b(light, x - k * 2.96, 0.16 + n * 0.194, -15.474, 0.638, 0.017, 0.044);
      b(glass, x, 1.96, -16.42, 5.36, 3.84, 0.042);
      for (const y of [0.22, 2.48, 3.24, 3.8])
        b(steel, x, y, -16.31, 5.53, 0.105, 0.13);
      for (const q of [-1.34, 0, 1.34])
        b(steel, x + q, 2, -16.31, 0.057, 3.84, 0.14);
      b(k > 0 ? oak : light, x, 2.92, -16.34, 5.22, 0.56, 0.038);
      if (k < 0)
        for (const [n, color] of ["#dd6527", "#168365", "#a53119"].entries())
          b(color, x, 2.78 + n * 0.126, -16.3, 5.2, 0.091, 0.029);
      b(
        shops.stock[(j + (k < 0 ? 1 : 0)) % 4],
        x,
        1.96,
        -19.88,
        5.93,
        3.98,
        0.132,
      );
      b(oak, x, 0.49, -17.88, 5.28, 0.96, 0.75);
      b(dark, x, 0.995, -17.88, 5.42, 0.089, 0.89);
      for (let n = -2; n <= 2; n++) {
        const X = x + n * 0.92;
        b(lamp, X, 2.28, -17.82, 0.171, 0.283, 0.171);
        t(dark, X, 3.09, -17.82, 0.025, 1.47, 0.025);
        t(dark, X, 2.41, -17.82, 0.375, 0.079, 0.375);
        for (let i = -1; i <= 1; i++) {
          t(
            i === 0 ? "#ad7341" : light,
            X + i * 0.238,
            1.156,
            -17.7,
            0.186,
            0.22,
            0.186,
          );
          t(dark, X + i * 0.238, 1.29, -17.7, 0.121, 0.028, 0.121);
        }
      }
      b(lamp, x, 3.84, -18.3, 4.61, 0.06, 0.16);
    }
    b(stone, k * 4.35, 1.94, -16.15, 0.81, 3.9, 1.3);
    b(wall, k * 4.35, 2.01, -18.7, 0.31, 4.02, 4.27);
    // Slender street lighting, double lanterns and the pole base.
    const X = k * 8.62;
    t("#365350", X, 2.71, -6.2, 0.107, 5.42, 0.107);
    t("#365350", X, 0.66, -6.2, 0.26, 1.32, 0.26);
    for (const d of [-1, 1]) {
      b("#365350", X + d * 0.26, 4.83, -6.2, 0.92, 0.065, 0.074, 0, d * 0.91);
      t(lamp, X + d * 0.58, 5.39, -6.2, 0.34, 0.53, 0.34);
      t("#365350", X + d * 0.58, 5.12, -6.2, 0.41, 0.071, 0.41);
      t("#365350", X + d * 0.58, 5.69, -6.2, 0.55, 0.107, 0.55);
      t("#365350", X + d * 0.58, 5.81, -6.2, 0.31, 0.19, 0.31);
    }
  }
  // Eaves with tile courses. The higher clerestory lights the concourse.
  for (let j = 0; j < 14; j++) {
    b(roof, 0, 4.38 + 0.146 * j, -13.49 - 0.314 * j, 58, 0.127, 0.38);
    b(dark, 0, 4.44 + 0.146 * j, -13.44 - 0.314 * j, 58, 0.038, 0.074);
  }
  for (let j = -113; j <= 113; j++)
    b(
      "#555c61",
      j * 0.255,
      5.38,
      -15.52,
      4.72,
      0.09,
      0.076,
      Math.PI / 2,
      0.435,
    );
  b(steel, 0, 4.31, -13.42, 58, 0.22, 0.28);
  b(light, 0, 4.14, -15.6, 58, 0.14, 4.73);
  b(stone, 0, 3.73, -15.96, 8.3, 1.19, 0.45);
  b(name, 0, 3.59, -15.711, 6.49, 1.19, 0.052);
  b(
    a.glazing("#78979b", 0.81),
    0,
    7.86,
    -16,
    5.2,
    0.12,
    12.3,
    Math.PI / 2,
    0.51,
  );
  for (let i = -4; i <= 4; i++)
    b(steel, i * 1.52, 7.95, -16, 0.072, 0.17, 5.29, Math.PI / 2, 0.51);
  b(steel, 0, 6.63, -13.71, 12.48, 0.143, 0.18);
  for (let i = -2; i <= 2; i++) {
    const x = i * 1.46;
    b(steel, x, 0.48, -29.3, 0.33, 0.95, 2.2);
    b(dark, x, 0.96, -29.3, 0.35, 0.12, 2.23);
    b("+#84eea5", x, 0.79, -28.18, 0.29, 0.09, 0.062);
  }
  b(
    a.sign("改札口    Tickets  /  Platforms", "#edeee8", "#183042"),
    0,
    2.58,
    -27.42,
    5.05,
    0.66,
    0.1,
  );
  for (let i = 0; i <= 9; i++) {
    const z = -17.2 - i * 1.67;
    b(lamp, 0, 4.04, z, 7.97, 0.052, 0.125);
    for (const k of [-1, 1])
      b(steel, k * 4.06, 3.61, z, 1.56, 0.102, 0.13, 0, k * 1.03);
  }
  // Freestanding shelves and the ascending stair profile at the west side.
  for (let i = 0; i < 20; i++) {
    const z = -22.1 - i * 0.411;
    b(stone, -8, 0.1 + i * 0.163, z, 2.34, 0.197, 0.46);
    b(light, -6, 0.239 + i * 0.163, z, 1.82, 0.064, 0.407);
    b(steel, -5.13, 0.126 + i * 0.081, z, 0.064, 0.237 + i * 0.163, 0.408);
  }
  for (let row = 0; row < 7; row++) {
    b(light, 7, 0.16 + row * 0.47, -24.5, 5.7, 0.052, 0.84);
    for (let i = 0; i < 7; i++)
      b(steel, 4.34 + i * 0.853, 0.38 + row * 0.47, -24.54, 0.046, 0.453, 0.83);
    for (let i = 0; i < 34; i++)
      if (a.rand() > 0.28)
        b(
          [oak, "#37516d", "#894029", light, "#659c94"][i % 5],
          4.53 + i * 0.145,
          0.33 + row * 0.47,
          -24.32,
          0.105,
          0.3,
          0.38,
        );
  }
  for (let i = 0; i < 27; i++) {
    b("#d8a32d", 0, 0.014, -27 + i * 1.01, 0.37, 0.027, 1.003);
    for (let j = -1; j <= 1; j++)
      b("#ffcb43", j * 0.092, 0.031, -27 + i * 1.01, 0.036, 0.015, 0.917);
  }
  a.finish();
  return g;
}
