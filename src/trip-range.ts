type Location = { lat: number; lon: number };
type Visit = { label: string; point?: Location; minutes: number };

// Measure how far the traveler actually goes for an experience. Detours, a
// rail interchange or ten subdivisions of a walk cannot inflate this number.
export function straightLineMeters(a: Location, b: Location) {
  const rad = Math.PI / 180,
    dlat = (b.lat - a.lat) * rad,
    dlon = (b.lon - a.lon) * rad;
  const h =
    Math.sin(dlat / 2) ** 2 +
    Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dlon / 2) ** 2;
  return (
    6371008.8 *
    2 *
    Math.atan2(Math.sqrt(Math.min(1, h)), Math.sqrt(Math.max(0, 1 - h)))
  );
}
export function rangeIntent(query: string) {
  const text = query
    .normalize("NFKC")
    .replace(/(?:駅周辺|近場)だけでなく/g, "");
  if (
    /駅周辺(?:のみ|限定|だけ)|遠出(?:は|を)?(?:不要|なし|しない|避け)|行動範囲を広げ(?:ない|ず)|移動なし|館内だけ|近場(?:のみ|限定|だけ)/.test(
      text,
    )
  )
    return "local";
  if (
    /(?:行動|移動|探索|観光)範囲.{0,6}(?:広|拡)|遠出|広域|足を(?:伸|延)ば|郊外まで|駅周辺を離れ/.test(
      text,
    )
  )
    return "expand";
  return "compare";
}
export function measureTripRange(
  origin: Location | undefined,
  visits: Visit[],
  travelMinutes: number,
) {
  let farthest: string | undefined, radiusMeters: number | undefined;
  let visitMinutes = 0,
    unlocated = 0;
  for (const v of visits) {
    if (v.minutes <= 0) continue;
    visitMinutes += v.minutes;
    if (!origin || !v.point) {
      unlocated++;
      continue;
    }
    const distance = Math.round(straightLineMeters(origin, v.point));
    if (radiusMeters === undefined || distance > radiusMeters) {
      radiusMeters = distance;
      farthest = v.label;
    }
  }
  return { radiusMeters, farthest, travelMinutes, visitMinutes, unlocated };
}

// Pareto alternatives: prefer the farther experience only when the user
// explicitly wants it. Never treat the length of a detour as a benefit.
export function rangeChoices<
  T extends {
    radiusMeters?: number;
    travelMinutes: number;
    price: number;
    visitMinutes: number;
  },
>(options: T[], budget: number) {
  const pool = options.filter(
    (o) =>
      o.radiusMeters !== undefined && o.price <= budget && o.visitMinutes > 0,
  );
  const front = pool.filter(
    (o) =>
      !pool.some(
        (other) =>
          other.radiusMeters! >= o.radiusMeters! &&
          other.travelMinutes <= o.travelMinutes &&
          other.price <= o.price &&
          other.visitMinutes >= o.visitMinutes &&
          (other.radiusMeters! > o.radiusMeters! ||
            other.travelMinutes < o.travelMinutes ||
            other.price < o.price ||
            other.visitMinutes > o.visitMinutes),
      ),
  );
  const local = [...pool].sort(
    (a, b) =>
      a.radiusMeters! - b.radiusMeters! || a.travelMinutes - b.travelMinutes,
  )[0];
  const wide = front
    .filter((o) => o.radiusMeters! > (local?.radiusMeters ?? 0))
    .sort(
      (a, b) =>
        b.radiusMeters! - a.radiusMeters! || a.travelMinutes - b.travelMinutes,
    );
  return { local, wide };
}

export const rangeAdvice =
  "候補の探索範囲を先に駅前で固定しない。徒歩圏、隣の街区、電車・バス一本の郊外で、それぞれそこまで行く動機を探す。駅近限定・移動手段・必須地点・時間枠を優先。出発地から体験地点までの最大直線距離、往復の待ち込み時間、正味滞在、二人なら二人分の往復運賃を比較。複数の候補があるならstage_plan前にcompare_trip_rangesで比較し、超過・次便未確認を再調査する。距離自体を目的にしない。広域希望なら実際の遠方の体験を主案にし、近場案に戻す判断時刻も示す。journeyStateの出発地と体験地点は根拠付き座標を付ける。交通は平日・土休日・臨時運休、乗り場、帰路の次便を往復別に調査し、帰路のhowに次便または撤退時刻と手段を明記。便が未確認なら時刻を捏造せず仮定を区別。";
