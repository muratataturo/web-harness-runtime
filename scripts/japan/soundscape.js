// Procedural stereo ambience, independent of the network and disabled until opted in.
export function soundscape(button) {
  let paper,
    previousShop = false;
  let ctx,
    master,
    wind,
    surf,
    motor,
    steps,
    enabled = false,
    previous,
    last = 0,
    nextBird = 0,
    distance = 0;
  function setup() {
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0.32;
    master.connect(ctx.destination);
    const buffer = ctx.createBuffer(2, 4 * ctx.sampleRate, ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const samples = buffer.getChannelData(ch);
      for (let i = 0; i < samples.length; i++)
        samples[i] = Math.random() * 2 - 1;
    }
    function bed(freq, q) {
      const src = ctx.createBufferSource(),
        filter = ctx.createBiquadFilter(),
        level = ctx.createGain();
      src.buffer = buffer;
      src.loop = true;
      filter.type = "bandpass";
      filter.frequency.value = freq;
      filter.Q.value = q;
      level.gain.value = 0;
      src.connect(filter).connect(level).connect(master);
      src.start(0, Math.random() * 3);
      return level.gain;
    }
    wind = bed(380, 0.71);
    surf = bed(1170, 0.64);
    motor = bed(94, 1.87);
    steps = bed(514, 1.15);
    paper = bed(2830, 0.52);
  }
  function tone(t, f0, f1, seconds, volume, x) {
    const osc = ctx.createOscillator(),
      amp = ctx.createGain(),
      pan = ctx.createStereoPanner();
    pan.pan.value = x;
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(f1, t + seconds);
    amp.gain.setValueAtTime(0.0001, t);
    amp.gain.exponentialRampToValueAtTime(volume, t + 0.016);
    amp.gain.exponentialRampToValueAtTime(0.0001, t + seconds);
    osc.connect(amp).connect(pan).connect(master);
    osc.start(t);
    osc.stop(t + seconds + 0.01);
  }
  button.hidden = !window.AudioContext;
  button.onclick = async () => {
    if (!ctx) setup();
    enabled = !enabled;
    if (enabled) await ctx.resume();
    else await ctx.suspend();
    previous = null;
    button.setAttribute("aria-pressed", enabled);
    button.textContent = enabled ? "音を切る" : "環境音";
  };
  document.addEventListener("visibilitychange", () => {
    if (enabled) document.hidden ? ctx.suspend() : ctx.resume();
  });
  addEventListener("pagehide", () => ctx?.close(), { once: true });
  function action(name) {
    if (!enabled || ctx.state !== "running") return;
    const t = ctx.currentTime;
    if (name === "page") {
      paper.cancelScheduledValues(t);
      paper.setValueAtTime(0.0001, t);
      paper.linearRampToValueAtTime(0.091, t + 0.066);
      paper.exponentialRampToValueAtTime(0.02, t + 0.156);
      paper.linearRampToValueAtTime(0.059, t + 0.238);
      paper.exponentialRampToValueAtTime(0.0001, t + 0.42);
    } else if (name === "cup") {
      tone(t + 0.68, 1812, 1806, 0.21, 0.026, 0.28);
      tone(t + 0.702, 3279, 3275, 0.18, 0.014, 0.27);
    } else if (name === "bell") {
      for (const [i, f] of [1174, 1760, 2348, 3520].entries()) {
        tone(
          t + 0.03 * i,
          f,
          f * 0.998,
          0.94 - i * 0.146,
          0.025 / (1 + i),
          -0.5,
        );
        tone(
          t + 0.16 + i * 0.022,
          f * 0.8,
          f * 0.799,
          0.67 - i * 0.12,
          0.015 / (1 + i),
          -0.4,
        );
      }
    }
  }
  function update(x, z, s, port, indoors, air, shop) {
    if (shop && !previousShop) action("bell");
    previousShop = shop;
    if (!enabled || ctx.state !== "running") return;
    const t = ctx.currentTime,
      sea = port ? 1 : s < 180 ? 0.34 : 0.06;
    const breeze = 0.68 + 0.15 * Math.sin(t * 0.59) + 0.09 * Math.sin(t * 1.31);
    wind.setTargetAtTime(
      indoors ? 0.029 : air ? 0.37 : 0.235 * breeze,
      t,
      0.36,
    );
    surf.setTargetAtTime(
      (indoors ? 0.03 : sea) *
        (0.24 + 0.111 * Math.sin(t * 1.27) + 0.051 * Math.sin(t * 2.9)),
      t,
      0.18,
    );
    motor.setTargetAtTime(indoors ? 0.035 : 0.36 * sea, t, 0.52);
    if (previous && !air) {
      const d = Math.hypot(x - previous.x, z - previous.z);
      if (d < 1.15) distance += d;
      if (distance > 0.73 && t - last > 0.26) {
        steps.cancelScheduledValues(t);
        steps.setValueAtTime(0.01, t);
        steps.linearRampToValueAtTime(indoors ? 0.15 : 0.28, t + 0.016);
        steps.exponentialRampToValueAtTime(0.0001, t + 0.16);
        tone(t, port ? 169 : 115, 68, 0.12, 0.079, Math.sin(t * 3) * 0.24);
        last = t;
        distance = 0;
      }
    }
    previous = { x, z };
    if (t > nextBird && !indoors) {
      nextBird = t + 6 + Math.random() * 11;
      const pan = Math.random() * 1.6 - 0.8;
      if (port) {
        tone(t, 870, 641, 0.57, 0.023, pan);
        tone(t + 0.38, 972, 716, 0.44, 0.016, pan);
      } else if (s > 510) {
        for (let i = 0; i < 3; i++)
          tone(
            t + i * 0.155,
            2410 + i * 118,
            1870 + i * 260,
            0.132,
            0.021,
            pan,
          );
      }
    }
  }
  return { update, action };
}
