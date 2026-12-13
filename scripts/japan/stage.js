import { relief } from "./relief.js";
import * as T from "three";
import { loadSurfaces } from "../neighborhood/surfaces.js";
import { lens } from "../neighborhood/lens.js";
import { scenery } from "./scenery.js";
const $ = (id) => document.getElementById(id);
const stop = window.sceneStop,
  canvas = $("world");
async function init() {
  const env = await loadSurfaces(),
    renderer = new T.WebGLRenderer({
      canvas,
      preserveDrawingBuffer: true,
      antialias: true,
    });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(62, 1, 0.035, 490);
  const draw = lens(renderer, scene, cam);
  scene.environment = env.city;
  const sun = new T.DirectionalLight(),
    hemi = new T.HemisphereLight(0xfffaf1, 0xe5b792, 0.9),
    lamp = new T.PointLight(0xffdcad, 12, 15);
  scene.add(sun, sun.target, hemi, lamp);
  sun.castShadow = true;
  sun.shadow.bias = -0.00012;
  sun.shadow.normalBias = 0.022;
  sun.shadow.mapSize.set(1536, 1536);
  const assets = new Set();
  const duskSky = new T.CanvasTexture(document.createElement("canvas"));
  duskSky.image.width = 512;
  duskSky.image.height = 256;
  const ctx = duskSky.image.getContext("2d"),
    gr = ctx.createLinearGradient(0, 0, 0, 256);
  for (const [p, c] of [
    [0, "#18254d"],
    [0.35, "#7f86bc"],
    [0.5, "#ffb577"],
    [1, "#967063"],
  ])
    gr.addColorStop(p, c);
  ctx.fillStyle = gr;
  ctx.fillRect(0, 0, 512, 256);
  duskSky.mapping = T.EquirectangularReflectionMapping;
  duskSky.colorSpace = T.SRGBColorSpace;
  duskSky.needsUpdate = true;
  let terrain;
  let model,
    inside,
    dusk = stop?.slot === "夕方",
    pose,
    dirty = true,
    live = false;
  function render(moving = false) {
    cam.position.set(pose.x, pose.y, pose.z);
    cam.rotation.set(pose.pitch, pose.yaw, 0, "YXZ");
    draw(inside ? "inside" : "front", dusk, moving);
    dirty = false;
  }
  function resize() {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    cam.aspect = w / h;
    cam.fov = cam.aspect < 0.85 ? 85 : 62;
    cam.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    dirty = true;
  }
  function light() {
    scene.background = dusk ? duskSky : env.sky;
    scene.backgroundIntensity = 1.15;
    scene.environmentIntensity = inside ? 0.44 : dusk ? 0.24 : 0.54;
    scene.fog = new T.FogExp2(
      dusk ? 0xe9ae92 : 0xc2d5dd,
      terrain ? 0.00052 : inside ? 0.014 : 0.007,
    );
    hemi.intensity = inside ? 0.85 : dusk ? 0.4 : 0.93;
    hemi.color.set(dusk ? 0xabc5ff : 0xfffefa);
    sun.intensity = dusk ? 1.88 : 3.38;
    sun.color.set(dusk ? 0xffa961 : 0xffe6c1);
    sun.position.set(
      inside ? 3 : 24,
      inside ? 9 : dusk ? 11 : 23,
      inside ? -9 : 18,
    );
    const rad = inside ? 12 : 28;
    Object.assign(sun.shadow.camera, {
      near: 0.1,
      far: 200,
      left: -rad,
      right: rad,
      top: rad,
      bottom: -rad,
    });
    sun.shadow.camera.updateProjectionMatrix();
    lamp.position.set(0, inside ? 2.43 : 3, inside ? 1 : 3);
    lamp.intensity = inside ? 14 : dusk ? 16 : 3;
    renderer.shadowMap.needsUpdate = true;
    dirty = true;
  }
  function jump(i) {
    pose = { ...model.views[i] };
    if (!model.clear(pose.x, pose.z)) {
      outer: for (let d = 0.05; d < 3; d += 0.05)
        for (let j = 0; j < 18; j++) {
          const x = pose.x + d * Math.sin(j * 0.35),
            z = pose.z + d * Math.cos(j * 0.35);
          if (model.clear(x, z)) {
            pose.x = x;
            pose.z = z;
            break outer;
          }
        }
    }
    document
      .querySelectorAll("[data-view]")
      .forEach((b) => b.setAttribute("aria-pressed", +b.dataset.view === i));
    dirty = true;
  }
  async function build(spec, room) {
    if (model) {
      scene.remove(model.root);
      model.root.traverse((o) => {
        if (!o.isMesh) return;
        assets.add(o.geometry);
        assets.add(o.material);
        if (o === terrain || o.material.map?.isCanvasTexture)
          assets.add(o.material.map);
        if (o.isInstancedMesh) assets.add(o);
      });
      for (const item of assets) item.dispose();
      assets.clear();
    }
    inside = room;
    terrain =
      spec.relief != null ? await relief(spec.data || window.relief) : null;
    cam.far = terrain ? 15000 : 490;
    cam.updateProjectionMatrix();
    model = scenery(spec, inside);
    if (terrain) model.root.add(terrain);
    scene.add(model.root);
    $("outside").setAttribute("aria-pressed", !inside);
    $("inside").setAttribute("aria-pressed", inside);
    const footer = document.querySelector("footer");
    footer.replaceChildren();
    for (const [i, v] of model.views.entries()) {
      const btn = document.createElement("button");
      btn.dataset.view = i;
      btn.textContent = v.title;
      btn.onclick = () => jump(i);
      footer.append(btn);
    }
    light();
    jump(0);
    document.body.dataset.mode = room ? "inside" : "outside";
  }
  resize();
  if (!stop) {
    document.body.classList.add("preview");
    window.preview = async (spec, room) => {
      await build(spec, room);
      render();
      return canvas.toDataURL("image/webp", 0.78);
    };
    return;
  }
  const [front, back] = stop.label.split("・");
  $("outside").textContent = front;
  $("inside").textContent = back + "へ";
  $("inside").hidden = !stop.inside;
  $("note").textContent = stop.inside
    ? "イメージ模型　実際の外装・間取りとは異なります"
    : "イメージ模型　地形や景観は演出です";
  if (stop.item)
    $("note").textContent =
      "内外装の例　掲載物件・店舗そのものの再現ではありません";
  $("source").hidden = !stop.ref;
  if (stop.ref) {
    $("source").href = stop.ref;
    $("source").textContent = stop.motif + " ↗";
  }
  if (dusk) $("time").textContent = "昼へ";
  $("time").onclick = () => {
    dusk = !dusk;
    $("time").textContent = dusk ? "昼へ" : "夕暮れへ";
    light();
  };
  $("outside").onclick = () => build(stop, false);
  $("inside").onclick = () => build(stop, true);
  await build(stop, !!stop.startInside);
  if (terrain)
    $("note").textContent =
      "地形・空中写真　国土地理院（加工）／ 視点と展望台は推定";
  render();
  $("loading").hidden = true;
  addEventListener("resize", resize);
  const keys = new Set();
  let dx = 0,
    dy = 0;
  const pad = $("pad");
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId);
    pad.onpointermove(e);
  };
  pad.onpointermove = (e) => {
    if (!pad.hasPointerCapture(e.pointerId)) return;
    const bounds = pad.getBoundingClientRect(),
      x = e.clientX - bounds.left - bounds.width / 2,
      y = e.clientY - bounds.top - bounds.height / 2,
      r = Math.max(30, Math.hypot(x, y));
    dx = x / r;
    dy = -y / r;
    pad.firstChild.style.transform = `translate(${dx * 28}px,${-dy * 28}px)`;
  };
  pad.onlostpointercapture = () => {
    dx = dy = 0;
    pad.firstChild.style.transform = "";
  };
  addEventListener("keydown", (e) => {
    if (
      [
        "ArrowUp",
        "ArrowDown",
        "ArrowLeft",
        "ArrowRight",
        "KeyW",
        "KeyA",
        "KeyS",
        "KeyD",
      ].includes(e.code)
    ) {
      keys.add(e.code);
      e.preventDefault();
    }
  });
  addEventListener("keyup", (e) => keys.delete(e.code));
  addEventListener("blur", () => keys.clear());
  let x, y;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    x = e.clientX;
    y = e.clientY;
  };
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    pose.yaw -= (e.clientX - x) * 0.005;
    pose.pitch = T.MathUtils.clamp(
      pose.pitch - (e.clientY - y) * 0.005,
      -1.35,
      1.35,
    );
    x = e.clientX;
    y = e.clientY;
    dirty = true;
  };
  const key = (a, b) => Number(keys.has(a) || keys.has(b));
  let now = performance.now();
  function loop(time) {
    const side = dx + key("KeyD", "ArrowRight") - key("KeyA", "ArrowLeft");
    const ahead = dy + key("KeyW", "ArrowUp") - key("KeyS", "ArrowDown");
    const moving = !!(side || ahead || canvas.hasPointerCapture?.(1));
    const step =
      (Math.min(0.1, (time - now) / 1000) * (inside ? 1.8 : 3.5)) /
      Math.max(1, Math.hypot(side, ahead));
    now = time;
    if (side || ahead) {
      const c = Math.cos(pose.yaw),
        s = Math.sin(pose.yaw);
      const u = pose.x + step * (side * c - ahead * s),
        v = pose.z - step * (ahead * c + side * s);
      if (model.clear(u, pose.z)) pose.x = u;
      if (model.clear(pose.x, v)) pose.z = v;
      if (
        model.entry &&
        Math.abs(pose.x) < 1.2 &&
        pose.z < 3.3 &&
        v < pose.z + 0.001 &&
        ahead > 0
      ) {
        keys.clear();
        dx = dy = 0;
        build(stop, true);
      }
      dirty = true;
    }
    if (dirty || live !== moving) render(moving);
    live = moving;
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);
}
init().catch((e) => {
  console.error(e);
  $("loading").textContent =
    "3Dを開けませんでした。WebGL 2に対応したブラウザで再度お試しください。";
});
