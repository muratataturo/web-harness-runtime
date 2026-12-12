// Calendar arithmetic uses date-only civil days, independent of browser timezone.
export function shiftDate(start: string, offset: number) {
  if (!/^\d{4}-\d\d-\d\d$/.test(start) || !Number.isSafeInteger(offset))
    throw Error("日付はYYYY-MM-DDで指定してください");
  const day = new Date(start + "T00:00:00Z");
  if (
    !Number.isFinite(day.getTime()) ||
    day.toISOString().slice(0, 10) !== start
  )
    throw Error("存在しない日付です");
  day.setUTCDate(day.getUTCDate() + offset);
  return day.toISOString().slice(0, 10);
}
export function datesForStay(start: string, nights: number) {
  if (!Number.isInteger(nights) || nights < 1 || nights > 30)
    throw Error("宿泊数は1〜30泊で指定してください");
  return Array.from({ length: nights + 1 }, (_, index) =>
    shiftDate(start, index),
  );
}
export function requestedStay(query: string) {
  const text = query
    .normalize("NFKC")
    .replace(/([一二三四五六七八九])(?=\s*(?:泊|日(?:間)?))/g, (_, n) =>
      String("〇一二三四五六七八九".indexOf(n)),
    );
  const stays = [...text.matchAll(/(\d+)\s*泊(?:\s*(\d+)\s*日)?/g)];
  const m = stays.filter((m) => m[2]).at(-1) ?? stays.at(-1);
  if (!m?.[2] && !/旅行|旅程|行程|観光|日程|旅プラン|泊する旅/.test(text))
    return undefined;
  if (!m || Number(m[1]) === 0) return undefined;
  const nights = Number(m[1]);
  const days = m[2] ? Number(m[2]) : nights + 1;
  const matches = [
    ...text.matchAll(
      /(?:(20\d{2})[年/.-])?(\d{1,2})[月/.-](\d{1,2})日?(?!\d|泊)/g,
    ),
  ];
  const change = /変更|ずら|→/.test(text);
  // 「12/18〜12/20を12/19〜12/21に変更」では最後の範囲の初日を使う。
  const starts = [];
  for (let i = 0; i < matches.length; i++) {
    const d = matches[i]!,
      next = matches[i + 1];
    starts.push(d);
    if (!next) continue;
    const connector = text.slice(d.index + d[0].length, next.index).trim();
    const replacement =
      change &&
      connector === "から" &&
      /^(?:発|出発|に変更|へ変更|にずら)/.test(
        text.slice(next.index + next[0].length),
      );
    if (!replacement && /^(?:〜|~|−|–|-|から)$/.test(connector)) i++;
  }
  const start = change ? starts.at(-1) : matches[0];
  const year = start?.[1] ?? matches[0]?.[1];
  const monthDay = start
    ? [start[2]!.padStart(2, "0"), start[3]!.padStart(2, "0")].join("-")
    : undefined;
  const startDate = year && monthDay ? year + "-" + monthDay : undefined;
  const problems: string[] = [];
  if (nights > 30 || days !== nights + 1)
    problems.push(
      "宿泊数と日数の対応を確認してください（1〜30泊、日数は泊数＋1）",
    );
  let dates: string[] | undefined;
  if (!problems.length && startDate)
    try {
      dates = datesForStay(startDate, nights);
    } catch {
      problems.push("出発日がカレンダーに存在しません");
    }
  return { nights, days, monthDay, startDate, dates, problems };
}
export interface DayOption {
  id: string;
  label: string;
  closedWeekdays?: number[];
  closedDates?: string[];
  onlyDates?: string[];
  from?: string;
  until?: string;
}
export function exclusion(option: DayOption, date: string) {
  const weekday = new Date(shiftDate(date, 0)).getUTCDay();
  if (option.closedDates?.includes(date)) return "休業日";
  if (option.closedWeekdays?.includes(weekday))
    return "日月火水木金土"[weekday] + "曜休業";
  if (option.onlyDates && !option.onlyDates.includes(date)) return "開催日外";
  if (
    (option.from && date < option.from) ||
    (option.until && date > option.until)
  )
    return "確認期間外";
  return undefined;
}
// Assign each experience once. An earlier fallback cannot steal a later
// day's only possible experience. With equal coverage preserve day priorities.
export function allocateDays(start: string, choices: DayOption[][]) {
  const dates = datesForStay(start, choices.length - 1);
  for (const option of choices.flat()) {
    for (const d of [
      ...(option.closedDates ?? []),
      ...(option.onlyDates ?? []),
      option.from,
      option.until,
    ])
      if (d !== undefined) shiftDate(d, 0);
    if (option.from && option.until && option.from > option.until)
      throw Error("確認期間の開始日と終了日が逆です");
  }
  const assigned = new Map<string, number>(),
    selected: (DayOption | undefined)[] = Array(choices.length).fill(undefined);
  const lists = choices.map((options, i) =>
    options.filter((o) => !exclusion(o, dates[i]!)),
  );
  function place(i: number, used: Set<string>): boolean {
    const options = lists[i]!;
    for (const o of [
      ...options.filter((x) => !assigned.has(x.id)),
      ...options.filter((x) => assigned.has(x.id)),
    ]) {
      if (used.has(o.id)) continue;
      used.add(o.id);
      const previous = assigned.get(o.id);
      if (previous === undefined || place(previous, used)) {
        assigned.set(o.id, i);
        selected[i] = o;
        return true;
      }
    }
    return false;
  }
  for (let i = 0; i < dates.length; i++) place(i, new Set());
  return dates.map((date, i) => {
    const first = choices[i]![0],
      option = selected[i];
    return {
      day: i + 1,
      date,
      id: option?.id,
      label: option?.label,
      reason: !option
        ? "利用できる代替がありません"
        : first && first.id !== option.id
          ? first.label + "：" + (exclusion(first, date) ?? "別日に配置")
          : undefined,
    };
  });
}
export function compareDates(
  before: string,
  after: string,
  days: DayOption[][],
  afterDays: DayOption[][] = days,
) {
  const original = allocateDays(before, days);
  const changed = allocateDays(after, afterDays);
  return {
    original,
    changed,
    switched: (original.length > changed.length ? original : changed)
      .filter(
        (_, i) =>
          original[i]?.id !== changed[i]?.id || !original[i] || !changed[i],
      )
      .map((d) => d.day),
    removed: original.filter(
      (d) => d.id && !changed.some((c) => c.id === d.id),
    ),
    added: changed.filter((d) => d.id && !original.some((c) => c.id === d.id)),
    moved: changed.flatMap((d) => {
      const prev = original.find((c) => d.id && d.id === c.id);
      return prev && prev.day !== d.day
        ? [{ id: d.id, from: prev.day, to: d.day, date: d.date }]
        : [];
    }),
    note: "候補の営業条件に基づいた再配置案です。変更後の交通・宿泊・食事・料金・臨時変更を日別に再確認してください。",
  };
}
