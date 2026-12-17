/* Simulatori interattivi: ricreano i meccanismi di Ableton Live dentro il telefono. */
(function () {
  const SZ = (window.SZ = window.SZ || {});
  const { h, T, fmt, icon, toast, buzz, knob, fader, range, seg, playBtn, missions, helper } = SZ.ui;
  const A = () => SZ.audio;
  const I = new Proxy({}, { get: (_, k) => SZ.audio.I[k] });
  const ui = (k) => SZ.audio.ui(k);
  const W = {};

  // ---------- materiale musicale condiviso (La minore, 124 BPM) ----------
  const AM7 = [57, 60, 64, 67], FMAJ7 = [53, 57, 60, 64];
  const chordAt = (s) => (Math.floor(s / 16) % 2 === 0 ? AM7 : FMAJ7);
  const rootAt = (s) => (Math.floor(s / 16) % 2 === 0 ? 45 : 41);
  const groove = {
    kick: (s, t, d) => { if (s % 4 === 0) I.kick(t, d); },
    clap: (s, t, d) => { if (s % 16 === 4 || s % 16 === 12) I.clap(t, d); },
    hats: (s, t, d) => { if (s % 4 === 2) I.hat(t, d, { open: true, vel: 0.75 }); else if (s % 2 === 1) I.hat(t, d, { vel: 0.3 }); },
    bass: (s, t, d, o = {}) => { if (s % 4 === 2) I.bass(t, d, Object.assign({ note: rootAt(s), dur: 0.17 }, o)); },
    stab: (s, t, d, o = {}) => { if (s % 16 === 3 || s % 16 === 10) I.stab(t, d, Object.assign({ notes: chordAt(s), dur: 0.2 }, o)); }
  };
  SZ.groove = groove;

  // ---------- demo per i ganci ----------
  SZ.demos = {
    houseLoop() {
      const tr = new (A().Transport)({
        bpm: 124,
        onStep: (s, t) => { const d = A().out; groove.kick(s, t, d); groove.clap(s, t, d); groove.hats(s, t, d); groove.bass(s, t, d); groove.stab(s, t, d); if (s % 2 === 0 && s % 16 > 7) I.shaker(t, d, { vel: 0.5 }); },
        onStop: () => btn.setState(false)
      });
      const btn = playBtn(() => tr.toggle());
      return { btn, stop: () => tr.dispose() };
    },
    kickOnly() {
      const tr = new (A().Transport)({ bpm: 124, onStep: (s, t) => groove.kick(s, t, A().out), onStop: () => btn.setState(false) });
      const btn = playBtn(() => tr.toggle());
      return { btn, stop: () => tr.dispose() };
    },
    pump() {
      let g;
      const tr = new (A().Transport)({
        bpm: 124,
        onStep: (s, t) => {
          const ctx = A().ctx;
          if (!g) { g = ctx.createGain(); g.connect(A().out); }
          groove.kick(s, t, A().out); groove.hats(s, t, A().out);
          if (s % 16 === 0) I.pad(t, g, { notes: chordAt(s), dur: tr.spb * 16 });
          if (s % 4 === 0) { g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(1, t); g.gain.linearRampToValueAtTime(0.12, t + 0.012); g.gain.setTargetAtTime(1, t + 0.03, 0.09); }
        },
        onStop: () => btn.setState(false)
      });
      const btn = playBtn(() => tr.toggle());
      return { btn, stop: () => tr.dispose() };
    }
  };

  const card = (b, ...kids) => h("div.card.clip", h("h3", b.title), b.intro ? T("p.muted", b.intro) : null, ...kids);

  // =====================================================================
  // TEMPO LAB: BPM, battiti, battute, posizione
  // =====================================================================
  W.tempo = (b, cx) => {
    let bpm = 100, sub = "off";
    const ms = missions([
      { id: "play", t: "Premi **play** e conta 1-2-3-4 con le luci" },
      { id: "house", t: "Porta il tempo nella zona **house** (115–130)" },
      { id: "sub", t: "Ascolta i **sedicesimi** (tocca 1/16)" },
      { id: "tap", t: "Usa **Tap**: batti almeno 4 volte a tempo" }
    ]);
    ms.onAll = () => cx.done();
    const lcd = h("div.lcd.big", "100.00");
    const pos = h("div.lcd.amber", "1. 1. 1");
    const leds = h("div.leds", [0, 1, 2, 3].map(() => h("i")));
    const genre = h("div.small.muted", { style: { minHeight: "22px" } });
    const zones = [
      [60, 100, "Hip-hop", "#52dcf2"], [115, 130, "House", "#ffb547"], [120, 140, "Techno", "#ff6b5b"], [145, 160, "Hard", "#ff7ac6"], [170, 176, "DnB", "#a78bfa"]
    ];
    const MIN = 60, MAX = 180;
    const zbar = h("div.zones", { style: { height: "50px" } }, zones.map(([a, z, n, c], i) => h("span", { style: { left: ((a - MIN) / (MAX - MIN)) * 100 + "%", width: ((z - a) / (MAX - MIN)) * 100 + "%", background: c, top: (i === 2 ? 25 : 0) + "px" } }, n)));
    const nameFor = (v) => {
      const z = zones.filter(([a, zz]) => v >= a && v <= zz).map((x) => (x[2] === "Hard" ? "Hard techno" : x[2] === "DnB" ? "Drum & bass" : x[2]));
      return z.length ? "Zona: **" + z.join(" / ") + "**" : "Tempo fuori dalle zone tipiche";
    };
    const setBpm = (v) => {
      bpm = Math.max(MIN, Math.min(MAX, v)); tr.bpm = bpm; lcd.textContent = bpm.toFixed(2);
      sl.value = bpm; sl.paint(); genre.innerHTML = fmt(nameFor(bpm));
      if (bpm >= 115 && bpm <= 130 && tr.playing) ms.tick("house");
    };
    const tr = new (A().Transport)({
      bpm,
      onStep: (s, t) => {
        const d = A().out;
        if (s % 4 === 0) I.kick(t, d, { vel: s % 16 === 0 ? 1 : 0.8 });
        if (sub === "q" && s % 4 === 0) I.click(t, d, { acc: s % 16 === 0 });
        if (sub === "e" && s % 2 === 0) I.hat(t, d, { vel: s % 4 === 0 ? 0.25 : 0.45 });
        if (sub === "off" && s % 4 === 2) I.hat(t, d, { open: true, vel: 0.6 });
        if (sub === "s") I.hat(t, d, { vel: s % 4 === 0 ? 0.2 : s % 2 ? 0.3 : 0.45 });
      },
      onDraw: (s) => {
        const beat = Math.floor(s / 4) % 4;
        Array.from(leds.children).forEach((l, i) => { l.classList.toggle("on", i === beat && s % 4 < 2); l.classList.toggle("acc", i === 0); });
        pos.textContent = (Math.floor(s / 16) + 1) + ". " + (beat + 1) + ". " + ((s % 4) + 1);
        if (s >= 16) ms.tick("play");
        if (bpm >= 115 && bpm <= 130) ms.tick("house");
        if (sub === "s" && s % 16 === 15) ms.tick("sub");
      },
      onStop: () => { pb.setState(false); Array.from(leds.children).forEach((l) => l.classList.remove("on")); }
    });
    cx.onLeave(() => tr.dispose());
    const pb = playBtn(() => tr.toggle());
    const sl = range({ min: MIN, max: MAX, step: 1, value: bpm, label: "BPM", onInput: (v) => setBpm(v) });
    const minus = h("button.icon-btn", { type: "button", "aria-label": "meno" }, "−");
    const plus = h("button.icon-btn", { type: "button", "aria-label": "più" }, "+");
    minus.onclick = () => setBpm(bpm - 1); plus.onclick = () => setBpm(bpm + 1);
    let taps = [];
    const tap = h("button.btn", { type: "button" }, "TAP");
    tap.onclick = () => {
      const now = performance.now(); ui("tap"); buzz(10);
      taps = taps.filter((x) => now - x < 2500); taps.push(now);
      if (taps.length >= 2) {
        const iv = (taps[taps.length - 1] - taps[0]) / (taps.length - 1);
        setBpm(Math.round(60000 / iv));
      }
      if (taps.length >= 4) ms.tick("tap");
    };
    // 1/4 = click sui battiti · 1/8 = hat sugli ottavi · levare = hat a metà tra i battiti · 1/16 = tutti i sedicesimi
    const subSeg = seg([["q", "1/4"], ["e", "1/8"], ["off", "levare"], ["s", "1/16"]], "off", (v) => { sub = v; });
    setBpm(bpm);
    const rig = h("div.rig",
      h("div.rig-bar", pb, h("div", lcd, h("div.tiny.muted", { style: { marginTop: "4px" } }, "BPM · battiti al minuto")), h("div.row", { style: { marginLeft: "auto", gap: "6px" } }, minus, plus)),
      sl, zbar, genre,
      h("div.row.between", { style: { marginTop: "10px" } }, h("div", pos, h("div.tiny.muted", { style: { marginTop: "4px" } }, "battuta.battito.sedicesimo")), leds),
      h("div.row.between", { style: { marginTop: "14px", alignItems: "end" } }, h("div", h("div.tiny.muted", { style: { marginBottom: "6px" } }, "Cosa suona sopra la cassa"), subSeg), tap));
    return card(b, rig, ms);
  };

  // =====================================================================
  // MAPPA DELL'INTERFACCIA (hotspot) + modalità "trova"
  // =====================================================================
  W.liveMap = (b, cx) => {
    const Z = b.zones; // [{id, t, s, tt, x,y,w,h}]
    const C = SZ.art.C;
    const r = (x, y, w, hh, f, rx = 4, ex = "") => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${rx}" fill="${f}" ${ex}/>`;
    // disegno schematico ispirato al layout di Live (non è uno screenshot)
    let m = r(0, 0, 360, 240, "#151826", 0);
    m += r(4, 4, 352, 22, "#232740") + `<circle cx="18" cy="15" r="4" fill="${C.l}"/>` + r(28, 8, 44, 14, "#07130d", 3) + `<text x="50" y="19" fill="#8dffb5" font-size="9" font-family="Mono,monospace" text-anchor="middle">124.00</text>`;
    m += `<path d="M150 9l9 6-9 6z" fill="${C.w}"/>` + r(164, 9, 11, 11, C.w, 2) + `<circle cx="187" cy="15" r="5.5" fill="${C.c}"/>` + r(200, 8, 34, 14, "#1a1d2c", 3) + `<text x="217" y="19" fill="${C.m}" font-size="8" text-anchor="middle" font-family="DM Sans">1 Bar</text>`;
    m += r(312, 8, 18, 14, C.a, 3) + r(332, 8, 18, 14, "#3a3f58", 3);
    m += r(4, 30, 74, 206, "#1b1e2e");
    ["Suoni", "Batterie", "Strumenti", "Effetti", "Plug-in", "Clip", "Campioni"].forEach((n, i) => (m += `<text x="12" y="${48 + i * 18}" fill="${i === 1 ? C.a : C.m}" font-size="9" font-family="DM Sans" font-weight="700">${n}</text>`));
    const cols = [C.a, C.y, C.v, C.l];
    for (let c = 0; c < 4; c++) {
      m += r(82 + c * 54, 30, 50, 12, "#2a2f47", 3) + `<text x="${107 + c * 54}" y="39" fill="${cols[c]}" font-size="7.5" font-family="DM Sans" font-weight="700" text-anchor="middle">${["Drums", "Bass", "Keys", "Perc"][c]}</text>`;
      for (let k = 0; k < 4; k++) { const has = (c + k) % 3 !== 2; m += r(82 + c * 54, 46 + k * 18, 50, 15, has ? cols[c] : "#23263a", 3, has ? 'opacity=".85"' : ""); }
      m += r(82 + c * 54, 120, 50, 36, "#1f2234", 3) + r(105 + c * 54, 124, 3, 28, "#0b0c14", 1) + r(98 + c * 54, 132 + c * 4, 17, 6, C.m, 2);
    }
    m += r(300, 30, 34, 12, "#3a2f20", 3);
    for (let k = 0; k < 4; k++) m += r(300, 46 + k * 18, 34, 15, "#2a2f47", 3) + `<path d="M313 ${50 + k * 18}l7 4-7 4z" fill="${C.l}"/>`;
    m += r(300, 120, 34, 36, "#2d2a1f", 3);
    m += r(338, 30, 18, 126, "#1d2a3a", 3) + `<text x="347" y="96" fill="${C.y}" font-size="8" font-family="DM Sans" font-weight="700" text-anchor="middle" transform="rotate(-90 347 96)">LEARN</text>`;
    m += r(82, 160, 274, 76, "#1b1e2e");
    [["Drift", C.a], ["Auto Filter", C.y], ["Reverb", C.v]].forEach(([n, col], i) => (m += r(88 + i * 88, 168, 82, 60, "#262b42", 5, `stroke="${col}"`) + `<text x="${129 + i * 88}" y="184" fill="${C.w}" font-size="9" font-family="DM Sans" font-weight="700" text-anchor="middle">${n}</text><circle cx="${129 + i * 88}" cy="206" r="10" fill="none" stroke="${col}" stroke-width="3"/>`));
    let zonesSvg = "";
    Z.forEach((z) => (zonesSvg += `<g class="hs-zone" data-id="${z.id}"><rect class="hit" x="${z.x}" y="${z.y}" width="${z.w}" height="${z.h}" rx="6"/><circle class="ping" cx="${z.x + z.w - 8}" cy="${z.y + 8}" r="4.5"/><circle class="pdot" cx="${z.x + z.w - 8}" cy="${z.y + 8}" r="4"/></g>`));
    const map = SZ.ui.svg(m + zonesSvg, "0 0 360 240");
    const wrap = h("div.hs-wrap", map);
    const info = h("div.hs-info");
    const seen = new Set();
    const prog = h("div.small.muted", { style: { marginTop: "8px" } });
    const findBox = h("div.hs-find");
    let mode = "explore", fq = 0, fErr = 0;
    const setProg = () => (prog.innerHTML = fmt(mode === "explore" ? "Zone scoperte: **" + seen.size + "/" + Z.length + "**" : ""));
    const showZone = (z) => {
      info.innerHTML = "";
      info.append(h("div.card", { style: { padding: "14px" } },
        h("div.row.between", h("b", { style: { fontSize: "17px", color: "var(--amber)" } }, z.t), z.key ? h("span", { html: SZ.ui.keys(z.key) }) : null),
        h("p", { html: "<b style='color:var(--amber)'>Da zero · </b>" + fmt(z.s), style: { marginTop: "8px" } }),
        h("p", { html: "<b style='color:var(--cyan)'>Tecnico · </b>" + fmt(z.tt) })));
    };
    map.querySelectorAll(".hs-zone").forEach((g) => {
      g.addEventListener("click", () => {
        const z = Z.find((x) => x.id === g.dataset.id);
        if (mode === "find") return find(z, g);
        map.querySelectorAll(".hs-zone").forEach((x) => x.classList.remove("on"));
        g.classList.add("on", "seen"); ui("tap"); buzz(8);
        seen.add(z.id); showZone(z); setProg();
        if (seen.size === Z.length && !findBox.childElementCount) startFind();
      });
    });
    function startFind() {
      const go = h("button.btn.pri.block", { type: "button" }, icon("target"), "Ora mettiti alla prova");
      go.onclick = () => { mode = "find"; fq = 0; info.innerHTML = ""; setProg(); map.querySelectorAll(".hs-zone").forEach((x) => x.classList.remove("on")); askFind(); go.remove(); };
      findBox.append(go);
    }
    function askFind() {
      findBox.innerHTML = "";
      if (fq >= b.find.length) {
        mode = "explore";
        findBox.append(h("div.why", { html: fmt(fErr === 0 ? "Hai trovato tutto al primo colpo. La mappa di Live è nella tua testa." : "Fatto. Gli errori sono normali: la memoria spaziale si costruisce così.") }));
        cx.done(); return;
      }
      const f = b.find[fq];
      findBox.append(h("div.card", { style: { padding: "14px" } }, h("div.qcount", "TROVA " + (fq + 1) + "/" + b.find.length), T("div.q-text", f.q, { style: { marginTop: "6px", marginBottom: 0 } }), h("div.small.muted", "Tocca la zona giusta sulla mappa.")));
    }
    function find(z, g) {
      const f = b.find[fq];
      if (z.id === f.a) {
        g.classList.add("on"); ui("ok"); buzz(15);
        setTimeout(() => g.classList.remove("on"), 700);
        fq++; askFind();
      } else { fErr++; ui("no"); buzz([15, 30, 15]); toast("Quella è: **" + z.t + "**. Riprova"); }
    }
    setProg();
    if (cx.isDone()) startFind();
    return card(b, wrap, prog, info, findBox);
  };

  // =====================================================================
  // SESSION VIEW: clip, scene, quantizzazione di lancio
  // =====================================================================
  W.session = (b, cx) => {
    const TR = [
      { n: "Drums", c: "#ffb547" }, { n: "Bass", c: "#52dcf2" }, { n: "Chords", c: "#a78bfa" }, { n: "Perc", c: "#c2f261" }
    ];
    const CL = {
      dIntro: { n: "Kick + hat", len: 16, f: (s, t, d) => { groove.kick(s, t, d); if (s % 4 === 2) I.hat(t, d, { vel: 0.5 }); } },
      dGroove: { n: "House beat", len: 16, f: (s, t, d) => { groove.kick(s, t, d); groove.clap(s, t, d); groove.hats(s, t, d); } },
      dDrop: { n: "Full beat", len: 16, f: (s, t, d) => { groove.kick(s, t, d); groove.clap(s, t, d); groove.hats(s, t, d); if (s % 16 === 14) I.clap(t, d, { vel: 0.4 }); } },
      bGroove: { n: "Offbeat", len: 32, f: (s, t, d) => groove.bass(s, t, d) },
      bDrop: { n: "Rolling", len: 32, f: (s, t, d) => { if (s % 4 === 2) I.bass(t, d, { note: rootAt(s), dur: 0.12 }); if (s % 4 === 3) I.bass(t, d, { note: rootAt(s) + 12, dur: 0.08, vel: 0.6 }); } },
      cGroove: { n: "Stab", len: 32, f: (s, t, d) => groove.stab(s, t, d) },
      cDrop: { n: "Stab +", len: 32, f: (s, t, d) => { groove.stab(s, t, d); if (s % 16 === 6) I.stab(t, d, { notes: chordAt(s), dur: 0.12, vel: 0.6 }); } },
      cBreak: { n: "Pad", len: 32, f: (s, t, d) => { if (s % 16 === 0) I.pad(t, d, { notes: chordAt(s), dur: 60 / 124 * 4 }); } },
      pShk: { n: "Shaker", len: 16, f: (s, t, d) => { if (s % 2 === 0) I.shaker(t, d, { vel: s % 4 === 2 ? 0.7 : 0.4 }); } },
      pConga: { n: "Conga", len: 16, f: (s, t, d) => { if ([3, 7, 11, 14].includes(s)) I.perc(t, d, { f: s === 14 ? 330 : 420 }); if (s % 2 === 0) I.shaker(t, d, { vel: 0.35 }); } }
    };
    const SC = [
      { n: "Intro", c: ["dIntro", null, null, "pShk"] },
      { n: "Groove", c: ["dGroove", "bGroove", "cGroove", "pShk"] },
      { n: "Drop", c: ["dDrop", "bDrop", "cDrop", "pConga"] },
      { n: "Break", c: [null, null, "cBreak", null] }
    ];
    let quant = "bar";
    const playing = [null, null, null, null];   // {key, start}
    const pending = [undefined, undefined, undefined, undefined]; // key | null(stop)
    const ms = missions([
      { id: "drums", t: "Lancia un clip della colonna **Drums**" },
      { id: "bass", t: "Aggiungi il **basso** mentre la batteria suona" },
      { id: "scene", t: "Lancia una **scena** intera con ▶ a destra" },
      { id: "stop", t: "Ferma **una sola** traccia con il suo quadratino" },
      { id: "none", t: "Metti la quantizzazione su **Nessuna** e lancia un clip: senti che entra fuori tempo?" }
    ]);
    ms.onAll = () => cx.done();
    const slots = [];
    const grid = h("div.sess");
    TR.forEach((tk) => grid.append(h("div.th", { style: { color: tk.c } }, tk.n)));
    grid.append(h("div.th", "Scene"));
    SC.forEach((sc, si) => {
      slots[si] = [];
      sc.c.forEach((key, ti) => {
        let el;
        if (key) {
          el = h("button.slot.has", { type: "button", style: { "--cc": TR[ti].c } }, h("i.tri"), h("span.cn", CL[key].n), h("i.prog"));
          el.onclick = () => launch(ti, key, false);
        } else {
          el = h("button.slot.empty", { type: "button" }, h("i.stopsq"));
          el.onclick = () => stopTrack(ti, false);
        }
        el.dataset.key = key || "";
        slots[si][ti] = el;
        grid.append(el);
      });
      const sb = h("button.scene-btn", { type: "button" }, h("div", { style: { display: "grid", justifyItems: "center", gap: "2px" } }, SZ.ui.svg("<path d='M4 2l10 6-10 6z'/>", "0 0 16 16"), sc.n));
      sb.onclick = () => { ui("tap"); buzz(10); sc.c.forEach((k, ti) => (k ? launch(ti, k, true) : stopTrack(ti, true))); ms.tick("scene"); };
      grid.append(sb);
    });
    TR.forEach((tk, ti) => {
      const sb = h("button.stop-btn", { type: "button", "aria-label": "stop " + tk.n }, h("i"));
      sb.onclick = () => stopTrack(ti, false);
      grid.append(sb);
    });
    const stopAll = h("button.stop-btn", { type: "button", "aria-label": "stop tutto" }, h("i", { style: { background: "var(--coral)" } }));
    stopAll.onclick = () => { ui("tap"); for (let i = 0; i < 4; i++) pending[i] = null; if (!tr.playing) render(); };
    grid.append(stopAll);

    const tr = new (A().Transport)({
      bpm: 124,
      onStep: (s, t) => {
        const d = A().out;
        for (let i = 0; i < 4; i++) {
          if (pending[i] !== undefined && (quant === "none" || s % 16 === 0)) {
            playing[i] = pending[i] ? { key: pending[i], start: s } : null;
            pending[i] = undefined;
          }
          const p = playing[i];
          if (p) { const c = CL[p.key]; c.f((s - p.start) % c.len, t, d); }
        }
        if (playing.every((p) => !p) && pending.every((p) => p === undefined)) setTimeout(() => tr.stop(), 0);
      },
      onDraw: (s) => { lastStep = s; render(); },
      onStop: () => { for (let i = 0; i < 4; i++) { playing[i] = null; pending[i] = undefined; } render(); }
    });
    let lastStep = 0;
    cx.onLeave(() => tr.dispose());
    function launch(ti, key, fromScene) {
      ui("tap"); buzz(8);
      pending[ti] = key;
      if (!tr.playing) { tr.start(); }
      if (TR[ti].n === "Drums") ms.tick("drums");
      if (ti === 1 && (playing[0] || pending[0])) ms.tick("bass");
      if (quant === "none" && !fromScene && tr.playing && lastStep % 16 !== 15 && lastStep % 16 !== 0 && playing.some((p) => p)) ms.tick("none");
      render();
    }
    function stopTrack(ti, fromScene) {
      if (!playing[ti] && pending[ti] === undefined) return;
      pending[ti] = null; ui("tap");
      if (!fromScene && playing.filter((p, i) => p && i !== ti).length) ms.tick("stop");
      render();
    }
    function render() {
      SC.forEach((sc, si) => sc.c.forEach((key, ti) => {
        const el = slots[si][ti];
        const p = playing[ti];
        const isPlay = p && p.key === key && key;
        el.classList.toggle("playing", !!isPlay);
        el.classList.toggle("pending", key && pending[ti] === key);
        const pr = el.querySelector(".prog");
        if (pr) pr.style.width = isPlay ? (((lastStep - p.start) % CL[key].len) / CL[key].len) * 100 + "%" : "0";
      }));
    }
    const qseg = seg([["bar", "1 Bar"], ["none", "Nessuna"]], "bar", (v) => { quant = v; });
    const bar = h("div.rig-bar", h("span.small.muted", "Quantizzazione globale"), qseg);
    return card(b, h("div.rig", bar, grid, h("div.tiny.muted", { style: { marginTop: "10px" } }, "Il clip lampeggia mentre aspetta la battuta successiva per partire.")), ms);
  };

  // =====================================================================
  // DRUM RACK / STEP SEQUENCER con scaffolding a tre fasi
  // =====================================================================
  W.drumrack = (b, cx) => {
    const ROWS = [
      { id: "kick", n: "Kick", c: "#ffb547", play: (t, d, v) => I.kick(t, d, { vel: v }) },
      { id: "clap", n: "Clap", c: "#ff6b5b", play: (t, d, v) => I.clap(t, d, { vel: v }) },
      { id: "chat", n: "Hat chiuso", c: "#52dcf2", play: (t, d, v) => I.hat(t, d, { vel: 0.45 * v }) },
      { id: "ohat", n: "Hat aperto", c: "#c2f261", play: (t, d, v) => I.hat(t, d, { open: true, vel: 0.8 * v }) }
    ];
    const TARGET = { kick: [0, 4, 8, 12], clap: [4, 12], ohat: [2, 6, 10, 14], chat: [1, 3, 5, 7, 9, 11, 13, 15] };
    const pat = { kick: new Set(), clap: new Set(), chat: new Set(), ohat: new Set() };
    let stage = 0, demoStep = 0, locked = new Set();
    const cells = {};
    const rowsEl = ROWS.map((r) => {
      cells[r.id] = [];
      const steps = h("div.steps");
      for (let i = 0; i < 16; i++) {
        const c = h("button.st" + (i % 4 === 0 ? ".beat" : ""), { type: "button", style: { "--rc": r.c }, "aria-label": r.n + " " + (i + 1) });
        c.onclick = () => {
          if (stage === 0 || locked.has(r.id)) { toast(stage === 0 ? "Qui guardi e ascolti: usa **Avanti**" : "Questa riga è già pronta"); return; }
          pat[r.id].has(i) ? pat[r.id].delete(i) : pat[r.id].add(i);
          if (pat[r.id].has(i) && SZ.audio.ensure()) r.play(A().now() + 0.01, A().out, 1);
          buzz(6); draw();
        };
        cells[r.id].push(c);
        steps.append(c);
      }
      return h("div.seq-row", h("div.nm", { style: { color: r.c } }, r.n), steps);
    });
    const nums = h("div.beatnums", h("span"), h("div.steps", Array.from({ length: 16 }, (_, i) => h("span", i % 4 === 0 ? String(i / 4 + 1) : "·"))));
    let ph = -1, swing = 0;
    const tr = new (A().Transport)({
      bpm: 124,
      onStep: (s, t) => { const k = s % 16, d = A().out; ROWS.forEach((r) => { if (pat[r.id].has(k)) r.play(t, d, 1); }); },
      onDraw: (s) => { ph = s % 16; drawPH(); },
      onStop: () => { ph = -1; drawPH(); pb.setState(false); }
    });
    cx.onLeave(() => tr.dispose());
    const pb = playBtn(() => tr.toggle());
    function drawPH() { ROWS.forEach((r) => cells[r.id].forEach((c, i) => c.classList.toggle("ph", i === ph))); }
    function draw() {
      ROWS.forEach((r) => cells[r.id].forEach((c, i) => {
        c.classList.toggle("on", pat[r.id].has(i));
        c.classList.toggle("lockd", locked.has(r.id) || stage === 0);
      }));
    }
    const tabs = h("div.stage-tabs", ["1 · Guarda", "2 · Completa", "3 · Da solo"].map((t) => h("span", t)));
    const cap = h("div.caption");
    const ctrl = h("div");
    const extra = h("div");
    const DEMO = [
      { add: "kick", t: "**Kick** su ogni battito: 1, 2, 3, 4. Si chiama **four-on-the-floor** ed è il cuore della house." },
      { add: "clap", t: "**Clap** sui battiti 2 e 4. È il \"battimani\" che dà la spinta." },
      { add: "ohat", t: "**Hat aperto** in levare, cioè esattamente a metà tra due kick. È il tipico \"tss\" house." },
      { add: "chat", t: "**Hat chiuso** sui sedicesimi in mezzo: aggiunge movimento. Ecco il beat completo." }
    ];
    const setStage = (n) => {
      stage = n;
      Array.from(tabs.children).forEach((t, i) => { t.className = i < n ? "ok" : i === n ? "on" : ""; });
      ctrl.innerHTML = ""; extra.innerHTML = "";
      if (n === 0) {
        Object.values(pat).forEach((p) => p.clear()); demoStep = 0;
        cap.innerHTML = fmt("**Esempio guidato.** Premi **Avanti**: il beat si costruisce un pezzo alla volta mentre suona.");
        const nx = h("button.btn.pri", { type: "button" }, "Avanti");
        nx.onclick = () => {
          if (!tr.playing) { tr.start(); pb.setState(true); }
          if (demoStep < DEMO.length) {
            const d = DEMO[demoStep]; TARGET[d.add].forEach((i) => pat[d.add].add(i)); cap.innerHTML = fmt(d.t); demoStep++; ui("flip"); draw();
            if (demoStep === DEMO.length) nx.textContent = "Ora tocca a te";
          } else setStage(1);
        };
        ctrl.append(nx);
      } else if (n === 1) {
        Object.values(pat).forEach((p) => p.clear());
        TARGET.kick.forEach((i) => pat.kick.add(i)); TARGET.chat.forEach((i) => pat.chat.add(i));
        locked = new Set(["kick", "chat"]);
        cap.innerHTML = fmt("**Completa il beat.** Kick e hat chiuso ci sono già. Aggiungi tu il **clap** e l'**hat aperto**, poi premi **Controlla**.");
        const chk = h("button.btn.pri", { type: "button" }, "Controlla");
        chk.onclick = () => check(["clap", "ohat"], () => setStage(2));
        ctrl.append(chk);
        extra.append(helper([
          "Il clap va sui battiti **2** e **4**: sono le colonne con il numero 2 e 4.",
          "L'hat aperto sta **a metà** tra due kick: la terza casella di ogni gruppo da quattro.",
          { t: "ho riempito le caselle per te. Ascolta e poi premi Controlla.", act: () => { TARGET.clap.forEach((i) => pat.clap.add(i)); TARGET.ohat.forEach((i) => pat.ohat.add(i)); draw(); } }
        ]));
      } else if (n === 2) {
        Object.values(pat).forEach((p) => p.clear()); locked = new Set();
        cap.innerHTML = fmt("**Da solo, senza esempio.** Ricostruisci il beat house: **kick** in quattro, **clap** sul 2 e sul 4, **hat aperto** in levare. L'hat chiuso è libero.");
        const chk = h("button.btn.pri", { type: "button" }, "Controlla");
        chk.onclick = () => check(["kick", "clap", "ohat"], () => finish());
        ctrl.append(chk);
        extra.append(helper([
          "Parti dal kick: una casella su quattro, cominciando dalla prima.",
          "Poi il clap: solo due caselle in tutta la battuta.",
          { t: "eccolo. Guardalo bene: la prossima volta lo fai a memoria.", act: () => { ["kick", "clap", "ohat"].forEach((k) => TARGET[k].forEach((i) => pat[k].add(i))); draw(); } }
        ]));
      } else {
        cap.innerHTML = fmt("**Beat completato.** Bonus: prova lo **swing** qui sotto. Ritarda un po' un sedicesimo su due e il groove diventa più «umano». In Live si fa con il **Groove Pool**.");
        const sw = range({ min: 0, max: 60, value: swing, label: "Swing", onInput: (v) => { swing = v; tr.swing = v / 100; lab.textContent = "Swing " + v + "%"; } });
        const lab = h("div.small.muted", "Swing 0%");
        extra.append(lab, sw);
      }
      draw();
    };
    function check(rows, ok) {
      let good = true;
      rows.forEach((k) => cells[k].forEach((c, i) => {
        const want = TARGET[k].includes(i), has = pat[k].has(i);
        if (want !== has) { good = false; c.classList.remove("miss"); void c.offsetWidth; c.classList.add("miss"); }
      }));
      if (good) { ui("ok"); buzz(20); toast("Giusto!"); if (!tr.playing) { tr.start(); pb.setState(true); } setTimeout(ok, 350); }
      else { ui("no"); buzz([15, 30, 15]); toast("Le caselle che lampeggiano sono da sistemare"); }
    }
    function finish() { setStage(3); cx.done(); }
    setStage(cx.isDone() ? 3 : 0);
    if (cx.isDone()) { Object.keys(TARGET).forEach((k) => TARGET[k].forEach((i) => pat[k].add(i))); draw(); }
    return card(b, h("div.rig", tabs, cap, h("div.rig-bar", pb, ctrl), h("div.seq", nums, rowsEl)), extra);
  };

  // =====================================================================
  // PIANO ROLL (MIDI Note Editor) con scala, velocity e quantizzazione
  // =====================================================================
  W.pianoroll = (b, cx) => {
    const NOTES = [57, 56, 55, 54, 53, 52, 51, 50, 49, 48, 47, 46, 45]; // A3 .. A2
    const SCALE = [45, 47, 48, 50, 52, 53, 55, 57];
    const NAME = ["C", "C#", "D", "D#", "E", "F", "F#", "G", "G#", "A", "A#", "B"];
    const label = (m) => NAME[m % 12] + (Math.floor(m / 12) - 2); // convenzione Ableton: C3 = 60
    let fold = false, humanized = false;
    const notes = new Map(); // "m:s" -> {vel, off}
    const ms = missions([
      { id: "off", t: "Metti **4 note in levare** (la terza casella di ogni gruppo)" },
      { id: "out", t: "Prova una nota **fuori scala** (riga scura) e ascolta che stona" },
      { id: "fold", t: "Accendi **Fold**: restano solo le note della scala" },
      { id: "vel", t: "Tocca due volte una nota: diventa più **piano** (velocity bassa)" },
      { id: "q", t: "Premi **Umanizza** e poi **Quantizza**" }
    ]);
    ms.onAll = () => cx.done();
    const roll = h("div.roll");
    let ph = -1;
    const build = () => {
      roll.innerHTML = "";
      const list = fold ? NOTES.filter((n) => SCALE.includes(n)) : NOTES;
      const keys = h("div.keys", list.map((m) => h("div.key" + ([1, 3, 6, 8, 10].includes(m % 12) ? ".blk" : "") + (SCALE.includes(m) ? "" : ".out"), label(m))));
      const grid = h("div.grid", list.map((m) => {
        const rr = h("div.rr" + (SCALE.includes(m) ? ".inscale" : ""));
        for (let s = 0; s < 16; s++) {
          const k = m + ":" + s, n = notes.get(k);
          const c = h("button.cell" + (s % 4 === 0 ? ".beat" : "") + (n ? ".on" : "") + (n && n.vel < 1 ? ".soft" : "") + (s === ph ? ".ph" : ""), { type: "button", "aria-label": label(m) + " step " + (s + 1) });
          if (n && n.off) c.append(h("i.nudgebar", { style: { left: 50 + n.off * 100 + "%" } }));
          c.onclick = () => {
            const cur = notes.get(k);
            if (!cur) { notes.set(k, { vel: 1, off: humanized ? (Math.random() - 0.5) * 0.6 : 0 }); if (SZ.audio.ensure()) I.bass(A().now() + 0.01, A().out, { note: m, dur: 0.18 }); if (!SCALE.includes(m)) ms.tick("out"); }
            else if (cur.vel === 1) { cur.vel = 0.5; ms.tick("vel"); }
            else notes.delete(k);
            buzz(6); checkOff(); build();
          };
          rr.append(c);
        }
        return rr;
      }));
      roll.append(keys, grid);
    };
    const checkOff = () => { const offs = new Set(); notes.forEach((v, k) => { const s = +k.split(":")[1]; if (s % 4 === 2) offs.add(s); }); if (offs.size >= 4) ms.tick("off"); };
    const tr = new (A().Transport)({
      bpm: 124,
      onStep: (s, t) => {
        const d = A().out, k = s % 16;
        groove.kick(s, t, d); if (k % 4 === 2) I.hat(t, d, { open: true, vel: 0.45 });
        notes.forEach((n, key) => { const [m, st] = key.split(":").map(Number); if (st === k) I.bass(Math.max(t + n.off * tr.spb, A().now()), d, { note: m, dur: 0.16, vel: n.vel }); });
      },
      onDraw: (s) => { const old = ph; ph = s % 16; roll.querySelectorAll(".cell.ph").forEach((c) => c.classList.remove("ph")); roll.querySelectorAll(".rr").forEach((r) => r.children[ph] && r.children[ph].classList.add("ph")); },
      onStop: () => { ph = -1; pb.setState(false); build(); }
    });
    cx.onLeave(() => tr.dispose());
    const pb = playBtn(() => tr.toggle());
    const foldBtn = h("button.btn.sm", { type: "button" }, "Fold: OFF");
    foldBtn.onclick = () => { fold = !fold; foldBtn.textContent = "Fold: " + (fold ? "ON" : "OFF"); foldBtn.classList.toggle("pri", fold); if (fold) ms.tick("fold"); ui("tap"); build(); };
    const hum = h("button.btn.sm.ghost", { type: "button" }, "Umanizza");
    hum.onclick = () => { if (!notes.size) { toast("Prima metti qualche nota"); return; } notes.forEach((n) => (n.off = (Math.random() - 0.5) * 0.7)); humanized = true; ui("flip"); build(); toast("Le note ora sono un po' fuori griglia: ascolta"); };
    const qz = h("button.btn.sm.ghost", { type: "button", html: "Quantizza " + SZ.ui.keys("mod+U") });
    qz.onclick = () => { notes.forEach((n) => (n.off = 0)); if (humanized) ms.tick("q"); humanized = false; ui("ok"); build(); };
    build();
    return card(b, h("div.rig", h("div.rig-bar", pb, foldBtn, h("span.tiny.muted", "Scala: La minore")), roll, h("div.row.wrap", { style: { marginTop: "10px", gap: "8px" } }, hum, qz),
      h("div.tiny.muted", { style: { marginTop: "8px" } }, "Tocco 1: nota · tocco 2: più piano · tocco 3: cancella")), ms);
  };

  // =====================================================================
  // CATENA DI DEVICE: strumento → Auto Filter → Reverb
  // =====================================================================
  W.chain = (b, cx) => {
    const ms = missions([
      { id: "close", t: "Gira **Freq** dell'Auto Filter sotto i 400 Hz: il suono si \"chiude\"" },
      { id: "open", t: "Riaprilo del tutto (oltre 8 kHz)" },
      { id: "wet", t: "Accendi il **Reverb** e porta Dry/Wet oltre il 40%" },
      { id: "byp", t: "Spegni l'Auto Filter con il suo **pallino** (bypass)" }
    ]);
    ms.onAll = () => cx.done();
    let nodes = null, filtOn = true, revOn = false, freq = 2400, res = 2, wet = 0, wave = "sawtooth";
    const mk = () => {
      const ctx = SZ.audio.ensure();
      const inp = ctx.createGain(), f = ctx.createBiquadFilter(), dry = ctx.createGain(), wetG = ctx.createGain(), rv = SZ.audio.reverb();
      f.type = "lowpass";
      inp.connect(f); f.connect(dry).connect(A().out); f.connect(rv).connect(wetG).connect(A().out);
      nodes = { inp, f, dry, wetG };
      apply();
    };
    const apply = () => {
      if (!nodes) return;
      const t = A().now();
      nodes.f.frequency.setTargetAtTime(filtOn ? freq : 20000, t, 0.03);
      nodes.f.Q.setTargetAtTime(filtOn ? res : 0.7, t, 0.03);
      const w = revOn ? wet / 100 : 0;
      nodes.wetG.gain.setTargetAtTime(w * 1.4, t, 0.05);
      nodes.dry.gain.setTargetAtTime(1 - w * 0.6, t, 0.05);
    };
    const tr = new (A().Transport)({
      bpm: 124,
      onStep: (s, t) => {
        if (!nodes) mk();
        groove.kick(s, t, A().out);
        if (s % 16 === 0 || s % 16 === 6 || s % 16 === 10) {
          const notes = chordAt(s);
          notes.forEach((m) => {
            const ctx = A().ctx, o = ctx.createOscillator(), g = ctx.createGain();
            o.type = wave; o.frequency.value = SZ.audio.mtof(m);
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.09, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
            o.connect(g).connect(nodes.inp); o.start(t); o.stop(t + 0.5);
          });
          I.bass(t, nodes.inp, { note: rootAt(s) - 12, dur: 0.3, vel: 0.7 });
        }
      },
      onStop: () => pb.setState(false)
    });
    cx.onLeave(() => tr.dispose());
    const pb = playBtn(() => tr.toggle());
    const dev = (name, kind, color, on, onPw, kids) => {
      const pw = h("button.pw", { type: "button", "aria-label": "accendi/spegni " + name }, h("i"));
      const d = h("div.dev" + (on ? "" : ".off"), { style: { borderColor: color } }, h("div.dh", pw, h("div", h("div", name), h("div.kind", kind))), kids);
      pw.onclick = () => { const v = onPw(); d.classList.toggle("off", !v); ui("tap"); buzz(8); };
      return d;
    };
    const fmtHz = (v) => (v >= 1000 ? (v / 1000).toFixed(1) + "k" : Math.round(v)) + " Hz";
    const toF = (v) => 80 * Math.pow(12000 / 80, v / 100);
    const kF = knob({ label: "Freq", min: 0, max: 100, value: 70, color: "#52dcf2", fmt: (v) => fmtHz(toF(v)), onInput: (v) => { freq = toF(v); apply(); if (freq < 400) ms.tick("close"); if (freq > 8000 && ms.has("close")) ms.tick("open"); } });
    freq = toF(70);
    const kR = knob({ label: "Res", min: 0.5, max: 14, value: 2, step: 0.1, color: "#52dcf2", fmt: (v) => v.toFixed(1), onInput: (v) => { res = v; apply(); } });
    const kW = knob({ label: "Dry/Wet", min: 0, max: 100, value: 0, color: "#a78bfa", fmt: (v) => Math.round(v) + "%", onInput: (v) => { wet = v; apply(); if (revOn && wet > 40) ms.tick("wet"); } });
    const wseg = seg([["sawtooth", "Saw"], ["square", "Square"], ["triangle", "Tri"]], wave, (v) => (wave = v));
    const arrow = () => h("div.arrow-flow", SZ.ui.svg("<path d='M4 12h14M13 6l6 6-6 6' fill='none' stroke='currentColor' stroke-width='2.5' stroke-linecap='round'/>", "0 0 24 24"));
    const chain = h("div.chain",
      h("div.dev", { style: { borderColor: "#c2f261" } }, h("div.dh", h("div", h("div", "Clip MIDI"), h("div.kind", "note"))), h("div.small.muted", "Accordi Am7 → Fmaj7, due battute")),
      arrow(),
      dev("Drift", "strumento", "#ffb547", true, () => true, h("div", h("div.tiny.muted", { style: { marginBottom: "6px" } }, "Forma d'onda"), wseg)),
      arrow(),
      dev("Auto Filter", "effetto audio", "#52dcf2", true, () => { filtOn = !filtOn; apply(); if (!filtOn) ms.tick("byp"); return filtOn; }, h("div.knobs", kF, kR)),
      arrow(),
      dev("Reverb", "effetto audio", "#a78bfa", false, () => { revOn = !revOn; apply(); if (revOn && wet > 40) ms.tick("wet"); return revOn; }, h("div.knobs", kW))
    );
    return card(b, h("div.rig", h("div.rig-bar", pb, h("div.small.muted", "Traccia MIDI · il kick è su un'altra traccia, quindi non passa da qui")), chain,
      h("div.tiny.muted", { style: { marginTop: "8px" } }, "In Live la catena va da sinistra a destra; qui scende dall'alto in basso per stare nello schermo. Trascina le manopole su e giù.")), ms);
  };

  // =====================================================================
  // MIXER: volume, pan, mute/solo, send/return, Main e clipping
  // =====================================================================
  W.mixer = (b, cx) => {
    const ms = missions([
      { id: "solo", t: "Metti in **Solo** il basso (tasto S)" },
      { id: "unsolo", t: "Togli il Solo e spegni il **Kick** con il suo tasto **1** (Track Activator)" },
      { id: "send", t: "Manda gli **accordi** nel Return A (riverbero): Send A oltre metà" },
      { id: "red", t: "Alza i fader finché il **Main** va in rosso (clipping)" },
      { id: "safe", t: "Riporta il Main **sotto 0 dB** per qualche secondo" }
    ]);
    ms.onAll = () => cx.done();
    const CH = [
      { id: "kick", n: "Kick", c: "#ffb547", db: -2, f: (s, t, d) => groove.kick(s, t, d) },
      { id: "top", n: "Clap Hats", c: "#ff6b5b", db: -4, f: (s, t, d) => { groove.clap(s, t, d); groove.hats(s, t, d); } },
      { id: "bass", n: "Bass", c: "#52dcf2", db: -3, f: (s, t, d) => groove.bass(s, t, d) },
      { id: "chords", n: "Chords", c: "#a78bfa", db: -6, f: (s, t, d) => groove.stab(s, t, d) }
    ];
    let G = null, clipLatch = false, redAt = 0, safeSince = 0;
    const st = CH.map((c) => ({ db: c.db, pan: 0, send: 0, mute: false, solo: false }));
    const ret = { db: -4 }, main = { db: 0 };
    const dbToG = (db) => (db <= -40 ? 0 : Math.pow(10, db / 20));
    const build = () => {
      const ctx = SZ.audio.ensure();
      const mainIn = ctx.createGain(), mainG = ctx.createGain(), an = ctx.createAnalyser(), clip = ctx.createWaveShaper();
      const curve = new Float32Array(2049); for (let i = 0; i < 2049; i++) { const x = i / 1024 - 1; curve[i] = Math.max(-1, Math.min(1, x * 1.0)); }
      clip.curve = curve; an.fftSize = 1024;
      // il segnale oltre ±1 viene tagliato netto, come un convertitore digitale
      mainIn.connect(mainG).connect(an); mainG.connect(clip).connect(A().out);
      const retIn = ctx.createGain(), rv = SZ.audio.reverb(), retG = ctx.createGain(), retAn = ctx.createAnalyser();
      retIn.connect(rv).connect(retG).connect(retAn); retG.connect(mainIn);
      const chs = CH.map(() => {
        const inp = ctx.createGain(), vol = ctx.createGain(), pan = ctx.createStereoPanner(), gate = ctx.createGain(), send = ctx.createGain(), a2 = ctx.createAnalyser();
        a2.fftSize = 512;
        inp.connect(vol).connect(pan).connect(gate).connect(mainIn); gate.connect(a2); gate.connect(send).connect(retIn);
        return { inp, vol, pan, gate, send, an: a2 };
      });
      G = { mainG, an, retG, retAn, chs, buf: new Float32Array(1024) };
      applyAll();
    };
    const applyAll = () => {
      if (!G) return;
      const t = A().now(), anySolo = st.some((x) => x.solo);
      st.forEach((x, i) => {
        const g = G.chs[i];
        g.vol.gain.setTargetAtTime(dbToG(x.db) * 0.6, t, 0.02);
        g.pan.pan.setTargetAtTime(x.pan, t, 0.02);
        g.gate.gain.setTargetAtTime(x.mute || (anySolo && !x.solo) ? 0 : 1, t, 0.01);
        g.send.gain.setTargetAtTime(x.send, t, 0.02);
      });
      G.retG.gain.setTargetAtTime(dbToG(ret.db) * 0.8, t, 0.02);
      G.mainG.gain.setTargetAtTime(dbToG(main.db), t, 0.02);
    };
    const peak = (an, buf) => { an.getFloatTimeDomainData(buf); let p = 0; for (let i = 0; i < buf.length; i++) p = Math.max(p, Math.abs(buf[i])); return p; };
    const strips = [];
    const mkStrip = (o) => {
      const fd = fader({ min: -40, max: 6, value: o.db, onInput: (v) => { o.set(v); dbl.textContent = (v > 0 ? "+" : "") + v.toFixed(1); applyAll(); } });
      const dbl = h("div.db", (o.db > 0 ? "+" : "") + o.db.toFixed(1));
      const el = h("div.strip" + (o.cls ? "." + o.cls : ""), h("div.sn", { style: { color: o.c } }, o.n), h("div.strip-top", o.top || null), fd, dbl, h("div.strip-bot", o.bottom || null));
      strips.push({ el, fd });
      return { el, fd };
    };
    const chEls = CH.map((c, i) => {
      const s = st[i];
      const sendK = knob({ label: "A", min: 0, max: 1, value: 0, step: 0.01, color: "#a78bfa", fmt: (v) => Math.round(v * 100) + "%", onInput: (v) => { s.send = v; applyAll(); if (c.id === "chords" && v > 0.5) ms.tick("send"); } });
      const panK = knob({ label: "Pan", min: -1, max: 1, value: 0, step: 0.05, color: "#c2f261", fmt: (v) => (Math.abs(v) < 0.04 ? "C" : (v < 0 ? Math.round(-v * 50) + "L" : Math.round(v * 50) + "R")), onInput: (v) => { s.pan = v; applyAll(); } });
      const mBtn = h("button.tbtn.on.m", { type: "button" }, String(i + 1));
      const sBtn = h("button.tbtn", { type: "button" }, "S");
      mBtn.onclick = () => { s.mute = !s.mute; mBtn.classList.toggle("on", !s.mute); mBtn.classList.toggle("off-m", s.mute); applyAll(); ui("tap"); if (s.mute && c.id === "kick" && ms.has("solo") && !st.some((x) => x.solo)) ms.tick("unsolo"); };
      sBtn.onclick = () => { s.solo = !s.solo; sBtn.classList.toggle("on", s.solo); sBtn.classList.add("s"); applyAll(); ui("tap"); if (s.solo && c.id === "bass") ms.tick("solo"); };
      const top = h("div", { style: { display: "grid", gap: "4px", justifyItems: "center" } }, sendK, panK);
      return mkStrip({ n: c.n, c: c.c, db: c.db, set: (v) => (s.db = v), top, bottom: h("div", { style: { display: "grid", gap: "4px", width: "100%" } }, mBtn, sBtn) });
    });
    const retS = mkStrip({ n: "A Reverb", c: "#a78bfa", db: ret.db, cls: "ret", set: (v) => (ret.db = v) });
    const led = h("div.clipled");
    led.onclick = () => { clipLatch = false; led.classList.remove("on"); };
    const mainS = mkStrip({ n: "Main", c: "#ff6b5b", db: 0, cls: "main", set: (v) => (main.db = v), top: h("div", { style: { display: "grid", placeItems: "center", gap: "6px", paddingTop: "40px" } }, led, h("div.db", "clip")) });
    const mix = h("div.mixer", chEls.map((x) => x.el), retS.el, mainS.el);
    let raf;
    const meter = () => {
      if (G && tr.playing) {
        G.chs.forEach((g, i) => { const p = peak(g.an, G.buf.subarray(0, 512)); chEls[i].fd.vu.style.height = Math.min(100, Math.max(0, (20 * Math.log10(p + 1e-6) + 40) / 46 * 100)) + "%"; });
        const pr = peak(G.retAn, G.buf.subarray(0, 512)); retS.fd.vu.style.height = Math.min(100, Math.max(0, (20 * Math.log10(pr + 1e-6) + 40) / 46 * 100)) + "%";
        const pm = peak(G.an, G.buf);
        mainS.fd.vu.style.height = Math.min(100, Math.max(0, (20 * Math.log10(pm + 1e-6) + 40) / 46 * 100)) + "%";
        const now = performance.now();
        if (pm > 1.0) { clipLatch = true; led.classList.add("on"); ms.tick("red"); redAt = now; safeSince = 0; }
        else if (ms.has("red") && now - redAt > 300) { if (!safeSince) safeSince = now; if (now - safeSince > 3500) { ms.tick("safe"); clipLatch = false; led.classList.remove("on"); } }
      }
      raf = requestAnimationFrame(meter);
    };
    const tr = new (A().Transport)({
      bpm: 124,
      onStep: (s, t) => { if (!G) build(); CH.forEach((c, i) => c.f(s, t, G.chs[i].inp)); },
      onStop: () => pb.setState(false)
    });
    cx.onLeave(() => { tr.dispose(); cancelAnimationFrame(raf); });
    raf = requestAnimationFrame(meter);
    const pb = playBtn(() => tr.toggle());
    return card(b, h("div.rig", h("div.rig-bar", pb, h("div.small.muted", "Knob **A** = quanto mandi al riverbero · LED rosso = clipping (toccalo per resettarlo)".replace(/\*\*/g, ""))), mix), ms);
  };

  // =====================================================================
  // SIDECHAIN: il "pompaggio" della house + test alla cieca
  // =====================================================================
  W.sidechain = (b, cx) => {
    const ms = missions([
      { id: "on", t: "Accendi il **sidechain** e ascolta il basso che \"respira\"" },
      { id: "rel", t: "Prova un **Release** cortissimo e uno lungo" },
      { id: "blind", t: "Test alla cieca: indovina quale versione ha il sidechain" }
    ]);
    ms.onAll = () => cx.done();
    let on = false, depth = 0.8, rel = 0.18, duck = null, relShort = false, relLong = false;
    const cv = h("canvas.sc-graph", { width: 640, height: 240 });
    let ph = -1;
    const draw = () => {
      const g = cv.getContext("2d"), W2 = cv.width, H = cv.height;
      g.clearRect(0, 0, W2, H);
      g.strokeStyle = "rgba(255,255,255,.08)"; g.lineWidth = 2;
      for (let i = 0; i <= 16; i++) { g.beginPath(); g.moveTo((i / 16) * W2, 0); g.lineTo((i / 16) * W2, H); g.stroke(); }
      g.fillStyle = "#ffb547";
      for (let k = 0; k < 4; k++) g.fillRect((k / 4) * W2 + 4, 8, 16, 26);
      g.beginPath(); g.lineWidth = 5; g.strokeStyle = on ? "#52dcf2" : "rgba(82,220,242,.4)";
      const spb = 60 / 124 / 4, beat = spb * 4;
      for (let x = 0; x <= W2; x += 4) {
        const tt = (x / W2) * beat * 4, inBeat = tt % beat;
        let gain = 1;
        if (on) gain = inBeat < 0.012 ? 1 - depth * (inBeat / 0.012) : 1 - depth * Math.exp(-(inBeat - 0.012) / (rel / 4) * 1.0);
        const y = 50 + (1 - gain) * (H - 70);
        x === 0 ? g.moveTo(x, y) : g.lineTo(x, y);
      }
      g.stroke();
      g.fillStyle = "rgba(255,255,255,.6)"; g.font = "bold 20px DM Sans, sans-serif"; g.fillText(on ? "volume del basso + pad" : "sidechain spento: volume fisso", 14, H - 14);
      if (ph >= 0) { g.fillStyle = "#fff"; g.fillRect((ph / 16) * W2, 0, 3, H); }
    };
    const tr = new (A().Transport)({
      bpm: 124,
      onStep: (s, t) => {
        const ctx = A().ctx;
        if (!duck) { duck = ctx.createGain(); duck.connect(A().out); }
        groove.kick(s, t, A().out); if (s % 4 === 2) I.hat(t, A().out, { open: true, vel: 0.5 });
        if (s % 16 === 0) { I.pad(t, duck, { notes: chordAt(s), dur: tr.spb * 16, vel: 1.2 }); }
        if (s % 8 === 0) I.bass(t, duck, { note: rootAt(s), dur: tr.spb * 7.5, vel: 0.8, cutoff: 0.6 });
        if (s % 4 === 0) {
          duck.gain.cancelScheduledValues(t);
          if (on) { duck.gain.setValueAtTime(1, t); duck.gain.linearRampToValueAtTime(1 - depth, t + 0.012); duck.gain.setTargetAtTime(1, t + 0.012, rel / 4); }
          else duck.gain.setValueAtTime(1, t);
        }
      },
      onDraw: (s) => { ph = s % 16; draw(); },
      onStop: () => { ph = -1; draw(); pb.setState(false); }
    });
    cx.onLeave(() => tr.dispose());
    const pb = playBtn(() => tr.toggle());
    const sw = h("button.switch", { type: "button", "aria-label": "sidechain" });
    sw.onclick = () => { on = !on; sw.classList.toggle("on", on); if (on) ms.tick("on"); ui("tap"); buzz(10); draw(); };
    const kD = knob({ label: "Depth", min: 0, max: 0.95, value: depth, step: 0.01, color: "#52dcf2", fmt: (v) => Math.round(v * 100) + "%", onInput: (v) => { depth = v; draw(); } });
    const kR = knob({ label: "Release", min: 0.03, max: 0.6, value: rel, step: 0.01, color: "#52dcf2", fmt: (v) => Math.round(v * 1000) + " ms", onInput: (v) => { rel = v; if (v < 0.06) relShort = true; if (v > 0.45) relLong = true; if (relShort && relLong) ms.tick("rel"); draw(); } });
    // test alla cieca
    const blind = h("div", { style: { marginTop: "14px" } });
    const setupBlind = () => {
      blind.innerHTML = "";
      const which = Math.random() < 0.5 ? "A" : "B";
      const vA = h("button.btn", { type: "button" }, "Ascolta A"), vB = h("button.btn", { type: "button" }, "Ascolta B");
      const play = (k) => { on = k === which; depth = 0.85; kD.set(0.85); sw.classList.toggle("on", on); sw.style.visibility = "hidden"; if (!tr.playing) { tr.start(); pb.setState(true); } vA.classList.toggle("pri", k === "A"); vB.classList.toggle("pri", k === "B"); cv.style.visibility = "hidden"; };
      vA.onclick = () => play("A"); vB.onclick = () => play("B");
      const aA = h("button.btn.ghost", { type: "button" }, "Era A"), aB = h("button.btn.ghost", { type: "button" }, "Era B");
      const ans = (k) => {
        sw.style.visibility = ""; cv.style.visibility = "";
        if (k === which) { ui("ok"); toast("Orecchio da producer!"); ms.tick("blind"); blind.innerHTML = ""; blind.append(h("div.why", { html: fmt("Giusto: era **" + which + "**. Hai riconosciuto il pompaggio a orecchio.") })); }
        else { ui("no"); toast("Era l'altra. Riascolta: il basso \"respira\" a tempo col kick"); setupBlind(); }
        on = false; sw.classList.remove("on"); draw();
      };
      aA.onclick = () => ans("A"); aB.onclick = () => ans("B");
      blind.append(h("div.small.muted", { style: { marginBottom: "8px" } }, "Test alla cieca: una delle due versioni ha il sidechain. Ascoltale e scegli."), h("div.ab", vA, vB), h("div.ab", { style: { marginTop: "8px" } }, aA, aB));
    };
    setupBlind();
    draw();
    return card(b, h("div.rig", h("div.rig-bar", pb, h("div.row", sw, h("b", "Sidechain dal kick"))), cv, h("div.knobs", { style: { marginTop: "10px" } }, kD, kR)), blind, ms);
  };

  // =====================================================================
  // AUTOMAZIONE: disegna una curva del filtro con il dito
  // =====================================================================
  W.automation = (b, cx) => {
    const N = 64;
    const pts = new Array(N).fill(0.85);
    const ms = missions([
      { id: "preset", t: "Prova un **preset** di curva" },
      { id: "rise", t: "Disegna tu una linea che **sale** da sinistra a destra (un build-up)" },
      { id: "listen", t: "Premi play e ascolta **4 battute** intere" }
    ]);
    ms.onAll = () => cx.done();
    const cv = h("canvas", { width: 720, height: 400 });
    const wrap = h("div.auto-wrap", cv);
    let ph = -1, filt = null, drawnSince = false, stepsHeard = 0;
    const toF = (v) => 150 * Math.pow(12000 / 150, v);
    const draw = () => {
      const g = cv.getContext("2d"), W2 = cv.width, H = cv.height;
      g.clearRect(0, 0, W2, H);
      for (let i = 0; i <= N; i++) { g.fillStyle = i % 16 === 0 ? "rgba(255,255,255,.28)" : i % 4 === 0 ? "rgba(255,255,255,.1)" : "rgba(255,255,255,.04)"; g.fillRect((i / N) * W2, 0, i % 16 === 0 ? 3 : 1.5, H); }
      g.fillStyle = "rgba(255,255,255,.5)"; g.font = "bold 22px Mono, monospace";
      for (let k = 0; k < 4; k++) g.fillText(String(k + 1), (k / 4) * W2 + 10, 28);
      const grad = g.createLinearGradient(0, 0, 0, H); grad.addColorStop(0, "rgba(255,107,91,.35)"); grad.addColorStop(1, "rgba(255,107,91,0)");
      g.beginPath(); g.moveTo(0, H);
      pts.forEach((v, i) => g.lineTo(((i + 0.5) / N) * W2, H - 20 - v * (H - 60)));
      g.lineTo(W2, H); g.closePath(); g.fillStyle = grad; g.fill();
      g.beginPath(); g.lineWidth = 6; g.strokeStyle = "#ff6b5b"; g.lineJoin = "round";
      pts.forEach((v, i) => { const x = ((i + 0.5) / N) * W2, y = H - 20 - v * (H - 60); i ? g.lineTo(x, y) : g.moveTo(x, y); });
      g.stroke();
      g.fillStyle = "rgba(255,255,255,.75)"; g.font = "bold 20px DM Sans, sans-serif";
      g.fillText("Freq Auto Filter", W2 - 190, 28);
      if (ph >= 0) { g.fillStyle = "#fff"; g.fillRect(((ph + 0.5) / N) * W2 - 1.5, 0, 3, H); g.beginPath(); g.arc(((ph + 0.5) / N) * W2, H - 20 - pts[ph] * (H - 60), 10, 0, 7); g.fill(); }
      hz.textContent = "Freq: " + Math.round(toF(pts[Math.max(0, ph)])) + " Hz";
    };
    const hz = h("div.lcd.amber", "Freq");
    let last = null;
    const setAt = (e) => {
      const r = cv.getBoundingClientRect();
      const i = Math.max(0, Math.min(N - 1, Math.floor(((e.clientX - r.left) / r.width) * N)));
      const v = Math.max(0, Math.min(1, 1 - ((e.clientY - r.top) / r.height - 20 / 400) / ((400 - 60) / 400)));
      if (last != null) { const a = Math.min(last.i, i), z = Math.max(last.i, i); for (let k = a; k <= z; k++) pts[k] = z === a ? v : last.v + (v - last.v) * ((k - last.i) / (i - last.i)); }
      pts[i] = v; last = { i, v }; draw();
    };
    wrap.addEventListener("pointerdown", (e) => { wrap.setPointerCapture(e.pointerId); last = null; setAt(e); e.preventDefault(); });
    wrap.addEventListener("pointermove", (e) => { if (last) setAt(e); });
    const endDraw = () => {
      if (!last) return; last = null; drawnSince = true;
      const avg = (a, z) => pts.slice(a, z).reduce((x, y) => x + y, 0) / (z - a);
      if (avg(48, 64) - avg(0, 16) > 0.3) ms.tick("rise");
    };
    wrap.addEventListener("pointerup", endDraw); wrap.addEventListener("pointercancel", endDraw);
    const presets = {
      "Build-up": (i) => 0.05 + 0.95 * Math.pow(i / (N - 1), 1.6),
      "Apre di colpo": (i) => (i < 48 ? 0.12 : 1),
      "Onda": (i) => 0.5 + 0.4 * Math.sin((i / N) * Math.PI * 4)
    };
    const pre = h("div.row.wrap", { style: { gap: "8px", marginTop: "10px" } }, Object.keys(presets).map((k) => {
      const bt = h("button.btn.sm.ghost", { type: "button" }, k);
      bt.onclick = () => { for (let i = 0; i < N; i++) pts[i] = presets[k](i); ms.tick("preset"); ui("flip"); draw(); };
      return bt;
    }));
    const tr = new (A().Transport)({
      bpm: 124,
      onStep: (s, t) => {
        const ctx = A().ctx;
        if (!filt) { filt = ctx.createBiquadFilter(); filt.type = "lowpass"; filt.Q.value = 6; filt.connect(A().out); }
        const k = s % N;
        filt.frequency.cancelScheduledValues(t);
        filt.frequency.setValueAtTime(filt.frequency.value, t);
        filt.frequency.linearRampToValueAtTime(toF(pts[k]), t + tr.spb);
        groove.kick(s, t, A().out);
        groove.clap(s, t, filt); groove.hats(s, t, filt); groove.bass(s, t, filt, { cutoff: 1.6 }); groove.stab(s, t, filt);
        if (s % 2 === 0) I.shaker(t, filt, { vel: 0.4 });
      },
      onDraw: (s) => { ph = s % N; stepsHeard++; if (stepsHeard >= N && (ms.has("rise") || ms.has("preset"))) ms.tick("listen"); draw(); },
      onStop: () => { ph = -1; stepsHeard = 0; draw(); pb.setState(false); }
    });
    cx.onLeave(() => tr.dispose());
    const pb = playBtn(() => tr.toggle());
    draw();
    return card(b, h("div.rig", h("div.rig-bar", pb, hz, h("span.tiny.muted", "Disegna con il dito sul riquadro")), wrap, pre), ms);
  };

  // =====================================================================
  // ARRANGER: dal loop alla traccia
  // =====================================================================
  W.arranger = (b, cx) => {
    const S = {
      intro: { n: "Intro", len: 16, e: 2, c: "#52dcf2" },
      groove: { n: "Groove", len: 16, e: 3, c: "#c2f261" },
      brk: { n: "Break", len: 8, e: 1, c: "#a78bfa" },
      build: { n: "Build", len: 8, e: 3.5, c: "#ff7ac6" },
      drop: { n: "Drop", len: 16, e: 5, c: "#ff6b5b" },
      outro: { n: "Outro", len: 16, e: 2, c: "#ffb547" }
    };
    const EX = ["intro", "groove", "brk", "build", "drop", "brk", "build", "drop", "outro"];
    let seq = [], previewed = false, cur = -1;
    const tl = h("div.timeline");
    const energy = h("div.energy");
    const totals = h("div.row.between.small", { style: { marginTop: "6px" } });
    const rulesEl = h("div.rules");
    const RULES = [
      { t: "Inizia con un **Intro** (al DJ serve una parte ritmica per mixare)", f: (q) => q[0] === "intro" },
      { t: "C'è almeno un **Drop**", f: (q) => q.includes("drop") },
      { t: "Prima del primo Drop c'è un **Break** o un **Build** (tensione → rilascio)", f: (q) => { const d = q.indexOf("drop"); return d > 0 && (q.slice(0, d).includes("brk") || q.slice(0, d).includes("build")); } },
      { t: "Finisce con un **Outro**", f: (q) => q.length > 1 && q[q.length - 1] === "outro" },
      { t: "Dura almeno **96 battute** (circa 3 minuti a 124 BPM)", f: (q) => q.reduce((a, k) => a + S[k].len, 0) >= 96 }
    ];
    const render = () => {
      tl.innerHTML = "";
      const tot = seq.reduce((a, k) => a + S[k].len, 0);
      if (!seq.length) tl.append(h("div.empty", "Tocca i blocchi qui sotto per costruire la traccia"));
      seq.forEach((k, i) => {
        const el = h("button.sec" + (i === cur ? ".cur" : ""), { type: "button", style: { width: (S[k].len / Math.max(tot, 1)) * 100 + "%", background: S[k].c } }, S[k].n, h("br"), h("small", S[k].len));
        el.onclick = () => { seq.splice(i, 1); ui("tap"); toast("Rimosso **" + S[k].n + "**"); render(); };
        tl.append(el);
      });
      // curva di energia
      let pts = [], x = 0;
      seq.forEach((k) => { const w = (S[k].len / Math.max(tot, 1)) * 300; pts.push([x + w / 2, 62 - S[k].e * 11]); x += w; });
      energy.innerHTML = "";
      energy.append(SZ.ui.svg(`<path d="M0 62H300" stroke="rgba(255,255,255,.1)"/>` + (pts.length ? `<path d="M${pts.map((p) => p.join(" ")).join(" L")}" stroke="#f5f1e8" stroke-width="3" fill="none" stroke-linejoin="round"/>` + pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="4" fill="#f5f1e8"/>`).join("") : "") + `<text x="2" y="12" fill="#a9abc2" font-size="10" font-family="DM Sans" font-weight="700">energia</text>`, "0 0 300 70"));
      const secs = tot * 4 * 60 / 124;
      totals.innerHTML = "";
      totals.append(h("span.mono", tot + " battute"), h("span.mono", Math.floor(secs / 60) + ":" + String(Math.round(secs % 60)).padStart(2, "0") + " a 124 BPM"));
      rulesEl.innerHTML = "";
      let all = true;
      RULES.forEach((r) => { const ok = seq.length && r.f(seq); if (!ok) all = false; rulesEl.append(h("div.mission" + (ok ? ".ok" : ""), h("div.box", icon("check")), h("span", { html: fmt(r.t) }))); });
      if (all && previewed) cx.done();
      else if (all && !previewed && !cx.isDone()) rulesEl.append(h("div.small", { style: { color: "var(--ok)" } }, "Regole ok! Ora premi play per l'anteprima."));
    };
    const pal = h("div.palette", Object.keys(S).map((k) => {
      const bt = h("button", { type: "button", style: { background: S[k].c } }, S[k].n, h("small", S[k].len + " battute"));
      bt.onclick = () => { if (seq.length >= 16) return toast("Basta così!"); seq.push(k); ui("tap"); buzz(6); render(); };
      return bt;
    }));
    // anteprima compressa: 1 battuta suonata ogni 8 battute di arrangiamento
    let plan = [];
    const tr = new (A().Transport)({
      bpm: 124,
      onStep: (s, t) => {
        const bar = Math.floor(s / 16);
        if (bar >= plan.length) { setTimeout(() => tr.stop(), 0); return; }
        const k = plan[bar], d = A().out, st = s % 16;
        if (k === "intro" || k === "outro") { groove.kick(s, t, d); if (st % 4 === 2) I.hat(t, d, { vel: 0.5 }); }
        if (k === "groove") { groove.kick(s, t, d); groove.clap(s, t, d); groove.hats(s, t, d); groove.bass(s, t, d); }
        if (k === "brk") { if (st === 0) I.pad(t, d, { notes: chordAt(s), dur: tr.spb * 16 }); }
        if (k === "build") { const v = 0.3 + 0.7 * (st / 16); if (st % (bar % 2 ? 1 : 2) === 0) I.snare(t, d, { vel: v }); if (st === 0) I.riser(t, d, { dur: tr.spb * 16 }); groove.stab(s, t, d, { cutoff: 0.4 + st / 20 }); }
        if (k === "drop") { groove.kick(s, t, d); groove.clap(s, t, d); groove.hats(s, t, d); if (st % 4 === 2) I.bass(t, d, { note: rootAt(s), dur: 0.12 }); if (st % 4 === 3) I.bass(t, d, { note: rootAt(s) + 12, dur: 0.08, vel: 0.6 }); groove.stab(s, t, d); if (st % 2 === 0) I.shaker(t, d, { vel: 0.4 }); }
      },
      onDraw: (s) => { const bar = Math.floor(s / 16); const idx = plan.idx ? plan.idx[bar] : -1; if (idx !== cur) { cur = idx; render(); } if (bar >= 3) { previewed = true; } },
      onStop: () => { cur = -1; render(); pb.setState(false); }
    });
    cx.onLeave(() => tr.dispose());
    const pb = playBtn(() => {
      if (tr.playing) { tr.stop(); return false; }
      if (!seq.length) { toast("Aggiungi almeno un blocco"); return false; }
      plan = []; plan.idx = [];
      seq.forEach((k, i) => { const n = Math.max(1, S[k].len / 8); for (let j = 0; j < n; j++) { plan.push(k); plan.idx.push(i); } });
      tr.start(); return true;
    });
    const ex = h("button.btn.sm.ghost", { type: "button" }, "Carica un esempio");
    ex.onclick = () => { seq = EX.slice(); ui("flip"); render(); toast("Ecco una struttura house classica: guardala, poi modificala"); };
    const clr = h("button.btn.sm.ghost", { type: "button" }, "Svuota");
    clr.onclick = () => { seq = []; render(); };
    render();
    return card(b, h("div.rig", h("div.rig-bar", pb, h("div.small.muted", "Anteprima veloce: 1 battuta ogni 8")), tl, energy, totals, pal, h("div.row", { style: { gap: "8px", marginTop: "10px" } }, ex, clr), h("div.tiny.muted", { style: { marginTop: "8px" } }, "Tocca un blocco nella timeline per toglierlo.")), rulesEl);
  };

  // =====================================================================
  // WARP: un loop a 100 BPM dentro un progetto a 124 BPM
  // =====================================================================
  W.warp = (b, cx) => {
    const ORIG = 100, PROJ = 124;
    let mode = "off";
    const tried = new Set();
    const ms = missions([
      { id: "off", t: "Ascolta con **Warp OFF**: il loop va per conto suo" },
      { id: "beats", t: "Accendi **Warp · Beats**: il loop si aggancia al tempo" },
      { id: "repitch", t: "Prova **Re-Pitch**: in tempo, ma più acuto" }
    ]);
    ms.onAll = () => cx.done();
    // il "loop registrato": 16 sedicesimi a 100 BPM (kick, hat, pluck)
    const LOOP = (k, t, d, semi) => {
      if (k % 4 === 0) I.kick(t, d, { pitch: Math.pow(2, semi / 12), vel: 0.9 });
      if (k % 4 === 2) I.hat(t, d, { vel: 0.5, pitch: Math.pow(2, semi / 12) });
      const mel = { 0: 69, 3: 72, 6: 76, 10: 74, 13: 72 };
      if (mel[k] != null) I.pluck(t, d, { note: mel[k], semi });
    };
    let loopT0 = 0, loopK = 0, resync = true, modeSince = 0;
    const tr = new (A().Transport)({
      bpm: PROJ,
      onStep: (s, t) => {
        const d = A().out;
        if (s % 4 === 0) I.click(t, d, { acc: s % 16 === 0 });
        if (s === 0 || resync) { loopT0 = t; loopK = 0; resync = false; }
        if (mode === "off") {
          const lspb = 60 / ORIG / 4;
          while (loopT0 + loopK * lspb < t + tr.spb) { LOOP(loopK % 16, Math.max(t, loopT0 + loopK * lspb), d, 0); loopK++; }
        } else {
          LOOP(s % 16, t, d, mode === "repitch" ? 12 * Math.log2(PROJ / ORIG) : 0);
        }
      },
      onDraw: (s) => { ph = s; drawPH(); if (s - modeSince >= 16) { tried.add(mode); ms.tick(mode); } },
      onStop: () => { pb.setState(false); ph = -1; modeSince = 0; resync = true; drawPH(); }
    });
    cx.onLeave(() => tr.dispose());
    let ph = -1;
    const pb = playBtn(() => tr.toggle());
    const laneP = h("div.lane", h("span.lbl", "Griglia del progetto · 124 BPM"));
    const laneL = h("div.lane", h("span.lbl", "Il tuo loop · registrato a 100 BPM"));
    const phP = h("div.ph"), phL = h("div.ph");
    const bars = 2;
    const paint = () => {
      [laneP, laneL].forEach((l) => l.querySelectorAll(".tick,.hit").forEach((x) => x.remove()));
      for (let i = 0; i <= bars * 4; i++) laneP.append(h("div.tick" + (i % 4 === 0 ? ".bar" : ""), { style: { left: (i / (bars * 4)) * 100 + "%" } }));
      for (let i = 0; i < bars * 4; i++) laneP.append(h("div.hit", { style: { left: `calc(${(i / (bars * 4)) * 100}% - 2px)`, height: "22px", background: "#f5f1e8", boxShadow: "none", opacity: 0.6 } }));
      const ratio = mode === "off" ? PROJ / ORIG : 1;
      for (let i = 0; i < bars * 4 * 2; i++) {
        const pos = (i * ratio) / (bars * 4);
        if (pos >= 1) break;
        if (i % 4 === 0) laneL.append(h("div.tick.bar", { style: { left: pos * 100 + "%", background: "rgba(255,181,71,.5)" } }));
        laneL.append(h("div.hit", { style: { left: `calc(${pos * 100}% - 2px)`, height: i % 4 === 0 ? "28px" : "14px" } }));
      }
      info.innerHTML = fmt(mode === "off" ? "Warp spento: il loop dura **2,40 s** a battuta, il progetto **1,94 s**. I colpi si sfasano." : mode === "beats" ? "Warp acceso (**Beats**): Live stira il loop alla durata giusta **senza cambiare l'intonazione**." : "**Re-Pitch**: come accelerare un nastro. In tempo, ma tutto sale di circa **+3,7 semitoni**.");
    };
    const drawPH = () => {
      const f = ph < 0 ? -1 : (ph % (16 * bars)) / (16 * bars);
      [phP, phL].forEach((p) => { p.style.display = f < 0 ? "none" : ""; p.style.left = f * 100 + "%"; });
    };
    laneP.append(phP); laneL.append(phL);
    const info = h("div.caption", { style: { marginTop: "10px", marginBottom: 0 } });
    const ms2 = seg([["off", "Warp OFF"], ["beats", "Beats"], ["repitch", "Re-Pitch"]], "off", (v) => { mode = v; resync = true; modeSince = Math.max(0, ph); paint(); });
    paint(); drawPH();
    return card(b, h("div.rig", h("div.rig-bar", pb, ms2), h("div.warp-lanes", laneP, laneL), info), ms);
  };

  SZ.widgets = W;
})();
