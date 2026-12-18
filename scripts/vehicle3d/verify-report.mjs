import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { mkdir, writeFile, readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { chromium } from "@playwright/test";
import { createHash } from "node:crypto";

const report = resolve(process.argv[2] || "docs/vehicle3d/index.html");
const out = resolve(process.argv[3] || ".runtime/vehicle3d/report-qa");
await mkdir(out, { recursive: true });
const errors = [],
  requests = [];
const browser = await chromium.launch({
  headless: true,
  executablePath: [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/usr/bin/chromium",
  ].find(existsSync),
  args: [
    "--use-gl=angle",
    "--use-angle=swiftshader",
    "--enable-unsafe-swiftshader",
  ],
});
try {
  const page = await browser.newPage({
    viewport: { width: 1280, height: 900 },
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("request", (request) => {
    if (/^https?:/.test(request.url())) requests.push(request.url());
  });
  await page.goto(pathToFileURL(report).href);
  const result = JSON.parse(
    await readFile(resolve("docs/vehicle3d/result.json"), "utf8"),
  );
  const expected = `${result.final_test.baseline.mean_iou.toFixed(3)} → ${result.final_test.reconstructed.mean_iou.toFixed(3)}`;
  assert.equal(
    await page.getByText(expected, { exact: true }).count(),
    1,
    "Headline must use final test, not selection scores",
  );
  await page.waitForFunction(() =>
    [...document.images].every((i) => i.complete),
  );
  assert.equal(
    await page
      .locator("img")
      .evaluateAll((images) => images.every((i) => i.naturalWidth > 0)),
    true,
  );
  const mesh = await page.locator("#mesh").textContent();
  assert.ok(JSON.parse(mesh).count > 1000);
  const canvas = page.locator("canvas");
  await canvas.scrollIntoViewIfNeeded();
  const before = await canvas.screenshot();
  const box = await canvas.boundingBox();
  await page.mouse.move(box.x + box.width * 0.4, box.y + box.height * 0.5);
  await page.mouse.down();
  await page.mouse.move(box.x + box.width * 0.65, box.y + box.height * 0.6, {
    steps: 8,
  });
  await page.mouse.up();
  assert.notDeepEqual(
    before,
    await canvas.screenshot(),
    "Real mesh must rotate",
  );
  assert.equal(
    await canvas.evaluate((c) => c.getContext("webgl").getError()),
    0,
  );
  await page.getByRole("button", { name: "視点を戻す" }).click();
  await page.screenshot({
    path: `${out}/desktop.jpg`,
    fullPage: true,
    type: "jpeg",
    quality: 75,
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({
    path: `${out}/mobile.jpg`,
    fullPage: true,
    type: "jpeg",
    quality: 75,
  });
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
    true,
  );
  assert.deepEqual(errors, []);
  assert.deepEqual(requests, [], "Report must work offline");
  const imageMetrics = JSON.parse(
    await readFile(resolve("docs/vehicle3d/image-metrics.json"), "utf8"),
  );
  assert.equal(imageMetrics.primary_metric, "reference_roi PSNR + SSIM");
  assert.equal(result.deliverable_accepted, false);
  await page.goto(
    pathToFileURL(resolve("docs/vehicle3d/image-audit.html")).href,
  );
  await page.waitForFunction(() =>
    [...document.images].every((i) => i.complete && i.naturalWidth > 0),
  );
  const input = imageMetrics.variants.delivered.input_target_fit.reference_roi;
  assert.ok(
    (await page.locator("body").innerText()).includes(
      `PSNR ${input.psnr_db.toFixed(2)} dB / SSIM ${input.ssim.toFixed(3)}`,
    ),
  );
  const score = imageMetrics.variants.delivered.aggregate.reference_roi;
  assert.ok(
    (await page.locator("body").innerText()).includes(
      score.pooled_psnr_db.toFixed(2),
    ),
  );
  assert.ok(
    (await page.locator("body").innerText()).includes(
      score.mean_ssim.toFixed(3),
    ),
  );
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
    true,
  );
  await page.screenshot({
    path: `${out}/image-audit-mobile.jpg`,
    fullPage: true,
    type: "jpeg",
    quality: 75,
  });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.screenshot({
    path: `${out}/image-audit-desktop.jpg`,
    fullPage: true,
    type: "jpeg",
    quality: 75,
  });
  assert.deepEqual(errors, []);
  assert.deepEqual(requests, []);
  const refinement = JSON.parse(
    await readFile(resolve("docs/vehicle3d/refinement-metrics.json"), "utf8"),
  );
  assert.equal(refinement.target.ssim, 0.95);
  assert.equal(refinement.target.psnr_db, 21);
  assert.equal(refinement.input_is_training_supervision, true);
  const stereo = JSON.parse(
    await readFile(resolve("docs/vehicle3d/refinement-stereo.json"), "utf8"),
  );
  const showcase = JSON.parse(
    await readFile(resolve("docs/vehicle3d/refinement-showcase.json"), "utf8"),
  );
  assert.equal(showcase.independent_test, false);
  assert.deepEqual(showcase.target, refinement.target);
  assert.equal(showcase.rows.length, 37);
  assert.equal(Object.keys(showcase.review_margins).length, 37);
  for (const edges of Object.values(showcase.review_margins)) {
    assert.equal(edges.length, 4);
    assert.ok(edges.every((v) => Number.isFinite(v) && v >= 0.099 && v < 1));
  }
  assert.equal(refinement.derived_projectors, 12);
  assert.equal(refinement.review_cameras, 37);
  const meets = (psnr, ssim) =>
    (psnr === null || psnr >= refinement.target.psnr_db) &&
    ssim >= refinement.target.ssim;
  const fixed = refinement.blind_test.reference_roi;
  assert.deepEqual(
    refinement.rows.map((r) => r.frame),
    ["input", ...refinement.blind_test_frames],
  );
  for (const r of [...refinement.rows, ...stereo.rows]) {
    const m = r.metrics.reference_roi;
    assert.equal(r.passed, meets(m.psnr_db, m.ssim));
  }
  const scores = refinement.rows.slice(1).map((r) => r.metrics.reference_roi);
  assert.equal(
    refinement.psnr_passing,
    scores.filter(
      (s) => s.psnr_db === null || s.psnr_db >= refinement.target.psnr_db,
    ).length,
  );
  assert.equal(
    refinement.ssim_passing,
    scores.filter((s) => s.ssim >= refinement.target.ssim).length,
  );
  const missed = refinement.rows.slice(1).filter((r) => !r.passed);
  assert.equal(refinement.views_passing, 12 - missed.length);
  assert.deepEqual(
    refinement.failed_frames,
    missed.map((r) => r.frame),
  );
  assert.deepEqual(
    stereo.rows.map((r) => r.frame),
    refinement.blind_test_frames,
  );
  for (const r of stereo.rows) {
    assert.ok(
      r.source_frames.every((n) => refinement.training_frames.includes(n)),
    );
  }
  const pre = stereo.aggregate.reference_roi;
  assert.equal(
    stereo.target_met,
    stereo.views_passing === 12 && meets(pre.pooled_psnr_db, pre.mean_ssim),
  );
  assert.equal(
    refinement.input_target_met,
    meets(refinement.input.psnr_db, refinement.input.ssim),
  );
  assert.equal(
    refinement.blind_target_met,
    missed.length === 0 && meets(fixed.pooled_psnr_db, fixed.mean_ssim),
  );
  assert.equal(
    refinement.accepted,
    refinement.input_target_met && refinement.blind_target_met,
  );
  assert.equal(
    stereo.views_passing,
    stereo.rows.filter((row) =>
      meets(row.metrics.reference_roi.psnr_db, row.metrics.reference_roi.ssim),
    ).length,
  );
  const rigBytes = await readFile(resolve("docs/vehicle3d/component-rig.json"));
  const rig = JSON.parse(rigBytes.toString("utf8"));
  const rigHash = createHash("sha256").update(rigBytes).digest("hex");
  const sourceHashes = new Map();
  for (const row of stereo.rows) {
    assert.equal(row.rig_sha256, rigHash);
    row.source_frames.forEach((frame, i) =>
      sourceHashes.set(frame, row.source_sha256[i]),
    );
  }
  assert.equal(rig.training_frames.length, 20);
  assert.equal(new Set(rig.training_frames).size, 20);
  assert.deepEqual(
    rig.training_sha256,
    rig.training_frames.map((frame) => {
      assert.ok(refinement.training_frames.includes(frame));
      return sourceHashes.get(frame);
    }),
  );
  assert.equal(rig.wheel_errors_px.length, 20);
  for (const pair of rig.wheel_errors_px) {
    assert.equal(pair.length, 2);
    assert.ok(pair.every((x) => Number.isFinite(x) && x >= 0 && x < 5));
  }
  const fullSize = stereo.rows.flatMap((r) => r.high_res_sha256);
  assert.equal(new Set(fullSize).size, 24);
  const trainingHashes = new Map(
    stereo.rows.flatMap((row) =>
      row.high_res_sha256.map((hash, index) => [
        row.source_frames[index],
        hash,
      ]),
    ),
  );
  const fit = rig.orbit_fit;
  assert.deepEqual(fit.training_frames, refinement.training_frames);
  assert.deepEqual(
    Object.keys(fit.elevation_deg).map(Number),
    refinement.training_frames,
  );
  assert.deepEqual(
    fit.high_res_sha256,
    fit.training_frames.map((frame) => trainingHashes.get(frame)),
  );
  assert.deepEqual(
    fit.training_sha256,
    fit.training_frames.map((frame) => sourceHashes.get(frame)),
  );
  assert.ok(fit.median_after_px <= fit.median_before_px);
  assert.ok(fit.matches > 0 && fit.wheel_errors_px.flat().length === 40);
  const bundle = rig.bundle;
  assert.deepEqual(bundle.training_frames, refinement.training_frames);
  assert.equal(bundle.device, "CPU");
  assert.equal(bundle.turning_pose, true);
  assert.match(bundle.shadow_sha256, /^[a-f0-9]{64}$/);
  assert.ok(bundle.displacement_median_m > 0 && bundle.displacement_median_m <= bundle.displacement_max_m);
  assert.ok(bundle.points > 0 && bundle.observations >= 3 * bundle.points);
  assert.ok(
    bundle.objective.every(
      (cost, i) =>
        Number.isFinite(cost) && (i === 0 || cost < bundle.objective[i - 1]),
    ),
  );
  assert.equal(Object.keys(bundle.rims).length, 4);
  for (const rim of Object.values(bundle.rims)) {
    assert.equal(rim.offset_m.length, 26);
    assert.ok(rim.frames.every((frame) => trainingHashes.has(frame)));
  }
  const control = JSON.parse(
    await readFile(resolve("docs/vehicle3d/refinement-control.json"), "utf8"),
  );
  assert.equal(control.rows.length, refinement.rows.length);
  for (const [index, row] of control.rows.entries()) {
    const main = refinement.rows[index];
    assert.equal(row.frame, main.frame);
    assert.equal(row.source_sha256, main.source_sha256);
    assert.deepEqual(
      row.metrics.reference_roi_xyxy,
      main.metrics.reference_roi_xyxy,
    );
  }
  const baked = JSON.parse(
    await readFile(resolve("docs/vehicle3d/refinement-baked.json"), "utf8"),
  );
  assert.equal(baked.rows.length, 12);
  const refinementReceipt = JSON.parse(
    await readFile(resolve("docs/vehicle3d/refinement-receipt.json"), "utf8"),
  );
  assert.equal(
    baked.model_sha256,
    refinementReceipt.generated_files["bodywork.blend"].sha256,
  );
  for (const [index, row] of baked.rows.entries()) {
    const main = refinement.rows[index + 1];
    assert.equal(row.frame, main.frame);
    assert.equal(row.source_sha256, main.source_sha256);
    assert.deepEqual(
      row.metrics.reference_roi_xyxy,
      main.metrics.reference_roi_xyxy,
    );
    assert.equal(
      row.passed,
      meets(row.metrics.reference_roi.psnr_db, row.metrics.reference_roi.ssim),
    );
  }
  assert.equal(baked.views_passing, baked.rows.filter((r) => r.passed).length);
  const trial = stereo.rows.map((row) => row.prior.reference_roi.ssim);
  assert.ok(
    Math.abs(trial.reduce((a, b) => a + b) / 12 - stereo.prior.mean_ssim) <
      1e-10,
  );
  for (const row of stereo.rows) {
    assert.match(row.surface_sha256, /^[0-9a-f]{64}$/);
    assert.equal(row.prior.sha256, row.base_sha256);
    assert.match(row.prior_surface_sha256, /^[0-9a-f]{64}$/);
    assert.equal(row.high_res_sha256.length, 2);
    const tracks = [-2, -1, 1, 2].map(
      (offset) => ((row.frame + offset + 35) % 36) + 1,
    );
    if (row.frame === 12 || row.frame === 30) tracks.push(row.frame + 4);
    assert.deepEqual(row.track_frames, tracks);
    assert.ok(tracks.every((frame) => frame % 3 && trainingHashes.has(frame)));
    assert.deepEqual(
      row.track_sha256,
      tracks.map((frame) => trainingHashes.get(frame)),
    );
    assert.deepEqual(row.source_frames.slice(0, 2), [
      row.frame - 1,
      (row.frame % 36) + 1,
    ]);
    assert.ok(row.high_res_sha256.every((h) => /^[0-9a-f]{64}$/.test(h)));
  }
  assert.deepEqual(stereo.test_frames, refinement.blind_test_frames);
  assert.deepEqual(
    refinement.blind_test_frames,
    Array.from({ length: 12 }, (_, i) => (i + 1) * 3),
  );
  await page.goto(
    pathToFileURL(resolve("docs/vehicle3d/photometric-refinement.html")).href,
  );
  await page.waitForFunction(() =>
    [...document.images].every((i) => i.complete && i.naturalWidth > 0),
  );
  await page.locator("details summary").click();
  assert.equal(await page.locator("details tr").count(), 38);
  assert.equal(await page.locator(".showcase img").count(), 4);
  assert.equal(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth + 1,
    ),
    true,
  );
  await page.locator("details summary").click();
  for (const row of stereo.rows) {
    const label = String(row.frame).padStart(2, "0");
    await page.locator('button[data-frame="' + label + '"]').click();
    const selected = page.locator(".example:visible");
    assert.equal(await selected.count(), 1);
    assert.equal(await selected.getAttribute("id"), "view-" + label);
    assert.equal(await selected.locator("img").count(), 9);
    const fixedScore = baked.rows.find((v) => v.frame === row.frame).metrics.reference_roi;
    assert.ok((await selected.innerText()).includes(
      fixedScore.psnr_db.toFixed(2) + " dB / " + fixedScore.ssim.toFixed(3),
    ));
    const region = row.metrics.reference_roi;
    assert.ok(
      (await selected.innerText()).includes(
        region.psnr_db.toFixed(2) + " dB / " + region.ssim.toFixed(3),
      ),
    );
  }
  await page.getByRole("button", { name: "元画像" }).click();
  assert.equal(await page.locator(".example:visible img").count(), 3);
  await page.locator('button[data-frame="18"]').click();
  const body = await page.locator("body").innerText();
  for (const value of [
    stereo.aggregate.reference_roi.pooled_psnr_db.toFixed(2),
    stereo.aggregate.reference_roi.mean_ssim.toFixed(3),
    refinement.input.psnr_db.toFixed(2),
    refinement.input.ssim.toFixed(3),
    refinement.blind_test.reference_roi.pooled_psnr_db.toFixed(2),
    refinement.blind_test.reference_roi.mean_ssim.toFixed(3),
  ]) {
    assert.ok(body.includes(value), `Refinement report missing ${value}`);
  }
  for (const [label, width, height] of [
    ["desktop", 1280, 900],
    ["mobile", 390, 844],
  ]) {
    await page.setViewportSize({ width, height });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth + 1,
      ),
      true,
    );
    await page.screenshot({
      path: `${out}/refinement-${label}.jpg`,
      fullPage: true,
      type: "jpeg",
      quality: 75,
    });
  }
  assert.deepEqual(errors, []);
  const panelScores = JSON.parse(
    await readFile(resolve("docs/vehicle3d/refinement-panels.json"), "utf8"),
  );
  await page.locator('a[href="photometric-panels.html"]').click();
  await page.waitForFunction(() =>
    [...document.images].every((i) => i.complete && i.naturalWidth > 0),
  );
  assert.equal(await page.locator("article img").count(), 3 * Object.keys(panelScores).length);
  assert.equal(panelScores.receding.frame, 12);
  assert.equal(panelScores.sill.frame, 6);
  const {floor_fit: floor, cabin_fit: cabin} = bundle;
  assert.equal(floor.trials.length, 30);
  assert.equal(cabin.trials.length, 4);
  for (const fit of [floor, cabin]) {
    assert.ok(fit.trials.every(t => Number.isFinite(t.mae) && t.mae >= 0));
    const limit = Math.min(...fit.trials.map(t => t.mae)) + (fit === cabin ? 1 : 0);
    assert.deepEqual(fit.selected, fit.trials.find(t => t.mae <= limit));
  }
  assert.equal(floor.z_m, -floor.selected.height_mm * 0.001);
  assert.ok((await page.locator("#fit").innerText()).includes(floor.selected.height_mm + " mm"));
  for (const key of ["panorama", "dashboard", "hatch"]) assert.equal(panelScores[key].frame, 21);
  const depthViews = await page.locator("#depth li").allInnerTexts();
  assert.deepEqual(depthViews.map(t => t.split("　")[0]),
    ["3番 ← 学習写真2・4番", "6番 ← 学習写真5・7番", "21番 ← 学習写真20・22番", "24番 ← 学習写真23・25番",
      "27番 ← 学習写真26・28番", "30番 ← 学習写真29・31番", "36番 ← 学習写真35・1番"]);
  assert.equal(depthViews.filter(t => t.includes("フロントガラス")).length, 3);
  const detail = bundle.detail_fit;
  assert.equal(detail.device, "cpu");
  assert.deepEqual(detail.validation_targets, bundle.training_frames.filter((_, i) => i % 4 === 0));
  assert.equal(detail.losses.length, 17);
  assert.ok(detail.losses.every(Number.isFinite));
  const minimum = Math.min(...detail.losses);
  assert.ok(minimum < detail.baseline);
  assert.equal(detail.best_step, 1 + 100 * detail.losses.indexOf(minimum));
  assert.ok((await page.locator("#fit").innerText()).includes(detail.best_step + " 回目"));
  const plates = bundle.plate_fit;
  assert.ok(plates.accepted && plates.changed_vertices > 0);
  for (const plane of [plates.front, plates.rear]) {
    assert.ok(plane.accepted && plane.frames.length >= 5);
    assert.ok(plane.frames.every(i => bundle.training_frames.includes(i)));
    assert.ok(plane.omitted_corner_median_px < 2 && plane.omitted_corner_max_px < 4);
  }
  assert.ok((await page.locator("#fit").innerText()).includes(plates.changed_vertices + "頂点"));
  assert.equal(panelScores.frontplate.frame, 33);
  assert.equal(panelScores.backplate.frame, 12);
  assert.equal(depthViews.filter(t => t.includes("屋根")).length, 1);
  assert.match(depthViews[2], /屋根/);
  assert.equal(panelScores.eaves.frame, 33);
  assert.equal(panelScores.reartrim.frame, 15);
  const grazing = await page.locator("#grazing li").allInnerTexts();
  assert.equal(grazing.length, 4);
  assert.deepEqual(grazing.map(t => t.split("　")[0]),
    ["12番 ← 学習写真16番", "15番 ← 学習写真13番", "30番 ← 学習写真34番", "33番 ← 学習写真31番"]);
  assert.equal(grazing.filter(t => t.includes("屋根の縁")).length, 1);
  assert.equal(panelScores.housing.frame, 30);
  assert.equal(panelScores.frontwheel.frame, 30);
  assert.equal(panelScores.othermirror.frame, 33);
  assert.equal(panelScores.gap.frame, 30);
  assert.equal(panelScores.frontcorner.frame, 6);
  assert.equal(panelScores.rearcorner.frame, 3);
  assert.equal(panelScores.hoodline.frame, 21);
  assert.equal(panelScores.roofline.frame, 33);
  const gap = bundle.gap_fit;
  assert.equal(panelScores.reargap.frame, 12);
  assert.equal(gap.accepted, true);
  assert.equal(new Set(gap.frames).size, gap.frames.length);
  assert.ok(gap.frames.length >= 4 && gap.frames.every(i => bundle.training_frames.includes(i)));
  const [baselineGap, validatedGap] = [gap.baseline_mae_px, gap.validation_mae_px].map(values => {
    assert.equal(values.length, gap.frames.length);
    assert.ok(values.every(v => Number.isFinite(v) && v >= 0));
    return values.reduce((a, b) => a + b, 0) / values.length;
  });
  assert.ok(validatedGap < baselineGap);
  assert.ok((await page.locator("#fit").innerText()).includes(validatedGap.toFixed(2)));
  const aperture = bundle.aperture_fit;
  assert.equal(panelScores.opening.frame, 6);
  assert.equal(panelScores.rightglass.frame, 24);
  assert.equal(panelScores.leftglass.frame, 3);
  assert.equal(new Set(aperture.frames).size, 10);
  assert.ok(aperture.frames.every(frame => bundle.training_frames.includes(frame)));
  assert.ok(aperture.frames.includes(aperture.mirror_source));
  assert.equal(aperture.parameters.length, 16);
  assert.ok(aperture.parameters.every(Number.isFinite));
  await page.locator(".apertures summary").click();
  assert.equal(await page.locator(".maps img:visible").count(), 4);
  const [beforeFit, afterFit] = aperture.validation_mae;
  assert.ok([beforeFit, afterFit].every(x => x >= 0 && x <= 1));
  assert.equal(aperture.accepted, afterFit < beforeFit);
  assert.ok((await page.locator("#fit").innerText()).includes(afterFit.toFixed(4)));
  const colour = bundle.colour_fit;
  assert.equal(colour.training_body_psnr_db.length, 11);
  assert.ok(colour.training_body_psnr_db.every(Number.isFinite));
  if (colour.geometry_retry) {
    const retry = colour.retry_training_body_psnr_db;
    assert.equal(retry.length, 11);
    assert.equal(colour.accepted, retry.at(-1) > colour.training_body_psnr_db.at(-1));
    assert.ok((await page.locator("#fit").innerText()).includes(retry.at(-1).toFixed(2)));
  }
  for (const [key, metrics] of Object.entries(panelScores)) {
    const card = await page.locator("article." + key).innerText();
    assert.ok(card.includes(metrics.projected.toFixed(4)));
    assert.ok(card.includes(metrics.fixed.toFixed(4)));
  }
  for (const [view, width] of [["21", 375], ["33", 1280]]) {
    await page.setViewportSize({width, height: 900});
    await page.selectOption("select", view);
    const native = await page.locator("canvas").evaluate((el) => el.toDataURL());
    await page.locator("#inside").press("Home");
    assert.notEqual(await page.locator("canvas").evaluate((el) => el.toDataURL()), native);
    await page.locator("button").click();
    assert.equal(await page.locator("canvas").evaluate((el) => el.toDataURL()), native);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(requests, [], "Refinement must work offline");
  const receipt = JSON.parse(
    await readFile(resolve("docs/vehicle3d/receipt.json"), "utf8"),
  );
  assert.equal(receipt.physicalAccuracyCertified, false);
  for (const [name, expected] of Object.entries(receipt.sourceFiles)) {
    assert.equal(
      createHash("sha256")
        .update(await readFile(resolve(name)))
        .digest("hex"),
      expected,
      `Source changed after publication: ${name}`,
    );
  }
  for (const [name, expected] of Object.entries(receipt.reviewFiles)) {
    assert.equal(
      createHash("sha256")
        .update(await readFile(resolve("docs/vehicle3d", name)))
        .digest("hex"),
      expected.sha256,
      `Review artifact changed: ${name}`,
    );
  }
  await writeFile(
    `${out}/checks.json`,
    JSON.stringify(
      {
        status: "passed",
        offline: true,
        meshRotates: true,
        desktop: true,
        mobile: true,
        actualRenderImageMetrics: true,
        photometricRefinement: true,
        errors,
      },
      null,
      2,
    ),
  );
  console.log(
    "Vehicle3D report: offline images, real mesh rotation, desktop/mobile passed",
  );
} finally {
  await browser.close();
}
