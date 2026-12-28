# TALITHA – Medical Education · v30

- `src/` codice, `src/sezioni.js` apre o blocca le sezioni (stato: pronta / prossimamente)
- `risorse/` modelli 3D, volumi e immagini
- `legale/` licenze e registro delle fonti
- `dist/` app compilata: è la cartella da pubblicare

- `android/`, `ios/` contenitori delle app (Capacitor), `icona/` marchio, `negozi/` testi e guida alla pubblicazione, `prove/` avvio nei telefoni simulati

Compilazione: `npm install`, poi `npm run build`. Per le app: `npm run app` (Node 24 o successivo).
Per provarla sul computer serve un piccolo server: `npx serve dist` (aprire index.html con doppio clic non basta).
Licenza del codice: CC BY-SA 4.0. Uso didattico.

## Versione 30
- Nuova pagina iniziale con file scorrevoli e copertine 3D, barra fissa delle sezioni, schede delle patologie con immagine.
- `src/vetrina.js` grafica, `src/pagine.js` contenuti, `icona/copertine.py` genera le copertine in `risorse/copertine`.
- Le schede sulle malattie riportano "Testo creato con l’IA" (Regolamento UE 2024/1689, articolo 50).

## Versione 29
- Tutte le 119 patologie mostrano l’alterazione in 3D sul corpo, con confronto con il normale.
- Esercizi sul corpo in 3D: riconoscimento, muscoli, aree sull’osso, patologie, con ripasso degli errori.
- App Android e iOS, senza registrazione, pubblicità o tracciamento. Informativa in `legale/privacy.html`.
- Avviso iniziale, segnalazione degli errori, sezioni vuote nascoste, nuova icona.
- Nomi tradotti o corretti in `src/nomi.js`. Tre vasi senza nome nel modello di origine non vengono mostrati.

## Versione 28
- Muscoli completi con tendini (480 parti, prima 351), 368 legamenti e capsule, borse, guaine, fasce, pleura, omenti, dura madre, vie e nuclei del midollo, segmenti epatici e bronchiali, vie lacrimali, unghie.
- Strumenti 3D: nascondi, sfuma, colora, etichetta, annulla e ripeti, dissezione a strati, albero anatomico, origini e inserzioni, reperi ossei con prova, percorsi pronti e personali, disegno, immagine, sfondo, tastiera.
- Reni, pelvi renale, orecchio interno e ossicini sono geometria originale.
- `strumenti-dati/` contiene gli script che rigenerano i file dell'atlante da Z-Anatomy (Python con bpy, scipy, fast-simplification).
