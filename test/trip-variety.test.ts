import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { reviewTripVariety, varietyRequested } from "../src/trip-variety.js";
import { regionalVenue } from "../src/regional-venues.js";
import { assessVisualArtifact } from "../src/visual-artifact.js";
import type { Task } from "../src/types.js";

function example(city = "hamamatsu") {
  const t: Task = JSON.parse(
    readFileSync("examples/visual-" + city + "-local-answer.json", "utf8"),
  );
  const a = t.answer!;
  if (a.visualArtifact?.kind !== "journey-map") throw Error(city);
  return {
    t,
    a,
    ideas: a.visualArtifact.discoveries!,
    steps: a.actionPlan!.steps,
  };
}
test("actual regional outputs provide distinct sourced ideas, independently of final status", () => {
  for (const city of ["hamamatsu", "nagoya"]) {
    const { t, a } = example(city);
    assert(varietyRequested(t.query));
    const r = reviewTripVariety(t, a);
    assert.equal(r.groundedIdeas, 2);
    assert.deepEqual(r.issues, []);
  }
});
test("different links for the same institution do not create additional stops", () => {
  const { t, a, steps } = example();
  for (const [i, s] of steps.entries())
    s.venueUrl =
      i % 2
        ? "https://www.gakkihaku.jp/guide/"
        : "https://www.gakkihaku.jp/calendar/";
  const r = reviewTripVariety(t, a);
  assert.equal(r.distinctActivities, 1);
  assert.equal(r.maxShare, 1);
  assert(r.warnings.length);
  assert(r.issues.some((i) => i.includes("分割")));
});
test("missing, swapped and repeated evidence cannot establish variety", () => {
  const { t, a, ideas } = example();
  ideas[0]!.evidenceIds = ["missing"];
  assert.equal(reviewTripVariety(t, a).groundedIdeas, 1);
  ideas[0]!.evidenceIds = ideas[1]!.evidenceIds;
  assert.equal(reviewTripVariety(t, a).groundedIdeas, 1);
  assert(assessVisualArtifact(t, a).issues.some((i) => i.includes("独自体験")));
  t.query += "一施設限定";
  assert.deepEqual(reviewTripVariety(t, a).issues, []);
});
test("repeating an idea under a second name fails even with two valid sources", () => {
  const { t, a, ideas } = example("nagoya");
  ideas[1]!.idea = ideas[0]!.idea;
  assert.equal(reviewTripVariety(t, a).groundedIdeas, 1);
  assert(!varietyRequested("伏見駅から午後だけの旅行計画"));
});
test("separate events stay separate and ambiguous identifiers are rejected", () => {
  const root = "https://www.actcity.jp/event/detail/?id=";
  assert.equal(
    regionalVenue(root + "31508"),
    "official-visit:actcity-event-31508",
  );
  assert.notEqual(regionalVenue(root + "31508"), regionalVenue(root + "31509"));
  assert.equal(regionalVenue(root + "31508&id=31509"), undefined);
});
test("generic filler is not a new local experience", () => {
  const { t, a, ideas } = example();
  ideas[0]!.idea = "二人でゆっくり景色を楽しむ。";
  assert.equal(reviewTripVariety(t, a).groundedIdeas, 1);
});
