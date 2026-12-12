import { existsSync, readFileSync, mkdirSync, renameSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { regions, axes, tile } from "./regions.js";
export const cache = ".runtime/city/";
mkdirSync(cache, { recursive: true });
const get = (url, path) => {
  if (!existsSync(cache + path)) {
    if (!process.argv.includes("--download"))
      throw Error("Missing " + path + " in cache");
    execFileSync("curl", [
      "-fsSL",
      "--max-time",
      "70",
      "--retry",
      "2",
      url,
      "-o",
      cache + path + ".part",
    ]);
    renameSync(cache + path + ".part", cache + path);
  }
  return cache + path;
};
const urls = {
  "23106_bldg_lod2":
    "40/8090fa-6b99-4e7c-b21c-0e2634f65e01/23100_nagoya-shi_city_2022_citygml_4_op_bldg_3dtiles_23106_naka-ku_lod2",
  "23101_bldg_lod1":
    "e3/c5a409-dfb4-415c-a0a1-3c2c565fb3b8/23100_nagoya-shi_city_2022_citygml_4_op_bldg_3dtiles_23101_chikusa-ku_lod1",
  "22133_bldg_lod2":
    "80/6d4bf9-528b-46f8-9cde-8745daf91e26/22130_hamamatsu-shi_city_2023_citygml_2_op_bldg_3dtiles_22133_nishi-ku_lod2",
};
export function tiles(name, zoom = 18) {
  const area = regions[name],
    { id, halfX, halfZ } = area,
    { geo, xy } = axes(area);
  const base = "https://assets.cms.plateau.reearth.io/assets/" + urls[id] + "/";
  const src = JSON.parse(
    readFileSync(get(base + "tileset.json", id + ".json")),
  );
  const models = [];
  function select(node) {
    const uri = node.content?.uri;
    const [w, s, e, n] = (
      node.content?.boundingVolume?.region ?? node.boundingVolume.region
    ).map((x) => (x * 180) / Math.PI);
    const [x, z] = xy(n, w),
      [right, bottom] = xy(s, e);
    if (
      !node.geometricError &&
      uri &&
      x < halfX &&
      right > -halfX &&
      z < halfZ &&
      bottom > -halfZ
    ) {
      if (!/^data\/data\d+\.b3dm$/.test(uri)) throw Error(uri);
      models.push(get(base + uri, id + "-" + uri.slice(5)));
    }
    node.children?.forEach(select);
  }
  select(src.root);
  const [a, b] = tile(geo(-halfX, -halfZ), zoom),
    [c, d] = tile(geo(halfX, halfZ), zoom);
  const photos = [];
  for (let u = Math.floor(a); u < c; u++)
    for (let v = Math.floor(b); v < d; v++) {
      const path =
        name === "lake"
          ? get(
              `https://cyberjapandata.gsi.go.jp/xyz/seamlessphoto/${zoom}/${u}/${v}.jpg`,
              `lake-${zoom}-${u}-${v}.jpg`,
            )
          : get(
              `https://tile.plateauview.mlit.go.jp/tiles/plateau-ortho-2023/${zoom}/${u}/${v}.png`,
              `ortho-${zoom}-${u}-${v}.png`,
            );
      photos.push({ path, u: u - a, v: v - b });
    }
  const roads = [];
  const slug =
    name === "lake"
      ? "ce/beba6b-54b7-4b85-b0b5-a79bf0d61b7e/22130_hamamatsu-shi_city_2023_citygml_2_op_tran_mvt_lod1"
      : "bf/376fe4-747a-48a6-b119-5f63c4c44d3b/23100_nagoya-shi_city_2022_citygml_4_op_tran_mvt_lod1";
  for (let x = Math.floor(a / 4); x < c / 4; x++)
    for (let y = Math.floor(b / 4); y < d / 4; y++) {
      if (name === "lake" && y >= 26028) continue; // lake surface, outside the road dataset
      const path = get(
        `https://assets.cms.plateau.reearth.io/assets/${slug}/16/${x}/${y}.mvt`,
        `road-${x}-${y}.mvt`,
      );
      roads.push({ path, u: x * 4 - a, v: y * 4 - b });
    }
  return { models, photos, roads, w: c - a, h: d - b };
}
if (process.argv[1].endsWith("sources.mjs"))
  for (const k of Object.keys(regions)) {
    const t = tiles(k);
    console.log(k, t.models.length, t.photos.length);
  }
