# TALITHA – Medical Education · v28

- `src/` codice, `src/sezioni.js` apre o blocca le sezioni (stato: pronta / prossimamente)
- `risorse/` modelli 3D, volumi e immagini
- `legale/` licenze e registro delle fonti
- `dist/` app compilata: è la cartella da pubblicare

Compilazione: `npm install`, poi `npm run build`.
Per provarla sul computer serve un piccolo server: `npx serve dist` (aprire index.html con doppio clic non basta).
Licenza del codice: CC BY-SA 4.0. Uso didattico, senza validazione clinica.

## Versione 28
- Muscoli completi con tendini (480 parti, prima 351), 368 legamenti e capsule, borse, guaine, fasce, pleura, omenti, dura madre, vie e nuclei del midollo, segmenti epatici e bronchiali, vie lacrimali, unghie.
- Strumenti 3D: nascondi, sfuma, colora, etichetta, annulla e ripeti, dissezione a strati, albero anatomico, origini e inserzioni, reperi ossei con prova, percorsi pronti e personali, disegno, immagine, sfondo, tastiera.
- Reni, pelvi renale, orecchio interno e ossicini sono geometria originale.
- `strumenti-dati/` contiene gli script che rigenerano i file dell'atlante da Z-Anatomy (Python con bpy, scipy, fast-simplification).
