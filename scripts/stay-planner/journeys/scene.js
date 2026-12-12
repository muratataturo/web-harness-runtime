import { decorate as hall } from "./hall.js";
import { launch } from "../city/runtime.js";
import { water, decorate } from "./scenery.js";
const { id, area, views } = window.journey;
const stops = views.map(
  ([slug, name, x, z, bearing, range, tilt, hour, note], i) => [
    slug,
    name,
    area.city + "　／　0" + (i + 1),
    id,
    x,
    z,
    bearing,
    note,
  ],
);
area.views = Object.fromEntries(
  views.map(([slug, , , , , range, tilt, hour]) => [
    slug,
    { range, tilt, hour },
  ]),
);
if (id === "oshiage") Object.assign(area, { aimHeight: 315, aimDistance: 340 });
if (id === "kyoto") Object.assign(area, { aimHeight: 16, aimDistance: 50 });
area.water = water[id];
area.decorate = id === "asakusa" ? hall : decorate[id];
area.fog = id === "oshiage" ? 0.00063 : id === "yokohama" ? 0.00145 : 0.0021;
area.credit =
  "国土交通省 PLATEAU " + area.city + " " + area.year + " ・国土地理院（加工）";
if (id === "osaka") area.tree = (x, z) => Math.abs(z) > 68;
launch({
  stops,
  areas: { [id]: area },
  initial: window.initialStop || location.hash.slice(1),
});
