import { stitch } from "./traveller.js";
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
  const visitors = [];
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
    const hair = [0x331933, 0x2b1f26, 0x764030][i % 3],
      trim = i % 2 ? 0xfec566 : 0xdc6660;
    const robe = (rows, color) => {
      const item = new T.Mesh(
        stitch(rows, 12),
        new T.MeshLambertMaterial({ color, side: T.DoubleSide }),
      );
      item.castShadow = true;
      body.add(item);
    };
    const hem = i % 3 ? 0.38 : 0.65;
    robe(
      [
        [hem, 0.232, 0.212],
        [0.88, 0.18, 0.14],
        [1.14, 0.142, 0.119],
        [1.36, 0.207, 0.133],
        [1.44, 0.18, 0.125],
        [1.49, 0.085, 0.07],
      ],
      coat,
    );
    robe(
      [
        [hem - 0.019, 0.233, 0.214],
        [hem + 0.03, 0.232, 0.212],
      ],
      trim,
    );
    robe(
      [
        [1.012, 0.174, 0.141],
        [1.19, 0.162, 0.13],
      ],
      trim,
    );
    robe(
      [
        [1.097, 0.176, 0.143],
        [1.12, 0.174, 0.143],
      ],
      0xffeaac,
    );
    part(body, 0, 1.49, 0, 0.069, 0.111, 0.073, 0xfac5a1);
    part(body, 0, 1.643, 0.008, 0.133, 0.158, 0.135, 0xffc9a2);
    part(body, 0, 1.7, -0.028, 0.151, 0.149, 0.164, hair);
    if (i % 2) part(body, 0, 1.805, -0.104, 0.089, 0.084, 0.091, hair);
    for (const s of [-1, 1]) {
      part(body, s * 0.118, 1.631, -0.012, 0.036, 0.123, 0.093, hair);
      part(
        body,
        s * 0.081,
        1.727,
        0.083,
        0.052,
        0.093,
        0.048,
        hair,
      ).rotation.z = 0.48 * s;
      part(body, s * 0.052, 1.638, 0.129, 0.018, 0.022, 0.009, 0x322337);
      part(body, s * 0.053, 1.677, 0.125, 0.027, 0.004, 0.009, hair);
      part(
        body,
        s * 0.233,
        1.121,
        0.014,
        0.093,
        0.325,
        0.127,
        coat,
      ).rotation.z = s * 0.117;
      part(body, s * 0.244, 0.936, 0.078, 0.043, 0.086, 0.053, 0xfac5a1);
      const leg = group(body, s * 0.092, 0.837, 0);
      part(leg, 0, -0.346, 0, 0.077, 0.458, 0.096, 0x28233b);
      part(leg, 0, -0.768, 0.041, 0.076, 0.067, 0.14, 0x382531);
      legs.push(leg);
    }
    visitors.push({ body, legs, sign });
  }
  return (t, eye) => {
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
