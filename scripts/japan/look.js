// Keep user input separate from the scripted camera and the walking stick.
export function attachLook(
  canvas,
  { change, blocked = () => false, center = () => {}, stick, meter },
) {
  const points = new Map(),
    held = new Set();
  const limit = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  let sx = 0,
    sy = 0,
    stickId = null;
  const state = {
    yaw: 0,
    pitch: 0,
    scale: 1,
    manual: false,
    reset() {
      cancel();
      state.yaw = state.pitch = 0;
      state.manual = false;
      zoom(1);
    },
    fov(degrees) {
      return limit(
        (Math.atan(Math.tan((degrees * Math.PI) / 360) / state.scale) * 360) /
          Math.PI,
        12,
        105,
      );
    },
    elevation(base) {
      const angle = limit(base + state.pitch, -1.49, 1.49);
      // Don't accumulate hidden drag beyond the poles.
      state.pitch = angle - base;
      return angle;
    },
    frame(dt) {
      if (blocked()) {
        cancel();
        return;
      }
      const key = (k) => Number(held.has(k));
      turn(
        (sx + key("KeyL") - key("KeyJ")) * dt * 2.2,
        (sy + key("KeyK") - key("KeyI")) * dt * 1.65,
      );
    },
  };
  function turn(x, y) {
    if (!(x || y)) return;
    state.manual = true;
    state.yaw -= x / state.scale;
    state.pitch -= y / state.scale;
    change();
  }
  function zoom(factor) {
    state.scale = limit(factor, 0.75, 3);
    if (meter) meter.textContent = Number(state.scale.toFixed(2)) + "×";
    change();
  }
  function reset() {
    if (blocked()) return;
    state.reset();
    center();
  }
  function span() {
    const [a, b] = points.values();
    return Math.max(
      8,
      Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
    );
  }
  // Only a deliberate keypress requests mouse capture. Drag is always available
  // if the browser or the containing frame declines the request.
  const locked = () => document.pointerLockElement === canvas;
  function unlocked() {
    canvas.dataset.mouse = "drag";
  }
  document.addEventListener("pointerlockerror", unlocked);
  document.addEventListener("pointerlockchange", () => {
    cancel();
    if (locked()) canvas.dataset.mouse = "follow";
    else unlocked();
  });
  document.addEventListener("mousemove", (e) => {
    if (locked() && !blocked()) turn(e.movementX * 0.003, e.movementY * 0.003);
  });
  async function toggleMouse() {
    if (locked()) return document.exitPointerLock();
    try {
      await canvas.requestPointerLock();
    } catch {
      unlocked();
    }
  }
  canvas.addEventListener("pointerdown", (e) => {
    if (locked()) return;
    if (blocked() || e.button !== 0 || points.size >= 2) return;
    canvas.setPointerCapture(e.pointerId);
    points.set(e.pointerId, e);
  });
  canvas.addEventListener("pointermove", (e) => {
    const prev = points.get(e.pointerId);
    if (!prev || blocked()) return;
    const old = points.size === 2 ? span() : 0;
    points.set(e.pointerId, e);
    if (old) zoom((state.scale * span()) / old);
    else {
      const k =
        e.pointerType === "touch"
          ? Math.max(0.005, 2.5 / canvas.clientWidth)
          : 0.005;
      turn((e.clientX - prev.clientX) * k, (e.clientY - prev.clientY) * k);
    }
  });
  for (const event of ["lostpointercapture", "pointerup", "pointercancel"])
    canvas.addEventListener(event, (e) => points.delete(e.pointerId));
  canvas.addEventListener("dblclick", reset);
  canvas.addEventListener(
    "wheel",
    (e) => {
      if (blocked()) return;
      e.preventDefault();
      const dy =
        e.deltaY *
        (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? canvas.clientHeight : 1);
      zoom(state.scale * Math.exp(-dy * (e.ctrlKey ? 0.01 : 0.0018)));
    },
    { passive: false },
  );
  function release() {
    sx = sy = 0;
    if (stick && stickId !== null) stick.firstElementChild.style.transform = "";
    stickId = null;
  }
  function cancel() {
    points.clear();
    held.clear();
    release();
  }
  if (stick) {
    const move = (e) => {
      if (stickId !== e.pointerId) return;
      const r = stick.getBoundingClientRect(),
        x = e.clientX - r.left - r.width / 2,
        y = e.clientY - r.top - r.height / 2;
      const radius = r.width * 0.31,
        length = Math.max(radius, Math.hypot(x, y));
      sx = x / length;
      sy = y / length;
      stick.firstElementChild.style.transform = `translate(${sx * radius}px,${sy * radius}px)`;
    };
    stick.onpointerdown = (e) => {
      if (stickId !== null || blocked()) return;
      stickId = e.pointerId;
      stick.setPointerCapture(stickId);
      move(e);
    };
    stick.onpointermove = move;
    stick.onlostpointercapture = (e) => {
      if (stickId === e.pointerId) release();
    };
  }
  addEventListener("keydown", (e) => {
    if (blocked() || e.ctrlKey || e.metaKey || e.altKey || e.isComposing)
      return;
    if (e.code === "KeyM" && !e.repeat && canvas.requestPointerLock)
      void toggleMouse();
    else if (e.code === "KeyP" && !e.repeat) {
      const a = document.createElement("a");
      a.download = "walk-" + Date.now() + ".png";
      a.href = canvas.toDataURL("image/png");
      a.click();
    } else if (["KeyI", "KeyJ", "KeyK", "KeyL"].includes(e.code))
      held.add(e.code);
    else if (e.code === "KeyR") reset();
    else if (["Equal", "NumpadAdd"].includes(e.code) || e.key === "+")
      zoom(state.scale * 1.15);
    else if (["Minus", "NumpadSubtract"].includes(e.code))
      zoom(state.scale / 1.15);
    else return;
    e.preventDefault();
  });
  addEventListener("keyup", (e) => held.delete(e.code));
  addEventListener("blur", cancel);
  return state;
}
