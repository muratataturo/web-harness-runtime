// Independent replay of two generations per input. Do not promote a saved partial run.
import { chromium } from "@playwright/test";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import { itineraryCases } from "./itinerary-cases.mjs";
import { stepSpecificityIssues, tripRhythmIssues } from "../dist/trip-brief.js";
import { verifyStepPlan } from "../dist/step-verifier.js";
import { assessJourneyState } from "../dist/journey-state.js";
import { assertEvidenceIntegrity } from "../dist/provenance.js";
import { assessSpecificity } from "../dist/answer-plan.js";
const out = ".runtime/itinerary-review";
await mkdir(out, { recursive: true });
const json = async (path) => JSON.parse(await readFile(path, "utf8"));
const hash = (x) =>
  createHash("sha256").update(JSON.stringify(x)).digest("hex");
async function replay(id) {
  const c = itineraryCases[id];
  const task = await json(`examples/${c.snapshot}.json`),
    receipt = await json(`docs/evidence/${c.receipt}.json`);
  assert.equal(receipt.answerEdited, false);
  assert.equal(receipt.humanResponses, 0);
  assert.equal(receipt.taskId, task.id);
  assert.equal(receipt.inputSha256, hash({ query: c.query, urls: c.urls }));
  assert.equal(receipt.publication.answerSha256, hash(task.answer));
  assert.equal(task.status, receipt.status);
  assert.equal(task.query, c.query);
  for (const e of task.evidence) assertEvidenceIntegrity(task, e.id);
  const plan = task.answer.actionPlan;
  const weak = plan.steps
    .filter((s) => stepSpecificityIssues({ steps: [s] }).length)
    .map((s) => s.id);
  return { task, receipt, plan, weak };
}
const report = [];
const browser = await chromium.launch({
  headless: true,
  executablePath: [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/chromium",
  ].find(existsSync),
});
try {
  for (const city of ["hamamatsu", "nagoya"]) {
    const base = city + "-winter",
      id = base + "-reviewed";
    const before = await replay(base);
    const { task, receipt, plan, weak } = await replay(id);
    assert.equal(receipt.previousTaskId, before.task.id);
    assert.equal(receipt.inputSha256, before.receipt.inputSha256);
    assert.ok(before.weak.length);
    assert.deepEqual(weak, []);
    assert.ok(task.reviewContext.priorityIds.includes("specific-actions"));
    assert.ok(
      task.journeyMemory.priorPlans.some((p) => p.taskId === before.task.id),
    );
    assert.equal(task.journeyMemory.observations.length, 0);
    delete task.evaluation;
    const checks = verifyStepPlan(task, plan);
    assert.equal(
      checks.ready,
      true,
      JSON.stringify(checks.checks.filter((c) => c.needsResearch)),
    );
    const journey = assessJourneyState(task, plan);
    assert.equal(journey.status, "passed", journey.issues.join("\n"));
    assert.deepEqual(tripRhythmIssues(task.query, plan), []);
    assert.equal(assessSpecificity(task, task.answer).status, "passed");
    assert.ok(plan.budget.totalYen <= itineraryCases[id].budgetCap);
    assert.ok(plan.budget.items.every((i) => i.basis === "published"));
    const rests = plan.steps.filter((s) => s.kind === "rest");
    assert.ok(rests.length);
    const result = {
      id,
      livePassed: receipt.passed,
      status: task.status,
      weakBefore: before.weak,
      weakAfter: weak,
      steps: plan.steps.length,
      rests: rests.length,
      distance: journey.walkingMetersEstimate,
      amount: plan.budget.totalYen,
      displays: [],
    };
    for (const colorScheme of ["light", "dark"])
      for (const width of [320, 390, 768, 1280]) {
        const page = await browser.newPage({
          viewport: { width, height: 950 },
          colorScheme,
          reducedMotion: "reduce",
        });
        page.setDefaultTimeout(10000);
        const errors = [];
        page.on("pageerror", (e) => errors.push(e.message));
        await page.route(/^https?:/, (r) => r.abort());
        const start = performance.now();
        await page.goto(pathToFileURL(resolve("docs/" + id + ".html")).href);
        await page.locator('[data-artifact-kind="journey-map"]').waitFor();
        assert.equal(
          await page.locator(".google-map-preview iframe").count(),
          0,
        );
        assert.match(
          await page.locator(".route-endpoint").first().innerText(),
          /発着/,
        );
        assert.equal(
          await page.locator(".route-endpoint").first().isVisible(),
          true,
        );
        const images = page.locator(".trip-preview img");
        assert.ok((await images.count()) >= 2);
        await images.evaluateAll((imgs) =>
          Promise.all(imgs.map((i) => i.decode())),
        );
        const interactiveMs = Math.round(performance.now() - start);
        assert.ok(interactiveMs < 10000);
        if (width === 390 || width === 1280)
          await page.screenshot({
            path: `${out}/${city}-${width}-${colorScheme}.png`,
          });
        await page
          .getByRole("button", { name: "行程マップ", exact: true })
          .click();
        await page.locator(".map-fallback-note").waitFor();
        await page.locator(".stop-choice").nth(1).click();
        assert.ok(await page.locator(".map-selection h3").innerText());
        await page.locator("#review-perspectives summary").first().click();
        const links = page.locator('#review-perspectives a[href^="#step-"]');
        assert.equal(await links.count(), rests.length);
        for (const [i, link] of (await links.all()).entries()) {
          const anchor = await link.getAttribute("href");
          assert.equal(
            await page.locator(anchor).getAttribute("data-step-id"),
            rests[i].id,
          );
        }
        await links.first().click();
        await page.locator(".journey-story[open]").waitFor();
        assert.equal(
          await page.locator(".journey-moment").count(),
          plan.steps.length,
        );
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth + 1,
          ),
          false,
        );
        assert.deepEqual(errors, []);
        result.displays.push({ width, colorScheme, interactiveMs });
        await page.close();
      }
    report.push(result);
  }
} finally {
  await browser.close();
}
await writeFile(out + "/report.json", JSON.stringify(report, null, 2));
console.log(JSON.stringify(report));
