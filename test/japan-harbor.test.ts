import {
  bookPoint,
  bookAddress,
  routeIndex,
  moveFree,
  stairPoint,
  walkable,
  ground,
  fromPlaza,
  origin,
  pierHeight,
  onDeck,
} from "../scripts/japan/roam.js";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { gunzipSync } from "node:zlib";
import {
  panoramaURL,
  anchors,
  heightSampler,
  metres,
  trail,
} from "../scripts/japan/promenade.js";
function pack(name: string) {
  const text = readFileSync("docs/japan/data/" + name + ".js", "utf8");
  const prefix = "window." + name + "=";
  assert(text.startsWith(prefix) && text.endsWith(";\n"));
  return JSON.parse(text.slice(prefix.length, -2));
}
const data = pack("harbor");
const dem = gunzipSync(Buffer.from(data.dem, "base64"));
const height = heightSampler(
  new Int16Array(dem.buffer, dem.byteOffset, dem.byteLength / 2),
);
const route = trail(height);
test("尾道の地形、街区、海沿いと山頂の位置関係を保つ", () => {
  assert.equal(dem.length, 512 * 512 * 2);
  const mesh = JSON.parse(
    gunzipSync(Buffer.from(data.base, "base64")).toString(),
  );
  assert(mesh.blocks.length > 9000 && mesh.roads.length > 2000);
  assert(height(587, 1280) < 10);
  assert(Math.abs(height(954, 594) - 141) < 4);
  for (const [x, z] of anchors) assert(height(x, z) > 1);
});
test("行程全体の道のりを25cm刻みで往復でき、標高や視点が飛ばない", () => {
  let prev = route.frame(0, 3);
  const { marks } = route;
  assert(
    marks.駅前 < marks.商店街 &&
      marks.商店街 < marks.坂道 &&
      marks.坂道 < marks.展望台 &&
      marks.展望台 < marks.美術館,
  );
  assert.equal(Math.round(marks.展望台 * metres), 1286);
  assert.equal(Math.round((route.end + 20) * metres), 1651);
  for (let s = 0.25; s <= route.end; s += 0.25) {
    const p = route.frame(s, 3);
    assert(Math.hypot(p.x - prev.x, p.z - prev.z, p.y - prev.y) < 0.251);
    assert(Math.cos(p.yaw - prev.yaw) > 0.99);
    assert(Math.abs(p.slope) < 1.05);
    assert(p.y > 1 && p.y < 154);
    prev = p;
  }
  assert.deepEqual(route.point(-1), route.point(0));
  assert.deepEqual(route.point(route.end + 12), route.point(route.end));
});
test("架空の北斎展は出典の異なる7点を同梱", () => {
  const prints = pack("prints");
  assert.equal(prints.length, 7);
  assert.equal(new Set(prints.map((item: any) => item.id)).size, 7);
  for (const item of prints) {
    assert.match(item.artist, /Hokusai/);
    assert(item.url.endsWith("/" + item.id));
    assert(item.src.startsWith("data:image/webp;base64,UklG"));
  }
});

test("展望台で実景を開く座標と視線を国土地理院の格子から復元", () => {
  const url = new URL(panoramaURL(954, 594, -Math.PI / 2, 0));
  const [lat, lon] = url.searchParams.get("viewpoint")!.split(",").map(Number);
  assert(Math.abs(lat - 34.41071) < 0.00001);
  assert(Math.abs(lon - 133.19749) < 0.00001);
  assert.equal(url.searchParams.get("heading"), "90");
});

// Exercise the same swept movement and surface selection as WASD, including very large steps.
const nearest = routeIndex(route);
const resolve = (x: number, z: number) =>
  walkable(route, { nearest }, route.streetStart + 21, x, z);
test("駅改札前から桟橋へ徒歩で往復し、水際と券売機の手前で止まる", () => {
  const player = { ...origin, height: pierHeight(0) };
  const state = { s: 0, room: 0 };
  function walk(d: number) {
    moveFree(
      state,
      player,
      d * Math.sin(origin.yaw),
      d * Math.cos(origin.yaw),
      resolve,
    );
    return ground(player.x, player.z).z;
  }
  assert.ok(Math.abs(walk(-32) + 27.56) < 0.18);
  assert.ok(Math.abs(walk(204) - 162) < 0.2);
  assert.ok(Math.abs(player.height - pierHeight(162)) < 1e-6);
  assert.ok(Math.abs(walk(-162)) < 0.23);
  assert.equal(onDeck(2.81, -23.55), false);
  assert.equal(onDeck(-6.55, 51), false);
  assert.equal(onDeck(5, 140), false);
  assert.equal(onDeck(-64, 95), true);
  const start = fromPlaza(2.81, -19);
  const collision = { ...start, height: pierHeight(-19) };
  moveFree(
    state,
    collision,
    -6 * Math.sin(origin.yaw),
    -6 * Math.cos(origin.yaw),
    resolve,
  );
  assert.ok(ground(collision.x, collision.z).z > -22.6);
});
test("展望台かららせんの全区間を歩いて戻り、階段の高さと足元が一致する", () => {
  const player = stairPoint(route, 0);
  const pos = { s: player.s, room: 0 };
  for (let i = 1; i <= 198; i++) {
    const target = stairPoint(route, Math.min(i, 198 - i) / 100);
    moveFree(pos, player, target.x - player.x, target.z - player.z, resolve);
    assert.ok(Math.hypot(player.x - target.x, player.z - target.z) < 0.001);
    assert.ok(Math.abs(player.height - target.height) < 0.15);
  }
});

test("自由歩行でも同じ地形を使い、駅から坂を越えて美術館へ歩いて戻れる", () => {
  const player = { ...origin, height: pierHeight(0) };
  const pos = { s: 0, room: 0 };
  const path = Array.from({ length: Math.ceil(route.end * 2) }, (_, i) =>
    route.point(i / 2),
  );
  for (const q of [...path, ...path.reverse()]) {
    moveFree(pos, player, q.x - player.x, q.z - player.z, resolve);
    assert.ok(
      Math.hypot(player.x - q.x, player.z - q.z) < 0.15,
      "near " + pos.s + " at " + q.x + ", " + q.z,
    );
    assert.ok(Math.abs(player.height - q.y) < 0.65, "elevation near " + pos.s);
  }
});

test("古書店の入口、机、左右の通路と背後の棚を同じ座標で往復できる", () => {
  const pos = { s: bookAddress(route), room: 0 };
  const player = bookPoint(route, 0, 0);
  const go = (x: number, z: number) => {
    const dest = bookPoint(route, x, z);
    moveFree(pos, player, dest.x - player.x, dest.z - player.z, resolve);
    assert.ok(Math.hypot(player.x - dest.x, player.z - dest.z) < 0.04);
  };
  go(0, 4.5);
  assert.equal(player.book, true);
  for (const side of [-1, 1]) {
    go(1.84 * side, 5.8);
    go(1.84 * side, 9.21);
    go(0, 9.21);
    go(1.84 * side, 9.21);
    go(1.84 * side, 5.8);
    go(0, 4.5);
  }
  for (const [x, z] of [
    [0, 7.3],
    [1.24, 3.86],
    [2.54, 6.2],
    [0, 11.33],
  ]) {
    const spot = bookPoint(route, x, z);
    assert.equal(resolve(spot.x, spot.z), null);
  }
  go(0, 0.6);
  assert.equal(player.book, false);
});
