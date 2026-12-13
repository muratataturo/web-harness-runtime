import * as T from "three";
import { architect } from "../neighborhood/architecture.js";

// The right-hand counter is 1.168 m high. All place settings share the café frame.
export function counter(world, r, cafe, foam) {
  const p = r.frame(cafe, 3),
    g = new T.Group(),
    a = architect();
  g.position.set(p.x, p.y, p.z);
  g.rotation.y = p.yaw;
  world.add(g);
  const place = new T.Group();
  place.position.set(2.098, 1.169, -5.3);
  place.rotation.y = -Math.PI / 2;
  g.add(place);
  const material = (color, roughness = 0.3, metalness = 0) =>
    new T.MeshStandardMaterial({
      color,
      roughness,
      metalness,
      envMapIntensity: 1.28,
    });
  // A tightly bounded, cached shadow for the table. The city shadow map
  // spans 68 m, too coarse to resolve the lip of a cup or the spoon.
  const key = new T.SpotLight(0xffe7c4, 1.19, 1.8, 0.72, 0.56, 2);
  key.target.position.set(0, 0.03, 0);
  place.add(key.target);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 0.1;
  key.shadow.bias = -0.00022;
  key.shadow.normalBias = 0.00059;
  key.shadow.autoUpdate = false;
  key.shadow.needsUpdate = true;
  key.position.set(-0.48, 0.58, -0.24);
  place.add(key);
  const brass = material(0xb8874c, 0.21, 0.75),
    cream = material(0xfff2cb, 0.53),
    white = material(0xede9d5, 0.21);
  const wood = a.texture("wood", "#77351c"),
    linen = a.texture("linen", "#efe2c6");
  const glaze = material(0x136565, 0.15),
    caramel = material(0x953209, 0.114),
    fruit = material(0xb20f10, 0.14);
  // Iron flecks and bands in the fired glaze catch the light as the eye moves.
  glaze.map = a.canvas(768, 384, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 384);
    for (const [offset, color] of [
      [0, "#c6bb95"],
      [0.35, "#fbffea"],
      [0.72, "#bfebdd"],
      [1, "#5d7c81"],
    ])
      g.addColorStop(offset, color);
    c.fillStyle = g;
    c.fillRect(0, 0, 768, 384);
    for (let i = 0; i < 320; i++) {
      c.fillStyle = i % 2 ? "#ffedc407" : "#3526090d";
      c.fillRect(0, a.rand() * 384, 768, a.rand() * 4);
    }
    for (let i = 0; i < 10200; i++) {
      c.fillStyle = i % 7 ? "#ffefc53a" : "#2f220eb0";
      c.beginPath();
      c.arc(
        a.rand() * 768,
        a.rand() * 384,
        a.rand() ** 3 * 1.6,
        0,
        Math.PI * 2,
      );
      c.fill();
    }
  });
  glaze.bumpMap = glaze.map;
  glaze.bumpScale = 0.00032;
  function mesh(mat, geo, x, y, z) {
    const o = new T.Mesh(geo, mat);
    o.position.set(x, y, z);
    place.add(o);
    o.castShadow = o.receiveShadow = true;
    return o;
  }
  const lathe = (mat, profile, x, y, z) =>
    mesh(
      mat,
      new T.LatheGeometry(
        profile.map(([u, v]) => new T.Vector2(u, v)),
        72,
      ),
      x,
      y,
      z,
    );
  const torus = (mat, rad, size, x, y, z) => {
    const o = mesh(mat, new T.TorusGeometry(rad, size, 10, 72), x, y, z);
    o.rotation.x = Math.PI / 2;
  };
  const tube = (mat, points, w) =>
    mesh(
      mat,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((v) => new T.Vector3(...v))),
        35,
        w,
        10,
      ),
      0,
      0,
      0,
    );
  a.soft(place, wood, 0, 0.011, 0, 0.645, 0.023, 0.43);
  a.box(place, linen, 0, 0.024, 0, 0.592, 0.002, 0.378);
  for (const k of [-1, 1]) {
    a.soft(place, wood, 0, 0.022, k * 0.208, 0.64, 0.021, 0.014);
    a.soft(place, wood, k * 0.315, 0.022, 0, 0.014, 0.021, 0.421);
  }
  const x = 0.123,
    z = -0.029;
  function plate(u, v, rad) {
    lathe(
      white,
      [
        [0, 0],
        [0.052, 0],
        [rad * 0.85, 0.01],
        [rad, 0.023],
        [rad, 0.026],
        [rad * 0.91, 0.025],
        [rad * 0.72, 0.011],
        [0.04, 0.008],
        [0, 0.008],
      ],
      u,
      0.025,
      v,
    );
    torus(brass, rad - 0.002, 0.0013, u, 0.051, v);
    torus(glaze, rad - 0.01, 0.001, u, 0.049, v);
  }
  plate(x, z, 0.106);
  lathe(
    glaze,
    [
      [0, 0],
      [0.036, 0],
      [0.036, 0.006],
      [0.041, 0.009],
      [0.049, 0.013],
      [0.056, 0.023],
      [0.063, 0.044],
      [0.066, 0.082],
      [0.067, 0.088],
      [0.066, 0.09],
      [0.062, 0.09],
      [0.061, 0.086],
      [0.058, 0.046],
      [0.047, 0.022],
      [0, 0.02],
    ],
    x,
    0.034,
    z,
  );
  torus(brass, 0.065, 0.0016, x, 0.123, z);
  tube(
    glaze,
    [
      [x + 0.061, 0.105, z],
      [x + 0.096, 0.106, z],
      [x + 0.104, 0.089, z],
      [x + 0.086, 0.063, z],
      [x + 0.056, 0.057, z],
    ],
    0.0067,
  );
  const coffee = mesh(
    new T.MeshStandardMaterial({
      map: foam,
      roughness: 0.32,
      bumpMap: foam,
      bumpScale: 0.00012,
    }),
    new T.CircleGeometry(0.062, 72),
    x,
    0.117,
    z,
  );
  coffee.rotation.x = -Math.PI / 2;
  const u = -0.133,
    v = -0.021;
  plate(u, v, 0.121);
  lathe(
    caramel,
    [
      [0, 0],
      [0.074, 0.001],
      [0.074, 0.004],
      [0, 0.004],
    ],
    u,
    0.034,
    v,
  );
  const custard = material(0xffdf9b, 0.27);
  custard.map = a.canvas(768, 512, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 512);
    for (const [t, color] of [
      [0, "#91300a"],
      [0.36, "#b74916"],
      [0.46, "#f1a44b"],
      [0.58, "#fff6d2"],
      [0.9, "#ffe9c1"],
      [1, "#a74114"],
    ])
      g.addColorStop(t, color);
    c.fillStyle = g;
    c.fillRect(0, 0, 768, 512);
    for (let i = 0; i < 9000; i++) {
      c.fillStyle = i % 5 ? "#bb773413" : "#62230438";
      c.beginPath();
      c.arc(
        768 * a.rand(),
        512 * a.rand(),
        a.rand() ** 4 * 1.77,
        0,
        Math.PI * 2,
      );
      c.fill();
    }
  });
  custard.bumpMap = custard.map;
  custard.bumpScale = 0.00019;
  lathe(
    custard,
    [
      [0, 0],
      [0.057, 0],
      [0.058, 0.003],
      [0.046, 0.081],
      [0.044, 0.085],
      [0, 0.086],
    ],
    u,
    0.038,
    v,
  );
  lathe(
    caramel,
    [
      [0.047, 0],
      [0.046, 0.007],
      [0.044, 0.009],
      [0, 0.009],
    ],
    u,
    0.115,
    v,
  );
  // Fine rivulets of syrup follow the flared side of the custard.
  for (let i = 0; i < 13; i++) {
    const angle = i * 2.39996,
      dist = 0.005 + 0.042 * a.rand() ** 3;
    const points = [0, 0.1, 0.55, 0.94, 1].map((t) => {
      const rad = 0.0466 + 0.15 * t * dist,
        a = angle + t * 0.04;
      return [u + rad * Math.cos(a), 0.116 - t * dist, v + rad * Math.sin(a)];
    });
    tube(caramel, points, 0.0005 + a.rand() * 0.00085);
  }
  const swirl = [];
  for (let i = 0; i <= 64; i++) {
    const t = i / 64,
      ang = t * 6.9 * Math.PI,
      rad = 0.027 * (1 - t);
    swirl.push(
      new T.Vector3(
        u + rad * Math.cos(ang),
        0.132 + 0.046 * t,
        v + rad * Math.sin(ang),
      ),
    );
  }
  // Star nozzle ridges taper into the top of the whipped cream.
  const piping = new T.TubeGeometry(
    new T.CatmullRomCurve3(swirl),
    152,
    0.012,
    36,
  );
  const coords = piping.attributes.position,
    axis = new T.Vector3(),
    point = new T.Vector3();
  for (let i = 0; i <= 152; i++) {
    axis.copy(piping.parameters.path.getPointAt(i / 152));
    for (let j = 0; j <= 36; j++) {
      const k = i * 37 + j;
      point.fromBufferAttribute(coords, k).sub(axis);
      point.multiplyScalar(
        (1 + 0.19 * Math.sin((j * Math.PI) / 3 + i * 0.14)) *
          (1 - 0.72 * (i / 152) ** 7),
      );
      coords.setXYZ(k, axis.x + point.x, axis.y + point.y, axis.z + point.z);
    }
  }
  piping.computeVertexNormals();
  mesh(cream, piping, 0, 0, 0);
  const cherry = mesh(fruit, new T.SphereGeometry(0.018, 48, 32), u, 0.185, v);
  cherry.scale.set(1, 0.92, 1.02);
  for (let i = 0; i < 135; i++) {
    const t = a.rand() * Math.PI * 2,
      m = 0.002 + a.rand() * 0.0027;
    a.leaf(
      place,
      i % 2 ? "#c28132" : "#8c4a21",
      u + (0.076 + a.rand() * 0.016) * Math.cos(t),
      0.043,
      v + (0.076 + a.rand() * 0.016) * Math.sin(t),
      m,
      m * 0.68,
      m * 1.47,
      t,
    );
  }
  tube(
    material(0x533112),
    [
      [u, 0.195, v],
      [u + 0.01, 0.22, v],
      [u + 0.021, 0.23, v - 0.018],
    ],
    0.0015,
  );
  const spoon = material(0xd4d0bd, 0.17, 0.83);
  const bowl = lathe(
    spoon,
    [
      [0, 0],
      [0.009, 0.001],
      [0.014, 0.003],
      [0.018, 0.006],
      [0.019, 0.009],
      [0.0186, 0.0096],
      [0.0175, 0.0086],
      [0.013, 0.004],
      [0.008, 0.002],
      [0, 0.001],
    ],
    -0.074,
    0.026,
    0.141,
  );
  bowl.scale.x = 1.6;
  for (const p of [-0.075, 0.07])
    a.leaf(place, spoon, p + 0.042, 0.034, 0.141, 0.017, 0.006, 0.017);
  a.soft(place, spoon, 0.041, 0.033, 0.141, 0.187, 0.007, 0.014);
  a.soft(place, spoon, 0.12, 0.033, 0.141, 0.047, 0.008, 0.021);
  // Contact shadows from the dishes under diffuse light.
  const contact = a.canvas(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, "#25180fed");
    g.addColorStop(0.58, "#25180fbc");
    g.addColorStop(1, "#25180f00");
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  for (const [cx, cz, r, depth = r] of [
    [-0.074, 0.141, 0.083, 0.047],
    [0.035, 0.141, 0.218, 0.025],
    [0.115, 0.141, 0.07, 0.034],
    [x, z, 0.236],
    [u, v, 0.271],
  ]) {
    const o = mesh(
      new T.MeshBasicMaterial({
        map: contact,
        transparent: true,
        depthWrite: false,
      }),
      new T.PlaneGeometry(r, depth),
      cx,
      0.026,
      cz,
    );
    o.rotation.x = -Math.PI / 2;
    o.castShadow = false;
  }
  // Bud vase with citrus sprigs and a folded handwritten card.
  const potX = -0.356;
  lathe(
    glaze,
    [
      [0.025, 0],
      [0.04, 0.037],
      [0.04, 0.068],
      [0.018, 0.115],
      [0.019, 0.139],
      [0.015, 0.139],
    ],
    potX,
    0,
    -0.29,
  );
  for (let j = 0; j < 6; j++) {
    const tip = potX + Math.sin(j * 2.3) * 0.093,
      top = 0.276 + j * 0.026;
    tube(
      material(0x645324),
      [
        [potX, 0.104, -0.29],
        [potX, 0.16, -0.29],
        [tip, top, -0.285],
      ],
      0.0016,
    );
    for (let k = 0; k < 3; k++)
      a.leaf(
        place,
        k === 1 ? "#537c26" : "#304b27",
        tip + 0.021 * (k - 1),
        top + k * 0.014,
        -0.285,
        0.025,
        0.066,
        0.01,
        j * 0.92,
        (1 - k) * 0.84,
      );
  }
  const card = new T.MeshBasicMaterial({
    map: a.canvas(512, 638, (c) => {
      c.fillStyle = "#dfc697";
      c.fillRect(0, 0, 512, 638);
      c.textAlign = "center";
      c.fillStyle = "#5c351a";
      c.font = "42px serif";
      c.fillText("尾道珈琲", 256, 100);
      c.fillRect(55, 147, 402, 3);
      c.font = "italic 34px serif";
      c.fillText("Coffee & Pudding", 256, 229);
      c.font = "bold 52px serif";
      c.fillText("自家製プリン", 256, 354);
      c.font = "30px serif";
      c.fillText("ほろ苦いカラメルと", 256, 442);
      c.fillText("季節の果実", 256, 493);
      c.fillRect(55, 548, 402, 2);
    }),
  });
  a.box(place, card, 0.265, 0.122, -0.302, 0.193, 0.244, 0.009, -0.22);
  a.finish();
  const vapour = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { t: { value: 0 } },
    vertexShader:
      "varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader: `varying vec2 q;uniform float t;void main(){
 float h=q.y, u=q.x-.5;float w=t*1.3-h*5.;
 float x=u+.087*sin(w)+.024*sin(w*3.+t);
 float d=smoothstep(0.,.12,h)*(1.-smoothstep(.2,1.,h));
 float s=exp(-250.*x*x)+.62*exp(-196.*pow(abs(u-.14*cos(w*1.6)),2.));
 gl_FragColor=vec4(1.,.94,.82,.147*d*s);
 }`,
  });
  const steam = mesh(
    vapour,
    new T.PlaneGeometry(0.165, 0.232, 1, 1),
    x,
    0.234,
    z,
  );
  steam.castShadow = false;
  // Keep the table light out of the street pass. Introducing a shadowed
  // spotlight changes the shaders of every visible standard material.
  const table = place.getWorldPosition(new T.Vector3());
  return (s, now, eye) => {
    g.visible = Math.abs(s - cafe) < 14;
    vapour.uniforms.t.value = now * 0.001;
    key.visible = g.visible && eye.distanceToSquared(table) < 16;
    return key.visible && key.shadow.needsUpdate;
  };
}
