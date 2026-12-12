import { test } from "node:test";
import assert from "node:assert/strict";
import {
  allocateDays,
  compareDates,
  datesForStay,
  requestedStay,
} from "../src/trip-calendar.js";
import { stayIssues, visitDate } from "../src/overnights.js";
import {
  specificityContract,
  assessSpecificity,
  type ActionPlan,
} from "../src/answer-plan.js";
import { newTask } from "../src/runtime.js";
import {
  itinerary,
  departures,
  initial,
  themes,
} from "../scripts/stay-planner/plan.mjs";
import { planBook } from "../scripts/local-journeys/compile.mjs";
const query = "2026年12月18日から12月19日出発に変更、浜松から名古屋へ2泊3日";
test("overnight intent resolves the changed departure, calendar days and required host checks", () => {
  const task = newTask({
    query,
    urls: ["https://www.gakkihaku.jp/guide/"],
    maxSteps: 50,
    maxPages: 10,
    timeoutSeconds: 60,
  });
  assert.equal(task.tripBrief?.mode, "multi-day");
  assert.ok(task.tripBrief?.requiresStepResearch);
  assert.ok(task.journeyPolicy);
  assert.deepEqual(task.tripBrief?.stay?.dates, [
    "2026-12-19",
    "2026-12-20",
    "2026-12-21",
  ]);
  assert.equal(
    specificityContract("浜松から名古屋へ２泊３日").mode,
    "itinerary",
  );
  assert.equal(requestedStay("二泊三日で名古屋へ。宿代は1泊1万円")?.days, 3);
  assert.equal(requestedStay("1泊あたりのホテル料金"), undefined);
  assert.equal(requestedStay("12月19日から2泊3日の旅行")?.monthDay, "12-19");
  assert.equal(
    requestedStay("2泊3日を2026/12/18〜12/20から12/19〜12/21に変更")?.startDate,
    "2026-12-19",
  );
  assert.ok(requestedStay("2泊4日")?.problems.length);
  assert.ok(requestedStay("2026-02-29から2泊3日")?.problems.length);
  assert.deepEqual(datesForStay("2028-02-28", 2), [
    "2028-02-28",
    "2028-02-29",
    "2028-03-01",
  ]);
  assert.deepEqual(datesForStay("2026-12-31", 1), ["2026-12-31", "2027-01-01"]);
  assert.throws(() => datesForStay("2026-12-31", -1));
});
const a = { id: "a", label: "動物園", closedWeekdays: [1] },
  b = { id: "b", label: "町家" },
  c = { id: "c", label: "美術館", closedWeekdays: [1] };
