import { swatch, fabric, glazing, timbers } from "./textures.js";
import { leaves, accents, fountain, halo } from "./detail.js";
import * as T from "three";
import { land, road, clamp, smooth, rng, distance } from "./atlas.js";
import { buildings } from "./streets.js";
const tau = Math.PI * 2;
const color = (v) => new T.Color(v);
export function scenery(scene, clock, small) {
  const rand = rng(281),
    pick = (a) => a[Math.floor(rand() * a.length)];
  const solids = [],
    batches = new Map(),
    m = new T.Object3D(),
    up = new T.Vector3(0, 1, 0);
  const geos = {
    spray: new T.PlaneGeometry(),
    box: new T.BoxGeometry(),
    tube: new T.CylinderGeometry(1, 1, 1, 12),
    cone: new T.CylinderGeometry(0.06, 1, 1, 12),
    rock: new T.DodecahedronGeometry(1, 1),
    leaf: new T.IcosahedronGeometry(1, 1),
    orb: new T.SphereGeometry(1, 24, 16),
    flat: new T.IcosahedronGeometry(1, 0),
  };
  const lit = new T.MeshLambertMaterial({ flatShading: true }),
    glow = new T.MeshBasicMaterial(),
    soft = new T.MeshStandardMaterial({ roughness: 0.39 }),
    wood = 0x804638;
  function add(key, x, y, z, w, h, d, c, rot, kind = "land") {
    const area =
      kind === "land" || kind === "tree"
        ? Math.floor(x / 48) + ":" + Math.floor(z / 48)
        : "";
    const id = kind + key + area;
    if (!batches.has(id)) batches.set(id, { kind, key, items: [] });
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.rotation.set(0, 0, 0);
    if (rot?.isQuaternion) m.quaternion.copy(rot);
    else if (rot) m.rotation.set(...rot);
    m.updateMatrix();
    batches.get(id).items.push([m.matrix.clone(), color(c)]);
  }
  const box = (...args) => add("box", ...args);
  function beam(a, b, r, c, kind) {
    const delta = new T.Vector3(...b).sub(new T.Vector3(...a));
    add(
      "tube",
      (a[0] + b[0]) / 2,
      (a[1] + b[1]) / 2,
      (a[2] + b[2]) / 2,
      r,
      delta.length(),
      r,
      c,
      new T.Quaternion().setFromUnitVectors(up, delta.normalize()),
      kind,
    );
  }
  function block(x, z, w, d, h = 6, y = land(x, z)) {
    solids.push({ x, z, w: w * 0.5, d: d * 0.5, y, top: y + h });
  }
  const ground = new T.PlaneGeometry(238, 188, 360, 300);
  ground.rotateX(-Math.PI / 2);
  ground.translate(0, 0, 65);
  const pos = ground.attributes.position,
    colors = [],
    paths = [];
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      z = pos.getZ(i),
      y = land(x, z),
      r = road(x, z);
    const meadow = clamp(
      0.5 +
        Math.sin(x * 0.27 + Math.cos(z * 0.37)) * Math.cos(z * 0.25) * 0.3 +
        Math.cos(x * 0.64 - z * 0.22) * 0.16,
    );
    const path = 1 - smooth((r - 1.6 + rand() * 0.48) / 1.25);
    let c = color(0x579856).lerp(color(0xcad85e), meadow);
    c.lerp(color(0xffdfad), 1 - smooth((y - 0.45) / 1.05));
    c.lerp(color(0xcba78b), smooth((y - 14) / 7) * 0.39);
    c.lerp(color(0xf7cf96), path).multiplyScalar(0.895 + rand() * 0.15);
    paths.push(path);
    colors.push(...c.toArray());
    pos.setY(i, y + (rand() - 0.5) * 0.09);
  }
  ground.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  ground.setAttribute("pathWeight", new T.Float32BufferAttribute(paths, 1));
  ground.computeVertexNormals();
  const groundMat = new T.MeshLambertMaterial({ vertexColors: true });
  groundMat.onBeforeCompile = (s) => {
    s.uniforms.sheet = { value: fabric() };
    s.vertexShader =
      "attribute float pathWeight; varying float path;" +
      "varying vec3 terrain;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\nterrain=position;path=pathWeight;",
      );
    s.fragmentShader =
      swatch +
      "varying float path;" +
      "varying vec3 terrain;\n" +
      s.fragmentShader.replace(
        "#include <color_fragment>",
        `#include <color_fragment>
 vec2 tex=terrain.xz;
 vec3 paving=textile(vec2(.5),tex/3.2);
 vec3 grass=textile(vec2(0.,.5),tex/4.8);
 float boundary=smoothstep(.15,.88,path+grass.g*.25);
 vec3 base=mix(grass*vec3(.84,1.16,1.13),paving*vec3(1.26,1.24,1.28),boundary);
 diffuseColor.rgb=mix(diffuseColor.rgb,base*(.72+.64*diffuseColor.rgb),.86*smoothstep(.62,1.35,terrain.y));
 float beach=(1.-smoothstep(8.,10.,tex.y))*(1.-smoothstep(39.,48.,abs(tex.x)));
 float sand=.04*sin(tex.y*14.+sin(tex.x*5.))+.08*fract(dot(floor(tex*82.),vec2(.25661,.629)));
 diffuseColor.rgb=mix(diffuseColor.rgb,(vec3(.88,.714,.51)+sand)*(.58+.42*smoothstep(0.,.54,terrain.y)),beach);`,
      );
  };
  const terrain = new T.Mesh(ground, groundMat);
  terrain.receiveShadow = true;
  scene.add(terrain);
  // Successive silhouettes around the lake. The nearer peninsulas frame the gate.
  for (let layer = 0; layer < 3; layer++) {
    const count = 410,
      verts = [],
      idx = [],
      cols = [];
    const rad = [123, 192, 278][layer];
    for (let i = 0; i <= count; i++) {
      const a = (tau * i) / count,
        dist = rad + Math.sin(16 * a) * 8;
      const x = Math.sin(a) * dist,
        z = 63 - Math.cos(a) * dist;
      const gap = smooth((Math.abs(Math.sin(a)) - 0.045) / 0.6);
      const peak =
        (12 +
          14 * layer +
          (Math.sin(18 * a + layer) * 5 + Math.sin(7 * a) * 11 + rand() * 4) *
            (0.45 + layer * 0.29)) *
        (0.08 + 0.83 * gap);
      for (let j = 0; j < 4; j++) {
        const k = 1 - j * 0.065;
        verts.push(
          x * k,
          (Math.cos(a) > 0.08 ? 0 : peak) * (1 - j / 3) - 1,
          63 + (z - 63) * k,
        );
        const c = color([0x457d7d, 0x547395, 0x666c94][layer]).multiplyScalar(
          0.76 + rand() * 0.3 + j * 0.12,
        );
        cols.push(...c.toArray());
        if (i && j) {
          const p = i * 4 + j;
          idx.push(p - 5, p - 4, p, p - 5, p, p - 1);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
    g.setIndex(idx);
    const mountain = new T.Mesh(
      g,
      new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide }),
    );
    mountain.layers.enable(1);
    scene.add(mountain);
  }
  const api = { scene, add, box, beam, block, rand, pick };
  const birds = buildings(api),
    spray = fountain(scene);
  const animate = (t) => {
    birds(t);
    spray(t);
  };
  function maple(x, z, h, style) {
    const y = land(x, z);
    if (y < 1) return;
    block(x, z, 0.068 * h, 0.068 * h, h * 0.65);
    const lean = (rand() - 0.5) * h * 0.17;
    beam([x, y - 0.22, z], [x + lean, y + h * 0.62, z], 0.025 * h, 0x5d3b38);
    if (style === 4) {
      for (let j = 0; j < 5; j++)
        add(
          "cone",
          x,
          y + h * (0.45 + 0.135 * j),
          z,
          h * (0.24 - 0.027 * j),
          h * 0.46,
          h * (0.24 - 0.027 * j),
          [0x205c52, 0x317454, 0x428453, 0x559357, 0x73a857][j],
          [0, rand(), 0],
          "tree",
        );
      return;
    }
    const palette = [
      [0xa93625, 0xe04a20, 0xff7320, 0xffab36],
      [0xb5601c, 0xec911e, 0xffbf25, 0xffe971],
      [0x1c694b, 0x53a54b, 0x91c947, 0xcddf61],
      [0xb64657, 0xe27376, 0xffa094, 0xffc59e],
    ][style];
    for (let k = 0; k < 7; k++) {
      const angle = k * 2.4 + rand() * 0.42,
        reach = (k ? 0.18 + rand() * 0.18 : 0.02) * h;
      const a = x + lean + Math.cos(angle) * reach,
        b = z + Math.sin(angle) * reach,
        cy = y + h * (k ? 0.57 + rand() * 0.24 : 0.925);
      beam([x + lean * 0.66, y + h * 0.37, z], [a, cy, b], 0.011 * h, 0x684239);
      for (let j = 0; j < 3; j++) {
        const angle = j * 2.1 + k;
        beam(
          [a, cy, b],
          [
            a + Math.cos(angle) * 0.17 * h,
            cy + 0.077 * h,
            b + Math.sin(angle) * 0.17 * h,
          ],
          h * 0.005,
          0x72392a,
        );
      }
      const radius = h * (0.22 + rand() * 0.085);
      const index = Math.min(3, Math.floor(1.35 + rand() + 0.5 * (k === 0)));
      add(
        "leaf",
        a,
        cy,
        b,
        radius,
        radius,
        radius,
        palette[index],
        null,
        "tree",
      );
      // Preserve the world seed across changes to the canopy renderer.
      for (let i = 0; i < 53; i++) rand();
    }
  }
  function reserved(x, z) {
    return (
      (Math.abs(x) < 55 && z < 27) ||
      (Math.abs(x) < 20 && z < 36) ||
      (Math.abs(x + 63) < 16 && Math.abs(z - 55) < 26) ||
      (Math.abs(x - 64) < 17 && z > 22 && z < 83) ||
      (Math.abs(x + 13) < 19 && z > 71 && z < 127) ||
      (Math.abs(x + 13) < 7 && z > 92) ||
      distance(x, z, 46, 106) < 14 ||
      (Math.abs(x - 46 - (z - 106) * 0.446) < 5 && z > 70 && z <= 106) ||
      solids.some(
        (b) => Math.abs(x - b.x) < b.w + 1 && Math.abs(z - b.z) < b.d + 1,
      )
    );
  }
  for (let i = 0; i < 515; i++) {
    const x = rand() * 212 - 106,
      z = rand() * 154 - 12;
    if (road(x, z) < 3.7 || reserved(x, z)) continue;
    maple(x, z, 4 + rand() * 7.8, pick([0, 1, 2, 2, 4, 4, 4, 3]));
  }
  for (let i = 0; i < 1650; i++) {
    const x = rand() * 210 - 105,
      z = rand() * 150 - 14,
      y = land(x, z);
    if (
      (Math.abs(x) < 45 && z < 22) ||
      y < -1 ||
      (Math.abs(x - 64) < 12 && z > 37 && z < 82) ||
      (Math.abs(x + 13) < 16 && z > 85 && z < 124)
    )
      continue;
    const r = road(x, z),
      s =
        r < 2
          ? 0.03 + rand() * 0.095
          : y < 1.2
            ? 0.85 + rand() * 0.9
            : rand() * 0.37;
    add(
      "rock",
      x,
      y - 0.06,
      z,
      s,
      s * (r < 2 ? 0.4 : 0.77),
      s * 0.8,
      pick([0x866e64, 0xa0947e, 0xe5c9a1, 0xa29a82]),
      [rand() * 0.2, rand() * 4, 0],
    );
  }
  // Meadow blades and clustered wildflowers share a wind-deformed vertex buffer.
  const patches = new Map();
  function tri(x, y, z, bx, by, bz, cx, cy, cz, c, k) {
    const key = Math.floor(x / 32) + ":" + Math.floor(z / 32);
    if (!patches.has(key)) patches.set(key, { p: [], c: [] });
    const a = patches.get(key);
    a.p.push(x, y, z, bx, by, bz, cx, cy, cz);
    a.c.push(
      c.r * k,
      c.g * k,
      c.b * k,
      c.r * k,
      c.g * k,
      c.b * k,
      c.r,
      c.g,
      c.b,
    );
  }
  const wild = [0xfff2be, 0xf99543, 0xf9f4ff, 0xfb8a85, 0xb3a2ff].map(color);
  for (let i = 0; i < (small ? 24000 : 44500); i++) {
    const near = i < 7800,
      x = near ? rand() * 31 - 15 : rand() * 196 - 98,
      z = near ? rand() * 33 + 5 : rand() * 148 - 6;
    if (
      (Math.abs(x - 64) < 12 && z >= 37 && z <= 82) ||
      (Math.abs(x + 13) < 16 && z >= 85 && z <= 124) ||
      (Math.abs(x) < 44 && z < 22) ||
      land(x, z) < 1.25 ||
      road(x, z) < 2.25 ||
      (Math.abs(x + 63) < 5 && Math.abs(z - 55) < 25)
    )
      continue;
    const flowers = rand() < 0.092,
      flower = pick(wild);
    const c = color(0x55954d).lerp(color(0xe1e968), rand());
    for (let j = 0; j < 6; j++) {
      const a = x + rand() - 0.5,
        b = z + rand() - 0.5,
        y = land(a, b) - 0.046,
        h = 0.095 + rand() * 0.214;
      tri(
        a - 0.013,
        y,
        b,
        a + 0.013,
        y,
        b + 0.017,
        a + 0.105 - rand() * 0.17,
        y + h,
        b + 0.02,
        c,
        0.5,
      );
      if (flowers && j < 3) {
        const f = 0.038 + rand() * 0.039;
        for (let k = 0; k < 5; k++) {
          const dx = Math.cos(1.257 * k) * f,
            dz = Math.sin(1.257 * k) * f;
          tri(
            a,
            y + h - 0.04,
            b,
            a + dx - dz * 0.63,
            y + h + 0.035,
            b + dz + dx * 0.63,
            a + dx + dz * 0.63,
            y + h + 0.045,
            b + dz - dx * 0.63,
            flower,
            0.9,
          );
        }
      }
    }
  }
  const grass = new T.MeshLambertMaterial({
    side: T.DoubleSide,
    vertexColors: true,
  });
  grass.onBeforeCompile = (s) => {
    s.uniforms.seconds = clock;
    s.vertexShader =
      "uniform float seconds;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 transformed.x+=.055*sin(position.z*.86+seconds*1.83+position.x*.47)*sin(position.y*3.);`,
      );
  };
  for (const { p, c } of patches.values()) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    g.setAttribute(
      "normal",
      new T.Float32BufferAttribute(
        p.map((v, i) => (i % 3 === 1 ? 1 : 0)),
        3,
      ),
    );
    const mesh = new T.Mesh(g, grass);
    mesh.receiveShadow = true;
    scene.add(mesh);
  }
  accents(api);
  const glowSprite = halo();
  const sprayMat = leaves(clock);
  const sparks = rng(816);
  for (const { key, items, kind } of [...batches.values()]) {
    if (
      (kind === "lamp" && key === "orb") ||
      (kind === "lamp" && key === "box")
    ) {
      const glow = new T.SpriteMaterial({
        map: glowSprite,
        blending: T.AdditiveBlending,
        color: 0xff7120,
        depthWrite: false,
        transparent: true,
        opacity: 0.62,
      });
      for (const [matrix] of items) {
        const sprite = new T.Sprite(glow);
        sprite.position.setFromMatrixPosition(matrix);
        sprite.scale.setScalar(3.24);
        scene.add(sprite);
      }
    }
    if (kind !== "tree" || key === "flat") continue;
    for (const [matrix, c] of items) {
      const p = new T.Vector3().setFromMatrixPosition(matrix),
        r = new T.Vector3().setFromMatrixScale(matrix).x;
      const pine = key === "cone";
      for (let i = 0; i < (small ? 12 : 17); i++) {
        const a = i * 2.4,
          y = sparks() - 0.46,
          rad = (i < 3 ? 0.19 : 0.69 + sparks() * 0.35) * r;
        const tint = c
          .clone()
          .multiplyScalar(
            (0.97 + y * 0.94 + sparks() * 0.53) * (pine ? 0.93 : 1.16),
          );
        add(
          "spray",
          p.x + Math.sin(a) * rad,
          p.y + y * r * (pine ? 0.66 : 1.08),
          p.z + Math.cos(a) * rad,
          r * (pine ? 1.36 : 1.48),
          r * (pine ? 1.83 : 1.19),
          1,
          tint,
          [-0.14 - sparks() * 1.39, a, sparks() * 2, "YXZ"],
          "tree",
        );
      }
    }
  }
  const glass = glazing(),
    timber = timbers();
  for (const { key, items, kind } of batches.values()) {
    if (kind === "tree" && key !== "spray") continue;
    const group = new T.InstancedMesh(
      geos[key],
      kind === "cement"
        ? lit
        : kind === "glass"
          ? glass
          : key === "spray"
            ? sprayMat
            : kind === "lamp"
              ? glow
              : key === "orb"
                ? soft
                : key === "box"
                  ? timber
                  : lit,
      items.length,
    );
    items.forEach(([matrix, c], i) => {
      group.setMatrixAt(i, matrix);
      group.setColorAt(i, c);
    });
    group.receiveShadow = kind !== "lamp";
    group.castShadow = kind !== "lamp";
    if (kind === "mirror") group.layers.enable(1);
    scene.add(group);
  }
  return { solids, animate };
}
