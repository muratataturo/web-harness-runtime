// A continuous, compressed interpretation of the itinerary, in game coordinates.
export const stops = [
  {
    key: "lake",
    name: "弁天島",
    title: "夕映えの水鏡",
    x: 0,
    z: -8,
    spawn: [0, 21],
    yaw: 0,
    step: "beach",
    hint: "ヤシ並木を抜けて砂浜へ。沖の赤鳥居と左手の浜名大橋を探そう。",
  },
  {
    key: "osu",
    name: "大須",
    title: "東仁王門通",
    x: -63,
    z: 49,
    spawn: [-63, 76],
    yaw: 0,
    step: "brico",
    hint: "アーケードを進み、右手にある町家の緑ののれんを探そう。",
  },
  {
    key: "east",
    name: "東山",
    title: "動植物園の正門",
    x: 64,
    z: 52,
    spawn: [64, 81],
    yaw: 0,
    step: "east",
    hint: "正門の横長の看板へ。奥に伸びるスカイタワーを見上げよう。",
  },
  {
    key: "art",
    name: "白川公園",
    title: "光を集める庭",
    x: -13,
    z: 94,
    spawn: [-13, 124],
    yaw: 0,
    step: "science",
    hint: "大きな球体が光を映す公園へ。噴水のそばで空を見上げよう。",
  },
  {
    key: "hill",
    name: "風見の丘",
    title: "雲を追う高台",
    x: 46,
    z: 106,
    spawn: [46, 106],
    yaw: 0.42,
    step: null,
    hint: "旅の世界だけの展望台。坂の上で跳び、長押しで滑空しよう。",
  },
];
export function destinations(plan) {
  return plan.days.map((d, i) => {
    const stop = stops.find((s) => s.key === (i ? d.id : "lake"));
    const step =
      d.steps.find((s) => s.id === stop.step && s.img) ??
      d.steps.find((s) => s.id === stop.step);
    return { ...stop, day: i + 1, date: d.date, step };
  });
}
export const clamp = (n, min = 0, max = 1) => Math.min(max, Math.max(min, n));
export const smooth = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
export const distance = (x, z, a, b) => Math.hypot(x - a, z - b);
export const paths = [
  [
    [0, 6],
    [0, 29],
    [0, 42],
    [5, 51],
    [3, 69],
    [-13, 84],
    [-13, 123],
  ],
  [
    [-63, 34],
    [-63, 77],
    [-46, 89],
    [-32, 111],
    [-13, 117],
    [14, 111],
    [34, 114],
    [47, 110],
    [60, 96],
    [64, 80],
    [64, 40],
  ],
  [
    [-63, 70],
    [-36, 60],
    [-19, 46],
    [0, 42],
    [19, 39],
    [38, 46],
    [64, 68],
  ],
  [
    [-63, 40],
    [-37, 30],
    [-25, 18],
    [0, 11],
    [19, 16],
    [37, 23],
    [51, 39],
    [64, 53],
  ],
  [
    [4, 66],
    [29, 75],
    [44, 84],
    [64, 81],
  ],
];
export function road(x, z) {
  let min = 1e5;
  for (const line of paths)
    for (let i = 1; i < line.length; i++) {
      const [a, b] = line[i - 1],
        [c, d] = line[i],
        dx = c - a,
        dz = d - b,
        t = clamp(((x - a) * dx + (z - b) * dz) / (dx * dx + dz * dz));
      min = Math.min(min, (x - a - dx * t) ** 2 + (z - b - dz * t) ** 2);
    }
  return Math.sqrt(min);
}
export function land(x, z) {
  const shore =
    z +
    Math.sin(x * 0.074) * 3 +
    Math.sin(x * 0.161) * 1.1 +
    Math.abs(x) * 0.14;
  const edge = Math.min(
    shore,
    147 - z + Math.sin(x * 0.15) * 5,
    109 - Math.abs(x) + Math.sin(z * 0.09) * 8,
  );
  const hill = (a, b, r) => Math.exp(-((x - a) ** 2 + (z - b) ** 2) / (r * r));
  let y =
    1.23 +
    smooth((z - 6) / 27) * 4.9 +
    (Math.sin(x * 0.14 + z * 0.045) + Math.sin(z * 0.15 - x * 0.058)) *
      smooth((z - 7) / 18) *
      0.76 +
    18 * hill(48, 110, 18) +
    9 * hill(-90, 22, 23) +
    8 * hill(88, 8, 26) +
    6 * hill(7, 131, 21);
  for (const [a, b, r, v] of [
    [-63, 54, 26, 6],
    [64, 52, 20, 6],
    [-13, 92, 22, 6],
    [15, 37, 9, 6],
  ])
    y += (v - y) * smooth((r + 9 - distance(x, z, a, b)) / 9);
  const coast =
    (1 - smooth((Math.abs(x) - 40) / 28)) * (1 - smooth((z - 20) / 13));
  const beach = Math.min(1.23, (z + 13.7) * 0.086);
  for (const [cx, cz, w, d] of [
    [64, 63, 12, 27],
    [-13, 108, 16, 24],
  ]) {
    const gap = Math.max(0, Math.abs(x - cx) - w, Math.abs(z - cz) - d);
    y += (6 - y) * (1 - smooth(gap / 8));
  }
  return Math.min(y, edge * 0.54 - 0.85) * (1 - coast) + beach * coast;
}
export function floor(x, z) {
  if (Math.abs(x + 63) < 4.5 && z >= 29 && z < 79) return 6.074;
  if (Math.abs(x) < 45 && z >= 10 && z <= 16) return 1.305;
  if (Math.abs(x - 64) < 12 && z >= 37 && z <= 82) return 6.07;
  if (Math.abs(x + 13) < 16 && z >= 85 && z <= 124) return 6.07;
  return land(x, z);
}
export function rng(seed) {
  return () =>
    (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
}
