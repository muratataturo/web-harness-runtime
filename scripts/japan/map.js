// All coordinates in the compact vectors are quarter metres east and south.
export function paths(ctx, lines, skip = 0) {
  ctx.beginPath();
  for (const line of lines) {
    ctx.moveTo(line[skip] / 4, line[skip + 1] / 4);
    for (let j = skip + 2; j < line.length; j += 2)
      ctx.lineTo(line[j] / 4, line[j + 1] / 4);
  }
}
export function paint(ctx, d, street = false) {
  const { half, blocks, roads, water, rail } = d;
  const w = ctx.canvas.width;
  ctx.save();
  ctx.translate(w / 2, w / 2);
  ctx.scale(w / (2 * half), w / (2 * half));
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (!street) {
    ctx.fillStyle = "#ebe6d9";
    ctx.fillRect(-half, -half, half * 2, half * 2);
    paths(ctx, water);
    ctx.fillStyle = "#73bec1";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#56a9ae";
    ctx.stroke();
  }
  const sizes = new Set(roads.map((l) => l[0]));
  for (const edge of street ? [0] : [2, 0])
    for (const size of sizes) {
      paths(
        ctx,
        roads.filter((l) => l[0] === size),
        1,
      );
      ctx.lineWidth = size + edge;
      ctx.strokeStyle = edge ? "#d5cdbb" : size >= 12 ? "#ffdaa0" : "#fffdf7";
      ctx.stroke();
    }
  if (!street) {
    paths(ctx, rail);
    ctx.strokeStyle = "#655f5c";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.setLineDash([6, 6]);
    ctx.strokeStyle = "#fff6e1";
    ctx.lineWidth = 1.7;
    ctx.stroke();
    ctx.setLineDash([]);
    for (const sturdy of [false, true]) {
      const group = blocks.filter((l) => (l[0] === 3102) === sturdy);
      ctx.translate(-2, 3);
      paths(ctx, group, 1);
      ctx.fillStyle = sturdy ? "#948f85" : "#b6b0a2";
      ctx.fill();
      ctx.translate(2, -3);
      paths(ctx, group, 1);
      ctx.fillStyle = sturdy ? "#c4b9a5" : "#d6cfc3";
      ctx.fill();
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = "#a7a297";
      ctx.stroke();
    }
  }
  ctx.restore();
}
export async function unpack(data) {
  const stream = new Blob([
    Uint8Array.from(atob(data), (c) => c.charCodeAt(0)),
  ]).stream();
  return new Response(
    stream.pipeThrough(new DecompressionStream("gzip")),
  ).json();
}
