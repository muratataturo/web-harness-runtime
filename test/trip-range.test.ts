import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { rangeIntent, measureTripRange } from "../src/trip-range.js";
import { compareDraftRanges } from "../src/range-comparison.js";
import { assessJourneyState } from "../src/journey-state.js";
import { renderJourneyState } from "../src/journey-state-html.js";
import type { Task } from "../src/types.js";
import { planBook, compile } from "../scripts/local-journeys/compile.mjs";
import { cities } from "../scripts/local-journeys/data.mjs";

test("explicit restrictions take priority over scope expansion", () => {
  assert.equal(rangeIntent("行動範囲を広げず駅周辺だけ"), "local");
  assert.equal(rangeIntent("駅周辺だけでなく郊外まで足を延ばして"), "expand");
  assert.equal(rangeIntent("名古屋で午後だけの旅程"), "compare");
});
test("replay previous trips against the range correction without counting a detour", () => {
  for (const city of ["hamamatsu", "nagoya"]) {
    const task: Task = JSON.parse(
      readFileSync("examples/visual-" + city + "-local-answer.json", "utf8"),
    );
    task.query += "行動範囲を広げて";
    const plan = task.answer!.actionPlan!;
    const result = assessJourneyState(task, plan);
    assert("range" in result && result.range.radiusMeters! < 1000);
    assert(result.warnings.some((i) => i.includes("徒歩圏外")));
    assert(renderJourneyState(task).includes("最遠"));
    plan.journeyState!.places.forEach((p) => {
      p.evidenceIds = [];
    });
    const broken = assessJourneyState(task, plan);
    assert("range" in broken && broken.range.radiusMeters === undefined);
    assert(broken.issues.some((i) => i.includes("広域案")));
  }
  const start = { lat: 35, lon: 136 };
  const r = measureTripRange(
    start,
    [
      { label: "乗換", point: { lat: 35.8, lon: 136 }, minutes: 0 },
      { label: "温室", point: { lat: 35.01, lon: 136 }, minutes: 55 },
    ],
    90,
  );
  assert.equal(r.farthest, "温室");
});
test("run the runtime comparison over every compiled outing under four user constraints", () => {
  for (const [key, c] of Object.entries(planBook())) {
    const ham = key === "hamamatsu";
    const span = ham ? 660 : 240;
    const options = c.routes.map((r) => {
      const ride = r.steps.find((s) => s.recoveryMinutes !== undefined);
      const clock = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3));
      const delay = ride
        ? clock(ride.service.next) - clock(ride.service.depart)
        : undefined;
      const reserve = ride ? delay + ride.recoveryMinutes : 0;
      return {
        label: r.short,
        reason: r.pitch,
        mode: ride ? ("transit" as const) : ("walk" as const),
        radiusMeters: r.radiusMeters,
        price: r.price,
        travelMinutes: r.travelMinutes - reserve,
        visitMinutes: r.visitMinutes,
        otherMinutes: span - r.travelMinutes - r.visitMinutes,
        missedServiceDelay: delay,
      };
    });
    const q =
      c.name + "駅発着の旅程 " + c.start + "〜" + c.end + " 行動範囲を広げて";
    const choose = (extra: string) =>
      compareDraftRanges(q + extra, options).recommendation;
    assert.equal(choose(""), ham ? "湖上と音楽" : "東山の冬");
    assert.equal(choose(" 徒歩限定"), ham ? "模型と夜景" : "大須のからくり");
    assert.equal(
      choose(" 予算" + (ham ? "14000" : "3800") + "円"),
      ham ? "鳥居と夕日" : "大須のからくり",
    );
    assert.equal(choose(" 予算100円"), undefined);
    options[3].missedServiceDelay = 110;
    assert(
      compareDraftRanges(q, options).assessed[3]?.blockers.includes(
        "一本逃すと時間枠超過",
      ),
    );
  }
});
test("intervals, one missed departure and fares must fit before publishing", () => {
  const city = cities.hamamatsu;
  const r = structuredClone(city.routes[4]);
  const service = r.steps.find((s) => s[7]?.next)[7];
  service.next = "19:59";
  assert.throws(() => compile(city, r), /next service too late/);
  delete service.next;
  assert.throws(() => compile(city, r), /missing next service/);
  assert.throws(() => compile({ ...city, budget: 13000 }, city.routes[4]));
});
