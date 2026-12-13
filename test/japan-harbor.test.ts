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
