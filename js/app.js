/* Router e pagine: Home, Traccia, Livello, Ripasso, Glossario, Tu. */
(function () {
  const SZ = window.SZ;
  const { h, T, fmt, icon, toast, buzz, confetti, modal, $, $$ } = SZ.ui;
  const store = SZ.store;
  const st = () => store.s;
  const VERSION = "1.0.0";
  let leave = [];

  // ---------------- utilità contenuti ----------------
  SZ.tracks.forEach((t) => { if (SZ.content[t.id]) SZ.content[t.id].levels.forEach((l, i) => { l.track = t.id; l.idx = i; }); });
  const allLevels = () => SZ.tracks.filter((t) => SZ.content[t.id]).flatMap((t) => SZ.content[t.id].levels);
  const findLevel = (id) => allLevels().find((l) => l.id === id);
  const trackOf = (id) => SZ.tracks.find((t) => t.id === id);
  const lvDone = (id) => !!(st().levels[id] && st().levels[id].done);
  const nextLevel = (trackId = "ableton") => { const L = SZ.content[trackId].levels; return L.find((l) => !lvDone(l.id)) || null; };
  const trackProgress = (trackId) => { const L = (SZ.content[trackId] || { levels: [] }).levels; return L.length ? L.filter((l) => lvDone(l.id)).length / L.length : 0; };
  const quizzesOf = (lvl) => {
    const out = [];
    lvl.blocks.forEach((b, bi) => { if (b.type === "quiz" && !b.noWarm) b.qs.forEach((q, qi) => out.push({ q, id: "q:" + lvl.id + ":" + bi + ":" + qi })); });
    return out;
  };
  const resolveQ = (id) => {
    const [, lid, bi, qi] = id.split(":");
    const l = findLevel(lid);
    const b = l && l.blocks[+bi];
    return b && b.qs && b.qs[+qi] ? { q: b.qs[+qi], level: l } : null;
  };
  const resolveT = (id) => SZ.glossary.find((g) => "t:" + g.id === id);
  SZ.resolveQ = resolveQ;

  const setColor = (c) => document.documentElement.style.setProperty("--c", c || "#ffb547");

  // ---------------- shell ----------------
  function appbar() {
    const r = store.rank();
    return h("div.appbar",
      h("a.brand", { href: "#/", style: { textDecoration: "none", color: "inherit" } }, h("div.brand-logo", h("span", "SZ")), h("div.brand-name", "Studio ", h("em", "Zero"))),
      h("span.chip.fire", icon("fire"), String(st().streak.n || 0)),
      h("span.chip.xp", icon("bolt"), st().xp + " XP"));
  }
  function tabs(active) {
    const due = store.srsDue().length;
    const tb = $("#tabbar");
    tb.innerHTML = "";
    [["#/", "home", "Studio", "home"], ["#/review", "loop", "Ripasso", "review"], ["#/glossary", "book", "Glossario", "glossary"], ["#/me", "user", "Tu", "me"]].forEach(([href, ic, label, key]) => {
      const a = h("a", { href, class: active === key ? "on" : "" }, icon(ic), label);
      if (key === "review" && due) a.append(h("span.badge", String(due)));
      tb.append(a);
    });
  }

  // ---------------- HOME ----------------
  function home(v) {
    setColor("#ffb547");
    const nl = nextLevel();
    const meet = st().settings.meet;
    const days = Math.max(0, store.diffDays(store.today(), meet));
    const left = SZ.content.ableton.levels.filter((l) => !lvDone(l.id)).length;
    const pace = left === 0 ? "Traccia completata. Sei pronto." : days === 0 ? "È oggi! Ripassa il glossario." : left <= days ? "Basta **1 livello al giorno** (" + left + " rimasti)." : "Fai **" + Math.ceil(left / Math.max(days, 1)) + " livelli al giorno** (" + left + " rimasti).";
    const eq = SZ.ui.svg(Array.from({ length: 14 }, (_, i) => `<rect x="${i * 14}" y="${10}" width="9" height="80" rx="4" fill="${["#ffb547", "#ff6b5b", "#a78bfa", "#52dcf2"][i % 4]}" style="animation-delay:${(i * 0.13) % 1.1}s;opacity:${0.35 + (i % 5) * 0.12}"/>`).join(""), "0 0 200 100");
    eq.classList.add("wave");
    const countBox = h("button.count", { type: "button", style: { width: "100%", textAlign: "left", color: "inherit" } },
      h("div.big", String(days)),
      h("div", h("div", { style: { fontWeight: 800 } }, days === 1 ? "giorno all'incontro" : "giorni all'incontro con il tuo amico"), T("div.small.muted", pace)));
    countBox.onclick = () => meetModal();
    const hero = h("div.hero",
      eq,
      h("div.kicker", "Manuale interattivo · funziona offline"),
      h("h1", { html: "Da <span class='stroke'>zero</span><br>al <span class='grad'>producer</span>" }),
      T("p.muted", "House e techno, spiegate due volte: **da zero** e **da studio**. Un livello alla volta, con suoni veri."),
      countBox);
    const cont = nl
      ? h("a.btn.pri.block", { href: "#/l/" + nl.id, style: { marginTop: "14px", textDecoration: "none", "--c": nl.color } }, icon("play"), "Riprendi · Livello " + (nl.idx + 1) + ": " + nl.title)
      : h("a.btn.pri.block", { href: "#/t/ableton", style: { marginTop: "14px", textDecoration: "none" } }, icon("star"), "Rivedi la traccia Ableton");
    const due = store.srsDue().length;
    const q = (href, ic, title, sub, col) => h("a.qbtn", { href, style: { textDecoration: "none", color: "inherit" } }, h("span", { style: { color: col } }, icon(ic)), h("div", h("div.display", title), h("div.small.muted", sub)));
    const quick = h("div.quick",
      q("#/quick", "coffee", "2 minuti", "Un ripasso lampo", "#ffb547"),
      q("#/review", "loop", "Ripasso", due ? due + " da rivedere" : "Niente in scadenza", "#52dcf2"),
      q("#/glossary", "book", "Glossario", "Il gergo dello studio", "#a78bfa"),
      h("button.qbtn", { type: "button", onclick: () => howModal() }, h("span", { style: { color: "#c2f261" } }, icon("brain")), h("div", h("div.display", "Come funziona"), h("div.small.muted", "Il metodo dietro"))));
    const tracks = h("div.hscroll", SZ.tracks.map((t) => {
      const open = t.status === "open";
      const p = trackProgress(t.id);
      const el = h(open ? "a.track-card" : "div.track-card.locked", { href: open ? "#/t/" + t.id : null, style: { "--c": t.c, textDecoration: "none", color: "inherit" } },
        h("div.num", String(t.n).padStart(2, "0")),
        !open ? h("span.lock.chip", icon("lock"), "In arrivo") : null,
        h("div", h("div.kicker", "Traccia " + String(t.n).padStart(2, "0")), h("h3", { style: { marginTop: "6px" } }, t.title), T("div.small.muted", t.sub, { style: { marginTop: "4px", maxWidth: "70%" } })),
        open ? h("div", h("div.row.between.small", { style: { marginBottom: "6px" } }, h("span", Math.round(p * 100) + "%"), h("span.muted", SZ.content[t.id].levels.length + " livelli")), h("div.meter", h("i", { style: { width: p * 100 + "%" } }))) : h("div.small.muted", "Dopo Ableton"));
      return el;
    }));
    const r = store.rank();
    const rankBox = h("div.card", { style: { marginTop: "4px" } },
      h("div.row.between", h("div", h("div.kicker", "Il tuo grado"), h("div.display", { style: { fontSize: "26px", marginTop: "4px" } }, r.name)), h("div.chip.xp", icon("bolt"), st().xp + " XP")),
      h("div.meter", { style: { marginTop: "12px" } }, h("i", { style: { width: r.to ? ((st().xp - r.from) / (r.to - r.from)) * 100 + "%" : "100%" } })),
      r.next ? h("div.tiny.muted", { style: { marginTop: "6px" } }, "Prossimo grado: " + r.next + " a " + r.to + " XP") : null);
    const install = SZ.installEvt ? h("button.btn.block", { type: "button", style: { marginTop: "14px" }, onclick: async () => { SZ.installEvt.prompt(); try { await SZ.installEvt.userChoice; } catch (e) {} SZ.installEvt = null; route(); } }, icon("install"), "Installa l'app sul telefono") : null;
    SZ.ui.add(v, [appbar(), hero, cont, install, quick,
      h("div.section-title", h("h2", "Il percorso"), h("span.tiny.muted", "scorri →")), tracks,
      h("div.section-title", h("h2", "Progressi")), rankBox]);
  }

  function meetModal() {
    modal((sh, close) => {
      const inp = h("input", { type: "date", value: st().settings.meet });
      sh.append(h("h2", "Quando vedi il tuo amico?"), T("p.muted", "Uso la data per suggerirti un ritmo. Puoi cambiarla quando vuoi."), inp,
        h("div.row", { style: { marginTop: "16px", gap: "10px" } },
          h("button.btn.ghost", { type: "button", onclick: close }, "Annulla"),
          h("button.btn.pri", { type: "button", onclick: () => { if (inp.value) { st().settings.meet = inp.value; store.save(); } close(); route(); } }, "Salva")));
    });
  }

  function howModal() {
    modal((sh, close) => {
      sh.append(h("h2", "Il metodo"), T("p.muted", "Ogni scelta di questa app viene da un'idea precisa su come si impara. In breve:"));
      SZ.method.forEach((m) => sh.append(h("div.card", { style: { padding: "14px", marginTop: "10px" } }, h("div.row", h("span", { style: { color: m.c } }, icon(m.icon)), h("b", m.t)), T("p.small", m.d, { style: { marginTop: "6px", marginBottom: 0 } }))));
      sh.append(h("button.btn.pri.block", { type: "button", style: { marginTop: "16px" }, onclick: close }, "Ok, iniziamo"));
    });
  }

  // ---------------- TRACCIA (mappa dei livelli) ----------------
  function track(v, id) {
    const t = trackOf(id), C = SZ.content[id];
    if (!t || !C) return notFound(v);
    setColor(t.c);
    const L = C.levels;
    const done = L.filter((l) => lvDone(l.id)).length;
    const mins = L.reduce((a, l) => a + (l.min || 5), 0);
    const nl = nextLevel(id);
    v.append(
      h("div.appbar", h("a.icon-btn", { href: "#/", "aria-label": "indietro" }, icon("back")), h("div.brand", h("div.kicker", "Traccia " + String(t.n).padStart(2, "0"))), h("span.chip.xp", icon("bolt"), st().xp + " XP")),
      h("div.mod-hero",
        h("span.tape", "Traccia " + String(t.n).padStart(2, "0")),
        h("h1", t.title),
        T("p.muted", C.intro),
        h("div.row.wrap", { style: { gap: "8px", marginTop: "10px" } }, h("span.chip", icon("check"), done + "/" + L.length + " livelli"), h("span.chip", icon("clock"), "~" + mins + " min in tutto"), h("span.chip", C.version)),
        h("div.meter", { style: { marginTop: "14px" } }, h("i", { style: { width: (done / L.length) * 100 + "%" } }))));
    const path = h("div.path");
    L.forEach((l, i) => {
      const isDone = lvDone(l.id), isNext = nl && nl.id === l.id;
      const el = h("a.lvl" + (isDone ? ".done" : isNext ? ".next" : ".todo"), { href: "#/l/" + l.id, style: { "--lc": l.color, textDecoration: "none", color: "inherit" } },
        h("div.pad", String(i + 1).padStart(2, "0")),
        h("div", h("div.t", l.title), h("div.s", l.sub), h("div.s", { style: { marginTop: "4px" } }, "~" + (l.min || 5) + " min" + (l.boss ? " · boss finale" : ""))),
        isDone ? h("span.done-mark", icon("check")) : null);
      if (!isDone && !isNext && i > 0 && !lvDone(L[i - 1].id)) {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          modal((sh, close) => {
            sh.append(h("h2", "Livello " + (i + 1)), T("p", "Questo livello usa idee dei livelli prima. Seguire l'ordine è più facile, ma puoi saltare: la scelta è tua."),
              h("div.row", { style: { gap: "10px", marginTop: "14px" } },
                h("a.btn.pri", { href: "#/l/" + nl.id, onclick: close, style: { textDecoration: "none" } }, "Vai al livello " + (nl.idx + 1)),
                h("a.btn.ghost", { href: "#/l/" + l.id, onclick: close, style: { textDecoration: "none" } }, "Apri lo stesso")));
          });
        });
      }
      path.append(el);
    });
    v.append(path);
    // cavo che collega i livelli
    requestAnimationFrame(() => {
      const items = $$(".lvl", path);
      if (items.length < 2) return;
      const pr = path.getBoundingClientRect();
      let d = "";
      items.forEach((it, i) => {
        const r = it.querySelector(".pad").getBoundingClientRect();
        const x = r.left - pr.left + r.width / 2, y = r.top - pr.top + r.height / 2;
        if (i === 0) d += `M${x} ${y}`;
        else { const p = items[i - 1].querySelector(".pad").getBoundingClientRect(); const px = p.left - pr.left + p.width / 2, py = p.top - pr.top + p.height / 2; d += ` C ${px} ${(py + y) / 2}, ${x} ${(py + y) / 2}, ${x} ${y}`; }
      });
      const s = SZ.ui.svg(`<path d="${d}" stroke="rgba(255,255,255,.10)" stroke-width="6" fill="none" stroke-linecap="round"/><path d="${d}" stroke="${t.c}" stroke-width="2" fill="none" stroke-dasharray="2 10" stroke-linecap="round" opacity=".7"/>`, `0 0 ${pr.width} ${pr.height}`);
      s.classList.add("cable");
      path.prepend(s);
    });
    if (C.outro) v.append(h("div.info.news", { style: { marginTop: "10px" } }, h("div.h", "Dopo Ableton"), T("div", C.outro)));
  }

  // ---------------- LIVELLO ----------------
  const LABELS = { hook: "Si parte", duo: "Concetto", cards: "Card da girare", quiz: "Quiz", sort: "Gioco · smista", order: "Gioco · metti in ordine", compare: "Confronto", info: "Da sapere", checklist: "Lista", widget: "Simulatore" };

  function level(v, id) {
    const l = findLevel(id);
    if (!l) return notFound(v);
    const t = trackOf(l.track);
    setColor(l.color);
    document.body.classList.add("in-level");
    store.touch();
    st().last = l.id; store.save();
    const lv = store.lv(l.id);
    const L = SZ.content[l.track].levels;
    const prev = l.idx > 0 ? L[l.idx - 1] : null;

    // sequenza di blocchi: riscaldamento (dal livello precedente) + blocchi del livello
    const seq = [];
    if (prev) {
      const pool = quizzesOf(prev);
      if (pool.length) {
        lv.warm = lv.warm && pool.find((x) => x.id === lv.warm) ? lv.warm : pool[Math.floor(Math.random() * pool.length)].id;
        const pick = pool.find((x) => x.id === lv.warm);
        seq.push({ key: "w", b: { type: "quiz", label: "RISCALDAMENTO", title: "dal livello " + (prev.idx + 1), qs: [pick.q], _ids: [pick.id], warm: true } });
      }
    }
    l.blocks.forEach((b, i) => seq.push({ key: String(i), b }));

    const meter = h("i");
    const head = h("div.lv-head",
      h("div.row", h("a.icon-btn", { href: "#/t/" + l.track, "aria-label": "esci" }, icon("close")), h("div.title", (l.idx + 1) + " · " + l.title), h("span.chip.xp", icon("bolt"), h("span#lvxp", st().xp + ""))),
      h("div.meter", meter));
    const intro = h("div.lv-intro",
      h("span.tape", "Livello " + String(l.idx + 1).padStart(2, "0")),
      h("h1", l.title),
      T("p.muted", l.sub),
      h("div.row.wrap", { style: { gap: "8px", marginTop: "10px" } }, h("span.chip", icon("clock"), "~" + (l.min || 5) + " min"), h("span.chip", icon("tap"), seq.length + " tappe"), lv.done ? h("span.chip", { style: { color: "var(--ok)" } }, icon("check"), "completato") : null));
    const blocks = h("div.blocks");
    const tail = h("div");
    v.append(head, intro, blocks, tail);

    const doneCount = () => seq.filter((s) => lv.blocks[s.key]).length;
    const upd = () => { meter.style.width = (doneCount() / seq.length) * 100 + "%"; const x = $("#lvxp"); if (x) x.textContent = st().xp; };
    let shown = 0;
    const renderBlock = (i, scroll) => {
      const { key, b } = seq[i];
      const cx = {
        level: l,
        isDone: () => !!lv.blocks[key],
        done: () => {
          if (lv.blocks[key]) return;
          lv.blocks[key] = true; store.addXP(10); store.save(); upd();
          SZ.audio.ui("ok");
          if (i + 1 === shown) reveal(true);
        },
        flag: (name, val) => { lv.flags = lv.flags || {}; const k = key + ":" + name; if (val === undefined) return !!lv.flags[k]; lv.flags[k] = val; store.save(); },
        qid: (qi) => (b._ids ? b._ids[qi] : "q:" + l.id + ":" + key + ":" + qi),
        onLeave: (fn) => leave.push(fn)
      };
      const lab = h("div.block-label", h("span.dot"), b.warm ? "Riscaldamento · ripesca dalla memoria" : b.pro ? "Sfida pro · facoltativa" : LABELS[b.type] || "", b.min ? h("span.min", "~" + b.min + " min") : null);
      const wrap = h("section.block", lab);
      let inner;
      try { inner = SZ.blocks[b.type](b, cx); }
      catch (e) { console.error(e); inner = h("div.card", "Errore nel blocco: " + e.message); }
      if (b.pro && !cx.isDone()) {
        const skip = h("button.btn.sm.ghost", { type: "button", style: { marginTop: "10px" } }, "Salta la sfida");
        skip.onclick = () => { cx.done(); skip.remove(); };
        if (st().zone.last === "hard") {
          const open = h("button.btn.block", { type: "button" }, icon("star"), "Apri la sfida pro (facoltativa)");
          inner.style.display = "none";
          open.onclick = () => { inner.style.display = ""; open.remove(); };
          wrap.append(open);
        }
        wrap.append(inner, skip);
      } else wrap.append(inner);
      blocks.append(wrap);
      if (scroll) setTimeout(() => wrap.scrollIntoView({ behavior: "smooth", block: "start" }), 120);
    };
    const reveal = (scroll) => {
      if (shown >= seq.length) { if (lv.blocks[seq[seq.length - 1].key]) finish(scroll); return; }
      renderBlock(shown, scroll); shown++;
      // mostra subito i blocchi già fatti (rivisitando un livello)
      while (shown < seq.length && lv.blocks[seq[shown - 1].key]) { renderBlock(shown, false); shown++; }
      if (shown === seq.length && lv.blocks[seq[shown - 1].key]) finish(scroll);
      else { tail.innerHTML = ""; tail.append(h("div.next-hint", "Completa la tappa per sbloccare la prossima", SZ.ui.svg("<path d='M6 9l6 6 6-6' fill='none' stroke='currentColor' stroke-width='2.5' stroke-linecap='round'/>", "0 0 24 24"))); tail.querySelector("svg").classList.add("arrow"); }
    };
    function finish(scroll) {
      tail.innerHTML = "";
      const first = !lv.done;
      if (first) { lv.done = true; lv.at = store.today(); store.addXP(40); (l.terms || []).forEach((tid) => store.srsAdd("t:" + tid)); store.save(); confetti(); SZ.audio.ui("win"); buzz([30, 50, 30]); }
      upd();
      const nxt = L[l.idx + 1];
      const zp = h("div.zone-pick");
      const Z = [["easy", "Facile", "M6 15c2 2 4 3 6 3s4-1 6-3M8 9h.01M16 9h.01"], ["ok", "Giusto", "M7 15h10M8 9h.01M16 9h.01"], ["hard", "Difficile", "M6 18c2-2 4-3 6-3s4 1 6 3M8 9h.01M16 9h.01"]];
      Z.forEach(([k, n, p]) => {
        const bt = h("button", { type: "button", class: lv.rating === k ? "on" : "" }, SZ.ui.svg(`<circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="${p}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>`, "0 0 24 24"), n);
        bt.onclick = () => {
          $$("button", zp).forEach((x) => x.classList.remove("on")); bt.classList.add("on");
          if (lv.rating !== k) { st().zone[k] = (st().zone[k] || 0) + 1; }
          lv.rating = k; st().zone.last = k; store.save(); SZ.audio.ui("tap");
          zmsg.innerHTML = fmt(k === "easy" ? "Ok, alzo l'asticella: nel prossimo livello parto dalla **versione tecnica** e le sfide pro restano aperte." : k === "hard" ? "Ricevuto. Nel prossimo livello parto dalla versione **da zero**, ti apro subito il primo indizio e le sfide pro restano chiuse finché non le vuoi." : "Perfetto, sei nella zona giusta: si continua così.");
        };
        zp.append(bt);
      });
      const zmsg = h("div.small.muted", { style: { marginTop: "10px", minHeight: "20px" } });
      const box = h("div.finish",
        h("div.kicker", first ? "Livello completato" : "Livello già completato"),
        h("div.xpbig", first ? "+" + (40 + seq.length * 10) : "✓"),
        h("div.small.muted", first ? "XP guadagnati in questo livello (circa)" : "Puoi rifare tutto quando vuoi"),
        h("div.takeaways", (l.takeaways || []).map((x, i) => h("div", h("b", String(i + 1)), T("span", x)))),
        h("div", { style: { fontWeight: 800, marginTop: "4px" } }, "Com'era questo livello per te?"),
        zp, zmsg,
        (l.terms || []).length ? T("div.small.muted", "Aggiunti al **Ripasso**: " + l.terms.length + " termini del glossario.", { style: { marginTop: "8px" } }) : null,
        nxt ? h("a.btn.pri.block", { href: "#/l/" + nxt.id, style: { marginTop: "16px", textDecoration: "none", "--c": nxt.color } }, "Livello " + (nxt.idx + 1) + ": " + nxt.title, icon("back", "flip-x")) : null,
        h("a.btn.ghost.block", { href: "#/t/" + l.track, style: { marginTop: "10px", textDecoration: "none" } }, "Torna al percorso"));
      tail.append(h("div", { style: { marginTop: "22px" } }, box));
      const arrowI = box.querySelector(".flip-x"); if (arrowI) arrowI.style.transform = "rotate(180deg)";
      if (scroll) setTimeout(() => box.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    }
    upd();
    reveal(false);
  }

  // ---------------- RIPASSO ----------------
  function review(v, quick) {
    setColor("#52dcf2");
    v.append(appbar());
    const due = store.srsDue();
    let items = due.slice();
    if (quick) {
      items = SZ.shuffle(due).slice(0, 5);
      if (items.length < 5) {
        const pool = [];
        allLevels().filter((l) => lvDone(l.id)).forEach((l) => quizzesOf(l).forEach((x) => pool.push(x.id)));
        SZ.glossary.filter((g) => lvDone(g.lv)).forEach((g) => pool.push("t:" + g.id));
        SZ.shuffle(pool).forEach((id) => { if (items.length < 5 && !items.includes(id)) items.push(id); });
      }
    }
    const boxes = store.srsBoxes();
    const max = Math.max(1, ...boxes);
    const head = h("div",
      h("div.kicker", quick ? "Modalità lampo" : "Ripetizione spaziata"),
      h("h1", { style: { margin: "6px 0 8px" } }, quick ? "2 minuti" : "Ripasso"),
      T("p.muted", quick ? "Cinque carte veloci. Perfetto per la fila al supermercato." : "Ogni carta torna dopo un tempo che cresce se la sai (1, 3, 7, 16, 35 giorni) e riparte da capo se la sbagli."));
    v.append(head);
    if (!quick) {
      const cols = ["#ff6b5b", "#ffb547", "#c2f261", "#52dcf2", "#a78bfa"];
      v.append(h("div.card",
        h("div.kicker", "Le tue scatole"),
        h("div.boxes", boxes.map((n, i) => h("div", { style: { height: Math.max(8, (n / max) * 100) + "%", "--bc": cols[i] } }, h("span", String(n))))),
        h("div.boxes-l", ["oggi", "1 g", "3 g", "7 g", "16+ g"].map((x) => h("span", x)))));
    }
    const stage = h("div", { style: { marginTop: "16px" } });
    v.append(stage);
    if (!items.length) {
      stage.append(h("div.card.center", h("div.display", { style: { fontSize: "28px" } }, quick ? "Ancora niente da ripassare" : "Niente in scadenza"),
        T("p.muted", quick ? "Completa il primo livello: le domande e i termini finiscono qui." : "Torna domani, oppure fai un giro veloce."),
        h("a.btn.pri", { href: quick ? "#/t/ableton" : "#/quick", style: { textDecoration: "none", marginTop: "8px" } }, quick ? "Vai ai livelli" : "2 minuti")));
      return;
    }
    let i = 0, ok = 0;
    const next = () => {
      stage.innerHTML = "";
      if (i >= items.length) {
        SZ.audio.ui("win");
        stage.append(h("div.finish", h("div.kicker", "Fatto"), h("div.xpbig", ok + "/" + items.length), T("p.muted", "Le carte giuste salgono di scatola, le altre tornano domani."), h("a.btn.pri.block", { href: "#/", style: { textDecoration: "none", marginTop: "10px" } }, "Torna allo studio")));
        return;
      }
      const id = items[i];
      stage.append(h("div.qcount", "CARTA " + (i + 1) + "/" + items.length));
      if (id.startsWith("q:")) {
        const r = resolveQ(id);
        if (!r) { i++; return next(); }
        const c = h("div.card.clip", { style: { marginTop: "8px", "--c": r.level.color } });
        c.append(h("div.tiny.muted", "dal livello " + (r.level.idx + 1) + " · " + r.level.title), T("div.q-text", r.q.q, { style: { marginTop: "6px" } }));
        const opts = h("div.opts");
        let done = false;
        SZ.shuffle(r.q.o.map((_, k) => k)).forEach((k, n) => {
          const b = h("button.opt", { type: "button" }, h("span.k", "ABCD"[n]), T("span", r.q.o[k]));
          b.dataset.k = k;
          b.onclick = () => {
            if (done) return; done = true;
            const good = k === r.q.a;
            b.classList.add(good ? "right" : "wrong");
            if (!good) $$(".opt", opts).forEach((x) => { if (+x.dataset.k === r.q.a) x.classList.add("right"); });
            SZ.audio.ui(good ? "ok" : "no"); buzz(good ? 12 : [15, 30, 15]);
            store.srsGrade(id, good); if (good) { ok++; store.addXP(2); }
            c.append(h("div.why", { html: fmt(r.q.why) }), h("button.btn.pri.block", { type: "button", style: { marginTop: "12px" }, onclick: () => { i++; next(); } }, "Avanti"));
          };
          opts.append(b);
        });
        c.append(opts);
        stage.append(c);
      } else {
        const g = resolveT(id);
        if (!g) { i++; return next(); }
        const f = h("div.flip.fcard", { style: { width: "100%", maxWidth: "none", marginTop: "8px" } });
        const front = h("div.flip-f", SZ.art.glyph("star", "var(--c)"), h("div", h("div.kicker", "Che cos'è?"), T("div.big", g.t)), h("div.tap", icon("tap"), "Prova a dirlo a voce, poi gira"));
        const back = h("div.flip-b", T("div.display", g.t, { style: { fontSize: "22px", color: "var(--c)", marginBottom: "8px" } }), h("p", { html: "<b class='t-s'>Da zero · </b>" + fmt(g.s) }), h("p", { html: "<b class='t-t'>Tecnico · </b>" + fmt(g.tt) }));
        f.append(h("div.flip-in", { style: { minHeight: "280px" } }, front, back));
        const grade = h("div.ab", { style: { marginTop: "12px", visibility: "hidden" } },
          h("button.btn", { type: "button", onclick: () => { store.srsGrade(id, false); SZ.audio.ui("tap"); i++; next(); } }, "Non ancora"),
          h("button.btn.pri", { type: "button", onclick: () => { store.srsGrade(id, true); ok++; store.addXP(2); SZ.audio.ui("ok"); i++; next(); } }, "Lo sapevo"));
        f.onclick = () => { f.classList.toggle("open"); SZ.audio.ui("flip"); grade.style.visibility = "visible"; };
        stage.append(f, grade);
      }
    };
    const go = h("button.btn.pri.block", { type: "button" }, icon("play"), "Inizia (" + items.length + ")");
    go.onclick = () => next();
    stage.append(go);
  }

  // ---------------- GLOSSARIO ----------------
  function glossary(v) {
    setColor("#a78bfa");
    v.append(appbar(), h("div.kicker", "Il gergo dello studio"), h("h1", { style: { margin: "6px 0 8px" } }, "Glossario"), T("p.muted", "Ogni parola ha due spiegazioni. Quelle dei livelli che non hai ancora fatto sono sfocate: toccale per sbirciare."));
    const inp = h("input.search", { type: "search", placeholder: "Cerca: sidechain, warp, clip…" });
    const list = h("div");
    const render = () => {
      list.innerHTML = "";
      const q = inp.value.trim().toLowerCase();
      const items = SZ.glossary.slice().sort((a, b) => a.t.localeCompare(b.t, "it")).filter((g) => !q || (g.t + " " + g.s + " " + g.tt).toLowerCase().includes(q));
      let letter = "";
      items.forEach((g) => {
        const L0 = g.t[0].toUpperCase();
        if (L0 !== letter) { letter = L0; list.append(h("div.letter", letter)); }
        const lvl = findLevel(g.lv), unlocked = lvDone(g.lv);
        const el = h("div.term" + (unlocked ? "" : ".locked"), h("div.tn", g.t, h("span.lv", unlocked ? "" : "liv. " + (lvl ? lvl.idx + 1 : "?"))), h("div.td", h("div", { html: "<b style='color:var(--amber)'>Da zero · </b>" + fmt(g.s) }), h("div.t", { html: "<b style='color:var(--cyan)'>Tecnico · </b>" + fmt(g.tt) })));
        if (!unlocked) el.onclick = () => el.classList.remove("locked");
        list.append(el);
      });
      if (!items.length) list.append(h("p.muted", { style: { marginTop: "16px" } }, "Nessun termine trovato."));
    };
    inp.addEventListener("input", render);
    v.append(inp, list);
    render();
  }

  // ---------------- TU (impostazioni e progressi) ----------------
  function me(v) {
    setColor("#c2f261");
    const S = st().settings;
    const r = store.rank();
    const lvls = allLevels().filter((l) => lvDone(l.id)).length;
    const acc = st().stats.total ? Math.round((st().stats.right / st().stats.total) * 100) : 0;
    const cal = st().stats.sure ? Math.round((st().stats.sureRight / st().stats.sure) * 100) : null;
    v.append(appbar(), h("div.kicker", "Profilo"), h("h1", { style: { margin: "6px 0 14px" } }, r.name));
    v.append(h("div.card", h("div.stats",
      h("div.stat", h("b", st().xp), h("span", "XP")),
      h("div.stat", h("b", lvls), h("span", "livelli fatti")),
      h("div.stat", h("b", st().streak.n || 0), h("span", "giorni di fila"))),
      h("div.stats", { style: { marginTop: "8px" } },
        h("div.stat", h("b", acc + "%"), h("span", "risposte giuste")),
        h("div.stat", h("b", cal == null ? "–" : cal + "%"), h("span", "giuste quando eri \"Sicuro\"")),
        h("div.stat", h("b", Object.keys(st().srs).length), h("span", "carte nel ripasso"))),
      cal != null ? T("p.tiny.muted", "La seconda riga misura quanto conosci la tua memoria: più è alta, più ti puoi fidare delle tue sensazioni.", { style: { marginTop: "10px", marginBottom: 0 } }) : null));

    const sw = (on, f) => { const b = h("button.switch" + (on ? ".on" : ""), { type: "button" }); b.onclick = () => { const nv = !b.classList.contains("on"); b.classList.toggle("on", nv); f(nv); store.save(); }; return b; };
    const setRow = (l, d, ctrl) => h("div.set", h("div", h("div.l", l), d ? h("div.d", d) : null), ctrl);
    v.append(h("div.section-title", h("h2", "Impostazioni")), h("div.card",
      setRow("Spiegazione di partenza", "Quale versione vedi per prima", SZ.ui.seg([["simple", "Da zero"], ["tech", "Tecnico"], ["both", "Entrambe"]], S.mode, (x) => { S.mode = x; store.save(); })),
      setRow("Scorciatoie da tastiera", "Per quando userai Ableton", SZ.ui.seg([["win", "Windows"], ["mac", "Mac"]], S.os, (x) => { S.os = x; store.save(); })),
      setRow("Suoni dell'interfaccia", null, sw(S.sound, (x) => (S.sound = x))),
      setRow("Vibrazione", null, sw(S.haptic, (x) => (S.haptic = x))),
      setRow("Incontro con il tuo amico", S.meet.split("-").reverse().join("/"), h("button.btn.sm", { type: "button", onclick: meetModal }, "Cambia"))));

    v.append(h("div.section-title", h("h2", "Il metodo")), h("div.theory", SZ.method.map((m) => h("div.card", h("div.row", h("span", { style: { color: m.c } }, icon(m.icon)), h("b", m.t)), T("p.small", m.d, { style: { marginTop: "6px", marginBottom: 0 } })))));

    v.append(h("div.section-title", h("h2", "Offline e aggiornamenti")), h("div.card",
      T("p", "**Installala:** in Chrome tocca il menu **⋮** e scegli **Installa app** (o **Aggiungi a schermata Home**). Dopo la prima apertura completa funziona anche in modalità aereo."),
      T("p", "**Aggiornamenti:** quando aggiungo una sezione nuova, l'app la scarica appena sei online e ti mostra un avviso per ricaricare."),
      T("p.small.muted", "I progressi restano solo su questo telefono. Se cancelli i dati del sito o di Chrome si perdono: per sicurezza usa il backup qui sotto.", { style: { marginBottom: 0 } })));

    const code = h("textarea.code", { readonly: true, placeholder: "Tocca Crea codice" });
    const inCode = h("textarea.code", { placeholder: "Incolla qui un codice di backup" });
    v.append(h("div.section-title", h("h2", "Backup")), h("div.card",
      T("p.small.muted", "Il codice contiene i tuoi progressi. Copialo in una nota per spostarli su un altro telefono."),
      code,
      h("div.row", { style: { gap: "8px", margin: "10px 0 16px" } },
        h("button.btn.sm", { type: "button", onclick: () => { code.value = store.exportCode(); code.select(); try { navigator.clipboard.writeText(code.value); toast("Copiato negli appunti"); } catch (e) {} } }, "Crea codice")),
      inCode,
      h("div.row", { style: { gap: "8px", marginTop: "10px" } },
        h("button.btn.sm", { type: "button", onclick: () => { try { store.importCode(inCode.value); toast("Progressi ripristinati"); route(); } catch (e) { toast("Codice non valido"); } } }, "Ripristina"),
        h("button.btn.sm.ghost", { type: "button", style: { marginLeft: "auto", color: "var(--bad)" }, onclick: () => modal((sh, close) => { sh.append(h("h2", "Azzerare tutto?"), T("p", "Perdi XP, livelli completati e ripasso. Non si può annullare."), h("div.row", { style: { gap: "10px" } }, h("button.btn.ghost", { type: "button", onclick: close }, "No"), h("button.btn.pri", { type: "button", style: { "--c": "#ff6b7d" }, onclick: () => { store.reset(); close(); route(); } }, "Sì, azzera"))); }) }, "Azzera"))));
    v.append(T("p.tiny.muted.center", "Studio Zero v" + VERSION + " · contenuti verificati a dicembre 2026 · font Anton, DM Sans, Anonymous Pro (licenza OFL)", { style: { marginTop: "24px" } }));
  }

  function notFound(v) { v.append(appbar(), h("div.card", h("h2", "Pagina non trovata"), h("a.btn.pri", { href: "#/", style: { textDecoration: "none", marginTop: "12px" } }, "Torna allo studio"))); }

  // ---------------- router ----------------
  function route() {
    leave.forEach((f) => { try { f(); } catch (e) {} });
    leave = [];
    SZ.audio.disposeAll();
    document.body.classList.remove("in-level");
    const v = $("#view");
    v.innerHTML = "";
    const page = h("div.page");
    v.append(page);
    const parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
    let active = "home";
    try {
      if (parts[0] === "t") track(page, parts[1]);
      else if (parts[0] === "l") level(page, parts[1]);
      else if (parts[0] === "review") { review(page, false); active = "review"; }
      else if (parts[0] === "quick") { review(page, true); active = "review"; }
      else if (parts[0] === "glossary") { glossary(page); active = "glossary"; }
      else if (parts[0] === "me") { me(page); active = "me"; }
      else home(page);
    } catch (e) { console.error(e); page.append(h("div.card", "Errore: " + e.message)); }
    tabs(active);
    window.scrollTo(0, 0);
  }
  SZ.route = route;
  window.addEventListener("hashchange", route);
  SZ.on("xp", () => { const x = $("#lvxp"); if (x) x.textContent = st().xp; });

  // ---------------- PWA: installazione e aggiornamenti ----------------
  window.addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); SZ.installEvt = e; if (!location.hash || location.hash === "#/") route(); });
  if ("serviceWorker" in navigator && location.protocol !== "file:") {
    navigator.serviceWorker.register("sw.js").then((reg) => {
      const offer = (w) => {
        const bar = h("div.update-bar", h("button.btn.pri.sm", { type: "button", onclick: () => w.postMessage("skip") }, icon("spark"), "Nuova versione: tocca per aggiornare"));
        document.body.append(bar);
      };
      if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
      reg.addEventListener("updatefound", () => {
        const w = reg.installing;
        w && w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) offer(w); });
      });
      setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
    }).catch(() => {});
    let reloaded = false;
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener("controllerchange", () => { if (reloaded || !hadController) return; reloaded = true; location.reload(); });
  }

  route();
})();
