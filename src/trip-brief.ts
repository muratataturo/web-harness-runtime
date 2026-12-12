import { requestedStay } from "./trip-calendar.js";
import { normalizeClocks } from "./visit-hours.js";
export function requestedTimes(query: string) {
  const m = normalizeClocks(query).match(
    /(\d\d:\d\d)\s*(?:から|〜|~|–|→|-)\s*(\d\d:\d\d)/,
  );
  if (m && m[1]! < m[2]! && m[2]! < "24:00") return [m[1]!, m[2]!];
}
/** User intent first; a suggested window is never presented as a user-specified time. */
export function fullDayIntent(query: string) {
  return /朝から夜|午前中から夜|朝.{0,6}夜まで|丸一日|(?<![〇零一二三四五六七八九十百\d月])(?:一|1)日|日帰り|day trip|full[ -]day/i.test(
    query.normalize("NFKC"),
  );
}
export function tripBrief(query: string) {
  query = query.normalize("NFKC");
  const stay = requestedStay(query);
  if (
    !stay &&
    !fullDayIntent(query) &&
    !/お出かけ|行程|旅程|旅行|観光|駅発着|遊ぶ|遊び|午後|半日|短時間|寄り道|afternoon|day out|itinerary/i.test(
      query,
    )
  )
    return undefined;
  const explicit = requestedTimes(query);
  const afternoon = /午後(?:だけ|から|の|に)|半日|昼から|afternoon/i.test(
    query,
  );
  const short =
    /寄り道|短時間|[12１２]時間(?:だけ|程度|ほど)|さくっと|サクッと/i.test(
      query,
    );
  const full = fullDayIntent(query);
  const mode = stay
    ? "multi-day"
    : explicit
      ? "custom"
      : afternoon && /午後だけ|半日|昼から|afternoon/i.test(query)
        ? "afternoon"
        : full
          ? "full-day"
          : afternoon
            ? "afternoon"
            : short
              ? "short"
              : "flexible";
  const range = stay
    ? undefined
    : explicit
      ? explicit
      : mode === "full-day"
        ? ["09:00", "20:00"]
        : mode === "afternoon"
          ? ["13:00", "17:00"]
          : mode === "short"
            ? ["14:00", "16:00"]
            : undefined;
  const span = range
    ? Number(range[1]!.split(":")[0]) * 60 +
      Number(range[1]!.split(":")[1]) -
      Number(range[0]!.split(":")[0]) * 60 -
      Number(range[0]!.split(":")[1])
    : 0;
  const meals: string[] = [];
  if (range && span >= 480 && !/食事(?:は|が)?(?:不要|なし|抜き)/.test(query)) {
    if (
      range[0]! <= "11:00" &&
      range[1]! >= "14:00" &&
      !/(昼食|ランチ)(?:は|が)?(?:不要|なし|抜き)/.test(query)
    )
      meals.push("lunch");
    if (
      range[0]! <= "17:00" &&
      range[1]! >= "19:00" &&
      !/(夕食|ディナー|晩ご飯)(?:は|が)?(?:不要|なし|抜き)/.test(query)
    )
      meals.push("dinner");
  }
  return {
    version: 1 as const,
    stay,
    mode: mode as
      "multi-day" | "custom" | "afternoon" | "short" | "full-day" | "flexible",
    timeRange: range,
    timeBasis: explicit ? ("user-specified" as const) : ("suggested" as const),
    pacing: /ゆっくり|のんびり|ちょっと|疲れ|気軽/.test(query)
      ? ("relaxed" as const)
      : /たくさん|満喫|アクティブ|充実/.test(query)
        ? ("active" as const)
        : ("balanced" as const),
    requiredMeals: meals,
    requiresStepResearch:
      !!stay ||
      ["full-day", "afternoon", "short"].includes(mode) ||
      span >= 480,
    assumptions:
      !explicit && range
        ? [
            `時刻の指定がないため${range[0]}〜${range[1]}を提案。出発地までの交通は別途。`,
          ]
        : [],
    policy: stay
      ? "日ごとに行程を分け、前夜の宿から翌朝を開始する。変更後の日付で営業と移動を再確認する。"
      : "明示時刻を優先。一日は午前の体験・昼食・午後の体験やカフェ・休憩・夕食・夜の帰路をつなぐ。午後だけや寄り道を一日へ膨らませない。移動で埋めず、体力と気分に合わせて訪問数を絞り、雨・満席・疲労の切替を用意する。",
  };
}
export function tripRhythmIssues(
  query: string,
  plan: {
    steps: {
      when: string;
      durationMinutes?: number;
      kind?: string;
      where: string;
      action: string;
    }[];
  },
) {
  const b = tripBrief(query);
  if (!b || !b.requiresStepResearch || b.stay) return [];
  const clock = (s: string) => {
    const m = s.match(/^(\d{1,2}):(\d{2})$/);
    return m ? Number(m[1]) * 60 + Number(m[2]) : -1;
  };
  const end = (s: (typeof plan.steps)[number]) =>
    clock(s.when) + (s.durationMinutes ?? 0);
  const issues: string[] = [];
  const first = plan.steps[0],
    last = plan.steps.at(-1);
  if (!first || !last) return ["過ごし方に対応した行程がありません"];
  if (
    b.timeRange &&
    (clock(first.when) !== clock(b.timeRange[0]!) ||
      end(last) !== clock(b.timeRange[1]!))
  )
    issues.push(
      `提案した${b.timeRange.join("〜")}の開始から帰路までを構成してください。短い計画を一日と呼ばないでください`,
    );
  for (const meal of b.requiredMeals)
    if (
      !plan.steps.some(
        (s) =>
          s.kind === meal &&
          (s.durationMinutes ?? 0) >= 30 &&
          clock(s.when) < (meal === "lunch" ? 15 : 21) * 60 &&
          clock(s.when) >= (meal === "lunch" ? 11 : 17) * 60,
      )
    )
      issues.push(
        `${meal === "lunch" ? "昼食" : "夕食"}を独立した滞在として確保してください`,
      );
  const meaningful = plan.steps.filter((s) =>
    ["activity", "cafe"].includes(s.kind ?? ""),
  );
  if (
    b.mode === "full-day" ||
    (b.mode === "custom" &&
      b.timeRange &&
      clock(b.timeRange[0]!) <= 10 * 60 &&
      clock(b.timeRange[1]!) >= 19 * 60)
  ) {
    if (
      !meaningful.some(
        (s) =>
          Math.min(end(s), 12 * 60) - Math.max(clock(s.when), 9 * 60) >= 30,
      )
    )
      issues.push("朝から夜の一日には午前の具体的な体験が必要です");
    if (
      !meaningful.some(
        (s) =>
          Math.min(end(s), 17 * 60) - Math.max(clock(s.when), 13 * 60) >= 30,
      )
    )
      issues.push("午後の体験・カフェの枠が必要です");
    if (
      !plan.steps.some(
        (s) =>
          end(s) >= 19 * 60 &&
          ["dinner", "evening", "return"].includes(s.kind ?? ""),
      )
    )
      issues.push("夜の過ごし方と帰路までを確保してください");
  }
  if (/駅発着|駅に戻|駅へ戻|駅解散/.test(query) && last.kind !== "return")
    issues.push("駅発着の依頼には最後に駅への帰路（return）を確保してください");
  if (!plan.steps.some((s) => s.kind === "rest" || s.kind === "cafe"))
    issues.push("疲れをためない休憩またはカフェの枠が必要です");
  if (
    b.pacing === "relaxed" &&
    ["short", "afternoon"].includes(b.mode) &&
    plan.steps.filter((s) => s.kind === "activity").length > 2
  )
    issues.push(
      "短くゆっくり過ごす依頼です。主な観光体験は2枠以内に絞ってください",
    );
  return issues;
}

export function stepSpecificityIssues(plan: {
  steps: { id: string; where: string; action: string; doneWhen: string }[];
}) {
  const weak = plan.steps.filter(
    (s) =>
      s.where.trim() === s.action.trim() ||
      /^(?:次(?:の手順|の行程|の予定|の場所)?[にへ](?:移|進)|\d+分後[、, ]*次|完了$|終了$)/.test(
        s.doneWhen.trim(),
      ),
  );
  return weak.length
    ? [
        weak.map((s) => s.id).join("、") +
          "：actionを場所の繰り返しにせず、doneWhenに到着地点や体験の具体的な完了目安を書いてください。「次の手順へ」「終了」だけでは判断できません。",
      ]
    : [];
}
