# Che belle fiches!

Segnapunti per le fiche delle partite a carte tra amici. Ognuno usa il proprio telefono, il tavolo è condiviso in tempo reale.

**App:** https://rastrocchia46.github.io/ante/

## Come si installa
- **iPhone:** apri il link in Safari, tocca Condividi → Aggiungi alla schermata Home.
- **Android:** apri il link in Chrome e tocca Installa (oppure menu ⋮ → Installa app).

## Com'è fatta
- `docs/` è il sito pubblicato da GitHub Pages: `index.html` (tutta l'app), `sw.js` (funziona anche senza rete), `manifest.webmanifest` e icone.
- `docs/firebase-config.js` collega l'app al progetto Firebase **ante-5ee8d** (piano gratuito Spark): Firestore per il tavolo condiviso, accesso anonimo per riconoscere i telefoni.
- `firestore.rules` sono le regole di sicurezza pubblicate su Firestore.
- `src/fb.js` è il pezzo di Firebase usato dall'app; `npm install && npm run build` rigenera `docs/fb.js`.

## Sponsor
I due spazi pubblicitari leggono il documento `ads/slots` in Firestore. Per riempirli, dalla console Firebase crea quel documento con due campi mappa `a` e `b`, ciascuno con `name`, `text`, `url` (https) e `cta`.
