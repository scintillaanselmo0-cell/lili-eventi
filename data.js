/* ============================================================================
   LILÌ — DATI DEL SITO  (UNICO FILE DA MODIFICARE)
   ----------------------------------------------------------------------------
   Il proprietario modifica SOLO questo file: numeri, orari, indirizzo, servizi,
   prezzi, testi. Non serve mai toccare l'HTML, il CSS o il JavaScript.
   Ogni sezione del menu è una "lista" con un titolo e i suoi item.
   Le voci marcate con  // ⚠️ DA CONFERMARE  vanno verificate dal proprietario.
   ========================================================================== */

window.LILI = {

  /* ---- IDENTITÀ / BRAND ---------------------------------------------------- */
  brand: {
    nome: "Lilì",
    nomeEsteso: "Lilì Show Events",          // nome ufficiale pagina Facebook
    identita: "Il salotto premium",           // bio Instagram
    sottotitolo: "Restaurant Club · Dinner Show · Eventi Privati",
    payoff: "Dove ogni serata diventa un ricordo",
    citta: "Sant'Antimo (NA)",
    areaServita: "Napoli nord · Agro aversano · Casertano",
    fasciaPrezzo: "€€€",                       // 30–70 € a persona (Google)
    fasciaPrezzoTesto: "30–70 € a persona",
    annoFondazione: "",                        // ⚠️ DA CONFERMARE (opzionale)
  },

  /* ---- CONTATTI ------------------------------------------------------------ */
  contatti: {
    // Numero usato per "Chiama" e per WhatsApp. Formato internazionale senza + e senza spazi per WA.
    telefono: "+39 339 288 9480",              // da pagina ufficiale Facebook
    whatsapp: "393392889480",                  // ⚠️ DA CONFERMARE (stesso numero, formato WA)
    // Numero alternativo trovato su Google Maps (linea prenotazioni ristorante): 339 701 8499
    telefonoAlt: "+39 339 701 8499",           // ⚠️ DA CONFERMARE quale usare
    email: "info@lilishowevents.it",           // ⚠️ DA CONFERMARE
    indirizzo: "Via Appia Sud, Km 19",
    cap: "80029",
    comune: "Sant'Antimo (NA)",
    // Query usata per la mappa Google e per le indicazioni stradali:
    mapsQuery: "Lilì Via Appia Sud Km 19 80029 Sant'Antimo NA",
    // Coordinate per lo schema SEO (ricavate dal plus code W6PC+7W Sant'Antimo):
    geo: { lat: 40.935688, lng: 14.222313 },
    instagram: "https://www.instagram.com/lilirestaurantclub/",
    instagramHandle: "@lilirestaurantclub",
    facebook: "https://www.facebook.com/lilishowevents/",
    tiktok: "",                                // ⚠️ aggiungi se esiste
    piva: "",                                  // ⚠️ DA CONFERMARE
  },

  /* ---- ORARI ---------------------------------------------------------------
     frontOffice : orario di contatto/telefono (mostrato come testo)
     servizio    : orario di apertura del locale, usato per l'indicatore
                   "APERTO ORA / CHIUSO" calcolato in automatico.
     Formato: [apertura, chiusura] in minuti dalla mezzanotte, es. "19:00" = 19*60.
     Una chiusura DOPO la mezzanotte (es. 03:00) si scrive come 27:00 -> 27*60.
     Metti [] per i giorni di chiusura.
     ⚠️ ORARI DI SERVIZIO DA CONFERMARE: impostati come ipotesi (sera fino alle 03).
  --------------------------------------------------------------------------- */
  orari: {
    frontOfficeTesto: "Front office: tutti i giorni 17:00 – 20:30",
    // 0 = Domenica ... 6 = Sabato
    servizio: {
      0: [["19:00", "27:00"]], // Domenica
      1: [],                    // Lunedì (ipotesi: chiuso)
      2: [["19:00", "27:00"]], // Martedì
      3: [["19:00", "27:00"]], // Mercoledì
      4: [["19:00", "27:00"]], // Giovedì
      5: [["19:00", "27:00"]], // Venerdì
      6: [["19:00", "27:00"]], // Sabato
    },
    noteChiuso: "Su prenotazione anche fuori orario per eventi privati.",
  },

  /* ---- HERO ---------------------------------------------------------------- */
  hero: {
    // SFONDO VIDEO: metti il file in /assets (es. "assets/hero.mp4") e il poster
    // (prima immagine, mostrata mentre il video carica). Se "video" è vuoto,
    // lo sfondo resta il gradiente premium. Il video parte muto, in loop, autoplay.
    video: "assets/hero.mp4",
    videoPoster: "assets/hero-poster.webp",
    occhiello: "Il salotto premium · Sant'Antimo",
    titolo: "Lilì",
    claim: "Dove ogni serata diventa un ricordo.",
    descrizione:
      "Un restaurant club dove cena, spettacolo e cocktail si fondono in un'unica serata. " +
      "Dinner show, musica dal vivo ed eventi privati su misura, nel cuore dell'area nord di Napoli.",
  },

  /* ---- SEZIONI (array di LISTE) -------------------------------------------
     Ogni elemento è una lista con:
       id, titolo, sottotitolo (opz.), items[{ nome, descrizione, prezzo (opz.), tags[] }]
     Aggiungere/rimuovere item o intere liste è sicuro: il sito si adatta da solo.
  --------------------------------------------------------------------------- */
  sezioni: [

    {
      id: "esperienza",
      nav: "L'esperienza",
      titolo: "L'esperienza Lilì",
      sottotitolo: "Quattro mondi in una sola serata",
      items: [
        {
          nome: "Dinner Show",
          descrizione: "Cena e spettacolo nella stessa serata: performance dal vivo, luci e musica mentre sei a tavola.",
          tags: ["spettacolo", "signature"],
        },
        {
          nome: "Cucina",
          descrizione: "Piatti curati in chiave contemporanea, pensati per una serata lunga e conviviale.",
          tags: ["cena"],
        },
        {
          nome: "Cocktail Bar",
          descrizione: "Signature cocktail e grandi classici, dall'aperitivo fino a notte fonda.",
          tags: ["drink"],
        },
        {
          nome: "Eventi Privati",
          descrizione: "La sala diventa tua: feste, ricorrenze e celebrazioni chiavi in mano.",
          tags: ["privato", "signature"],
        },
      ],
    },

    {
      id: "eventi",
      nav: "Eventi privati",
      titolo: "Organizziamo il tuo evento",
      sottotitolo: "Tu festeggia, al resto pensiamo noi",
      items: [
        {
          nome: "Feste private",
          descrizione: "18 anni, compleanni, lauree e anniversari: la serata su misura, dall'allestimento alla musica.",
          tags: ["festa"],
        },
        {
          nome: "Cerimonie",
          descrizione: "Battesimi, comunioni e cresime con menu dedicato e atmosfera elegante.",
          tags: ["cerimonia"],
        },
        {
          nome: "Serate a tema & Dinner Show",
          descrizione: "Cene spettacolo, live music e dress-code: format pronti o costruiti per te.",
          tags: ["spettacolo", "signature"],
        },
        {
          nome: "Eventi aziendali",
          descrizione: "Cene di gala, inaugurazioni e feste di fine anno con un'immagine curata.",
          tags: ["business"],
        },
        {
          nome: "Baby party & animazione",
          descrizione: "Animatori, mascotte e baby dance: i più piccoli al centro della festa.",
          tags: ["family"],
        },
        {
          nome: "Addii al nubilato / celibato",
          descrizione: "L'ultima serata da single, organizzata senza pensieri e senza sorprese.",
          tags: ["festa"],
        },
      ],
    },

    {
      id: "format",
      nav: "Format serata",
      titolo: "I nostri format di serata",
      sottotitolo: "Appuntamenti fissi e serate evento",
      items: [
        { nome: "Serata Decadi", descrizione: "Il meglio degli anni '90 e 2000, tra hit indimenticabili e nostalgia.", tags: ["musica"] },
        { nome: "White Party", descrizione: "Dress-code a colori: una sala coordinata per un effetto scenografico.", tags: ["dress-code"] },
        { nome: "Dinner Show", descrizione: "Cena spettacolo con artisti dal vivo, format di punta del locale.", tags: ["spettacolo", "signature"] },
        { nome: "Capodanno & Veglioni", descrizione: "Il gran galà di fine anno e i veglioni delle grandi occasioni.", tags: ["evento"] },
        { nome: "Halloween & Carnevale", descrizione: "Serate in maschera a tema, scenografie e animazione dedicata.", tags: ["a tema"] },
        { nome: "Aperitivo + Live", descrizione: "L'appuntamento settimanale con aperitivo e musica dal vivo.", tags: ["settimanale"] },
      ],
    },

    {
      id: "idee2026",
      nav: "Idee 2026",
      titolo: "Idee innovative 2026",
      sottotitolo: "Nuovi format da prenotare in anteprima",
      items: [
        { nome: "Cena con Delitto", descrizione: "Un giallo da risolvere a tavola: gli ospiti diventano protagonisti.", tags: ["novità"] },
        { nome: "Cena al Buio", descrizione: "Un'esperienza sensoriale: il gusto senza la vista, da vivere una volta nella vita.", tags: ["novità"] },
        { nome: "Silent Disco", descrizione: "Tre dj, una cuffia, zero rumore fuori: la pista che non disturba e non si ferma.", tags: ["novità"] },
        { nome: "Proposta di matrimonio chiavi in mano", descrizione: "Allestimento, timing e sorpresa: il sì più importante, organizzato nei dettagli.", tags: ["signature"] },
        { nome: "Gender Reveal & Baby Shower premium", descrizione: "L'annuncio più dolce con un allestimento curato e scenografico.", tags: ["family"] },
        { nome: "Photo Booth 360°", descrizione: "Video a 360° pronti da condividere: il ricordo che gira sui social.", tags: ["social"] },
        { nome: "Brunch & DJ domenicale", descrizione: "La domenica diventa lenta e musicale, tra brunch e selezione dj.", tags: ["weekend"] },
        { nome: "Karaoke Battle / Talent Night", descrizione: "Sfide canore e talenti sul palco: la serata la fanno gli ospiti.", tags: ["interattivo"] },
        { nome: "San Valentino: Coppie vs Single", descrizione: "Due mondi, una sola serata: romanticismo da un lato, divertimento dall'altro.", tags: ["evento"] },
      ],
    },

  ],

  /* ---- CHI SIAMO ----------------------------------------------------------- */
  about: {
    titolo: "Il salotto premium di Sant'Antimo",
    paragrafi: [
      "Lilì nasce da un'idea semplice: riunire cena, spettacolo e divertimento sotto lo stesso tetto, " +
      "senza dover cambiare locale a metà serata.",
      "Qui la tavola è solo l'inizio. La cucina accompagna lo spettacolo dal vivo, il cocktail bar tiene " +
      "il ritmo fino a tarda notte e la sala si trasforma a seconda dell'evento: una festa di diciotto anni, " +
      "una cena di gala, un veglione o una proposta di matrimonio.",
      "Siamo sulla Via Appia Sud, a pochi minuti dall'area nord di Napoli e dall'agro aversano. " +
      "Che tu voglia prenotare un tavolo o affidarci un evento intero, pensiamo noi a tutto: tu devi solo scegliere l'occasione.",
    ],
    numeri: [
      { valore: "4", etichetta: "mondi in una serata" },
      { valore: "15K+", etichetta: "community su Instagram" },
      { valore: "€€€", etichetta: "esperienza premium" },
    ],
  },

  /* ---- GALLERIA -----------------------------------------------------------
     Slot immagini. Inserisci le foto reali del locale in /assets/gallery/
     (consigliato: .webp, formato verticale ~1080x1350). Finché non ci sono,
     il sito mostra riquadri eleganti con il nome. Per usare una foto, imposta
     "img" col percorso del file (es. "assets/gallery/1.webp").
  --------------------------------------------------------------------------- */
  galleria: [
    { titolo: "Lo show",              img: "assets/gallery/show.webp" },
    { titolo: "La sala",              img: "assets/gallery/sala.webp" },
    { titolo: "Il bancone",           img: "assets/gallery/bancone.webp" },
    { titolo: "Aperitivo & brindisi", img: "assets/gallery/brindisi.webp" },
    { titolo: "I cocktail",           img: "assets/gallery/cocktail.webp" },
    { titolo: "L'atmosfera",          img: "assets/gallery/atmosfera.webp" },
  ],

  /* ---- VIDEO (una sezione dedicata per ciascun video) ---------------------
     Metti i file in /assets/video/ e il poster (immagine di copertina).
     Aggiungi/togli elementi liberamente: ogni video diventa una sua sezione.
  --------------------------------------------------------------------------- */
  video: {
    nav: "Video",
    eyebrow: "Guarda Lilì",
    titolo: "Lilì in movimento",
    sottotitolo: "Tre sguardi: il locale, la tavola e lo show.",
    items: [
      {
        titolo: "Il locale",
        descrizione: "Ambienti, luci e dettagli del salotto premium di Sant'Antimo, dal bancone ai tavoli. Tocca play per fare un giro.",
        file: "assets/video/reel1.mp4",
        poster: "assets/video/reel1.webp",
      },
      {
        titolo: "A tavola",
        descrizione: "Cena, brindisi e convivialità: la cucina e le serate da Lilì, dall'antipasto all'ultimo drink.",
        file: "assets/video/reel2.mp4",
        poster: "assets/video/reel2.webp",
      },
      {
        titolo: "Il dinner show",
        descrizione: "Spettacolo dal vivo, musica e la notte che continua: l'energia delle serate evento.",
        file: "assets/video/reel3.mp4",
        poster: "assets/video/reel3.webp",
      },
    ],
  },

  /* ---- PRENOTA / MESSAGGI WHATSAPP ----------------------------------------
     Testi precompilati aperti su WhatsApp. {segnaposto} sostituiti in automatico.
  --------------------------------------------------------------------------- */
  prenota: {
    titolo: "Prenota la tua serata",
    sottotitolo:
      "Tavolo, evento privato o informazioni: scrivici su WhatsApp, ti rispondiamo noi. " +
      "Nessun modulo complicato.",
    // Chip tipo evento (per comporre il messaggio). Il primo è il default.
    tipiEvento: ["Tavolo / cena", "Festa privata", "Dinner show", "Evento aziendale", "Cerimonia", "Altro"],
    // Messaggio base WhatsApp (bottoni generali)
    messaggioBase: "Ciao Lilì! Vorrei avere informazioni per una serata.",
    // Template del messaggio composto dal mini-prenota
    messaggioTemplate:
      "Ciao Lilì! Vorrei prenotare.\n• Tipo: {tipo}\n• Persone: {persone}\n• Data: {data}\nPotete darmi disponibilità e info?",
    confermaTesto:
      "Stiamo aprendo WhatsApp: premi invio nella chat per inviarci la richiesta. " +
      "Ti confermeremo tavolo e disponibilità direttamente in chat.",
  },

  /* ---- SEO ----------------------------------------------------------------- */
  seo: {
    titolo: "Lilì — Restaurant Club & Dinner Show a Sant'Antimo (NA)",
    descrizione:
      "Lilì, il salotto premium di Sant'Antimo: dinner show, cocktail bar, cucina ed eventi privati. " +
      "Prenota la tua serata o affidaci la tua festa. Via Appia Sud, Km 19.",
    urlSito: "https://scintillaanselmo0-cell.github.io/lili-eventi/", // ⚠️ aggiorna con l'URL reale
    cucina: ["Italiana", "Cocktail bar", "Dinner show"],
  },

  /* ---- CREDIT -------------------------------------------------------------- */
  credit: {
    testo: "Sito realizzato da SCINTILLA.DIGITAL.WEB",
    instagram: "https://www.instagram.com/scintilla.digital.web",
    handle: "@scintilla.digital.web",
  },
};
