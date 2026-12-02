# Lilì — Sito web

Sito statico (one-page) per **Lilì Show Events** — Restaurant Club · Dinner Show · Eventi Privati — Sant'Antimo (NA).
HTML + CSS + JavaScript puro. Nessun backend, nessun build. Pronto per GitHub Pages.

---

## 📁 File

```
lili-eventi/
├── index.html      ← struttura (non va quasi mai toccata)
├── styles.css      ← grafica (colori, font, spaziatura)
├── app.js          ← logica (menu, aperto/chiuso, WhatsApp, mappa, SEO)
├── data.js         ← ⭐ TUTTI I DATI: QUI SI MODIFICA TUTTO
└── assets/
    ├── logo.webp / logo.jpg
    ├── favicon-32.png / apple-touch-icon.png
    ├── og-image.jpg            ← immagine di anteprima su WhatsApp/social
    └── gallery/                ← (crea questa cartella e metti qui le foto reali)
```

## ✏️ Come modificare (per il proprietario)

Apri **`data.js`** con un qualsiasi editor di testo. Da lì cambi, su UNA riga:

- **Numero di telefono / WhatsApp** → `contatti.telefono` e `contatti.whatsapp`
- **Indirizzo** → `contatti.indirizzo`, `contatti.cap`, `contatti.comune`
- **Orari** (e indicatore "Aperto ora / Chiuso") → `orari.servizio`
- **Servizi, format, idee** → array `sezioni` (aggiungi/togli voci liberamente)
- **Testi, payoff, chi siamo** → `brand`, `hero`, `about`
- **Social** → `contatti.instagram`, `contatti.facebook`

Non serve mai toccare HTML, CSS o JavaScript per cambiare un prezzo, un orario o un testo.

### Aggiungere le foto reali
1. Crea la cartella `assets/gallery/`.
2. Mettici le foto (consigliato `.webp`, verticali ~1080×1350).
3. In `data.js`, nella sezione `galleria`, imposta `img: "assets/gallery/nomefoto.webp"`.
   Finché `img` resta vuoto, il sito mostra riquadri eleganti con il nome.

---

## 🚀 Deploy su GitHub Pages

1. Crea un repository (es. `lili-eventi`) e carica tutti i file così come sono.
2. Repo → **Settings → Pages**.
3. **Source:** `Deploy from a branch` → Branch: `main` → Cartella: `/ (root)` → **Save**.
4. Dopo ~1 minuto il sito è online su
   `https://<tuo-utente>.github.io/lili-eventi/`
5. Aggiorna `seo.urlSito` in `data.js` con l'URL reale (serve a SEO e social).

Nessun server, nessuna chiave, nessun segreto: funziona così com'è.

---

## ⚙️ Caratteristiche tecniche

- **Mobile-first** (progettato a 390px, desktop come adattamento).
- Palette midnight/plum + oro champagne + accento lilla→fucsia; font Cormorant Garamond + Manrope.
- **Indicatore "Aperto ora / Chiuso"** calcolato in JS dagli orari in `data.js` (gestisce anche la chiusura dopo mezzanotte).
- **Prenotazione via WhatsApp** con messaggio precompilato (tipo serata, persone, data) — nessun form da gestire, nessun backend.
- Sticky bar mobile (Chiama · Prenota), pulsante WhatsApp flottante, link Instagram/Facebook.
- **SEO locale:** title + meta description, un solo `<h1>`, Open Graph per le anteprime, **schema JSON-LD** `Restaurant`/`NightClub` con indirizzo, geo, orari, telefono, fascia prezzo, servizi.
- Mappa Google integrata (senza chiave API) generata dall'indirizzo in `data.js`.
- Immagini con `width/height` e `lazy-load`; animazioni rispettose di `prefers-reduced-motion`.
