// The plaza and boardwalk use the same metre grid as the walk.
// The negative side of the plaza faces the station. Positive z leads to the water.
export const origin = { x: 587, z: 1280, yaw: 0.414 };
const c = Math.cos(origin.yaw),
  s = Math.sin(origin.yaw);
export function ground(x, z) {
  return {
    x: (x - origin.x) * c - (z - origin.z) * s,
    z: (x - origin.x) * s + (z - origin.z) * c,
  };
}
export function fromPlaza(x, z) {
  return { x: origin.x + x * c + z * s, z: origin.z - x * s + z * c };
}
export const pierHeight = (z) =>
  4.11 - Math.min(1, Math.max(0, (z - 14) / 71)) * 1.54;
export const plazaObstacles = [];
for (const side of [-1, 1]) {
  plazaObstacles.push([side * 2.81, -23.55, 0.96, 0.99]);
  plazaObstacles.push([side * 8.62, -6.2, 0.43, 0.43]);
  for (const z of [23, 37, 51, 65, 79])
    plazaObstacles.push([side * 6.55, z, 1.56, 2.7]);
  for (const x of [15, 32, 49, 66])
    plazaObstacles.push([x * side, 99, 2.3, 1.38]);
  for (const z of [117, 134, 151])
    plazaObstacles.push([side * 4.25, z, 0.72, 0.72]);
}
export function onDeck(x, z) {
  const open =
    (Math.abs(x) < 3.44 && z >= -27.56 && z < -12) ||
    (x > -28 && x < 30 && z > -14.6 && z <= 13.45) ||
    (Math.abs(x) < 9.6 && z > 10 && z < 96) ||
    (Math.abs(x) < 76 && z > 90 && z < 107.5) ||
    (Math.abs(x) < 4.91 && z > 104 && z < 162);
  return (
    open &&
    !plazaObstacles.some(
      ([a, b, w, d]) => Math.abs(x - a) < w && Math.abs(z - b) < d,
    )
  );
}
export function bookAddress(route) {
  return route.streetStart + 9;
}
export function bookPoint(route, x, depth) {
  const s = bookAddress(route),
    p = route.frame(s, 3);
  return {
    x: p.x + x * p.cos - depth * p.sin,
    z: p.z - x * p.sin - depth * p.cos,
    height: p.y,
    s,
    yaw: p.yaw,
    book: true,
  };
}
export function walkable(r, site, cafe, x, z) {
  const local = ground(x, z);
  if (onDeck(local.x, local.z))
    return {
      s: Math.max(0, local.x * (1 - Math.min(1, Math.abs(local.z) / 15))),
      height: pierHeight(local.z),
      port: local.z > 12,
      plaza: true,
      station: local.z < -14.7,
    };
  if (local.z < -12 && Math.abs(local.x) < 30) return null;
  if (Math.abs(x - 954) < 32 && Math.abs(z - 594) < 32) {
    const stair = stairSurface(r, x, z);
    if (stair) return stair;
  }
  function relative(t, span) {
    const p = r.frame(t, span),
      u = x - p.x,
      v = z - p.z;
    return { a: u * p.cos - v * p.sin, b: u * p.sin + v * p.cos, y: p.y };
  }
  const hall = relative(r.end, 8);
  if (hall.a >= -0.6 && hall.a < 22.64 && Math.abs(hall.b) < 16.32) {
    if (hall.a > 4.36 && hall.a < 5.6 && Math.abs(hall.b) > 1.65) return null;
    if (hall.a > 2.4 && hall.a < 10 && Math.abs(hall.b) > 10.5) return null;
    if (
      hall.a > 12.35 &&
      hall.a < 13.66 &&
      Math.abs(hall.b) > 2.39 &&
      Math.abs(hall.b) < 13.4
    )
      return null;
    return {
      height: hall.y,
      s: r.end + Math.max(0, hall.a),
      gallery: hall.a > 5,
    };
  }
  const book = relative(bookAddress(r), 3);
  const ab = Math.abs(book.a),
    depth = -book.b;
  if (depth > 1.85 && depth < 10.52 && ab < (depth < 4.33 ? 0.74 : 2.066)) {
    if (depth > 6.56 && depth < 8.44 && ab < 1.622) return null;
    return { height: book.y, s: bookAddress(r), book: depth > 3.64 };
  }
  const bar = relative(cafe, 3);
  if (Math.abs(bar.a) < 1.06 && bar.b >= -8.7 && bar.b < -1.5)
    return { height: bar.y, s: cafe, room: -bar.b };
  const { p, d } = site.nearest(x, z);
  if (!p || d > 7) return null;
  const u = relative(p.s, 1);
  const distance = Math.max(0, Math.min(r.end, p.s + u.a));
  const v = relative(distance, 1);
  const width =
    distance < r.streetStart
      ? 3.43
      : distance < r.streetEnd
        ? 2.2
        : r.width(distance) - 0.48;
  if (
    Math.abs(v.b) > width ||
    Math.abs(v.a) > 1.15 ||
    (distance < 0.1 && v.a < -0.2)
  )
    return null;
  return { height: v.y, s: distance, room: 0 };
}
export function moveFree(position, free, dx, dz, resolve) {
  const n = Math.ceil(Math.hypot(dx, dz) / 0.095);
  for (let i = 0; i < n; i++) {
    const x = free.x + dx / n,
      z = free.z + dz / n;
    for (const [a, b] of [
      [x, z],
      [x, free.z],
      [free.x, z],
    ]) {
      const q = resolve(a, b);
      if (!q || Math.abs(q.height - free.height) > 0.47) continue;
      Object.assign(free, q, {
        x: a,
        z: b,
        port: !!q.port,
        book: !!q.book,
        spiral: !!q.spiral,
        station: !!q.station,
        gallery: !!q.gallery,
      });
      position.s = q.s;
      position.room = q.room || 0;
      break;
    }
  }
}

