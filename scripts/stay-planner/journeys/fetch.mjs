import {
  existsSync,
  readFileSync,
  writeFileSync,
  mkdirSync,
  renameSync,
} from "node:fs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { areas } from "./areas.js";
import { axes, tile } from "../city/regions.js";
const run = promisify(execFile);
export const dir = ".runtime/journeys/";
async function fetchFile(url, path) {
  if (existsSync(path)) return;
  if (!process.argv.includes("--download"))
    throw Error("Required file missing: " + path);
  if (
    !/^https:\/\/(assets.cms.plateau.reearth.io|cyberjapandata.gsi.go.jp)\//.test(
      url,
    )
  )
    throw Error(url);
  await run("curl", [
    "-fsS",
    "--retry",
    "2",
    "--max-time",
    "60",
    url,
    "-o",
    path + ".part",
  ]);
  renameSync(path + ".part", path);
}
export async function tiles(id, area = areas[id]) {
  const { geo, xy } = axes(area),
    { halfX: X, halfZ: Z } = area,
    home = dir + id + "/";
  mkdirSync(home, { recursive: true });
  const jobs = [],
    models = [],
    photos = [],
    roads = [];
  function enqueue(url, file) {
    jobs.push([url, home + file]);
    return home + file;
  }
  for (const [i, url] of area.models.entries()) {
    const index = home + i + ".json";
    await fetchFile(url, index);
    function visit(node) {
      const [w, s, e, n] = (
        node.content?.boundingVolume?.region ?? node.boundingVolume.region
      ).map((q) => (180 * q) / Math.PI);
      const [x, z] = xy(n, w),
        [r, b] = xy(s, e);
      const name = node.content?.uri;
      if (
        name &&
        !node.children?.length &&
        x < X &&
        r > -X &&
        z < Z &&
        b > -Z
      ) {
        if (!/^[\w/-]+\.(glb|b3dm)$/.test(name)) throw Error(name);
        models.push(
          enqueue(new URL(name, url).href, i + "-" + name.replaceAll("/", "-")),
        );
      }
      node.children?.forEach(visit);
    }
    visit(JSON.parse(readFileSync(index)).root);
  }
  if (!models.length) throw Error(id + " has no buildings");
  const [a, b] = tile(geo(-X, -Z), 18),
    [c, d] = tile(geo(X, Z), 18);
  for (let u = Math.floor(a); u < c; u++)
    for (let v = Math.floor(b); v < d; v++)
      photos.push({
        u: u - a,
        v: v - b,
        path: enqueue(
          `https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/18/${u}/${v}.jpg`,
          u + "-" + v + ".jpg",
        ),
      });
  for (let u = Math.floor(a / 4); u < c / 4; u++)
    for (let v = Math.floor(b / 4); v < d / 4; v++)
      if (!((id === "yokohama" || id === "port") && u === 58189 && v === 25856))
        /* open water northeast of Shinko, no road tile */ roads.push({
          u: u * 4 - a,
          v: v * 4 - b,
          path: enqueue(
            area.roads.replace("{z}", 16).replace("{x}", u).replace("{y}", v),
            u + "-" + v + ".mvt",
          ),
        });
  console.log(id, models.length, photos.length, roads.length, models[0]);
  const failures = [];
  async function worker() {
    while (jobs.length) {
      const job = jobs.shift();
      try {
        await fetchFile(...job);
      } catch (err) {
        console.warn(job[1], err.message);
        failures.push(job[1]);
      }
    }
  }
  await Promise.all([worker(), worker(), worker()]);
  if (failures.length) throw Error("Missing " + failures.join(", "));
  return { area, home, models, photos, roads, w: c - a, h: d - b };
}
if (process.argv[1].endsWith("fetch.mjs"))
  for (const id of Object.keys(areas)) {
    try {
      await tiles(id);
    } catch (e) {
      console.error(e.message);
      process.exitCode = 1;
    }
  }
