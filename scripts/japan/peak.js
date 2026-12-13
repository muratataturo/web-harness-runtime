import * as T from "three";
import { architect } from "../neighborhood/architecture.js";
import { spiralPath } from "./roam.js";
export function upperWalk(scene, r) {
  const g = new T.Group(),
    a = architect(),
    p = r.frame(r.marks.展望台, 3);
  g.position.set(p.x, p.y, p.z);
  g.rotation.y = p.yaw;
  scene.add(g);
  const concrete = a.texture("cement", "#ded6c7"),
    rail = "#d8dad6";
  const { radius, centre, angle, drop, count } = spiralPath;
  const b = (...args) => a.box(g, ...args);
  b(concrete, 0, -0.27, 3.32, 3.58, 0.52, 3.18);
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count,
      t = u * angle,
      x = Math.sin(t),
      z = -Math.cos(t),
      y = (-drop * i) / count;
    const arc = (mat, lift, w, h, d, offset = 0) =>
      b(
        mat,
        x * (radius + offset),
        y + lift,
        centre + z * (radius + offset),
        w,
        h,
        d,
        -t,
      );
    arc(concrete, -0.28, 0.91, 0.56, 2.83);
    arc(concrete, 0.185, 0.84, 1.47, 0.225, -1.31);
    arc(rail, 1, 0.79, 0.092, 0.3, -1.31);
    if (i > 1)
      for (let j = 0; j < 5; j++) {
        const phi = t + ((j - 2) * angle) / count / 5;
        b(
          rail,
          Math.sin(phi) * (radius + 1.33),
          y + 0.52,
          centre - Math.cos(phi) * (radius + 1.33),
          0.034,
          1.11,
          0.053,
          -phi,
        );
      }
    if (i > 1) arc(rail, 1.091, 1.02, 0.069, 0.082, 1.33);
    arc(rail, 0.75, 0.74, 0.063, 0.059, -1.15);
    if (i % 9 === 4)
      for (const side of [-1, 1])
        arc(rail, -6.4, 0.27, 12.4, 0.27, side * 0.87);
  }
  for (const s of [-1, 1]) {
    b(rail, s * 1.68, 0.99, 2.85, 0.058, 0.076, 1.55);
    for (let j = 0; j < 10; j++)
      b(rail, s * 1.68, 0.5, 2.31 + j * 0.145, 0.031, 0.99, 0.03);
  }
  // Guard the exposed, closed end of the upper landing.
  b(rail, -1.67, 0.99, 4.82, 0.058, 0.076, 2.56);
  for (let i = 0; i < 18; i++)
    b(rail, -1.67, 0.5, 3.57 + i * 0.145, 0.031, 0.99, 0.03);
  b(concrete, -0.835, -0.28, 5.36, 1.68, 0.56, 1.57);
  b(concrete, -0.835, 0.185, 6.03, 1.68, 1.47, 0.225);
  b(rail, -0.835, 1, 6.03, 1.68, 0.092, 0.3);
  a.finish();
  return g;
}
