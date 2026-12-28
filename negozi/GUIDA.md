# Dal codice ai negozi

Regole e tariffe controllate il 28 dicembre 2026. Prima di pagare o firmare, rileggi le pagine ufficiali.

## 1. Dati che servono dal titolare
- Nome e cognome, o ragione sociale.
- Email pubblica per assistenza e privacy.
- Indirizzo e telefono: chi vende un’app nell’Unione europea è un «trader» e Apple li mostra nella pagina dell’app. Si può indicare una casella postale.
- Conto bancario e dati fiscali, da inserire solo nei portali di Apple e Google.
- Un commercialista per la partita IVA e per dichiarare gli incassi.

## 2. Account
| | Apple | Google |
|---|---|---|
| Iscrizione | developer.apple.com/programs, 99 USD l’anno | play.google.com/console, quota unica |
| Commissione sulle app a pagamento | 15% con lo Small Business Program, da richiedere | 10% + 5% di pagamento fino a 1 milione di USD l’anno, nello Spazio economico europeo |
| Prima di vendere | Contratto «Paid Apps», banca, tasse, stato di trader | Profilo pagamenti, dichiarazione app di salute |

Google: un account personale nuovo deve fare un test chiuso con almeno 12 persone iscritte per 14 giorni di fila, poi chiedere l’accesso alla produzione.

## 3. Prezzo
L’app è a pagamento all’acquisto: il prezzo si imposta nei portali, nel codice non c’è nulla da cambiare. Su Google Play un’app pubblicata gratis non può più diventare a pagamento: scegli «A pagamento» dal primo invio.

## 4. Versione per Google Play
1. Crea la chiave sul tuo computer, con Java installato, e conservane due copie:
   `keytool -genkeypair -v -keystore talitha.jks -alias talitha -keyalg RSA -keysize 4096 -validity 10000`
2. In PowerShell copia la chiave come testo:
   `[Convert]::ToBase64String([IO.File]::ReadAllBytes("talitha.jks")) | Set-Clipboard`
3. In GitHub, Settings > Secrets and variables > Actions, crea `ANDROID_CHIAVE_BASE64` (testo copiato) e `ANDROID_CHIAVE_PASSWORD`.
4. In Actions apri «Versioni per i negozi», Run workflow, google-play. Scarica `app-release.aab` e caricalo in Play Console, Test chiuso.

Non mettere mai la chiave o la password nel codice o in una chat.

## 5. Versione per App Store
1. In developer.apple.com registra l’identificativo `app.talitha.medicaleducation`.
2. In App Store Connect crea l’app TALITHA, lingua italiano.
3. In Utenti e accessi > Integrazioni crea una chiave API con ruolo Admin.
4. In GitHub crea i segreti `APPLE_TEAM_ID`, `APPLE_KEY_ID`, `APPLE_ISSUER_ID`, `APPLE_KEY_P8` (contenuto del file).
5. In Actions avvia «Versioni per i negozi», app-store. La versione compare in TestFlight: provala su un iPhone vero, poi inviala in revisione.

Questo passaggio non è ancora stato provato, perché richiede l’account.

## 6. Scheda del negozio
Testi e risposte in `SCHEDA.md`, immagini in `immagini/`.
L’informativa privacy deve avere un indirizzo pubblico: è pronta in `sito/privacy.html`.

## 7. Prima di premere «Pubblica»
- [ ] Nome ed email del titolare nell’informativa privacy
- [ ] Sito e informativa online
- [ ] App provata su un Android e un iPhone veri
- [ ] Risposta di DBCLS (BodyParts3D) sulla distribuzione con le protezioni dei negozi. Stessa domanda a Human Reference Atlas, TotalSegmentator e AMOS, tutti CC BY 4.0
- [ ] Il codice pubblico su GitHub corrisponde alla versione inviata
- [ ] Stato di trader verificato da Apple

## 8. Pubblicità
- Si può dire: atlante 3D in italiano, 119 patologie mostrate in 3D, nessun abbonamento, dati sul dispositivo.
- Da evitare: «validato», «certificato», «approvato da medici», «per la diagnosi», confronti con altri marchi, recensioni inventate.
- Nelle inserzioni sui social usa solo immagini dell’app. Tieni sempre l’avviso sull’uso didattico nella pagina di vendita.
