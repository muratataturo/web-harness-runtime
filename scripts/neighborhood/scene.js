import * as T from "three";
import { spaceFor } from "./spaces.js";
import { launch } from "../stay-planner/city/runtime.js";
import { decorate as hall } from "../stay-planner/journeys/hall.js";
import { decorate } from "../stay-planner/journeys/scenery.js";
import { areas } from "../stay-planner/journeys/areas.js";
import { axes } from "../stay-planner/city/regions.js";
import { regions } from "./regions.js";
import { network } from "./streets.js";
const id = window.cityId,
  items = window.neighborhoodFacts[id],
  area = regions[id],
  net = network(id, items);
const query = new URLSearchParams((window.viewRoute ?? location).search);
const pick = (k) => items[k].find((x) => x.id === query.get(k)) || items[k][0];
const home = pick("homes"),
  hotel = pick("hotels"),
  cafe = pick("cafes");
const names = new Map([
  [home.node, "駅前"],
  [cafe.id, "食事"],
  [hotel.node, "宿"],
  [net.anchor, id === "port" ? "汽車道" : "雷門"],
  [id === "port" ? "deck" : "hall", id === "port" ? "観覧車" : "浅草寺"],
  [home.node === net.market ? net.gate : net.market, "別路線"],
]);
const stops = [...names].map(([k, label], i) => {
  const n = net.nodes[k];
  const note =
    k === home.node
      ? `${n[2]} ｜ ${home.name}の物件は駅徒歩${home.mins}分。出口と周辺を見比べる。`
      : k === cafe.id
        ? cafe.name + " ｜ " + cafe.story
        : k === hotel.node
          ? hotel.name + " ｜ 夜の帰り道の目印を探す。"
          : n[2] + " ｜ 道幅と周りの景色を確かめる。";
  return [
    k,
    label,
    area.city + "　／　0" + (i + 1),
    id,
    ...net.local(n),
    n[3],
    note,
  ];
});
const activeKey = () =>
  document.querySelector("nav [aria-pressed=true]")?.dataset.key;
const source = document.querySelector("#source");
const enter = document.createElement("button");
enter.id = "enter";
enter.textContent = "建物に入る →";
enter.style.cssText =
  "pointer-events:auto;background:#ffdea1;color:#173637;padding:7px 10px;font-size:12px;margin-right:5px;";
source.before(enter);
enter.onclick = () =>
  window.parent.postMessage(
    {
      type: "neighborhood-enter",
      role:
        activeKey() === home.node
          ? "homes"
          : activeKey() === hotel.node
            ? "hotels"
            : "cafes",
    },
    "*",
  );
const targets = {
  [home.node]: [home.url, "SUUMO ・ " + home.name + " " + home.layout],
  [hotel.node]: [hotel.plan, "じゃらん ・ 宿泊プラン"],
  [cafe.id]: [cafe.url, "ホットペッパー ・ " + cafe.name],
};
function refreshSource() {
  const target = targets[activeKey()];
  source.hidden = !target;
  enter.hidden =
    !target ||
    window.parent === window ||
    !spaceFor(
      activeKey() === home.node
        ? home
        : activeKey() === hotel.node
          ? hotel
          : cafe,
      activeKey() === home.node
        ? "homes"
        : activeKey() === hotel.node
          ? "hotels"
          : "cafes",
    );
  if (target) {
    source.href = target[0];
    source.textContent = target[1] + " ↗";
  }
}
new MutationObserver(refreshSource).observe(document.querySelector("nav"), {
  subtree: true,
  attributes: true,
  attributeFilter: ["aria-pressed"],
});
area.views = Object.fromEntries(
  stops.map(([k]) => [
    k,
    k === net.anchor
      ? {
          range: 5,
          tilt: id === "port" ? -0.16 : -0.145,
          hour: id === "port" ? 1 : 0,
        }
      : { range: id === "port" ? 222 : 148, tilt: 0.91, hour: 0 },
  ]),
);
area.water = (ctx) => {
  ctx.save();
  for (const poly of net.water) {
    ctx.beginPath();
    for (const p of poly) ctx.lineTo(...net.local(p));
    ctx.fill();
  }
  ctx.restore();
};
area.fog = 0.0015;
const [ax, az] = net.local(net.nodes[net.anchor]);
area.tree = (x, z) => Math.hypot(x - ax, z - az) > 32;
// An illustrative path surface kept separate from the surveyed buildings.
function paving(root) {
  const port = id === "port";
  const surface = new T.Group();
  surface.position.set(ax, 0.04, az);
  surface.rotation.y = port ? 0.25 : -0.071;
  const slab = new T.BoxGeometry(1, 0.045, 1);
  const stone = new T.MeshLambertMaterial({
    color: port ? 0xbea490 : 0xc8bcb1,
  });
  const count = port ? 80 : 40;
  const tiles = new T.InstancedMesh(slab, stone, count * 12);
  const temp = new T.Object3D();
  for (let r = 0; r < count; r++)
    for (let i = 0; i < 12; i++) {
      const x = port ? r - count / 2 : i - 5.5,
        z = port ? (i - 5.5) * 0.54 : r - count / 2;
      temp.position.set(x, 0, z);
      temp.scale.set(0.987, 1, port ? 0.527 : 0.984);
      temp.updateMatrix();
      tiles.setMatrixAt(r * 12 + i, temp.matrix);
    }
  tiles.receiveShadow = true;
  surface.add(tiles);
  if (port) {
    const rail = new T.MeshLambertMaterial({ color: 0x544632 });
    for (const side of [-1]) {
      for (let i = 0; i < 20; i++) {
        const post = new T.Mesh(slab, rail);
        post.scale.set(0.1, 23, 0.1);
        post.position.set(i * 4 - 40, 0.51, side * 3.1);
        surface.add(post);
      }
      for (const y of [0.5, 1]) {
        const bar = new T.Mesh(slab, rail);
        bar.scale.set(80, 1.55, 0.1);
        bar.position.set(-0.5, y, side * 3.1);
        surface.add(bar);
      }
    }
  }
  root.add(surface);
}
area.credit =
  "国土交通省 PLATEAU " + area.city + " " + area.year + " ・国土地理院（加工）";
