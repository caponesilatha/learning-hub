/* Motore audio: tutti i suoni sono sintetizzati dal telefono con la Web Audio API.
   Nessun file audio, quindi funziona offline. */
(function () {
  const SZ = (window.SZ = window.SZ || {});
  let ctx = null, master = null, limiter = null, noiseBuf = null, revIR = null;
  const transports = new Set();

  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  function ensure() {
    if (!ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC({ latencyHint: "interactive" });
      master = ctx.createGain();
      master.gain.value = 0.85;
      limiter = ctx.createDynamicsCompressor();
      limiter.threshold.value = -3; limiter.knee.value = 2; limiter.ratio.value = 20;
      limiter.attack.value = 0.002; limiter.release.value = 0.12;
      master.connect(limiter).connect(ctx.destination);
      // buffer di rumore bianco riutilizzabile
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const d = noiseBuf.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  const now = () => (ctx ? ctx.currentTime : 0);
  const env = (g, t, peak, a, d, floor = 0.0001) => {
    g.gain.cancelScheduledValues(t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(floor, t + a + d);
  };
  const noise = (t, dur) => {
    const s = ctx.createBufferSource();
    s.buffer = noiseBuf;
    s.loop = true;
    s.start(t, Math.random() * 1.5);
    s.stop(t + dur + 0.05);
    return s;
  };

  // ---------------- strumenti ----------------
  const I = {
    kick(t, dest, o = {}) {
      const v = o.vel ?? 1, p = o.pitch ?? 1;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(165 * p, t);
      osc.frequency.exponentialRampToValueAtTime(50 * p, t + 0.11);
      env(g, t, 1.0 * v, 0.002, 0.42);
      osc.connect(g).connect(dest);
      osc.start(t); osc.stop(t + 0.5);
      // click per farlo sentire anche dalle casse del telefono
      const n = noise(t, 0.02), hp = ctx.createBiquadFilter(), ng = ctx.createGain();
      hp.type = "bandpass"; hp.frequency.value = 3200 * p; hp.Q.value = 0.8;
      env(ng, t, 0.22 * v, 0.001, 0.018);
      n.connect(hp).connect(ng).connect(dest);
    },
    clap(t, dest, o = {}) {
      const v = o.vel ?? 1, p = o.pitch ?? 1;
      const n = noise(t, 0.35), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      bp.type = "bandpass"; bp.frequency.value = 1400 * p; bp.Q.value = 0.9;
      g.gain.setValueAtTime(0.0001, t);
      for (let i = 0; i < 3; i++) {
        const tt = t + i * 0.011;
        g.gain.setValueAtTime(0.75 * v, tt);
        g.gain.exponentialRampToValueAtTime(0.08 * v, tt + 0.009);
      }
      g.gain.setValueAtTime(0.7 * v, t + 0.034);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
      n.connect(bp).connect(g).connect(dest);
    },
    hat(t, dest, o = {}) {
      const v = o.vel ?? 1, open = !!o.open, p = o.pitch ?? 1;
      const n = noise(t, open ? 0.4 : 0.08), hp = ctx.createBiquadFilter(), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      hp.type = "highpass"; hp.frequency.value = 7000 * Math.min(p, 1.6);
      bp.type = "peaking"; bp.frequency.value = 10000; bp.gain.value = 6;
      env(g, t, (open ? 0.42 : 0.38) * v, 0.001, open ? 0.3 : 0.045);
      n.connect(hp).connect(bp).connect(g).connect(dest);
    },
    shaker(t, dest, o = {}) {
      const v = o.vel ?? 1;
      const n = noise(t, 0.1), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      bp.type = "bandpass"; bp.frequency.value = 6500; bp.Q.value = 1.2;
      env(g, t, 0.3 * v, 0.012, 0.06);
      n.connect(bp).connect(g).connect(dest);
    },
    perc(t, dest, o = {}) {
      const v = o.vel ?? 1, p = o.pitch ?? 1;
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime((o.f || 420) * p, t);
      osc.frequency.exponentialRampToValueAtTime((o.f || 420) * 0.78 * p, t + 0.12);
      env(g, t, 0.45 * v, 0.002, 0.16);
      osc.connect(g).connect(dest);
      osc.start(t); osc.stop(t + 0.25);
    },
    snare(t, dest, o = {}) {
      const v = o.vel ?? 1;
      const n = noise(t, 0.2), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      bp.type = "bandpass"; bp.frequency.value = 2200; bp.Q.value = 0.6;
      env(g, t, 0.5 * v, 0.001, 0.14);
      n.connect(bp).connect(g).connect(dest);
      const osc = ctx.createOscillator(), og = ctx.createGain();
      osc.type = "triangle"; osc.frequency.setValueAtTime(220, t); osc.frequency.exponentialRampToValueAtTime(160, t + 0.08);
      env(og, t, 0.3 * v, 0.001, 0.09);
      osc.connect(og).connect(dest); osc.start(t); osc.stop(t + 0.15);
    },
    bass(t, dest, o = {}) {
      const v = o.vel ?? 1, dur = o.dur ?? 0.2, f = mtof((o.note ?? 45) + (o.semi || 0));
      const a = ctx.createOscillator(), b = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
      a.type = "sawtooth"; b.type = "square";
      a.frequency.value = f; b.frequency.value = f; b.detune.value = 6;
      const bg = ctx.createGain(); bg.gain.value = 0.35;
      lp.type = "lowpass"; lp.Q.value = 7;
      const cut = o.cutoff ?? 1;
      lp.frequency.setValueAtTime(Math.min(9000, 2600 * cut), t);
      lp.frequency.exponentialRampToValueAtTime(Math.max(120, 380 * cut), t + Math.max(0.08, dur));
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.5 * v, t + 0.006);
      g.gain.setValueAtTime(0.5 * v, t + dur * 0.85);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.06);
      a.connect(lp); b.connect(bg).connect(lp); lp.connect(g).connect(dest);
      a.start(t); b.start(t); a.stop(t + dur + 0.1); b.stop(t + dur + 0.1);
    },
    stab(t, dest, o = {}) {
      const v = o.vel ?? 1, dur = o.dur ?? 0.22, notes = o.notes || [57, 60, 64, 67];
      const lp = ctx.createBiquadFilter(), g = ctx.createGain();
      lp.type = "lowpass"; lp.Q.value = 2;
      lp.frequency.setValueAtTime(3200 * (o.cutoff ?? 1), t);
      lp.frequency.exponentialRampToValueAtTime(700 * (o.cutoff ?? 1), t + dur);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.16 * v, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.12);
      notes.forEach((m) => {
        [-9, 9].forEach((dt) => {
          const osc = ctx.createOscillator();
          osc.type = "sawtooth"; osc.frequency.value = mtof(m + (o.semi || 0)); osc.detune.value = dt;
          osc.connect(lp); osc.start(t); osc.stop(t + dur + 0.2);
        });
      });
      lp.connect(g).connect(dest);
    },
    pad(t, dest, o = {}) {
      const v = o.vel ?? 1, dur = o.dur ?? 1.8, notes = o.notes || [57, 60, 64, 67];
      const lp = ctx.createBiquadFilter(), g = ctx.createGain();
      lp.type = "lowpass"; lp.frequency.value = 1500 * (o.cutoff ?? 1); lp.Q.value = 0.7;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.11 * v, t + 0.05);
      g.gain.setValueAtTime(0.11 * v, t + dur - 0.05);
      g.gain.linearRampToValueAtTime(0.0001, t + dur);
      notes.forEach((m) => {
        [-12, 0, 12].forEach((dt) => {
          const osc = ctx.createOscillator();
          osc.type = "sawtooth"; osc.frequency.value = mtof(m + (o.semi || 0)); osc.detune.value = dt;
          osc.connect(lp); osc.start(t); osc.stop(t + dur + 0.05);
        });
      });
      lp.connect(g).connect(dest);
    },
    pluck(t, dest, o = {}) {
      const v = o.vel ?? 1, f = mtof((o.note ?? 69) + (o.semi || 0));
      const a = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
      a.type = "square"; a.frequency.value = f;
      lp.type = "lowpass"; lp.Q.value = 4;
      lp.frequency.setValueAtTime(5000, t); lp.frequency.exponentialRampToValueAtTime(500, t + 0.2);
      env(g, t, 0.22 * v, 0.003, 0.28);
      a.connect(lp).connect(g).connect(dest); a.start(t); a.stop(t + 0.35);
    },
    click(t, dest, o = {}) {
      const osc = ctx.createOscillator(), g = ctx.createGain();
      osc.type = "square"; osc.frequency.value = o.acc ? 1760 : 1180;
      env(g, t, o.acc ? 0.22 : 0.14, 0.001, 0.035);
      osc.connect(g).connect(dest); osc.start(t); osc.stop(t + 0.06);
    },
    riser(t, dest, o = {}) {
      const dur = o.dur ?? 2;
      const n = noise(t, dur), bp = ctx.createBiquadFilter(), g = ctx.createGain();
      bp.type = "bandpass"; bp.Q.value = 3;
      bp.frequency.setValueAtTime(300, t); bp.frequency.exponentialRampToValueAtTime(7000, t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.32, t + dur * 0.95); g.gain.linearRampToValueAtTime(0.0001, t + dur);
      n.connect(bp).connect(g).connect(dest);
    }
  };

  function reverb(seconds = 2.4) {
    ensure();
    if (!revIR) {
      const len = Math.floor(ctx.sampleRate * seconds);
      revIR = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const d = revIR.getChannelData(c);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
      }
    }
    const cv = ctx.createConvolver();
    cv.buffer = revIR;
    return cv;
  }

  // ---------------- trasporto (sequencer a sedicesimi) ----------------
  class Transport {
    constructor(o = {}) {
      this.bpm = o.bpm || 124;
      this.onStep = o.onStep || (() => {});
      this.onDraw = o.onDraw || (() => {});
      this.onStop = o.onStop || (() => {});
      this.swing = 0;
      this.playing = false;
      this.q = [];
      transports.add(this);
    }
    get spb() { return 60 / this.bpm / 4; }
    start() {
      if (!ensure()) return;
      stopAll(this);
      if (this.playing) return;
      this.playing = true;
      this.step = 0;
      this.next = ctx.currentTime + 0.08;
      this.t0 = this.next;
      this.q = [];
      this.timer = setInterval(() => this.tick(), 25);
      this.tick();
      const loop = () => {
        if (!this.playing) return;
        const ct = ctx.currentTime;
        while (this.q.length && this.q[0].t <= ct) { const e = this.q.shift(); this.onDraw(e.step, e.t); }
        this.raf = requestAnimationFrame(loop);
      };
      this.raf = requestAnimationFrame(loop);
      SZ.emit("transport", true);
    }
    tick() {
      while (this.next < ctx.currentTime + 0.13) {
        let t = this.next;
        if (this.swing && this.step % 2 === 1) t += this.swing * this.spb * 0.66;
        try { this.onStep(this.step, t); } catch (e) { console.error(e); }
        this.q.push({ step: this.step, t: this.next });
        this.step++;
        this.next += this.spb;
      }
    }
    stop() {
      if (!this.playing) return;
      this.playing = false;
      clearInterval(this.timer);
      cancelAnimationFrame(this.raf);
      this.q = [];
      this.onStop();
      SZ.emit("transport", false);
    }
    toggle() { this.playing ? this.stop() : this.start(); return this.playing; }
    dispose() { this.stop(); transports.delete(this); }
  }

  function stopAll(except) { transports.forEach((tr) => { if (tr !== except) tr.stop(); }); }
  function disposeAll() { transports.forEach((tr) => tr.dispose()); }

  // ---------------- suoni d'interfaccia ----------------
  function ui(kind) {
    if (!SZ.store || !SZ.store.s.settings.sound) return;
    if (!ensure()) return;
    const t = ctx.currentTime + 0.01;
    const blip = (f, tt, d, type = "sine", vol = 0.12) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = type; o.frequency.value = f;
      env(g, tt, vol, 0.004, d);
      o.connect(g).connect(master); o.start(tt); o.stop(tt + d + 0.05);
    };
    if (kind === "ok") { blip(784, t, 0.12); blip(1175, t + 0.08, 0.2); }
    else if (kind === "no") { blip(196, t, 0.18, "triangle", 0.16); }
    else if (kind === "tap") { blip(1400, t, 0.03, "sine", 0.05); }
    else if (kind === "win") { [523, 659, 784, 1047].forEach((f, i) => blip(f, t + i * 0.09, 0.25, "triangle", 0.13)); }
    else if (kind === "flip") { blip(600, t, 0.05, "sine", 0.06); blip(900, t + 0.04, 0.06, "sine", 0.05); }
  }

  SZ.audio = {
    ensure, now, mtof, I, reverb, Transport, stopAll, disposeAll, ui,
    get ctx() { return ctx; },
    get out() { ensure(); return master; }
  };

  // sblocca l'audio al primo tocco (richiesto dai browser)
  const unlock = () => { ensure(); window.removeEventListener("pointerdown", unlock); };
  window.addEventListener("pointerdown", unlock);
  document.addEventListener("visibilitychange", () => { if (document.hidden) stopAll(); });
})();
