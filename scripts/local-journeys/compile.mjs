import {
  measureTripRange,
  rangeChoices,
  straightLineMeters,
} from "../../src/trip-range.ts";
import assert from "node:assert/strict";
import { photos, places, cities } from "./data.mjs";
function time(t) {
  assert.match(t, /^([01]\d|2[0-3]):[0-5]\d$/);
  return Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
}
const position = ([lat, lon]) => ({ lat, lon });
function verifyService(service, start, end, meters) {
  const { depart, ride, next, nextRide, links } = service;
  assert(
    Number.isInteger(ride) && ride > 0 && ride * 2500 >= meters,
    "invalid travel duration",
  );
  assert(
    Object.values(links).length &&
      Object.values(links).every((u) => new URL(u).protocol === "https:"),
  );
  const board = time(depart ?? start);
  assert(
    board >= time(start) && board + ride <= time(end),
    "service outside transfer",
  );
  if (next) {
    assert(
      depart &&
        time(next) > board &&
        Number.isInteger(nextRide) &&
        nextRide > 0,
      "invalid next departure",
    );
    const slack = time(end) - time(next) - nextRide;
    assert(slack >= 0, "next service too late");
    return slack;
  }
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
    ([end, id, title, detail, cost = 0, img, role = "activity", service]) => {
      const start = cursor,
        minutes = time(end) - time(start);
      assert(minutes > 0, title);
      const [name, coords, open, close, links] = places[id];
      let recoveryMinutes;
      if (role !== "move") {
        assert.equal(previous, id, "missing transfer to " + name);
        if (open === null && close === null)
          assert(["kannon", "temple", "beach"].includes(id) && !cost);
        else
          assert(time(start) >= time(open) && time(end) <= time(close), name);
        assert(detail && Object.keys(links).length);
      } else {
        const origin = places[previous][1];
        // Lower bound only. Allow extra time for crossings, queues and indoor movement.
        const meters = straightLineMeters(position(origin), position(coords));
        if (service)
          recoveryMinutes = verifyService(service, start, end, meters);
        else assert(minutes >= meters / 75, title);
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
        service,
        recoveryMinutes,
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
  const rides = steps.filter((s) => s.service);
  if (rides.length) {
    assert(rides.at(-1).recoveryMinutes !== undefined, "missing next service");
    assert.equal(rides.at(-1).id, city.station, "missing return");
  }
  const reach = measureTripRange(
    position(places[city.station][1]),
    steps
      .filter((s) => s.role === "activity")
      .map((s) => ({
        label: places[s.id][0],
        point: position(places[s.id][1]),
        minutes: s.minutes,
      })),
    steps.filter((s) => s.role === "move").reduce((n, s) => n + s.minutes, 0),
  );
  return {
    ...route,
    ...reach,
    steps,
    price,
    hasCap,
    transport: rides.reduce((n, s) => n + s.cost * 2, 0),
    points: [...points.values()],
  };
}
export function planBook() {
  return Object.fromEntries(
    Object.entries(cities).map(([id, city]) => {
      const routes = city.routes.map((r) => compile(city, r));
      const choices = rangeChoices(routes, city.budget);
      const featured = routes.indexOf(choices.wide[0] ?? choices.local);
      assert(featured >= 0);
      const walk = rangeChoices(
        routes.filter((r) => !r.transport),
        city.budget,
      );
      const suggestions = {
        遠くへ: featured,
        徒歩で広げる: routes.indexOf(walk.wide[0] ?? walk.local),
        駅の近く: routes.indexOf(choices.local),
        予算を抑える: routes.indexOf(
          [...routes].sort((a, b) => a.price - b.price)[0],
        ),
      };
      return [id, { ...city, routes, featured, suggestions }];
    }),
  );
}
