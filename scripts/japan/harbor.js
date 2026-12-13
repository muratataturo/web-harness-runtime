import * as T from "three";
import { loadSurfaces } from "../neighborhood/surfaces.js";
import { lens } from "../neighborhood/lens.js";
import { basin } from "./basin.js";
import { quays } from "./quays.js";
import { metres, panoramaURL } from "./promenade.js";
const $ = (id) => document.getElementById(id);
const clamp = T.MathUtils.clamp;
const rad = Math.PI;
const names = [
  "尾道駅",
  "尾道本通り商店街",
  "千光寺への坂道",
  "千光寺公園",
  "尾道市立美術館",
];
async function distant(world, data) {
  const map = new T.Texture(new Image());
  map.image.src = data.photo;
  await map.image.decode();
  map.needsUpdate = true;
  map.colorSpace = T.SRGBColorSpace;
  const blob = new Blob([
    Uint8Array.from(atob(data.dem), (c) => c.charCodeAt(0)),
  ]);
  const h = new Int16Array(
    await new Response(
      blob.stream().pipeThrough(new DecompressionStream("gzip")),
    ).arrayBuffer(),
  );
  const geo = new T.PlaneGeometry(1, 1, 255, 255);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = i % 256,
      v = Math.floor(i / 256);
    const x = u * 32 - 3072,
      z = v * 32 - 4096;
    const inside = x > 0 && x < 2048 && z > 0 && z < 2048;
    pos.setXYZ(i, x, inside ? -6 : h[v * 1024 + 2 * u] / 10 - 0.7, z);
  }
  world.add(
    new T.Mesh(geo, new T.MeshBasicMaterial({ map, side: T.DoubleSide })),
  );
}
async function init() {
  const canvas = $("view"),
    renderer = new T.WebGLRenderer({
      canvas,
      antialias: false,
      preserveDrawingBuffer: true,
    });
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(63, 1, 0.076, 7500);
  const draw = lens(renderer, scene, cam);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const [env, site] = await Promise.all([
    loadSurfaces(),
    basin(scene, window.harbor),
    distant(scene, window.relief),
  ]);
  site.prints = await Promise.all(
    window.prints.map(async (item) => {
      const img = new Image();
      img.src = item.src;
      await img.decode();
      const texture = new T.Texture(img);
      texture.colorSpace = T.SRGBColorSpace;
      texture.anisotropy = 8;
      texture.needsUpdate = true;
      return texture;
    }),
  );
  const { cafe, bins } = quays(scene, site);
  const { route: r, sea, img } = site;
  const hasArt = window.plan?.art !== false;
  const end = hasArt ? r.end + 20 : r.marks.展望台;
  const accent = new T.PointLight(0xffc068, 25, 14, 1.75),
    windowLight = new T.PointLight(0xffeac7, 36, 23);
  scene.add(accent, windowLight);
  const sun = new T.DirectionalLight(),
    hemi = new T.HemisphereLight();
  scene.add(sun, sun.target, hemi);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.00021;
  sun.shadow.normalBias = 0.026;
  Object.assign(sun.shadow.camera, {
    left: -34,
    right: 34,
    top: 34,
    bottom: -34,
    near: 0.1,
    far: 210,
  });
  sun.shadow.camera.updateProjectionMatrix();
  scene.environment = env.city;
  scene.background = env.sky;
  const map = $("map").getContext("2d");
  const track = $("track");
  track.max = end;
  const buttons = [];
  const stops = [
    ["駅前", 0, 0, 0],
    ["本通り", r.streetStart + 1, 0, 1],
    ["喫茶店", cafe, 4.46, 1],
    ["石段", r.marks.坂道 + 119, 0, 2],
    ["展望台", r.marks.展望台, 0, 3],
    ...(hasArt
      ? [
          ["美術館", r.end - 9, 0, 4],
          ["展示室", r.end + 11, 0, 4],
        ]
      : []),
  ];
  const pos = { s: 0, room: 0, side: 0, yaw: 0, pitch: 0 };
  const gradient = document.createElement("canvas");
  gradient.width = 1024;
  gradient.height = 512;
  const c = gradient.getContext("2d"),
    sky = c.createLinearGradient(0, 0, 0, 300);
  for (const [u, col] of [
    [0, "#14182e"],
    [0.42, "#405078"],
    [0.65, "#906986"],
    [0.78, "#f28e62"],
    [0.85, "#ffd787"],
    [1, "#aab1a9"],
  ])
    sky.addColorStop(u, col);
  c.fillStyle = sky;
  c.fillRect(0, 0, 1024, 512);
  const afterglow = new T.CanvasTexture(gradient);
  afterglow.mapping = T.EquirectangularReflectionMapping;
  afterglow.colorSpace = T.SRGBColorSpace;
  let entering = 0,
    dusk = false,
    auto = false,
    rate = 1,
    dirty = true,
    playing = false,
    air = false,
    old = performance.now(),
    drag = null;
  const keys = new Set();
  const pad = $("pad");
  let dx = 0,
    dy = 0;
  function light() {
    sun.color.set(dusk ? 0xffa354 : 0xffe2ae);
    sun.intensity = dusk ? 3.35 : 4.2;
    hemi.color.set(dusk ? 0x8190cf : 0xc3d8fe);
    hemi.groundColor.set(dusk ? 0xcd7856 : 0xffdaae);
    hemi.intensity = dusk ? 0.57 : 0.98;
    scene.background = dusk ? afterglow : env.sky;
    scene.backgroundIntensity = dusk ? 1.44 : 1.03;
    scene.environmentIntensity = dusk ? 0.21 : 0.4;
    scene.fog = new T.FogExp2(dusk ? 0xffbc94 : 0xacc8dc, 0.00054);
    sea.material.uniforms.sunset.value = +dusk;
    site.windowLight.value = +dusk;
    scene.backgroundRotation.y = dusk ? -1.9 : 0;
    $("light").textContent = dusk ? "昼景" : "夕景";
    dirty = true;
  }
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1480 / w, 1170 / h, 1.65),
    );
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.fov = w < h ? 80 : 62;
    cam.updateProjectionMatrix();
    dirty = true;
  }
  function pause() {
    entering = 0;
    auto = false;
    $("auto").textContent = "▶ 自動で歩く";
  }
  function reset() {
    pos.yaw = pos.pitch = pos.side = 0;
    air = false;
    $("air").setAttribute("aria-pressed", false);
    dirty = true;
  }
  function jump(i) {
    const [, s, room] = stops[i];
    pause();
    reset();
    Object.assign(pos, { s, room });
    if (!i) {
      pos.yaw = rad / 2;
      pos.pitch = 0.161;
    }
    if (i === 1) pos.pitch = 0.107;
    if (i === 4) {
      pos.yaw = -1.34;
      pos.pitch = -0.26;
    }
    if (i === 5) pos.pitch = 0.17;
    if (i === 6) {
      pos.pitch = 0.055;
      pos.yaw = 0.54;
    }
    if (room) {
      pos.yaw = rad / 2 - 0.158;
      pos.pitch = -0.046;
    }
  }
  for (const [i, [label]] of stops.entries()) {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => jump(i);
    buttons.push(b);
    document.querySelector("nav").append(b);
  }
  function advance(distance) {
    // Crossing the threshold is part of the same scene, including on the return.
    if (pos.room > 0) {
      const step = Math.min(distance, pos.room);
      pos.room = clamp(pos.room - step, 0, 8.27);
      distance -= step;
    }
    pos.s = clamp(pos.s + distance, 0, end);
    if (pos.s === end) pause();
    dirty = true;
  }
  $("auto").onclick = () => {
    if (auto) return pause();
    if (pos.s >= end) jump(0);
    entering = 0;
    auto = true;
    $("auto").textContent = "Ⅱ 一時停止";
  };
  $("street").onclick = pause;
  $("aim").onclick = reset;
  $("air").onclick = () => {
    air = !air;
    $("air").setAttribute("aria-pressed", air);
    dirty = true;
  };
  $("light").onclick = () => {
    dusk = !dusk;
    light();
  };
  $("speed").onclick = () => {
    rate = rate === 1 ? 4 : rate === 4 ? 12 : 1;
    $("speed").textContent = rate === 1 ? "等速" : rate + "倍速";
  };
  $("door").onclick = () => {
    pause();
    entering = pos.room > 3.67 ? -1 : 1;
  };
  $("photo").onclick = () => document.body.classList.toggle("quiet");
  track.oninput = () => {
    pause();
    reset();
    pos.s = +track.value;
    pos.room = 0;
  };
  function mini(x, z, yaw) {
    map.fillStyle = "#122d3a";
    map.fillRect(0, 0, 300, 300);
    map.globalAlpha = 0.64;
    const scale = 0.297,
      tx = 150 - x * scale,
      ty = 150 - z * scale;
    map.drawImage(img, tx, ty, 2048 * scale, 2048 * scale);
    map.globalAlpha = 1;
    map.save();
    map.translate(tx, ty);
    map.scale(scale, scale);
    map.beginPath();
    for (let s = 0; s <= end; s += 4) {
      const p = r.point(s);
      map.lineTo(p.x, p.z);
    }
    map.lineWidth = 12;
    map.strokeStyle = "#172a30";
    map.stroke();
    map.lineWidth = 6;
    map.strokeStyle = "#ffdb8b";
    map.stroke();
    map.translate(x, z);
    map.scale(1.5, 1.5);
    map.rotate(-yaw);
    map.beginPath();
    map.moveTo(0, -28);
    map.lineTo(19, 20);
    map.lineTo(0, 13);
    map.lineTo(-19, 20);
    map.closePath();
    map.lineWidth = 5;
    map.strokeStyle = "white";
    map.stroke();
    map.fillStyle = "#ed5324";
    map.fill();
    map.restore();
    map.font = "600 21px system-ui";
    map.fillStyle = "#fff";
    map.fillText("N", 142, 29);
  }
  function paint(moving) {
    const s = pos.s,
      off = s > r.end ? s - r.end : 0;
    const p = r.frame(Math.min(s, r.end), s > r.end - 6 ? 8 : 3);
    const u = pos.side - pos.room;
    const x = p.x + u * p.sin + off * p.cos,
      z = p.z + u * p.cos - off * p.sin;
    const y =
      p.y + 1.63 + (moving ? 0.033 * Math.sin((pos.s + pos.room) * 8.2) : 0);
    const yaw = p.yaw - rad / 2 + pos.yaw;
    const pitch = clamp(pos.pitch + p.slope * 0.65, -1.28, 1.35);
    cam.position.set(x, y + (air ? 83 : 0), z);
    if (air)
      cam.position.add(
        new T.Vector3(Math.sin(yaw) * 55, 0, Math.cos(yaw) * 55),
      );
    if (!air && Math.abs(s - r.marks.展望台) < 8)
      cam.position.y +=
        0.38 * T.MathUtils.smootherstep(8 - Math.abs(s - r.marks.展望台), 0, 7);
    const bar = r.frame(cafe, 3);
    accent.position.set(bar.x - bar.sin * 7, bar.y + 2.73, bar.z - bar.cos * 7);
    const art = r.frame(r.end, 8);
    windowLight.position.set(
      art.x + art.cos * 18,
      art.y + 4.53,
      art.z - art.sin * 18,
    );
    cam.rotation.set(
      air ? clamp(pos.pitch * 0.5 - 0.315, -1.25, -0.075) : pitch,
      yaw,
      0,
      "YXZ",
    );
    if (
      sun.target.position.distanceTo(cam.position) > 9 ||
      (dirty && !moving)
    ) {
      sun.target.position.copy(cam.position);
      sun.position
        .copy(cam.position)
        .add(dusk ? new T.Vector3(48, 14, 32) : new T.Vector3(39, 48, 23));
      renderer.shadowMap.needsUpdate = true;
    }
    for (const [i, g] of bins)
      g.visible =
        Math.abs(i * 72 + 36 - s) < 236 ||
        Math.hypot(r.point(i * 72).x - x, r.point(i * 72).z - z) < 170;
    const room = !air && (pos.room > 3.7 || off > 5);
    draw(room ? "inside" : "front", dusk, moving);
    const idx =
      s < r.streetStart - 10
        ? 0
        : s < r.streetEnd
          ? 1
          : s < r.marks.展望台 - 53
            ? 2
            : s < r.end - 88
              ? 3
              : 4;
    $("help").textContent =
      off > 4
        ? "架空の北斎展　作品画像 The Met, Public Domain"
        : pos.room > 1
          ? "店内の一例　↑ で通りに戻る"
          : Math.abs(s - cafe) < 3
            ? "← 左の喫茶店へ"
            : "ドラッグで見回す　↑ ↓ で道なりに移動";
    $("door").hidden = air || Math.abs(s - cafe) > 7;
    $("door").textContent = pos.room > 3.67 ? "通りへ戻る" : "喫茶店に入る";
    $("place").textContent = pos.room > 3.7 ? "本通りの喫茶店" : names[idx];
    $("alt").textContent =
      `${Math.round(s * metres).toLocaleString("ja-JP")} / ${Math.round(end * metres).toLocaleString("ja-JP")} m　　標高 約 ${Math.round(p.y)} m`;
    track.value = s;
    buttons.forEach((b, i) =>
      b.setAttribute(
        "aria-pressed",
        i === 2
          ? pos.room > 3.7
          : i === 6
            ? off > 5
            : !room && stops[i][3] === idx,
      ),
    );
    $("street").hidden = room;
    if (!room) $("street").href = panoramaURL(x, z, yaw, pitch);
    mini(x, z, yaw);
    document.body.dataset.at = String(idx);
    document.body.dataset.indoor = String(room);
    document.body.dataset.distance = s.toFixed(2);
    dirty = false;
  }
  const inputs = [
    "KeyW",
    "KeyS",
    "KeyA",
    "KeyD",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "ArrowDown",
  ];
  addEventListener("keydown", (e) => {
    if (e.code === "KeyH") $("photo").click();
    if (
      !inputs.includes(e.code) ||
      (e.target === track && e.code.startsWith("Arrow"))
    )
      return;
    e.preventDefault();
    pause();
    keys.add(e.code);
  });
  addEventListener("keyup", (e) => keys.delete(e.code));
  addEventListener("blur", () => {
    keys.clear();
    pause();
    dx = dy = 0;
  });
  pad.onpointerdown = (e) => {
    pad.setPointerCapture(e.pointerId);
    pad.onpointermove(e);
  };
  pad.onpointermove = (e) => {
    if (!pad.hasPointerCapture(e.pointerId)) return;
    pause();
    const b = pad.getBoundingClientRect(),
      x = e.clientX - b.left - b.width / 2,
      y = e.clientY - b.top - b.height / 2,
      n = Math.max(24, Math.hypot(x, y));
    dx = x / n;
    dy = -y / n;
    pad.firstChild.style.transform = `translate(${dx * 22}px,${-dy * 22}px)`;
  };
  pad.onlostpointercapture = () => {
    dx = dy = 0;
    pad.firstChild.style.transform = "";
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = [e.clientX, e.clientY];
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    pos.yaw -= (e.clientX - drag[0]) * 0.005;
    pos.pitch = clamp(pos.pitch - (e.clientY - drag[1]) * 0.005, -1.34, 1.34);
    drag = [e.clientX, e.clientY];
    dirty = true;
  };
  canvas.onlostpointercapture = () => (drag = null);
  const key = (a, b) => Number(keys.has(a) || keys.has(b));
  function step(t) {
    const dt = clamp((t - old) / 1000, 0, 0.15);
    old = t;
    const forward = auto
      ? 1
      : dy + key("KeyW", "ArrowUp") - key("KeyS", "ArrowDown");
    const side = dx + key("KeyD", "ArrowRight") - key("KeyA", "ArrowLeft");
    const moving = !!(forward || side || drag || entering);
    if (entering) {
      const weight = 1 - Math.exp(-dt * 3.6);
      pos.s += (cafe - pos.s) * weight;
      pos.side *= 1 - weight;
      pos.room = clamp(pos.room + entering * dt * 2.25, 0, 5.72);
      pos.yaw += (rad / 2 - 0.14 - pos.yaw) * weight;
      pos.pitch *= 1 - weight;
      if (pos.room === 5.72 || pos.room === 0) entering = 0;
      dirty = true;
    }
    if (forward) {
      if (!drag) {
        const smooth = Math.exp(-dt * 1.55);
        const lookout = auto
          ? 1 -
            T.MathUtils.smootherstep(Math.abs(pos.s - r.marks.展望台), 4, 30)
          : 0;
        pos.yaw = pos.yaw * smooth - 1.59 * lookout * (1 - smooth);
        pos.pitch = pos.pitch * smooth - 0.28 * lookout * (1 - smooth);
      }
      advance(dt * 1.65 * forward * (pos.room || pos.s > r.end ? 1 : rate));
    }
    if (side || forward) {
      if (Math.abs(pos.s - cafe) < 2.3 && side < 0) {
        pos.s = cafe;
        pos.room = clamp(pos.room - side * dt * 2, 0, 8.27);
      } else if (pos.room > 0)
        pos.room = clamp(pos.room - side * dt * 2, 0, 8.27);
      else {
        const w =
          pos.s > r.end + 14
            ? Math.min(15, 1.4 + (pos.s - r.end - 14) * 4)
            : pos.s > r.end - 6
              ? 1.4
              : pos.s > r.streetStart && pos.s < r.streetEnd
                ? 2.18
                : r.width(pos.s) - 0.91;
        pos.side = clamp(pos.side + side * dt * 2, -w, w);
      }
      dirty = true;
    }
    sea.material.uniforms.time.value = t * 0.001;
    if (dirty || moving !== playing) paint(moving);
    playing = moving;
    requestAnimationFrame(step);
  }
  addEventListener("resize", resize);
  resize();
  light();
  jump(window.plan?.start || 0);
  paint(false);
  $("wait").hidden = true;
  requestAnimationFrame(step);
}
init().catch((e) => {
  console.error(e);
  $("wait").textContent =
    "街を開けませんでした。WebGL 2と地形ファイルを確認してください。";
});