// A side trip from the existing summit deck. Use the exact same arc for rendering and movement.
export const spiralPath = {
  radius: 8.5,
  centre: 13.25,
  angle: Math.PI * 1.68,
  drop: 8.02,
  count: 64,
};
export function stairPoint(r, u) {
  const { radius, centre, angle, drop } = spiralPath;
  const p = r.frame(r.marks.展望台, 3);
  const a = u * angle,
    dx = Math.sin(a) * radius,
    dz = centre - Math.cos(a) * radius;
  return {
    x: p.x + dx * p.cos + dz * p.sin,
    z: p.z - dx * p.sin + dz * p.cos,
    height: p.y - drop * u,
    yaw: p.yaw - a - Math.PI / 2,
    s: p.s,
    spiral: true,
  };
}
export function stairSurface(r, x, z) {
  const p = r.frame(r.marks.展望台, 3);
  const a = (x - p.x) * p.cos - (z - p.z) * p.sin,
    b = (x - p.x) * p.sin + (z - p.z) * p.cos;
  if (
    Math.abs(a) < 1.35 &&
    b > 1 &&
    b < 5.5 &&
    (a <= 0 || b < spiralPath.centre - spiralPath.radius - 0.88)
  )
    return { height: p.y, s: p.s, spiral: true };
  const { radius, centre, angle, drop } = spiralPath;
  const u = Math.atan2(a, centre - b);
  const t = (u < 0 ? u + Math.PI * 2 : u) / angle;
  if (t > 1 || Math.abs(Math.hypot(a, b - centre) - radius) > 1.04) return null;
  return { height: p.y - t * drop, s: p.s, spiral: true };
}

export function routeIndex(route) {
  const cells = new Map();
  for (let s = 0; s <= route.end; s += 1.6) {
    const p = route.point(s);
    p.s = s;
    const a = p.x >> 5,
      b = p.z >> 5;
    for (let i = a - 1; i <= a + 1; i++)
      for (let j = b - 1; j <= b + 1; j++) {
        const k = i + 128 * j;
        if (!cells.has(k)) cells.set(k, []);
        cells.get(k).push(p);
      }
  }
  function nearest(x, z) {
    let q = 1e6,
      which;
    const list = cells.get((x >> 5) + 128 * (z >> 5));
    if (list)
      for (const p of list) {
        const d = (x - p.x) ** 2 + (z - p.z) ** 2;
        if (d < q) {
          q = d;
          which = p;
        }
      }
    return { d: Math.sqrt(q), p: which };
  }
  return nearest;
}
