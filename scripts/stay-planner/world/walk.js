import { views, fieldLinks } from "./references.js";
import { textureReady } from "./textures.js";
import { createGame } from "./game.js";
import { paths, stops, clamp, land } from "./atlas.js";
import { soundscape } from "./sound.js";
import "./walk.css";

function mount() {
  const dialog = document.createElement("dialog");
  dialog.id = "journey-walk";
  dialog.setAttribute("aria-label", "東海の旅を歩く");
  dialog.innerHTML = `<canvas class="view" tabindex="0" aria-label="旅行先を巡る3Dの世界"></canvas>
 <div class="vignette"></div>
 <div class="way"><div class="chapter"></div><strong></strong><div class="task"></div></div>
 <div class="tools">
 <button data-op="field">実景</button><button data-op="time" title="時刻を変更">夕景</button>
 <button data-op="sound" aria-pressed="false">音 OFF</button>
 <button data-op="photo">撮影</button>
 <button data-op="help" aria-label="操作方法">?</button>
 <button data-op="exit">旅程に戻る</button></div>
 <button class="compass" data-op="list" aria-label="旅の地図と行き先"><canvas width="294" height="294"></canvas></button>
 <div class="trail"></div><div class="navigation"><i>↑</i><span></span></div>
 <div class="tips">WASD / 矢印　移動　　 Shift　走る　　 Space　跳ぶ・長押しで滑空　　 ドラッグ　視点</div>
 <div class="stick"><i></i></div>
 <div class="action"><button data-key="run">走る</button><button data-key="jump">跳ぶ</button></div>
 <div class="cardinal"><button data-op="grab">旅の印を集める　E</button></div>
 <section class="sheet" hidden><button class="close" data-op="resume" aria-label="閉じる">×</button><div></div></section>
 <div class="boot">東海の風景を描いています…</div>`;
  const pathsByTool = {
    time: "M8 12a4 4 0 1 0 8 0a4 4 0 1 0-8 0M12 1v4m0 14v4M1 12h4m14 0h4M4 4l3 3m10 10l3 3m0-16l-3 3M7 17l-3 3",
    sound:
      "M8 17V6l12-3v12M8 10l12-3M8 17a3 2.5 0 1 1-6 1a3 2.5 0 1 1 6-1m12-2a3 2.5 0 1 1-6 1a3 2.5 0 1 1 6-1",
    photo: "M2 7h5l2-3h6l2 3h5v13H2zM8 13a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
    exit: "M21 12H4m8-8-8 8 8 8",
  };
  for (const button of dialog.querySelectorAll(".tools button")) {
    const path = pathsByTool[button.dataset.op];
    if (path)
      button.innerHTML = `<svg viewBox="0 0 24 24" width="21" height="21" aria-hidden="true"><path d="${path}" stroke="currentColor" stroke-width="1.65" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><span>${button.textContent}</span>`;
  }
  document.body.append(dialog);
  const q = (s) => dialog.querySelector(s);
  const canvas = q(".view"),
    mini = q(".compass canvas").getContext("2d"),
    sound = soundscape();
  const saved = new Set();
  let game,
    plan,
    visit,
    frame,
    active = false,
    paused = false,
    last,
    keys = new Set(),
    soundOn = false,
    time = 0,
    stampKey = "",
    present,
    run = false,
    jump = false,
    press = false,
    stickX = 0,
    stickY = 0;
  const periods = [
    ["夕景", 1],
    ["昼光", 0],
    ["西日", 0.67],
    ["星夜", 2],
  ];
  const reset = () => {
    keys.clear();
    stickX = stickY = 0;
    press = jump = run = false;
    q(".stick i").style.transform = "";
  };
  function sleep() {
    reset();
    paused = true;
    cancelAnimationFrame(frame);
    sound.toggle(false);
  }
  function close() {
    active = false;
    sleep();
    dialog.close();
  }
  function show(content) {
    sleep();
    q(".sheet>div").innerHTML = content;
    q(".sheet").hidden = false;
    q(".close").focus();
  }
  function resume() {
    if (!game || !active) return;
    reset();
    q(".sheet").hidden = true;
    paused = false;
    last = performance.now();
    game.resize();
    if (soundOn) sound.toggle(true);
    canvas.focus({ preventScroll: true });
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(loop);
  }
  const esc = (s) =>
    String(s ?? "").replace(/[<>&"']/g, (c) => "&#" + c.charCodeAt(0) + ";");
  function routeName(s) {
    return s.day
      ? "DAY " +
          String(s.day).padStart(2, "0") +
          (s.date ? "　" + s.date.slice(5).replace("-", "/") : "") +
          (s.step?.start ? "　" + s.step.start : "")
      : s.key === "hill"
        ? "創作エリア"
        : "旅程外の寄り道";
  }
  function go(stop, walk = false) {
    q('[data-op="field"]').hidden = !views[stop.key];
    if (!walk && time !== 3) {
      time = stop.key === "lake" ? 0 : 1;
      changeTime();
    }

    visit = stop;
    if (walk) game.aim(stop);
    else game.warp(stop);
    stampKey = "";
    q(".chapter").textContent =
      routeName(stop) + (stop.key === "hill" ? "" : "　/　現地参考");
    q(".way strong").textContent = stop.name + "　" + stop.title;
    q(".trail").innerHTML =
      plan
        .map(
          (s, i) =>
            `<button aria-pressed="${stop.key === s.key}" data-route="${i}">${saved.has(s.key) ? "✓" : s.day + "日目"}　${s.name}</button>`,
        )
        .join("") + '<button data-op="list">全域図</button>';
    q(".cardinal").hidden = true;
    resume();
  }
  let relief;
  function contours() {
    const tile = document.createElement("canvas");
    tile.width = 480;
    tile.height = 352;
    const ctx = tile.getContext("2d");
    const paint = ctx.createImageData(480, 352);
    const ramp = [
      [33, 86, 108],
      [46, 119, 139],
      [78, 158, 163],
      [246, 219, 168],
      [182, 192, 129],
      [138, 171, 113],
      [104, 152, 109],
      [83, 136, 100],
      [114, 143, 108],
      [152, 159, 121],
      [190, 173, 138],
    ];
    for (let j = 0; j < 352; j++)
      for (let i = 0; i < 480; i++) {
        const x = i / 2 - 120,
          z = j / 2 - 16,
          h = land(x, z);
        const index =
          h < 0.4
            ? h < -6
              ? 0
              : h < -2
                ? 1
                : 2
            : h < 1
              ? 3
              : Math.min(10, 4 + Math.floor(h / 2.76));
        const k = h > 1 ? 1 + 0.38 * (land(x - 1, z + 1) - h) : 1;
        const c = ramp[index],
          p = 4 * (480 * j + i);
        paint.data[p] = k * c[0];
        paint.data[p + 1] = k * c[1];
        paint.data[p + 2] = k * c[2];
        paint.data[p + 3] = 255;
      }
    ctx.putImageData(paint, 0, 0);
    return tile;
  }
  function chart(context, x, z, yaw, large) {
    const size = context.canvas.width;
    context.save();
    context.scale(size / 300, size / 300);
    context.fillStyle = "#21566c";
    context.fillRect(0, 0, 300, 300);
    context.translate(150, 150);
    const scale = large ? 1.26 : 1.82;
    context.scale(scale, scale);
    context.translate(-(large ? 0 : x), -(large ? 60 : z));
    context.drawImage((relief ??= contours()), -120, -16, 240, 176);
    context.lineCap = "round";
    context.lineJoin = "round";
    for (const points of [
      ...paths,
      [
        [0, 6],
        [0, -10],
      ],
    ]) {
      context.beginPath();
      for (const [a, b] of points) context.lineTo(a, b);
      context.lineWidth = 3.61;
      context.strokeStyle = "#775a4088";
      context.stroke();
      context.lineWidth = 2;
      context.strokeStyle = "#ffebbc";
      context.stroke();
    }
    context.beginPath();
    context.moveTo(x, z);
    context.lineTo(visit.x, visit.z);
    context.setLineDash([3, 3]);
    context.lineWidth = 1.65;
    context.strokeStyle = "#ffd070";
    context.stroke();
    context.setLineDash([]);
    for (const point of stops) {
      context.fillStyle = point.key === visit.key ? "#ffbd3a" : "#fff4cd";
      context.beginPath();
      context.arc(point.x, point.z, 4.23, 0, Math.PI * 2);
      context.fill();
      context.strokeStyle = "#53372b";
      context.lineWidth = 1.25;
      context.stroke();
      if (large) {
        context.textAlign = "center";
        context.font = "bold 10px sans-serif";
        context.fillStyle = "#163838";
        context.strokeStyle = "#fff4cd";
        context.lineWidth = 2.25;
        context.strokeText(point.name, point.x, point.z - 7);
        context.fillText(point.name, point.x, point.z - 7);
      }
    }
    context.translate(x, z);
    context.rotate(-yaw);
    context.fillStyle = "#fff";
    context.strokeStyle = "#273a40";
    context.lineWidth = 1.5;
    context.beginPath();
    context.moveTo(0, -8);
    context.lineTo(5.2, 5.5);
    context.lineTo(0, 3.1);
    context.lineTo(-5.2, 5.5);
    context.closePath();
    context.fill();
    context.stroke();
    context.restore();
  }
  function menu() {
    show(`<small>旅の印　${saved.size} / 5</small><h2>次は、どこへ。</h2><canvas width="480" height="480"></canvas>
 ${stops
   .map((s, i) => {
     const v = plan.find((d) => d.key === s.key);
     return `<div class="place"><span>${saved.has(s.key) ? "✓ " : ""}${s.name}<small>${v ? v.day + "日目" : s.key === "hill" ? "創作" : "旅程外"}</small></span><button data-aim="${i}">道しるべ</button><button data-warp="${i}">移動</button></div>`;
   })
   .join("")}
 <p>実景をもとにした創作の島です。位置・大きさは演出用で、実際の経路や所要時間は旅行プランをご覧ください。</p>`);
    chart(
      q(".sheet canvas").getContext("2d"),
      game.position.x,
      game.position.z,
      0,
      true,
    );
  }
  function grab() {
    if (!present || paused) return;
    saved.add(present.key);
    const next = plan.find((v) => !saved.has(v.key));
    const step = present.step;

    const photo =
      present.photo?.startsWith("answer-assets/") ||
      present.photo?.startsWith("data:image/")
        ? '<img class="memory" alt="旅先の参考写真" src="' +
          esc(present.photo) +
          '">'
        : "";
    const badge = q(
      '[data-route="' + plan.findIndex((s) => s.key === present.key) + '"]',
    );
    if (badge) badge.textContent = "✓　" + present.name;
    show(`<small>◆　旅の印　${saved.size} / 5</small><h2>${present.name}の記憶</h2>${photo}
 <p>${routeName(present)}</p><strong>${esc(step?.title ?? present.title)}</strong><p>${esc(step?.detail ?? present.hint)}</p>
 ${step ? '<button data-op="day">この日の旅程を見る</button>' : ""}
 ${next ? '<button data-op="next">次の旅へ　' + next.name + " →</button>" : '<p>立ち寄り先の印がそろいました。ゲーム限定の星夜を楽しめます。</p><button data-op="festival">星夜の弁天島へ →</button>'}
 <button data-op="resume">自由に歩く</button>`);
  }
  function capture() {
    game.tick(0, { x: 0, y: 0 }, true);
    canvas.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob),
        a = document.createElement("a");
      a.href = url;
      a.download = "東海の旅-" + visit.name + ".png";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    });
  }
  function changeTime() {
    const [name, d] = periods[time];
    q('[data-op="time"] span').textContent = name;
    game.hour(d);
  }
  function handle(op) {
    if (op === "exit") return close();
    if (!game) return close();
    if (op === "resume") return resume();
    if (op === "field") {
      const v = views[visit.key];
      if (!v) return;
      const img = plan[0].fieldPhotos?.[visit.key];
      const photo =
        img?.startsWith("answer-assets/") || img?.startsWith("data:image/")
          ? `<figure><img class="memory" src="${esc(img)}" alt="${v.subject}"><figcaption>現地写真　${v.subject}</figcaption></figure>`
          : "";
      return show(
        `<small>現地の眺め</small><h2>${v.name}</h2>${photo}<p>${v.note}</p><div class="fieldLinks">${fieldLinks(visit.key)}</div><p>地図・資料はオンラインで開きます。ゲーム内の道は演出用です。</p><button data-op="resume">散策に戻る</button>`,
      );
    }
    if (op === "list") return menu();
    if (op === "help")
      return show(`<small>風景を歩く　/　操作</small><h2>光る印を探そう</h2>
 <p>WASD・矢印キーか左のスティックで移動。ドラッグで周囲を見渡し、ホイールでズーム。Shiftで走り、スペース長押しでジャンプから滑空。高台から飛ぶのがおすすめです。</p>
 <p>ひし形の光に近づき「旅の印」を押すと、その場所での過ごし方を読めます。全域図からは道しるべと瞬間移動を選べます。印はページを閉じるまで残ります。</p>
 <p>撮影は操作表示を除いたPNGを保存します。Escで閉じるか、旅程に戻ります。</p><button data-op="resume">旅を続ける</button>`);
    if (op === "day") {
      const day = present.day;
      close();
      openDay?.(day, present.key);
      return;
    }
    if (op === "festival") {
      time = 3;
      changeTime();
      go(plan.find((s) => s.key === "lake") ?? stops[0]);
      return;
    }
    if (op === "next") return go(plan.find((v) => !saved.has(v.key)));
    if (op === "grab") return grab();
    if (op === "photo") return capture();
    if (op === "sound") {
      soundOn = !soundOn;
      sound.toggle(soundOn);
      const button = q('[data-op="sound"]');
      button.querySelector("span").textContent = soundOn ? "音 ON" : "音 OFF";
      button.setAttribute("aria-pressed", String(soundOn));
    }
    if (op === "time") {
      time =
        (time + 1) % (plan.every((s) => saved.has(s.key)) ? periods.length : 3);
      changeTime();
    }
  }
  dialog.onclick = (e) => {
    const el = e.target.closest("button");
    if (!el || !active) return;
    const d = el.dataset;
    if (d.op) return handle(d.op);
    if (d.route) return go(plan[Number(d.route)]);
    if (d.warp || d.aim) {
      const stop = stops[Number(d.warp ?? d.aim)];
      go(plan.find((s) => s.key === stop.key) ?? stop, !!d.aim);
    }
  };
  dialog.oncancel = (e) => {
    e.preventDefault();
    if (paused && game) resume();
    else close();
  };
  window.addEventListener("keydown", (e) => {
    if (active && e.code === "Escape") {
      // Consume Escape before repeated native dialog cancels can dismiss the parent.
      e.preventDefault();
      if (!e.repeat) {
        if (paused && game && !q(".sheet").hidden) resume();
        else close();
      }
      return;
    }
    if (!active || paused || e.ctrlKey || e.metaKey || e.altKey) return;
    if (
      e.code === "Space" &&
      e.target.tagName === "BUTTON" &&
      e.target.matches(":focus-visible")
    )
      return;
    if (e.code === "KeyE" && !e.repeat) grab();
    if (e.code === "KeyM" && !e.repeat) menu();
    if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
    keys.add(e.code);
    if (e.code === "Space" && !e.repeat) press = true;
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("blur", reset);
  document.addEventListener("visibilitychange", () => {
    if (!active) return;
    if (document.hidden) {
      reset();
      sound.toggle(false);
    } else if (soundOn && !paused) sound.toggle(true);
  });
  window.addEventListener("resize", () => {
    if (active) game?.resize();
  });
  function pointer(el, start, move, stop) {
    let id = null;
    el.onpointerdown = (e) => {
      if (id !== null) return;
      id = e.pointerId;
      el.setPointerCapture(id);
      start(e);
    };
    el.onpointermove = (e) => {
      if (e.pointerId === id) move(e);
    };
    el.onlostpointercapture = (e) => {
      if (e.pointerId === id) {
        id = null;
        stop();
      }
    };
  }
  let mx, my;
  pointer(
    canvas,
    (e) => {
      mx = e.clientX;
      my = e.clientY;
      canvas.focus();
    },
    (e) => {
      game.orbit(e.clientX - mx, e.clientY - my);
      mx = e.clientX;
      my = e.clientY;
    },
    () => {},
  );
  canvas.onwheel = (e) => {
    e.preventDefault();
    game?.zoom(e.deltaY);
  };
  const pad = q(".stick");
  function steer(e) {
    const r = pad.getBoundingClientRect(),
      x = e.clientX - (r.left + r.width * 0.5),
      y = e.clientY - (r.top + r.height * 0.5);
    const norm = Math.max(32, Math.hypot(x, y));
    stickX = x / norm;
    stickY = -y / norm;
    q(".stick i").style.transform =
      `translate(${stickX * 32}px,${-stickY * 32}px)`;
  }
  pointer(pad, steer, steer, () => {
    stickX = stickY = 0;
    q(".stick i").style.transform = "";
  });
  pointer(
    q('[data-key="jump"]'),
    () => {
      press = jump = true;
    },
    () => {},
    () => (jump = false),
  );
  pointer(
    q('[data-key="run"]'),
    () => (run = true),
    () => {},
    () => (run = false),
  );
  function loop(now) {
    if (paused || !active) return;
    const dt = clamp((now - last) / 1000, 0.001, 0.075);
    last = now;
    const held = (a, b) => Number(keys.has(a) || keys.has(b));
    const input = {
      x: stickX + held("KeyD", "ArrowRight") - held("KeyA", "ArrowLeft"),
      y: stickY + held("KeyW", "ArrowUp") - held("KeyS", "ArrowDown"),
      run: run || held("ShiftLeft", "ShiftRight"),
      jump: jump || keys.has("Space"),
      press,
    };
    press = false;
    const s = game.tick(dt, input, saved.has(visit.key));
    sound.step(s);
    chart(mini, s.x, s.z, s.yaw, false);
    present = stops.find((o) => Math.hypot(s.x - o.x, s.z - o.z) < 3.58);
    if (present) present = plan.find((o) => o.key === present.key) ?? present;
    const current = present?.key ?? "none";
    if (stampKey !== current) {
      stampKey = current;
      q(".cardinal").hidden = !present;
      if (present)
        q(".cardinal button").textContent = present.name + "の旅の印　E";
    }
    const angle = Math.atan2(visit.x - s.x, s.z - visit.z) + s.yaw;
    if (q(".task").textContent !== visit.hint)
      q(".task").textContent = visit.hint;
    q(".navigation i").style.transform = "rotate(" + angle + "rad)";
    const label =
      "　" +
      (s.dist < 3.6 ? "到着" : Math.ceil(s.dist) + " m") +
      "　·　" +
      (s.glide
        ? "滑空中"
        : saved.has(visit.key)
          ? "取得済み"
          : "旅の印 " + saved.size + "/5");
    if (q(".navigation span").textContent !== label)
      q(".navigation span").textContent = label;
    canvas.dataset.state = JSON.stringify([
      s.x,
      s.y,
      s.z,
      s.yaw,
      s.glide,
      s.grounded,
      visit.key,
    ]);
    q(".boot").hidden = true;
    frame = requestAnimationFrame(loop);
  }
  let openDay;
  return async function start(items, index, back) {
    if (active || !items.length) return;
    active = true;
    paused = true;
    openDay = back;
    plan = items.map((i) => ({ ...stops.find((s) => s.key === i.key), ...i }));
    time = plan[index].key === "lake" ? 0 : 1;
    dialog.showModal();
    q(".sheet").hidden = true;
    q(".boot").hidden = false;
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    if (!active) return;
    try {
      await textureReady();
      if (!active) return;
      game ??= createGame(canvas);
      changeTime();
      go(plan[index]);
    } catch (error) {
      console.error(error);
      q(".boot").hidden = true;
      show(
        '<h2>3D表示を開始できません</h2><p>WebGL 2に対応したブラウザでハードウェアアクセラレーションを有効にしてください。写真と地図は旅行プランでご覧いただけます。</p><button data-op="exit">旅程に戻る</button>',
      );
    }
  };
}
let start;
export function walk(...args) {
  start ??= mount();
  return start(...args);
}
