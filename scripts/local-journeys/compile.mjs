import assert from "node:assert/strict";
import { photos, places, cities } from "./data.mjs";
function time(t) {
  assert.match(t, /^([01]\d|2[0-3]):[0-5]\d$/);
  return Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
}
export function compile(city, route) {
  let cursor = city.start,
    price = 0,
    previous = city.station,
    hasCap = false;
  const points = new Map(),
    roles = new Set();
  function point(id) {
    const [name, position] = places[id];
    const key = position.join(",");
    if (!points.has(key))
      points.set(key, { position, labels: [], number: points.size + 1 });
    const p = points.get(key);
    if (!p.labels.includes(name)) p.labels.push(name);
    return p.number;
  }
  point(city.station);
  const steps = route.steps.map(
    ([end, id, title, detail, cost = 0, img, role = "activity"]) => {
      const start = cursor,
        minutes = time(end) - time(start);
      assert(minutes > 0, title);
      const [name, coords, open, close, links] = places[id];
      if (role !== "move") {
        assert.equal(previous, id, "missing transfer to " + name);
        assert(time(start) >= time(open) && time(end) <= time(close), name);
        assert(detail && Object.keys(links).length);
      } else {
        const origin = places[previous][1];
        // Lower bound only. Allow extra time for crossings, queues and indoor movement.
        const meters = Math.hypot(
          (coords[0] - origin[0]) * 111000,
          (coords[1] - origin[1]) * 91000,
        );
        assert(minutes >= meters / 75, title);
      }
      if (img) assert(photos[img]);
      assert(Number.isInteger(cost) && cost >= 0);
      hasCap ||= role === "cap";
      price += cost * 2;
      roles.add(role);
      cursor = end;
      previous = id;
      return {
        start,
        end,
        id,
        title,
        detail,
        cost,
        img,
        role,
        minutes,
        point: point(id),
      };
    },
  );
  assert.equal(previous, city.station);
  assert.equal(cursor, city.end);
  assert(price <= city.budget);
  assert(steps.some((s) => s.role === "rest" && s.minutes >= 15));
  assert(
    (roles.has("food") || roles.has("cap")) &&
      roles.has("activity") &&
      photos[route.hero] &&
      route.backup,
  );
  return { ...route, steps, price, hasCap, points: [...points.values()] };
}
export function planBook() {
  return Object.fromEntries(
    Object.entries(cities).map(([id, city]) => [
      id,
      { ...city, routes: city.routes.map((r) => compile(city, r)) },
    ]),
  );
}