test("date changes reassign unique candidates, keep scarce alternatives and flag impossible visits", () => {
  const result = compareDates("2026-12-19", "2026-12-20", [
    [b, c],
    [a, b],
  ]);
  assert.deepEqual(
    result.original.map((d) => d.id),
    ["b", "a"],
  );
  assert.deepEqual(
    result.changed.map((d) => d.id),
    ["c", "b"],
  );
  assert.equal(result.changed[1].reason, "動物園：月曜休業");
  assert.deepEqual(result.switched, [1, 2]);
  assert.equal(result.moved[0].id, "b");
  const short = compareDates(
    "2026-12-18",
    "2026-12-18",
    [[a], [b], [c]],
    [[a], [b]],
  );
  assert.deepEqual(short.switched, [3]);
  assert.equal(short.removed[0].id, "c");
  const missing = allocateDays("2026-12-19", [
    [{ ...a, onlyDates: ["2026-12-18"] }],
    [{ ...b, closedDates: ["2026-12-20"] }],
  ]);
  assert.ok(missing.every((d) => !d.id && d.reason));
  assert.throws(() =>
    allocateDays("2026-12-19", [[{ ...a, until: "2026-02-30" }], [b]]),
  );
});
function fixture(): ActionPlan {
  const legs = [
    ["station", "hotel1"],
    ["hotel1", "park"],
    ["park", "hotel2"],
    ["hotel2", "station"],
  ];
  return {
    startDate: "2026-12-19",
    steps: legs.map(([, to], i) => ({
      id: "s" + i,
      kind: "move",
      day: [1, 2, 2, 3][i],
      when: ["19:30", "09:00", "09:30", "08:00"][i],
      durationMinutes: 30,
      where: to,
      action: "電車で次の場所へ移動",
      how: "時刻表を見て乗り場へ",
      doneWhen: "改札を出る",
      locationStatus: "unconfirmed",
      evidenceIds: [],
      costItemIds: i % 2 === 0 ? [to] : [],
    })),
    journeyState: {
      version: 1,
      places: ["hotel1", "hotel2", "park", "station"].map((id) => ({
        id,
        label: id,
        evidenceIds: [],
      })),
      legs: legs.map(([fromPlaceId, toPlaceId], i) => ({
        stepId: "s" + i,
        fromPlaceId,
        toPlaceId,
        mode: "transit",
        movementMinutes: 20,
        waitMinutes: 5,
        boardingMinutes: 0,
        bufferMinutes: 5,
        evidenceIds: [],
      })),
      stays: [],
    },
    overnights: [1, 2].map((day) => ({
      day,
      placeId: "hotel" + day,
      costItemId: "hotel" + day,
    })),
    budget: {
      items: [1, 2].map((day) => ({
        id: "hotel" + day,
        label: day + "泊目の宿泊料",
        quantity: 1,
        unitYen: 14000,
        basis: "estimate",
        evidenceIds: [],
      })),
      totalYen: 28000,
    },
    branches: [],
  };
}
test("day boundaries reset the clock but never break hotel, date or budget continuity", () => {
  const p = fixture();
  assert.deepEqual(stayIssues(query, p), []);
  assert.equal(visitDate(p, "s3"), "2026-12-21");
  const task = newTask({
    query,
    urls: ["https://www.gakkihaku.jp/guide/"],
    maxSteps: 50,
    maxPages: 10,
    timeoutSeconds: 60,
  });
  const issues = () =>
    assessSpecificity(task, { candidates: [], actionPlan: p } as any).issues;
  assert.ok(!issues().some((x) => x.includes("重なって")));
  p.steps[2].when = "09:15";
  assert.ok(issues().some((x) => x.includes("重なって")));
  p.startDate = "2026-12-18";
  p.journeyState!.legs[1].fromPlaceId = "station";
  p.steps[2].costItemIds = [];
  const check = stayIssues(query, p).join();
  assert.match(check, /出発日が変更後/);
  assert.match(check, /翌朝/);
  assert.match(check, /宿代/);
});
test("all 99 demo variants have connected nights, eligible dates, continuous time and exact totals", () => {
  const book = planBook().nagoya.routes;
  const routes = {
    art: book[0].steps,
    east: book[3].steps,
    osu: book[4].steps,
  };
  for (const start of departures)
    for (const nights of [1, 2, 3])
      for (const priority of Object.keys(themes)) {
        const p = itinerary({ ...initial, start, nights, priority }, routes);
        assert.equal(p.days.length, nights + 1);
        assert.equal(new Set(p.days.map((d) => d.id)).size, nights + 1);
        assert.equal(p.days.filter((d) => d.hotel).length, nights);
        assert.equal(
          p.total,
          nights * initial.room +
            p.days.flatMap((d) => d.steps).reduce((v, s) => v + s.cost * 2, 0),
        );
        for (const [i, d] of p.days.entries()) {
          if (i > 0) assert.equal(d.steps[0].title, p.days[i - 1].hotel);
          if (i < nights) assert.equal(d.steps.at(-1).title, d.hotel);
          if (i && new Date(d.date).getUTCDay() === 1)
            assert.equal(d.id, "osu");
          if (d.date === "2026-12-18") assert.notEqual(d.id, "art");
          if (d.date === "2026-12-23") assert.notEqual(d.id, "music");
          assert.equal(
            d.event,
            d.id === "east" && ["2026-12-19", "2026-12-20"].includes(d.date),
          );
          for (let j = 1; j < d.steps.length; j++)
            assert.equal(d.steps[j].start, d.steps[j - 1].end);
        }
      }
});
