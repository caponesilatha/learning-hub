/* Utilità d'interfaccia: costruzione DOM, icone, testo formattato, toast, controlli (manopole, fader). */
(function () {
  const SZ = (window.SZ = window.SZ || {});

  // h("div.card#id", {onclick}, child, ...)
  function h(sel, attrs, ...kids) {
    const m = sel.match(/^([a-z0-9]+)?((?:[.#][\w-]+)*)$/i) || [];
    const el = document.createElement(m[1] || "div");
    (m[2] || "").replace(/([.#])([\w-]+)/g, (_, k, v) => { if (k === ".") el.classList.add(v); else el.id = v; });
    if (attrs != null && attrs !== false && (typeof attrs !== "object" || attrs instanceof Node || Array.isArray(attrs))) { kids.unshift(attrs); attrs = null; }
    if (attrs) for (const k in attrs) {
      const v = attrs[k];
      if (v == null || v === false) continue;
      if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
      else if (k === "html") el.innerHTML = v;
      else if (k === "style" && typeof v === "object") { for (const sk in v) { if (v[sk] == null || v[sk] === "") continue; if (sk.startsWith("--")) el.style.setProperty(sk, v[sk]); else el.style[sk] = v[sk]; } }
      else if (k === "class") el.className += " " + v;
      else el.setAttribute(k, v === true ? "" : v);
    }
    add(el, kids);
    return el;
  }
  function add(el, kids) {
    kids.flat(Infinity).forEach((c) => {
      if (c == null || c === false) return;
      el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
    });
    return el;
  }
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  // ---- testo con mini-markup: **grassetto**, ==evidenza==, [[mod+T]] tasti ----
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  function keys(combo) {
    const mac = SZ.store.s.settings.os === "mac";
    return combo.split("+").map((k) => {
      k = k.trim();
      const map = { mod: mac ? "Cmd" : "Ctrl", alt: mac ? "Option" : "Alt", shift: "Shift", space: "Spazio" };
      return "<kbd>" + esc(map[k.toLowerCase()] || k) + "</kbd>";
    }).join("<span class='muted'>+</span>");
  }
  function fmt(s) {
    if (s == null) return "";
    let x = esc(s);
    x = x.replace(/\[\[(.+?)\]\]/g, (_, k) => keys(k));
    x = x.replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    x = x.replace(/==(.+?)==/g, "<span class='hl'>$1</span>");
    x = x.replace(/\n/g, "<br>");
    return x;
  }
  const T = (tag, s, attrs = {}) => h(tag, Object.assign({ html: fmt(s) }, attrs));

  // ---- icone (tratto) ----
  const P = {
    home: "<path d='M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z'/>",
    loop: "<path d='M17 2l3 3-3 3'/><path d='M4 11V9a4 4 0 014-4h12'/><path d='M7 22l-3-3 3-3'/><path d='M20 13v2a4 4 0 01-4 4H4'/>",
    book: "<path d='M4 4h10a4 4 0 014 4v12H8a4 4 0 01-4-4z'/><path d='M8 8h6M8 12h6'/>",
    user: "<circle cx='12' cy='8' r='4'/><path d='M4 21c1-4.5 4.5-7 8-7s7 2.5 8 7'/>",
    back: "<path d='M15 5l-7 7 7 7'/>",
    close: "<path d='M6 6l12 12M18 6L6 18'/>",
    check: "<path d='M5 12.5l4.5 4.5L19 7.5'/>",
    lock: "<rect x='5' y='11' width='14' height='10' rx='2'/><path d='M8 11V8a4 4 0 018 0v3'/>",
    bolt: "<path d='M13 2L4 14h7l-1 8 9-12h-7z'/>",
    fire: "<path d='M12 22c4 0 7-3 7-7 0-5-5-8-6-13-2 3-3 5-3 7-1-1-2-2-2-4-2 2-3 5-3 7 0 5 3 10 7 10z'/>",
    clock: "<circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/>",
    spark: "<path d='M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6'/>",
    phones: "<path d='M4 15v-3a8 8 0 0116 0v3'/><rect x='3' y='14' width='4' height='7' rx='1.5'/><rect x='17' y='14' width='4' height='7' rx='1.5'/>",
    help: "<circle cx='12' cy='12' r='9'/><path d='M9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.5M12 17h.01'/>",
    tap: "<path d='M9 11V5a2 2 0 014 0v6'/><path d='M13 10a2 2 0 014 0v1a2 2 0 014 0v4a6 6 0 01-6 6h-2a6 6 0 01-5-3l-3-5a2 2 0 013-2l2 2'/>",
    down: "<path d='M6 9l6 6 6-6'/>",
    shuffle: "<path d='M16 3h5v5M4 20L21 3M21 16v5h-5M15 15l6 6M4 4l5 5'/>",
    play: "<path d='M7 4l13 8-13 8z' fill='currentColor' stroke='none'/>",
    stop: "<rect x='6' y='6' width='12' height='12' rx='2' fill='currentColor' stroke='none'/>",
    star: "<path d='M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z'/>",
    install: "<path d='M12 3v12M7 10l5 5 5-5'/><path d='M5 21h14'/>",
    coffee: "<path d='M4 9h13v6a5 5 0 01-5 5H9a5 5 0 01-5-5z'/><path d='M17 11h1.5a2.5 2.5 0 010 5H17M8 3v3M12 3v3'/>",
    target: "<circle cx='12' cy='12' r='9'/><circle cx='12' cy='12' r='5'/><circle cx='12' cy='12' r='1.5'/>",
    brain: "<path d='M9 4a3 3 0 00-3 3 3 3 0 00-2 5 3 3 0 002 5 3 3 0 006 1V5a3 3 0 00-3-1zM15 4a3 3 0 013 3 3 3 0 012 5 3 3 0 01-2 5 3 3 0 01-6 1'/>",
    chat: "<path d='M4 5h16v11H9l-5 4z'/><path d='M8 9h8M8 12h5'/>"
  };
  const icon = (n, cls = "") => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", "0 0 24 24");
    s.setAttribute("class", "ic " + cls);
    s.setAttribute("aria-hidden", "true");
    s.innerHTML = P[n] || "";
    return s;
  };
  const svg = (markup, vb = "0 0 320 180") => {
    const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    s.setAttribute("viewBox", vb);
    s.innerHTML = markup;
    return s;
  };

  // ---- feedback ----
  let toastT;
  function toast(msg, cls = "") {
    const t = $("#toast");
    t.className = cls;
    t.innerHTML = fmt(msg);
    requestAnimationFrame(() => t.classList.add("on"));
    clearTimeout(toastT);
    toastT = setTimeout(() => t.classList.remove("on"), 2200);
  }
  function buzz(ms = 12) {
    if (SZ.store.s.settings.haptic && navigator.vibrate) { try { navigator.vibrate(ms); } catch (e) {} }
  }
  function confetti(n = 70) {
    const box = h("div.confetti");
    const cols = ["#ffb547", "#ff6b5b", "#c2f261", "#52dcf2", "#a78bfa", "#ff7ac6"];
    for (let i = 0; i < n; i++) {
      const c = h("i");
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = cols[i % cols.length];
      c.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
      c.style.setProperty("--rot", (Math.random() * 900 - 450) + "deg");
      c.style.animationDelay = Math.random() * 0.35 + "s";
      box.appendChild(c);
    }
    document.body.appendChild(box);
    setTimeout(() => box.remove(), 2600);
  }
  function modal(build) {
    const m = $("#modal");
    m.innerHTML = "";
    const sheet = h("div.sheet");
    const close = () => { m.classList.remove("on"); m.innerHTML = ""; };
    build(sheet, close);
    m.appendChild(sheet);
    m.onclick = (e) => { if (e.target === m) close(); };
    m.classList.add("on");
    return close;
  }

  // ---- manopola: trascina su/giù o destra/sinistra ----
  function knob(o) {
    // o: {label, min, max, value, step, fmt, color, onInput}
    let v = o.value;
    const kc = h("div.kc", h("div.ptr"));
    const kv = h("div.kv");
    const el = h("div.knob", { role: "slider", "aria-label": o.label, tabindex: 0 }, kc, h("div.kl", o.label), kv);
    if (o.color) kc.style.setProperty("--kc", o.color);
    const draw = () => {
      const f = (v - o.min) / (o.max - o.min);
      kc.style.setProperty("--ka", (f * 270) + "deg");
      kc.style.setProperty("--kr", (-135 + f * 270) + "deg");
      kv.textContent = o.fmt ? o.fmt(v) : Math.round(v);
      el.setAttribute("aria-valuenow", v);
    };
    const set = (nv, fire = true) => {
      nv = Math.max(o.min, Math.min(o.max, nv));
      if (o.step) nv = Math.round(nv / o.step) * o.step;
      if (nv === v && fire) return;
      v = nv; draw();
      if (fire && o.onInput) o.onInput(v);
    };
    let sx, sy, sv;
    el.addEventListener("pointerdown", (e) => {
      el.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; sv = v; e.preventDefault();
    });
    el.addEventListener("pointermove", (e) => {
      if (sx == null) return;
      const d = (sy - e.clientY) + (e.clientX - sx);
      set(sv + d / 160 * (o.max - o.min));
    });
    const end = () => { sx = null; };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("keydown", (e) => {
      const st = o.step || (o.max - o.min) / 50;
      if (e.key === "ArrowUp" || e.key === "ArrowRight") set(v + st);
      if (e.key === "ArrowDown" || e.key === "ArrowLeft") set(v - st);
    });
    draw();
    el.set = (nv) => set(nv, false);
    el.get = () => v;
    return el;
  }

  // ---- fader verticale ----
  function fader(o) {
    // o: {min(dB), max, value, onInput}
    let v = o.value;
    const cap = h("div.cap"), zero = h("div.zero");
    const rail = h("div.rail", zero, cap);
    const vu = h("div.vu", h("i"));
    const el = h("div.fader", { role: "slider", "aria-label": o.label || "volume" }, rail, vu);
    const pos = (val) => (val - o.min) / (o.max - o.min);
    const draw = () => {
      cap.style.bottom = `calc(${pos(v) * 100}% - 8px)`;
      zero.style.bottom = pos(0) * 100 + "%";
    };
    const fromY = (y) => {
      const r = rail.getBoundingClientRect();
      const f = 1 - (y - r.top) / r.height;
      return o.min + Math.max(0, Math.min(1, f)) * (o.max - o.min);
    };
    let drag = false;
    el.addEventListener("pointerdown", (e) => { drag = true; el.setPointerCapture(e.pointerId); v = Math.round(fromY(e.clientY) * 2) / 2; draw(); o.onInput && o.onInput(v); e.preventDefault(); });
    el.addEventListener("pointermove", (e) => { if (!drag) return; v = Math.round(fromY(e.clientY) * 2) / 2; draw(); o.onInput && o.onInput(v); });
    el.addEventListener("pointerup", () => (drag = false));
    el.addEventListener("pointercancel", () => (drag = false));
    requestAnimationFrame(draw);
    el.vu = vu.firstChild;
    el.set = (nv) => { v = nv; draw(); };
    el.get = () => v;
    return el;
  }

  function range(o) {
    // o: {min,max,step,value,onInput}
    const r = h("input", { type: "range", min: o.min, max: o.max, step: o.step || 1, value: o.value, "aria-label": o.label || "" });
    const paint = () => r.style.setProperty("--p", ((r.value - o.min) / (o.max - o.min)) * 100 + "%");
    r.addEventListener("input", () => { paint(); o.onInput && o.onInput(+r.value); });
    paint();
    r.paint = paint;
    return r;
  }

  function seg(options, value, onPick) {
    const el = h("div.seg");
    options.forEach(([val, label]) => {
      const b = h("button", { type: "button", class: val === value ? "on" : "" }, label);
      b.onclick = () => { $$("button", el).forEach((x) => x.classList.remove("on")); b.classList.add("on"); SZ.audio.ui("tap"); buzz(8); onPick(val); };
      el.appendChild(b);
    });
    return el;
  }

  function playBtn(onToggle) {
    const b = h("button.play-btn", { type: "button", "aria-label": "Play/Stop" }, icon("play"));
    b.setState = (on) => { b.classList.toggle("on", on); b.innerHTML = ""; b.appendChild(icon(on ? "stop" : "play")); };
    b.onclick = () => { buzz(10); const on = onToggle(); b.setState(on); };
    return b;
  }

  function missions(list) {
    // list: [{id, t}] -> element with .tick(id) and .all()
    const done = new Set();
    const rows = {};
    const el = h("div.missions", list.map((m) => (rows[m.id] = h("div.mission", h("div.box", icon("check")), h("span", { html: fmt(m.t) })))));
    el.tick = (id) => {
      if (done.has(id) || !rows[id]) return false;
      done.add(id); rows[id].classList.add("ok"); SZ.audio.ui("ok"); buzz(15);
      if (el.onTick) el.onTick(id, done.size);
      if (done.size === list.length && el.onAll) el.onAll();
      return true;
    };
    el.has = (id) => done.has(id);
    el.count = () => done.size;
    return el;
  }

  // aiuto a gradini (scaffolding): ogni tocco svela un indizio in più
  function helper(hints, onUse) {
    let i = 0;
    const steps = h("div.help-steps", hints.map(() => h("i")));
    const box = h("div");
    const btn = h("button.btn.sm.ghost", { type: "button" }, icon("help"), "Aiuto");
    btn.onclick = () => {
      if (i >= hints.length) return;
      const hh = hints[i];
      box.appendChild(h("div.help-box", { html: fmt((i === hints.length - 1 ? "**Soluzione:** " : "**Indizio " + (i + 1) + ":** ") + (typeof hh === "string" ? hh : hh.t)) }));
      steps.children[i].classList.add("on");
      if (typeof hh === "object" && hh.act) hh.act();
      i++;
      onUse && onUse(i);
      if (i >= hints.length) btn.disabled = true;
      SZ.audio.ui("flip");
    };
    const el = h("div.help", h("div.row", btn, steps), box);
    el.used = () => i;
    // se l'ultimo livello è stato "difficile", il primo indizio è già aperto
    if (SZ.store.s.zone.last === "hard" && hints.length > 1) setTimeout(() => btn.click(), 50);
    return el;
  }

  SZ.ui = { h, add, $, $$, fmt, T, keys, icon, svg, toast, buzz, confetti, modal, knob, fader, range, seg, playBtn, missions, helper, esc };
})();
