/* Blocchi didattici generici: gancio, doppia spiegazione, card, quiz, smistamento, ordine... */
(function () {
  const SZ = (window.SZ = window.SZ || {});
  const { h, fmt, T, icon, toast, buzz, helper } = SZ.ui;
  const ui = (k) => SZ.audio.ui(k);
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  SZ.shuffle = shuffle;

  const doneBtn = (cx, label = "Fatto", delay = 0) => {
    const b = h("button.btn.pri", { type: "button" }, icon("check"), label);
    if (delay && !cx.isDone()) { b.disabled = true; setTimeout(() => (b.disabled = false), delay); }
    b.onclick = () => { buzz(); cx.done(); b.closest(".done-row") && (b.closest(".done-row").style.display = "none"); };
    return h("div.done-row", b);
  };
  SZ.doneBtn = doneBtn;

  const B = {};

  // ---------- GANCIO ----------
  B.hook = (b, cx) => {
    const el = h("div.hook",
      h("div.kicker", b.kicker || "Perché ti serve"),
      T("div.q", b.q),
      T("p.lead", b.text));
    if (b.demo && SZ.demos[b.demo]) {
      const d = SZ.demos[b.demo]();
      el.appendChild(h("div.row", { style: { marginTop: "6px" } }, d.btn, h("div", T("div", b.demoLabel || "Ascolta", { style: { fontWeight: 800 } }), T("div.small.muted", b.demoSub || ""))));
      cx.onLeave(() => d.stop());
      el.appendChild(h("div.headphones", icon("phones"), "Con le cuffie senti anche i bassi."));
    }
    if (b.practice) el.appendChild(h("div.practice", { html: "<b>Alla fine saprai:</b> " + fmt(b.practice) }));
    el.appendChild(doneBtn(cx, b.cta || "Andiamo"));
    return el;
  };

  // ---------- DOPPIA SPIEGAZIONE ----------
  B.duo = (b, cx) => {
    const st = SZ.store.s;
    let mode = st.settings.mode;
    if (mode !== "both" && st.zone.last === "easy" && !b.forceSimple) mode = "tech";
    const seen = new Set();
    const body = h("div.duo-body");
    const sw = h("div.duo-switch");
    const bS = h("button", { type: "button" }, h("span.led"), "Da zero");
    const bT = h("button", { type: "button" }, h("span.led"), "Tecnico");
    sw.append(h("div.thumb"), bS, bT);
    const nudge = h("div.nudge");
    const face = (k) => {
      const isS = k === "simple";
      const box = h("div.duo-face", h("div.duo-tag." + (isS ? "s" : "t"), isS ? "Spiegato da zero" : "Spiegato da studio"), T("div.lead", isS ? b.s : b.t));
      if (!isS && b.slang) box.appendChild(h("div.slang", { html: "<b>In studio senti dire:</b> " + fmt(b.slang) }));
      return box;
    };
    const render = (k) => {
      body.innerHTML = "";
      if (k === "both") {
        body.append(face("simple"), h("div.duo-face.both", face("tech")));
        seen.add("simple"); seen.add("tech");
        sw.style.display = "none";
      } else {
        body.appendChild(face(k));
        seen.add(k);
        sw.classList.toggle("tech", k === "tech");
        bS.classList.toggle("on", k === "simple");
        bT.classList.toggle("on", k === "tech");
      }
      nudge.innerHTML = "";
      if (seen.size === 2) {
        if (!cx.flag("duo2")) { cx.flag("duo2", true); SZ.store.addXP(3); toast("Doppia lettura **+3 XP**", "xp"); }
        nudge.append(icon("check"), h("span", "Hai letto entrambe le versioni."));
      } else {
        const other = k === "simple" ? "tech" : "simple";
        const go = h("button", { type: "button" }, other === "tech" ? "Ora la versione tecnica →" : "Ora la versione da zero →");
        go.onclick = () => { ui("flip"); buzz(8); render(other); };
        nudge.append(go);
      }
    };
    bS.onclick = () => { ui("flip"); buzz(8); render("simple"); };
    bT.onclick = () => { ui("flip"); buzz(8); render("tech"); };
    const el = h("div.card.clip", h("h3", b.title));
    if (b.art && SZ.art.get(b.art)) el.appendChild(h("div.art", SZ.art.get(b.art)));
    el.append(sw, body, nudge, doneBtn(cx, "Ho capito", 900));
    render(mode);
    return el;
  };

  // ---------- CARD DA GIRARE (carosello orizzontale) ----------
  B.cards = (b, cx) => {
    const flipped = new Set();
    const dots = h("div.dots", b.items.map(() => h("i")));
    const row = h("div.carousel");
    const cont = h("div.done-row", { style: { display: "none" } });
    b.items.forEach((it, i) => {
      const f = h("div.flip", { style: { "--fc": it.c || "" } });
      const front = h("div.flip-f",
        it.glyph ? SZ.art.glyph(it.glyph, it.c) : null,
        h("div", it.kicker ? h("div.kicker", it.kicker) : null, T("div.big", it.t), it.sub ? T("div.sub", it.sub) : null),
        h("div.tap", icon("tap"), "Tocca per girare"));
      const back = h("div.flip-b",
        T("div.display", it.t, { style: { fontSize: "22px", marginBottom: "8px", color: it.c || "var(--c)" } }),
        it.s ? h("p", { html: "<b class='t-s'>Da zero · </b>" + fmt(it.s) }) : null,
        it.tt ? h("p", { html: "<b class='t-t'>Tecnico · </b>" + fmt(it.tt) }) : null,
        it.d ? T("p", it.d) : null);
      f.append(h("div.flip-in", front, back));
      f.onclick = () => {
        f.classList.toggle("open"); ui("flip"); buzz(8);
        if (!flipped.has(i)) {
          flipped.add(i); dots.children[i].classList.add("seen");
          if (flipped.size === b.items.length) { cont.style.display = ""; if (!cx.isDone()) toast("Tutte girate!"); }
        }
      };
      row.appendChild(f);
    });
    row.addEventListener("scroll", () => {
      const w = row.firstChild ? row.firstChild.getBoundingClientRect().width + 12 : 1;
      const i = Math.round(row.scrollLeft / w);
      Array.from(dots.children).forEach((d, k) => d.classList.toggle("on", k === i));
    }, { passive: true });
    dots.children[0] && dots.children[0].classList.add("on");
    const btn = h("button.btn.pri", { type: "button" }, "Continua");
    btn.onclick = () => { cx.done(); cont.style.display = "none"; };
    cont.appendChild(btn);
    if (cx.isDone()) cont.style.display = "none";
    return h("div", h("div.row.between", h("h3", b.title), h("span.tiny.muted", b.items.length + " card →")), b.intro ? T("p.muted.small", b.intro) : null, row, dots, cont);
  };

  // ---------- QUIZ ----------
  B.quiz = (b, cx) => {
    const el = h("div.card.clip");
    let qi = 0, right = 0;
    const qs = b.qs;
    const show = () => {
      el.innerHTML = "";
      if (qi >= qs.length) {
        const perfect = right === qs.length;
        el.append(h("h3", perfect ? "Tutto giusto!" : right + " su " + qs.length),
          T("p.muted", perfect ? "Questi concetti sono tuoi." : "Le domande sbagliate finiscono nel **Ripasso**: le rivedrai nei prossimi giorni, finché non le sai."));
        if (perfect && !cx.flag("perfect")) { cx.flag("perfect", true); SZ.store.addXP(10); toast("Quiz perfetto **+10 XP**", "xp"); }
        const again = h("button.btn.ghost.sm", { type: "button" }, icon("loop"), "Rifai");
        again.onclick = () => { qi = 0; right = 0; show(); };
        el.append(h("div.row.between", again, cx.isDone() ? h("span") : null));
        if (!cx.isDone()) cx.done();
        return;
      }
      const q = qs[qi];
      const order = shuffle(q.o.map((_, i) => i));
      let answered = false;
      el.append(h("div.qnav", h("span.qcount", (b.label || "DOMANDA") + " " + (qi + 1) + "/" + qs.length), b.title ? h("span.tiny.muted", b.title) : h("span")));
      el.append(T("div.q-text", q.q));
      const opts = h("div.opts");
      const btns = order.map((oi, k) => {
        const bt = h("button.opt", { type: "button" }, h("span.k", "ABCD"[k]), T("span", q.o[oi]));
        bt.dataset.oi = oi;
        bt.onclick = () => answer(oi, bt);
        return bt;
      });
      opts.append(...btns);
      el.append(opts);
      const tools = h("div.row.between", { style: { marginTop: "12px" } });
      const fifty = h("button.btn.ghost.sm", { type: "button" }, icon("help"), "Togli una risposta");
      fifty.onclick = () => {
        const wrong = btns.filter((x) => +x.dataset.oi !== q.a && !x.classList.contains("dim"));
        if (wrong.length > 1) { wrong[Math.floor(Math.random() * wrong.length)].classList.add("dim"); }
        fifty.disabled = true; ui("flip");
      };
      if (q.o.length > 2) tools.append(fifty);
      el.append(tools);
      function answer(oi, bt) {
        if (answered || bt.classList.contains("dim")) return;
        answered = true;
        const ok = oi === q.a;
        const id = cx.qid(qi);
        SZ.store.s.stats.total++;
        if (ok) { right++; SZ.store.s.stats.right++; bt.classList.add("right"); ui("ok"); buzz(15); if (!cx.flag("q" + qi)) { cx.flag("q" + qi, true); SZ.store.addXP(5); } }
        else {
          bt.classList.add("wrong"); ui("no"); buzz([20, 40, 20]);
          btns.find((x) => +x.dataset.oi === q.a).classList.add("right");
          SZ.store.srsAdd(id);
        }
        btns.forEach((x) => { if (!x.classList.contains("right") && !x.classList.contains("wrong")) x.classList.add("dim"); });
        tools.innerHTML = "";
        el.append(h("div.why", { html: (ok ? "<b style='color:var(--ok)'>Esatto.</b> " : "<b style='color:var(--bad)'>Non proprio.</b> ") + fmt(q.why) }));
        // metacognizione: quanto eri sicuro?
        const conf = h("div.conf", h("div.lab", "Quanto eri sicuro?"));
        const row = h("div.row");
        [["sure", "Sicuro"], ["meh", "Così così"], ["guess", "A caso"]].forEach(([k, l]) => {
          const cb = h("button", { type: "button" }, l);
          cb.onclick = () => {
            Array.from(row.children).forEach((c) => c.classList.remove("on")); cb.classList.add("on");
            if (k === "sure") { SZ.store.s.stats.sure++; if (ok) SZ.store.s.stats.sureRight++; }
            if (k !== "sure" && ok) SZ.store.srsAdd(id); // indovinata = da ripassare comunque
            SZ.store.save();
          };
          row.append(cb);
        });
        conf.append(row);
        const next = h("button.btn.pri.block", { type: "button", style: { marginTop: "14px" } }, qi + 1 < qs.length ? "Prossima" : "Risultato");
        next.onclick = () => { qi++; show(); el.scrollIntoView({ behavior: "smooth", block: "start" }); };
        el.append(conf, next);
        SZ.store.save();
      }
    };
    show();
    return el;
  };

  // ---------- SMISTA (tocca l'elemento, poi la categoria) ----------
  B.sort = (b, cx) => {
    let sel = null, placed = 0, errors = 0;
    const pool = h("div.chips");
    const buckets = b.buckets.map((name, bi) => {
      const chips = h("div.chips");
      const bk = h("div.bucket", h("div.bn", h("span", { style: { color: (b.colors && b.colors[bi]) || "var(--c)" } }, "●"), name), chips);
      bk.onclick = () => drop(bi, bk, chips);
      return bk;
    });
    const toks = shuffle(b.items).map((it) => {
      const t = h("button.tok", { type: "button" }, it.t);
      t.onclick = (e) => {
        if (t.classList.contains("ok")) return; // lascia passare il tocco al contenitore
        e.stopPropagation();
        pool.querySelectorAll(".tok").forEach((x) => x.classList.remove("sel"));
        sel = { it, t }; t.classList.add("sel"); ui("tap"); buzz(6);
        buckets.forEach((x) => x.classList.add("arm"));
      };
      return t;
    });
    pool.append(...toks);
    function drop(bi, bk, chips) {
      if (!sel) { toast("Prima tocca una voce in alto"); return; }
      buckets.forEach((x) => x.classList.remove("arm"));
      if (sel.it.b === bi) {
        sel.t.classList.remove("sel"); sel.t.classList.add("ok");
        chips.appendChild(sel.t); placed++; ui("ok"); buzz(12);
        if (placed === b.items.length) {
          setTimeout(() => {
            toast(errors === 0 ? "Perfetto, zero errori!" : "Fatto! " + errors + " tentativi sbagliati");
            if (errors === 0 && !cx.flag("clean")) { cx.flag("clean", true); SZ.store.addXP(5); }
            cx.done();
          }, 250);
        }
      } else {
        errors++; ui("no"); buzz([15, 30, 15]);
        sel.t.classList.add("no"); const t = sel.t; setTimeout(() => t.classList.remove("no"), 400);
        const hint = b.hints && b.hints[sel.it.t];
        toast(hint || "Non qui: pensaci ancora");
        sel.t.classList.remove("sel");
      }
      sel = null;
    }
    const el = h("div.card.clip", h("h3", b.title), b.intro ? T("p.muted", b.intro) : null, pool, h("div.buckets", buckets));
    if (b.help) el.appendChild(helper(b.help));
    return el;
  };

  // ---------- METTI IN ORDINE ----------
  B.order = (b, cx) => {
    const el = h("div.card.clip");
    const render = () => {
      el.innerHTML = "";
      const picked = [];
      const list = h("div.order-list");
      const items = shuffle(b.items.map((t, i) => ({ t, i })));
      const nodes = items.map((it) => {
        const n = h("span.n", "·");
        const bt = h("button.order-item", { type: "button" }, n, T("span", it.t));
        bt.onclick = () => {
          if (bt.classList.contains("placed")) return;
          picked.push(it); bt.classList.add("placed"); n.textContent = picked.length; ui("tap"); buzz(6);
          if (picked.length === items.length) check();
        };
        it.bt = bt; it.n = n;
        return bt;
      });
      list.append(...nodes);
      const reset = h("button.btn.ghost.sm", { type: "button" }, icon("loop"), "Ricomincia");
      reset.onclick = () => render();
      el.append(h("h3", b.title), b.intro ? T("p.muted", b.intro) : null, list, h("div.row", { style: { marginTop: "12px" } }, reset));
      if (b.help) el.appendChild(helper(b.help));
      function check() {
        let ok = true;
        picked.forEach((it, k) => { const good = it.i === k; it.bt.classList.add(good ? "good" : "bad"); if (!good) ok = false; });
        if (ok) {
          ui("ok"); buzz(20);
          el.append(h("div.why", { html: fmt(b.doneMsg || "Sequenza corretta.") }));
          cx.done();
        } else {
          ui("no");
          el.append(h("div.why", { html: fmt(b.wrongMsg || "Quasi. Le voci in rosso sono fuori posto: tocca **Ricomincia** e riprova.") }));
        }
      }
    };
    render();
    return el;
  };

  // ---------- CONFRONTO ----------
  B.compare = (b, cx) => {
    const g = h("div.compare",
      h("div.hd", { style: { background: b.a.c || "var(--amber)" } }, b.a.name),
      h("div.hd", { style: { background: b.b.c || "var(--cyan)" } }, b.b.name));
    b.rows.forEach((r) => g.append(h("div.k", r.k), T("div.v", r.a), T("div.v", r.b)));
    return h("div.card.clip", h("h3", b.title), b.intro ? T("p.muted", b.intro) : null, g, b.note ? h("div.why", { html: fmt(b.note) }) : null, doneBtn(cx, "Continua"));
  };

  // ---------- INFO / NOVITÀ ----------
  B.info = (b, cx) => h("div", h("div.info." + (b.kind || "tip"), h("div.h", b.h || "Da sapere"), T("div", b.text)), doneBtn(cx, b.cta || "Ok"));

  // ---------- CHECKLIST ----------
  B.checklist = (b, cx) => {
    const st = SZ.store.s;
    const list = h("div.checklist", b.items.map((t, i) => {
      const id = b.id + ":" + i;
      const it = h("button.ck", { type: "button", class: st.checks[id] ? "on" : "" }, h("span.box", icon("check")), T("span", t));
      it.onclick = () => { st.checks[id] = !st.checks[id]; it.classList.toggle("on", !!st.checks[id]); SZ.store.save(); ui("tap"); buzz(8); };
      return it;
    }));
    return h("div.card.clip", h("h3", b.title), b.intro ? T("p.muted", b.intro) : null, list, doneBtn(cx, b.cta || "Continua"));
  };

  B.widget = (b, cx) => {
    const w = SZ.widgets[b.w];
    if (!w) return h("div.card", "Widget mancante: " + b.w);
    return w(b, cx);
  };

  SZ.blocks = B;
})();
