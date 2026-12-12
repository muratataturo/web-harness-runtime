import { Type, type Static } from "@sinclair/typebox";
import { rangeChoices, rangeIntent } from "./trip-range.js";
import { specificityContract } from "./answer-plan.js";

const minutes = Type.Integer({ minimum: 0, maximum: 1440 });
export const rangeComparisonSchema = Type.Object(
  {
    options: Type.Array(
      Type.Object(
        {
          label: Type.String({ minLength: 1, maxLength: 120 }),
          reason: Type.String({ minLength: 4, maxLength: 300 }),
          mode: Type.Union([
            Type.Literal("walk"),
            Type.Literal("transit"),
            Type.Literal("car"),
          ]),
          radiusMeters: Type.Integer({ minimum: 0, maximum: 1000000 }),
          price: Type.Integer({ minimum: 0, maximum: 100000000 }),
          travelMinutes: minutes,
          visitMinutes: minutes,
          otherMinutes: minutes,
          missedServiceDelay: Type.Optional(minutes),
        },
        { additionalProperties: false },
      ),
      { minItems: 2, maxItems: 8 },
    ),
  },
  { additionalProperties: false },
);
type Options = Static<typeof rangeComparisonSchema>["options"];
function time(s: string) {
  const [hh, mm] = s.split(":");
  return Number(hh) * 60 + Number(mm);
}
/** Planning only. No evidence or finalization status can be assigned by this comparison. */
export function compareDraftRanges(query: string, options: Options) {
  const { ceilingYen, timeRange } = specificityContract(query);
  const span = timeRange
    ? time(timeRange[1]!) - time(timeRange[0]!)
    : undefined;
  const intent = rangeIntent(query);
  const minRadius = Math.min(...options.map((o) => o.radiusMeters));
  const assessed = options.map((o) => {
    const spare =
      span === undefined
        ? undefined
        : span - o.travelMinutes - o.visitMinutes - o.otherMinutes;
    const blockers: string[] = [];
    if (intent === "local" && o.radiusMeters > minRadius)
      blockers.push("近場限定");
    if (!o.visitMinutes || (!o.travelMinutes && o.radiusMeters > 0))
      blockers.push("滞在・移動時間を再見積");
    if (ceilingYen !== undefined && o.price > ceilingYen)
      blockers.push("総予算超過");
    if (
      /徒歩(?:のみ|だけ|限定)|交通機関(?:は|を)?使わず/.test(query) &&
      o.mode !== "walk"
    )
      blockers.push("徒歩限定");
    if (/車なし|車は使わない|車不可/.test(query) && o.mode === "car")
      blockers.push("車不可");
    if (spare !== undefined && spare < 0) blockers.push("時間枠超過");
    if (o.mode === "transit") {
      if (!o.missedServiceDelay) blockers.push("帰路の次便を調査");
      else if (spare !== undefined && spare < o.missedServiceDelay)
        blockers.push("一本逃すと時間枠超過");
    }
    return { ...o, spare, blockers };
  });
  const choices = rangeChoices(
    assessed.filter((o) => !o.blockers.length),
    ceilingYen ?? Infinity,
  );
  return {
    basis:
      "候補の概算比較。実際の便・運賃・施設・経路は未検証。採用案をstage_planで再検査する。",
    intent,
    span,
    ceilingYen,
    assessed,
    nearby: choices.local?.label,
    alternatives: intent === "local" ? [] : choices.wide.map((o) => o.label),
    recommendation:
      intent === "expand"
        ? (choices.wide[0] ?? choices.local)?.label
        : intent === "local"
          ? choices.local?.label
          : undefined,
  };
}
