import type { Task } from "./types.js";
import { verifyStepPlan } from "./step-verifier.js";
import { entityKey } from "./sources.js";
import { escapeHtml as esc } from "../web/presentation.js";

export function renderReviewPerspectives(
  task: Task,
  refs: (ids: string[]) => string = () => "",
) {
  const plan = task.answer?.actionPlan;
  if (!plan || !task.answer) return "";
  const report = verifyStepPlan(task, plan);
  if (!report.required) return "";
  const rows = plan.steps.flatMap((s, index) => {
    if (s.kind !== "rest") return [];
    const relevant = report.checks.filter((c) => c.stepId === s.id);
    const ready =
      relevant.some((c) => c.kind === "opening" && c.status === "passed") &&
      relevant.some((c) => c.kind === "fact" && c.status === "passed") &&
      !relevant.some((c) => ["unknown", "failed"].includes(c.status));
    const hours = plan.stepChecks?.find(
      (c) => c.stepId === s.id && c.kind === "opening",
    );
    const label = ready
      ? hours?.access === "always-open"
        ? "24時間開放の案内"
        : `${hours?.opens}〜${hours?.closes}`
      : "場所・利用時間を要確認";
    const ids = relevant
      .filter((c) => c.kind === "opening" || c.kind === "fact")
      .flatMap((c) => c.evidenceIds);
    return [
      {
        ready,
        html: `<tr><td><a href="#step-${index}"><strong>${esc(s.when)}</strong> · ${s.durationMinutes ?? 0}分</a></td><td>${esc(s.where)}</td><td>${esc(label)}<div class="refs">${refs(ids)}</div></td></tr>`,
      },
    ];
  });
  const pending = rows.filter((r) => !r.ready).length;
  const used = new Set(
    plan.steps
      .filter(
        (s) => s.venueUrl && !["move", "return", "wait"].includes(s.kind ?? ""),
      )
      .map((s) => entityKey(s.venueUrl!))
      .filter(Boolean),
  );
  const comparisons = task.answer.candidates
    .filter((c) => !c.eligible && !used.has(entityKey(c.url)))
    .map((c) => {
      const reasons = c.matches
        .filter((m) => m.status === "unknown")
        .map((m) => esc(m.explanation));
      return `<li><strong>${esc(c.name)}</strong>　${reasons.join(" ／ ") || "条件を満たしていません"}</li>`;
    });
  if (!rows.length && !comparisons.length) return "";
  return `<section id="review-perspectives" class="section"><span class="eyebrow">TAKE A BREAK</span>
  ${
    rows.length
      ? `<h2>${pending ? "休憩場所を再確認しましょう" : "座ってひと息つける場所"}</h2>
  <p class="section-note">休憩${rows.length}回のうち、場所と利用時間の未確認 ${pending}件。当日の空席や延長利用は現地でご確認ください。</p>
  <details><summary>休憩の時刻・場所と公開案内を見る</summary><div class="table-wrap"><table><thead><tr><th>行程へ</th><th>休む場所</th><th>利用時間・出典</th></tr></thead><tbody>${rows.map((r) => r.html).join("")}</tbody></table></div></details>`
      : ""
  }
  ${comparisons.length ? `<details><summary>行程に含めなかった候補の注意点（${comparisons.length}件）</summary><ul>${comparisons.join("")}</ul></details>` : ""}</section>`;
}
