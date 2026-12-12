import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { fabric, swatch } from "./textures.js";
import { halo } from "./detail.js";
const gold = 0xffca6c,
  ink = 0x20223a,
  cream = 0xfff4d9,
  skin = 0xffd6bc,
  red = 0xc53328,
  blue = 0x197987,
  hair = 0xfff0d5,
  shadowHair = 0xbea9ba,
  pale = 0xfffaf0,
  silk = 0x0a466c;
function group(parent, x = 0, y = 0, z = 0) {
  const g = new T.Group();
  parent.add(g);
  g.position.set(x, y, z);
  return g;
}
// Each joint owns a single batched skin. Rings follow the local centreline.
export function stitch(rows, segments = 16) {
  const verts = [],
    uv = [],
    faces = [];
  rows.forEach(([y, w, d, x = 0, z = 0], i) => {
    for (let j = 0; j <= segments; j++) {
      const a = (j * Math.PI * 2) / segments + Math.PI,
        p = verts.length / 3;
      verts.push(x + w * Math.sin(a), y, z + d * Math.cos(a));
      uv.push(j / segments, i / (rows.length - 1));
      if (j && i)
        faces.push(
          p - segments - 2,
          p - segments - 1,
          p,
          p - segments - 2,
          p,
          p - 1,
        );
    }
  });
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}
export function traveller(scene) {
  const root = group(scene),
    body = group(root),
    upper = group(body, 0, 1.02),
    head = group(upper, 0, 0.766, -0.015);
  const sphere = new T.SphereGeometry(1, 16, 12),
    joints = new Map(),
    arms = [],
    legs = [],
    tails = [],
    eyes = [],
    wings = [],
    locks = [];
  const enamel = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.58,
    side: T.DoubleSide,
  });
  enamel.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
 float rim=pow(1.-max(dot(normalize(vViewPosition),normal),0.),3.);
 outgoingLight+=vec3(1.,.64,.27)*rim*.38*max(0.,normal.y+.31);
 #include <opaque_fragment>`,
    );
  };
  function part(
    node,
    geo,
    color,
    x = 0,
    y = 0,
    z = 0,
    w = 1,
    h = 1,
    d = 1,
    turn = 0,
  ) {
    const c = new T.Color(color);
    geo.scale(w, h, d).rotateZ(turn).translate(x, y, z);
    const colors = new Float32Array(geo.attributes.position.count * 3);
    for (let i = 0; i < colors.length; i += 3) c.toArray(colors, i);
    geo.setAttribute("color", new T.BufferAttribute(colors, 3));
    if (!joints.has(node)) joints.set(node, []);
    joints.get(node).push(geo);
  }
  const oval = (parent, ...rest) => part(parent, sphere.clone(), ...rest);
  const form = (node, col, rows) => part(node, stitch(rows), col);
  function ring(node, x, y, z, r, c) {
    part(node, new T.TorusGeometry(r, 0.006, 6, 32), c, x, y, z);
  }
  function line(node, c, r, ...pts) {
    const curve = new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p)));
    part(node, new T.TubeGeometry(curve, 14, r, 6, false), c);
  }
  // A short fitted jacket under a scalloped mantle.
  form(upper, ink, [
    [-0.14, 0.12, 0.08],
    [-0.045, 0.175, 0.136],
    [0.054, 0.163, 0.121],
    [0.205, 0.124, 0.098],
    [0.31, 0.142, 0.114, 0, -0.006],
    [0.425, 0.181, 0.147, 0, -0.022],
    [0.49, 0.174, 0.132],
    [0.54, 0.183, 0.096],
    [0.585, 0.08, 0.082],
  ]);
  form(upper, skin, [
    [0.54, 0.075, 0.074],
    [0.64, 0.061, 0.06],
    [0.72, 0.072, 0.073],
  ]);
  form(upper, blue, [
    [-0.19, 0.262, 0.192],
    [-0.156, 0.251, 0.174],
    [0.032, 0.17, 0.137],
    [0.102, 0.15, 0.123],
  ]);
  for (const [y, w, d, h, c] of [
    [-0.192, 0.263, 0.193, 0.016, gold],
    [0.03, 0.177, 0.141, 0.088, red],
    [0.062, 0.169, 0.137, 0.015, gold],
    [0.118, 0.155, 0.126, 0.017, gold],
    [0.543, 0.115, 0.113, 0.085, ink],
    [0.619, 0.107, 0.104, 0.012, gold],
  ]) {
    form(upper, c, [
      [y, w, d],
      [y + h, w * 0.96, d * 0.98],
    ]);
  }
  // Curved clavicle and collar.
  form(upper, cream, [
    [0.388, 0.236, 0.146],
    [0.456, 0.264, 0.152],
    [0.527, 0.236, 0.133],
    [0.575, 0.123, 0.113],
    [0.58, 0.111, 0.113],
  ]);
  for (let i = 0; i < 2; i++) {
    const s = i ? 1 : -1,
      leg = group(body, s * 0.089, 1.01),
      knee = group(leg, 0, -0.459),
      arm = group(upper, s * 0.205, 0.49),
      elbow = group(arm, 0, -0.298);
    leg.knee = knee;
    arm.elbow = elbow;
    legs.push(leg);
    arms.push(arm);
    form(leg, ink, [
      [-0.49, 0.055, 0.054],
      [-0.433, 0.063, 0.065],
      [-0.32, 0.076, 0.086],
      [-0.174, 0.094, 0.099],
      [-0.077, 0.095, 0.105],
      [0.05, 0.081, 0.08],
    ]);
    form(knee, 0x382a40, [
      [-0.466, 0.05, 0.062],
      [-0.36, 0.046, 0.056],
      [-0.26, 0.062, 0.073, 0, 0.012],
      [-0.155, 0.072, 0.083, 0, 0.015],
      [-0.06, 0.065, 0.067],
      [0.025, 0.062, 0.065],
    ]);
    form(knee, ink, [
      [-0.54, 0.061, 0.121, 0, -0.044],
      [-0.504, 0.069, 0.136, 0, -0.06],
      [-0.46, 0.066, 0.111, 0, -0.033],
      [-0.425, 0.053, 0.062],
    ]);
    form(knee, gold, [
      [-0.516, 0.069, 0.136, 0, -0.059],
      [-0.506, 0.071, 0.137, 0, -0.06],
    ]);
    for (const [y, r] of [
      [-0.421, 0.055],
      [-0.157, 0.077],
      [-0.116, 0.077],
      [-0.092, 0.075],
    ])
      form(knee, gold, [
        [y, r, r + 0.008, 0, 0.011],
        [y + 0.012, r, r + 0.008, 0, 0.011],
      ]);
    oval(knee, gold, 0, -0.217, 0.096, 0.011, 0.082, 0.008);
    line(
      upper,
      gold,
      0.007,
      [s * 0.223, 0.412, 0.056],
      [s * 0.14, 0.402, 0.126],
      [s * 0.044, 0.423, 0.147],
    );
    form(arm, blue, [
      [-0.298, 0.049, 0.048],
      [-0.15, 0.064, 0.065],
      [-0.071, 0.085, 0.091],
      [0.014, 0.077, 0.083],
      [0.052, 0.033, 0.044],
    ]);
    form(arm, cream, [
      [-0.093, 0.099, 0.102],
      [-0.023, 0.099, 0.102],
      [0.04, 0.077, 0.079],
      [0.066, 0.03, 0.03],
    ]);
    form(arm, gold, [
      [-0.098, 0.099, 0.103],
      [-0.083, 0.101, 0.104],
    ]);
    form(elbow, cream, [
      [-0.293, 0.058, 0.062],
      [-0.257, 0.077, 0.078],
      [-0.145, 0.079, 0.076],
      [-0.073, 0.072, 0.071],
      [0.042, 0.052, 0.052],
    ]);
    form(elbow, ink, [
      [-0.316, 0.046, 0.044],
      [-0.24, 0.068, 0.066],
      [-0.19, 0.084, 0.082],
    ]);
    form(elbow, gold, [
      [-0.223, 0.077, 0.077],
      [-0.21, 0.082, 0.081],
    ]);
    oval(elbow, ink, 0, -0.336, 0, 0.038, 0.06, 0.042);
    for (let j = 0; j < 4; j++)
      oval(
        elbow,
        ink,
        -s * 0.01,
        -0.38,
        0.029 - j * 0.019,
        0.013,
        0.042,
        0.011,
        -s * 0.18,
      );
    oval(
      elbow,
      skin,
      -s * 0.028,
      -0.345,
      -0.031,
      0.015,
      0.034,
      0.017,
      -s * 0.26,
    );
  }
  for (const s of [-1, 1]) {
    ring(upper, 0, 0.388, s * 0.161, 0.06, gold);
    oval(upper, gold, 0, 0.388, s * 0.155, 0.035, 0.082, 0.015);
    oval(upper, 0x65fff2, 0, 0.398, s * 0.174, 0.021, 0.036, 0.013);
  }
  // Jaw, cheeks, lashes and a crown of individually tapered locks.
  form(head, skin, [
    [-0.146, 0.01, 0.02, 0, -0.087],
    [-0.121, 0.066, 0.056, 0, -0.064],
    [-0.091, 0.105, 0.091, 0, -0.036],
    [-0.045, 0.127, 0.126, 0, -0.011],
    [0.021, 0.133, 0.136],
    [0.105, 0.112, 0.107],
    [0.134, 0.04, 0.06],
  ]);
  oval(head, shadowHair, 0, 0.04, 0.035, 0.158, 0.167, 0.158);
  oval(head, hair, 0, 0.072, 0.026, 0.157, 0.14, 0.151);
  oval(head, skin, 0, -0.061, -0.132, 0.009, 0.012, 0.013);
  oval(head, 0xba625c, 0, -0.091, -0.127, 0.021, 0.003, 0.005);
  for (const s of [-1, 1]) {
    const eye = group(head, s * 0.054, -0.022, -0.123);
    eyes.push(eye);
    eye.rotation.y = -s * 0.36;
    oval(eye, pale, 0, 0, -0.001, 0.033, 0.022, 0.009);
    oval(eye, ink, 0, 0, -0.008, 0.018, 0.023, 0.006);
    oval(eye, blue, 0, -0.005, -0.011, 0.016, 0.017, 0.004);
    oval(eye, ink, 0, 0.002, -0.014, 0.01, 0.015, 0.003);
    oval(eye, pale, -0.006, 0.008, -0.017, 0.005, 0.006, 0.002);
    line(
      eye,
      ink,
      0.004,
      [-s * 0.027, 0.011, -0.008],
      [0, 0.021, -0.013],
      [s * 0.031, 0.019, -0.009],
      [s * 0.04, 0.026, -0.004],
    );
    oval(
      head,
      0x956562,
      s * 0.055,
      0.024,
      -0.124,
      0.034,
      0.004,
      0.005,
      s * 0.08,
    );
    oval(head, gold, s * 0.134, -0.071, -0.018, 0.013, 0.024, 0.014);
    oval(head, blue, s * 0.134, -0.117, -0.018, 0.009, 0.031, 0.011);
    for (let j = 0; j < 5; j++) {
      const x = s * (0.018 + j * 0.027);
      form(head, j % 2 ? hair : pale, [
        [-0.006 - j * 0.008, 0.001, 0.001, x + s * 0.024, -0.149 + j * 0.007],
        [0.048, 0.031, 0.013, x, -0.14 + j * 0.006],
        [0.119, 0.041, 0.024, x * 0.85, -0.1],
        [0.17, 0.03, 0.024, x * 0.6, -0.034],
      ]);
    }
    const lock = group(head);
    locks.push(lock);
    form(lock, hair, [
      [-0.406, 0.001, 0.001, s * 0.19, -0.075],
      [-0.276, 0.032, 0.02, s * 0.14, -0.106],
      [-0.088, 0.038, 0.046, s * 0.134, -0.07],
      [0.036, 0.039, 0.051, s * 0.124, -0.048],
      [0.155, 0.021, 0.046, s * 0.093, -0.026],
    ]);
    for (let j = 0; j < 6; j++) {
      const a = (j + 0.15) * 0.254,
        x = s * Math.sin(a),
        z = Math.cos(a);
      form(head, [hair, 0xf9ded0, pale][j % 3], [
        [-0.23 - 0.054 * Math.cos(j * 3), 0.002, 0.001, x * 0.195, z * 0.197],
        [-0.131, 0.044, 0.031, x * 0.14, z * 0.154 + 0.014],
        [-0.022, 0.057, 0.045, x * 0.136, z * 0.15 + 0.011],
        [0.087, 0.055, 0.057, x * 0.119, z * 0.134 + 0.012],
        [0.163, 0.044, 0.045, x * 0.075, z * 0.083 + 0.019],
        [0.193, 0.01, 0.029, 0, 0.023],
      ]);
    }
  }
  // Lacquered hair comb, camellia and streamers.
  const pin = group(head, 0.09, 0.017, 0.161);
  for (let j = 0; j < 7; j++) {
    const a = j * 0.8976;
    oval(
      pin,
      j % 2 ? 0xff7442 : red,
      0.036 * Math.cos(a),
      0.036 * Math.sin(a),
      0,
      0.038,
      0.024,
      0.019,
      a,
    );
  }
  oval(pin, gold, 0, 0, 0.023, 0.023, 0.024, 0.02);
  for (let j = 0; j < 3; j++)
    oval(
      pin,
      gold,
      0.052 + j * 0.019,
      0.112 - j * 0.023,
      0,
      0.009,
      0.103,
      0.011,
      -0.36 - j * 0.19,
    );

  const brocade = new T.MeshLambertMaterial({ side: T.DoubleSide });
  brocade.onBeforeCompile = (s) => {
    s.uniforms.sheet = { value: fabric() };
    s.vertexShader =
      "varying vec2 thread;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nthread=uv;",
      );
    s.fragmentShader =
      swatch +
      "varying vec2 thread;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 float seam=min(min(thread.x,1.-thread.x),min(thread.y,1.-thread.y));
 diffuseColor.rgb=seam<.024?vec3(1.,.65,.216):textile(vec2(.5,0.),thread*vec2(.76,1.3))*1.48;`,
      );
  };
  // Bias-cut panels with stitched hems. Pin the top row and animate the free ends.
  for (let i = 0; i < 2; i++) {
    const s = i ? 1 : -1;
    for (let j = 0; j < 4; j++) {
      const cloth = new T.PlaneGeometry(1, 1, 8, 28);
      const panel = new T.Mesh(
        cloth,
        j === 0
          ? brocade
          : new T.MeshLambertMaterial({
              side: T.DoubleSide,
              color: [silk, cream, red, gold][j],
            }),
      );
      panel.castShadow = true;
      const pos = cloth.attributes.position,
        uv = cloth.attributes.uv;
      upper.add(panel);
      tails.push((t, motion, fly) => {
        const wind = 0.3 + motion * 0.57 + fly * 0.27;
        for (let k = 0; k < pos.count; k++) {
          const u = uv.getX(k) - 0.5,
            v = 1 - uv.getY(k);
          const phase = 4 * t - 5 * v + j * 0.68 + s;
          const extent = [0.83, 0.71, 0.93, 0.84][j];
          const wave = Math.sin(phase) * 0.068;
          const length = v * extent * (1 - Math.abs(u) * 0.24 * v);
          const tilt = (wind + wave) * (0.52 + v * 0.69);
          const w = [0.18 + v * 0.19, 0.1 + v * 0.095, 0.041, 0.014][j];
          const spread =
            [0.085, 0.17, 0.22, 0.205][j] + [0.189, 0.235, 0.31, 0.235][j] * v;
          pos.setXYZ(
            k,
            s * (spread + u * w) + v * (wave + 0.098 * Math.sin(t * 2 - 3 * v)),
            [0.076, 0.096, 0.101, 0.092][j] - length * Math.cos(tilt),
            [0.166, 0.064, 0.154, 0.11][j] +
              length * Math.sin(tilt) +
              0.036 * Math.sin(u * 7 + phase) * v -
              0.079 * u,
          );
        }
        pos.needsUpdate = true;
        cloth.computeVertexNormals();
      });
    }
    const wing = group(upper, 0, 0.444, 0.245);
    wings.push(wing);
    for (let j = 0; j < 10; j++) {
      const f = j / 9,
        span = 2.67 - 1.86 * Math.pow(f, 1.52),
        dy = 0.43 - 1.44 * f;
      const edge = (u, v) => [
        s * (u * span + 0.017),
        u * dy + Math.sin(u * 3.142) * (0.29 + 0.142 * v),
        u * 0.56 + v * 0.088,
      ];
      const pts = [],
        uv = [],
        idx = [];
      for (let k = 0; k <= 16; k++) {
        for (const r of [-1, 1]) {
          pts.push(...edge(k / 16, r));
          uv.push(k / 16, (r + 1) / 2);
        }
        const p = k * 2;
        if (k) idx.push(p - 2, p - 1, p, p - 1, p + 1, p);
      }
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setIndex(idx);
      g.computeVertexNormals();
      part(wing, g, [cream, blue, silk, blue, pale][j % 5]);
      line(
        wing,
        gold,
        0.009,
        edge(0.03, 0.92),
        edge(0.33, 0.92),
        edge(0.72, 0.92),
        edge(1, 0.92),
      );
    }
  }
  for (const [node, parts] of joints) {
    const mesh = new T.Mesh(mergeGeometries(parts), enamel);
    mesh.castShadow = true;
    node.add(mesh);
  }
  const shadow = new T.Mesh(
    new T.PlaneGeometry(1.5, 1.16),
    new T.MeshBasicMaterial({
      map: halo(),
      color: 0x271d36,
      transparent: true,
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
      (0.052 * Math.abs(Math.cos(cycle * 1)) * lean + 0.009 * Math.sin(t * 3)) *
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
      eyes[i].scale.y = t % 4 > 0.125 ? 1 : 0.08;
      const wing = wings[i];
      wing.visible = flight > 0.015;
      wing.scale.setScalar(flight);
      wing.rotation.z = s * (0.066 + 0.091 * Math.sin(t * 3));
      wing.rotation.x = 0.74;

      locks[i].rotation.x = 0.43 * lean + 0.084 * Math.sin(t * 3 + i);
    }
    for (const update of tails) update(t, lean, flight);
    shadow.position.copy(root.position);
    shadow.position.y = base + 0.075;
    shadow.material.opacity = 0.78 / (1 + root.position.y - base);
  }
  return { root, motion };
}
