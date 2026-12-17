/* Illustrazioni vettoriali disegnate per il manuale (forme semplici, niente screenshot). */
(function () {
  const SZ = (window.SZ = window.SZ || {});
  const C = { a: "#ffb547", c: "#ff6b5b", l: "#c2f261", y: "#52dcf2", v: "#a78bfa", p: "#ff7ac6", w: "#f5f1e8", m: "#a9abc2", d: "#262b42", k: "#0d0f18", g: "#3a3f58" };
  const txt = (x, y, s, o = {}) => `<text x="${x}" y="${y}" fill="${o.f || C.m}" font-size="${o.s || 11}" font-family="${o.mono ? "Mono, monospace" : "DM Sans, sans-serif"}" font-weight="${o.w || 700}" text-anchor="${o.a || "middle"}">${s}</text>`;
  const rr = (x, y, w, h, f, r = 6, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${extra}/>`;
  const arrow = (x1, y1, x2, y2, col = C.m) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${col}" stroke-width="2.5" stroke-dasharray="4 4" class="flowdot" fill="none"/><path d="M${x2 - 7} ${y2 - 5}L${x2} ${y2}L${x2 - 7} ${y2 + 5}" stroke="${col}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
  const wave = (x, y, w, h, col, seed = 1, n = 60) => {
    let d = "";
    for (let i = 0; i < n; i++) {
      const xx = x + (i / n) * w;
      const amp = (Math.abs(Math.sin(i * 0.9 * seed) * Math.cos(i * 0.31 + seed)) * 0.8 + 0.15) * h / 2 * (i % 8 < 2 ? 1 : 0.55);
      d += `M${xx.toFixed(1)} ${(y - amp).toFixed(1)}L${xx.toFixed(1)} ${(y + amp).toFixed(1)}`;
    }
    return `<path d="${d}" stroke="${col}" stroke-width="2" stroke-linecap="round"/>`;
  };

  const A = {
    daw: () => {
      let s = rr(60, 18, 200, 128, C.d, 16, `stroke="${C.g}"`);
      s += rr(72, 30, 176, 22, C.k, 6) + `<circle cx="84" cy="41" r="5" fill="${C.l}"/>` + txt(160, 45, "124.00 BPM", { f: "#8dffb5", mono: 1, s: 11 });
      // tasti, mixer, waveform
      for (let i = 0; i < 7; i++) s += rr(76 + i * 12, 108, 10, 28, C.w, 2);
      for (let i = 0; i < 4; i++) { s += rr(176 + i * 18, 64, 4, 70, C.k, 2) + rr(170 + i * 18, 80 + (i * 13) % 34, 16, 8, C.m, 2); }
      s += wave(76, 80, 84, 26, C.a, 1.3, 30);
      // satelliti
      s += `<circle cx="28" cy="50" r="16" fill="none" stroke="${C.y}" stroke-width="2.5"/><rect x="23" y="40" width="10" height="16" rx="5" fill="${C.y}"/>` + txt(28, 86, "mic", { s: 10 });
      s += `<circle cx="292" cy="50" r="16" fill="none" stroke="${C.p}" stroke-width="2.5"/><circle cx="292" cy="50" r="6" fill="${C.p}"/>` + txt(292, 86, "cassa", { s: 10 });
      s += arrow(46, 52, 58, 60, C.y) + arrow(262, 60, 274, 52, C.p);
      return s;
    },
    bar: () => {
      let s = "";
      const x0 = 20, w = 280, cw = w / 16;
      for (let i = 0; i < 16; i++) {
        const isBeat = i % 4 === 0;
        s += rr(x0 + i * cw + 1.5, isBeat ? 46 : 60, cw - 3, isBeat ? 50 : 36, isBeat ? C.a : C.g, 4);
      }
      for (let b = 0; b < 4; b++) s += txt(x0 + b * cw * 4 + cw * 2, 36, "battito " + (b + 1), { f: C.w, s: 11 });
      s += `<path d="M${x0} 112H${x0 + w}" stroke="${C.m}" stroke-width="2"/><path d="M${x0} 106v12M${x0 + w} 106v12" stroke="${C.m}" stroke-width="2"/>`;
      s += txt(160, 134, "1 battuta = 4 battiti = 16 sedicesimi", { f: C.w, s: 12 });
      return s;
    },
    audiomidi: () => {
      let s = rr(12, 20, 140, 118, C.k, 12, `stroke="${C.g}"`) + txt(82, 40, "AUDIO", { f: C.a, s: 12 });
      s += wave(24, 90, 116, 60, C.a, 2.1, 46);
      s += rr(168, 20, 140, 118, C.k, 12, `stroke="${C.g}"`) + txt(238, 40, "MIDI", { f: C.y, s: 12 });
      for (let i = 0; i < 6; i++) s += `<path d="M176 ${56 + i * 12}H300" stroke="${C.d}" stroke-width="1"/>`;
      [[180, 104, 26], [212, 80, 18], [236, 92, 26], [268, 68, 30]].forEach(([x, y, w]) => (s += rr(x, y, w, 9, C.y, 3)));
      s += txt(82, 154, "il suono registrato", { s: 11 }) + txt(238, 154, "le istruzioni: quale nota, quando", { s: 11 });
      return s;
    },
    tracks: () => {
      const rows = [["Audio", C.a], ["MIDI", C.y], ["Return", C.v], ["Group", C.l], ["Main", C.c]];
      let s = "";
      rows.forEach(([n, col], i) => {
        const y = 14 + i * 29;
        s += rr(14, y, 74, 24, col, 6) + txt(51, y + 16, n, { f: "#120f08", s: 11.5 });
        s += rr(96, y, 210, 24, C.k, 6);
        if (i < 2) s += rr(100 + i * 30, y + 4, 90, 16, col, 4, 'opacity=".55"');
        if (i === 2) s += txt(200, y + 16, "effetti condivisi (riverbero, delay)", { s: 10 });
        if (i === 3) s += txt(200, y + 16, "raccoglie più tracce", { s: 10 });
        if (i === 4) s += txt(200, y + 16, "l'uscita finale verso le casse", { s: 10 });
      });
      return s;
    },
    session: () => {
      const cols = [C.a, C.y, C.v, C.l];
      let s = "";
      ["Drums", "Bass", "Chords", "Perc"].forEach((n, c) => {
        s += txt(46 + c * 62, 18, n, { s: 10.5, f: C.w });
        for (let r = 0; r < 3; r++) {
          const has = !(c === 2 && r === 0) && !(c === 1 && r === 0);
          s += rr(16 + c * 62, 26 + r * 40, 58, 34, has ? cols[c] : C.d, 7, has && r === 1 ? `stroke="#fff" stroke-width="2"` : "");
          if (has) s += `<path d="M${24 + c * 62} ${37 + r * 40}l9 6-9 6z" fill="#120f08" opacity=".7"/>`;
        }
      });
      for (let r = 0; r < 3; r++) { s += rr(268, 26 + r * 40, 40, 34, C.g, 7) + `<path d="M282 ${37 + r * 40}l10 6-10 6z" fill="${C.l}"/>`; }
      s += txt(288, 18, "Scene", { s: 10.5, f: C.l });
      s += `<path d="M10 85H312" stroke="#fff" stroke-width="1.5" stroke-dasharray="3 4" opacity=".5"/>` + txt(160, 160, "colonne = tracce · righe = scene", { s: 11 });
      return s;
    },
    arrangement: () => {
      let s = rr(10, 14, 300, 18, C.k, 5);
      for (let i = 0; i <= 8; i++) s += txt(18 + i * 36, 27, String(1 + i * 8), { s: 9, mono: 1, a: "start" });
      const lanes = [[C.a, [[0, 8], [1, 8]]], [C.y, [[2, 6]]], [C.v, [[3, 3], [6, 2]]], [C.l, [[1, 7]]]];
      lanes.forEach(([col, segs], i) => {
        const y = 40 + i * 26;
        s += rr(10, y, 300, 22, C.d, 5);
        segs.forEach(([st, len]) => (s += rr(12 + st * 36, y + 2, len * 36 - 4, 18, col, 4)));
      });
      s += `<path d="M120 34V146" stroke="#fff" stroke-width="2"/><path d="M114 34h12l-6 8z" fill="#fff"/>`;
      s += txt(160, 164, "il tempo scorre da sinistra a destra", { s: 11 });
      return s;
    },
    drumrack: () => {
      const names = ["Kick", "Clap", "Hat", "Open", "Snare", "Rim", "Tom", "Ride", "Perc", "Shk", "Cow", "Crash", "FX1", "FX2", "Vox", "Ride2"];
      const cols = [C.a, C.c, C.y, C.l];
      let s = "";
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) {
        const i = (3 - r) * 4 + c, x = 70 + c * 46, y = 8 + r * 38;
        s += rr(x, y, 40, 32, i < 4 ? cols[i] : C.d, 7, i === 0 ? `stroke="#fff" stroke-width="2"` : "");
        s += txt(x + 20, y + 20, names[i], { s: 9.5, f: i < 4 ? "#120f08" : C.m });
      }
      s += txt(262, 150, "C1", { s: 10, mono: 1, f: C.a }) + `<path d="M252 146L112 146" stroke="${C.a}" stroke-width="1.5" stroke-dasharray="3 3"/>`;
      return s;
    },
    chain: () => {
      let s = "";
      const box = (x, col, t, k) => rr(x, 50, 86, 70, C.d, 12, `stroke="${col}" stroke-width="2"`) + txt(x + 43, 80, t, { f: C.w, s: 12 }) + txt(x + 43, 100, k, { f: col, s: 9.5, mono: 1 });
      s += box(8, C.l, "Arpeggiator", "MIDI FX") + arrow(98, 85, 114, 85) + box(116, C.a, "Drift", "STRUMENTO") + arrow(206, 85, 222, 85) + box(224, C.y, "Reverb", "AUDIO FX");
      s += txt(51, 40, "note", { s: 10.5 }) + txt(159, 40, "note → suono", { s: 10.5 }) + txt(267, 40, "suono", { s: 10.5 });
      s += txt(160, 150, "il segnale scorre da sinistra a destra", { s: 11 });
      return s;
    },
    velocity: () => {
      let s = "";
      [100, 40, 75, 25, 100, 55, 85, 35].forEach((v, i) => {
        const x = 30 + i * 34;
        s += rr(x, 20, 26, 12, C.v, 3, `opacity="${0.35 + v / 160}"`);
        s += rr(x + 9, 140 - v, 8, v, C.v, 3) + `<circle cx="${x + 13}" cy="${140 - v}" r="5" fill="${C.w}"/>`;
      });
      s += txt(160, 162, "velocity: quanto forte viene suonata ogni nota", { s: 11 });
      return s;
    },
    quantize: () => {
      let s = "";
      for (let i = 0; i <= 8; i++) s += `<path d="M${20 + i * 35} 20V140" stroke="${i % 2 ? C.d : C.g}" stroke-width="${i % 2 ? 1 : 2}"/>`;
      [[0, 7], [2, -9], [4, 6], [6, -6]].forEach(([g, off], i) => {
        const y = 36 + i * 26, gx = 20 + g * 35;
        s += rr(gx + off, y, 30, 12, C.c, 3, 'opacity=".35"') + rr(gx, y + 0, 30, 12, C.v, 3) + `<path d="M${gx + off + 15} ${y + 6}L${gx + 15} ${y + 6}" stroke="#fff" stroke-width="1.5"/>`;
      });
      s += txt(160, 160, "quantizzare = calamitare le note sulla griglia", { s: 11 });
      return s;
    },
    scale: () => {
      let s = "";
      const white = [0, 2, 4, 5, 7, 9, 11], inA = [9, 11, 0, 2, 4, 5, 7];
      const nm = ["C", "D", "E", "F", "G", "A", "B"];
      white.forEach((n, i) => { s += rr(34 + i * 36, 30, 34, 100, inA.includes(n) ? "#d9ccff" : C.w, 4) + txt(51 + i * 36, 120, nm[i], { f: "#333", s: 11 }); });
      [1, 3, 6, 8, 10].forEach((n) => { const pos = { 1: 0, 3: 1, 6: 3, 8: 4, 10: 5 }[n]; s += rr(56 + pos * 36, 30, 24, 60, "#1b1d2b", 3); });
      s += txt(160, 156, "La minore: solo i tasti bianchi, partendo da A", { s: 11 });
      return s;
    },
    mixer: () => {
      let s = "";
      ["Kick", "Bass", "Chords", "Hats", "A·Rev", "Main"].forEach((n, i) => {
        const x = 20 + i * 48, col = i === 4 ? C.v : i === 5 ? C.c : C.a;
        s += rr(x, 14, 40, 140, C.d, 8) + txt(x + 20, 30, n, { s: 9.5, f: C.w });
        s += rr(x + 18, 42, 4, 96, C.k, 2) + rr(x + 6, 60 + ((i * 23) % 50), 28, 10, C.m, 3);
      });
      return s;
    },
    send: () => {
      let s = rr(10, 20, 90, 44, C.d, 10, `stroke="${C.a}" stroke-width="2"`) + txt(55, 47, "Clap", { f: C.w, s: 12 });
      s += rr(10, 96, 90, 44, C.d, 10, `stroke="${C.y}" stroke-width="2"`) + txt(55, 123, "Chords", { f: C.w, s: 12 });
      s += rr(130, 56, 90, 50, C.d, 10, `stroke="${C.v}" stroke-width="2"`) + txt(175, 78, "Return A", { f: C.w, s: 11.5 }) + txt(175, 94, "Reverb", { f: C.v, s: 10, mono: 1 });
      s += rr(246, 56, 64, 50, C.c, 10) + txt(278, 86, "Main", { f: "#120f08", s: 12 });
      s += arrow(100, 42, 128, 70, C.a) + arrow(100, 118, 128, 92, C.y) + arrow(220, 81, 244, 81, C.v);
      s += `<path d="M100 32 C 190 0, 230 20, 262 52" stroke="${C.m}" stroke-width="1.5" fill="none" opacity=".5"/>`;
      s += txt(160, 160, "un solo riverbero, condiviso da più tracce", { s: 11 });
      return s;
    },
    sidechain: () => {
      let s = "";
      for (let b = 0; b < 4; b++) {
        const x = 20 + b * 70;
        s += rr(x, 18, 18, 26, C.a, 4) + txt(x + 9, 36, "K", { f: "#120f08", s: 11 });
        s += `<path d="M${x} 70 L${x} 126 C ${x + 18} 126, ${x + 26} 74, ${x + 70} 70" stroke="${C.y}" stroke-width="3" fill="none"/>`;
      }
      s += `<path d="M20 70H300" stroke="${C.g}" stroke-dasharray="3 4"/>` + txt(160, 156, "a ogni kick il volume del basso si abbassa e risale", { s: 11 });
      return s;
    },
    structure: () => {
      const secs = [["Intro", 16, 2, C.y], ["Groove", 16, 3, C.l], ["Break", 8, 1, C.v], ["Build", 8, 3.5, C.p], ["Drop", 16, 5, C.c], ["Outro", 16, 2, C.y]];
      let s = "", x = 10;
      const tot = secs.reduce((a, b) => a + b[1], 0), W = 300;
      let pts = [];
      secs.forEach(([n, len, e, col]) => {
        const w = (len / tot) * W;
        s += rr(x + 1, 120, w - 2, 26, col, 5) + txt(x + w / 2, 137, n, { f: "#120f08", s: 9.5 });
        pts.push([x + w / 2, 108 - e * 18]);
        x += w;
      });
      s += `<path d="M${pts.map((p) => p.join(" ")).join(" L")}" stroke="${C.w}" stroke-width="3" fill="none" stroke-linejoin="round"/>`;
      pts.forEach((p) => (s += `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="${C.w}"/>`));
      s += txt(10, 20, "energia", { a: "start", s: 10.5 });
      return s;
    },
    automation: () => {
      let s = rr(10, 16, 300, 120, C.k, 10, `stroke="${C.g}"`);
      for (let i = 1; i < 4; i++) s += `<path d="M${10 + i * 75} 16V136" stroke="${C.d}"/>`;
      s += `<path d="M14 124 L120 118 L230 60 L306 26" stroke="${C.c}" stroke-width="3" fill="none"/>`;
      [[14, 124], [120, 118], [230, 60], [306, 26]].forEach((p) => (s += `<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="${C.w}"/>`));
      s += txt(160, 158, "una linea che muove una manopola nel tempo", { s: 11 });
      return s;
    },
    warp: () => {
      let s = rr(10, 20, 300, 50, C.k, 8) + wave(16, 45, 288, 40, C.a, 0.7, 70);
      for (let i = 0; i < 5; i++) s += `<path d="M${20 + i * 70} 16l6 -8 6 8z" fill="${C.a}"/>`;
      s += rr(10, 92, 300, 50, C.k, 8) + wave(16, 117, 220, 40, C.y, 0.7, 54);
      s += txt(160, 160, "stesso audio, stretchato per seguire il tempo del progetto", { s: 11 });
      return s;
    },
    export: () => {
      let s = "";
      [["WAV", C.y, "qualità piena"], ["MP3", C.a, "leggero"], ["STEMS", C.v, "tracce separate"]].forEach(([n, col, d], i) => {
        const x = 26 + i * 98;
        s += `<path d="M${x} 24h52l18 18v78h-70z" fill="${C.d}" stroke="${col}" stroke-width="2"/><path d="M${x + 52} 24v18h18" fill="none" stroke="${col}" stroke-width="2"/>`;
        s += txt(x + 35, 86, n, { f: col, s: 14 }) + txt(x + 35, 144, d, { s: 10.5 });
      });
      return s;
    },
    plugin: () => {
      let s = rr(20, 40, 120, 80, C.d, 14, `stroke="${C.a}" stroke-width="2"`) + txt(80, 76, "Ableton", { f: C.w, s: 13 }) + txt(80, 96, "la DAW", { s: 10.5 });
      s += rr(184, 40, 120, 80, C.d, 14, `stroke="${C.v}" stroke-width="2"`) + txt(244, 76, "Serum 2", { f: C.w, s: 13 }) + txt(244, 96, "plug-in VST3 / AU", { s: 10.5 });
      s += `<path d="M140 72h16M140 88h16" stroke="${C.m}" stroke-width="4"/><rect x="156" y="64" width="28" height="32" rx="6" fill="${C.g}"/>`;
      s += txt(162, 146, "i plug-in si \"attaccano\" dentro Ableton", { s: 11 });
      return s;
    },
    group: () => {
      let s = "";
      ["Kick", "Clap", "Hats", "Perc"].forEach((n, i) => (s += rr(110, 16 + i * 30, 110, 24, C.d, 6) + txt(165, 32 + i * 30, n, { f: C.w, s: 11 })));
      s += `<path d="M96 18 C 80 18, 86 70, 70 70 C 86 70, 80 128, 96 128" stroke="${C.l}" stroke-width="3" fill="none"/>`;
      s += rr(14, 56, 56, 28, C.l, 7) + txt(42, 74, "DRUMS", { f: "#120f08", s: 10.5 });
      s += txt(160, 156, "un solo fader per tutta la batteria", { s: 11 });
      return s;
    },
    freeze: () => {
      let s = rr(20, 30, 200, 40, C.d, 8) + txt(70, 55, "Serum 2", { f: C.w, s: 12 }) + txt(160, 55, "CPU 38%", { f: C.c, s: 11, mono: 1 });
      s += rr(20, 96, 200, 40, "#1d3443", 8) + txt(70, 121, "Serum 2", { f: C.w, s: 12 }) + txt(160, 121, "CPU 2%", { f: C.l, s: 11, mono: 1 });
      s += `<g stroke="${C.y}" stroke-width="3" stroke-linecap="round"><path d="M270 70v60M244 85l52 30M244 115l52-30"/></g>`;
      s += arrow(120, 74, 120, 92, C.y);
      return s;
    },
    tempo: () => {
      let s = "";
      [[60, "lento"], [124, "house"], [170, "veloce"]].forEach(([bpm, n], i) => {
        const x = 54 + i * 106;
        s += `<circle cx="${x}" cy="66" r="40" fill="none" stroke="${[C.y, C.a, C.c][i]}" stroke-width="3"/>`;
        s += txt(x, 72, bpm, { f: C.w, s: 20 }) + txt(x, 130, n, { s: 11 });
        for (let k = 0; k < Math.round(bpm / 30); k++) s += `<circle cx="${x - 30 + k * 10}" cy="150" r="3" fill="${[C.y, C.a, C.c][i]}"/>`;
      });
      return s;
    },
    project: () => {
      let s = `<path d="M30 40h70l12 12h170v96H30z" fill="${C.d}" stroke="${C.a}" stroke-width="2"/>` + txt(60, 34, "Mia Traccia Project", { a: "start", f: C.a, s: 11 });
      [["Mia Traccia.als", C.w], ["Samples/", C.y], ["Backup/", C.m]].forEach(([n, col], i) => (s += rr(50, 64 + i * 26, 200, 20, C.k, 5) + txt(60, 78 + i * 26, n, { a: "start", f: col, s: 11, mono: 1 })));
      return s;
    }
  };

  // icone grandi per le card (glyph)
  const G = {
    disc: `<circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="50" cy="50" r="12" fill="currentColor"/>`,
    wave: `<path d="M10 50h10l6-26 10 52 10-40 10 28 8-14h26" stroke="currentColor" stroke-width="6" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`,
    keys: `<rect x="12" y="22" width="76" height="56" rx="6" fill="none" stroke="currentColor" stroke-width="5"/><path d="M31 22v56M50 22v56M69 22v56" stroke="currentColor" stroke-width="4"/>`,
    knob: `<circle cx="50" cy="54" r="30" fill="none" stroke="currentColor" stroke-width="6"/><path d="M50 54L66 34" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>`,
    grid: `<g fill="currentColor"><rect x="14" y="14" width="30" height="30" rx="6"/><rect x="56" y="14" width="30" height="30" rx="6" opacity=".5"/><rect x="14" y="56" width="30" height="30" rx="6" opacity=".5"/><rect x="56" y="56" width="30" height="30" rx="6"/></g>`,
    fader: `<path d="M30 12v76M70 12v76" stroke="currentColor" stroke-width="5"/><rect x="18" y="52" width="24" height="12" rx="3" fill="currentColor"/><rect x="58" y="28" width="24" height="12" rx="3" fill="currentColor"/>`,
    loop: `<path d="M22 50a28 28 0 0148-20M78 50a28 28 0 01-48 20" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/><path d="M70 14v18H52M30 86V68h18" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    stretch: `<path d="M10 50h80M10 50l14-12M10 50l14 12M90 50L76 38M90 50L76 62" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    stack: `<g fill="none" stroke="currentColor" stroke-width="5"><rect x="16" y="16" width="68" height="18" rx="5"/><rect x="16" y="41" width="68" height="18" rx="5"/><rect x="16" y="66" width="68" height="18" rx="5"/></g>`,
    plug: `<path d="M38 12v22M62 12v22M28 34h44v18a22 22 0 01-44 0zM50 74v16" stroke="currentColor" stroke-width="6" fill="none" stroke-linecap="round"/>`,
    star: `<path d="M50 10l12 26 28 3-21 19 6 28-25-14-25 14 6-28-21-19 28-3z" fill="currentColor"/>`,
    cloud: `<path d="M28 74h46a16 16 0 000-32 22 22 0 00-42-6 18 18 0 00-4 38z" fill="none" stroke="currentColor" stroke-width="6"/>`
  };

  SZ.art = {
    get(name) { return A[name] ? SZ.ui.svg(A[name](), "0 0 320 168") : null; },
    glyph(name, col) {
      const s = SZ.ui.svg(G[name] || G.disc, "0 0 100 100");
      s.setAttribute("class", "glyph");
      s.style.color = col || "currentColor";
      return s;
    },
    C
  };
})();
