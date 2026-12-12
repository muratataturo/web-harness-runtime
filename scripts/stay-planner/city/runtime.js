import * as T from "three";
import { textureReady } from "../world/textures.js";
import { traveller } from "../world/traveller.js";
import { atmosphere } from "../world/air.js";
import { clamp } from "../world/atlas.js";
import { axes, regions } from "./regions.js";
import { district } from "./district.js";
import manifest from "../../../docs/city-data/manifest.json";
const $ = (s) => document.querySelector(s),
  view = $("#view"),
  loading = $("#load"),
  map = $("#map"),
  ctx = map.getContext("2d");
const tokaiStops = [
  [
    "art",
    "白川公園",
    "NAGOYA　/　01",
    "sakae",
    -160,
    -225,
    16,
    "白川公園の広場から、科学館の銀の球体へ。",
  ],
  [
    "osu",
    "大須",
    "NAGOYA　/　02",
    "sakae",
    184,
    381,
    278,
    "東仁王門通を西へ。赤い梁の下を歩いてみよう。",
  ],
  [
    "east",
    "東山",
    "NAGOYA　/　03",
    "east",
    -124,
    -62,
    141,
    "動植物園の正門から、緑の濃い丘の方へ。",
  ],
  [
    "lake",
    "弁天島",
    "HAMAMATSU　/　04",
    "lake",
    136,
    5,
    240,
    "浜名湖を渡る風。南西の沖に立つ赤鳥居を探す。",
  ],
];
async function readDistrict(key) {
  if (window.districts) return window.districts[key];
  window.cityParts = [];
  try {
    for (let i = 0; i < manifest[key].files; i++)
      await new Promise((accept, reject) => {
        const script = document.createElement("script");
        script.onload = () => {
          script.remove();
          accept();
        };
        script.onerror = () => reject(Error("地図データを読み込めません"));
        script.src = `city-data/${key}-${i}.js`;
        document.head.append(script);
      });
    return JSON.parse(window.cityParts.join(""));
  } finally {
    delete window.cityParts;
  }
}
function error(e) {
  console.error(e);
  loading.hidden = false;
  loading.textContent =
    "街を表示できません。WebGL 2 対応のブラウザで、地図データと一緒に開いてください。";
}
export async function start({
  stops = tokaiStops,
  areas = regions,
  initial = location.hash.slice(1),
} = {}) {
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(53, 1, 0.13, 2000);
  const renderer = new T.WebGLRenderer({
    canvas: view,
    powerPreference: "high-performance",
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const small = matchMedia("(max-width:820px)").matches;
  const air = atmosphere(scene, renderer, small);
  const water = scene.children.find(
    (o) => o.geometry?.type === "PlaneGeometry",
  );
  water.scale.set(3, 3, 1);
  const shade = scene.children.find((o) => o.isDirectionalLight).shadow;
  const hero = traveller(scene),
    p = hero.root.position;
  await textureReady();
  function resize() {
    camera.aspect = view.clientWidth / view.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        1.55,
        Math.sqrt(2700000 / (view.clientWidth * view.clientHeight)),
      ),
    );
    renderer.setSize(view.clientWidth, view.clientHeight, false);
  }
  resize();
  window.addEventListener("resize", resize);
  let city,
    locationKey,
    area,
    geo,
    busy = false,
    yaw = 0,
    pitch = 0,
    range = 0,
    zoom = 0,
    tilt = 0,
    heading = 0,
    clock = 0,
    day = 0,
    walked = 0,
    t = 0,
    frame = 0,
    orbit = false,
    photo = false;
  let vx = 0,
    vz = 0,
    dx = 0,
    dy = 0;
  const keys = new Set(),
    gaze = new T.Vector3(),
    direction = new T.Vector3(),
    ray = new T.Raycaster();
  const mode = $("#mode"),
    spin = $("#orbit"),
    eye = $("#eye");
  function safe(x, z) {
    x = clamp(x, 5 - area.halfX, area.halfX - 5);
    z = clamp(z, 5 - area.halfZ, area.halfZ - 5);
    for (let r = 0; r < 160; r += 1)
      for (let i = 0; i <= r * 6; i++) {
        const a = (i / Math.max(1, r * 6)) * Math.PI * 2,
          u = x + r * Math.sin(a),
          v = z + r * Math.cos(a);
        if (city.clear(u, v)) {
          p.set(u, 1, v);
          vx = vz = 0;
          return true;
        }
      }
    return false;
  }
  function rotate(on) {
    orbit = on;
    spin.setAttribute("aria-pressed", on);
  }
  function setZoom(d) {
    zoom = d;
    tilt =
      d > 12
        ? clamp(0.37 + d * 0.00146, 0.38, 1.3)
        : d < 1
          ? 0
          : locationKey === "sakae" && p.z < 0
            ? -0.018
            : 0.065;
    mode.textContent = d > 12 ? "地上へ" : "上空へ";
    eye.setAttribute("aria-pressed", d < 1);
  }
  async function enter(stop) {
    if (busy) return;
    busy = true;
    loading.hidden = false;
    const [slug, name, place, key, x, z, bearing, desc] = stop;
    if (key !== locationKey) {
      const raw = await readDistrict(key);
      city?.dispose();
      area = areas[key];
      geo = axes(area).geo;
      city = await district(scene, key, area, raw);
      locationKey = key;
      city.show($("#fill").checked);
      water.visible = key === "lake" || !!area.water;
      if (area.water) water.scale.set(area.halfX / 650, area.halfZ / 650, 1);
      const { buildings, textured } = raw.counts;
      $("#coverage").textContent =
        `${area.name}　${area.halfX * 2} × ${area.halfZ * 2} m。建物データ ${buildings.toLocaleString("ja-JP")} 件、うち画像あり ${textured} 件。`;
      $("#credit").textContent =
        area.credit ??
        (key === "lake"
          ? "© PLATEAU 浜松市 2023・国土地理院（加工）"
          : "© PLATEAU 名古屋市 2022・Ortho 2023（加工）");
    }
    if (!safe(x, z)) throw Error("Starting point inaccessible");
    yaw = heading = hero.root.rotation.y = (-bearing * Math.PI) / 180;
    setZoom(
      key === "lake"
        ? 24
        : slug === "osu"
          ? $("#fill").checked
            ? 5
            : 155
          : 112,
    );
    if (slug === "art") tilt = 0.216;
    if (key === "lake") tilt = 0.077;
    const preset = area.views?.[slug];
    if (preset) {
      setZoom(camera.aspect < 0.8 && preset.range <= 5 ? 0 : preset.range);
      tilt = preset.tilt;
    }
    pitch = tilt;
    range = zoom;
    walked = 0;
    frame = 0;
    clock = day = preset?.hour ?? (key === "lake" ? 1 : 0);
    rotate(false);
    $("h1").textContent = name;
    $("#eyebrow").textContent = place;
    $("#hint").textContent = desc;
    for (const b of $("nav").children)
      b.setAttribute("aria-pressed", b.dataset.key === slug);
    busy = false;
  }
  for (const stop of stops) {
    const b = document.createElement("button");
    b.textContent = stop[1];
    b.dataset.key = stop[0];
    b.onclick = () => enter(stop).catch(error);
    $("nav").append(b);
  }
  mode.onclick = () => setZoom(zoom > 12 ? 5 : 155);
  eye.onclick = () => setZoom(zoom < 1 ? 5 : 0);
  spin.onclick = () => {
    if (zoom <= 12) setZoom(115);
    rotate(!orbit);
  };
  $("#time").onclick = () => (clock = (clock + 1) % 3);
  $("#fill").onchange = (e) => {
    city.show(e.target.checked);
    if (!e.target.checked && locationKey === "sakae" && p.z > 155) setZoom(155);
  };
  $("#snap").onclick = () => (photo = true);
  $("#details").onclick = () => $("dialog").showModal();
  function toggle() {
    $("#hud").hidden = !$("#hud").hidden;
    $("#restore").hidden = !$("#hud").hidden;
  }
  $("#restore").onclick = toggle;
  map.onclick = (e) => {
    if (busy) return;
    const b = map.getBoundingClientRect(),
      scale = Math.max(area.halfX, area.halfZ) * 2;
    safe(
      ((e.clientX - b.left) / b.width - 0.5) * scale,
      ((e.clientY - b.top) / b.height - 0.5) * scale,
    );
  };
  window.onkeydown = (e) => {
    if ($("dialog").open || e.metaKey || e.ctrlKey || e.altKey) return;
    keys.add(e.code);
    if (e.repeat) return;
    if (e.code === "KeyH") toggle();
    if (e.code === "KeyF") mode.click();
    if (e.code === "KeyP") photo = true;
  };
  window.onkeyup = (e) => keys.delete(e.code);
  window.onblur = () => {
    keys.clear();
    dx = dy = 0;
  };
  let drag;
  view.onpointerdown = (e) => {
    view.setPointerCapture(e.pointerId);
    drag = e;
    rotate(false);
  };
  view.onlostpointercapture = () => (drag = null);
  view.onpointermove = (e) => {
    if (!drag || drag.pointerId !== e.pointerId) return;
    yaw -= (e.clientX - drag.clientX) * 0.005;
    tilt = clamp(
      tilt + (e.clientY - drag.clientY) * 0.004,
      zoom > 12 ? (area.views ? 0 : 0.12) : area.views ? -1.45 : -0.69,
      1.48,
    );
    drag = e;
  };
  view.onwheel = (e) => {
    e.preventDefault();
    setZoom(
      clamp(
        Math.max(zoom, 4) * Math.exp(clamp(e.deltaY, -120, 120) * 0.005),
        3,
        460,
      ),
    );
  };
  const joy = $("#drive");
  joy.onpointerdown = (e) => {
    joy.setPointerCapture(e.pointerId);
    joy.onpointermove(e);
  };
  joy.onpointermove = (e) => {
    if (!joy.hasPointerCapture(e.pointerId)) return;
    const b = joy.getBoundingClientRect(),
      x = e.clientX - b.left - b.width / 2,
      y = e.clientY - b.top - b.height / 2,
      m = Math.max(32, Math.hypot(x, y));
    dx = x / m;
    dy = -y / m;
    joy.firstChild.style.transform = `translate(${32 * dx}px,${-32 * dy}px)`;
  };
  joy.onlostpointercapture = () => {
    dx = dy = 0;
    joy.firstChild.style.transform = "";
  };
  function hud() {
    const bearing =
      Math.round(((((-yaw * 180) / Math.PI) % 360) + 360) % 360) % 360;
    const [lat, lon] = geo(p.x, p.z).map((n) => n.toFixed(6));
    $("#position").textContent = `${lat}° N　${lon}° E　方位 ${bearing}°`;
    $("#street").href =
      `https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lon}&heading=${bearing}&pitch=0&fov=90`;
    $("#time").textContent = ["☀　昼", "◒　夕", "☾　夜"][clock];
    $("#stats").textContent =
      `${zoom > 12 ? "上空 " + Math.round(camera.position.y - 1) + " m" : zoom < 1 ? "一人称" : "散策"}　／　歩行 ${Math.round(walked)} m　／　${bearing}°　／　${$("#fill").checked ? "外観補完あり" : "外観補完なし"}`;
    ctx.fillStyle = "#1c3243";
    ctx.fillRect(0, 0, 400, 400);
    const s = 200 / Math.max(area.halfX, area.halfZ),
      w = area.halfX * s,
      h = area.halfZ * s;
    ctx.drawImage(city.ground.image, 200 - w, 200 - h, w * 2, h * 2);
    ctx.save();
    ctx.translate(200 + p.x * s, 200 + p.z * s);
    ctx.rotate(-yaw);
    ctx.fillStyle = "#ffe9af88";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 74, -2.12, -1.02);
    ctx.fill();
    ctx.fillStyle = "#1284ef";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "white";
    ctx.beginPath();
    ctx.moveTo(0, -24);
    ctx.lineTo(-15, 14);
    ctx.lineTo(0, 8);
    ctx.lineTo(15, 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function tick(dt) {
    if (busy || !city) return;
    t += dt;
    const ease = 1 - Math.exp(-dt * 5);
    day += (clock - day) * ease;
    air.hour(day);
    city.night.value = Math.max(0, day - 1);
    scene.fog.density = area.fog ?? (locationKey === "lake" ? 0.00135 : 0.0022);
    pitch += (tilt - pitch) * ease;
    range += (zoom - range) * ease;
    if (orbit) yaw += dt * 0.083;
    const sy = Math.sin(yaw),
      cy = Math.cos(yaw);
    const x =
      dx +
      Number(keys.has("KeyD") || keys.has("ArrowRight")) -
      Number(keys.has("KeyA") || keys.has("ArrowLeft"));
    const y =
      dy +
      Number(keys.has("KeyW") || keys.has("ArrowUp")) -
      Number(keys.has("KeyS") || keys.has("ArrowDown"));
    const flying = zoom > 12,
      pace =
        ((flying ? Math.max(16, zoom * 0.28) : 3.7) *
          (keys.has("ShiftLeft") || keys.has("ShiftRight") ? 2 : 1)) /
        Math.max(1, Math.hypot(x, y));
    vx += ((cy * x - sy * y) * pace - vx) * (1 - Math.exp(-dt * 14));
    vz += ((-sy * x - cy * y) * pace - vz) * (1 - Math.exp(-dt * 14));
    const speed = Math.hypot(vx, vz);
    if (speed > 0.12) heading = Math.atan2(-vx, -vz);
    if (flying) {
      p.x = clamp(p.x + dt * vx, 4 - area.halfX, area.halfX - 4);
      p.z = clamp(p.z + dt * vz, 4 - area.halfZ, area.halfZ - 4);
    } else {
      if (!city.clear(p.x, p.z) && !safe(p.x, p.z)) {
        setZoom(130);
        return;
      }
      const steps = Math.ceil((speed * dt) / 0.25);
      for (let j = 0; j < steps; j++) {
        const u = p.x,
          v = p.z;
        if (city.clear(u + (vx * dt) / steps, v)) p.x += (vx * dt) / steps;
        if (city.clear(p.x, v + (vz * dt) / steps)) p.z += (vz * dt) / steps;
        walked += Math.hypot(u - p.x, v - p.z);
      }
    }
    city.tick(t, p);
    hero.motion(t, dt, Math.min(8, speed), heading, false, false, 1);
    gaze.copy(p);
    gaze.y +=
      1.65 +
      (locationKey === "lake"
        ? Math.min(11, Math.max(0, range - 5) * 0.58)
        : 0);
    if (area.aimHeight)
      gaze.y += area.aimHeight * clamp((range - 12) / area.aimDistance, 0, 1);
    direction.set(sy * Math.cos(pitch), Math.sin(pitch), cy * Math.cos(pitch));
    let d = range < 0.1 ? 0 : range;
    if (!flying && d > 0) {
      ray.set(gaze, direction);
      ray.far = d;
      const hit = ray.intersectObjects(city.walls, false)[0];
      if (hit) d = Math.max(0, hit.distance - 0.32);
      d = Math.min(d, 1.36 / Math.max(0.001, -direction.y));
    }
    hero.root.visible = d > 3.2 && !flying;
    if (!flying && zoom > 1) {
      const side = camera.aspect < 0.85 ? 0.27 : 0.92;
      gaze.x += cy * side;
      gaze.z -= sy * side;
    }
    camera.position.copy(gaze).addScaledVector(direction, d);
    if (area.views) camera.position.y = Math.max(1.25, camera.position.y);
    camera.lookAt(gaze.sub(direction));
    const span = range > 12 ? Math.ceil(range * 0.84) + 40 : 32;
    if (shade.camera.right !== span) {
      Object.assign(shade.camera, {
        left: -span,
        right: span,
        top: span,
        bottom: -span,
        near: -span * 2,
        far: span * 3 + 135,
      });
      shade.camera.updateProjectionMatrix();
    }
    air.paint(camera, p, t, water.visible && frame % 2 === 0);
    if (frame % 4 === 0) hud();
    if (!frame++) loading.hidden = true;
    if (photo) {
      const link = document.createElement("a");
      link.href = view.toDataURL("image/jpeg", 0.95);
      link.download = $("h1").textContent + "-" + Date.now() + ".jpg";
      link.click();
      photo = false;
    }
  }
  await enter(stops.find((s) => s[0] === initial) ?? stops[0]);
  let prev = performance.now();
  function loop(now) {
    const dt = clamp((now - prev) * 0.001, 0.001, 0.08);
    prev = now;
    try {
      tick(dt);
      requestAnimationFrame(loop);
    } catch (e) {
      error(e);
    }
  }
  requestAnimationFrame(loop);
}
export const launch = (settings) => start(settings).catch(error);
