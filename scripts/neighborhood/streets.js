import { regions } from "./regions.js";
import { axes } from "../stay-planner/city/regions.js";
// Sampled street intersections and entrances on the GSI ortho. Coordinates in
// image space keep the schematic, walking estimates and 3D stops in sync.
export const streets = {
  port: {
    width: 600,
    height: 434,
    title: "横浜",
    area: "桜木町・馬車道",
    en: "YOKOHAMA",
    anchor: "wheel",
    gate: "sakura",
    market: "bash",
    nodes: {
      sakura: [166, 261, "桜木町駅", 43],
      bash: [353, 304, "馬車道駅", 318],
      wash: [205, 267, "ワシントンホテル前", 255],
      apa: [446, 245, "横浜ベイタワー前", 327],
      wheel: [275, 170, "汽車道", 43],
      market: [329, 277, "北仲通", 149],
      deck: [372, 66, "観覧車のそば", 190],
      a: [172, 207],
      b: [180, 179],
      c: [216, 184],
      d: [192, 235],
      e: [257, 284],
      f: [267, 319],
      g: [366, 318],
      h: [418, 278],
      i: [490, 184],
      j: [450, 157],
      k: [343, 153],
      l: [414, 147],
      m: [366, 352],
      n: [340, 390],
      al: [147, 208],
      wp: [475, 116],
      br: [366, 375],
      p: [276, 170],
      q: [385, 232],
      r: [342, 237],
      s: [230, 312],
    },
    paths: [
      "sakura d wash e f g bash h apa i j l k p c b a sakura",
      "wheel p",
      "a al",
      "wp j",
      "l deck",
      "g m br n",
      "f s wash",
      "bash market r q apa",
      "e market",
      "wash sakura",
    ],
  },
  senso: {
    width: 482,
    height: 600,
    title: "浅草",
    area: "雷門・花川戸",
    en: "ASAKUSA",
    anchor: "gate",
    gate: "east",
    market: "tx",
    nodes: {
      east: [357, 332, "地下鉄浅草駅", 65],
      tx: [37, 135, "つくばエクスプレス浅草駅", 164],
      tobu: [366, 319, "浅草東武ホテル前", 47],
      central: [136, 329, "浅草セントラル前", 92],
      gate: [263, 349, "雷門", 4],
      hall: [282, 152, "浅草寺", 5],
      river: [368, 387, "吾妻橋", 150],
      a: [275, 213],
      b: [270, 289],
      c: [141, 281],
      d: [142, 212],
      e: [169, 132],
      f: [57, 292],
      g: [338, 362],
      h: [304, 434],
      j: [312, 472],
      k: [256, 300],
      l: [278, 340],
      m: [325, 207],
      n: [389, 222],
      o: [382, 284],
      q: [235, 338],
      r: [76, 319],
      s: [154, 208],
    },
    paths: [
      "tx f r central q gate l g east tobu o n m a hall",
      "hall e tx",
      "f c k b a",
      "gate b",
      "k q",
      "east g river h j",
      "c central",
      "d c",
      "d s a",
      "d e",
      "b o",
    ],
    water: [
      [
        [482, 257],
        [399, 375],
        [482, 436],
      ],
      [
        [482, 451],
        [388, 388],
        [289, 527],
        [355, 562],
        [482, 420],
      ],
      [
        [343, 574],
        [278, 542],
        [244, 600],
        [324, 600],
      ],
    ],
  },
};
streets.port.water = [
  [
    [231, 175],
    [251, 132],
    [272, 100],
    [350, 28],
    [364, 24],
    [338, 77],
    [396, 119],
    [422, 114],
    [442, 133],
    [411, 139],
    [362, 137],
    [334, 149],
    [304, 155],
    [266, 166],
  ],
  [
    [228, 189],
    [269, 178],
    [371, 154],
    [419, 155],
    [470, 176],
    [499, 194],
    [490, 214],
    [428, 177],
    [399, 176],
    [383, 184],
    [370, 202],
    [305, 200],
    [297, 211],
    [270, 211],
    [265, 217],
  ],
  [
    [507, 208],
    [600, 237],
    [600, 309],
    [553, 265],
    [502, 244],
    [469, 245],
  ],
  [
    [193, 201],
    [233, 222],
    [249, 249],
    [249, 315],
    [235, 304],
    [238, 268],
    [213, 236],
  ],
  [
    [226, 340],
    [241, 340],
    [241, 366],
    [223, 434],
    [214, 434],
    [223, 385],
  ],
  [
    [290, 40],
    [300, 0],
    [263, 0],
    [214, 66],
    [226, 72],
  ],
];
export function network(id, items) {
  const a = streets[id],
    reg = regions[id],
    scale = (2 * reg.halfX) / a.width,
    { xy, geo } = axes(reg);
  const nodes = { ...a.nodes },
    edges = a.paths.map((path) => path.split(" "));
  const local = ([x, y]) => [
    x * scale - reg.halfX,
    y * ((2 * reg.halfZ) / a.height) - reg.halfZ,
  ];
  const distance = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) * scale;
  for (const cafe of items.cafes) {
    const [dx, dz] = xy(cafe.lat, cafe.lon);
    const point = [
      (dx + reg.halfX) / scale,
      ((dz + reg.halfZ) * a.height) / (2 * reg.halfZ),
      cafe.name,
      30,
    ];
    const closest = Object.keys(a.nodes).sort(
      (x, y) => distance(point, nodes[x]) - distance(point, nodes[y]),
    )[0];
    nodes[cafe.id] = point;
    edges.push([cafe.id, closest]);
  }
  const adj = Object.fromEntries(Object.keys(nodes).map((k) => [k, {}]));
  for (const path of edges)
    for (let i = 1; i < path.length; i++) {
      const x = path[i - 1],
        y = path[i];
      adj[x][y] = adj[y][x] = distance(nodes[x], nodes[y]);
    }
  function route(from, to) {
    const cost = { [from]: 0 },
      via = {},
      pending = new Set([from]);
    while (pending.size) {
      const x = [...pending].sort((a, b) => cost[a] - cost[b])[0];
      pending.delete(x);
      if (x === to) break;
      for (const [y, w] of Object.entries(adj[x])) {
        if (cost[x] + w < (cost[y] ?? Infinity)) {
          cost[y] = cost[x] + w;
          via[y] = x;
          pending.add(y);
        }
      }
    }
    if (!Number.isFinite(cost[to])) throw Error("地点間が未接続");
    const keys = [to];
    while (keys[0] !== from) keys.unshift(via[keys[0]]);
    return {
      meters: Math.round(cost[to]),
      keys,
      points: keys.map((k) => nodes[k].slice(0, 2)),
    };
  }
  return {
    ...a,
    nodes,
    route,
    local,
    geo: (k) =>
      geo(...local(nodes[k]))
        .map((n) => n.toFixed(6))
        .join(","),
  };
}
