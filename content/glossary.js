/* Glossario: ogni termine ha la spiegazione da zero (s) e quella tecnica (tt). lv = livello che lo sblocca. */
window.SZ = window.SZ || {};
SZ.glossary = [
  // livello 1
  { id: "daw", lv: "ab1", t: "DAW", s: "Lo studio di registrazione dentro un programma.", tt: "Digital Audio Workstation: software per registrare, generare, editare e mixare audio e MIDI." },
  { id: "session-view", lv: "ab1", t: "Session View", s: "La griglia di mattoncini musicali da lanciare come pulsanti.", tt: "Vista di Live a griglia: tracce in colonna, scene in riga, clip lanciabili in tempo reale." },
  { id: "arrangement-view", lv: "ab1", t: "Arrangement View", s: "Il nastro del brano, dall'inizio alla fine.", tt: "Timeline lineare di Live dove i clip hanno una posizione fissa nel tempo." },
  { id: "trial", lv: "ab1", t: "Trial", s: "La prova gratis di 30 giorni.", tt: "Live 12 Suite completo per 30 giorni; poi i Set si aprono ma non si salvano né si esportano." },
  // livello 2
  { id: "bpm", lv: "ab2", t: "BPM", s: "La velocità del brano: battiti al minuto.", tt: "Beats per minute. House circa 115–130, techno circa 120–140." },
  { id: "battuta", lv: "ab2", t: "Battuta (bar)", s: "Un giro da «1, 2, 3, 4».", tt: "Unità di misura del tempo: in 4/4 contiene 4 battiti, cioè 16 sedicesimi." },
  { id: "quattro-quarti", lv: "ab2", t: "4/4", s: "Il modo di contare a quattro, il più comune nella dance.", tt: "Metro con 4 movimenti da un quarto per battuta." },
  { id: "sedicesimo", lv: "ab2", t: "Sedicesimo", s: "Un quarto di battito: il quadratino più piccolo della griglia.", tt: "Suddivisione 1/16: una battuta in 4/4 ne contiene 16, come gli step di un sequencer." },
  { id: "frase", lv: "ab2", t: "Frase", s: "Un gruppo di battute che suona come un'unica idea.", tt: "Blocchi di 4, 8, 16 o 32 battute: nella dance i cambi arrivano a inizio frase." },
  // livello 3
  { id: "control-bar", lv: "ab3", t: "Control Bar", s: "La plancia di comando in alto.", tt: "Barra di Live con tempo, metro, trasporto, quantizzazione globale, scala e selettore delle viste." },
  { id: "browser", lv: "ab3", t: "Browser", s: "Lo scaffale con suoni, strumenti ed effetti.", tt: "Pannello a sinistra con categorie e Places; si trascina da qui verso le tracce." },
  { id: "detail-view", lv: "ab3", t: "Detail View", s: "Il banco di lavoro in basso.", tt: "Area con Clip View (contenuto del clip) e Device View (catena della traccia); [[shift+Tab]] le alterna." },
  { id: "learn-view", lv: "ab3", t: "Learn View", s: "Le lezioni ufficiali dentro Live.", tt: "Dal Live 12.4: moduli con video e testo, richiede internet." },
  { id: "scena", lv: "ab3", t: "Scena", s: "Una riga intera di clip che parte insieme.", tt: "Riga della Session View; il pulsante Scene Launch avvia tutti i suoi clip." },
  // livello 4
  { id: "audio", lv: "ab4", t: "Audio", s: "Il suono già registrato, come una foto.", tt: "Forma d'onda campionata (WAV, AIFF, MP3) su una traccia audio." },
  { id: "midi", lv: "ab4", t: "MIDI", s: "Lo spartito per robot: dice cosa suonare, non come suona.", tt: "Eventi di nota (pitch, velocity, durata) e controlli che uno strumento trasforma in suono." },
  { id: "clip", lv: "ab4", t: "Clip", s: "Un mattoncino di musica.", tt: "Unità base di Live: contiene audio o note più impostazioni di loop, warp e inviluppi." },
  { id: "traccia", lv: "ab4", t: "Traccia", s: "La corsia di uno strumento.", tt: "Contenitore di clip con una sua device chain e un canale nel mixer." },
  { id: "main", lv: "ab4", t: "Main", s: "L'uscita finale dove arriva tutto.", tt: "La traccia di uscita del mix: fino a Live 11 si chiamava Master." },
  { id: "return-track", lv: "ab4", t: "Return", s: "Una traccia con un effetto condiviso.", tt: "Traccia che riceve le Send degli altri canali; ospita effetti, non clip." },
  { id: "group", lv: "ab4", t: "Group", s: "Una cartella di tracce con un solo fader.", tt: "Traccia di gruppo che fa da sottomix; si crea con [[mod+G]]." },
  // livello 5
  { id: "clip-launch", lv: "ab5", t: "Clip Launch", s: "Il triangolino che fa partire un clip.", tt: "Pulsante di lancio di un clip in Session; il quadrato Clip Stop lo ferma." },
  { id: "quantizzazione-lancio", lv: "ab5", t: "Quantizzazione di lancio", s: "L'autobus che fa partire i clip tutti insieme, a tempo.", tt: "Global Quantization (in genere 1 Bar) o Launch Quantization del singolo clip." },
  { id: "loop", lv: "ab5", t: "Loop", s: "Un pezzo di musica che ricomincia da capo all'infinito.", tt: "Regione ripetuta di un clip o dell'Arrangement; [[mod+L]] mette in loop la selezione." },
  // livello 6
  { id: "drum-rack", lv: "ab6", t: "Drum Rack", s: "Una drum machine a 16 pad dentro Live.", tt: "Strumento con pad collegati a note MIDI; ogni pad è una catena con campione o synth ed effetti." },
  { id: "four-on-the-floor", lv: "ab6", t: "Four-on-the-floor", s: "Una cassa su ogni battito.", tt: "Kick sui movimenti 1-2-3-4: la base ritmica di house e techno." },
  { id: "levare", lv: "ab6", t: "Levare (offbeat)", s: "Il punto esatto a metà tra due battiti.", tt: "L'ottavo tra due movimenti; nella house ci cade l'hat aperto e spesso il basso." },
  { id: "step-sequencer", lv: "ab6", t: "Step sequencer", s: "Una griglia di caselle da accendere e spegnere.", tt: "Programmazione a step, tipicamente 16 per battuta; Live 13 ne avrà uno dedicato." },
  { id: "groove", lv: "ab6", t: "Groove / Swing", s: "Il dondolio che rende il ritmo meno robotico.", tt: "Spostamento di tempo e velocity di alcuni step; in Live si applica con il Groove Pool." },
  // livello 7
  { id: "piano-roll", lv: "ab7", t: "Piano roll", s: "Il foglio a quadretti dove disegni le note.", tt: "Il MIDI Note Editor: altezza in verticale, tempo in orizzontale." },
  { id: "velocity", lv: "ab7", t: "Velocity", s: "Quanto forte viene suonata una nota.", tt: "Valore da 1 a 127 per ogni nota MIDI." },
  { id: "quantize", lv: "ab7", t: "Quantize", s: "La calamita che rimette le note sulla griglia.", tt: "Allinea le note alla griglia; [[mod+U]]." },
  { id: "scala", lv: "ab7", t: "Scala", s: "Un gruppo di note che stanno bene insieme.", tt: "Root Note + Scale; Live 12 offre Highlight Scale e Fold to Scale." },
  { id: "capture-midi", lv: "ab7", t: "Capture MIDI", s: "Live si ricorda quello che hai suonato anche senza registrare.", tt: "Trasforma in clip le note suonate di recente sulle tracce armate o in ascolto." },
  // livello 8
  { id: "device", lv: "ab8", t: "Device", s: "Un anello della catena: strumento o effetto.", tt: "Strumento, effetto audio o effetto MIDI nella device chain di una traccia." },
  { id: "strumento", lv: "ab8", t: "Strumento (instrument)", s: "Quello che trasforma le note in suono.", tt: "Synth o sampler che riceve MIDI e genera audio: Drift, Simpler, Drum Rack, Wavetable." },
  { id: "effetto", lv: "ab8", t: "Effetto", s: "Quello che cambia il carattere di un suono o di una nota.", tt: "Audio effect (Reverb, EQ Eight, Compressor) o MIDI effect (Arpeggiator, Chord, Scale)." },
  { id: "plugin", lv: "ab8", t: "Plug-in", s: "Uno strumento o effetto di un'altra azienda, dentro Live.", tt: "Formati VST2, VST3 e Audio Units (Mac). Esempi: Serum 2, Arturia, FabFilter." },
  { id: "rack", lv: "ab8", t: "Rack", s: "Una scatola che contiene più device con poche manopole comode.", tt: "Instrument, Audio Effect, MIDI Effect o Drum Rack, con catene parallele e Macro." },
  { id: "macro", lv: "ab8", t: "Macro", s: "Una manopola che ne muove tante insieme.", tt: "Controllo di un Rack mappato su uno o più parametri; Live 13 arriverà a 32 Macro." },
  { id: "eq", lv: "ab8", t: "EQ", s: "Alza o abbassa zone del suono: bassi, medi, alti.", tt: "Equalizzatore; in Live c'è EQ Eight. Più avanti studierai FabFilter Pro-Q 4." },
  { id: "compressore", lv: "ab8", t: "Compressore", s: "Rende il volume più uniforme schiacciando i picchi.", tt: "Threshold, Ratio, Attack, Release; può avere un ingresso sidechain." },
  { id: "riverbero", lv: "ab8", t: "Riverbero (reverb)", s: "Mette il suono in una stanza.", tt: "Simula le riflessioni di un ambiente; spesso su una traccia Return." },
  { id: "delay", lv: "ab8", t: "Delay", s: "Ripete il suono come un'eco.", tt: "Ripetizioni a tempo (es. 1/8, 1/4) con feedback; spesso su una Return." },
  // livello 9
  { id: "mixer", lv: "ab9", t: "Mixer", s: "Il tavolo di leve che decide chi si sente di più.", tt: "Sezione con volume, pan, send, solo e mute di ogni traccia." },
  { id: "send", lv: "ab9", t: "Send", s: "Quanto di una traccia «mandi» a un effetto condiviso.", tt: "Mandata verso una traccia Return; nel Set di partenza ci sono A Reverb e B Delay." },
  { id: "headroom", lv: "ab9", t: "Headroom", s: "Il margine sotto il limite massimo di volume.", tt: "Distanza tra i picchi del mix e 0 dB; lasciarne un po' aiuta il mastering." },
  { id: "clipping", lv: "ab9", t: "Clipping", s: "Quando il volume supera il limite e il suono si rompe.", tt: "Segnale oltre 0 dBFS tagliato dal digitale: distorsione da evitare sulla Main." },
  { id: "sidechain", lv: "ab9", t: "Sidechain", s: "Il kick abbassa il basso a ogni colpo: il brano «respira».", tt: "Compressor sul basso/pad con il kick come sorgente della sezione Sidechain." },
  { id: "pan", lv: "ab9", t: "Pan", s: "Sposta un suono a sinistra o a destra.", tt: "Posizione nello stereo di un canale." },
  { id: "solo-mute", lv: "ab9", t: "Solo e Mute", s: "Solo: senti solo quella traccia. Mute: la spegni.", tt: "Solo isola la traccia; il Track Activator (numero della traccia) la silenzia." },
  // livello 10
  { id: "struttura", lv: "ab10", t: "Struttura", s: "La mappa del viaggio di energia di un brano.", tt: "Sequenza di sezioni (Intro, Groove, Break, Build, Drop, Outro) in blocchi da 8/16/32 battute." },
  { id: "drop", lv: "ab10", t: "Drop", s: "Il momento in cui tutto esplode.", tt: "Sezione a massima energia dopo il build, con kick e basso pieni." },
  { id: "break", lv: "ab10", t: "Break (breakdown)", s: "La pausa: tolgo la cassa e lascio respirare.", tt: "Sezione a bassa energia, spesso senza kick, con pad o melodia." },
  { id: "build-up", lv: "ab10", t: "Build-up", s: "La salita che crea attesa prima del drop.", tt: "Rullanti che accelerano, riser, filtro che si apre: tensione prima del rilascio." },
  { id: "automazione", lv: "ab10", t: "Automazione", s: "Una manopola che si muove da sola nel tempo.", tt: "Linea di breakpoint su un parametro; si disegna con la Draw Mode o si registra con Automation Arm." },
  { id: "intro-dj", lv: "ab10", t: "Intro DJ-friendly", s: "Un inizio ritmico su cui il DJ può mixare.", tt: "Intro di 16–32 battute di batteria, senza elementi melodici ingombranti." },
  // livello 11
  { id: "warp", lv: "ab11", t: "Warp", s: "L'elastico che mette l'audio a tempo senza cambiarne l'intonazione.", tt: "Time-stretching di Live con Warp Marker e sei modalità (Beats, Tones, Texture, Re-Pitch, Complex, Complex Pro)." },
  { id: "sample", lv: "ab11", t: "Sample (campione)", s: "Un pezzetto di suono registrato.", tt: "File audio breve (one-shot) o loop, usato in clip, Simpler, Drum Rack." },
  { id: "transiente", lv: "ab11", t: "Transiente", s: "L'attacco di un suono, il «colpo».", tt: "Picco iniziale di ampiezza; Live li rileva per posizionare i Warp Marker." },
  { id: "simpler", lv: "ab11", t: "Simpler", s: "Trasforma un campione in uno strumento.", tt: "Sampler di Live con modalità Classic, One-Shot e Slice." },
  { id: "time-stretch", lv: "ab11", t: "Time-stretch", s: "Allungare o accorciare un suono senza cambiarne l'altezza.", tt: "Elaborazione che separa durata e intonazione; in Live è il Warp." },
  { id: "stem", lv: "ab11", t: "Stem", s: "Una parte separata del brano: solo batteria, solo voce…", tt: "Tracce o gruppi esportati come file audio separati; Live Suite può anche separare gli stem da un brano." },
  // livello 12
  { id: "live-set", lv: "ab12", t: "Live Set", s: "Il file del tuo brano, con le istruzioni su dove trovare i suoni.", tt: "File .als dentro una cartella Live Project; i campioni sono referenziati." },
  { id: "export", lv: "ab12", t: "Export", s: "Stampare il brano in un file ascoltabile ovunque.", tt: "File → Export Audio/Video ([[mod+shift+R]]): WAV, AIFF, FLAC o MP3." },
  { id: "freeze", lv: "ab12", t: "Freeze", s: "Congelare una traccia per alleggerire il computer.", tt: "Freeze Track calcola l'audio e sospende i device; Flatten lo rende definitivo." },
  { id: "bounce", lv: "ab12", t: "Bounce", s: "Trasformare una traccia in audio.", tt: "Bounce to New Track crea l'audio di una traccia o selezione su una nuova traccia." },
  { id: "collect-all", lv: "ab12", t: "Collect All and Save", s: "Mettere tutti i suoni del progetto nella sua cartella.", tt: "Copia nel Live Project i file esterni usati dal Set: da fare prima di condividerlo." }
];
