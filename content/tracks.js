/* Percorso completo e metodo didattico. Le tracce con status "soon" si sbloccano quando aggiungo i contenuti. */
window.SZ = window.SZ || {};
SZ.content = SZ.content || {};

SZ.tracks = [
  { id: "ableton", n: 1, title: "Ableton Live", sub: "La DAW: il tuo studio dentro il computer", c: "#ffb547", status: "open" },
  { id: "splice", n: 2, title: "Splice", sub: "Campioni e loop da portare dentro Live", c: "#52dcf2", status: "soon" },
  { id: "serum", n: 3, title: "Serum 2", sub: "Sintesi wavetable: creare suoni da zero", c: "#a78bfa", status: "soon" },
  { id: "arturia", n: 4, title: "Arturia", sub: "Synth leggendari ricreati in software", c: "#c2f261", status: "soon" },
  { id: "fabfilter", n: 5, title: "FabFilter Pro-Q 4", sub: "EQ e mixing: far suonare bene tutto insieme", c: "#ff6b5b", status: "soon" }
];

SZ.method = [
  { t: "Zona di sviluppo prossimale", icon: "target", c: "#ffb547", d: "Si impara meglio appena oltre ciò che sai già fare da solo, con un piccolo aiuto (Vygotskij). Ogni livello aggiunge un passo solo, gli **aiuti a gradini** svelano un indizio alla volta, e a fine livello mi dici se era facile o difficile: il livello dopo si adatta." },
  { t: "Aiuti che spariscono", icon: "loop", c: "#ff6b5b", d: "Prima guardi un esempio svolto, poi completi un esercizio a metà, poi fai da solo (scaffolding e fading). Lo trovi nel Drum Rack: è la via più rapida da principiante ad autonomo." },
  { t: "Parole + immagini + suoni", icon: "spark", c: "#a78bfa", d: "Ogni concetto arriva su più canali: testo, disegno, audio (doppia codifica). E ogni idea ha **due spiegazioni**: da zero, con un'analogia, e tecnica, con le parole dello studio." },
  { t: "Ricordare, non rileggere", icon: "brain", c: "#52dcf2", d: "Tirare fuori un'informazione dalla memoria la rafforza più che rileggerla (retrieval practice). Per questo ci sono quiz brevi e un **riscaldamento** con una domanda del livello prima." },
  { t: "Ripetizione spaziata", icon: "clock", c: "#c2f261", d: "Gli errori e i termini nuovi tornano nel **Ripasso** dopo 1, 3, 7, 16 e 35 giorni, poco prima che li dimentichi (curva dell'oblio, scatole di Leitner)." },
  { t: "Imparare facendo", icon: "tap", c: "#ff7ac6", d: "I simulatori suonano davvero: lanci clip, giri manopole, disegni curve. Provi, ascolti cosa cambia, capisci (apprendimento esperienziale)." },
  { t: "Sapere di sapere", icon: "help", c: "#ffb547", d: "Dopo ogni risposta ti chiedo quanto eri sicuro. Le risposte giuste ma tirate a caso finiscono comunque nel Ripasso (metacognizione)." },
  { t: "Pensata per l'attenzione", icon: "bolt", c: "#52dcf2", d: "Livelli da 4–7 minuti, una tappa alla volta, feedback immediato, suoni e vibrazione. Esci quando vuoi: riprendi esattamente da dove eri." }
];
