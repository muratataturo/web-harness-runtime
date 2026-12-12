import { lens } from "./lens.js";
import { loadSurfaces } from "./surfaces.js";
import * as T from "three";
import { architect, facade } from "./architecture.js";
import { interior } from "./interior.js";
import { spaceFor } from "./spaces.js";
const $ = (s) => document.querySelector(s);
const params = new URLSearchParams((window.viewRoute ?? location).search);
const role = params.get("role"),
  city = params.get("city");
const item = window.neighborhoodFacts[city]?.[role]?.find?.(
  (x) => x.id === params.get("id"),
);
const p = item && spaceFor(item, role);
if (!p) $("#load").textContent = "この候補には建物資料がありません。";
else
  loadSurfaces()
    .then(start)
    .catch((err) => {
      $("#load").textContent = "3D表示にはWebGL 2対応のブラウザが必要です。";
      throw err;
    });
function start(env) {
  const { width: w, depth: d } = p;
  $("h1").textContent = p.title;
  $("#summary").textContent = p.summary;
  $("#note").textContent =
    p.note +
    (p.cafe
      ? " 外観は店舗区画のイメージです。"
      : p.hotel
        ? " 掲載料金の部屋とは異なる場合があります。"
        : "");
  $("#more").href = p.source;
  const canvas = $("#space"),
    renderer = new T.WebGLRenderer({
      canvas,
      antialias: true,
      preserveDrawingBuffer: true,
    });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.65));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(72, 1, 0.024, 650);
  const draw = lens(renderer, scene, cam);
  scene.environment = env.city;
  const a = architect(),
    r = interior(p, a),
    front = facade(p, a);
  a.finish();
  scene.add(r.root, front.root);
  for (const g of [r.roof, r.outside])
    g.traverse((o) => (o.castShadow = false));
  const hemi = new T.HemisphereLight(0xfff9f0, 0xe3c7ae, 1.9),
    sun = new T.DirectionalLight(0xffe4b1, 2.6);
  const lamp = new T.PointLight(0xffdbad, 7, 10, 1.7),
    entry = new T.PointLight(0xffe0b9, 5, 9, 1.7);
  scene.add(hemi, sun, sun.target, lamp, entry);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.bias = -0.00018;
  sun.shadow.normalBias = 0.014;
  renderer.shadowMap.autoUpdate = false;
  const sky = new T.CanvasTexture(
    (() => {
      const c = document.createElement("canvas");
      c.width = 8;
      c.height = 512;
      return c;
    })(),
  );
  sky.colorSpace = T.SRGBColorSpace;
  scene.background = sky;
  let approach = false,
    streetX = 0,
    streetZ = 10,
    streetYaw = 0,
    streetPitch = 0.09;
  let mode = "inside",
    x,
    z,
    yaw = 0,
    pitch = 0,
    spin = 0,
    distance = 1,
    dusk = false,
    dirty = true,
    view = 0;
  const held = new Set(),
    clamp = T.MathUtils.clamp;
  const mini = $("#mini"),
    map = mini.getContext("2d"),
    scale = Math.min(238 / w, 294 / d);
  function mapDraw() {
    const u = 146,
      v = (356 - d * scale) / 2;
    map.clearRect(0, 0, 292, 356);
    map.save();
    map.translate(u, v);
    map.scale(scale, scale);
    map.fillStyle = "#fff3dc";
    map.fillRect(-w / 2, 0, w, d);
    for (const b of r.blocks)
      if (!b.movable || r.decor.visible) {
        map.fillStyle = b.movable ? "#b79472" : "#566f70";
        map.fillRect(b.x - b.w / 2, b.z - b.d / 2, b.w, b.d);
      }
    map.fillStyle = "#0b7561";
    map.translate(x, z);
    map.rotate(-yaw);
    map.beginPath();
    map.moveTo(0, -18 / scale);
    map.lineTo(11 / scale, 9 / scale);
    map.lineTo(-11 / scale, 9 / scale);
    map.fill();
    map.restore();
    map.font = "bold 18px sans-serif";
    map.fillStyle = "white";
    map.textAlign = "center";
    map.fillText("窓", 146, 21);
    map.fillText("入口", 146, 348);
  }
  function place(u, v) {
    for (let i = 0; i < 60; i++)
      for (let j = 0; j < 24; j++) {
        const tx = u + i * 0.04 * Math.cos((j * Math.PI) / 12),
          tz = v + i * 0.04 * Math.sin((j * Math.PI) / 12);
        if (r.clear(tx, tz, r.decor.visible)) {
          x = tx;
          z = tz;
          dirty = true;
          return;
        }
      }
  }
  mini.onclick = (e) => {
    const b = mini.getBoundingClientRect();
    place(
      (((e.clientX - b.left) * 292) / b.width - 146) / scale,
      (((e.clientY - b.top) * 356) / b.height - 178) / scale + d / 2,
    );
  };
  function goto(index) {
    const [, u, v, angle, tilt] = r.views[index];
    view = index;
    place(u, v);
    yaw = angle;
    pitch = tilt;
    dirty = true;
    for (const el of document.querySelectorAll("[data-view]"))
      el.setAttribute("aria-pressed", String(+el.dataset.view === index));
  }
  function light() {
    const outer = mode === "front";
    const g = sky.image.getContext("2d"),
      gradient = g.createLinearGradient(0, 0, 0, 512);
    gradient.addColorStop(0, dusk ? "#313664" : "#75b5e1");
    gradient.addColorStop(0.6, dusk ? "#ffb584" : "#e6f2f8");
    gradient.addColorStop(1, dusk ? "#665461" : "#dce4e4");
    g.fillStyle = gradient;
    g.fillRect(0, 0, 8, 512);
    sky.needsUpdate = true;
    scene.background = dusk || mode === "plan" ? sky : env.sky;
    scene.backgroundIntensity = 1.3;
    scene.environmentIntensity = dusk ? 0.24 : outer ? 0.56 : 0.38;
    scene.fog = new T.FogExp2(
      dusk ? 0xbe8b84 : 0xd5e6ef,
      outer ? Math.min(0.0029, 0.165 / front.height) : 0.013,
    );
    hemi.intensity = dusk ? 0.49 : outer ? 0.87 : 0.96;
    hemi.color.set(dusk ? 0xa4bfff : 0xfffaf0);
    sun.intensity = dusk ? 1.64 : 3.15;
    sun.color.set(dusk ? 0xffaf6f : 0xffedd5);
    lamp.position.set(0, outer ? 2.35 : 2.24, outer ? 2 : 1.68);
    entry.position.set(0, 2.23, outer ? 4 : d - 1.76);
    lamp.intensity = entry.intensity =
      (outer ? 2 : p.cafe ? 8 : 2.2) * (dusk ? 1.8 : 1);
    sun.target.position.set(
      0,
      outer ? front.height * 0.3 : 0,
      outer ? 0 : d * 0.5,
    );
    sun.position.set(
      outer ? 29 : p.cafe ? 4.4 : 3.4,
      outer ? front.height + 12 : 5,
      outer ? 24 : dusk ? -12 : -5.2,
    );
    const rad = outer ? Math.max(16, front.height) : Math.max(7, d);
    Object.assign(sun.shadow.camera, {
      near: 0.1,
      far: 420,
      left: -rad,
      right: rad,
      top: rad,
      bottom: -rad,
    });
    sun.shadow.camera.updateProjectionMatrix();
    renderer.shadowMap.needsUpdate = true;
    dirty = true;
  }
  function setMode(next) {
    mode = next;
    approach = false;
    distance = 1;
    spin = 0;
    front.root.visible = mode === "front";
    r.root.visible = !front.root.visible;
    r.roof.visible = r.outside.visible = mode === "inside";
    for (const b of document.querySelectorAll("[data-mode]"))
      b.setAttribute("aria-pressed", b.dataset.mode === mode);
    $("#pad").hidden = mini.hidden = mode !== "inside";
    $("#furniture").hidden = !p.home || mode === "front";
    $("#help").textContent =
      mode === "inside"
        ? "ドラッグで見渡す　矢印・WASD・左のパッドで歩く　平面図を押して移動"
        : "ドラッグで回転　ホイール・＋−で拡大縮小";
    $("footer").innerHTML =
      mode === "inside"
        ? r.views
            .map(([label], i) => `<button data-view="${i}">${label}</button>`)
            .join("") + '<button id="leave">外へ</button>'
        : `<button id="minus">−</button><button id="plus">＋</button>${mode === "front" ? '<button id="door">入口へ</button>' : ""}<button id="enter">中を歩く →</button>`;
    if (mode === "inside") goto(view);
    light();
  }
  function zoom(delta) {
    distance = clamp(distance * delta, 0.48, 1.56);
    dirty = true;
  }
  document.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.mode) setMode(b.dataset.mode);
    if (b.dataset.view !== undefined) goto(+b.dataset.view);
    if (b.id === "enter") {
      view = 0;
      setMode("inside");
    }
    if (b.id === "leave") setMode("front");
    if (b.id === "door") {
      if (approach) {
        setMode("front");
        return;
      }
      approach = true;
      streetX = 0;
      streetZ = 10;
      streetYaw = 0;
      streetPitch = 0.09;
      dirty = true;
      b.textContent = "全景へ";
      $("#pad").hidden = false;
      $("#minus").hidden = $("#plus").hidden = true;
      $("#help").textContent =
        "建物に向かって歩くと中に入ります　／　ドラッグで見渡す";
    }
    if (b.id === "plus") zoom(0.78);
    if (b.id === "minus") zoom(1.25);
    if (b.id === "light") {
      dusk = !dusk;
      b.textContent = dusk ? "昼へ" : "夕方へ";
      light();
    }
    if (b.id === "furniture") {
      r.decor.visible = !r.decor.visible;
      b.textContent = r.decor.visible ? "空室で見る" : "家具を置く";
      place(x, z);
      light();
    }
  };
  canvas.onwheel = (e) => {
    if (mode !== "inside" && !approach) zoom(Math.exp(e.deltaY * 0.001));
  };
  let drag = null,
    stickX = 0,
    stickY = 0;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = e;
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.clientX,
      dy = e.clientY - drag.clientY;
    if (approach) {
      streetYaw += dx * 0.005;
      streetPitch = clamp(streetPitch + dy * 0.005, -1, 1.44);
    } else if (mode === "inside") {
      yaw += dx * 0.005;
      pitch = clamp(pitch + dy * 0.005, -1.1, 1.2);
    } else
      spin = clamp(
        spin - dx * 0.007,
        mode === "front" ? -1.25 : -Infinity,
        mode === "front" ? 1.25 : Infinity,
      );
    drag = e;
    dirty = true;
  };
  canvas.onlostpointercapture = () => (drag = null);
  const pad = $("#pad");
  const updatePad = (e) => {
    const b = pad.getBoundingClientRect();
    stickX = clamp((e.clientX - b.left - b.width / 2) / 32, -1, 1);
    stickY = clamp((e.clientY - b.top - b.height / 2) / 32, -1, 1);
    $("#pad i").style.transform =
      `translate(${stickX * 24}px,${stickY * 24}px)`;
  };
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId);
    updatePad(e);
  };
  pad.onpointermove = (e) => {
    if (pad.hasPointerCapture(e.pointerId)) updatePad(e);
  };
  pad.onlostpointercapture = () => {
    stickX = stickY = 0;
    $("#pad i").style.transform = "none";
  };
  window.onkeydown = (e) => {
    if (e.code === "KeyE" && !e.repeat) {
      view = 0;
      setMode(mode === "front" ? "inside" : "front");
    }
    if (e.code.startsWith("Arrow")) e.preventDefault();
    held.add(e.code);
  };
  window.onkeyup = (e) => held.delete(e.code);
  window.onblur = () => held.clear();
  const down = (a, b) => +(held.has(a) || held.has(b));
  function size() {
    renderer.setSize(innerWidth, innerHeight, false);
    cam.aspect = innerWidth / innerHeight;
    dirty = true;
  }
  window.onresize = size;
  size();
  goto(0);
  setMode(params.get("view") === "front" ? "front" : "inside");
  let last = performance.now();
  let reduced = false;
  function render(now) {
    // Advance at walking speed even on software WebGL. Subdivide slow frames
    // so a long frame can never skip a thin partition or an entrance.
    const dt = Math.max(0, Math.min(0.35, (now - last) / 1000));
    let moving = false;
    last = now;
    if (mode === "inside" || approach) {
      const f = down("KeyW", "ArrowUp") - down("KeyS", "ArrowDown") - stickY;
      const s = down("KeyD", "ArrowRight") - down("KeyA", "ArrowLeft") + stickX;
      if (s || f) {
        moving = true;
        const count = Math.max(1, Math.ceil(dt / 0.036));
        const speed = (1.62 * dt) / (count * Math.max(1, Math.hypot(f, s)));
        for (let step = 0; step < count; step++) {
          if (approach) {
            streetX = clamp(
              streetX +
                speed *
                  1.8 *
                  (s * Math.cos(streetYaw) - f * Math.sin(streetYaw)),
              -front.w * 0.5 - 0.7,
              front.w * 0.5 + 0.7,
            );
            streetZ = clamp(
              streetZ -
                speed *
                  1.8 *
                  (f * Math.cos(streetYaw) + s * Math.sin(streetYaw)),
              2.3,
              13,
            );
            if (streetZ < 2.45 && Math.abs(streetX) < 0.96) {
              view = 0;
              held.clear();
              stickX = stickY = 0;
              moving = false;
              setMode("inside");
              break;
            }
          } else {
            const u = x + (s * Math.cos(yaw) - f * Math.sin(yaw)) * speed,
              v = z - (f * Math.cos(yaw) + s * Math.sin(yaw)) * speed;
            if (r.clear(u, z, r.decor.visible)) x = u;
            if (r.clear(x, v, r.decor.visible)) z = v;
          }
        }
        dirty = true;
      }
    }
    const preview = moving && (reduced || dt > 0.055);
    if (preview !== reduced) {
      dirty = true;
      reduced = preview;
    }
    if (dirty) {
      cam.fov =
        mode === "inside" || approach
          ? Math.max(74, cam.aspect < 0.8 ? 91 : 74)
          : 49;
      cam.updateProjectionMatrix();
      if (mode === "inside") {
        cam.position.set(x, 1.55, z);
        cam.rotation.set(pitch, yaw, 0, "YXZ");
        mapDraw();
      } else if (approach) {
        cam.position.set(streetX, 1.56, streetZ);
        cam.rotation.set(streetPitch, streetYaw, 0, "YXZ");
      } else if (mode === "front") {
        const dist =
          distance *
          Math.max(front.height * 1.21, ((front.w + 4) * 1.23) / cam.aspect);
        cam.position.set(
          Math.sin(0.37 + spin) * dist,
          1.6 + distance * Math.min(front.height * 0.28, 11),
          7 + Math.cos(0.37 + spin) * dist,
        );
        cam.lookAt(0, 1.6 + Math.min(distance, 1) * front.height * 0.435, 0);
      } else {
        const dist =
          Math.max(d * 1.52, ((d * 0.46 + w) * 1.26) / cam.aspect) * distance;
        cam.position.set(
          Math.sin(0.45 + spin) * dist * 0.57,
          dist * 0.82,
          d / 2 + Math.cos(0.45 + spin) * dist * 0.57,
        );
        cam.lookAt(0, 0.68, d / 2);
      }
      draw(mode, dusk, reduced);
      canvas.dataset.mode = mode;
      canvas.dataset.position = (approach ? [streetX, streetZ] : [x, z])
        .map((n) => n.toFixed(2))
        .join(",");
      $("#load").hidden = true;
      dirty = false;
    }
    requestAnimationFrame(render);
  }
  render(last);
}
