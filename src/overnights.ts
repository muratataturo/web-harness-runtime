import { Type } from "@sinclair/typebox";
import type { ActionPlan } from "./answer-plan.js";
import { requestedStay, datesForStay, shiftDate } from "./trip-calendar.js";
const iso = Type.String({ pattern: "^\\d{4}-\\d{2}-\\d{2}$" });
const label = Type.String({ minLength: 1, maxLength: 120 });
export const overnightSchema = Type.Array(
  Type.Object(
    {
      day: Type.Integer({ minimum: 1, maximum: 30 }),
      placeId: label,
      costItemId: label,
    },
    { additionalProperties: false },
  ),
  { minItems: 1, maxItems: 30 },
);
const dayChoices = Type.Array(
  Type.Array(
    Type.Object(
      {
        id: label,
        label,
        closedWeekdays: Type.Optional(
          Type.Array(Type.Integer({ minimum: 0, maximum: 6 }), {
            maxItems: 7,
          }),
        ),
        closedDates: Type.Optional(Type.Array(iso, { maxItems: 62 })),
        onlyDates: Type.Optional(Type.Array(iso, { maxItems: 62 })),
        from: Type.Optional(iso),
        until: Type.Optional(iso),
      },
      { additionalProperties: false },
    ),
    { minItems: 1, maxItems: 12 },
  ),
  { minItems: 2, maxItems: 31 },
);
export const dateComparisonSchema = Type.Object(
  {
    before: iso,
    after: iso,
    days: dayChoices,
    afterDays: Type.Optional(dayChoices),
  },
  { additionalProperties: false },
);
export function stayIssues(query: string, plan: ActionPlan) {
  const spec = requestedStay(query);
  if (!spec)
    return plan.overnights ||
      plan.startDate ||
      plan.steps.some((s) => s.day !== undefined)
      ? ["複数日の指定がないため日付で時刻検査を分割できません"]
      : [];
  if (spec.problems.length) return spec.problems;
  const issues: string[] = [];
  if (!plan.startDate)
    issues.push(
      "出発日startDateを指定してください。未定なら仮日と明記し、確定日と区別してください",
    );
  else {
    try {
      datesForStay(plan.startDate, spec.nights);
    } catch {
      issues.push("出発日が不正です");
    }
    if (
      spec.startDate
        ? plan.startDate !== spec.startDate
        : spec.monthDay && !plan.startDate.endsWith("-" + spec.monthDay)
    )
      issues.push("出発日が変更後の日付と一致しません");
  }
  if (
    plan.steps.some(
      (s, i) =>
        !s.day || s.day > spec.days || s.day < (plan.steps[i - 1]?.day ?? 1),
    )
  )
    issues.push("全手順に1から日付順にdayを付けてください");
  const nights = plan.overnights ?? [];
  if (
    nights.length !== spec.nights ||
    new Set(nights.map((n) => n.costItemId)).size !== spec.nights
  )
    issues.push("泊数分の宿と重複しない各泊の費用項目が必要です");
  const state = plan.journeyState;
  for (let day = 1; day <= spec.days; day++) {
    const steps = plan.steps.filter((s) => s.day === day);
    if (
      !steps.length ||
      !steps.some(
        (s) =>
          s.kind === "activity" ||
          s.kind === "evening" ||
          s.kind === "move" ||
          s.kind === "return",
      )
    )
      issues.push(day + "日目の行程がありません");
    const start = steps[0]?.when,
      end = steps.at(-1);
    if (start && end) {
      const minutes = (s: string) =>
        Number(s.split(":")[0]) * 60 + Number(s.split(":")[1]);
      for (const [meal, from, to] of [
        ["lunch", 11, 14],
        ["dinner", 17, 19],
      ] as const)
        if (
          minutes(start) <= from * 60 &&
          minutes(end.when) + (end.durationMinutes ?? 0) >= to * 60 &&
          !steps.some((s) => s.kind === meal) &&
          !/食事(?:は)?(?:不要|なし)/.test(query)
        )
          issues.push(
            day +
              "日目の" +
              (meal === "lunch" ? "昼食" : "夕食") +
              "を確保してください",
          );
    }
    if (day === spec.days) continue;
    const night = nights.find((n) => n.day === day);
    const place = state?.places.find((p) => p.id === night?.placeId);
    const next = plan.steps.find((s) => s.day === day + 1);
    const arrive =
      state?.legs.find((l) => l.stepId === end?.id)?.toPlaceId ??
      state?.stays.find((s) => s.stepIds.includes(end?.id ?? ""))?.placeId;
    const leave =
      state?.legs.find((l) => l.stepId === next?.id)?.fromPlaceId ??
      state?.stays.find((s) => s.stepIds.includes(next?.id ?? ""))?.placeId;
    if (!night || !place || arrive !== place.id || leave !== place.id)
      issues.push(day + "泊目の宿を当日の終点・翌朝の出発地点に揃えてください");
    if (
      !night ||
      !plan.budget?.items.some((i) => i.id === night.costItemId) ||
      !end?.costItemIds.includes(night.costItemId)
    )
      issues.push(day + "泊目の宿代を到着手順と旅行全体の予算に含めてください");
  }
  return issues;
}
export function visitDate(plan: ActionPlan, stepId: string) {
  const day = plan.steps.find((s) => s.id === stepId)?.day;
  if (day && plan.startDate)
    try {
      return shiftDate(plan.startDate, day - 1);
    } catch {
      return undefined;
    }
}
