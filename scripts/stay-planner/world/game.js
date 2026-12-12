import { inhabitants, celebration } from "./life.js";
import * as T from "three";
import { floor, clamp, stops, distance, rng } from "./atlas.js";
import { atmosphere } from "./air.js";
import { scenery } from "./landscape.js";
import { traveller } from "./traveller.js";
export function createGame(canvas) {
  const small = matchMedia("(max-width:820px)").matches;
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const pixels = Math.min(devicePixelRatio, small ? 1.32 : 1.52);
  renderer.setPixelRatio(pixels);
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(55, 1, 0.085, 1020),
    air = atmosphere(scene, renderer, small);
  const { solids, animate } = scenery(scene, air.t, small);
  const living = inhabitants(scene),
    fireworks = celebration(scene);
  const hero = traveller(scene),
    p = hero.root.position;
  const marker = new T.Group();
  const diamond = new T.Mesh(
    new T.OctahedronGeometry(0.37),
    new T.MeshBasicMaterial({ color: 0xfff4af }),
  );
  const outline = new T.Mesh(
    new T.OctahedronGeometry(0.47),
    new T.MeshBasicMaterial({ color: 0xffc964, wireframe: true }),
  );
  marker.add(diamond, outline);
  marker.scale.set(1, 1.61, 1);
  scene.add(marker);
  const random = rng(992);
  const motes = new T.InstancedMesh(
    new T.OctahedronGeometry(1),
    new T.MeshBasicMaterial({ color: 0xffdb7b }),
    180,
  );
  const wind = new T.Object3D();
  const drift = Array.from({ length: motes.count }, () => [
    random() * 32,
    random() * 12,
    random() * 32,
  ]);
  motes.frustumCulled = false;
  scene.add(motes);
  let yaw = 0,
    pitch = 0.167,
    heading = 0,
    range = 5.36,
    target = stops[0],
    speed = 0,
    vy = 0,
    grounded = true,
    daylight = 1,
    desired = 1,
    elapsed = 0,
    frame = 0,
    skip = false;
  let vx = 0,
    vz = 0;
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = canvas;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // Limit multisample storage on high-DPI displays.
    renderer.setPixelRatio(
      Math.min(skip ? 0.92 : pixels, Math.sqrt(3400000 / (w * h))),
    );
    renderer.setSize(w, h, false);
  };
  function warp(stop) {
    target = stop;
    const [x, z] = stop.spawn;
    p.set(x, floor(x, z), z);
    vx = vz = vy = speed = 0;
    yaw = heading = stop.yaw;
    hero.root.rotation.y = yaw;
    daylight = desired;
    pitch =
      stop.key === "hill"
        ? 0.4
        : stop.key === "art"
          ? -0.098
          : stop.key === "lake"
            ? 0.055
            : 0.045;
    range = stop.key === "lake" ? 6.08 : 5.68;
    grounded = true;
    frame = 0;
  }
  function hour(d) {
    desired = d;
  }
  const eye = new T.Vector3(),
    end = new T.Vector3(),
    vector = new T.Vector3(),
    gaze = new T.Vector3();
  function blocked(x, z, y, r) {
    for (const b of solids)
      if (
        y < b.top &&
        y + 1.8 > b.y &&
        Math.abs(x - b.x) < b.w + r &&
        Math.abs(z - b.z) < b.d + r
      )
        return true;
    return false;
  }
  function tick(dt, input, completed) {
    elapsed += dt;
    const t = elapsed;
    daylight += (desired - daylight) * (1 - Math.exp(-dt * 3));
    air.hour(daylight);
    const sy = Math.sin(yaw),
      cy = Math.cos(yaw);
    const len = Math.max(1, Math.hypot(input.x, input.y)),
      pace = (input.run ? 8.6 : 4.55) / len;
    const targetX = (cy * input.x - sy * input.y) * pace,
      targetZ = (-sy * input.x - cy * input.y) * pace;
    const glide = !grounded && input.jump && vy < 0;
    const ease = 1 - Math.exp(-dt * (grounded ? 14 : 4));
    vx += (targetX - vx) * ease;
    vz += (targetZ - vz) * ease;
    speed = Math.hypot(vx, vz);
    if (speed > 0.16) heading = Math.atan2(-vx, -vz);
    if (input.press && grounded) {
      vy = 8.55;
      grounded = false;
    }
    const ground = floor(p.x, p.z);
    const move = (x, z) => {
      const y = floor(x, z);
      if (
        y < 0.4 ||
        y > Math.max(p.y + 0.45, ground + 0.45) ||
        blocked(x, z, p.y, 0.32)
      )
        return;
      p.x = x;
      p.z = z;
    };
    const steps = Math.max(1, Math.ceil((speed * dt) / 0.15));
    for (let i = 0; i < steps; i++) {
      move(p.x + (dt * vx) / steps, p.z);
      move(p.x, p.z + (dt * vz) / steps);
    }
    const base = floor(p.x, p.z);
    vy = glide ? Math.max(-1.55, vy - dt * 7) : vy - 18.5 * dt;
    p.y += dt * vy;
    if (p.y <= base || (grounded && p.y - base < 0.31)) {
      grounded = true;
      vy = 0;
      p.y = base;
    } else grounded = false;
    hero.motion(t, dt, speed, heading, !grounded, glide, base);
    const follow = range + speed * 0.12 + (glide ? 1.25 : 0);
    gaze.copy(p);
    gaze.y += 1.75;
    gaze.x += cy * (camera.aspect < 0.82 ? 0.28 : 1.02);
    gaze.z -= sy * (camera.aspect < 0.82 ? 0.28 : 1.02);
    vector.set(
      Math.sin(yaw) * Math.cos(pitch),
      Math.sin(pitch),
      Math.cos(yaw) * Math.cos(pitch),
    );
    let clearance = follow;
    if (blocked(gaze.x, gaze.z, p.y, 0.18)) {
      gaze.x = p.x;
      gaze.z = p.z;
    }
    for (let i = 0.48; i <= follow; i += 0.24) {
      end.copy(gaze).addScaledVector(vector, i);
      if (
        end.y < floor(end.x, end.z) + 0.25 ||
        blocked(end.x, end.z, end.y, 0.11)
      ) {
        clearance = i - 0.22;
        break;
      }
    }
    eye.copy(gaze).addScaledVector(vector, clearance);
    if (!frame || Math.abs(clearance - follow) > 0.1) camera.position.copy(eye);
    else camera.position.lerp(eye, 1 - Math.exp(-dt * 18));
    camera.lookAt(gaze);
    camera.fov +=
      (56 + speed * 0.981 + (glide ? 5 : 0) - camera.fov) *
      (1 - Math.exp(-dt * 5));
    camera.updateProjectionMatrix();
    const dist = distance(p.x, p.z, target.x, target.z);
    marker.visible = dist > 3.3 && !completed;
    marker.position.set(
      target.x,
      floor(target.x, target.z) + 2.55 + 0.16 * Math.cos(t * 2.8),
      target.z,
    );
    marker.rotation.y = t;
    for (let i = 0; i < drift.length; i++) {
      const [a, b, c] = drift[i];
      wind.position.set(
        ((a + t * 1.5 - (p.x % 32) + 128) % 32) + p.x - 16,
        ((b - ((t * 0.42) % 12) + 12) % 12) + p.y - 0.6,
        ((c + Math.sin(t + i) * 0.41 - (p.z % 32) + 128) % 32) + p.z - 16,
      );
      wind.rotation.set(t + i, t * 4 + i, t * 0.3);
      wind.scale.set(0.012, 0.035, 0.012);
      wind.updateMatrix();
      motes.setMatrixAt(i, wind.matrix);
    }
    motes.instanceMatrix.needsUpdate = true;
    animate(t);
    living(t, p);
    fireworks(t, daylight > 1.68);
    const refresh =
      frame === 0 ||
      (p.z < 54 && (!skip || frame % 3 === 0)) ||
      frame % 12 === 0;
    air.paint(camera, p, t, refresh);
    frame++;
    if (frame === 30 && dt > 0.04 && !skip) {
      skip = true;
      resize();
    }
    return { x: p.x, y: p.y, z: p.z, yaw, dist, grounded, glide, speed };
  }
  return {
    resize,
    tick,
    warp,
    hour,
    aim: (stop) => {
      target = stop;
      yaw = Math.atan2(p.x - stop.x, p.z - stop.z);
    },
    orbit(dx, dy) {
      yaw -= dx * 0.0053;
      pitch = clamp(pitch + dy * 0.004, -0.19, 1.13);
    },
    zoom(d) {
      range = clamp(range + d * 0.005, 3.2, 9);
    },
    get target() {
      return target;
    },
    get position() {
      return p;
    },
    get stats() {
      return renderer.info.render;
    },
  };
}
