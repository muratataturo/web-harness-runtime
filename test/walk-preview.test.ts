import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { walkPreview } from "../src/walk-preview.js";
import { renderAnswerHtml } from "../src/answer-html.js";
import { destinations, stops } from "../scripts/stay-planner/world/atlas.js";
import { planBook } from "../scripts/local-journeys/compile.mjs";
import {
  departures,
  themes,
  initial,
  itinerary,
} from "../scripts/stay-planner/plan.mjs";

function sample() {
  return JSON.parse(
    readFileSync("examples/visual-nagoya-afternoon-answer.json", "utf8"),
  );
}
test("only named visits backed by itinerary evidence invite the player", () => {
  const plan = sample().answer.actionPlan;
  const step = plan.steps.find((s) => s.kind === "activity");
  assert.equal(walkPreview(plan)[0]?.key, "art");
  plan.startDate = "2026-12-31";
  plan.steps = [
    { ...step, day: 1, where: "弁天島海浜公園", kind: "move" },
    { ...step, day: 1, where: "大須観音", locationStatus: "unconfirmed" },
    { ...step, day: 1, where: "東山動植物園", evidenceIds: [] },
    { ...step, day: 1, where: "東山動植物園" },
    { ...step, day: 1, where: "東山動植物園 カフェ" },
    { ...step, day: 2, where: "大須観音" },
    { ...step, day: 2, where: "東山のホテル" },
  ].map((s, i) => ({ ...s, id: String(i) }));
  assert.deepEqual(
    walkPreview(plan).map((s) => [s.key, s.date]),
    [
      ["east", "2026-12-31"],
      ["osu", "2027-01-01"],
    ],
  );
});
test("saved answer keeps the original CSP boundary and embeds no scene for unrelated places", () => {
  const task = sample();
  const html = renderAnswerHtml(task);
  assert.match(html, /id="walk-generated"/);
  const js = html.match(/<script>([\s\S]+?)<\/script>/)?.[1];
  assert.ok(js);
  const sha = createHash("sha256").update(js).digest("base64");
  assert.ok(html.includes("script-src 'sha256-" + sha + "'"));
  const other = JSON.parse(
    readFileSync("examples/visual-hamamatsu-answer.json", "utf8"),
  );
  assert.ok(!renderAnswerHtml(other).includes("walk-generated"));
});
test("all calendar variants bind the right date, day and experience to each world destination", () => {
  const b = planBook().nagoya.routes;
  const routes = { east: b[3].steps, art: b[0].steps, osu: b[4].steps };
  for (const start of departures)
    for (const nights of [1, 2, 3])
      for (const priority of Object.keys(themes)) {
        const plan = itinerary({ ...initial, start, nights, priority }, routes);
        const walk = destinations(plan);
        assert.equal(walk.length, nights + 1);
        for (const [i, d] of walk.entries()) {
          assert.equal(d.key, i === 0 ? "lake" : plan.days[i].id);
          assert.equal(d.day, i + 1);
          assert.equal(d.date, plan.days[i].date);
          assert.equal(d.step.id, stops.find((s) => s.key === d.key).step);
          assert.ok(d.step.title && d.step.detail);
        }
      }
});
