/* Traccia 01 · Ableton Live. Fonti: manuale di Live 12, note di rilascio 12.4, annuncio di Live 13 (nov. 2026). */
window.SZ = window.SZ || {};
SZ.content = SZ.content || {};

SZ.content.ableton = {
  intro: "La DAW dove nasce il brano. Dodici livelli brevi, dal «che cos'è» fino al gergo dello studio. Funziona anche senza Ableton installato: i simulatori ricreano i suoi meccanismi con suoni veri.",
  version: "Live 12.4 · Live 13 in arrivo",
  outro: "Prossime tracce: **Splice → Serum 2 → Arturia → FabFilter Pro-Q 4**. Le aggiungo qui man mano: l'app si aggiorna da sola quando sei online.",
  levels: [
    // ------------------------------------------------------------------ 1
    {
      id: "ab1", title: "Il tuo studio in una scatola", sub: "Cos'è una DAW, cos'è Ableton Live e cosa ti serve per iniziare", color: "#ffb547", min: 5,
      terms: ["daw", "session-view", "arrangement-view", "trial"],
      takeaways: [
        "Una **DAW** è uno studio intero dentro un programma.",
        "Live ha due viste: **Session** (griglia di clip) e **Arrangement** (timeline).",
        "Per provarlo: **trial gratuito di 30 giorni** di Live 12 Suite."
      ],
      blocks: [
        { type: "hook", kicker: "Ascolta prima di tutto", q: "Questo loop lo sta suonando il tuo telefono. Tra 12 livelli sai come è fatto.", demo: "houseLoop", demoLabel: "Un groove house a 124 BPM", demoSub: "Kick, clap, hi-hat, basso, accordi",
          text: "Cinque ingredienti e un solo programma che li tiene insieme. Quel programma si chiama **DAW**. Il tuo amico ne usa una: **Ableton Live**.",
          practice: "dire cos'è una DAW, perché i producer elettronici amano Live e come provarlo gratis." },
        { type: "duo", title: "Che cos'è una DAW", art: "daw", min: 1,
          s: "Immagina uno studio di registrazione intero chiuso in un programma: registratore, strumenti, effetti, mixer e un grande foglio dove metti tutto in ordine nel tempo. Questo è una **DAW**.",
          t: "**DAW** sta per *Digital Audio Workstation*: software per registrare, generare, editare e mixare audio e MIDI. Ableton Live, Logic Pro, FL Studio e Pro Tools sono tutte DAW: cambiano interfaccia e flusso di lavoro, non lo scopo.",
          slang: "«Che DAW usi?», «aprilo in Live»." },
        { type: "cards", title: "Le stanze dello studio", intro: "Dentro una DAW ci sono cinque «stanze». Gira le card.", items: [
          { t: "Registratore", sub: "catturare suoni", glyph: "wave", c: "#ffb547", s: "Registra suoni veri: voce, chitarra, un rumore di cucina.", tt: "Tracce **audio**: registri da un ingresso o trascini file WAV, AIFF, MP3." },
          { t: "Strumenti", sub: "suonare note", glyph: "keys", c: "#52dcf2", s: "Suonano le note che scrivi tu, anche se non sai suonare.", tt: "**Strumenti virtuali** (synth e sampler) comandati dal **MIDI**." },
          { t: "Effetti", sub: "dare carattere", glyph: "knob", c: "#a78bfa", s: "Cambiano il carattere di un suono: eco, spazio, distorsione.", tt: "**Effetti audio**: riverbero, delay, EQ, compressore, saturazione." },
          { t: "Mixer", sub: "bilanciare", glyph: "fader", c: "#c2f261", s: "Decide quanto forte suona ogni elemento e da che lato.", tt: "Volume, pan e mandate di ogni traccia, che finiscono tutte nella traccia **Main**." },
          { t: "Sequencer", sub: "mettere in ordine", glyph: "grid", c: "#ff6b5b", s: "Il foglio a quadretti dove disponi tutto nel tempo.", tt: "Griglia in battute: clip, note e automazioni posizionate sulla timeline." }
        ] },
        { type: "duo", title: "Perché proprio Ableton Live", art: "session", min: 1,
          s: "Ableton è nato per suonare dal vivo. Oltre alla classica linea del tempo ha una griglia di mattoncini musicali che fai partire e fermare come pulsanti: ideale per provare idee al volo. Per questo è amatissimo nella musica elettronica.",
          t: "Live ha due viste: **Arrangement View** (timeline lineare, come le altre DAW) e **Session View** (griglia di clip lanciabili in tempo reale). Aggiungi il **warping**, cioè audio che segue il tempo del progetto, e i device integrati: è uno standard per house, techno e live set.",
          slang: "«Lavoro in Session e poi registro in Arrangement»." },
        { type: "cards", title: "Le edizioni di Live", intro: "Stesso programma, quantità diverse di tracce, suoni e strumenti.", items: [
          { t: "Lite", sub: "in regalo", glyph: "disc", c: "#52dcf2", s: "La versione mini, inclusa con alcuni controller e app.", tt: "8 tracce e circa 1 GB di suoni. Non si compra da sola." },
          { t: "Intro", sub: "per iniziare", glyph: "disc", c: "#c2f261", s: "L'essenziale, a prezzo basso.", tt: "Fino a 16 tracce, oltre 5 GB di suoni, strumenti base come **Drift**, **Simpler** e **Drum Rack**." },
          { t: "Standard", sub: "studio completo", glyph: "disc", c: "#ffb547", s: "Quello che basta alla maggior parte dei producer.", tt: "Tracce illimitate, oltre 38 GB di suoni, più strumenti ed effetti." },
          { t: "Suite", sub: "tutto", glyph: "star", c: "#ff6b5b", s: "Tutto, ma proprio tutto.", tt: "Oltre 71 GB di suoni, tutti gli strumenti ed effetti, **Max for Live** e la **separazione degli stem**." },
          { t: "Trial", sub: "30 giorni gratis", glyph: "clock", c: "#a78bfa", s: "La prova gratuita, senza carta di credito.", tt: "È **Live 12 Suite** completo. Dopo 30 giorni i progetti si aprono ancora, ma **non puoi più salvare né esportare**." }
        ] },
        { type: "info", kind: "news", h: "Novità · dicembre 2026", text: "La versione attuale è **Live 12** (aggiornamento 12.4). Ableton ha annunciato **Live 13** per **inizio 2027**, già in beta pubblica: tra le novità uno **Step Sequencer** dedicato, un nuovo strumento **Drum Synth** e il supporto **ARA 2**. Chi acquista Live 12 ora riceve Live 13 gratis all'uscita. Quello che impari qui vale per entrambi." },
        { type: "quiz", qs: [
          { q: "Il tuo amico ti chiede: «Che DAW usi?». Cosa vuole sapere?", o: ["Che cuffie hai", "Con quale programma fai musica", "Che genere produci", "Che scheda audio hai"], a: 1, why: "DAW = il software-studio: Ableton Live, FL Studio, Logic Pro e così via." },
          { q: "Cosa succede quando finiscono i 30 giorni del trial?", o: ["Il programma si cancella", "Diventa Live Lite", "I progetti si aprono ancora, ma non puoi salvarli né esportarli", "Parte un abbonamento"], a: 2, why: "Il trial è Live 12 Suite completo per 30 giorni. Poi puoi aprire i Set, ma non salvarli né esportarli." },
          { q: "Cosa rende Ableton diverso dalle altre DAW?", o: ["Ha un mixer", "La Session View: una griglia di clip da lanciare in tempo reale", "Registra l'audio", "Accetta i plug-in"], a: 1, why: "Mixer, registrazione e plug-in ce li hanno tutte. La Session View è il marchio di fabbrica di Live." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 2
    {
      id: "ab2", title: "Il battito", sub: "BPM, battiti e battute: la griglia su cui costruisci tutto", color: "#ff6b5b", min: 6,
      terms: ["bpm", "battuta", "quattro-quarti", "sedicesimo", "frase"],
      takeaways: [
        "**BPM** = velocità. House circa 115–130, techno circa 120–140.",
        "In 4/4: **1 battuta = 4 battiti = 16 sedicesimi**.",
        "Live mostra la posizione come **battuta.battito.sedicesimo**."
      ],
      blocks: [
        { type: "hook", q: "Perché in pista tutti battono il piede insieme?", demo: "kickOnly", demoLabel: "Solo la cassa, a 124 BPM", demoSub: "Prova a battere il piede",
          text: "Perché la house ha un battito regolarissimo: una cassa per ogni battito, circa due al secondo. Se capisci il tempo, sai dove mettere ogni suono.",
          practice: "leggere i numeri di tempo che vedrai in Ableton, come «124.00» o «9.1.1»." },
        { type: "duo", title: "BPM: la velocità del brano", art: "tempo", min: 1,
          s: "**BPM** vuol dire battiti al minuto. 60 BPM è un battito al secondo, come la lancetta di un orologio. A 124 BPM batti il piede poco più di due volte al secondo.",
          t: "Il **tempo** del Live Set si imposta nel campo BPM della **Control Bar**; i clip **warpati** e le note MIDI lo seguono. House: circa **115–130 BPM**, spesso 120–128. Techno: circa **120–140**, con la hard techno recente anche oltre 145.",
          slang: "«È a 124?», «alziamo a 126»." },
        { type: "widget", w: "tempo", title: "Laboratorio del tempo", intro: "Gioca con il tempo e guarda il contatore, lo stesso formato che usa Live.", min: 2 },
        { type: "duo", title: "Battito, battuta, sedicesimo", art: "bar", min: 1,
          s: "Conta «1, 2, 3, 4» e ricomincia: ogni numero è un **battito**, ogni giro da quattro è una **battuta**. Ogni battito si divide in quattro pezzetti, i **sedicesimi**. Come un'ora divisa in quarti d'ora.",
          t: "In **4/4** una battuta (*bar*) contiene 4 movimenti (*beat*) da un quarto. Una griglia a sedicesimi divide la battuta in **16 step**. Live scrive la posizione come **battuta.battito.sedicesimo**: 9.1.1 è l'inizio della battuta 9.",
          slang: "«Entra a 17.1.1», «sposta il clap di un sedicesimo»." },
        { type: "order", title: "Dal più corto al più lungo", intro: "Tocca le voci in ordine, dalla durata più piccola alla più grande.",
          items: ["Sedicesimo", "Battito (un quarto)", "Battuta (4 battiti)", "Frase (8 o 16 battute)", "Sezione del brano, per esempio l'Intro"],
          doneMsg: "Esatto: la musica dance è fatta di scatole dentro scatole. Le sezioni cambiano quasi sempre ogni **8, 16 o 32 battute**.",
          help: ["Il più piccolo è il pezzetto che sta dentro un battito.", "Una frase è un gruppo di battute: viene subito dopo la battuta."] },
        { type: "quiz", qs: [
          { q: "In Live leggi «33.1.1». Dove sei?", o: ["Al secondo 33", "All'inizio della battuta 33", "Al battito 33", "A 33 BPM"], a: 1, why: "Il formato è battuta.battito.sedicesimo: battuta 33, primo battito, primo sedicesimo." },
          { q: "Un brano a 124 BPM è con più probabilità…", o: ["House", "Drum & bass", "Un lento", "Hip-hop"], a: 0, why: "124 è nel cuore della zona house. La drum & bass gira intorno ai 170." },
          { q: "Quanti sedicesimi ci sono in una battuta in 4/4?", o: ["4", "8", "16", "32"], a: 2, why: "4 battiti × 4 sedicesimi = 16. Per questo i sequencer di batteria hanno 16 step." }
        ] },
        { type: "quiz", pro: true, noWarm: true, label: "SFIDA PRO", qs: [
          { q: "A 120 BPM, quanto dura una battuta in 4/4?", o: ["1 secondo", "2 secondi", "4 secondi", "Mezzo secondo"], a: 1, why: "120 battiti al minuto = 2 al secondo, quindi un battito dura 0,5 s e quattro battiti durano 2 s." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 3
    {
      id: "ab3", title: "La mappa di Live", sub: "Dove sta cosa, prima ancora di aprirlo", color: "#a78bfa", min: 6,
      terms: ["control-bar", "browser", "detail-view", "learn-view", "scena"],
      takeaways: [
        "Zone chiave: **Control Bar**, **Browser**, **Session/Arrangement**, **Mixer**, **Detail View**.",
        "[[Tab]] cambia vista senza fermare la musica.",
        "Appena lo installi, apri la **Learn View**: lezioni ufficiali dentro Live."
      ],
      blocks: [
        { type: "hook", q: "La prima volta che apri Live vedi cento pulsanti. Ti bastano sette zone.",
          text: "Come in una cucina nuova: prima di cucinare vuoi sapere dove sono frigo, fornelli e lavandino. Oggi impari le zone di Live, così il giorno che lo apri ti senti già a casa.",
          practice: "trovare a colpo sicuro tempo, suoni, clip, mixer ed effetti." },
        { type: "widget", w: "liveMap", title: "Esplora la finestra di Live", intro: "Disegno semplificato, non uno screenshot. Tocca le zone con il puntino.", min: 3,
          zones: [
            { id: "control", x: 4, y: 4, w: 352, h: 22, t: "Control Bar", s: "La plancia di comando in alto: tempo, play, stop, registra, metronomo.", tt: "Contiene BPM, metro, trasporto, **Global Quantization**, Arrangement Record, Capture MIDI, impostazioni di scala e il selettore **Session/Arrangement**." },
            { id: "browser", x: 4, y: 30, w: 74, h: 206, t: "Browser", key: "mod+alt+B", s: "Lo scaffale con tutti i suoni, gli strumenti e gli effetti.", tt: "Categorie (suoni, batterie, strumenti, effetti audio e MIDI, plug-in, clip, campioni) e **Places** (Pack, User Library, cartelle tue). Da qui trascini sulle tracce." },
            { id: "session", x: 80, y: 28, w: 218, h: 90, t: "Session View", key: "Tab", s: "La griglia di mattoncini: ogni colonna è una traccia, ogni quadratino un pezzo di musica.", tt: "Colonne = **tracce**, celle = **clip slot**, righe = **scene**. [[Tab]] passa all'Arrangement View." },
            { id: "mixer", x: 80, y: 118, w: 218, h: 40, t: "Mixer", key: "mod+alt+M", s: "Le leve del volume di ogni traccia.", tt: "Volume, pan, **Send**, Solo, Track Activator (mute) e Arm di ogni traccia." },
            { id: "scenes", x: 298, y: 28, w: 38, h: 130, t: "Scene e traccia Main", s: "La colonna di destra: un tasto fa partire un'intera riga insieme.", tt: "I pulsanti **Scene Launch** stanno nella colonna della traccia **Main**, che è anche l'uscita finale del mix." },
            { id: "learn", x: 337, y: 28, w: 20, h: 130, t: "Learn View", key: "mod+alt+7", s: "Una piccola scuola dentro Live: video brevi e spiegazioni passo passo.", tt: "Nuova in **Live 12.4**: moduli con video e testo, lezioni da segnare come completate. Serve internet. C'è anche la **Info View**, che spiega ciò che hai sotto il mouse." },
            { id: "detail", x: 80, y: 159, w: 278, h: 78, t: "Detail View (Clip e Device)", key: "shift+Tab", s: "Il banco di lavoro in basso: modifichi le note di un clip o giri le manopole di un effetto.", tt: "**Clip View** (note, campione, loop, warp) e **Device View** (catena di strumenti ed effetti della traccia selezionata). [[shift+Tab]] alterna le due." }
          ],
          find: [
            { q: "Vuoi portare il brano da 120 a 124 BPM. Dove tocchi?", a: "control" },
            { q: "Cerchi un kit di batteria da trascinare su una traccia.", a: "browser" },
            { q: "Vuoi girare la manopola del riverbero della traccia selezionata.", a: "detail" },
            { q: "Vuoi far partire insieme tutti i clip della riga «Drop».", a: "scenes" },
            { q: "Il basso è troppo forte: dove lo abbassi?", a: "mixer" }
          ] },
        { type: "duo", title: "Due viste, una sola musica", art: "arrangement", min: 1,
          s: "La **Session** è il blocco degli appunti: provi combinazioni al volo. L'**Arrangement** è il nastro: il brano finito, dall'inizio alla fine. Passi dall'una all'altra con un tasto e la musica non si ferma.",
          t: "[[Tab]] alterna **Session View** e **Arrangement View** (oppure [[alt+1]] e [[alt+2]]). Cambiare vista non cambia ciò che suona. Con **Arrangement Record** registri sulla timeline quello che lanci in Session.",
          slang: "«Premi Tab», «registralo in Arrangement»." },
        { type: "cards", title: "Scorciatoie del primo giorno", intro: "I tasti cambiano tra Mac e Windows: lo scegli nella scheda **Tu**.", items: [
          { t: "Play / Stop", sub: "la più usata", glyph: "star", c: "#ffb547", s: "Fa partire e fermare la musica.", tt: "[[space]]" },
          { t: "Cambia vista", sub: "Session ↔ Arrangement", glyph: "loop", c: "#a78bfa", s: "Passa da una vista all'altra.", tt: "[[Tab]]" },
          { t: "Annulla", sub: "salvavita", glyph: "loop", c: "#52dcf2", s: "Torna indietro di un passo. Live ha annullamenti illimitati.", tt: "[[mod+Z]]" },
          { t: "Salva", sub: "fallo spesso", glyph: "cloud", c: "#c2f261", s: "Salva il Live Set.", tt: "[[mod+S]]" },
          { t: "Tastiera del computer", sub: "suonare senza tastiera", glyph: "keys", c: "#ff7ac6", s: "Suoni note con i tasti del computer.", tt: "[[M]] attiva la **Computer MIDI Keyboard**." },
          { t: "Metronomo", sub: "il click", glyph: "knob", c: "#ff6b5b", s: "Accende il click che segna il tempo.", tt: "[[O]]" }
        ] },
        { type: "quiz", qs: [
          { q: "Hai un'idea al volo e vuoi provare combinazioni di loop. Quale vista usi?", o: ["Arrangement View", "Session View", "Learn View", "Info View"], a: 1, why: "La Session è fatta per improvvisare e combinare clip in tempo reale." },
          { q: "Premi Tab mentre la musica suona. Cosa succede?", o: ["La musica si ferma", "Cambia vista e la musica continua", "Si apre il Browser", "Parte la registrazione"], a: 1, why: "Cambiare vista non cambia ciò che sta suonando." },
          { q: "Dove modifichi le note di un clip?", o: ["Nella Control Bar", "Nel Browser", "Nella Detail View (Clip View)", "Nel Mixer"], a: 2, why: "La Clip View, in basso, mostra il contenuto del clip selezionato: note per il MIDI, forma d'onda per l'audio." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 4
    {
      id: "ab4", title: "Audio, MIDI, tracce e clip", sub: "I due tipi di materiale musicale e i contenitori dove vivono", color: "#52dcf2", min: 6,
      terms: ["audio", "midi", "clip", "traccia", "main", "return-track", "group"],
      takeaways: [
        "**Audio** = suono registrato. **MIDI** = istruzioni per uno strumento.",
        "Il **clip** è il mattoncino, la **traccia** è la corsia.",
        "Tipi di traccia: **Audio, MIDI, Return, Group, Main**."
      ],
      blocks: [
        { type: "hook", q: "Una foto della torta o la sua ricetta?",
          text: "Una torta la puoi avere in due modi: la **foto** (bella, ma non la cambi) o la **ricetta** (cambi ingredienti quando vuoi). In Ableton è uguale: c'è l'**audio** e c'è il **MIDI**.",
          practice: "capire al volo se un suono è audio o MIDI e su che traccia va." },
        { type: "duo", title: "Audio e MIDI", art: "audiomidi", min: 1,
          s: "L'**audio** è il suono già registrato, come una foto: lo tagli, lo stiri, ci metti effetti, ma le note restano quelle. Il **MIDI** è uno spartito per robot: dice solo «suona questa nota, così forte, per tanto tempo». Il suono lo crea lo strumento che lo legge.",
          t: "L'audio è una forma d'onda campionata (WAV, AIFF, MP3). Il **MIDI** è una sequenza di eventi: **nota**, **velocity**, durata, controlli. Uno **strumento** (synth o sampler) trasforma il MIDI in audio. Le tracce audio ospitano solo clip audio, le tracce MIDI solo clip MIDI.",
          slang: "«È MIDI o è già audio?», «mandami il MIDI della linea»." },
        { type: "compare", title: "Il confronto rapido", a: { name: "Audio", c: "#ffb547" }, b: { name: "MIDI", c: "#52dcf2" }, rows: [
          { k: "Che cos'è", a: "Il suono registrato", b: "Istruzioni: quale nota, quando, quanto forte" },
          { k: "Cambiare una nota", a: "Difficile", b: "Un tocco" },
          { k: "Cambiare il suono", a: "Con gli effetti", b: "Cambi strumento: stessa melodia, suono nuovo" },
          { k: "Esempio house", a: "Una voce, un loop da Splice", b: "Una linea di basso per un synth" }
        ], note: "Quasi tutti i producer usano **entrambi** nello stesso progetto." },
        { type: "sort", title: "Audio o MIDI?", intro: "Tocca una voce, poi la colonna giusta.", buckets: ["Audio", "MIDI"], colors: ["#ffb547", "#52dcf2"], items: [
          { t: "Una voce registrata al microfono", b: 0 }, { t: "Un loop di batteria .wav", b: 0 }, { t: "Note disegnate per un synth", b: 1 },
          { t: "Accordi suonati su una tastiera USB", b: 1 }, { t: "Un campione di kick da Splice", b: 0 }, { t: "Una melodia da cambiare nota per nota", b: 1 },
          { t: "Un brano MP3 da remixare", b: 0 }, { t: "Un pattern del Drum Rack scritto a step", b: 1 }
        ], hints: {
          "Accordi suonati su una tastiera USB": "Una tastiera USB non manda suono: manda note. È MIDI.",
          "Un pattern del Drum Rack scritto a step": "I pad del Drum Rack si suonano con note MIDI.",
          "Un campione di kick da Splice": "Un campione è un file audio, anche se dura mezzo secondo.",
          "Una melodia da cambiare nota per nota": "Se vuoi cambiare le singole note, ti serve il MIDI."
        } },
        { type: "duo", title: "Clip e tracce", art: "tracks", min: 1,
          s: "Un **clip** è un mattoncino di musica: qualche battuta di batteria, una frase di basso. Una **traccia** è la corsia dove metti i mattoncini di uno strumento: il basso sulla sua corsia, la batteria sulla sua.",
          t: "Il **clip** è l'unità base di Live: contiene audio o note più le sue impostazioni (loop, inizio/fine, warp, inviluppi). Ogni traccia ha una catena di **device** e un canale nel mixer. Tipi: **Audio**, **MIDI**, **Return**, **Group** e **Main**, che fino a Live 11 si chiamava Master.",
          slang: "«Duplica il clip», «apri una traccia nuova»." },
        { type: "cards", title: "I 5 tipi di traccia", items: [
          { t: "Audio", sub: "suoni registrati", glyph: "wave", c: "#ffb547", s: "Contiene suoni registrati o file audio.", tt: "Nuova: [[mod+T]]. Accetta clip audio ed effetti audio." },
          { t: "MIDI", sub: "note + strumento", glyph: "keys", c: "#52dcf2", s: "Contiene note e uno strumento che le suona.", tt: "Nuova: [[mod+shift+T]]. Catena: effetti MIDI → strumento → effetti audio." },
          { t: "Return", sub: "effetto condiviso", glyph: "knob", c: "#a78bfa", s: "Un effetto in comune: ci «mandi» un po' delle altre tracce.", tt: "Nuova: [[mod+alt+T]]. Riceve le **Send**. Non ospita clip." },
          { t: "Group", sub: "cartella", glyph: "stack", c: "#c2f261", s: "Raccoglie più tracce sotto un unico fader.", tt: "Seleziona le tracce e premi [[mod+G]]. Funziona da sottomix (bus)." },
          { t: "Main", sub: "arrivo finale", glyph: "fader", c: "#ff6b5b", s: "Tutto finisce qui prima di arrivare alle casse.", tt: "Uscita finale del mix: è il vecchio **Master** con un nome nuovo. Non ospita clip." }
        ] },
        { type: "quiz", qs: [
          { q: "Hai disegnato una melodia e vuoi sentirla con un altro suono. Cosa fai?", o: ["La registri di nuovo", "Cambi lo strumento sulla traccia MIDI", "Aggiungi un riverbero", "La converti in MP3"], a: 1, why: "Il MIDI è fatto di istruzioni: cambi lo strumento e la stessa melodia suona diversa." },
          { q: "Su che tipo di traccia trascini un loop .wav?", o: ["MIDI", "Audio", "Return", "Main"], a: 1, why: "Un file .wav è audio: va su una traccia audio." },
          { q: "La traccia Main di Live 12 è…", o: ["Una traccia per la voce principale", "La vecchia traccia Master con un nome nuovo", "Una traccia MIDI speciale", "Il Browser"], a: 1, why: "In Live 12 la Master si chiama Main. Funziona esattamente allo stesso modo." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 5
    {
      id: "ab5", title: "Session View", sub: "Suonare a mattoncini: clip, scene e quantizzazione di lancio", color: "#c2f261", min: 7,
      terms: ["clip-launch", "quantizzazione-lancio", "loop"],
      takeaways: [
        "In Session un clip gira in **loop** finché non lo fermi.",
        "**Una traccia, un clip alla volta**. Le righe sono **scene**.",
        "La **quantizzazione di lancio** fa entrare i clip a tempo, di solito alla battuta successiva."
      ],
      blocks: [
        { type: "hook", q: "Come si improvvisa un brano intero dal vivo senza mai andare fuori tempo?",
          text: "Si lanciano mattoncini di musica che ripartono sempre a tempo, anche se tocchi in ritardo. Il trucco si chiama **quantizzazione di lancio**. Oggi lo provi con le dita.",
          practice: "costruire e smontare un groove house con clip e scene, come in Live." },
        { type: "duo", title: "Clip da lanciare", art: "session", min: 1,
          s: "Ogni quadratino colorato è un loop che gira all'infinito finché non lo fermi. Lo fai partire con il triangolino. Su ogni colonna suona **un solo** quadratino alla volta: se ne lanci un altro, prende il posto del primo.",
          t: "In Session ogni **clip slot** pieno ha un pulsante **Clip Launch** (triangolo); quelli vuoti hanno un **Clip Stop** (quadrato). Una traccia suona un clip per volta. Le righe sono **scene**: il pulsante **Scene Launch** avvia tutti i clip della riga.",
          slang: "«Lancia la scena 3», «stoppa il basso»." },
        { type: "widget", w: "session", title: "Simulatore Session View", intro: "Quattro tracce, quattro scene, suoni veri. Tocca i clip e completa le missioni.", min: 3 },
        { type: "duo", title: "Quantizzazione di lancio", art: "bar", min: 1,
          s: "È come un autobus che parte solo allo scoccare dell'ora: anche se sali un attimo in ritardo, partite tutti insieme. Così ogni clip entra a tempo, alla battuta successiva.",
          t: "La **Global Quantization** nella Control Bar (in genere **1 Bar**) decide quando parte un clip lanciato: alla battuta successiva, al battito successivo e così via. Con **None** parte subito, anche fuori tempo. Ogni clip può avere anche una sua **Launch Quantization**.",
          slang: "«Tieni la quantizzazione a 1 bar»." },
        { type: "cards", pro: true, title: "Modalità di lancio", intro: "Per chi vuole già andare oltre: ogni clip può reagire al tocco in quattro modi.", items: [
          { t: "Trigger", sub: "il normale", glyph: "star", c: "#c2f261", s: "Tocchi e parte. Lasciare il tasto non cambia niente.", tt: "Il press avvia il clip, il release viene ignorato." },
          { t: "Gate", sub: "finché tieni", glyph: "fader", c: "#52dcf2", s: "Suona solo finché tieni premuto.", tt: "Il press avvia, il release ferma." },
          { t: "Toggle", sub: "interruttore", glyph: "knob", c: "#ffb547", s: "Un tocco accende, il tocco dopo spegne.", tt: "Il press avvia; il press successivo ferma." },
          { t: "Repeat", sub: "a raffica", glyph: "loop", c: "#ff7ac6", s: "Finché tieni premuto, riparte a ripetizione.", tt: "Riavvia il clip al ritmo della sua quantizzazione: effetto stutter." }
        ] },
        { type: "quiz", qs: [
          { q: "Sulla traccia Bass suona «Groove» e lanci «Rolling» sulla stessa traccia. Cosa succede?", o: ["Suonano tutti e due", "Rolling prende il posto di Groove", "Non succede niente", "Si ferma tutta la musica"], a: 1, why: "Una traccia suona un solo clip alla volta: il nuovo sostituisce il vecchio." },
          { q: "A cosa serve il pulsante a destra di ogni riga?", o: ["A cancellare la riga", "A lanciare tutti i clip di quella scena", "A registrare", "A cambiare il tempo"], a: 1, why: "Sono i pulsanti Scene Launch: lanciano l'intera riga." },
          { q: "Con la quantizzazione su «1 Bar» lanci un clip a metà battuta. Quando parte?", o: ["Subito", "All'inizio della battuta successiva", "Dopo un secondo", "Mai"], a: 1, why: "Aspetta l'inizio della battuta successiva, così entra a tempo con gli altri." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 6
    {
      id: "ab6", title: "Drum Rack: il beat house", sub: "Costruisci la batteria più famosa della musica dance", color: "#ff7ac6", min: 7,
      terms: ["drum-rack", "four-on-the-floor", "levare", "step-sequencer", "groove"],
      takeaways: [
        "Il **Drum Rack** è una drum machine a 16 pad dentro Live.",
        "House: **kick su 1-2-3-4**, **clap su 2 e 4**, **hat aperto in levare**.",
        "Hai imparato nel modo più solido: guardi, completi, poi fai da solo."
      ],
      blocks: [
        { type: "hook", q: "Kick, clap, hi-hat. Tre suoni, il groove di mezzo mondo.", demo: "houseLoop", demoLabel: "Ascolta la batteria", demoSub: "Tra poco la programmi tu",
          text: "Il beat house ha uno schema semplicissimo, il **four-on-the-floor**. Quando lo vedi una volta, lo riconosci in mille brani.",
          practice: "programmare a memoria un beat house su una griglia a 16 step." },
        { type: "duo", title: "Cos'è il Drum Rack", art: "drumrack", min: 1,
          s: "Una drum machine a 16 tasti: ogni tasto (**pad**) ha un suono, cassa, clap, hi-hat… Li suoni con le dita o li scrivi su una griglia, ed ecco la batteria.",
          t: "Il **Drum Rack** è uno strumento presente in tutte le edizioni, con una griglia di 16 pad visibili. Ogni pad è una **catena** con un campione o un synth più i suoi effetti, ed è collegato a una nota MIDI. Nei kit di Live il pad in basso a sinistra è **C1**, di solito la cassa.",
          slang: "«Carica un kit 909 nel Drum Rack»." },
        { type: "widget", w: "drumrack", title: "Programma il beat house", intro: "Tre fasi: guardi, completi, fai da solo.", min: 3 },
        { type: "cards", title: "Chi suona cosa", items: [
          { t: "Kick", sub: "cassa", glyph: "disc", c: "#ffb547", s: "Il «tum» profondo che dà il battito.", tt: "Su ogni battito: step 1, 5, 9, 13. È il **four-on-the-floor**." },
          { t: "Clap", sub: "battimani", glyph: "star", c: "#ff6b5b", s: "Lo schiocco che dà la spinta.", tt: "Sui battiti 2 e 4 (step 5 e 13), spesso insieme a uno snare." },
          { t: "Hat aperto", sub: "open hi-hat", glyph: "wave", c: "#c2f261", s: "Il «tss» lungo tra un colpo di cassa e l'altro.", tt: "In **levare**: step 3, 7, 11, 15. Il tipico «tsss» house." },
          { t: "Hat chiuso", sub: "closed hi-hat", glyph: "grid", c: "#52dcf2", s: "Il «ts» corto che riempie e dà movimento.", tt: "Sui sedicesimi liberi, con **velocity** che varia per non sembrare un robot." }
        ] },
        { type: "info", kind: "news", h: "In arrivo con Live 13", text: "Live 13 porta uno **Step Sequencer** dedicato: righe di lunghezza diversa e, per ogni step, **velocity**, **probabilità**, ripetizioni e pitch bend. È questa stessa griglia, con superpoteri." },
        { type: "quiz", qs: [
          { q: "Cosa significa «four-on-the-floor»?", o: ["Quattro tracce di batteria", "Una cassa su ognuno dei 4 battiti", "Quattro battute di intro", "Un beat a 4 BPM"], a: 1, why: "Un kick su ogni battito: 1, 2, 3, 4. È la base di house e techno." },
          { q: "Dove cade il clap nel beat house classico?", o: ["Sul battito 1", "Sui battiti 2 e 4", "Su ogni sedicesimo", "Solo a fine battuta"], a: 1, why: "Sui battiti 2 e 4: gli step 5 e 13 di una griglia da 16." },
          { q: "«In levare» vuol dire…", o: ["Sul battito", "Esattamente a metà tra due battiti", "Alla fine del brano", "Più piano"], a: 1, why: "Il levare è il punto a metà tra due battiti: lì sta l'hat aperto della house." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 7
    {
      id: "ab7", title: "Note e piano roll", sub: "Scrivere melodie e bassi senza saper suonare", color: "#ffb547", min: 7,
      terms: ["piano-roll", "velocity", "quantize", "scala", "capture-midi"],
      takeaways: [
        "Piano roll: **più in alto = più acuto**, **più a destra = più tardi**.",
        "**Velocity** = intensità (1–127). **Quantize** = calamita sulla griglia.",
        "Con **Scale** e **Fold** usi solo note che stanno bene insieme."
      ],
      blocks: [
        { type: "hook", q: "Non sai suonare il pianoforte? Non serve.",
          text: "Nel **piano roll** disegni le note su una griglia, un po' come a battaglia navale. Oggi scrivi una linea di basso house.",
          practice: "scrivere un basso in levare, dentro la scala giusta, e renderlo più umano." },
        { type: "duo", title: "Il piano roll", art: "quantize", min: 1,
          s: "Immagina un foglio a quadretti con la tastiera di un pianoforte sul lato sinistro. Più in alto = nota più acuta. Più a destra = più tardi. Una barretta più lunga = una nota che dura di più.",
          t: "Il **MIDI Note Editor** (nella Clip View) mostra l'altezza in verticale e il tempo in orizzontale. Ogni nota ha **pitch**, **posizione**, **durata**, **velocity** e anche una **probabilità**. In Live il Do centrale si chiama **C3**. [[B]] attiva la Draw Mode per disegnare.",
          slang: "«Apri il piano roll», «disegna le note»." },
        { type: "duo", title: "Le scale", art: "scale", min: 1,
          s: "Una **scala** è un gruppo di note che stanno bene insieme, come una palette di colori abbinati. La house usa spesso scale minori, un po' malinconiche. **La minore** è comodissima: solo tasti bianchi.",
          t: "Live 12 è **scale-aware**: scegli **Root Note** e **Scale** e il Note Editor può colorare le note in scala (**Highlight Scale**) o mostrare solo quelle (**Fold to Scale**). Anche effetti MIDI come Arpeggiator e Chord possono seguire la scala corrente.",
          slang: "«In che tonalità siamo?», «è in La minore»." },
        { type: "widget", w: "pianoroll", title: "Scrivi un basso house", intro: "Una battuta, un'ottava di La minore (da A1 ad A2 con la numerazione di Ableton). La batteria suona sotto per darti il tempo.", min: 3 },
        { type: "cards", title: "Tre parole sulle note", items: [
          { t: "Velocity", sub: "intensità", glyph: "fader", c: "#a78bfa", s: "Quanto forte premi il tasto. Più piano = più morbido.", tt: "Un valore da 1 a 127 per ogni nota. Variarlo rende le parti più umane." },
          { t: "Quantize", sub: "calamita", glyph: "grid", c: "#52dcf2", s: "Rimette le note storte sulla griglia.", tt: "[[mod+U]] allinea le note selezionate alla griglia. Si può anche quantizzare solo in parte." },
          { t: "Capture MIDI", sub: "la rete di sicurezza", glyph: "loop", c: "#ffb547", s: "Hai suonato qualcosa di bello senza registrare? Live se lo ricorda.", tt: "Live tiene in memoria le note suonate sulle tracce armate o in ascolto: **Capture MIDI** le trasforma in un clip." }
        ] },
        { type: "quiz", qs: [
          { q: "Nel piano roll, una nota più in alto è…", o: ["Più forte", "Più acuta", "Più lunga", "Più tardi"], a: 1, why: "Verticale = altezza. Orizzontale = tempo." },
          { q: "Hai suonato note un po' storte rispetto alla griglia. Cosa usi?", o: ["Warp", "Quantize", "Freeze", "Send"], a: 1, why: "Quantize ([[mod+U]]) le riporta sulla griglia." },
          { q: "A cosa serve Fold to Scale?", o: ["Cancella le note fuori scala", "Mostra solo le righe delle note della scala", "Cambia tonalità al brano", "Alza tutto di un'ottava"], a: 1, why: "Fold nasconde le righe fuori scala: ti resta solo la tastiera delle note che funzionano." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 8
    {
      id: "ab8", title: "Strumenti ed effetti", sub: "La catena di device che dà carattere al suono", color: "#ff6b5b", min: 7,
      terms: ["device", "strumento", "effetto", "plugin", "rack", "macro", "eq", "compressore", "riverbero", "delay"],
      takeaways: [
        "La **catena di device** si legge da sinistra a destra.",
        "Su una traccia MIDI: **effetti MIDI → strumento → effetti audio**.",
        "I **plug-in** (Serum 2, Arturia, FabFilter) si usano come i device di Live."
      ],
      blocks: [
        { type: "hook", q: "Perché lo stesso accordo può suonare come un organo di chiesa o come un rave?",
          text: "Dipende dallo **strumento** che lo suona e dagli **effetti** che attraversa. In Live sono tutti **device** in fila, come i pedali di una chitarra.",
          practice: "leggere una catena di device e sapere cosa fa ogni anello." },
        { type: "duo", title: "La catena di device", art: "chain", min: 1,
          s: "Pensa a un'autostrada con dei caselli: il segnale entra da sinistra, passa da ogni casello (un **device**) e ne esce trasformato. L'ordine conta: filtro e poi eco suona diverso da eco e poi filtro.",
          t: "Ogni traccia ha una **device chain** nella Device View, da sinistra a destra. Su una traccia MIDI: **effetti MIDI** → **strumento** → **effetti audio**. Su una traccia audio solo effetti audio. Aggiungi un device trascinandolo dal Browser, oppure selezionandolo e premendo [[Enter]].",
          slang: "«Mettici un Auto Filter dopo il synth»." },
        { type: "widget", w: "chain", title: "Gira le manopole", intro: "Una catena vera: accordi MIDI → Drift → Auto Filter → Reverb. Premi play e completa le missioni.", min: 2 },
        { type: "sort", title: "Strumento, effetto audio o effetto MIDI?", intro: "Sono tutti device veri di Live. Smistali.", buckets: ["Strumento", "Effetto audio", "Effetto MIDI"], colors: ["#ffb547", "#52dcf2", "#c2f261"], items: [
          { t: "Drift", b: 0 }, { t: "Simpler", b: 0 }, { t: "Drum Rack", b: 0 }, { t: "Wavetable", b: 0 },
          { t: "Reverb", b: 1 }, { t: "EQ Eight", b: 1 }, { t: "Compressor", b: 1 }, { t: "Auto Filter", b: 1 },
          { t: "Arpeggiator", b: 2 }, { t: "Chord", b: 2 }, { t: "Scale", b: 2 }
        ], hints: {
          "Arpeggiator": "Prende le note e le trasforma in altre note: lavora prima dello strumento.",
          "Chord": "Aggiunge note a quelle che suoni: entra MIDI, esce MIDI.",
          "Scale": "Corregge le note perché restino in scala: lavora sul MIDI.",
          "Auto Filter": "Lavora su un suono già creato: è un effetto audio.",
          "Simpler": "Suona campioni quando riceve note: è uno strumento.",
          "Drum Rack": "Riceve note e suona i campioni di batteria: è uno strumento.",
          "Wavetable": "È un sintetizzatore: genera suono dalle note."
        } },
        { type: "cards", title: "Il kit base per la house", intro: "I device che il tuo amico userà di sicuro.", items: [
          { t: "Drift", sub: "synth", glyph: "keys", c: "#ffb547", s: "Un sintetizzatore semplice dal suono caldo, presente in tutte le edizioni.", tt: "Synth sottrattivo con supporto **MPE**. Ottimo per bassi, pad e lead." },
          { t: "Simpler", sub: "sampler", glyph: "wave", c: "#52dcf2", s: "Prende un suono registrato e lo suona sulle note.", tt: "Modalità **Classic**, **One-Shot** e **Slice** (taglia un loop a fette da risuonare)." },
          { t: "EQ Eight", sub: "equalizzatore", glyph: "fader", c: "#c2f261", s: "Alza o abbassa zone del suono: bassi, medi, alti.", tt: "EQ a 8 bande. Il classico: togliere i bassi inutili con un **filtro passa-alto**." },
          { t: "Compressor", sub: "compressore", glyph: "knob", c: "#ff6b5b", s: "Rende il volume più uniforme schiacciando i picchi.", tt: "Threshold, Ratio, Attack, Release. Ha un ingresso **sidechain**: lo usi al livello 9." },
          { t: "Reverb e Delay", sub: "spazio ed eco", glyph: "cloud", c: "#a78bfa", s: "Il riverbero mette il suono in una stanza, il delay lo ripete come un'eco.", tt: "Di solito stanno su tracce **Return**, condivisi da più tracce." },
          { t: "Utility", sub: "coltellino svizzero", glyph: "stack", c: "#ff7ac6", s: "Volume, mono o stereo, piccoli aggiustamenti utili.", tt: "Gain, Width, Mono, Bass Mono. Da tenere sempre a portata di mano." }
        ] },
        { type: "duo", title: "Plug-in e Rack", art: "plugin", min: 1,
          s: "Ableton può ospitare anche strumenti di altre aziende, come app dentro l'app. **Serum 2**, i synth **Arturia** e gli effetti **FabFilter** che studierai dopo sono proprio questo. E puoi chiudere più device in una scatola con poche manopole comode: un **Rack**.",
          t: "Live carica plug-in **VST2**, **VST3** e, su Mac, **Audio Units**. Compaiono nel Browser sotto **Plug-ins** e si usano come device nativi. Più device raggruppati con manopole **Macro** formano un **Rack**: Instrument, Audio Effect, MIDI Effect o Drum Rack.",
          slang: "«È un VST?», «mettilo in un rack e mappa le macro»." },
        { type: "quiz", qs: [
          { q: "Su una traccia MIDI, in che ordine scorre il segnale?", o: ["Effetti audio → strumento → effetti MIDI", "Effetti MIDI → strumento → effetti audio", "Strumento → effetti MIDI → mixer", "L'ordine non conta"], a: 1, why: "Prima si lavora sulle note, poi lo strumento crea il suono, poi gli effetti audio lo trasformano." },
          { q: "Serum 2 dentro Ableton è…", o: ["Una traccia Return", "Un plug-in, cioè uno strumento di un'altra azienda", "Una vista di Live", "Un formato audio"], a: 1, why: "Serum 2 è un synth di terze parti che si carica come plug-in VST3 o AU." },
          { q: "Quale effetto «mette il suono in una stanza»?", o: ["EQ Eight", "Reverb", "Utility", "Arpeggiator"], a: 1, why: "Il riverbero simula le riflessioni di un ambiente." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 9
    {
      id: "ab9", title: "Mixer e sidechain", sub: "Volumi, spazio, mandate e il pompaggio della house", color: "#a78bfa", min: 7,
      terms: ["mixer", "send", "headroom", "clipping", "sidechain", "pan", "solo-mute"],
      takeaways: [
        "Il mixer decide **quanto** e **dove**: volume, pan, send.",
        "**Return** = effetto condiviso. Il Set di partenza ha **A Reverb** e **B Delay**.",
        "**Sidechain**: il kick abbassa il basso e il brano «respira»."
      ],
      blocks: [
        { type: "hook", q: "Hai mai sentito una traccia house che «respira»?", demo: "pump", demoLabel: "Ascolta il pompaggio", demoSub: "Il pad si abbassa a ogni colpo di cassa",
          text: "Quell'effetto, con la musica che si abbassa a ogni cassa e poi risale, è il **sidechain**. Prima però serve capire il mixer.",
          practice: "bilanciare un mix semplice, usare una mandata di riverbero e accendere il sidechain." },
        { type: "duo", title: "Il mixer", art: "mixer", min: 1,
          s: "Il mixer è un tavolo di leve, una per traccia. Le alzi e le abbassi per decidere chi si sente di più. Alla fine tutto si riversa in una sola leva, la **Main**.",
          t: "Ogni canale ha **volume** in dB, **pan**, **Send**, **Solo**, **Track Activator** (mute) e **Arm**. Il percorso: device chain → fader → **Main**. Oltre **0 dB** sulla Main il segnale **clippa**: distorsione digitale da evitare. Lascia margine, cioè **headroom**.",
          slang: "«La main è in rosso», «lascia headroom»." },
        { type: "duo", title: "Send e Return", art: "send", min: 1,
          s: "Invece di mettere un riverbero su ogni traccia, ne metti **uno solo** su una traccia speciale e ci «mandi» un po' di ogni suono. Come una ciotola di salsa al centro del tavolo, condivisa da tutti.",
          t: "Le **Send** di ogni canale mandano una copia del segnale alle tracce **Return**, che ospitano effetti come riverbero e delay. Il Live Set di partenza ha già **A Reverb** e **B Delay**. Risparmi CPU e dai a tutti lo stesso spazio.",
          slang: "«Manda un po' di clap nella A»." },
        { type: "widget", w: "mixer", title: "Mixa il groove", intro: "Quattro canali, un Return con il riverbero, la Main. Trascina i fader su e giù.", min: 3 },
        { type: "duo", title: "Sidechain: il pompaggio", art: "sidechain", min: 1,
          s: "Kick e basso litigano per lo stesso spazio nei bassi. Con il **sidechain** il basso si abbassa per un istante a ogni colpo di cassa, poi risale. Il kick passa pulito e il brano sembra respirare a tempo.",
          t: "Metti un **Compressor** sulla traccia da abbassare (basso, pad o un gruppo), attiva la sezione **Sidechain** e scegli il **kick** come sorgente. **Threshold** e **Ratio** decidono quanto scende, **Release** quanto in fretta risale.",
          slang: "«Sidechaina il basso al kick»." },
        { type: "widget", w: "sidechain", title: "Accendi il pompaggio", intro: "Il kick resta sempre uguale; basso e pad passano dal sidechain.", min: 2 },
        { type: "quiz", qs: [
          { q: "Perché si mette il riverbero su una traccia Return?", o: ["Perché è obbligatorio", "Per condividere un solo riverbero tra più tracce", "Per registrare la voce", "Per alzare il volume"], a: 1, why: "Un effetto per tutti: meno CPU e uno spazio coerente." },
          { q: "La Main supera 0 dB. Cosa succede?", o: ["Niente", "Il segnale clippa e distorce", "Live si chiude", "Il brano accelera"], a: 1, why: "Oltre 0 dB il digitale taglia la forma d'onda: distorsione. Si abbassano i fader." },
          { q: "Nel sidechain classico della house, chi comanda la compressione?", o: ["Il basso", "Il kick", "Il pad", "La Main"], a: 1, why: "Il kick è la sorgente: a ogni colpo abbassa basso e pad." },
          { q: "Cosa fa il tasto Solo?", o: ["Fa sentire solo quella traccia", "Silenzia quella traccia", "Registra", "Duplica la traccia"], a: 0, why: "Solo isola la traccia: comodissimo per ascoltare un elemento da solo." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 10
    {
      id: "ab10", title: "Dal loop al brano", sub: "Arrangement, struttura e automazioni", color: "#52dcf2", min: 7,
      terms: ["struttura", "drop", "break", "build-up", "automazione", "intro-dj"],
      takeaways: [
        "L'**Arrangement** è la timeline dove il loop diventa un brano.",
        "Struttura dance: **Intro → Groove → Break → Build → Drop → Outro**, a blocchi di 8, 16 o 32 battute.",
        "L'**automazione** muove le manopole al posto tuo."
      ],
      blocks: [
        { type: "hook", q: "Hai un loop bellissimo di 8 battute. Lo ascolti per un'ora. E poi?",
          text: "È il problema numero uno di chi inizia: restare chiusi nel loop. La via d'uscita è l'**Arrangement View**: il loop diventa un brano con un inizio, una salita, un'esplosione e una fine.",
          practice: "progettare la struttura di un brano house e disegnare un build-up." },
        { type: "duo", title: "Arrangement View", art: "arrangement", min: 1,
          s: "È il nastro di un registratore steso sul tavolo: il tempo scorre da sinistra a destra e tu metti ogni pezzo dove deve suonare. Qui il brano diventa una storia.",
          t: "L'**Arrangement View** è la timeline lineare. Ci arrivi registrando la Session con **Arrangement Record** o copiando i clip. Comandi utili: [[mod+D]] duplica, [[mod+E]] divide un clip, [[mod+J]] consolida, [[mod+L]] mette in loop la selezione.",
          slang: "«Stendi la session in arrangement»." },
        { type: "duo", title: "Com'è fatto un brano house", art: "structure", min: 1,
          s: "Un brano dance è un viaggio di energia: parte tranquillo, cresce, esplode, si calma, riesplode e ti accompagna fuori. Ogni parte dura un multiplo di 8 battute, così chi balla sente arrivare i cambi.",
          t: "Schema tipico: **Intro** ritmico (16–32 battute, comodo per il DJ che mixa) → **Groove** → **Break** (senza cassa) → **Build** (rullante, riser, filtro che si apre) → **Drop** (tutto dentro) → … → **Outro** ritmico. Le sezioni stanno quasi sempre in blocchi da **8, 16 o 32** battute.",
          slang: "«Allunga l'intro a 32 per i DJ»." },
        { type: "widget", w: "arranger", title: "Progetta il tuo brano", intro: "Costruisci un brano che rispetti le regole del dancefloor, poi ascolta l'anteprima.", min: 3 },
        { type: "duo", title: "Automazione", art: "automation", min: 1,
          s: "È come registrare il movimento della tua mano su una manopola: Live lo ripete da solo ogni volta. Il trucco classico è un filtro che si apre piano piano prima del drop.",
          t: "L'**automazione** è una linea di **breakpoint** che cambia un parametro nel tempo, in Arrangement o dentro un clip (**clip envelope**). La disegni con la Draw Mode ([[B]]) o la registri muovendo i controlli con l'**Automation Arm** acceso. Live 13 aggiungerà **Capture Automation**.",
          slang: "«Automatizza il cutoff nel build»." },
        { type: "widget", w: "automation", title: "Disegna un build-up", intro: "La curva rossa comanda il filtro su tutto tranne il kick. Disegnala con il dito.", min: 2 },
        { type: "quiz", qs: [
          { q: "Perché l'intro di un brano house è spesso solo ritmico per 16 o 32 battute?", o: ["Per risparmiare tempo", "Per dare al DJ una parte comoda su cui mixare", "Perché i synth costano", "È una regola di Ableton"], a: 1, why: "Il DJ sovrappone la fine di un brano all'inizio del successivo: un intro ritmico rende tutto più facile." },
          { q: "Cos'è un Build?", o: ["La parte più calma", "La sezione che crea tensione prima del drop", "L'ultima parte del brano", "Il nome del file"], a: 1, why: "Rullanti che accelerano, riser, filtri che si aprono: tensione che esplode nel drop." },
          { q: "Vuoi che il filtro si apra da solo durante il build. Cosa usi?", o: ["Warp", "Automazione", "Quantize", "Freeze"], a: 1, why: "L'automazione ripete nel tempo il movimento della manopola." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 11
    {
      id: "ab11", title: "Campioni e Warp", sub: "Far andare a tempo qualsiasi suono", color: "#c2f261", min: 7,
      terms: ["warp", "sample", "transiente", "simpler", "time-stretch", "stem"],
      takeaways: [
        "**Warp** = audio a tempo con il progetto senza cambiare intonazione.",
        "**Beats** batteria · **Tones** voci · **Texture** pad · **Complex** brani interi · **Re-Pitch** effetto nastro.",
        "**Simpler** trasforma un campione in uno strumento, anche a fette."
      ],
      blocks: [
        { type: "hook", q: "Hai trovato il loop perfetto, ma è a 100 BPM e il tuo brano a 124.",
          text: "In tanti programmi sarebbe un problema. In Live è un clic: si chiama **Warp**, ed è uno dei motivi per cui Ableton è famoso.",
          practice: "capire cosa fa il Warp e scegliere la modalità giusta per ogni suono." },
        { type: "duo", title: "Che cos'è il Warp", art: "warp", min: 1,
          s: "Il Warp è un elastico magico: allunga o accorcia un suono perché vada alla velocità del tuo brano **senza** diventare più acuto o più grave. Come parlare più veloce senza la voce da criceto.",
          t: "Con **Warp** attivo Live fa **time-stretching**: cambia la velocità di riproduzione indipendentemente dall'intonazione e allinea l'audio al tempo del progetto. Rileva i **transienti** (gli attacchi dei suoni) e usa i **Warp Marker** come puntine. I campioni lunghi vengono warpati in automatico.",
          slang: "«Warpalo», «metti il warp marker sul transiente»." },
        { type: "widget", w: "warp", title: "Laboratorio Warp", intro: "Un loop registrato a 100 BPM dentro un progetto a 124. Il click è il metronomo del progetto.", min: 2 },
        { type: "cards", title: "Le sei modalità di Warp", intro: "Ognuna stira il suono in modo diverso. Quella di partenza è **Beats**.", items: [
          { t: "Beats", sub: "ritmi", glyph: "grid", c: "#ffb547", s: "Per i suoni ritmici.", tt: "Ideale per loop di batteria e percussioni: protegge gli attacchi." },
          { t: "Tones", sub: "una nota alla volta", glyph: "wave", c: "#52dcf2", s: "Per una voce o uno strumento che suona una nota alla volta.", tt: "Per materiale intonato e monofonico: voce, basso, lead." },
          { t: "Texture", sub: "atmosfere", glyph: "cloud", c: "#a78bfa", s: "Per suoni ampi e nebbiosi.", tt: "Per pad, archi e atmosfere polifoniche. Ottima anche per usi creativi." },
          { t: "Re-Pitch", sub: "effetto vinile", glyph: "disc", c: "#ff6b5b", s: "Come accelerare un vinile: più veloce, più acuto.", tt: "Nessuno stretching: cambia la velocità e quindi anche l'intonazione, come un nastro." },
          { t: "Complex", sub: "brani interi", glyph: "stack", c: "#c2f261", s: "Per un brano intero, con dentro di tutto.", tt: "Per mix completi e materiale misto. Usa molta più CPU." },
          { t: "Complex Pro", sub: "la versione deluxe", glyph: "star", c: "#ff7ac6", s: "Complex, ma ancora più accurata.", tt: "Più qualità sui mix completi e più CPU. Ha anche il controllo dei **Formants**." }
        ] },
        { type: "sort", title: "Quale modalità di Warp?", intro: "Abbina ogni suono alla modalità più adatta.", buckets: ["Beats", "Tones", "Texture", "Complex / Pro", "Re-Pitch"], colors: ["#ffb547", "#52dcf2", "#a78bfa", "#c2f261", "#ff6b5b"], items: [
          { t: "Loop di batteria da 4 battute", b: 0 }, { t: "Una voce a cappella", b: 1 }, { t: "Un pad d'archi pieno di riverbero", b: 2 },
          { t: "Un brano intero da remixare", b: 3 }, { t: "Effetto vinile accelerato", b: 4 }, { t: "Loop di shaker e conga", b: 0 }, { t: "Una linea di basso monofonica", b: 1 }
        ], hints: {
          "Una linea di basso monofonica": "Una nota alla volta, intonata: è materiale da Tones.",
          "Un pad d'archi pieno di riverbero": "Suono ampio, polifonico, senza attacchi netti.",
          "Un brano intero da remixare": "Dentro c'è di tutto: serve la modalità per i mix completi.",
          "Effetto vinile accelerato": "Vuoi che cambi anche l'intonazione, come un giradischi."
        } },
        { type: "duo", title: "Campioni e Simpler", min: 1,
          s: "Un **campione** (sample) è un pezzetto di suono registrato: un colpo di cassa, una parola, un accordo. Con **Simpler** diventa uno strumento: ogni tasto lo suona più acuto o più grave. Con **Slice** tagli un loop a fette e le risuoni in un altro ordine.",
          t: "**Simpler** ha tre modalità: **Classic** (campione suonato sulle note, con inviluppi e filtro), **One-Shot** (suona il colpo intero, ideale per la batteria) e **Slice** (divide l'audio in fette assegnate a note). Da Live 12.3 c'è l'integrazione di **Splice** nel Browser, e in Suite la **separazione degli stem**.",
          slang: "«Chopparlo in Simpler», «slicealo»." },
        { type: "quiz", qs: [
          { q: "Cosa fa il Warp?", o: ["Aggiunge riverbero", "Adatta la velocità dell'audio al tempo del progetto senza cambiarne l'intonazione", "Converte l'audio in MIDI", "Alza il volume"], a: 1, why: "È time-stretching: tempo e intonazione diventano indipendenti." },
          { q: "Quale modalità cambia anche l'intonazione, come un nastro?", o: ["Beats", "Complex", "Re-Pitch", "Texture"], a: 2, why: "Re-Pitch accelera e rallenta come un giradischi: più veloce = più acuto." },
          { q: "Vuoi warpare una canzone intera. Quale modalità scegli?", o: ["Beats", "Tones", "Complex o Complex Pro", "Re-Pitch"], a: 2, why: "Le modalità Complex sono pensate per i mix completi, anche se pesano sulla CPU." }
        ] }
      ]
    },
    // ------------------------------------------------------------------ 12
    {
      id: "ab12", title: "Esporta e parla da studio", sub: "Il gran finale: chiudere un progetto e prepararti all'incontro", color: "#ff7ac6", min: 8, boss: true,
      terms: ["live-set", "export", "freeze", "bounce", "collect-all"],
      takeaways: [
        "Il **Live Set** punta ai file: prima di condividere usa **Collect All and Save**.",
        "**Export Audio/Video** crea il file del brano; gli **stem** sono le tracce separate.",
        "Hai il vocabolario per seguire il tuo amico in studio."
      ],
      blocks: [
        { type: "hook", q: "Ultimo livello. Tra poco parli la stessa lingua del tuo amico.",
          text: "Chiudiamo il cerchio: come si salva e si esporta un brano, come si alleggerisce il computer e, soprattutto, le frasi da studio che sentirai. Poi c'è il boss finale.",
          practice: "capire il gergo dello studio e arrivare all'incontro con le domande giuste." },
        { type: "duo", title: "Live Set e Live Project", art: "project", min: 1,
          s: "Il file del brano non contiene i suoni: è un foglio di istruzioni che dice dove trovarli. Se sposti o cancelli i suoni, il brano non li trova più. Per questo Live tiene tutto in una cartella-progetto.",
          t: "Il documento è il **Live Set** (.als) e vive in una cartella **Live Project**. I campioni sono *referenziati*, non copiati. **File → Collect All and Save** copia nel progetto tutti i file esterni: fallo prima di passare un progetto a qualcuno.",
          slang: "«Fai collect all and save prima di mandarmelo»." },
        { type: "duo", title: "Esportare", art: "export", min: 1,
          s: "Esportare vuol dire «stampare» il brano in un file che si ascolta ovunque. Puoi esportare il brano intero oppure ogni traccia separata, che servono a chi mixa.",
          t: "**File → Export Audio/Video** ([[mod+shift+R]]): scegli formato (**WAV**, AIFF, FLAC, MP3), sample rate e bit depth. Esportando **tutte le tracce singolarmente** ottieni gli **stem** per il mix o il mastering.",
          slang: "«Mandami gli stem in WAV»." },
        { type: "cards", title: "Quando il computer arranca", items: [
          { t: "Freeze", sub: "congela", glyph: "cloud", c: "#52dcf2", s: "Congela una traccia: diventa audio temporaneo e il computer respira.", tt: "**Freeze Track** calcola l'audio della traccia e mette in pausa i device. Si scongela per modificarla." },
          { t: "Flatten", sub: "rendi definitivo", glyph: "stack", c: "#a78bfa", s: "Trasforma il congelamento in audio vero.", tt: "**Flatten** sostituisce la traccia congelata con una traccia audio. Non si torna indietro, se non con Annulla." },
          { t: "Bounce", sub: "stampa su traccia", glyph: "wave", c: "#ffb547", s: "Trasforma una traccia in audio su una traccia nuova.", tt: "**Bounce to New Track** crea l'audio di una traccia o di una selezione: utile per fissare un suono e lavorarci sopra." },
          { t: "Buffer", sub: "scricchiolii?", glyph: "knob", c: "#ff6b5b", s: "Se senti crack e scricchiolii, il computer chiede più margine.", tt: "Aumenta la **Buffer Size** nelle impostazioni audio: meno crack, un po' più di ritardo." }
        ] },
        { type: "quiz", label: "TRADUTTORE", title: "Frasi da studio", qs: [
          { q: "«Sidechaina il basso al kick.»", o: ["Metti il basso più forte del kick", "Fai abbassare il basso a ogni colpo di cassa", "Taglia il basso", "Copia il kick sul basso"], a: 1, why: "Compressor sul basso con il kick come sorgente: pompaggio e spazio per la cassa." },
          { q: "«Mandalo nella A.»", o: ["Esportalo", "Alza la Send A per mandarlo nel Return A", "Spostalo nella scena A", "Rinominalo"], a: 1, why: "Send A → Return A. Nel Set di partenza di Live la A è il riverbero." },
          { q: "«Warpalo a 124.»", o: ["Alzalo di 124 semitoni", "Fallo andare a tempo a 124 BPM con il Warp", "Taglialo in 124 pezzi", "Esportalo a 124 kbps"], a: 1, why: "Warp = adattare l'audio al tempo del progetto." },
          { q: "«La main sta clippando.»", o: ["Il brano è finito", "La Main supera 0 dB e distorce", "Il clip è scaduto", "Manca il kick"], a: 1, why: "Clipping = oltre 0 dB. Si abbassano i fader, non il volume delle casse." },
          { q: "«Stendi la session in arrangement.»", o: ["Cancella la Session", "Registra sulla timeline quello che lanci in Session", "Cambia il tempo", "Chiudi Live"], a: 1, why: "Con Arrangement Record la tua performance diventa la struttura del brano." },
          { q: "«Mandami gli stem.»", o: ["Mandami il progetto Live", "Mandami le tracce esportate separatamente in audio", "Mandami i MIDI", "Mandami il link Spotify"], a: 1, why: "Stem = tracce o gruppi esportati come file audio separati." }
        ] },
        { type: "quiz", label: "BOSS FINALE", title: "da tutti i livelli", noWarm: true, qs: [
          { q: "A 124 BPM, il kick della house cade…", o: ["Una volta per battuta", "Su ogni battito", "Solo sul primo battito", "In levare"], a: 1, why: "Four-on-the-floor: un kick per battito." },
          { q: "Su che traccia metti un riverbero condiviso?", o: ["Main", "Return", "MIDI", "Group"], a: 1, why: "Le Return ospitano gli effetti condivisi." },
          { q: "Hai note fuori griglia. Quale scorciatoia usi?", o: ["[[mod+U]]", "[[mod+E]]", "[[Tab]]", "[[mod+G]]"], a: 0, why: "[[mod+U]] = Quantize." },
          { q: "Un loop audio non va a tempo con il progetto. Cosa controlli per primo?", o: ["Il Warp", "Il pan", "La Learn View", "Il Solo"], a: 0, why: "Con Warp attivo l'audio segue il tempo del progetto." },
          { q: "Su una traccia MIDI, l'ordine del segnale è…", o: ["Strumento → effetti MIDI → effetti audio", "Effetti MIDI → strumento → effetti audio", "Effetti audio → strumento", "Main → strumento"], a: 1, why: "Prima le note, poi il suono, poi le trasformazioni del suono." },
          { q: "Con la quantizzazione su 1 Bar, un clip lanciato parte…", o: ["Subito", "Alla battuta successiva", "A fine brano", "Dopo 1 secondo"], a: 1, why: "Aspetta la battuta successiva per entrare a tempo." },
          { q: "Vuoi passare il progetto al tuo amico. Cosa fai prima?", o: ["Freeze di tutto", "Collect All and Save", "Cambio il tempo", "Cancello i sample"], a: 1, why: "Copia nel progetto tutti i file usati, così da lui non manca niente." }
        ] },
        { type: "checklist", id: "meet", title: "Prepara l'incontro", intro: "Domande da fare al tuo amico. Segna quelle che vuoi portarti: le ritrovi qui.", items: [
          "Mi fai vedere come parti da zero: Session o Arrangement?",
          "Che template usi quando apri un progetto nuovo?",
          "Quali sono i 5 device di Live che usi sempre?",
          "Come imposti il sidechain: Compressor o altro?",
          "Da dove prendi i suoni: Splice, pack, sintesi tua?",
          "Quale plug-in mi consigli di imparare per primo tra Serum 2, Arturia e FabFilter?",
          "Quanto headroom lasci sulla Main prima del mastering?",
          "Quali scorciatoie usi di più?",
          "Facciamo insieme un beat house da 8 battute?"
        ] },
        { type: "info", kind: "news", h: "Prossima traccia", cta: "Ci sono", text: "Con Ableton hai le fondamenta. Prossima tappa: **Splice**, per trovare campioni e loop e portarli dentro Live, anche direttamente dal Browser. Poi **Serum 2**, **Arturia** e **FabFilter Pro-Q 4**." }
      ]
    }
  ]
};
