// Dimensions not stated by publishers are design estimates. Floor plan coordinates
// run from the window (z=0) to the entrance (z=depth), in metres.
const profiles = {
  100522651035: {
    width: 2.94,
    floor: 8,
    floors: 11,
    side: 1,
    finish: "sand",
    note: "洋室6.7帖。玄関から見て左にキッチンと収納、右に浴室。",
  },
  100528368342: {
    width: 2.94,
    floor: 4,
    floors: 11,
    side: -1,
    finish: "sand",
    note: "洋室6.7帖。右にキッチン、左に浴室。窓側に収納のある配置。",
  },
  100539969708: {
    width: 3.14,
    floor: 5,
    floors: 8,
    side: -1,
    finish: "slate",
    note: "玄関右の調理スペースから洋室へ。黒い窓枠と縦格子の外観。",
  },
  100537522060: {
    width: 4.9,
    floor: 34,
    floors: 58,
    side: -1,
    finish: "tower",
    note: "LD9.4帖と洋室4.9帖がバルコニーに面し、奥にキッチン2.3帖。",
  },
  100528609478: {
    width: 4.84,
    floor: 8,
    floors: 10,
    side: 1,
    finish: "brick",
    note: "LDK10.9帖に沿って洋室3.2帖と3.0帖を縦に配置。",
  },
  100540393584: {
    width: 3.13,
    floor: 4,
    floors: 10,
    side: 1,
    finish: "honey",
    note: "洋室12帖の奥行きと、右手のキッチンから窓までの距離を体感。",
  },
  100534366433: {
    width: 2.97,
    floor: 7,
    floors: 15,
    side: -1,
    finish: "slate",
    note: "窓側の洋室と奥のダイニングを引き戸で仕切る構成。",
  },
  322644: {
    sqm: 14,
    width: 2.85,
    bed: 1.4,
    finish: "blue",
    note: "ダブルの掲載例。淡いブルーの壁、ベッドスローと窓際のカーテン。",
    type: "ダブル",
  },
  302874: {
    sqm: 11,
    width: 2.45,
    bed: 1.4,
    finish: "ink",
    note: "掲載図の浴室と机を入口側に、幅140cmのベッドを窓側に配置。",
    type: "ダブル",
  },
  383360: {
    sqm: 16,
    width: 3.08,
    bed: 1.6,
    finish: "indigo",
    type: "ダブルA",
    note: "公式のベッド幅160cm、長さ203cm。シャワーと洗面を入口側に集約。",
    source: "https://www.tobuhotel.co.jp/asakusa/rooms/",
  },
  328827: {
    sqm: 14,
    width: 2.9,
    bed: 1.4,
    finish: "wine",
    type: "ダブルB",
    note: "公式の客室面積とバス・トイレ付きの仕様を参照。配色・配置は推定。",
    source: "https://www.pelican.co.jp/asakusacentralhotel/room.html",
  },
  J003340648: {
    seats: 40,
    cols: 4,
    rows: 5,
    finish: "mint",
    note: "全40席。テーブル中心のパンケーキカフェとして構成。配色・配置は推定。",
    source: "https://www.yim.co.jp/shops/detail/35",
  },
  J001284849: {
    seats: 35,
    cols: 3,
    rows: 5,
    counter: 5,
    finish: "neon",
    note: "全35席。掲載写真の赤れんが、木の天板、発光する看板とカウンターを表現。",
  },
  J002647758: {
    seats: 80,
    cols: 5,
    rows: 8,
    finish: "bakery",
    note: "全80席。明るい木目とれんがのパン売り場、窓に沿うベンチ席を表現。",
  },
  J000126595: {
    seats: 18,
    cols: 2,
    rows: 4,
    counter: 2,
    finish: "oak",
    note: "全18席。白いタイル、淡い木のテーブル、グレーのベンチ。席種の記載に差があり配分は推定。",
  },
  J000103462: {
    source: "https://www.hotpepper.jp/strJ000103462/",
    seats: 45,
    cols: 2,
    rows: 4,
    terrace: 4,
    finish: "river",
    note: "2階の店内16席とテラス4席をモデル化。席の配置は推定。",
  },
};
export function spaceFor(item, role) {
  const p = profiles[item.id];
  if (!p) return null;
  const cafe = role === "cafes",
    hotel = role === "hotels",
    home = role === "homes";
  const width = cafe ? p.cols * 2.14 + 2.2 : p.width;
  const depth = cafe ? p.rows * 1.96 + 3.8 : (home ? item.sqm : p.sqm) / width;
  const source =
    p.source ||
    (hotel ? item.url + "photo/" : cafe ? item.url + "appearance/" : item.url);
  const summary = home
    ? `${item.layout} ・ ${item.sqm}㎡ ・ ${p.floor}階 / ${p.floors}階建`
    : hotel
      ? `${p.type} ・ ${p.sqm}㎡の例`
      : `全${p.seats}席${p.terrace ? " ・ 2階の例" : ""}`;
  return {
    ...p,
    width,
    depth,
    cafe,
    hotel,
    home,
    item,
    summary,
    source,
    title: item.building || item.name,
  };
}
