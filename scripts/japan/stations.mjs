import fs from "node:fs";
const path = ".runtime/japan/";
fs.mkdirSync(path + "tiles", { recursive: true });
const rail = JSON.parse(fs.readFileSync(path + "train.json")).features;
const longitude = {
  村上: 139.5,
  福井: 136.2,
  高松: 134,
  長崎: 129.9,
  別府: 131.5,
  県庁前: 127.7,
};
const list = fs
  .readFileSync("scripts/japan/places.txt", "utf8")
  .trim()
  .split("\n")
  .flatMap((s, i) => {
    const cols = s.split(" ");
    return [2, 6].map((k) => {
      const [name, station, city, route] = cols.slice(k, k + 4);
      const matches = rail.filter(
        (f) =>
          f.properties.N02_005 === station &&
          Math.abs(
            (longitude[station] ?? f.geometry.coordinates[0][0]) -
              f.geometry.coordinates[0][0],
          ) < 0.2,
      );
      if (!matches.length) throw Error(station);
      const f = matches[0],
        points = f.geometry.coordinates;
      const [lng, lat] = [0, 1].map(
        (j) => +((points[0][j] + points.at(-1)[j]) / 2).toFixed(6),
      );
      return {
        pref: cols[0],
        name,
        station,
        route: route.split("|"),
        lng,
        lat,
        line: f.properties.N02_003,
        suumo: `https://suumo.jp/chintai/${cols[1]}/sc_${city}/`,
      };
    });
  });
fs.writeFileSync(path + "list.json", JSON.stringify(list));
const seen = new Set();
for (const { lng, lat, name } of list) {
  const x = Math.round(((lng + 180) / 360) * 65536),
    y = Math.round(
      32768 * (1 - Math.asinh(Math.tan((lat * Math.PI) / 180)) / Math.PI),
    );
  for (let u of [x - 1, x])
    for (let v of [y - 1, y]) {
      const file = path + "tiles/" + u + "-" + v + ".pbf";
      if (fs.existsSync(file) || seen.has(file)) continue;
      seen.add(file);
      await new Promise((r) => setTimeout(r, 300));
      const res = await fetch(
        `https://cyberjapandata.gsi.go.jp/xyz/experimental_bvmap/16/${u}/${v}.pbf`,
        { signal: AbortSignal.timeout(30000) },
      );
      if (!res.ok) throw Error(name + " " + res.status);
      fs.writeFileSync(file, Buffer.from(await res.arrayBuffer()));
    }
  console.log(name);
}
