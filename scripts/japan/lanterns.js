import * as T from "three";
import { architect } from "../neighborhood/architecture.js";

// An optional evening installation, not a representation of a scheduled festival.
export function lanterns(scene, r) {
  const a = architect(),
    root = new T.Group();
  scene.add(root);
  const time = { value: 0 };
  function paper(tone, ink) {
    const tex = a.canvas(256, 384, (c) => {
      const g = c.createLinearGradient(0, 0, 0, 384);
      g.addColorStop(0, ink);
      g.addColorStop(0.28, tone);
      g.addColorStop(0.54, "#fff0c5");
      g.addColorStop(0.82, tone);
      g.addColorStop(1, ink);
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 384);
      for (let j = 0; j < 4000; j++) {
        c.fillStyle = a.rand() > 0.5 ? "#ffffff26" : "#540f0e0c";
        c.fillRect(
          a.rand() * 256,
          a.rand() * 384,
          1 + a.rand() * 4,
          0.6 + a.rand() * 4,
        );
      }
      c.fillStyle = "#451c1366";
      for (let j = 0; j < 32; j++) c.fillRect(0, 12 * j, 256, 1.9);
      c.strokeStyle = ink;
      c.lineWidth = 4;
      for (let j = -1; j <= 4; j++)
        for (let i = 0; i < 3; i++)
          for (let k = 0; k < 4; k++) {
            c.beginPath();
            c.arc(
              j * 64 + (i % 2) * 32,
              304 + i * 21,
              8 + 8 * k,
              Math.PI,
              Math.PI * 2,
            );
            c.stroke();
          }
    });
    const mat = new T.MeshStandardMaterial({
      color: 0xe89150,
      map: tex,
      emissiveMap: tex,
      emissive: ink === "#682018" ? 0xff6531 : 0xffba67,
      emissiveIntensity: 2.72,
      roughness: 0.79,
    });
    return mat;
  }
  const white = paper("#f5c98a", "#914a1e"),
    red = paper("#f66d38", "#682018");
  const silk = new T.MeshStandardMaterial({
    side: T.DoubleSide,
    color: 0x9f3023,
    roughness: 0.65,
  });
  silk.onBeforeCompile = (s) => {
    s.uniforms.windTime = time;
    s.vertexShader =
      "uniform float windTime;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
     #include <begin_vertex>
     float tail=1.-uv.y;
     float beat=windTime*2.1+instanceMatrix[3].z*.79;
     transformed.x+=tail*.044*sin(beat);
     transformed.z+=tail*.046*sin(beat-3.*tail);
     `,
      );
  };
  const ring = "#2c2120",
    gold = "#dcac6c",
    cable = "#342c29";
  const profile = [];
  for (let i = 0; i <= 28; i++) {
    const u = i / 28;
    const rad =
      0.083 + 0.115 * Math.pow(Math.sin(u * Math.PI), 0.57) + 0.003 * (i % 2);
    profile.push(new T.Vector2(rad, (u - 0.5) * 0.48));
  }
  const globe = new T.LatheGeometry(profile, 24);
  const groups = [];
  for (let j = 0; j < 20; j++) {
    const distance = r.streetStart + 13.8 + 12 * j;
    const p = r.frame(distance, 3),
      g = new T.Group();
    root.add(g);
    g.position.set(p.x, p.y, p.z);
    g.rotation.y = p.yaw;
    const m = new T.Object3D();
    const list = [[], []],
      flags = [];
    const ys = (z) => 4.418 + 0.069 * z * z;
    for (let i = -4; i <= 4; i++) {
      const z = i * 0.708,
        y = ys(z) - 0.414 - 0.073 * Math.cos(i * 2.16 + j);
      const k = (i + j) % 3 === 0 ? 1 : 0;
      a.tube(g, cable, 0, (ys(z) + y) / 2, z, 0.008, ys(z) - y, 0.008);
      a.tube(g, ring, 0, y + 0.245, z, 0.174, 0.058, 0.174);
      a.tube(g, ring, 0, y - 0.244, z, 0.161, 0.051, 0.161);
      a.tube(g, gold, 0, y - 0.272, z, 0.127, 0.021, 0.127);
      m.position.set(0, y, z);
      m.updateMatrix();
      list[k].push(m.matrix.clone());
      m.position.y = y - 0.39;
      m.rotation.y = 1.16 + 0.33 * Math.cos(i);
      m.updateMatrix();
      flags.push(m.matrix.clone());
      if (i !== 4)
        a.box(
          g,
          cable,
          0,
          0.5 * (ys(z) + ys(z + 0.708)),
          z + 0.354,
          0.727,
          0.017,
          0.014,
          -Math.PI / 2,
          Math.atan2(ys(z + 0.708) - ys(z), 0.708),
        );
    }
    for (const [geo, mat, poses] of [
      [globe, red, list[0]],
      [globe, white, list[1]],
      [new T.PlaneGeometry(0.073, 0.232, 1, 5), silk, flags],
    ]) {
      const mesh = new T.InstancedMesh(geo, mat, poses.length);
      poses.forEach((pose, i) => mesh.setMatrixAt(i, pose));
      g.add(mesh);
    }
    a.finish();
    groups.push({ g, distance });
  }
  return (now, s, lit) => {
    time.value = now / 1000;
    root.visible = lit;
    for (const { g, distance } of groups)
      g.visible = Math.abs(s - distance) < 76;
  };
}
