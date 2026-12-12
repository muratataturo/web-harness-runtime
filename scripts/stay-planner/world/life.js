import * as T from "three";
import { rng } from "./atlas.js";
import { halo } from "./detail.js";
// Lightweight characters use shared mesh primitives; only moving joints update.
export function inhabitants(scene) {
  const rand = rng(828);
  const ball = new T.SphereGeometry(1, 10, 8);
  const mats = new Map();
  function part(parent, x, y, z, w, h, d, c) {
    if (!mats.has(c)) mats.set(c, new T.MeshLambertMaterial({ color: c }));
    const mesh = new T.Mesh(ball, mats.get(c));
    mesh.scale.set(w, h, d);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  }
  function group(p, x, y, z) {
    const g = new T.Group();
    p.add(g);
    g.position.set(x, y, z);
    return g;
  }
  const fauna = [],
    visitors = [];
  for (let i = 0; i < 7; i++) {
    const s = i % 2 ? 1 : -1,
      x = 64 + s * (i < 2 ? 2.57 : 5.9 + rand() * 4.3),
      z = i < 2 ? 57 + i * 2 : 49 + rand() * 11;
    const body = group(scene, x, 6, z),
      neck = group(body, 0, 1.17, 0.36);
    body.scale.setScalar(0.81 + rand() * 0.45);
    const hide = i % 2 ? 0xb7693a : 0xd98d4d;
    part(body, 0, 0.99, 0, 0.34, 0.413, 0.745, hide);
    part(body, 0, 0.88, -0.08, 0.326, 0.36, 0.64, 0xffdfad);
    part(body, 0, 1.16, -0.638, 0.134, 0.18, 0.185, 0xfff0d5);
    part(neck, 0, 0.23, 0.075, 0.197, 0.5, 0.23, hide).rotation.x = 0.36;
    part(neck, 0, 0.64, 0.3, 0.231, 0.23, 0.306, hide);
    part(neck, 0, 0.57, 0.497, 0.147, 0.14, 0.18, 0xffe4ba);
    part(neck, 0, 0.631, 0.66, 0.111, 0.072, 0.067, 0x392b32);
    for (const a of [-1, 1]) {
      for (let j = 0; j < 8; j++)
        part(
          body,
          0.303 * a,
          1.06 + rand() * 0.115,
          rand() * 0.62 - 0.37,
          0.04,
          0.036,
          0.047,
          0xfff2c5,
        );
      part(
        neck,
        a * 0.194,
        0.878,
        0.198,
        0.102,
        0.236,
        0.057,
        hide,
      ).rotation.z = -a * 0.67;
      part(
        neck,
        a * 0.216,
        0.889,
        0.231,
        0.057,
        0.16,
        0.043,
        0xffc6a4,
      ).rotation.z = -a * 0.67;
      part(neck, a * 0.18, 0.685, 0.47, 0.047, 0.06, 0.039, 0x291f24);
      part(neck, a * 0.177, 0.71, 0.504, 0.016, 0.02, 0.012, 0xfff8ee);
      for (const b of [-1, 1]) {
        part(body, 0.17 * a, 0.48, b * 0.439, 0.074, 0.57, 0.093, hide);
        part(body, 0.17 * a, 0.072, b * 0.439, 0.077, 0.094, 0.124, 0x54352c);
      }
    }
    fauna.push({ body, neck, s });
  }
  for (let i = 0; i < 9; i++) {
    const sign = i % 2 ? 1 : -1;
    const body = group(
      scene,
      -63 + sign * (2.08 + rand() * 0.88),
      6.07,
      35 + i * 4.48,
    );
    const coat = [0x176279, 0xb84c36, 0x492d44, 0x36515b, 0xbf7248][i % 5],
      legs = [];
    body.scale.setScalar(0.83 + rand() * 0.32);
    part(body, 0, 1.58, 0, 0.227, 0.255, 0.231, 0xffc590);
    part(body, 0, 1.69, -0.04, 0.249, 0.211, 0.252, 0x433544);
    part(body, 0, 1.01, 0, 0.286, 0.473, 0.24, coat);
    part(body, 0, 1.372, 0, 0.247, 0.107, 0.236, 0xffb448);
    for (const s of [-1, 1]) {
      part(body, s * 0.235, 1.06, 0.037, 0.11, 0.307, 0.115, coat);
      part(body, s * 0.079, 1.59, 0.222, 0.021, 0.026, 0.011, 0x241d29);
      const leg = group(body, s * 0.111, 0.81, 0);
      part(leg, 0, -0.349, 0, 0.094, 0.421, 0.116, 0x2d293b);
      part(leg, 0, -0.748, 0.036, 0.107, 0.079, 0.171, 0x522c28);
      legs.push(leg);
    }
    visitors.push({ body, legs, sign });
  }
  return (t, eye) => {
    for (const [i, { body, neck, s }] of fauna.entries()) {
      const p = body.position;
      body.visible = p.distanceTo(eye) < 65;
      if (!body.visible) continue;
      const near = p.distanceTo(eye) < 7;
      const a = Math.sin(0.67 * t + i * 2.7);
      body.rotation.y = -s * (0.79 + a * 0.15);
      neck.rotation.y = near
        ? Math.max(
            -1,
            Math.min(1, Math.atan2(eye.x - p.x, eye.z - p.z) - body.rotation.y),
          )
        : 0.27 * Math.sin(t + i);
      neck.rotation.x = near
        ? -0.11 + 0.071 * Math.sin(t * 2.1 + i)
        : Math.max(0, a) * 1.9;
    }
    for (const [i, { body, legs, sign }] of visitors.entries()) {
      body.visible = body.position.distanceTo(eye) < 59;
      if (!body.visible) continue;
      body.rotation.y = sign * 1.28 + 0.32 * Math.sin(t * 0.48 + i);
      body.position.y = 6.07 + 0.018 * Math.sin(t * 2 + i);
      legs[0].rotation.x = 0.055 * Math.cos(t + i);
      legs[1].rotation.x = -legs[0].rotation.x;
    }
  };
}
// A shared finale for every itinerary length, above the water beyond the gate.
export function celebration(scene) {
  const rand = rng(192),
    count = 520;
  const pos = new T.BufferAttribute(new Float32Array(count * 3), 3);
  const colors = new T.BufferAttribute(new Float32Array(count * 3), 3);
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", pos);
  geo.setAttribute("color", colors);
  const stars = new T.Points(
    geo,
    new T.PointsMaterial({
      vertexColors: true,
      size: 2.14,
      transparent: true,
      map: halo(),
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  stars.frustumCulled = false;
  scene.add(stars);
  const directions = Array.from({ length: count }, () =>
    new T.Vector3(rand() - 0.5, rand() - 0.5, rand() - 0.5)
      .normalize()
      .multiplyScalar(8 + rand() * 7),
  );
  const hues = [0xffc63d, 0xff445b, 0x47fefe, 0xfda4ff].map(
    (c) => new T.Color(c),
  );
  return (t, show) => {
    stars.visible = show;
    if (!show) return;
    for (let i = 0; i < count; i++) {
      const sector = i % 4,
        a = (t * 0.26 + sector * 0.25) % 1,
        r = 1 - (1 - a) ** 4;
      const p = directions[i],
        c = hues[sector],
        intensity = Math.max(0, 1 - a ** 1.4) * 1.9;
      pos.setXYZ(
        i,
        [-36, 27, -17, 9][sector] + r * p.x,
        23 + sector * 3 + r * p.y - a * a * 13,
        -56 + p.z * r,
      );
      colors.setXYZ(i, c.r * intensity, c.g * intensity, c.b * intensity);
    }
    pos.needsUpdate = colors.needsUpdate = true;
  };
}
