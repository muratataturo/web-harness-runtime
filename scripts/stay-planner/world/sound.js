// Procedural ambience. Sound only starts from an explicit user gesture.
export function soundscape() {
  let ctx,
    bus,
    wind,
    last = 0,
    beat = 0,
    nextBeat = 0;
  function note(f, length = 0.34, gain = 0.056, type = "sine") {
    if (!ctx || ctx.state !== "running") return;
    const at = ctx.currentTime,
      o = ctx.createOscillator(),
      v = ctx.createGain();
    o.frequency.value = f;
    o.type = type;
    v.gain.setValueAtTime(0, at);
    v.gain.linearRampToValueAtTime(gain, at + 0.018);
    v.gain.exponentialRampToValueAtTime(0.0001, at + length);
    o.connect(v).connect(bus);
    o.start();
    o.stop(at + length + 0.01);
  }
  function chime() {
    note(587, 0.92);
    note(880, 1.32, 0.034);
    note(1174, 0.82, 0.018);
  }
  function toggle(enabled) {
    if (!enabled) return ctx?.suspend();
    if (!ctx) {
      ctx = new AudioContext();
      bus = ctx.createGain();
      bus.gain.value = 0.44;
      bus.connect(ctx.destination);
      const b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
      const sample = b.getChannelData(0);
      for (let i = 0; i < sample.length; i++) sample[i] = Math.random() - 0.5;
      wind = ctx.createBiquadFilter();
      wind.type = "lowpass";
      wind.frequency.value = 490;
      const source = ctx.createBufferSource();
      source.buffer = b;
      source.loop = true;
      const amp = ctx.createGain();
      amp.gain.value = 0.45;
      source.connect(wind).connect(amp).connect(bus);
      source.start();
    }
    ctx.resume().then(chime);
  }
  function step(s) {
    if (!ctx || ctx.state !== "running") return;
    const t = ctx.currentTime;
    if (t > nextBeat) {
      const phrase = [
        0, 7, 14, 16, 19, 14, 7, 9, -3, 4, 9, 14, 16, 9, 4, 2, -5, 2, 7, 11, 14,
        7, 11, 14, -7, 0, 7, 9, 14, 16, 19, 21,
      ];
      const semitone = phrase[beat % phrase.length],
        f = 196 * 2 ** (semitone / 12);
      if (beat % 8 === 0) note(f / 2, 3.95, 0.039);
      if (beat % 4 !== 3) note(f, 1.55, beat % 4 === 0 ? 0.037 : 0.022);
      if (beat % 4 === 2) note(f * 2, 1.26, 0.014);
      nextBeat = t + 0.44;
      beat++;
    }
    wind.frequency.setTargetAtTime(
      (s.z < 15 ? 880 : 360) + s.speed * 31 + Math.sin(t * 1.43) * 130,
      t,
      0.27,
    );
    if (s.grounded && s.speed > 0.65 && t - last > 1.38 / (s.speed + 1.14)) {
      note(s.z < 8 ? 121 : 81, 0.119, 0.056, "triangle");
      last = t;
    }
  }
  return { toggle, step, chime };
}
