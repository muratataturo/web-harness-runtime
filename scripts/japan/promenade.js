// Edited walk in GSI tile coordinates, not a pedestrian navigation graph.
// Start at the south plaza (not the centre of the railway station line).
export const anchors = [
  [587, 1280, "駅前"],
  [614, 1268],
  [646, 1251],
  [676, 1224],
  [697, 1202],
  [731, 1174],
  [770, 1151],
  [785, 1147, "商店街"],
  [834, 1127],
  [877, 1110],
  [931, 1090],
  [964, 1078],
  [1025, 1053],
  [1015, 1032, "坂道"],
  [1000, 1002],
  [987, 966],
  [974, 939],
  [941, 950],
  [925, 944],
  [906, 946],
  [893, 936],
  [891, 916],
  [870, 918],
  [864, 900],
  [873, 886],
  [875, 866],
  [859, 841],
  [837, 835],
  [830, 817],
  [805, 819],
  [782, 812],
  [763, 796],
  [759, 769],
  [770, 743],
  [788, 724],
  [816, 727],
  [844, 701],
  [860, 679],
  [870, 659],
  [882, 641],
  [898, 622],
  [915, 613],
  [930, 602],
  [954, 594, "展望台"],
  [964, 583],
  [961, 572],
  [926, 556],
  [897, 543],
  [868, 536],
  [852, 544],
  [828, 574],
  [805, 594],
  [782, 609],
  [765, 623],
  [770, 641],
  [795, 653],
  [801, 664],
  [794, 673, "美術館"],
];
export function heightSampler(dem) {
  return (x, z) => {
    const u = Math.max(0, Math.min(510.999, x / 4 - 0.5)),
      v = Math.max(0, Math.min(510.999, z / 4 - 0.5));
    const i = Math.floor(u) + 512 * Math.floor(v),
      a = u % 1,
      b = v % 1;
    return (
      ((dem[i] * (1 - a) + dem[i + 1] * a) * (1 - b) +
        (dem[i + 512] * (1 - a) + dem[i + 513] * a) * b) /
      10
    );
  };
}

// Units at 34.41° N. Smooth the edited centre line, then sample by arc length.
export const metres =
  (40075016.68 * Math.cos((34.41 * Math.PI) / 180)) / 2 ** 25;
export function trail(height) {
  const samples = [],
    marks = {};
  const knots = anchors.map(([x, z, label], i) => [
    x,
    z,
    height(x, z) + 0.26 + (i === 43 ? 6 : i === 42 || i === 44 ? 4 : 0),
    label,
  ]);
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  let length = 0;
  for (let i = 0; i < knots.length; i++) {
    const b = knots[i],
      a = knots[i - 1] || b,
      c = knots[i + 1] || b,
      d = knots[i + 2] || c;
    const n = Math.ceil(Math.hypot(b[0] - c[0], b[1] - c[1]) * 2) || 1;
    for (let j = 0; j < n; j++) {
      const t = j / n;
      function at(k) {
        const p = b[k],
          q = c[k],
          v = (q - a[k]) / 2,
          w = (d[k] - p) / 2;
        return (
          p +
          t * (v + t * (3 * (q - p) - 2 * v - w + t * (2 * (p - q) + v + w)))
        );
      }
      const x = at(0),
        z = at(1),
        y = at(2),
        last = samples.at(-1);
      if (last) length += Math.hypot(x - last.x, z - last.z, y - last.y);
      samples.push({ x, z, y, s: length });
      if (!j && b[3]) marks[b[3]] = length;
    }
  }
  const end = marks.美術館;
  function point(s) {
    let lo = 0,
      hi = samples.length - 1;
    s = clamp(s, 0, end);
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (samples[mid].s <= s) lo = mid;
      else hi = mid;
    }
    const a = samples[lo],
      b = samples[hi],
      t = (s - a.s) / (b.s - a.s);
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
      z: a.z + (b.z - a.z) * t,
    };
  }
  function frame(s, spread = 1) {
    const p = point(s),
      a = point(s - spread),
      b = point(s + spread);
    const yaw = Math.atan2(a.z - b.z, b.x - a.x);
    return {
      ...p,
      yaw,
      cos: Math.cos(yaw),
      sin: Math.sin(yaw),
      s,
      slope: Math.atan2(b.y - a.y, Math.hypot(b.x - a.x, b.z - a.z)),
    };
  }
  const streetStart = marks.商店街 + 5,
    streetEnd = marks.坂道 - 34;
  const width = (s) =>
    s < streetStart
      ? 5
      : s < streetEnd
        ? 3.7
        : Math.abs(s - marks.展望台) < 32
          ? 2.25
          : s > end - 20
            ? 5
            : 1.75;
  return { marks, end, point, frame, samples, width, streetStart, streetEnd };
}

// Invert the same z16 grid as harbor-data.mjs. North is -Z, three.js yaw is counter-clockwise.
export function panoramaURL(x, z, yaw, pitch) {
  const n = 2 ** 16;
  const lng = ((57014 + x / 512) * 360) / n - 180;
  const lat =
    (Math.atan(Math.sinh(Math.PI * (1 - (2 * (26088 + z / 512)) / n))) * 180) /
    Math.PI;
  const params = new URLSearchParams({
    api: 1,
    map_action: "pano",
    viewpoint: lat.toFixed(6) + "," + lng.toFixed(6),
    heading: (
      (360 - (Math.round((yaw * 180) / Math.PI) % 360)) %
      360
    ).toString(),
    pitch: Math.round((pitch * 180) / Math.PI).toString(),
  });
  return "https://www.google.com/maps/@?" + params;
}
