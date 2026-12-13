import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { origin, fromPlaza, pierHeight } from "./roam.js";
const TAU = Math.PI * 2;
const palettes = [
  [0x335263, 0x252c33, 0x2d1a18, 0x935238],
  [0xc69462, 0x283147, 0x201f21, 0x254445],
  [0x993d2c, 0x273443, 0x372624, 0x382c2c],
  [0x426059, 0x383234, 0x292327, 0xbc7950],
  [0xddddd5, 0x2a3846, 0x222023, 0xa46c37],
  [0x282832, 0x9b8369, 0x4b3027, 0x687272],
  [0x58608c, 0x292a32, 0x281f28, 0xdbb387],
];
// Each rigid link has a tailored cross-section, with the geometry joined per bone.
// Local +Z is forward. Coordinates are metres relative to the hip or shoulder joint.
const cache = new Map();
const fabric = new T.MeshStandardMaterial({
  roughness: 0.79,
  vertexColors: true,
  side: T.DoubleSide,
});
function tailor(id) {
  const key = id % 14;
  if (cache.has(key)) return cache.get(key);
  const [shirt, pants, hair, bag] = palettes[key % 7],
    skin = [0xc88058, 0xe2aa82, 0xcf9072, 0xb17454][key % 4];
  const long = key % 2,
    hat = key % 3 === 1,
    pack = key % 4 !== 2,
    sole = 0xe3dfd4,
    black = 0x1a191a;
  const parts = {};
  let pieces = [];
  function add(geo, color, x = 0, y = 0, z = 0) {
    geo.translate(x, y, z);
    const v = geo.index ? geo.toNonIndexed() : geo;
    v.deleteAttribute("uv");
    const rgb = new T.Color(color),
      array = new Float32Array(v.attributes.position.count * 3);
    for (let i = 0; i < array.length; i += 3) rgb.toArray(array, i);
    v.setAttribute("color", new T.BufferAttribute(array, 3));
    pieces.push(v);
  }
  function finish(name) {
    parts[name] = mergeGeometries(pieces);
    pieces = [];
  }
  function oval(color, x, y, z, rx, ry, rz, tilt = 0) {
    const geo = new T.SphereGeometry(1, 12, 9);
    geo.scale(rx, ry, rz);
    geo.rotateX(tilt);
    add(geo, color, x, y, z);
  }
  function strip(color, sections, x = 0, z = 0, wrinkle = 0) {
    const vertices = [],
      indices = [],
      n = 18;
    for (let i = 0; i < sections.length; i++) {
      const [y, w, d, offset = 0] = sections[i];
      for (let j = 0; j < n; j++) {
        const theta = (TAU * j) / n,
          f =
            1 +
            wrinkle *
              (Math.sin(theta * 7 + i * 0.47) + 0.4 * Math.sin(5 * theta - i));
        vertices.push(
          w * Math.cos(theta) * f,
          y,
          d * Math.sin(theta) * f + offset,
        );
        if (i) {
          const a = (i - 1) * n + j,
            b = (i - 1) * n + ((j + 1) % n);
          indices.push(a, a + n, b, b, a + n, b + n);
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    add(geo, color, x, 0, z);
  }
  strip(
    shirt,
    [
      [-0.09, 0.03, 0.025],
      [-0.08, 0.187, 0.136],
      [-0.061, 0.19, 0.14],
      [0.024, 0.18, 0.129],
      [0.05, 0.186, 0.13],
      [0.125, 0.166, 0.119],
      [0.26, 0.174, 0.13, 0.011],
      [0.36, 0.195, 0.136, 0.012],
      [0.447, 0.213, 0.107],
      [0.48, 0.155, 0.083],
      [0.512, 0.073, 0.068],
      [0.52, 0.02, 0.02],
    ],
    0,
    0,
    0.026,
  );
  strip(
    skin,
    [
      [0.48, 0.061, 0.059],
      [0.58, 0.063, 0.063],
      [0.62, 0.054, 0.055],
    ],
    0,
    0.012,
  );
  strip(shirt, [
    [0.458, 0.14, 0.105],
    [0.508, 0.105, 0.088],
    [0.556, 0.094, 0.084],
    [0.559, 0.062, 0.061],
  ]);
  oval(black, 0, 0.161, 0.129, 0.003, 0.242, 0.005);
  for (const k of [-1, 1]) {
    oval(shirt, k * 0.186, 0.416, 0.002, 0.068, 0.073, 0.082);
    if (pack) {
      oval(bag, k * 0.134, 0.339, 0.106, 0.027, 0.156, 0.023, -0.19);
      oval(bag, k * 0.135, 0.455, 0, 0.031, 0.053, 0.102);
    }
  }
  if (pack) {
    strip(
      bag,
      [
        [0.06, 0.076, 0.034],
        [0.078, 0.157, 0.073],
        [0.13, 0.165, 0.079],
        [0.389, 0.151, 0.085],
        [0.435, 0.137, 0.058],
        [0.46, 0.03, 0.015],
      ],
      0,
      -0.163,
      0.019,
    );
    oval(bag, 0, 0.18, -0.232, 0.138, 0.094, 0.04);
    oval(black, 0, 0.246, -0.256, 0.11, 0.006, 0.007);
    oval(0xecc89e, 0, 0.34, -0.247, 0.035, 0.021, 0.007);
  }
  finish("body");
  strip(skin, [
    [-0.138, 0.031, 0.041, 0.038],
    [-0.123, 0.058, 0.064, 0.029],
    [-0.059, 0.083, 0.096, 0.013],
    [0.011, 0.088, 0.099],
    [0.079, 0.084, 0.087],
    [0.124, 0.036, 0.043],
    [0.13, 0.002, 0.002],
  ]);
  oval(skin, 0, -0.052, 0.11, 0.012, 0.023, 0.015, -0.26);
  for (const k of [-1, 1]) {
    oval(skin, k * 0.087, -0.039, 0, 0.014, 0.029, 0.018);
    oval(0x422f2d, k * 0.034, -0.025, 0.104, 0.014, 0.0038, 0.0038);
    oval(hair, k * 0.033, -0.005, 0.102, 0.019, 0.003, 0.004);
  }
  oval(0x874d44, 0, -0.093, 0.102, 0.023, 0.003, 0.002);
  oval(hair, 0, 0.06, -0.006, 0.101, 0.094, 0.116);
  oval(hair, 0, -0.017, -0.061, 0.097, long ? 0.19 : 0.096, 0.067, 0.15);
  for (let i = 0; i < 14; i++) {
    const t = i * 0.284 - 0.24;
    oval(
      hair,
      0.089 * Math.cos(t),
      0.026 - 0.041 * Math.sin(t),
      -0.098 * Math.sin(t),
      0.018,
      long ? 0.124 : 0.052,
      0.026,
      0.19,
    );
  }
  if (long) oval(hair, 0, -0.097, -0.129, 0.056, 0.124, 0.055, 0.36);
  if (hat) {
    oval(bag, 0, 0.095, 0, 0.11, 0.079, 0.118);
    oval(bag, 0, 0.064, 0.091, 0.102, 0.009, 0.106, 0.094);
  }
  finish("face");
  strip(
    pants,
    [
      [-0.46, 0.056, 0.051],
      [-0.422, 0.07, 0.071],
      [-0.383, 0.074, 0.082, 0.012],
      [-0.27, 0.085, 0.083],
      [-0.123, 0.093, 0.107],
      [0.005, 0.096, 0.106],
      [0.054, 0.073, 0.067],
    ],
    0,
    0,
    0.026,
  );
  finish("thigh");
  strip(
    pants,
    [
      [-0.411, 0.049, 0.057],
      [-0.38, 0.065, 0.073],
      [-0.354, 0.058, 0.068],
      [-0.312, 0.064, 0.071],
      [-0.245, 0.058, 0.064],
      [-0.143, 0.069, 0.074, -0.012],
      [-0.025, 0.064, 0.065],
      [0.023, 0.069, 0.073],
      [0.05, 0.05, 0.058],
    ],
    0,
    0,
    0.03,
  );
  finish("shin");
  oval(key % 3 ? black : sole, 0, -0.022, 0.054, 0.063, 0.059, 0.139);
  oval(sole, 0, -0.057, 0.055, 0.065, 0.018, 0.143);
  oval(shirt, 0, 0.001, 0.048, 0.051, 0.039, 0.055);
  finish("shoe");
  strip(
    shirt,
    [
      [-0.317, 0.045, 0.049],
      [-0.285, 0.054, 0.062],
      [-0.218, 0.066, 0.062],
      [-0.11, 0.064, 0.068],
      [-0.05, 0.076, 0.078],
      [0.02, 0.062, 0.057],
    ],
    0,
    0,
    0.033,
  );
  finish("sleeve");
  strip(
    shirt,
    [
      [-0.268, 0.041, 0.048],
      [-0.236, 0.05, 0.054],
      [-0.162, 0.05, 0.053],
      [-0.07, 0.059, 0.065],
      [-0.023, 0.059, 0.06],
      [0.038, 0.047, 0.043],
    ],
    0,
    0,
    0.026,
  );
  oval(skin, 0, -0.314, 0, 0.03, 0.076, 0.041);
  oval(skin, 0, -0.301, 0.033, 0.023, 0.036, 0.023);
  finish("hand");
  cache.set(key, parts);
  return parts;
}
function person(i) {
  const parts = tailor(i),
    root = new T.Group();
  function attach(parent, name, x, y, z) {
    const m = new T.Mesh(parts[name], fabric);
    m.position.set(x, y, z);
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  const body = attach(root, "body", 0, 0, 0),
    head = attach(body, "face", 0, 0.682, 0.04);
  const legs = [-1, 1].map((k) => {
    const thigh = attach(root, "thigh", k * 0.09, 0, 0);
    const shin = attach(thigh, "shin", 0, -0.42, 0);
    const shoe = attach(shin, "shoe", 0, -0.402, 0);
    const arm = attach(body, "sleeve", k * 0.214, 0.415, 0);
    arm.rotation.z = 0.1 * k;
    const hand = attach(arm, "hand", 0, -0.29, 0);
    return { thigh, shin, shoe, arm, hand };
  });
  const size = 0.935 + 0.038 * (i % 4);
  root.scale.setScalar(size);
  function animate(t, speed) {
    const cycle = (t * speed) / (1.29 * size) + i * 0.253;
    const sway = speed ? Math.cos(cycle * TAU) : 0;
    const y = speed ? 0.829 - 0.019 * Math.cos(cycle * TAU * 2) : 0.872;
    body.position.y = y;
    body.rotation.y = -sway * 0.122;
    body.rotation.x = 0.044 + 0.01 * Math.sin(2 * t);
    head.rotation.y = 0.21 * Math.sin(t * 0.82 + i);
    head.rotation.x = 0.053 + 0.025 * Math.sin(t * 1.3);
    for (const [j, { thigh, shin, shoe, arm, hand }] of legs.entries()) {
      const phase = (cycle + j * 0.5) % 1;
      const step =
        phase < 0.5
          ? 0.5 - phase * 2
          : -0.5 + 0.5 * (1 - Math.cos((phase - 0.5) * TAU));
      const lift = phase < 0.5 ? 0 : Math.sin((phase - 0.5) * TAU);
      const z = speed ? 0.645 * step : j ? -0.08 : 0.08,
        h = y - 0.075 - (speed ? 0.113 * lift : 0);
      const bend = Math.acos(
        T.MathUtils.clamp(
          (h * h + z * z - 0.42 ** 2 - 0.402 ** 2) / (2 * 0.42 * 0.402),
          -1,
          1,
        ),
      );
      thigh.position.y = y;
      thigh.rotation.x =
        -Math.atan2(z, h) -
        Math.atan2(0.402 * Math.sin(bend), 0.42 + 0.402 * Math.cos(bend));
      shin.rotation.x = bend;
      shoe.rotation.x = -thigh.rotation.x - bend + (speed ? 0.26 * lift : 0);
      arm.rotation.x = 0.075 + (speed ? 0.32 * Math.cos(phase * TAU) : 0);
      hand.rotation.x = -0.21 - 0.17 * Math.max(-arm.rotation.x, 0);
    }
  }
  return { root, animate };
}
export function travelers(world, r) {
  const crowd = [];
  const add = (id, area, along, side, speed, dir) => {
    const actor = person(id);
    world.add(actor.root);
    crowd.push({ ...actor, area, along, side, speed, dir });
  };
  for (let i = 0; i < 23; i++)
    add(
      i,
      "arcade",
      8 + ((i * 37) % 223),
      i % 2 ? 1.43 : -1.31,
      i % 5 === 3 ? 0 : 0.92 + (i % 4) * 0.11,
      i % 2 ? -1 : 1,
    );
  for (let i = 0; i < 11; i++)
    add(
      i + 4,
      "road",
      16 + i * 21,
      i % 2 ? 1.66 : -2.17,
      i === 1 ? 0 : 1.15,
      i % 2 ? -1 : 1,
    );
  for (let i = 0; i < 12; i++)
    add(i + 7, "slope", 45 + 61 * i, i % 2 ? -0.84 : 0.8, 0.82, i % 2 ? -1 : 1);
  for (const args of [
    [2, 118, -1.22, 1.09, 1],
    [8, 151, 1.48, 0, 1],
    [3, 122, -2.05, 1.08, 1],
    [5, 147, 2, 1.12, -1],
    [7, 36, -1.6, 1, 1],
    [4, 76, 2.3, 1.2, -1],
    [10, 97, -2.5, 0, 1],
  ])
    add(args[0], "pier", ...args.slice(1));
  for (const [i, x, z] of [
    [1, 20, 5],
    [10, 20, -9],
    [5, 19, -5],
    [3, 18, -4.2],
  ])
    add(i, "hall", x, z, 0, 1);
  for (const [i, x, z] of [
    [2, -5, -7],
    [6, 8, -4],
    [11, 8.8, -4.2],
    [9, -12, -3],
  ])
    add(i, "plaza", x, z, 0, 1);
  const shadowGeometry = new T.PlaneGeometry(1, 1);
  shadowGeometry.rotateX(-Math.PI / 2);
  const shade = new T.InstancedMesh(
    shadowGeometry,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 q;void main(){q=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 q;void main(){gl_FragColor=vec4(.018,.009,.004,.56*max(0.,1.-4.*dot(q,q)));}`,
    }),
    crowd.length,
  );
  shade.frustumCulled = false;
  world.add(shade);
  const m = new T.Matrix4();
  function cycle(n, len) {
    return ((n % len) + len) % len;
  }
  return (time, eye) => {
    let count = 0;
    for (const { root, animate, area, along, side, speed, dir } of crowd) {
      let x, y, z, yaw;
      const distance = time * speed * dir;
      if (area === "pier" || area === "plaza") {
        const u = area === "pier" ? side : along,
          v = area === "pier" ? cycle(along + distance - 16, 140) + 16 : side;
        ({ x, z } = fromPlaza(u, v));
        y = pierHeight(v);
        yaw = origin.yaw + (dir < 0 ? Math.PI : 0);
      } else {
        const s =
          area === "arcade"
            ? r.streetStart + cycle(along + distance, 244)
            : area === "road"
              ? cycle(along + distance, 236)
              : area === "hall"
                ? r.end
                : r.streetEnd + cycle(along + distance, 750);
        const p = r.frame(s, area === "hall" ? 8 : 1);
        const off = area === "hall" ? along : 0;
        x = p.x + p.sin * side + p.cos * off;
        z = p.z + p.cos * side - p.sin * off;
        y = p.y + (off ? 0.01 : 0);
        yaw = p.yaw + (dir * Math.PI) / 2;
      }
      const dist = Math.hypot(x - eye.x, z - eye.z, eye.y - y);
      root.visible = dist < 69 && Math.hypot(x - eye.x, z - eye.z) > 0.56;
      if (!root.visible) continue;
      root.position.set(x, y, z);
      root.rotation.y = yaw;
      animate(time, speed);
      m.makeScale(0.84, 1, 0.73).setPosition(x, y + 0.023, z);
      shade.setMatrixAt(count++, m);
    }
    shade.count = count;
    shade.instanceMatrix.needsUpdate = true;
  };
}
