// Keep duration expressions (e.g. 24時間) separate from times of day.
const timeToken =
  /(?<!\d)(午前|午後)?[ \t]*(\d{1,2})(?::([0-5]\d)|時(?!間)(?:([0-5]?\d)分|(半))?)(?!\d)/g;
export function normalizeClocks(text: string) {
  return text
    .normalize("NFKC")
    .replace(timeToken, (all, period, h, mm, m, half) => {
      let hour = Number(h);
      if (hour > 23 || (period && hour > 12)) return all;
      if (period) hour = (hour % 12) + (period === "午後" ? 12 : 0);
      return (
        String(hour).padStart(2, "0") +
        ":" +
        String(mm ?? m ?? (half ? 30 : 0)).padStart(2, "0")
      );
    });
}

export const publicAccess =
  /(?:公園|広場|園路)(?:内|全体)?(?:は|を|が|の利用時間|の開園時間|[ \t:：]){0,6}(?:24時間(?:開放|開園|利用可能)|終日開放|常時開園)(?![^\n。]{0,30}(?:ません|ない|不可|中止|終了|休止|禁止|閉鎖|されず|せず))/;
const seat =
  /ベンチ|椅子|イス|いす|腰掛|腰かけ|ソファ|席数|客席|座席|\d+席|休憩(?:場所|所|室|スペース|コーナー|エリア)|休息所|休める|座れる|待合室|イートイン/;
export function restEvidence(terms: string[], quotes: string[]) {
  return terms.some(
    (t) =>
      seat.test(t.normalize("NFKC")) &&
      quotes.some((q) =>
        q
          .normalize("NFKC")
          .split(/[。\n]/)
          .some(
            (line) =>
              line.includes(t.normalize("NFKC")) &&
              !/ありません|ございません|利用不可|使用不可|撤去|閉鎖|利用できない|設置していない|禁止|使用中止/.test(
                line,
              ),
          ),
      ),
  );
}

function weekdayFits(prefix: string, query: string) {
  const date = query
    .normalize("NFKC")
    .match(/(\d{4})[年/-](\d{1,2})[月/-](\d{1,2})/);
  if (!date) return true;
  const day = new Date(
    Date.UTC(+date[1]!, +date[2]! - 1, +date[3]!),
  ).getUTCDay();
  const days = "日月火水木金土";
  const label = prefix
    .replace(/曜日?/g, "")
    .replace(/定休日|休館日|休業日/g, "")
    .trim();
  const group = label.match(
    /(平日|土日祝?|[日月火水木金土](?:[・,、~〜-][日月火水木金土祝])*)[\s:】）)]*$/,
  )?.[1];
  if (!group) return true;
  if (group === "平日") return day !== 0 && day !== 6;
  if (group.includes(days[day]!)) return true;
  if (group.includes("祝")) return /祝日|祝[)）]/.test(query);
  const interval = group.match(/^([日月火水木金土])[~〜-]([日月火水木金土])$/);
  if (!interval) return false;
  const a = days.indexOf(interval[1]!),
    b = days.indexOf(interval[2]!);
  return a <= b ? day >= a && day <= b : day >= a || day <= b;
}

const cutoff =
  /最終(?:受付|入館|入園|入場|入店|注文|入山)|入(?:館|場|園|店)(?:受付|締切)?(?:は|時間)?|ラストオーダー|L\.?\s*O\.?|受付終了|注文締切/i;
export function supportsHours(
  quote: string,
  opens: string,
  closes: string,
  query: string,
  lastEntry?: string,
) {
  const n = normalizeClocks(quote);
  const clocks = [...n.matchAll(/(?<!\d)\d{2}:[0-5]\d(?!\d)/g)];
  return clocks.some((start, i) => {
    const end = clocks[i + 1];
    if (
      !end ||
      start[0] !== normalizeClocks(opens) ||
      end[0] !== normalizeClocks(closes)
    )
      return false;
    const between = n.slice(start.index + 5, end.index);
    const prefix = n
      .slice(i ? clocks[i - 1]!.index + 5 : 0, start.index)
      .split(/[。;]/)
      .at(-1)!
      .trim();
    if (
      !/^[\s~〜–—→\-至:()]*(?:から|閉館(?:時間)?|閉園(?:時間)?|閉店(?:時間)?|まで)?[\s~〜–—→\-:()]*$/.test(
        between,
      ) ||
      /駐車場|駐輪場|電話受付|受付時間|最終入|ラストオーダー|L\.?O\.?$/i.test(
        prefix.split("\n").slice(-2).join(""),
      ) ||
      !weekdayFits(prefix, query)
    )
      return false;
    const after = n
      .slice(end.index + 5, clocks[i + 2]?.index)
      .split(/[。;]/)[0]!;
    if (
      /^(?:まで)?\s*(?:は|が)?(?:休業|閉鎖|休館|休園|利用不可|営業しません)/.test(
        after,
      )
    )
      return false;
    if (!lastEntry) return true;
    const entry = normalizeClocks(lastEntry);
    return (
      entry >= start[0] &&
      entry <= end[0] &&
      clocks[i + 2]?.[0] === entry &&
      cutoff.test(after)
    );
  });
}

// A menu may publish a narrower ordering window separately from venue hours.
export function mealCutoff(
  quote: string,
  opens: string,
  entry: string,
  query: string,
) {
  const text = normalizeClocks(quote);
  const times = [...text.matchAll(/\d{2}:\d{2}/g)];
  if (
    times.length !== 2 ||
    times[1]![0] !== normalizeClocks(entry) ||
    times[0]![0] !== normalizeClocks(opens)
  )
    return false;
  return (
    /(?:お食事|ランチ|ディナー|注文|メニュー)/.test(text) &&
    /^(?:\s*(?:L\.?\s*O\.?|ラストオーダー))/i.test(
      text.slice(times[1]!.index + 5),
    ) &&
    supportsHours(quote, opens, entry, query)
  );
}
