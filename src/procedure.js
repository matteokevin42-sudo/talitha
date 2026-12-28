// Scenari per adulti, verificati sulle fonti indicate il 20 dicembre 2026.
// Ogni riga contiene titolo, situazione, scelta corretta, distrattore e spiegazione.
// I casi sono simulati. I passaggi evidenziano decisioni, senza abilitare alla pratica clinica.
const cdc = [
  "CDC · Prevention of Intravascular Catheter-Related Infections (2011, sintesi 2026) · §§ 2–3, 5–6, 8, 15, 19",
  "https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infections/summary-recommendations.html"
]
const omsPeriferici = [
  "OMS · Infezioni associate ai cateteri intravascolari (2024) · Parte 1, gestione di CVP e PICC",
  "https://www.who.int/publications/i/item/9789240093829"
]
const prelievo = [
  "OMS · Guidelines on Drawing Blood (2010) · Cap. 2, Best practices in phlebotomy, § 2.2",
  "https://www.ncbi.nlm.nih.gov/sites/books/NBK138665/"
]
const documentazione = [
  "Nursing and Midwifery Council · The Code (2018) · §§ 4 e 10, consenso e documentazione",
  "https://www.nmc.org.uk/standards/code/read-the-code-online/"
]

import {vteCare} from './embolo.js'
import {otic} from './hearing.js'
import {eyeProcedure} from './vision.js'
export const procedure = {
  vteCare, otic, drops:eyeProcedure,
  wound: {
    title: "Cambio della medicazione chirurgica",
    summary: "Incisione suturata da 24 ore. La medicazione si è bagnata e l’équipe ne ha previsto il cambio. Segui il caso sotto supervisione.",
    steps: [
      ["Preparazione", "La persona è informata e consenziente. Hai verificato il piano di cura e preparato il materiale. Cosa fai prima di iniziare?", "Igiene delle mani e protezioni previste", "Indosso solo i guanti", "L’igiene delle mani precede l’uso dei guanti. Proteggi le parti sterili durante tutto il cambio."],
      ["Rimozione", "La medicazione è umida, anche se i bordi aderiscono ancora. Come procedi?", "Rimuovo delicatamente la medicazione", "Attendo comunque le 48 ore", "Una medicazione bagnata richiede il cambio. Usa una tecnica asettica evitando di toccare l’incisione e le parti sterili."],
      ["Valutazione", "L’incisione è ora visibile. Quali elementi controlli prima di coprirla?", "Margini, cute, dolore e secrezioni", "Solo la tenuta dei punti", "Osserva se i margini si separano. Dolore crescente, arrossamento, gonfiore o pus richiedono una valutazione clinica."],
      ["Detersione", "I margini sono accostati. Per i residui presenti, l’équipe indica di detergere. Quale soluzione scegli in questa fase?", "Soluzione fisiologica sterile", "Acqua del rubinetto", "Se serve detergere entro 48 ore, NICE indica fisiologica sterile. La scena mostra il primo passaggio sulla sutura, dal centro verso ciascuna estremità con due garze sterili distinte."],
      ["Nuova copertura", "Il piano richiede una nuova medicazione. Quale opzione è indicata per l’incisione chiusa che guarisce per prima intenzione?", "Copertura prevista con tecnica asettica", "Aggiungo di routine una crema antibiotica", "Proteggi la superficie che andrà a contatto con la ferita. NICE sconsiglia antimicrobici topici di routine per prevenire l’infezione in questo caso."],
      ["Controllo e consegna", "Hai smaltito il materiale ed eseguito l’igiene delle mani. Cosa lasci in consegna?", "Reperti, intervento e segnali da riferire", "Solo l’orario del cambio", "Registra quanto osservato e fatto. Spiega di segnalare dolore crescente, arrossamento, secrezione o apertura dei margini."]
    ],
    sources: [
      ["NICE · Surgical site infections (NG125, 2019, aggiornamento 2020) · §§ 1.4.1–1.4.5", "https://www.nice.org.uk/guidance/ng125/chapter/Recommendations#postoperative-phase"],
      ["Cambridge University Hospitals NHS · Caring for your surgical wound (2024) · Changing the dressing e segni di infezione", "https://www.cuh.nhs.uk/patient-information/caring-for-your-surgical-wound/"],
      ["Doyle e McCutcheon · Clinical Procedures for Safer Patient Care (2015) · § 4.3, checklist 33, punto 17", "https://opentextbc.ca/clinicalskills/chapter/4-2-simple-dressing-change/"],
      documentazione
    ]
  },
  draw: {
    title: "Prelievo venoso",
    summary: "Prelievo di routine con più provette, senza emocolture. Segui l’operatore dalla verifica della richiesta all’invio al laboratorio.",
    steps: [
      ["Identificazione", "La persona è vigile e collaborante. Come verifichi che la richiesta sia la sua?", "Le chiedo i dati e li confronto con la richiesta", "Controllo solo il numero del letto", "Verifica attivamente l’identità con gli identificativi previsti. Spiega il prelievo e verifica il consenso."],
      ["Materiale e sede", "Hai controllato allergie ed eventuali svenimenti precedenti. Prima di scegliere la vena, cosa prepari?", "Appoggio del braccio, provette e contenitore per taglienti", "Solo il necessario per la prima provetta", "Assicura una posizione stabile e materiale a portata di mano. L’operatore valuta la sede e la vena prima della raccolta."],
      ["Antisepsi", "Dopo l’igiene delle mani e i guanti, l’operatore applica l’antisettico previsto. Cosa osservi?", "Attende l’asciugatura senza ritoccare la sede", "Asciuga la zona con una garza", "Rispetta il tempo di contatto e la completa asciugatura. Toccare di nuovo la cute può richiedere di ripetere l’antisepsi."],
      ["Scelta delle provette", "Le provette del nuovo fornitore hanno tappi diversi. Come riconosci quelle corrette e la sequenza di raccolta?", "Controllo additivi e ordine del laboratorio", "Uso la sequenza di colori che ricordo", "L’ordine riduce il passaggio di additivi tra provette. I colori possono cambiare con il produttore e il laboratorio."],
      ["Emostasi e sicurezza", "Il laccio è stato rilasciato. L’operatore termina il prelievo e smaltisce subito il dispositivo nel contenitore per taglienti. Come favorisci l’emostasi?", "Pressione con garza a braccio disteso", "Faccio piegare il gomito sulla garza", "La pressione diretta a braccio disteso riduce il rischio di ematoma. Controlla che il sanguinamento sia cessato."],
      ["Etichette e invio", "Prima che la persona si allontani, quali dati controlli sulle provette?", "Identità, richiesta, data e ora previste", "Solo il numero totale di provette", "Verifica la corrispondenza tra persona, etichette e richiesta. Invia i campioni nelle condizioni stabilite dal laboratorio."]
    ],
    sources: [prelievo]
  },
  ega: {
    title: "Emogasanalisi arteriosa",
    summary: "Un adulto riceve ossigeno. Osserva il prelievo radiale eseguito da personale abilitato e individua gli errori che possono alterare il campione.",
    steps: [
      ["Contesto respiratorio", "Sono stati verificati identità, indicazione e consenso. Quale dato accompagna il campione?", "FiO₂ nota o flusso di ossigeno erogato", "Solo la dicitura «in ossigenoterapia»", "Registra le condizioni respiratorie al prelievo. La frazione inspirata di ossigeno o il flusso aiutano a interpretare l’ossigenazione."],
      ["Valutazione del polso", "Il professionista considera l’arteria radiale. Quali verifiche riguardano la sicurezza della sede?", "Perfusione della mano e rischio di sanguinamento", "Solo la comodità del lato scelto", "Valuta l’idoneità della sede e la perfusione collaterale secondo protocollo. La terapia anticoagulante può prolungare il tempo necessario per l’emostasi."],
      ["Sistema di raccolta", "È richiesta anche la misura degli elettroliti. Quale dispositivo prepara l’operatore?", "Siringa per EGA con eparina secca bilanciata", "Siringa con eparina liquida terapeutica", "L’eparina liquida può diluire il campione e alterare alcuni risultati. Usa il sistema approvato dal laboratorio."],
      ["Emostasi", "Dopo igiene, antisepsi e raccolta arteriosa, l’operatore mette in sicurezza il tagliente. Quale controllo avvia subito?", "Compressione diretta e verifica dell’emostasi", "Solo applicazione del cerotto", "La pressione va mantenuta fino all’arresto del sanguinamento. Un altro operatore può assistere mentre si protegge il campione."],
      ["Aria e miscelazione", "Subito dopo la raccolta, durante la compressione, è visibile una bolla nella siringa. Cosa prevede la procedura?", "Eliminare subito l’aria, chiudere e miscelare delicatamente", "Miscelare lasciando la bolla nella siringa", "Lo scambio con l’aria può alterare la pressione parziale di ossigeno. La miscelazione distribuisce l’anticoagulante e previene i coaguli."],
      ["Analisi e rivalutazione", "La siringa è identificata con ora, origine arteriosa e dati respiratori. Qual è la priorità?", "Avviare subito l’analisi e ricontrollare la sede", "Attendere l’invio ordinario di fine turno", "Riduci il ritardo secondo le istruzioni del laboratorio. Ricontrolla la sede per rilevare sanguinamento o ematoma."]
    ],
    sources: [
      ["OMS · Guidelines on Drawing Blood (2010) · Cap. 5, Arterial blood sampling, §§ 5.1–5.2", "https://www.ncbi.nlm.nih.gov/sites/books/NBK138661/"],
      ["AARC · Blood Gas Analysis and Hemoximetry (2013) · §§ 4.6 e 6.3, dati del campione", "https://www.aarc.org/wp-content/uploads/2025/03/davis-et-al-2013-aarc-clinical-practice-guideline-blood-gas-analysis-and-hemoximetry-2013.pdf"],
      ["Dukić et al. · Blood gas testing and related measurements (2016) · Fase preanalitica e campione arterioso", "https://doi.org/10.11613/BM.2016.036"]
    ]
  },
  cvp: {
    title: "Catetere venoso periferico",
    summary: "Un adulto necessita di una breve terapia compatibile con un accesso periferico. Segui le decisioni dell’operatore sul CVP, dalla scelta alla sorveglianza.",
    steps: [
      ["Indicazione", "Quali dati orientano la scelta dell’accesso prima della procedura?", "Terapia, durata prevista e rischi", "Solo il calibro disponibile", "Il dispositivo deve essere adeguato allo scopo e alla durata della terapia. Rivaluta la necessità dell’accesso nel tempo."],
      ["Scelta della sede", "Gli arti sono integri e non ci sono controindicazioni locali. Dove cerca per prima cosa una sede idonea l’operatore?", "In un arto superiore", "Di routine in un arto inferiore", "Negli adulti i CDC raccomandano di privilegiare gli arti superiori per il CVP."],
      ["Preparazione della cute", "Dopo igiene delle mani e antisepsi della cute, il punto scelto è ancora umido. Cosa osservi?", "Attesa dell’asciugatura prevista dal produttore", "Asciugatura accelerata con un tampone", "Rispetta le istruzioni del prodotto ed evita di ricontaminare il sito dopo l’antisepsi."],
      ["Protezione del sito", "Il CVP è posizionato dal professionista. Il sito è asciutto. Quale copertura permette di ispezionarlo?", "Medicazione sterile trasparente semipermeabile", "Solo un cerotto di fissaggio", "Fissa il dispositivo e proteggi il sito. Se sanguina o trasuda, i CDC indicano garza sterile finché il problema si risolve."],
      ["Accesso al raccordo", "Prima di collegare un dispositivo sterile al connettore senza ago, quale azione serve?", "Igiene delle mani e disinfezione del raccordo", "Solo controllo della medicazione", "Friziona il raccordo con l’antisettico indicato rispettando tempi e asciugatura. Mantieni sterili le superfici di connessione."],
      ["Sorveglianza", "Al controllo compaiono dolore, calore e arrossamento lungo la vena. Come gestisce il CVP il professionista?", "Interrompe l’uso, valuta e rimuove il CVP con segni di flebite", "Attende il cambio programmato", "Questi segni sono compatibili con flebite. I CDC indicano la rimozione del CVP in caso di flebite, infezione o malfunzionamento."]
    ],
    sources: [omsPeriferici, cdc]
  },
  cvc: {
    title: "Gestione del catetere venoso centrale",
    summary: "Un adulto ha un CVC a breve termine già posizionato. Durante il controllo la medicazione risulta umida. Osserva le scelte dell’équipe.",
    steps: [
      ["Necessità del CVC", "La terapia è cambiata. Qual è la prima domanda sulla permanenza del CVC?", "Serve ancora un accesso centrale?", "Quanti lumi restano liberi?", "L’équipe deve rimuovere tempestivamente un catetere che non è più necessario. Nel caso simulato resta indicato."],
      ["Ispezione", "La medicazione è umida e un bordo si è sollevato. Come procedi?", "Programmo il cambio immediato e valuto il sito", "Rinforzo il bordo fino alla data prevista", "Una medicazione umida, sporca o allentata va sostituita. Valuta dolore, arrossamento e secrezioni."],
      ["Asepsi", "Occorre proteggere il sito durante la rimozione e il cambio. Quale principio segui?", "Igiene delle mani, guanti e tecnica asettica", "Uso dei guanti come unica precauzione", "Esegui l’igiene delle mani prima e dopo la cura del CVC. Evita il contatto fra il materiale rimosso e quello sterile."],
      ["Antisepsi e copertura", "La cute è integra, senza controindicazioni alla clorexidina. Quale preparazione indicano i CDC per il cambio?", "Clorexidina in soluzione alcolica, poi asciugatura", "Sola soluzione fisiologica sterile", "Per il CVC nell’adulto i CDC indicano clorexidina oltre lo 0,5% in alcol, salvo controindicazioni. Lascia asciugare e applica la copertura sterile prevista."],
      ["Connettore", "Dopo il cambio è necessario accedere a un lume. Come riduci il rischio di contaminazione?", "Disinfetto il raccordo e uso dispositivi sterili", "Mi affido alla nuova medicazione", "L’antisepsi cutanea e la disinfezione del connettore proteggono due punti di ingresso distinti. Segui la procedura locale per ciascuno."],
      ["Febbre", "Più tardi compare febbre senza causa evidente. Qual è la risposta appropriata?", "Avviso subito il team per valutazione clinica e del sito", "Decido la rimozione basandomi solo sulla febbre", "La febbre richiede valutazione tempestiva. Da sola non stabilisce l’origine dell’infezione né indica automaticamente la rimozione del CVC."]
    ],
    sources: [
      ["OMS · Infezioni associate ai cateteri intravascolari (2026) · Parte 2, cateteri venosi centrali", "https://www.who.int/publications/i/item/9789240121805"],
      cdc
    ]
  },
  pressure: {
    title: "Lesione da pressione del tallone",
    summary: "Una persona adulta allettata ha una lesione del tallone già classificata in categoria 2. L’équipe ha valutato la perfusione. Segui il piano di cura.",
    steps: [
      ["Valutazione della lesione", "Quali dati permettono un confronto attendibile al controllo successivo?", "Categoria, area e stima della profondità", "Solo il diametro maggiore", "Usa una classificazione validata e una misura ripetibile. Registra anche eventuali scollamenti dei margini."],
      ["Cute e rischio", "Il cambiamento di colore è difficile da vedere. Come completi la valutazione?", "Controllo temperatura, consistenza, umidità e dolore", "Uso soltanto il colore come indicatore", "Integra l’osservazione della cute con i sintomi e la capacità della persona di cambiare posizione. Valuta anche l’altro tallone."],
      ["Scarico del tallone", "La persona è supina e il piano prevede un supporto sotto la gamba. Come ne verifichi l’efficacia?", "Polpaccio sostenuto e tallone libero dal piano", "Cuscino direttamente sotto il tallone", "Distribuisci il carico lungo il polpaccio ed evita pressioni sul tendine di Achille. Verifica che il tallone resti sollevato."],
      ["Riposizionamento", "Il supporto rimane ben posizionato. Cosa deve ancora prevedere il piano?", "Cambi di posizione assistiti e documentati", "Solo il controllo del supporto a fine turno", "Pianifica frequenza e assistenza in base a rischio e mobilità. Ricontrolla lo scarico dopo ogni spostamento."],
      ["Medicazione", "Come scegli la medicazione per questa lesione di categoria 2?", "Considero dolore, sede, essudato e frequenza dei cambi", "Uso garza asciutta standard per ogni lesione", "Valuta una medicazione che mantenga un ambiente caldo e umido, tenendo conto delle preferenze della persona e della quantità di essudato."],
      ["Rivalutazione", "Al controllo successivo il supporto si è spostato e compare dolore. Cosa fai?", "Ripristino lo scarico e rivaluto cute e piano", "Cambio solo la medicazione", "Controlla anche le aree di contatto del supporto. Registra l’evoluzione e concorda con l’équipe gli adattamenti necessari."]
    ],
    sources: [
      ["NICE · Pressure ulcers (CG179, 2014) · §§ 1.1 e 1.4, adulti, medicazioni e tallone", "https://www.nice.org.uk/guidance/cg179/chapter/recommendations#management-adults"],
      ["NPIAP, EPUAP, PPPIA · Preventing Heel Pressure Injuries (4ª ed., 2025) · H1–H2, scarico", "https://internationalguideline.com/heels"]
    ]
  },
  picc: {
    title: "Controllo e cura del PICC",
    summary: "Un adulto porta un catetere centrale inserito dal braccio. Osserva un controllo programmato e riconosci una possibile dislocazione.",
    steps: [
      ["Riconoscimento", "La scheda identifica un PICC. Quale caratteristica lo distingue da un comune CVP?", "Ingresso periferico e punta in sede venosa centrale", "Punta nella vena periferica del braccio", "Il PICC entra da una vena periferica e raggiunge una sede centrale. Verifica sempre la documentazione del dispositivo."],
      ["Braccio e sito", "Quali sintomi chiedi alla persona mentre ispezioni il braccio?", "Nuovo dolore o gonfiore al braccio, alla spalla o al collo", "Solo prurito sotto il cerotto", "Dolore o gonfiore sul lato del PICC richiedono una valutazione tempestiva per possibili complicanze, compresa la trombosi."],
      ["Fissaggio", "Il tratto esterno appare stabile. Come controlli che la posizione visibile sia invariata?", "Confronto lunghezza esterna e fissaggio con i dati registrati", "Guardo soltanto il colore del raccordo", "La lunghezza esterna va confrontata con quella di riferimento della persona. Da sola non conferma la sede interna della punta."],
      ["Medicazione", "Un lembo della medicazione si è staccato. Quale intervento è indicato?", "Cambio in asepsi proteggendo il fissaggio", "Attesa della successiva data di routine", "Sostituisci la copertura se è allentata, bagnata o sporca. Evita trazioni sul catetere e mantieni protetto il sito."],
      ["Raccordo", "È previsto un accesso al PICC. Quale precauzione vale anche quando il connettore sembra pulito?", "Igiene delle mani e disinfezione del connettore", "Sola ispezione visiva prima di collegare la linea", "Friziona con un antisettico compatibile secondo le istruzioni e usa dispositivi sterili. Se oppone resistenza, evita di forzare e chiedi una valutazione."],
      ["Possibile dislocazione", "A un controllo successivo, il tratto esterno risulta più lungo. Quale azione scegli?", "Sospendo l’uso e avviso subito il team", "Riporto il tratto esterno alla lunghezza iniziale", "La punta potrebbe essersi spostata. Proteggi il catetere, senza reinserirlo, e richiedi la verifica del team prima di riutilizzarlo."]
    ],
    sources: [
      omsPeriferici, cdc,
      ["The Royal Marsden NHS · Central venous access devices (rev. aprile 2026) · PICC e segnali da comunicare", "https://patientinfolibrary.royalmarsden.nhs.uk/document/download/1366"],
      ["University College London Hospitals NHS · Peripherally inserted central catheters (agg. 2026) · Complicanze", "https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/peripherally-inserted-central-catheters-piccs"]
    ]
  },
  ecg: {
    title: "ECG a 12 derivazioni",
    summary: "ECG standard a riposo nell’adulto con dieci elettrodi. Destra e sinistra si riferiscono sempre alla persona esaminata.",
    steps: [
      ["Preparazione", "Dopo identificazione, spiegazione e consenso proteggi la privacy e prepari la cute. Quale assetto serve per l’ECG standard?", "Quattro elettrodi agli arti e sei al torace", "Sei elettrodi agli arti e sei al torace", "Le dodici derivazioni si ottengono da dieci elettrodi. Assicura una posizione comoda e rilassata."],
      ["Elettrodi degli arti", "Non ci sono impedimenti né tremore. Dove collochi gli elettrodi per gli arti?", "Su avambracci e gambe, appena sopra polsi e caviglie", "Tutti sul tronco per comodità", "Verifica le sigle di destra e sinistra. Spostare gli elettrodi sul tronco può modificare il tracciato."],
      ["V1 e V2", "Quali punti di repere individui ai lati dello sterno?", "Quarto spazio intercostale, V1 a destra e V2 a sinistra", "Secondo spazio intercostale, V1 a destra e V2 a sinistra", "Conta gli spazi su ciascun lato. Gli elettrodi vanno ai margini sternali nel quarto spazio intercostale."],
      ["V4", "Prima di collocare V3 devi stabilire il secondo punto di riferimento. Dove posizioni V4?", "Quinto spazio intercostale sulla linea emiclaveare sinistra", "Quarto spazio intercostale sul margine sternale sinistro", "Individua la verticale che passa per il punto medio della clavicola sinistra. La posizione di V4 guida anche V5 e V6."],
      ["V3, V5 e V6", "V3 è a metà tra V2 e V4. Come completi la serie sul lato sinistro?", "V5 sulla linea ascellare anteriore e V6 sulla media, all’altezza di V4", "V5 e V6 seguono verso il basso il margine costale", "V4, V5 e V6 sono allineati orizzontalmente. Controlla la sede anatomica e il collegamento di ciascun cavo."],
      ["Controllo del tracciato", "La linea di base è instabile. Qual è il controllo iniziale prima di confermare la registrazione?", "Controllo contatti, movimento e tensione muscolare", "Archivio il tracciato senza controllare gli elettrodi", "Verifica l’adesione e invita la persona a restare rilassata e in silenzio. Documenta ogni variazione e sottoponi il tracciato al clinico."]
    ],
    sources: [
      ["NHS Borders · 12 Lead ECG (v. 2.0, revisione novembre 2026) · Posizioni e procedura", "https://admin.rightdecisions.scot.nhs.uk/nhs-borders-clinical-guidelines/cardiology/12-lead-ecg/"]
    ]
  }
}

