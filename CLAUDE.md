# Studio Zero: istruzioni per Claude

App web installabile (PWA) che funziona offline sul telefono Android dell'utente, pubblicata con GitHub Pages da `main` (root). Insegna produzione musicale house/techno da zero. L'utente ha problemi di attenzione: tappe brevi, sempre qualcosa da toccare, niente muri di testo. Lingua: italiano, termini tecnici in inglese come in Ableton.

Percorso (in quest'ordine): **Ableton Live** (fatto) → Splice → Serum 2 → Arturia → FabFilter Pro-Q 4. Le tracce future sono in `content/tracks.js` con `status: "soon"`.

## File

- `index.html`: shell; carica gli script in ordine (store, audio, ui, art, blocks, widgets, contenuti, app).
- `css/app.css`: tutto lo stile (tema scuro "studio di notte", font locali in `fonts/`).
- `js/store.js`: progressi in localStorage, XP, streak, ripasso a scatole di Leitner.
- `js/audio.js`: suoni sintetizzati con Web Audio (nessun file audio) e `Transport` a sedicesimi.
- `js/ui.js`: `h()` per il DOM, testo con mini-markup, manopole, fader, missioni, aiuti a gradini.
- `js/art.js`: illustrazioni SVG (`SZ.art.get(nome)`) e glifi delle card.
- `js/blocks.js`: blocchi generici. `js/widgets.js`: simulatori interattivi.
- `js/app.js`: router (`#/`, `#/t/<traccia>`, `#/l/<livello>`, `#/review`, `#/quick`, `#/glossary`, `#/me`), riscaldamento, fine livello, PWA.
- `content/tracks.js` (tracce + metodo), `content/<traccia>.js` (livelli), `content/glossary.js`.
- `sw.js`: cache offline. **A ogni pubblicazione cambia `VERSION`** e aggiungi ogni file nuovo a `FILES`.

## Aggiungere una traccia (es. Splice)

1. Studia l'argomento con fonti attuali e verificate (manuali ufficiali, note di rilascio). Mai inventare fatti, prezzi o link.
2. Crea `content/<id>.js` con `SZ.content.<id> = { intro, version, outro, levels: [...] }`, aggiungi lo script in `index.html` e il file in `sw.js`, metti `status: "open"` in `content/tracks.js`.
3. Aggiungi i termini a `content/glossary.js` con `lv` = id del livello che li sblocca.
4. Testa a 390 px di larghezza (vedi sotto), poi commit su `main` con `VERSION` aggiornata.

## Schema di un livello

```js
{ id: "sp1", title, sub, color: "#52dcf2", min: 6, boss?: true,
  terms: ["id-glossario"], takeaways: ["3 frasi con **grassetto**"],
  blocks: [ ... ] }
```

Blocchi (`type`):

| type | campi |
|---|---|
| `hook` | `q`, `text`, `practice`, `kicker?`, `demo?` (`houseLoop`, `kickOnly`, `pump`), `demoLabel?`, `demoSub?` |
| `duo` | `title`, `s` (da zero, con analogia), `t` (tecnico entry level), `slang?`, `art?` (nome in art.js) |
| `cards` | `title`, `intro?`, `items: [{t, sub?, s?, tt?, c?, glyph?}]` (carosello orizzontale, si girano) |
| `quiz` | `qs: [{q, o: [..], a, why}]`, `label?`, `title?`, `noWarm?` |
| `sort` | `title`, `intro?`, `buckets`, `colors?`, `items: [{t, b}]`, `hints?: {testo: indizio}`, `help?` |
| `order` | `title`, `intro?`, `items` (ordine giusto), `doneMsg?`, `wrongMsg?`, `help?` |
| `compare` | `title`, `a: {name, c}`, `b: {name, c}`, `rows: [{k, a, b}]`, `note?` |
| `info` | `kind: "tip"/"warn"/"news"`, `h`, `text`, `cta?` |
| `checklist` | `id`, `title`, `intro?`, `items` |
| `widget` | `w` (nome in widgets.js), `title`, `intro`, parametri del widget |

Qualsiasi blocco può avere `pro: true` (sfida facoltativa) e `min`. Testo: `**grassetto**`, `==evidenza==`, `[[mod+T]]` per i tasti (diventa Cmd o Ctrl secondo l'impostazione Mac/Windows).

Widget esistenti: `tempo`, `liveMap`, `session`, `drumrack`, `pianoroll`, `chain`, `mixer`, `sidechain`, `automation`, `arranger`, `warp`. Un widget nuovo riceve `(b, cx)`, usa `SZ.ui.missions([...])` e chiama `cx.done()` quando le missioni sono finite; registra la pulizia con `cx.onLeave()`.

## Regole didattiche

- Ogni concetto ha **due spiegazioni**: da zero (analogia quotidiana) e tecnica (parole dello studio). Massimo 3 frasi ciascuna.
- Ogni livello: gancio pratico → concetto → attività da toccare → quiz. 5–9 tappe, 4–8 minuti.
- Zona di sviluppo prossimale: un passo nuovo per livello, aiuti a gradini (`help`), esempio svolto → completamento → da solo.
- Una domanda non-`noWarm` per livello alimenta il riscaldamento del livello successivo.
- Parafrasa sempre, niente testi copiati. Niente foto di persone reali, niente loghi o personaggi protetti.

## Test

```
python3 -m http.server 8765 --bind 127.0.0.1
```

Apri a 390×844 con un browser headless (Playwright + Chrome), percorri ogni livello e controlla che non ci siano errori in console e che compaia la scheda di fine livello.
