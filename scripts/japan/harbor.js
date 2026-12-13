import { attachLook } from "./look.js";
import { album } from "./album.js";
import { counter } from "./kissaten.js";
import { pavement } from "./pavement.js";
import { lanterns } from "./lanterns.js";
import { arcadeDetails, shopMaterials } from "./shopfront.js";
import { bookPoint, bookAddress } from "./roam.js";
import { soundscape } from "./soundscape.js";
import { upperWalk } from "./peak.js";

import { station } from "./station.js";
import { travelers } from "./travelers.js";
import * as T from "three";
import { loadSurfaces } from "../neighborhood/surfaces.js";
import { daylight, film } from "./daylight.js";
import { mirrorPass } from "./tide.js";
import { waterfront } from "./jetty.js";
import {
  stairPoint,
  fromPlaza,
  origin,
  walkable,
  moveFree,
  pierHeight,
} from "./roam.js";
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
  const hills = new T.Mesh(
    geo,
    new T.MeshBasicMaterial({ map, side: T.DoubleSide }),
  );
  hills.layers.enable(3);
  world.add(hills);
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
  const draw = film(renderer, scene, cam);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  const loader = new T.TextureLoader();
  const [env, site, shops, granite, foam] = await Promise.all([
    loadSurfaces(),
    basin(scene, window.harbor),
    shopMaterials(),
    loader.loadAsync(window.stone),
    loader.loadAsync(window.latte),
    distant(scene, window.relief),
  ]);
  for (const map of [granite, foam]) {
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
  }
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
  const mirror = pavement(renderer, scene, cam);
  shops.coat = mirror.coat;
  const firstBuilding = scene.children.length;
  const { cafe, bins, canopy } = quays(scene, site, shops, granite);
  const depot = station(scene, shops);
  const { route: r, sea, img } = site;
  const bookAt = bookAddress(r),
    commerce = arcadeDetails(scene, r, shops, bookAt);
  upperWalk(scene, r);
  const cups = counter(scene, r, cafe, foam);
  const lights = lanterns(scene, r);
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
  const sound = soundscape($("audio"));
  const citizens = travelers(scene, r),
    harbor = waterfront(scene, mirror.coat),
    sky = await daylight(env, scene),
    reflect = mirrorPass(renderer, scene, cam, sea);
  mirror.register(scene.children.slice(firstBuilding));
  const resolve = (x, z) => {
    const hit = walkable(r, site, cafe, x, z);
    return hit && hit.s <= end ? hit : null;
  };
  const volume = album(scene, r, bookAt, site.prints);
  let reading = false,
    zoom = 0;
  function magnify(active) {
    $("enlarged").hidden = !active;
    $("magnify").setAttribute("aria-pressed", String(active));
    $("magnify").textContent = active ? "見開き" : "拡大";
  }
  $("magnify").onclick = () => magnify($("enlarged").hidden);
  $("enlarged").onclick = () => magnify(false);
  function readBook(enable) {
    magnify(false);
    pause();
    keys.clear();
    dx = dy = 0;
    reading = enable;
    dirty = true;
    if (enable) document.body.classList.remove("quiet");
    $("folio").hidden = !reading;
    document.body.dataset.album = String(reading);
    if (reading) $("next").focus();
  }
  $("read").onclick = () => readBook(true);
  $("next").onclick = () => {
    volume.change(1);
    sound.action("page");
    dirty = true;
  };
  $("prev").onclick = () => {
    volume.change(-1);
    sound.action("page");
    dirty = true;
  };
  $("closeBook").onclick = () => {
    readBook(false);
    $("read").focus();
  };
  const bookCam = bookPoint(r, 0, 7.02);
  let sitting = false,
    settle = 0;
  function stand() {
    sitting = false;
    settle = 0;
    dirty = true;
  }
  $("seat").onclick = () => {
    pause();
    if (free) jump(2);
    if (air) reset();
    look.reset();
    sitting = !sitting;
    if (sitting) sound.action("cup");
    pos.side = 0;
    pos.s = cafe;
    dirty = true;
  };
  let free = null,
    stamp = 0,
    delta = 0;
  function setFree(point) {
    free = point;
    if (free) free.stride = 0;
    $("roam").setAttribute("aria-pressed", !!point);
    $("roam").textContent = point ? "道に戻る" : "自由歩行";
    dirty = true;
  }
  function port() {
    pause();
    reset();
    const spot = fromPlaza(0, 112);
    Object.assign(pos, { s: 0, room: 0, yaw: 0, pitch: -0.038 });
    setFree({
      ...spot,
      height: pierHeight(112),
      yaw: origin.yaw - Math.PI,
      port: true,
    });
  }
  function books() {
    pause();
    reset();
    Object.assign(pos, { s: bookAt, room: 0, yaw: 0.105, pitch: -0.11 });
    setFree(bookPoint(r, 0, 4.62));
  }
  $("books").onclick = () => {
    if (!free?.book) return books();
    pause();
    reset();
    pos.s = bookAt;
    pos.room = 0;
  };
  $("pier").onclick = () => {
    if (free?.port) {
      jump(0);
      return;
    }
    port();
  };
  $("spiral").onclick = () => {
    pause();
    reset();
    pos.s = r.marks.展望台;
    pos.room = 0;
    pos.pitch = -0.24;
    setFree(stairPoint(r, 0.091));
  };
  $("roam").onclick = () => {
    if (sitting || settle > 0) {
      jump(2);
      paint(false);
    }
    pause();
    if (free) {
      reset();
      pos.room = 0;
      return;
    }
    if (air) {
      air = false;
      $("air").setAttribute("aria-pressed", false);
      paint(false);
    }
    const { x, y, z } = cam.position;
    setFree({
      x,
      z,
      height: y - 1.63,
      yaw: cam.rotation.y - pos.yaw - look.yaw,
      gallery: pos.s > r.end + 5,
    });
  };
  let entering = 0,
    dusk = false,
    auto = false,
    rate = 1,
    dirty = true,
    playing = false,
    air = false,
    old = performance.now();
  let looking = false;
  const look = attachLook(canvas, {
    change: () => {
      looking = true;
    },
    blocked: () => reading,
    center: () => {
      pos.yaw = pos.pitch = 0;
    },
    stick: $("gaze"),
    meter: $("scale"),
  });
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
    sky(dusk);
    canopy.emissive.set(dusk ? 0x526ca6 : 0xfff3cb);
    canopy.emissiveIntensity = dusk ? 0.31 : 0.68;
    canopy.color.set(dusk ? 0x384f78 : 0xe9e7cd);
    scene.backgroundIntensity = dusk ? 1.44 : 1.03;
    scene.environmentIntensity = dusk ? 0.21 : 0.4;

    sea.material.uniforms.sunset.value = +dusk;
    site.windowLight.value = +dusk;
    scene.backgroundRotation.y = dusk ? -1.9 : 0;
    $("light").textContent = dusk ? "昼景" : "夕景";
    document.body.dataset.dusk = String(dusk);
    dirty = true;
  }
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2160 / w, 1620 / h, 2));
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
    look.reset();
    if (reading || zoom) {
      readBook(false);
      zoom = 0;
    }
    stand();
    setFree(null);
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
    if (i === 1) pos.pitch = 0.036;
    if (i === 4) {
      pos.yaw = -1.76;
      pos.pitch = -0.142;
    }
    if (i === 5) pos.pitch = 0.17;
    if (i === 6) {
      pos.pitch = 0.055;
      pos.yaw = 0.54;
    }
    if (room) {
      pos.yaw = rad / 2 - 0.29;
      pos.pitch = -0.115;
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
    stand();
    if (auto) return pause();
    if (free) {
      reset();
      pos.room = 0;
    }
    if (pos.s >= end) jump(0);
    entering = 0;
    auto = true;
    $("auto").textContent = "Ⅱ 一時停止";
  };
  $("street").onclick = pause;
  $("aim").onclick = () => {
    look.reset();
    pos.yaw = pos.pitch = 0;
  };
  $("air").onclick = () => {
    stand();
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
    stand();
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
    const seated = T.MathUtils.smootherstep(settle, 0, 1);
    const u = T.MathUtils.lerp(pos.side - pos.room, -5.3, seated);
    const right = seated * 1.476;
    const close = T.MathUtils.smootherstep(zoom, 0, 1);
    const fit = T.MathUtils.radToDeg(
      2 * Math.atan(Math.max(0.245, 0.405 / cam.aspect) / 0.709),
    );
    const fov = T.MathUtils.lerp(
      look.fov(
        T.MathUtils.lerp(
          innerWidth < innerHeight ? 80 : 62,
          innerWidth < innerHeight ? 66 : 38,
          seated,
        ),
      ),
      fit,
      close,
    );
    if (cam.fov !== fov) {
      cam.fov = fov;
      cam.updateProjectionMatrix();
    }
    const x = free?.x ?? p.x + u * p.sin + (off + right) * p.cos,
      z = free?.z ?? p.z + u * p.cos - (off + right) * p.sin;
    const y =
      (free?.height ?? p.y) +
      1.63 -
      0.024 * seated +
      (moving && !reduced.matches
        ? free
          ? 0.021 * Math.sin(free.stride * 6.1)
          : 0.033 * Math.sin((pos.s + pos.room) * 8.2)
        : 0);
    const yaw =
      (free?.yaw ?? p.yaw - rad / 2) + (1 - seated) * pos.yaw + look.yaw;
    const pitch = look.elevation(
      air
        ? pos.pitch * 0.5 - 0.315
        : T.MathUtils.lerp(
            clamp(pos.pitch + (free ? 0 : p.slope * 0.65), -1.28, 1.35),
            -0.515,
            seated,
          ),
    );
    cam.position.set(x, y + (air ? 83 : 0), z);
    if (air)
      cam.position.add(
        new T.Vector3(Math.sin(yaw) * 55, 0, Math.cos(yaw) * 55),
      );
    if (!free && !air && Math.abs(s - r.marks.展望台) < 8)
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
    cam.rotation.set(pitch, yaw, 0, "YXZ");
    if (close > 0) {
      cam.position.lerp(
        new T.Vector3(bookCam.x, bookCam.height + 1.722, bookCam.z),
        close,
      );
      const rotation = new T.Quaternion().setFromEuler(
        new T.Euler(-1.233, bookCam.yaw, 0, "YXZ"),
      );
      cam.quaternion.slerp(rotation, close);
    }
    if (
      sun.target.position.distanceTo(cam.position) > 9 ||
      (dirty && !moving)
    ) {
      sun.target.position.copy(cam.position);
      sun.position
        .copy(cam.position)
        .add(dusk ? new T.Vector3(9, 5, 50) : new T.Vector3(15, 38, 51));
      renderer.shadowMap.needsUpdate = true;
    }
    for (const [i, g] of bins)
      g.visible =
        Math.abs(i * 72 + 36 - s) < 236 ||
        Math.hypot(r.point(i * 72).x - x, r.point(i * 72).z - z) < 170;
    depot.visible = s < 230 || air;
    const room =
      !air && (pos.room > 3.7 || off > 5 || !!free?.station || !!free?.book);
    commerce(s, dusk, free?.book);
    if (cups(s, stamp, cam.position)) renderer.shadowMap.needsUpdate = true;
    volume.update(Math.abs(s - bookAt) < 22, delta, reduced.matches);
    accent.intensity = T.MathUtils.lerp(19, 8, seated);
    lights(stamp, s, dusk);
    citizens(stamp / 1000, cam.position);
    harbor(stamp / 1000, dusk);
    reflect(stamp, !!free?.port, (dirty || looking) && !moving);
    const wetZone = s < r.streetEnd + 5 && !air;
    mirror.render(
      stamp,
      free?.height ?? p.y,
      wetZone ? (room ? 0.39 : dusk ? 1 : 0.42) : 0,
      (dirty || looking) && !moving,
    );
    sound.update(
      x,
      z,
      s,
      free?.port,
      room,
      air,
      !!free?.book || pos.room > 3.7,
    );
    draw(room, dusk, moving, delta, seated);
    canvas.dataset.camera = [cam.rotation.y, cam.rotation.x, cam.fov]
      .map((x) => x.toFixed(4))
      .join(",");
    document.body.dataset.roam = free?.port ? "port" : free ? "free" : "guide";
    document.body.dataset.position = x.toFixed(2) + "," + z.toFixed(2);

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
            : "↑ ↓ で道なりに移動";
    $("books").textContent = free?.book ? "通りに戻る" : "古書店へ";
    $("pier").textContent = free?.port ? "駅へ戻る" : "桟橋へ";
    $("spiral").hidden = Math.abs(pos.s - r.marks.展望台) > 60;
    $("read").hidden = !free?.book || air;
    if (reading && $("pageNo").dataset.number !== String(volume.page)) {
      $("pageNo").textContent = volume.page + " / " + volume.length;
      $("pageNo").dataset.number = String(volume.page);
      $("folioTitle").textContent = volume.title;
      $("folioNote").textContent = volume.note;
      $("artwork").src = window.prints[volume.page - 1].src;
      $("artwork").alt = window.prints[volume.page - 1].title;
    }
    $("prev").disabled = volume.page === 1;
    $("next").disabled = volume.page === volume.length;
    $("seat").hidden = air || pos.room < 3.7;
    $("seat").textContent = sitting ? "席を立つ" : "席に着く";
    document.body.dataset.seated = String(settle === 1);
    $("door").hidden =
      !!settle || sitting || !!free || air || Math.abs(s - cafe) > 7;
    $("door").textContent = pos.room > 3.67 ? "通りへ戻る" : "喫茶店に入る";
    $("place").textContent = free?.book
      ? "しまなみ文庫"
      : free?.spiral
        ? "展望台のらせん階段"
        : free?.station
          ? "尾道駅 コンコース"
          : free?.port
            ? "尾道港"
            : pos.room > 3.7
              ? "本通りの喫茶店"
              : names[idx];
    $("alt").textContent = free?.book
      ? "架空の古書店　・　本通り商店街"
      : free?.spiral
        ? "千光寺公園　・　展望歩廊"
        : free?.port
          ? "駅前広場　・　海沿いの遊歩道"
          : `${Math.round(s * metres).toLocaleString("ja-JP")} / ${Math.round(end * metres).toLocaleString("ja-JP")} m　　標高 約 ${Math.round(free?.height ?? p.y)} m`;
    track.value = s;
    buttons.forEach((b, i) =>
      b.setAttribute(
        "aria-pressed",
        i === 2
          ? pos.room > 3.7
          : i === 6
            ? off > 5
            : !room && !free?.port && stops[i][3] === idx,
      ),
    );
    if (free) $("help").textContent = "WASD / 左パッドで移動　Shift で早歩き";
    if (sitting) $("help").textContent = "喫茶の一例　自家製プリンとカフェオレ";
    if (reading)
      $("help").textContent = "葛飾北斎　作品画像 The Met, Public Domain";
    $("street").hidden = room;
    if (!room) $("street").href = panoramaURL(x, z, yaw, pitch);
    mini(x, z, yaw);
    document.body.dataset.at = String(idx);
    document.body.dataset.indoor = String(room);
    document.body.dataset.distance = s.toFixed(2);
    looking = false;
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
    if (e.metaKey || e.altKey || e.ctrlKey || e.isComposing) return;
    if (reading) {
      if (e.code === "Escape") {
        if ($("enlarged").hidden) $("closeBook").click();
        else magnify(false);
      }
      if (e.code === "ArrowRight") $("next").click();
      if (e.code === "ArrowLeft") $("prev").click();
      return;
    }
    // Track the modifier without suppressing Shift+Tab or other browser shortcuts.
    if (e.code === "ShiftLeft" || e.code === "ShiftRight") {
      keys.add(e.code);
      return;
    }
    if (e.code === "KeyF" && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey)
      $("roam").click();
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
  const key = (a, b) => Number(keys.has(a) || keys.has(b));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let lastPaint = 0;
  function step(t) {
    const dt = clamp((t - old) / 1000, 0, 0.15);
    old = t;
    stamp = t;
    delta = dt;
    look.frame(dt);
    const forward = auto
      ? 1
      : dy + key("KeyW", "ArrowUp") - key("KeyS", "ArrowDown");
    const side = dx + key("KeyD", "ArrowRight") - key("KeyA", "ArrowLeft");
    if ((forward || side) && (sitting || settle)) stand();
    if (zoom !== Number(reading)) {
      zoom = reduced.matches
        ? Number(reading)
        : clamp(zoom + dt * (reading ? 1 : -1), 0, 1);
      dirty = true;
    }
    if (volume.turning) dirty = true;
    if (settle !== Number(sitting)) {
      settle = reduced.matches
        ? Number(sitting)
        : clamp(settle + dt * (sitting ? 1 : -1), 0, 1);
      dirty = true;
    }
    const moving = !!(forward || side || entering);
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
    if (free) {
      if (forward || side) {
        const length =
          (dt *
            (keys.has("ShiftLeft") || keys.has("ShiftRight") ? 4.8 : 2.54)) /
          Math.max(1, Math.hypot(forward, side));
        const heading = free.yaw + pos.yaw + look.yaw,
          cs = Math.cos(heading),
          sn = Math.sin(heading);

        const { x: oldX, z: oldZ } = free;
        moveFree(
          pos,
          free,
          length * (cs * side - sn * forward),
          -length * (cs * forward + sn * side),
          resolve,
        );
        free.stride += Math.hypot(free.x - oldX, free.z - oldZ);
        if (pos.s > end) {
          pos.s = end;
          setFree(null);
          pos.yaw = 0;
        }
        dirty = true;
      }
    } else {
      if (forward) {
        if (!look.manual) {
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
    }
    if (
      dirty ||
      looking ||
      moving !== playing ||
      (!document.hidden && !reduced.matches && t - lastPaint > 42)
    ) {
      paint(moving);
      lastPaint = t;
    }
    playing = moving;
    requestAnimationFrame(step);
  }
  addEventListener("resize", resize);
  resize();
  light();
  if (
    location.hash === "#lanterns" ||
    (!location.hash && window.plan?.start === 8)
  ) {
    jump(1);
    dusk = true;
    light();
  } else if (location.hash === "#coffee") {
    jump(2);
    sitting = true;
    settle = 1;
  } else if (location.hash === "#books" || window.plan?.start === 9) books();
  else if (window.plan?.start === 7 || location.hash === "#port") port();
  else jump(window.plan?.start || 0);
  paint(false);
  $("wait").hidden = true;
  requestAnimationFrame(step);
}
init().catch((e) => {
  console.error(e);
  $("wait").textContent =
    "街を開けませんでした。WebGL 2と地形ファイルを確認してください。";
});
