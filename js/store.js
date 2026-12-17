/* Stato salvato sul telefono (localStorage): progressi, ripasso, impostazioni. */
(function () {
  const SZ = (window.SZ = window.SZ || {});
  const KEY = "studiozero.v1";

  const today = (d = new Date()) => {
    const z = (n) => String(n).padStart(2, "0");
    return d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  };
  const addDays = (iso, n) => {
    const d = new Date(iso + "T12:00:00");
    d.setDate(d.getDate() + n);
    return today(d);
  };
  const diffDays = (a, b) => Math.round((new Date(b + "T12:00:00") - new Date(a + "T12:00:00")) / 86400000);

  const fresh = () => ({
    v: 1,
    created: today(),
    xp: 0,
    streak: { day: null, n: 0 },
    levels: {},          // id -> { blocks:{i:true}, done, rating, right, total, at }
    srs: {},             // id -> { box, due, n }
    checks: {},          // id -> true (checklist)
    last: null,          // ultimo livello aperto
    settings: { mode: "simple", os: "win", sound: true, haptic: true, meet: addDays(today(), 14) },
    zone: { easy: 0, ok: 0, hard: 0, last: null },
    stats: { right: 0, total: 0, sure: 0, sureRight: 0 }
  });

  let s;
  try { s = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY) || "{}")); }
  catch (e) { s = fresh(); }
  s.settings = Object.assign(fresh().settings, s.settings || {});

  let saveT = null;
  const save = () => {
    clearTimeout(saveT);
    saveT = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} }, 120);
  };

  // Scatole di Leitner: giorni prima del prossimo ripasso
  const GAPS = [0, 1, 3, 7, 16, 35];

  const store = {
    get s() { return s; },
    today, addDays, diffDays,
    save,
    lv(id) { return (s.levels[id] = s.levels[id] || { blocks: {}, done: false, right: 0, total: 0 }); },
    touch() {
      const t = today();
      if (s.streak.day === t) return;
      if (s.streak.day && diffDays(s.streak.day, t) === 1) s.streak.n += 1;
      else s.streak.n = 1;
      s.streak.day = t;
      save();
    },
    addXP(n) { s.xp += n; save(); SZ.emit && SZ.emit("xp", n); },
    rank(xp = s.xp) {
      const R = [[0, "Ascoltatore"], [150, "Beatmaker"], [450, "Producer in erba"], [900, "Topo da studio"], [1500, "Ingegnere junior"], [2400, "Produttore"]];
      let cur = R[0], nxt = null;
      for (let i = 0; i < R.length; i++) { if (xp >= R[i][0]) { cur = R[i]; nxt = R[i + 1] || null; } }
      return { name: cur[1], from: cur[0], to: nxt ? nxt[0] : null, next: nxt ? nxt[1] : null };
    },
    // ---- ripasso a intervalli ----
    srsAdd(id) {
      if (!s.srs[id]) { s.srs[id] = { box: 1, due: today(), n: 0 }; save(); }
    },
    srsGrade(id, ok) {
      const c = s.srs[id] || (s.srs[id] = { box: 1, due: today(), n: 0 });
      c.n += 1;
      c.box = ok ? Math.min(5, c.box + 1) : 1;
      c.due = addDays(today(), ok ? GAPS[c.box] : 0);
      if (!ok) c.due = addDays(today(), 1);
      save();
    },
    srsDue() {
      const t = today();
      return Object.keys(s.srs).filter((k) => s.srs[k].due <= t);
    },
    srsBoxes() {
      const b = [0, 0, 0, 0, 0];
      Object.values(s.srs).forEach((c) => (b[Math.max(1, Math.min(5, c.box)) - 1] += 1));
      return b;
    },
    exportCode() { return btoa(unescape(encodeURIComponent(JSON.stringify(s)))); },
    importCode(code) {
      const o = JSON.parse(decodeURIComponent(escape(atob(code.trim()))));
      if (!o || typeof o !== "object" || !o.levels) throw new Error("codice non valido");
      s = Object.assign(fresh(), o);
      s.settings = Object.assign(fresh().settings, o.settings || {});
      localStorage.setItem(KEY, JSON.stringify(s));
    },
    reset() { s = fresh(); localStorage.setItem(KEY, JSON.stringify(s)); }
  };

  SZ.store = store;

  // mini bus di eventi
  const L = {};
  SZ.on = (e, f) => (L[e] = L[e] || []).push(f);
  SZ.emit = (e, d) => (L[e] || []).forEach((f) => { try { f(d); } catch (err) { console.error(err); } });
})();
