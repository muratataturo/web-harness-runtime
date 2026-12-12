import { stayIssues } from "./overnights.js";
import { reviewTripVariety } from "./trip-variety.js";
import { stepSpecificityIssues } from "./trip-brief.js";
import { entityKey } from "./sources.js";
import { publishedPriceSupported } from "./answer-plan.js";
import { randomUUID } from "node:crypto";
import { rename } from "node:fs/promises";
import { Type, type Static } from "@sinclair/typebox";
import { Value } from "@sinclair/typebox/value";
import { readFile, mkdir, writeFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { createHash } from "node:crypto";
import type { Store } from "./store.js";
import type { Task } from "./types.js";
import { verifyStepPlan } from "./step-verifier.js";
import { assessJourneyState } from "./journey-state.js";
const perspectiveSchema = Type.Object(
  {
    id: Type.String({ pattern: "^[a-z0-9-]{1,80}$" }),
    domain: Type.Union([Type.Literal("trip"), Type.Literal("all")]),
    origin: Type.Union([
      Type.Literal("user-correction"),
      Type.Literal("host-verifier"),
    ]),
    sourceTaskId: Type.Optional(
      Type.String({ pattern: "^[a-zA-Z0-9-]{1,100}$" }),
    ),
    concern: Type.String({ minLength: 4, maxLength: 400 }),
    question: Type.String({ minLength: 4, maxLength: 600 }),
    action: Type.String({ minLength: 4, maxLength: 1000 }),
  },
  { additionalProperties: false },
);
export type ReviewPerspective = Static<typeof perspectiveSchema>;
function validate(p: unknown): asserts p is ReviewPerspective {
  if (!Value.Check(perspectiveSchema, p))
    throw Error("修正観点の形式が不正です");
}
export class ReviewPerspectiveStore {
  constructor(private store: Store) {}
  async add(p: unknown) {
    validate(p);
    const baseline = JSON.parse(
      await readFile(
        new URL("../config/review-perspectives.json", import.meta.url),
        "utf8",
      ),
    );
    if (baseline.perspectives.some((x: ReviewPerspective) => x.id === p.id))
      throw Error("既定の観点IDは上書きできません。別のIDで補足してください");
    const dir = join(this.store.root, "review-perspectives", "approved");
    await mkdir(dir, { recursive: true, mode: 0o700 });
    await writeFile(join(dir, p.id + ".json"), JSON.stringify(p, null, 2), {
      flag: "wx",
      mode: 0o600,
    });
    return p;
  }
  async context(task: Task) {
    const baseline = JSON.parse(
      await readFile(
        new URL("../config/review-perspectives.json", import.meta.url),
        "utf8",
      ),
    );
    if (baseline.version !== 1 || !Array.isArray(baseline.perspectives))
      throw Error("修正観点の版が不正です");
    const perspectives: ReviewPerspective[] = [];
    for (const p of baseline.perspectives) {
      validate(p);
      perspectives.push(p);
    }
    const dir = join(this.store.root, "review-perspectives", "approved");
    const files = await readdir(dir).catch((e) => {
      if (e.code === "ENOENT") return [];
      throw e;
    });
    const approved = await Promise.all(
      files
        .filter((f) => /^[a-z0-9-]{1,80}\.json$/.test(f))
        .map(async (name) => ({
          name,
          modified: (await stat(join(dir, name))).mtimeMs,
        })),
    );
    for (const { name: f } of approved.sort(
      (a, b) => b.modified - a.modified || a.name.localeCompare(b.name),
    )) {
      const p: unknown = JSON.parse(await readFile(join(dir, f), "utf8"));
      validate(p);
      if (p.id + ".json" !== f) throw Error("修正観点IDが不一致です");
      if (!perspectives.some((x) => x.id === p.id)) perspectives.push(p);
    }
    const selected = perspectives
      .filter(
        (p) =>
          p.domain === "all" ||
          !!task.journeyPolicy ||
          /旅行|行程|旅程|カフェ|観光|遊ぶ/.test(task.query),
      )
      .slice(0, 32);
    const reflectionsDir = join(
      this.store.root,
      "review-perspectives",
      "reflections",
    );
    const names = await readdir(reflectionsDir).catch((e) => {
      if (e.code === "ENOENT") return [];
      throw e;
    });
    const records = [];
    const recentFiles = await Promise.all(
      names
        .filter((f) => /^[a-zA-Z0-9-]+\.json$/.test(f))
        .map(async (name) => ({
          name,
          modified: (await stat(join(reflectionsDir, name))).mtimeMs,
        })),
    );
    for (const { name: f } of recentFiles
      .sort((a, b) => b.modified - a.modified)
      .slice(0, 64)) {
      let r;
      try {
        r = JSON.parse(await readFile(join(reflectionsDir, f), "utf8"));
      } catch (e) {
        if (e instanceof SyntaxError) continue;
        throw e;
      }
      if (
        r?.scope === "host-procedural-reflection" &&
        r.version === 1 &&
        typeof r.createdAt === "string" &&
        Array.isArray(r.results) &&
        Number.isFinite(Date.parse(r.createdAt)) &&
        r.results.some((x: any) => selected.some((p) => p.id === x?.id))
      )
        records.push(r);
    }
    const previous = records
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .slice(0, 20);
    const pastChecks = selected.map((p) => ({
      id: p.id,
      needsAttentionCount: previous.filter((r) =>
        r.results.some(
          (x: any) => x?.id === p.id && x.status === "needs-attention",
        ),
      ).length,
      checkedCount: previous.filter((r) =>
        r.results.some((x: any) => x?.id === p.id && x.status === "checked"),
      ).length,
    }));
    const priorityIds = pastChecks
      .filter(
        (p) =>
          previous
            .flatMap((r) => r.results)
            .find(
              (x) =>
                x?.id === p.id &&
                ["checked", "needs-attention"].includes(x.status),
            )?.status === "needs-attention",
      )
      .sort((a, b) => b.needsAttentionCount - a.needsAttentionCount)
      .map((p) => p.id);
    return {
      priorityIds,
      version: 1 as const,
      scope: "procedural-review-perspectives" as const,
      reusableFacts: false as const,
      modelWeightsUpdated: false as const,
      revision: createHash("sha256")
        .update(JSON.stringify({ selected, priorityIds }))
        .digest("hex"),
      perspectives: selected,
      pastChecks,
    };
  }
  async reflect(task: Task) {
    if (!task.reviewContext || task.evaluation) return;
    const plan = task.answer?.actionPlan;
    const checks = plan ? verifyStepPlan(task, plan) : undefined;
    const journey = plan ? assessJourneyState(task, plan) : undefined;
    const results = task.reviewContext.perspectives.map((p) => {
      let issues: string[] | undefined;
      let scope = "no applicable host check";
      if (plan && task.answer) {
        const rests = plan.steps.filter((s) => s.kind === "rest");
        if (p.id === "travel-calendar" && task.tripBrief?.stay) {
          issues = stayIssues(task.query, plan);
          scope = "consecutive days and overnight connections";
        } else if (
          p.id === "travel-range" &&
          journey?.required &&
          "range" in journey
        ) {
          issues = journey.issues
            .concat(journey.warnings)
            .filter((x) => /広域|徒歩圏外|移動待ち/.test(x));
          scope = "straight-line reach to a visit and transfer load";
        } else if (
          p.id === "local-variety" &&
          task.answer.visualArtifact?.kind === "journey-map"
        ) {
          const report = reviewTripVariety(task, task.answer);
          issues = [...report.issues, ...report.warnings];
          scope =
            "grounded distinct experiences and concentration, not reader judgment";
        } else if (p.id === "specific-actions" && checks?.required) {
          issues = stepSpecificityIssues(plan);
          scope = "step action and completion specificity";
        } else if (p.id === "journey-pace" && journey?.required) {
          issues = journey.issues;
          scope = "host journey contract";
        } else if (
          checks?.required &&
          (p.id === "unknown-replace" ||
            (p.id === "rest-opening-scope" && rests.length))
        ) {
          issues = checks.checks
            .filter(
              (c) =>
                ["unknown", "failed"].includes(c.status) &&
                (p.id === "unknown-replace" ||
                  rests.some((s) => s.id === c.stepId)),
            )
            .map((c) => c.stepId + ": " + c.detail);
          scope =
            p.id === "unknown-replace"
              ? "host step checks"
              : "rest location and opening; no availability guarantee";
        } else if (
          p.id === "adopted-candidate-scope" &&
          task.answer.candidates.length
        ) {
          const candidates = task.answer.candidates;
          const used = plan.steps.filter(
            (s) =>
              s.venueUrl && !["move", "return", "wait"].includes(s.kind ?? ""),
          );
          const missing = used.filter(
            (s) =>
              !candidates.some(
                (c) => entityKey(c.url) === entityKey(s.venueUrl!),
              ),
          );
          issues = [
            ...missing.map((s) => s.id + ": 採用先の比較なし"),
            ...candidates
              .filter((c) => !c.eligible)
              .map((c) =>
                used.some((s) => entityKey(s.venueUrl!) === entityKey(c.url))
                  ? "採用先の条件不足"
                  : "比較先の条件不足",
              ),
          ];
          scope = "adopted venue coverage and candidate eligibility";
        } else if (
          p.id === "published-currency-format" &&
          plan.budget?.items.length
        ) {
          issues = plan.budget.items
            .filter((item) => {
              try {
                return (
                  item.basis !== "published" ||
                  !publishedPriceSupported(task, item)
                );
              } catch {
                return true;
              }
            })
            .map((item) => item.id + ": 掲載単価の引用不足");
          scope = "numeric currency match only";
        }
      }
      return {
        id: p.id,
        status:
          issues === undefined
            ? "not-evaluated"
            : issues.length
              ? "needs-attention"
              : "checked",
        issues: issues ?? [],
        scope,
      };
    });
    const record = {
      version: 1,
      scope: "host-procedural-reflection",
      createdAt: new Date().toISOString(),
      taskId: task.id,
      contextRevision: task.reviewContext.revision,
      answerSha256: task.answer
        ? createHash("sha256").update(JSON.stringify(task.answer)).digest("hex")
        : undefined,
      results,
      autoPromoted: false,
      modelWeightsUpdated: false,
    };
    const dir = join(this.store.root, "review-perspectives", "reflections");
    await mkdir(dir, { recursive: true, mode: 0o700 });
    this.store.dir(task.id);
    const temporary = join(dir, randomUUID() + ".tmp");
    await writeFile(temporary, JSON.stringify(record, null, 2), {
      mode: 0o600,
    });
    await rename(temporary, join(dir, task.id + ".json"));
    return record;
  }
}
