import type { Task } from "./types.js";
import { assessJourneyState } from "./journey-state.js";
import { escapeHtml as esc } from "../web/presentation.js";
export function renderJourneyState(task: Task) {
  if (!task.journeyPolicy || !task.answer?.actionPlan) return "";
  const plan = task.answer.actionPlan,
    r = assessJourneyState(task, plan);
  const totals = new Map<string, number>();
  const add = (key: string, minutes: number) => {
    if (minutes > 0) totals.set(key, (totals.get(key) ?? 0) + minutes);
  };
  for (const step of plan.steps) {
    const minutes = step.durationMinutes ?? 0;
    if (["move", "return"].includes(step.kind ?? "")) {
      const l = plan.journeyState?.legs.find((l) => l.stepId === step.id);
      if (
        !l ||
        l.movementMinutes +
          l.boardingMinutes +
          l.waitMinutes +
          l.bufferMinutes !==
          minutes
      )
        add("移動（内訳不明）", minutes);
      else {
        add("移動・乗降", l.movementMinutes + l.boardingMinutes);
        add("待ち", l.waitMinutes);
        add("余裕", l.bufferMinutes);
      }
    } else if (
      step.kind === "wait" ||
      /入店待|待機|行列|入場待/.test(step.action)
    )
      add("待ち", minutes);
    else if (step.kind === "rest") add("休憩", minutes);
    else if (["breakfast", "lunch", "dinner", "cafe"].includes(step.kind ?? ""))
      add("食事・カフェ", minutes);
    else add("体験", minutes);
  }
  const segments = [...totals.entries()];
  const colors = [
    "#28634f",
    "#8b531c",
    "#526379",
    "#28718a",
    "#746273",
    "#9d432d",
    "#225c67",
  ];
  const total = segments.reduce((n, s) => n + s[1], 0);
  function legDetails(id: string) {
    const l = plan!.journeyState?.legs.find((l) => l.stepId === id);
    return l
      ? `<br>移動 ${l.movementMinutes}分 · 乗降 ${l.boardingMinutes}分 · 待ち ${l.waitMinutes}分 · 余裕 ${l.bufferMinutes}分`
      : "";
  }
  const missing = r.legs.filter(
    (l) => l.mode === "walk" && l.estimatedMeters === undefined,
  ).length;
  const range =
    "range" in r && r.range.radiusMeters !== undefined
      ? `<p class="section-note">座標を照合できた観光先のうち最遠は<strong>${esc(r.range.farthest ?? "")}まで直線約${(r.range.radiusMeters / 1000).toFixed(1)}km</strong>。移動と待ちの枠 ${r.range.travelMinutes}分、観光 ${r.range.visitMinutes}分。${r.range.unlocated ? `未算出の体験 ${r.range.unlocated}件。` : ""}</p>`
      : "";
  return `<section id="journey-state" class="section"><span class="eyebrow">DISTANCE · TIME · YOUR PACE</span><h2>移動にも、楽しむ時間にも、余裕を。</h2>${range}<p class="section-note">算出できた徒歩区間の距離見積 <strong>${(r.walkingMetersEstimate / 1000).toFixed(1)}km</strong> · 徒歩本体 ${r.walkingMinutes}分 · 未算出の徒歩区間 ${missing}件。道路距離・当日の所要時間を確認した値ではありません。</p><div style="display:flex;height:12px;border-radius:8px;overflow:hidden" aria-hidden="true">${segments.map((s, i) => `<span style="width:${total ? (s[1] / total) * 100 : 0}%;background:${colors[i]}"></span>`).join("")}</div><p style="display:flex;gap:6px 18px;flex-wrap:wrap">${segments.map(([label, min], i) => `<span style="border-left:5px solid ${colors[i]};padding-left:6px">${label} <strong>${min}分</strong></span>`).join("")}</p><p class="section-note">${r.historySamples ? `同条件の申告実績・経路見積 ${r.historySamples}件を参照。日付・方向・移動手段・ペースを照合します。` : "参照できる同条件の実績はありません。初期の歩速・迂回係数・滞在時間を使った見積で、過去の生成案を実績に数えていません。"}</p><details><summary>区間の距離・時間と、滞在の根拠を見る${r.issues.length ? ` · 要調整 ${r.issues.length}件` : ""}</summary>${r.issues.length ? `<ul>${r.issues.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}<div class="table-wrap"><table><thead><tr><th>移動区間</th><th>距離と時間</th><th>見積の根拠</th></tr></thead><tbody>${r.legs.map((l) => `<tr><td>${esc(l.from)} → ${esc(l.to)}<br>${esc({ walk: "徒歩", indoor: "館内", transit: "公共交通", car: "車" }[l.mode] ?? l.mode)}</td><td>${l.estimatedMeters === undefined ? "距離未算出" : `推定 ${(l.estimatedMeters / 1000).toFixed(2)}km`}${l.straightLineMeters === undefined ? "" : `<br>直線 ${(l.straightLineMeters / 1000).toFixed(2)}km`}<br>確保 ${l.allocatedMinutes}分${legDetails(l.stepId)}</td><td>${esc(l.basis)}</td></tr>`).join("")}</tbody></table></div><div class="table-wrap"><table><thead><tr><th>滞在</th><th>正味の体験時間</th><th>参考時間と根拠</th></tr></thead><tbody>${r.stays.map((s) => `<tr><td>${esc(s.place)}</td><td>${s.minutes}分</td><td>参考 ${s.suggestedRange.join("〜")}分<br>${esc(s.basis)}</td></tr>`).join("")}</tbody></table></div>${r.warnings.map((w) => `<p class="section-note">${esc(w)}</p>`).join("")}</details></section>`;
}
