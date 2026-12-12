import type { Task, Answer } from "./types.js";
import { entityKey } from "./sources.js";
import { contentSimilarity } from "./proposals.js";
import { assertEvidenceIntegrity } from "./provenance.js";

export function varietyRequested(query: string) {
  return /独創|網羅|地域ならでは|その土地ならでは|地元ならでは|マンネリ|ひと味違|一味違|ありきたり.{0,5}(?:避け|嫌|やめ)|off the beaten path/i.test(
    query,
  );
}

export const travelResearchAdvice =
  "旅の候補を決める前に、地域のものづくり・食文化、対象日の催しや企画展、屋内の代替、歩いて発見できるものを公開資料から探す。調査範囲は許可されたURLに限る。必須の店やゆっくりしたい意向を尊重し、任意の寄り道と区別。昼食からカフェまで同じ席を長時間占める前提にしない。独創・網羅の依頼では、違う場所での体験を一つの問いでつなぐ。その土地の実物や固有の展示名を挙げ、片方で見つけたものを次の場所で試す・比べるなどの行動にする。visualArtifact.discoveriesに異なる主要体験を2件（短時間や一施設限定なら1件）、それぞれ該当stopと同一施設の引用に結ぶ。ideaは現地での具体的な動作、whyNowはこの場所や季節ならではの理由、fitは前後とのつながり、fallbackは実行できない時の切替を記載。発想はoriginal-idea、日付のある公式催事はofficial-event。確認できない場合は創作せず不足を明記。";

function venue(url?: string) {
  if (!url) return;
  try {
    const key = entityKey(url);
    // Separate pages on an unknown site are not proof of separate venues.
    return key?.startsWith("generic:") ? "site:" + new URL(url).hostname : key;
  } catch {
    return;
  }
}

/** Structural proxies for variety. Never claim that a reader found an idea original. */
export function reviewTripVariety(task: Task, answer: Answer) {
  const plan = answer.actionPlan;
  const duration =
    plan?.steps.reduce((n, s) => n + (s.durationMinutes ?? 0), 0) ?? 0;
  const limited =
    /(?:一|1|１)(?:つの)?施設(?:だけ|限定|に絞)|一館(?:だけ|限定)|同じ施設内|館内だけ|一か所だけ|一箇所だけ|移動なし/.test(
      task.query,
    );
  const minimum = duration >= 180 && !limited ? 2 : 1;
  const issues: string[] = [];
  const visits = new Set<string>();
  const dwell = new Map<string, number>();
  let net = 0;
  for (const s of plan?.steps ?? []) {
    if (
      !["activity", "evening", "lunch", "cafe", "breakfast", "dinner"].includes(
        s.kind ?? "",
      )
    )
      continue;
    const key = venue(s.venueUrl);
    if (!key) continue;
    const minutes = s.durationMinutes ?? 0;
    net += minutes;
    dwell.set(key, (dwell.get(key) ?? 0) + minutes);
    if (["activity", "evening"].includes(s.kind ?? "") && minutes >= 15)
      visits.add(key);
  }
  if (duration >= 480 && !limited && visits.size < 2)
    issues.push(
      "同じ施設での滞在を分割しても訪問先は増えません。別の施設で地域の体験を調べ、移動時間を確保してください",
    );
  const artifact = answer.visualArtifact;
  const ideas =
    artifact?.kind === "journey-map" ? (artifact.discoveries ?? []) : [];
  const seen = new Set<string>(),
    accepted: string[] = [];
  for (const d of ideas) {
    const stop =
      artifact?.kind === "journey-map"
        ? artifact.stops.find((x) => x.id === d.anchorId)
        : undefined;
    const step = plan?.steps.find((s) => s.id === stop?.primaryStepId);
    const key = venue(step?.venueUrl);
    if (
      !step ||
      !key ||
      ["move", "wait", "return", "rest"].includes(step.kind ?? "") ||
      !d.evidenceIds.some((id) => {
        try {
          return (
            entityKey(assertEvidenceIntegrity(task, id).url) ===
            entityKey(step.venueUrl!)
          );
        } catch {
          return false;
        }
      })
    )
      continue;
    if (
      d.idea.trim().length < 12 ||
      /^(?:ここで|現地で|二人で|ゆっくり|じっくり|周辺を|景色を|写真を|思い出の|記念に|散策して|楽しむ|見る|撮る|撮影する|満喫する|休憩する|[。 、])+$/u.test(
        d.idea,
      ) ||
      [d.whyNow, d.fit, d.fallback].some((t) => t.trim().length < 6) ||
      accepted.some((t) => contentSimilarity(t, d.idea) > 0.72)
    )
      continue;
    if (!seen.has(key)) {
      seen.add(key);
      accepted.push(d.idea);
    }
  }
  if (seen.size < minimum)
    issues.push(
      `出典と結び付いた異なる場所の独自体験は${seen.size}件。discoveriesに${minimum}件必要。実体験のprimaryStepIdと同じ施設を引用し、場所ごとに別の動作・理由・前後のつながり・代替を提案してください`,
    );
  const maxShare = net ? Math.max(0, ...dwell.values()) / net : 0;
  const warnings =
    duration >= 480 && !limited && maxShare > 0.55
      ? [
          "正味滞在の過半が同じ施設です。近くの異なる体験と比べて選択理由を示してください",
        ]
      : [];
  return {
    issues,
    warnings,
    distinctActivities: visits.size,
    groundedIdeas: seen.size,
    maxShare,
  };
}
