import * as T from "three";
const gold = 0xffc361,
  ink = 0x1c2238,
  cream = 0xfff0cf,
  brown = 0x583941,
  skin = 0xffca9c,
  red = 0xf44526,
  blue = 0x13858c,
  hair = 0x392338;
function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
export function traveller(scene) {
  const root = group(scene),
    body = group(root),
    upper = group(body, 0, 0.88, 0),
    head = group(upper, 0, 0.78, 0);
  const materials = new Map(),
    sphere = new T.SphereGeometry(1, 16, 12),
    cube = new T.BoxGeometry();
  function draw(parent, geo, color, x, y, z, w, h, d) {
    if (!materials.has(color))
      materials.set(
        color,
        new T.MeshStandardMaterial({
          color,
          roughness: 0.72,
          metalness: color === gold ? 0.52 : 0.03,
          side: T.DoubleSide,
        }),
      );
    const part = new T.Mesh(geo, materials.get(color));
    part.castShadow = true;
    part.receiveShadow = true;
    part.position.set(x, y, z);
    part.scale.set(w, h, d);
    parent.add(part);
    return part;
  }
  const oval = (p, c, ...a) => draw(p, sphere, c, ...a);
  const box = (p, c, ...a) => draw(p, cube, c, ...a);
  const flare = (p, c, x, y, z, r1, r2, h, f = 1) =>
    draw(p, new T.CylinderGeometry(r1, r2, h, 24), c, x, y, z, 1, 1, f);
  // Tailored layers: dark trousers, cropped ivory coat and a red travelling scarf.
  oval(upper, ink, 0, 0.19, 0, 0.24, 0.31, 0.17);
  flare(upper, cream, 0, 0.382, 0, 0.256, 0.179, 0.276, 0.76);
  flare(upper, blue, 0, 0.079, 0, 0.185, 0.314, 0.346, 0.73);
  flare(upper, ink, 0, -0.122, 0, 0.315, 0.35, 0.088, 0.74);
  flare(upper, gold, 0, -0.14, 0, 0.334, 0.345, 0.017, 0.75);
  flare(upper, brown, 0, 0.212, 0, 0.21, 0.218, 0.098, 0.78);
  flare(upper, gold, 0, 0.242, 0, 0.214, 0.22, 0.016, 0.8);
  box(upper, brown, 0, 0.355, 0.17, 0.064, 0.58, 0.04).rotation.z = -0.86;
  box(upper, brown, -0.205, 0.137, 0.195, 0.275, 0.229, 0.138).rotation.z =
    -0.13;
  box(upper, 0xa75c3b, -0.205, 0.176, 0.266, 0.285, 0.13, 0.014).rotation.z =
    -0.13;
  box(upper, gold, -0.205, 0.125, 0.285, 0.064, 0.055, 0.018);
  flare(upper, red, 0, 0.56, 0, 0.24, 0.301, 0.169, 0.85);
  oval(upper, red, 0, 0.598, 0, 0.296, 0.095, 0.233);
  oval(head, skin, 0, 0.051, -0.049, 0.26, 0.277, 0.246);
  oval(head, hair, 0, 0.13, 0.044, 0.304, 0.328, 0.299);
  const eyes = [],
    arms = [],
    legs = [],
    ribbons = [],
    wings = [];
  for (const s of [-1, 1]) {
    const eye = oval(head, ink, s * 0.108, 0.031, -0.276, 0.027, 0.048, 0.017);
    eyes.push(eye);
    oval(head, cream, s * 0.11, 0.048, -0.29, 0.01, 0.014, 0.009);
    oval(head, 0xfaa288, s * 0.163, -0.033, -0.232, 0.038, 0.013, 0.018);
    oval(head, skin, s * 0.245, -0.001, -0.034, 0.066, 0.079, 0.047);
    oval(head, hair, s * 0.22, 0.156, -0.185, 0.079, 0.23, 0.084).rotation.z =
      s * 0.21;
    oval(head, gold, s * 0.259, -0.081, -0.055, 0.021, 0.052, 0.022);
    const leg = group(body, s * 0.118, 0.862);
    legs.push(leg);
    flare(leg, ink, 0, -0.202, 0, 0.118, 0.085, 0.417);
    const knee = group(leg, 0, -0.4);
    leg.knee = knee;
    flare(knee, brown, 0, -0.169, 0, 0.099, 0.074, 0.354);
    flare(knee, 0x9e542d, 0, -0.086, 0, 0.114, 0.108, 0.11);
    flare(knee, gold, 0, -0.042, 0, 0.115, 0.115, 0.024);
    oval(knee, brown, 0, -0.373, -0.058, 0.105, 0.085, 0.164);
    oval(knee, ink, 0, -0.422, -0.055, 0.105, 0.035, 0.17);
    const arm = group(upper, s * 0.225, 0.477);
    arms.push(arm);
    oval(arm, cream, 0, -0.073, 0, 0.119, 0.163, 0.123);
    flare(arm, cream, 0, -0.17, 0, 0.094, 0.121, 0.201);
    flare(arm, blue, 0, -0.261, 0, 0.124, 0.13, 0.066);
    flare(arm, gold, 0, -0.289, 0, 0.13, 0.13, 0.017);
    const elbow = group(arm, 0, -0.292);
    arm.elbow = elbow;
    flare(elbow, ink, 0, -0.094, 0, 0.075, 0.061, 0.212);
    flare(elbow, brown, 0, -0.177, 0, 0.079, 0.073, 0.117);
    oval(elbow, brown, 0, -0.268, -0.012, 0.073, 0.091, 0.077);
    const ribbon = group(upper, 0.121 * s, 0.65, 0.172);
    ribbons.push(ribbon);
    for (let i = 0; i < 11; i++)
      box(
        ribbon,
        i === 9 ? gold : red,
        0,
        0,
        0,
        0.118 - i * 0.002,
        0.017,
        0.115,
      );
    const wing = group(upper, 0.106 * s, 0.524, 0.153);
    wings.push(wing);
    for (let i = 0; i < 10; i++) {
      const fan = group(wing);
      fan.rotation.y = -s * i * 0.099;
      const len = 2.8 - i * 0.084;
      oval(
        fan,
        i % 2 ? 0x248f96 : 0x166679,
        len * s * 0.5,
        0,
        0,
        len * 0.52,
        0.037,
        0.191,
      );
      oval(fan, gold, len * s * 0.884, 0.022, 0, len * 0.124, 0.027, 0.085);
      oval(fan, cream, len * s * 0.256, 0.05, 0, len * 0.338, 0.039, 0.139);
    }
  }
  for (let j = -5; j <= 5; j++) {
    const a = j * 0.329;
    oval(
      head,
      hair,
      0.248 * Math.sin(a),
      0.01,
      0.229 * Math.cos(a) + 0.065,
      0.085,
      0.25 + 0.027 * Math.sin(j * 2),
      0.085,
    ).rotation.x = -0.23;
  }
  for (let j = -2; j <= 2; j++)
    oval(head, hair, 0.09 * j, 0.214, -0.205, 0.094, 0.165, 0.088).rotation.z =
      -0.46;
  const cap = group(head, 0, 0.297, 0);
  cap.rotation.z = 0.115;
  flare(cap, ink, 0, 0, 0, 0.396, 0.441, 0.032, 0.96);
  flare(cap, gold, 0, 0.023, 0, 0.366, 0.438, 0.023, 0.95);
  oval(cap, cream, 0, 0.069, 0, 0.379, 0.147, 0.356);
  flare(cap, blue, 0, 0.061, 0, 0.367, 0.383, 0.069, 0.946);
  oval(cap, cream, 0, 0.151, -0.025, 0.275, 0.116, 0.279);
  oval(cap, red, 0.31, 0.116, 0.181, 0.086, 0.085, 0.062);
  oval(cap, gold, 0.346, 0.127, 0.223, 0.042, 0.048, 0.039);
  for (let i = 0; i < 3; i++)
    oval(
      cap,
      i === 0 ? blue : cream,
      0.386 + i * 0.044,
      0.206,
      0.149 - i * 0.066,
      0.047,
      0.2 - i * 0.028,
      0.037,
    ).rotation.z = -0.47 - i * 0.24;
  const charm = group(scene);
  oval(charm, gold, 0, 0, 0, 0.131, 0.147, 0.132);
  oval(charm, cream, 0, 0.037, 0, 0.143, 0.119, 0.137);
  for (const s of [-1, 1])
    oval(charm, cream, s * 0.17, 0.07, 0, 0.105, 0.038, 0.051);
  const shadow = new T.Mesh(
    new T.CircleGeometry(0.44, 30),
    new T.MeshBasicMaterial({
      color: 0x312039,
      transparent: true,
      opacity: 0.35,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI * 0.5;
  scene.add(shadow);
  let cycle = 0,
    lean = 0,
    flight = 0;
  function motion(t, dt, speed, yaw, airborne, glide, base) {
    const blend = 1 - Math.exp(-dt * 12);
    cycle += dt * (4 + speed * 1.45);
    lean += (Math.min(1, speed / 3) - lean) * blend;
    flight += ((glide ? 1 : 0) - flight) * blend;
    root.rotation.y +=
      Math.atan2(
        Math.sin(yaw - root.rotation.y),
        Math.cos(yaw - root.rotation.y),
      ) * blend;
    const stride = Math.sin(cycle) * lean;
    upper.rotation.x = -0.032 - 0.13 * lean - 0.51 * flight;
    upper.rotation.y = stride * 0.143;
    head.rotation.x = 0.07 * lean + 0.4 * flight + 0.014 * Math.sin(t * 3);
    head.rotation.y = 0.13 * (1 - lean) * Math.sin(t * 1.3);
    body.position.y =
      (0.041 * Math.abs(Math.cos(cycle * 1)) * lean + 0.009 * Math.sin(t * 3)) *
      (airborne ? 0 : 1);
    for (let i = 0; i < 2; i++) {
      const s = i ? 1 : -1;
      const leg = legs[i],
        arm = arms[i];
      leg.rotation.x = airborne ? -0.31 + 0.28 * s : stride * 0.75 * s;
      leg.knee.rotation.x = airborne
        ? -0.56
        : -Math.max(0, Math.cos(cycle) * s) * lean * 0.94;
      arm.rotation.x = airborne ? 0.14 : -stride * s * 0.67;
      arm.elbow.rotation.x = 0.19 + lean * 0.42;
      arm.rotation.z = s * (0.15 + (airborne ? 1.21 : 0.08 * lean));
      eyes[i].scale.y = t % 4 > 0.125 ? 0.048 : 0.004;
      const wing = wings[i];
      wing.visible = flight > 0.015;
      wing.scale.setScalar(flight);
      wing.rotation.z = s * (0.41 + 0.091 * Math.sin(t * 3));
      wing.rotation.x = 1.29;
      charm.children[2 + i].rotation.z = s * (0.53 + 0.48 * Math.sin(t * 22));
      let x = 0,
        y = 0,
        z = 0;
      for (const [j, part] of ribbons[i].children.entries()) {
        const alpha =
          0.36 + j * 0.108 - lean * 0.73 + Math.sin(t * 5 - j * 0.58) * 0.21;
        const dx = 0.026 * s * Math.sin(j * 0.42 + t * 4) + s * 0.014,
          dy = -0.089 * Math.sin(alpha),
          dz = 0.089 * Math.cos(alpha);
        part.position.set(x + dx * 0.5, y + dy * 0.5, z + dz * 0.5);
        part.rotation.set(alpha, dx * 10, s * 0.14);
        x += dx;
        y += dy;
        z += dz;
      }
    }
    shadow.position.copy(root.position);
    shadow.position.y = base + 0.065;
    shadow.material.opacity = 0.32 / (1 + root.position.y - base);
    charm.position
      .copy(root.position)
      .add(
        new T.Vector3(
          Math.cos(yaw) * 1.19,
          1.45 + 0.127 * Math.sin(t * 2.8),
          -Math.sin(yaw) * 1.19,
        ),
      );
    charm.rotation.y = yaw;
  }
  return { root, motion };
}