const near = document.querySelector("#nearby");
const shops = items.cafes.map((c) => [c, ...net.local(net.nodes[c.id])]);
let nearby;
near.onclick = () => {
  if (nearby && window.parent !== window)
    window.parent.postMessage(
      { type: "neighborhood-pick", id: nearby.id },
      "*",
    );
};
area.decorate = (root) => {
  const old = id === "port" ? areas.yokohama : areas.asakusa,
    [dx, dz] = axes(area).xy(old.lat, old.lon);
  const group = new T.Group();
  group.position.set(dx, 0, dz);
  root.add(group);
  paving(root);
  const tick = (id === "port" ? decorate.yokohama : hall)(group);
  for (const [key, label, , , x, z] of stops.slice(0, 3)) {
    const cv = document.createElement("canvas");
    cv.width = 216;
    cv.height = 108;
    const ctx = cv.getContext("2d");
    ctx.fillStyle =
      key === hotel.node
        ? "#384d86"
        : key === home.node
          ? "#07645a"
          : "#a44319";
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.roundRect(4, 5, 208, 78, 38);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(88, 79);
    ctx.lineTo(108, 107);
    ctx.lineTo(128, 79);
    ctx.fill();
    ctx.fillStyle = "white";
    ctx.font = "bold 44px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(label, 108, 60);
    const map = new T.CanvasTexture(cv);
    map.colorSpace = T.SRGBColorSpace;
    const pin = new T.Sprite(
      new T.SpriteMaterial({
        map,
        depthTest: false,
        depthWrite: false,
        toneMapped: false,
      }),
    );
    pin.position.set(x, 9, z);
    pin.center.y = 0;
    pin.renderOrder = 20;
    pin.onBeforeRender = (_r, _s, camera) => {
      const size = Math.max(
        2,
        camera.position.distanceTo(pin.position) * 0.098,
      );
      pin.scale.set(size, size * 0.5, 1);
    };
    root.add(pin);
  }
  return (t, p) => {
    tick?.(t);
    let min = Infinity;
    for (const [shop, x, z] of shops) {
      const d = Math.hypot(x - p.x, z - p.z);
      if (d < min) {
        min = d;
        nearby = shop;
      }
    }
    const txt =
      nearby.name +
      " · 直線約" +
      Math.round(min) +
      " m" +
      (window.parent === window ? "" : "　この店を試す →");
    if (near.textContent !== txt) near.textContent = txt;
  };
};
launch({
  areas: { [id]: area },
  stops,
  initial: names.has((window.viewRoute ?? location).hash.slice(1))
    ? (window.viewRoute ?? location).hash.slice(1)
    : home.node,
});
