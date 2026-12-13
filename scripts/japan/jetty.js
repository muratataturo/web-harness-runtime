import * as T from "three";
import { architect } from "../neighborhood/architecture.js";
import { facadeMap } from "../neighborhood/surfaces.js";
import { origin, pierHeight } from "./roam.js";
const red = "#bc3d22",
  blue = "#1f5968",
  white = "#f7efe3",
  iron = "#233338",
  steel = "#748389",
  gold = "#ebb064";
const sides = [-1, 1];
export function waterfront(scene, coat) {
  const g = new T.Group();
  g.position.set(origin.x, 0, origin.z);
  g.rotation.y = origin.yaw;
  scene.add(g);
  const a = architect(),
    b = (...args) => a.box(g, ...args),
    t = (...args) => a.tube(g, ...args);
  const stone = a.texture("cement", "#c2b29d"),
    oak = a.texture("wood", "#a87951"),
    deck = a.texture("floor", "#c39871"),
    ground = a.texture("tile", "#e2d8c4");
  coat(ground);
  coat(deck);
  const light = new T.MeshStandardMaterial({
    emissive: "#ffb163",
    emissiveIntensity: 3,
  });
  function lamp(x, y, z) {
    t(iron, x, y + 2.27, z, 0.091, 4.55, 0.091);
    t(iron, x, y + 0.41, z, 0.195, 0.82, 0.195);
    t(iron, x, y + 0.82, z, 0.234, 0.05, 0.234);
    t(iron, x, y + 4.51, z, 0.67, 0.095, 0.67);
    t(light, x, y + 4.32, z, 0.36, 0.32, 0.36);
    t(iron, x, y + 4.15, z, 0.43, 0.04, 0.43);
    for (const k of sides)
      t(iron, x + k * 0.18, y + 4.33, z, 0.025, 0.41, 0.025);
  }
  // Main sea-facing promenade and the perpendicular wooden pier.
  b(ground, 0, 4.001, 4.6, 64, 0.21, 18.8);
  b(ground, 0, 3.241, 49.5, 71.1, 0.21, 22, Math.PI / 2, Math.atan(1.54 / 71));
  b(stone, 0, 1.11, 96.6, 164, 2.91, 23.5);
  b(ground, 0, 2.55, 96.55, 164, 0.04, 23.4);
  for (let j = 0; j < 113; j++) {
    const z = 108.45 + j * 0.483;
    b(deck, 0, 2.485, z, 10.87, 0.167, 0.479);
    if (j % 3 === 0)
      for (const x of [-4.55, 4.55]) t(iron, x, 2.574, z, 0.055, 0.012, 0.055);
  }
  function ropes(x, z, width, axis) {
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(x, 3.55, z),
      new T.Vector3(x + width * 0.5 * (1 - axis), 3.21, z + width * 0.5 * axis),
      new T.Vector3(x + width * (1 - axis), 3.55, z + width * axis),
    ]);
    return new T.TubeGeometry(curve, 12, 0.037, 6, false);
  }
  const railmat = new T.MeshStandardMaterial({ color: "#8d7456" });
  for (const k of sides) {
    for (let i = 0; i <= 13; i++) {
      const z = 108.25 + i * 4.16,
        x = k * 5.2;
      t(oak, x, 1.77, z, 0.35, 3.99, 0.35);
      t(iron, x, 3.72, z, 0.39, 0.14, 0.39);
      for (let j = 0; j < 4; j++)
        t(railmat, x, 3.28 + j * 0.066, z, 0.396, 0.062, 0.396);
      if (i < 13) g.add(new T.Mesh(ropes(x, z, 4.16, 1), railmat));
    }
    for (let i = 0; i <= 18; i++) {
      const x = 5.25 + i * 4;
      t(iron, k * x, 3.1, 108, 0.089, 1.1, 0.089);
      if (i < 18)
        for (const y of [2.91, 3.22, 3.65])
          b(y > 3.4 ? oak : steel, k * (x + 2), y, 108, 4, 0.067, 0.071);
    }
    for (const z of [117, 134, 151]) {
      lamp(k * 4.25, 2.57, z);
      b(k < 0 ? blue : red, k * 3.88, 5.23, z, 0.65, 1.69, 0.034);
      b(iron, k * 3.87, 6.12, z, 0.9, 0.046, 0.046);
    }
    for (let j = 0; j < 69; j++)
      b(stone, k * 10, 1.72, 16 + j, 2.13, 3.42 - j * 0.045, 1.01);
    for (const x of [15, 32, 49, 66]) {
      const X = x * k;
      lamp(X, 2.57, 94);
      b(stone, X, 2.84, 99, 4, 0.61, 2.1);
      b("#476231", X, 3.15, 99, 3.83, 0.09, 1.94);
      a.tree(g, X, 3, 98.9, 8.3 + (x % 3), x % 2);
      for (let i = 0; i < 5; i++)
        b(oak, X, 3.09, 100.06 + i * 0.102, 3.86, 0.09, 0.096);
      for (const s of sides) b(iron, X + s * 1.4, 2.81, 100.32, 0.1, 0.56, 0.4);
    }
    for (const z of [23, 37, 51, 65, 79]) {
      const x = k * 6.55,
        y = pierHeight(z);
      b(stone, x, y + 0.2, z, 2.8, 0.52, 4.78);
      b("#4c6830", x, y + 0.46, z, 2.65, 0.085, 4.63);
      a.tree(g, x, y + 0.35, z, 7 + (z % 3), z % 3 === 0 ? 2 : 1);
      lamp(x - k * 1.33, y, z - 2.22);
      for (let j = -3; j <= 3; j++)
        b(oak, x - k * 1.41, y + 0.49, z + j * 0.42, 0.21, 0.06, 0.4);
    }
    for (let i = 0; i < 5; i++) {
      const z = 27 + i * 13;
      b(
        facadeMap("fronts", (i + (k > 0 ? 1 : 0)) % 4, 2, 1),
        k * 21,
        7.24,
        z,
        13.4,
        9 + 3 * (i % 3),
        17,
        (-k * Math.PI) / 2,
      );
      b(
        facadeMap("stores", (i * 3 + (k + 1)) % 8),
        k * 12.43,
        4.79,
        z,
        12.9,
        3.78,
        0.29,
        (-k * Math.PI) / 2,
      );
      b(iron, k * 11.43, 6.78, z, 2.36, 0.2, 13.16);
    }
  }
  for (let i = 0; i < 5; i++)
    b(iron, 0, 2.75 + 0.21 * i, 162.55, 10.45, 0.052, 0.055);
  for (const x of [-5.2, 0, 5.2]) t(oak, x, 2, 162.55, 0.24, 3.35, 0.24);
  // Passenger terminal with a stepped metal roof and a glazed waiting room.
  b(stone, -37, 2, 74, 43, 2.1, 27);
  b(white, -37, 6, 74, 38, 6, 21);
  b(a.glazing("#577680"), -37, 6.6, 84.6, 38, 4.9, 0.45);
  for (let i = -9; i <= 9; i++)
    b(iron, -37 + i * 2, 6.2, 84.92, 0.1, 5.83, 0.16);
  for (let i = 0; i < 4; i++) {
    b(blue, -51 + i * 9, 9.51, 74, 11.95, 0.47, 29, 0, 0.16);
    b(white, -51 + i * 9, 9.2, 74, 11.95, 0.085, 29, 0, 0.16);
  }
  b(
    a.sign("尾 道 港   /   ONOMICHI PORT", "#fff5d8", "#164354"),
    -37,
    7.76,
    85.18,
    16,
    1.85,
    0.16,
  );
  a.finish();
  const fleet = [];
  function ferry(x, z, size, dir, paint, speed) {
    const hull = new T.Group(),
      port = new T.Group();
    g.add(port);
    port.add(hull);
    hull.scale.setScalar(size);
    const B = (...args) => a.box(hull, ...args),
      TUBE = (...args) => a.tube(hull, ...args);
    const windows = a.glazing("#304956");
    // Swept hull sections widen above the waterline and close at the bow.
    const sections = [
      [-15, 3.4],
      [-13, 4.36],
      [6, 4.36],
      [10, 3.85],
      [13, 2.44],
      [15, 0.1],
    ];
    function band(y1, y2, f1, f2, color) {
      const faces = [];
      for (let i = 0; i < sections.length - 1; i++) {
        const [x, w] = sections[i],
          [u, d] = sections[i + 1];
        const v = (x, y, w, k) => [x + y * 0.26, y, k * w];
        for (const k of sides) {
          const A = v(x, y1, w * f1, k),
            B = v(x, y2, w * f2, k),
            C = v(u, y2, d * f2, k),
            D = v(u, y1, d * f1, k);
          faces.push(...A, ...B, ...C, ...A, ...C, ...D);
        }
      }
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(faces, 3));
      geo.computeVertexNormals();
      const mesh = new T.Mesh(
        geo,
        new T.MeshStandardMaterial({ color, side: T.DoubleSide }),
      );
      mesh.castShadow = mesh.receiveShadow = true;
      hull.add(mesh);
    }
    band(-1, 0.5, 0.72, 0.88, iron);
    band(0.5, 1.32, 0.88, 1, paint);
    band(1.32, 1.59, 1, 1.02, white);
    B(paint, -14.65, 0.7, 0, 0.15, 1.66, 6.53);
    B(white, -2, 1.57, 0, 24, 0.16, 8.45);
    B(white, -1, 3.14, 0, 17.76, 3.18, 6.65);
    B(paint, -1, 4.76, 0, 19.12, 0.24, 7.99);
    B(white, 3, 5.95, 0, 7.24, 2.19, 5.24);
    B(white, 3, 7.05, 0, 8.12, 0.24, 5.92);
    for (const k of sides) {
      B(windows, 3, 6.27, k * 2.66, 7.2, 1.05, 0.077);
      B(windows, 3 + k * 3.66, 6.27, 0, 0.09, 1.07, 5.37);
      for (let j = -3; j <= 3; j++)
        B(white, 3 + j, 6.26, k * 2.72, 0.064, 1.15, 0.077);
      for (let j = -6; j <= 6; j++) {
        B(windows, j * 1.27 - 0.91, 3.49, k * 3.39, 1.16, 1.29, 0.098);
        B(iron, j * 1.27 - 0.91, 2.74, k * 3.39, 1.16, 0.073, 0.081);
      }
      for (let j = -11; j < 9; j++)
        TUBE(steel, j, 2.17, k * 3.93, 0.047, 1.14, 0.047);
      for (const y of [1.9, 2.21, 2.64])
        B(steel, -1.4, y, k * 3.93, 19.6, 0.046, 0.051);
      for (const j of [-9, -4, 1, 6]) {
        const ring = new T.Mesh(
          new T.TorusGeometry(0.39, 0.117, 10, 28),
          new T.MeshStandardMaterial({ color: 0x202329 }),
        );
        ring.position.set(j, 1.35, k * 4.44);
        hull.add(ring);
      }
      B(
        a.sign("せ と う ち   SETOUCHI", "#ffeabd", "#153745"),
        -3,
        2.12,
        k * 3.46,
        8.2,
        0.79,
        0.16,
        k === 1 ? 0 : Math.PI,
      );
    }
    for (const j of [-6, -4]) {
      TUBE(iron, j, 5.77, 0, 0.91, 2.03, 0.91);
      TUBE(paint, j, 5.73, 0, 0.94, 1.03, 0.94);
    }
    TUBE(white, 3, 8.63, 0, 0.094, 3.27, 0.094);
    B(steel, 3, 9.03, 0, 0.091, 0.068, 3.19);
    TUBE(light, 3, 10.29, 0, 0.17, 0.17, 0.17);
    a.finish();
    fleet.push({ port, hull, x, z, dir, speed, size });
  }
  ferry(-20, 139, 0.85, 0.15, red, 0);
  ferry(43, 164, 0.65, 2.81, blue, 0);
  ferry(0, 208, 1, 0, blue, 3.6);
  ferry(0, 276, 0.68, Math.PI, red, -2.47);
  ferry(0, 241, 0.46, 0, white, 5.32);
  g.traverse((child) => child.layers.enable(3));
  return (time, evening) => {
    light.emissiveIntensity = evening ? 5 : 1.6;
    for (const { port, hull, x, z, dir, speed } of fleet) {
      const u = speed
        ? ((time * speed +
            8000 +
            (z === 208 ? 0.45 : z === 241 ? 0.61 : 0.31) * 800) %
            800) -
          400
        : x;
      port.position.set(
        u,
        0.24 + 0.066 * Math.sin(time * 1.3 + z),
        z + (speed ? Math.sin(u * 0.014) * 7 : 0),
      );
      port.rotation.y = dir;
      hull.rotation.x = 0.017 * Math.sin(time * 0.81 + z);
      hull.rotation.z = 0.006 * Math.sin(time + z);
    }
  };
}
