import * as T from "three";
import { rng } from "./atlas.js";
function paintTexture(width, draw) {
  const c = document.createElement("canvas");
  c.width = c.height = width;
  draw(c.getContext("2d"), width);
  return new T.CanvasTexture(c);
}
export function halo() {
  return paintTexture(128, (g) => {
    const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [t, a] of [
      [0, 1],
      [0.09, 0.8],
      [0.2, 0.44],
      [0.44, 0.16],
      [0.73, 0.056],
      [1, 0],
    ])
      grad.addColorStop(t, "rgba(255,255,255," + a + ")");
    g.fillStyle = grad;
    g.fillRect(0, 0, 128, 128);
  });
}
export function leaves(clock) {
  const random = rng(382);
  const map = paintTexture(512, (g) => {
    // Forking twigs, each ending in a spray of pointed lobes.
    function branch(x, y, theta, length, depth) {
      const a = x + Math.cos(theta) * length,
        b = y + Math.sin(theta) * length;
      g.strokeStyle = "rgb(85,66,64)";
      g.lineWidth = depth + 0.9;
      g.beginPath();
      g.moveTo(x, y);
      g.lineTo(a, b);
      g.stroke();
      if (depth) {
        for (let i = -1; i <= 1; i++)
          branch(
            a,
            b,
            theta + i * 0.63 + 0.28 * (random() - 0.5),
            length * (0.54 + 0.24 * random()),
            depth - 1,
          );
      }
      for (let j = 0; j < 6; j++) {
        g.save();
        g.translate(a + random() * 48 - 24, b + random() * 47 - 23);
        g.rotate(random() * 6.28);
        const shade = Math.floor(98 + random() * 142 + 19 * (1 - b / 512));
        g.fillStyle = `rgb(${shade},${shade},${shade * 0.92})`;
        const size = 7 + random() * 12;
        g.beginPath();
        for (let k = 0; k < 14; k++) {
          const r = k % 2 ? size : size * 0.37;
          g.lineTo(Math.cos(k * 0.449) * r, Math.sin(k * 0.449) * r * 0.7);
        }
        g.closePath();
        g.fill();
        g.restore();
      }
    }
    for (let j = 0; j < 7; j++) branch(256, 256, j * 0.898, 102, 2);
  });
  const mat = new T.MeshLambertMaterial({
    map,
    alphaTest: 0.31,
    side: T.DoubleSide,
  });
  mat.onBeforeCompile = (s) => {
    s.fragmentShader = s.fragmentShader.replace(
      "#include <clipping_planes_fragment>",
      `#include <clipping_planes_fragment>\nif(gl_FragCoord.w>.32)discard;`,
    );
    s.uniforms.seconds = clock;
    s.vertexShader =
      "uniform float seconds;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
 transformed.y+=.039*sin(seconds*1.65+instanceMatrix[3].x+position.x*2.2);`,
      );
  };
  return mat;
}
export function accents({ add, box, block, beam, rand, pick }) {
  const brown = 0x794534,
    slate = 0x424553,
    gold = 0xffb952;
  for (let j = 0; j < 55; j++) {
    for (let i = 0; i < 7; i++) {
      const x = -63 + (i - 3) * 1.354 + (j % 2) * 0.4,
        z = 29 + j * 0.92;
      box(
        x,
        6.006,
        z,
        1.335,
        0.135,
        0.9,
        pick([0xba9881, 0xcba995, 0xbb9885, 0xb99885, 0xc7ab98]),
      );
    }
  }
  for (const sign of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const z = 36 + j * 6.96,
        x = -63 + sign * 4.17;
      // Recessed counters, ceramic tea bowls, fabric awnings and vertical mullions.
      box(x, 6.52, z, 0.84, 1.01, 3.16, brown);
      box(x, 7.08, z, 1.15, 0.128, 3.43, 0xeead6d);
      box(x, 6.58, z, 0.93, 0.53, 2.92, j % 2 ? 0x344455 : 0x9e3b24);
      for (let i = 0; i < 7; i++)
        add(
          "tube",
          x - sign * 0.22,
          7.22,
          z - 1.28 + i * 0.415,
          0.133,
          0.19,
          0.133,
          pick([0x3c6681, 0xfff2e5, 0x9b623b]),
        );
      for (const b of [-1, 1]) {
        const pos = z + b * 1.59;
        box(x, 7.53, pos, 0.088, 2.87, 0.092, brown);
        box(x, 8.93, pos, 1.77, 0.097, 0.096, brown);
      }
      for (let i = 0; i < 6; i++)
        box(
          x,
          8.97,
          z + (i - 2.5) * 0.57,
          1.93,
          0.078,
          0.57,
          i % 2 ? 0xe3512d : 0xffdda6,
          [0, 0, sign * 0.144],
        );
      block(x, z, 0.89, 3.2, 1.3);
    }
  }
  // Blue ceramic flowerpots, timber benches and garden edging at the greenhouse.
  for (let i = 0; i < 8; i++)
    for (const s of [-1, 1]) {
      const x = 64 + s * (4.1 + i * 0.31),
        z = 45 + i * 2.7;
      box(x, 6.21, z, 1.04, 0.45, 2.68, 0x9d6540);
      for (let j = 0; j < 16; j++) {
        const a = x + rand() - 0.5,
          b = z + rand() * 2.44 - 1.22;
        const y = 6.59 + rand() * 0.26;
        add("rock", a, 6.57, b, 0.21, 0.33, 0.22, 0x3e8654);
        add(
          "flat",
          a,
          y + 0.19,
          b,
          0.141,
          0.126,
          0.134,
          pick([0xffbd37, 0xff9440, 0xf77265, 0xfcfae4]),
        );
      }
    }
  for (let k = 0; k < 3; k++) {
    const a = -13 - 5 + k * 5;
    box(a, 5.92, 106, 3.9, 0.25, 2.8, 0xb2aca4);
  }
  for (let i = 0; i < 5; i++) {
    const x = -19 + i * 3,
      z = 83;
    beam([x, 6, z], [x, 12, z], 0.238, slate);
  }
  for (let i = 0; i < 7; i++)
    for (const s of [-1, 1]) {
      const x = -13 + s * 5.87,
        z = 93 + i * 3.55;
      box(x, 6.3, z, 1.5, 0.57, 2.94, brown);
      for (let j = 0; j < 9; j++) {
        add(
          "leaf",
          x + rand() - 0.5,
          6.62 + rand() * 0.46,
          z + rand() * 2.5 - 1.3,
          0.53,
          0.66,
          0.58,
          pick([0x82b747, 0x508546, 0x81a756]),
        );
      }
    }
}
export function fountain(scene) {
  const geometry = new T.BufferGeometry(),
    v = new Float32Array(3 * 384);
  const attr = new T.BufferAttribute(v, 3);
  geometry.setAttribute("position", attr);
  const fountain = new T.Points(
    geometry,
    new T.PointsMaterial({
      color: 0xcbffff,
      size: 0.13,
      transparent: true,
      opacity: 0.74,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  fountain.position.set(-13, 6.38, 88);
  fountain.frustumCulled = false;
  scene.add(fountain);
  return (t) => {
    for (let i = 0; i < 384; i++) {
      const a = (i * Math.PI) / 8,
        f = (Math.floor(i / 16) / 24 + t * 0.61) % 1,
        r = f * 2.94;
      attr.setXYZ(
        i,
        r * Math.cos(a),
        f * (1 - f) * (i % 2 ? 12 : 7),
        r * Math.sin(a),
      );
    }
    attr.needsUpdate = true;
  };
}
