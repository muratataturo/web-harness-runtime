import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function landmarks(root, key) {
  let animate = () => {};
  const batches = new Map();
  function put(geometry, color, x, y, z, yaw = 0) {
    geometry.rotateY(yaw);
    geometry.translate(x, y, z);
    if (!batches.has(color)) batches.set(color, []);
    batches.get(color).push(geometry);
  }
  const box = (color, x, y, z, w, h, d, yaw) =>
    put(new T.BoxGeometry(w, h, d), color, x, y, z, yaw);
  const tube = (color, x, y, z, r, h) =>
    put(new T.CylinderGeometry(r, r, h, 24), color, x, y, z);
  if (key === "sakae") {
    // Nagoya City Science Museum. Silver outer shell, horizontal ribs & panel joints.
    const dome = new T.MeshLambertMaterial({ color: 0xe0edf5 });
    dome.onBeforeCompile = (s) => {
      s.vertexShader =
        "varying vec2 panel;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
 panel=uv*vec2(80.,42.);`,
        );
      s.fragmentShader =
        "varying vec2 panel;\n" +
        s.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
 vec2 seams=abs(fract(panel+.5)-.5)/max(fwidth(panel),vec2(.01));
 vec3 reflected=reflect(-normalize(vViewPosition),normal);
 float day=length(outgoingLight);
 vec3 metal=mix(vec3(.25,.27,.32),vec3(.89,.95,1.),smoothstep(-.16,.19,reflected.y));
 metal=mix(metal,vec3(.32,.49,.7),smoothstep(.05,.82,reflected.y));
 outgoingLight=mix(outgoingLight,metal*day,.66);
 outgoingLight*=.74+.26*smoothstep(.05,.73,min(seams.x,seams.y));
 outgoingLight+=pow(max(dot(reflected,normalize(vec3(-.6,.68,.4))),.0),70.)*day;
 #include <opaque_fragment>`,
        );
    };
    const sphere = new T.Mesh(new T.SphereGeometry(19.6, 96, 56), dome);
    sphere.position.set(-114, 30.6, -358);
    sphere.castShadow = sphere.receiveShadow = true;
    root.add(sphere);
    // The plaza fountain is aligned with the long pool visible on the orthophoto.
    const stone = 0xb8b7ab;
    box(stone, -164, 0.16, -283, 40, 0.32, 8);
    box(0x61abb7, -164, 0.35, -283, 39, 0.08, 7);
    function girder(start, end) {
      const a = new T.Vector3(...start),
        b = new T.Vector3(...end),
        axis = b.clone().sub(a);
      const beam = new T.BoxGeometry(1.75, axis.length(), 2.3);
      beam.applyQuaternion(
        new T.Quaternion().setFromUnitVectors(
          new T.Vector3(0, 1, 0),
          axis.normalize(),
        ),
      );
      put(beam, 0xc3c6c2, ...a.lerp(b, 0.5));
    }
    girder([-185, 0.35, -285], [-149, 9.6, -285]);
    girder([-149, 9.6, -285], [-142, 0.35, -285]);
    const sprays = new Float32Array(36 * 24 * 3);
    const jets = new T.BufferGeometry();
    const positions = new T.BufferAttribute(sprays, 3);
    jets.setAttribute("position", positions);
    const foam = new T.Points(
      jets,
      new T.PointsMaterial({
        color: 0xe0f7ff,
        size: 0.19,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
      }),
    );
    foam.frustumCulled = false;
    root.add(foam);
    animate = (t) => {
      for (let i = 0; i < sprays.length / 3; i++) {
        const j = Math.floor(i / 24);
        const phase = (((i % 24) + t * 17 + j * 0.32) % 24) / 24;
        positions.setXYZ(
          i,
          -181 + j,
          0.45 + phase * (1 - phase) * (9 + 2 * Math.sin(j * 0.35 + t)),
          -286 + phase * 6,
        );
      }
      positions.needsUpdate = true;
    };
    // Arcade beams and lamps follow the two measured centreline segments.
    for (const [x0, z0, x1, z1] of [
      [28, 354, 109, 370],
      [109, 370, 291, 394],
    ]) {
      const a = Math.atan2(z1 - z0, x1 - x0),
        len = Math.hypot(x1 - x0, z1 - z0);
      const at = (l, d) => [
        x0 + l * Math.cos(a) - d * Math.sin(a),
        z0 + l * Math.sin(a) + d * Math.cos(a),
      ];
      for (let d of [-3.8, -2, 0, 2, 3.8]) {
        const [u, v] = at(len / 2, d);
        box(0xb03928, u, 7.1, v, len, 0.22, 0.16, -a);
      }
      for (let l = 0; l < len; l += 6) {
        const [x, z] = at(l, 0);
        box(0xa02821, x, 7, z, 0.21, 0.46, 8.3, -a);
        for (const dir of [-1, 1]) {
          const [u, v] = at(l, 3.89 * dir);
          box(0x80312d, u, 3.4, v, 0.19, 6.8, 0.19, -a);
          const [i, j] = at(l, dir * 3.0);
          tube(0x442d27, i, 6.25, j, 0.05, 1.4);
          tube(0xffedba, i, 5.36, j, 0.23, 0.58);
          const [m, n] = at(l + 2.7, dir * 3.9);
          box(
            [0x305a69, 0xb9884b, 0x983421, 0x21484b][
              (Math.floor(l / 6) + (dir + 1)) % 4
            ],
            m,
            3.28,
            n,
            5.32,
            0.4,
            1.03,
            -a,
          );
          box(0xffedba, m, 3.01, n, 4.85, 0.08, 0.65, -a);
        }
      }
    }
    // Elevated east-west alignment along Wakamiya Odori.
    for (let x = -440; x < 455; x += 40) {
      const z = -56 - 0.014 * x;
      box(0x8a8b88, x, 6, z, 2.7, 12, 3);
      box(0x777978, x, 11, z, 3, 2, 17);
      box(0x64666b, x, 12, z, 40.1, 2, 19, 0.014);
      for (let side of [-1, 1])
        box(0xbac2c7, x, 13.55, z + side * 9, 40.1, 1.2, 0.46, 0.014);
      for (let j = -15; j < 20; j += 10)
        for (let side of [-1, 1])
          box(0xe4e2d5, x + j, 13.02, z + side * 4.5, 5, 0.05, 0.18, 0.014);
    }
  }
  if (key === "east") {
    const a = 0.71;
    box(0xd9d7c8, -103, 3.6, -36, 26, 0.62, 3, a);
    const board = document.createElement("canvas");
    board.width = 1536;
    board.height = 112;
    const ink = board.getContext("2d");
    ink.fillStyle = "#f9f7e4";
    ink.fillRect(0, 0, 1536, 112);
    ink.fillStyle = "#29634d";
    ink.font = "bold 65px sans-serif";
    ink.textAlign = "center";
    ink.fillText(
      "東山動植物園　　Higashiyama Zoo & Botanical Gardens",
      768,
      80,
      1490,
    );
    const sign = new T.CanvasTexture(board);
    sign.colorSpace = T.SRGBColorSpace;
    const label = new T.Mesh(
      new T.PlaneGeometry(25, 1.82),
      new T.MeshBasicMaterial({ map: sign }),
    );
    label.rotation.y = a + Math.PI;
    label.position.set(-104.1, 4.2, -37.3);
    root.add(label);
    for (let i = -6; i <= 6; i++) {
      const u = -103 + Math.cos(a) * i * 1.92,
        v = -36 - Math.sin(a) * i * 1.92;
      if (Math.abs(i) > 3) {
        box(0xe6e6da, u, 1.5, v, 1.91, 3, 2.2, a);
        box(0x275660, u - 0.76, 1.86, v - 0.87, 1.63, 1.55, 0.15, a);
      } else if (i !== 0) box(0x707f83, u, 0.45, v, 0.29, 0.9, 1.45, a);
    }
    for (const dx of [-11, -6, 6, 11]) {
      box(
        0x4a5149,
        -103 + dx * Math.cos(a),
        1.8,
        -36 - dx * Math.sin(a),
        0.45,
        3.6,
        0.54,
        a,
      );
    }
  }
  if (key === "lake") {
    // Low concrete seawall along the curved edge of the promenade.
    for (const [x1, z1, x2, z2] of [
      [-105, -142, -6, -67],
      [-6, -67, 82, -17],
      [105, -9, 206, 42],
    ]) {
      const heading = -Math.atan2(z2 - z1, x2 - x1);
      box(
        0x999692,
        (x1 + x2) / 2,
        -0.31,
        (z1 + z2) / 2,
        Math.hypot(z2 - z1, x2 - x1),
        1.84,
        1.14,
        heading,
      );
    }
    const red = 0xdb3620,
      charcoal = 0x222331,
      a = 0.56;
    for (const s of [-1, 1]) {
      const x = -143 + s * 5.9 * Math.cos(a),
        z = 163 + s * 5.9 * Math.sin(a);
      tube(red, x, 6.8, z, 0.75, 16);
      tube(charcoal, x, 0.05, z, 0.9, 2.1);
      tube(0x9a9891, x, -0.63, z, 1.22, 0.9);
    }
    box(red, -143, 11.6, 163, 18, 1.05, 1.23, -a);
    box(red, -143, 13.4, 163, 1.42, 3, 1.14, -a);
    box(red, -143, 15.2, 163, 21, 1.26, 1.83, -a);
    for (let j = -5; j <= 5; j++) {
      const x = -143 + j * 2 * Math.cos(a),
        z = 163 + j * 2 * Math.sin(a);
      box(charcoal, x, 16.05 + j * j * 0.03, z, 2.13, 0.62, 2.24, -a);
    }
  }
  for (const [color, list] of batches) {
    const mesh = new T.Mesh(
      mergeGeometries(list),
      new T.MeshLambertMaterial({
        color,
        emissive: color === 0xffedba ? 0xffbe62 : 0,
      }),
    );
    mesh.castShadow = mesh.receiveShadow = true;
    root.add(mesh);
  }
  return animate;
}
