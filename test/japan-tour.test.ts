import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { itinerary, stopAt, stay } from "../scripts/japan/tour.js";

const places = JSON.parse(
  readFileSync("docs/japan/catalog.js", "utf8")
    .trim()
    .slice("window.areas=".length, -1),
);

test("各街の行程と3Dの名前、順序、日をまたいだ行き先が一致する", () => {
  for (const row of places) {
    const pair = places[row.id ^ 1];
    const expected = [
      [row.route.slice(0, 3)],
      [row.route],
      [row.route, pair.route],
      [
        row.route,
        pair.route.slice(0, 3),
        [pair.route[0], pair.route[3], pair.dish],
      ],
    ];
    for (const [n, days] of expected.entries()) {
      const actual = itinerary(places, row, n);
      assert.equal(actual.length, days.length);
      for (const [i, day] of actual.entries()) {
        const city = i ? pair : row;
        assert.deepEqual(
          day.stops.map((s) => s.name),
          days[i],
        );
        for (const stop of day.stops) {
          assert.equal(stop.city, city.name);
          assert.equal(stop.day, day.title);
          assert.equal(stop.key.split("-")[0], String(city.id));
          assert.ok(stop.slot);
        }
      }
    }
  }
});
test("屋外の展望台と展示室を区別し、未定義の場所は別の建物に置き換えない", () => {
  const row = places.find((p) => p.name === "尾道");
  assert.equal(stopAt(row, 1).inside, true);
  assert.equal(stopAt(row, 2).inside, false);
  assert.equal(stopAt(row, 2).relief, row.id);
  assert.equal(stopAt(row, 3).inside, true);
  assert.throws(() => stopAt({ ...row, models: [] }, 2));
});
test("施設の模型は参照した候補に紐づき、駅・飲食・住まいで表示が混ざらない", () => {
  const keys = new Set();
  for (const row of places) {
    for (let i = 0; i < 5; i++) keys.add(stopAt(row, i).key);
    for (const role of ["food", "rent", "inns"]) {
      if (!row[role]) continue;
      const step = stay(row, role);
      assert.equal(step.ref, row[role].url);
      assert.equal(step.inside, true);
      assert(!keys.has(step.key));
      keys.add(step.key);
    }
  }
});
