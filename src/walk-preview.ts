import type { ActionPlan } from "./answer-plan.js";
import { visitDate } from "./overnights.js";

// Match a named visit, never a search query, an optional branch or a transfer.
// No scripts, geometry or URLs are accepted from the itinerary.
const areas = [
  ["lake", /弁天島海浜公園/],
  ["east", /東山動植物園|東山動物園|東山植物園/],
  ["art", /名古屋市(?:美術館|科学館)|FUJIなごや科学館/i],
  ["osu", /大須観音|大須商店街|大須仁王門通|大須東仁王門通|珈琲ぶりこ/],
] as const;
export function walkPreview(plan: ActionPlan) {
  const seen = new Set<string>();
  return plan.steps.flatMap((s, index) => {
    if (
      !s.evidenceIds.length ||
      s.locationStatus !== "evidence-linked" ||
      ["move", "return", "wait"].includes(s.kind ?? "") ||
      /→/.test(s.where)
    )
      return [];
    const key = areas.find(([, r]) => r.test(s.where.normalize("NFKC")))?.[0];
    if (!key || seen.has(key)) return [];
    seen.add(key);
    return [
      {
        key,
        index,
        day: s.day ?? 1,
        date: visitDate(plan, s.id) ?? plan.verification?.date,
        step: {
          start: s.when,
          title: s.where,
          detail: s.action + "。" + s.how,
        },
      },
    ];
  });
}
