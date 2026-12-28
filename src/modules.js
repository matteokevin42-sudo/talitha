import {complications,exercises} from './complications.js'
import {diabetes,metabolicCases} from './metabolism.js'
import {toothCard} from './incisor.js'
const msd='https://www.msdmanuals.com/professional/gastrointestinal-disorders/inflammatory-bowel-disease-ibd/'
const anatomy=['OpenStax · Anatomy and Physiology 2e, §23.5 · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines']
const crohn=['MSD Professional · Crohn Disease · ottobre 2026',msd+'crohn-disease']
const rcu=['MSD Professional · Ulcerative Colitis · ottobre 2026',msd+'ulcerative-colitis']
const copd=['NHLBI · What Is COPD?','https://www.nhlbi.nih.gov/health/copd']
const artery=['NHLBI · What Is Atherosclerosis?','https://www.nhlbi.nih.gov/health/atherosclerosis']
const history=['OpenStax · Anatomy and Physiology, §4.2 · Epithelial Tissue','https://openstax.org/books/anatomy-and-physiology/pages/4-2-epithelial-tissue']
const drug=['DailyMed · Albuterol sulfate aerosol, metered · scheda USA','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fd0389e0-3713-42e0-8ef2-3bb97676fded']
import {nuoveSchede} from './nuove.js'
export const catalog={
 ...nuoveSchede,
 ...complications,
 diabetes,
 incisor:toothCard,
 bowel:['Parete intestinale','Intestino','intestino tenue colon mucosa sottomucosa villi sierosa peristalsi', ['Tenue','Colon'],[
 ['Struttura','Dal lume verso l’esterno trovi mucosa, sottomucosa e tonaca muscolare, poi sierosa o avventizia secondo la sede. Qui è rappresentato un segmento rivestito da sierosa.'],
 ['Tenue e crasso','I villi aumentano la superficie assorbente del tenue. Nel colon mancano i villi e la mucosa presenta cripte. Le cripte non sono ricostruite in questo schema.'],
 ['Movimento','Il restringimento che avanza lungo il segmento rappresenta la componente circolare della peristalsi. Il tempo è illustrativo.']],[anatomy]],
 epi:['Epiteli in 3D','Cute','cellule pavimentoso cubico cilindrico stratificato istologia epitelio',['Pavimentoso semplice','Cubico semplice','Cilindrico semplice','Pavimentoso stratificato'],[
 ['Come riconoscerli','Conta gli strati lungo la direzione che va dalla membrana basale alla superficie libera. Nell’epitelio stratificato la forma delle cellule superficiali determina il nome.'],
 ['Forma e funzione','Le cellule appiattite favoriscono gli scambi negli alveoli. L’epitelio cubico riveste molti tubuli renali. Le cellule cilindriche intestinali assorbono e secernono. Gli strati sovrapposti proteggono dalle abrasioni.'],
 ['Scala','Schema cellulare ingrandito senza scala metrica. Le dimensioni relative illustrano forme diverse. Il nucleo è in viola.']],[history]],
 crohn:['Malattia di Crohn','Terminal ileum','morbo chron stenosi fistola ascesso ulcera acciottolato ileite',['Sano','Infiammazione','Stenosi','Fistola','Ascesso'],[
 ['Definizione e distribuzione','Malattia infiammatoria cronica che può interessare qualsiasi tratto digerente. Ileo terminale e colon sono sedi comuni. Si possono alternare segmenti alterati e risparmiati.'],
 ['Origine e rischio','Una risposta immunitaria alterata in persone predisposte interagisce con microbiota e fattori ambientali. Familiarità e fumo sono fattori di rischio. Può esordire anche in età giovanile.'],
 ['Macro e microscopia','Ulcere profonde e mucosa residua sollevata possono dare un aspetto ad acciottolato. L’infiammazione può attraversare la parete. Granulomi non caseosi sono possibili ma non necessari per la diagnosi.'],
 ['Forme e complicanze','Il comportamento può essere infiammatorio, stenosante o penetrante. Fibrosi ed edema restringono il lume. Una fistola è un tramite anomalo verso un altro distretto. Un ascesso è una raccolta localizzata. Questi esempi non sono stadi obbligati.'],
 ['Valutazione','Ricostruisci durata della diarrea, dolore, peso, febbre e sintomi perianali. Considera idratazione, addome e stato nutrizionale. Il sangue nelle feci può essere presente.'],
 ['Accertamenti e confronto','Emocromo, indici infiammatori e calprotectina fecale aiutano la valutazione. Escludere cause infettive. Ileocolonscopia con biopsie ed enterografia RM o TC rispondono a domande diverse su mucosa, tenue e complicanze. Confronta con la rettocolite.'],
 ['Terapia e decorso','La scelta specialistica dipende da sede, attività e complicanze. Corticosteroidi in alcuni percorsi di induzione, terapie immunomodulanti e biologiche per controllare la malattia. Stenosi e raccolte possono richiedere procedure o chirurgia. Dopo la resezione sono possibili recidive.'],
 ['Assistenza','Documentare alvo, dolore, temperatura, peso e bilancio idrico. Segnalare peggioramento acuto, vomito persistente o distensione. Educare all’aderenza, ai controlli e alla cessazione del fumo.']],[crohn]],
 rcu:['Rettocolite ulcerosa','Rectum','rcu colite ulcerazioni pseudopolipi proctite sangue',['Sano','Colite attiva','Pseudopolipi','Sanguinamento'],[
 ['Definizione e sede','Infiammazione cronica del crasso che di solito inizia nel retto e si estende in continuità. In base all’estensione si distinguono proctite, colite sinistra e colite estesa. L’estensione non equivale alla gravità.'],
 ['Meccanismo e istologia','Predisposizione e regolazione immunitaria alterata concorrono al danno mucoso. Friabilità, erosioni e ulcere superficiali possono sanguinare. In attività si osservano criptite e ascessi criptici. La cronicità può deformare le cripte.'],
 ['Alterazioni visibili','Isole di mucosa residua o rigenerata possono sporgere come pseudopolipi. Il rosso dello schema illustra la sede e non quantifica la perdita ematica.'],
 ['Presentazione e gravità','Diarrea ematica, urgenza e tenesmo sono frequenti. Chiedere numero di scariche anche notturne e valutare dolore, febbre, frequenza cardiaca, idratazione e distensione.'],
 ['Diagnosi differenziale','Escludere coliti infettive, incluso C. difficile. Emocromo, elettroliti, indici infiammatori e calprotectina integrano la valutazione endoscopica con biopsie. Nella colite grave la scelta dell’endoscopia richiede particolare cautela.'],
 ['Trattamento e prognosi','Secondo attività ed estensione si usano aminosalicilati, corticosteroidi per induzione e terapie avanzate. Le forme gravi richiedono valutazione ospedaliera. Complicanze o refrattarietà possono richiedere colectomia. Il follow-up comprende sorveglianza oncologica individualizzata.'],
 ['Assistenza e allarmi','Registrare frequenza e aspetto delle evacuazioni, dolore, perdite e diuresi. Distensione con febbre o peggioramento generale richiede valutazione urgente anche se le scariche si riducono.']],[rcu]],
 mega:['Megacolon tossico','Transverse colon','colite dilatazione tossica colon complicanze',['Colon sano','Colite','Dilatazione e ipomotilità'],[
 ['Che cosa lo distingue','Dilatazione acuta non ostruttiva del colon associata a colite e tossicità sistemica. Può complicare malattie infiammatorie intestinali o coliti infettive. La sola dilatazione non basta a definirlo.'],
 ['Parete e motilità','L’infiammazione grave compromette la funzione della muscolatura e favorisce la distensione. Nel confronto la parete dilatata ha motilità ridotta. La geometria non esprime una soglia radiologica.'],
 ['Riconoscimento','Distensione, dolore, febbre, tachicardia e compromissione generale richiedono valutazione urgente. Esame clinico, esami ematici e imaging addominale servono a valutare dilatazione, cause e complicanze.'],
 ['Gestione ospedaliera','Perforazione, peritonite e shock sono complicanze possibili. Sono essenziali monitoraggio ravvicinato, bilancio idrico, trattamento della causa e coinvolgimento tempestivo dell’équipe chirurgica.']],[['Clinics in Colon and Rectal Surgery · Management of Severe Colitis and Toxic Megacolon','https://pmc.ncbi.nlm.nih.gov/articles/PMC11466533/'],rcu]],
 copd:['BPCO','Respiratorio','bronchite cronica enfisema ostruzione bronchi muco alveoli',['Fisiologia','Bronchite cronica','Enfisema'],[
 ['Meccanismo','Nella broncopneumopatia cronica ostruttiva il flusso espiratorio è limitato. Fumo ed esposizioni inalatorie sono fattori importanti. I diversi meccanismi possono coesistere.'],
 ['Confronto 3D','L’ispessimento della parete e le secrezioni restringono le vie aeree. Nell’enfisema la perdita di setti alveolari riduce la superficie di scambio e il ritorno elastico. Lo svuotamento incompleto favorisce intrappolamento aereo.'],
 ['Clinica e diagnosi','Dispnea progressiva, tosse ed espettorato orientano l’anamnesi. La spirometria dopo broncodilatatore è centrale nella valutazione dell’ostruzione persistente. Distinguere da asma e cause cardiache.'],
 ['Gestione e assistenza','Ridurre le esposizioni, sostenere la cessazione del fumo e verificare la tecnica inalatoria. Broncodilatatori e riabilitazione sono opzioni secondo valutazione clinica. Monitorare dispnea e cambiamenti dell’espettorato.']],[['Ministero della Salute · Broncopneumopatia cronica ostruttiva · aggiornato 13 dicembre 2024','https://www.salute.gov.it/new/it/scheda-malattia/broncopneumopatia-cronica-ostruttiva/'],['ISS EpiCentro · Broncopneumopatia cronica ostruttiva','https://www.epicentro.iss.it/broncopneumopatia/'],copd,['NHLBI · COPD Diagnosis','https://www.nhlbi.nih.gov/health/copd/diagnosis'],['NHLBI · COPD Treatment','https://www.nhlbi.nih.gov/health/copd/treatment']]],
 plaque:['Aterosclerosi','Arterie','ateroma placca stenosi trombo ischemia trombosi endotelio',['Arteria sana','Deposito lipidico','Placca','Possibile rottura e trombo','Possibile occlusione'],[
 ['Come leggere la sezione','Le fasi illustrano un possibile decorso. La sezione longitudinale espone la parete. I filamenti rossi indicano la direzione del flusso residuo. Velocità, dimensioni cellulari e perfusione non sono misurate.'],
 ['Dall’endotelio alla cellula schiumosa','La ritenzione di lipoproteine nell’intima e l’attivazione endoteliale favoriscono il reclutamento dei monociti. I macrofagi che accumulano lipidi possono diventare cellule schiumose. Anche cellule muscolari lisce possono contribuire a questa popolazione.'],
 ['Danno della parete','L’accumulo di lipidi nell’intima e la risposta infiammatoria contribuiscono alla formazione della placca. Un cappuccio fibroso può ricoprire il nucleo lipidico.'],
 ['Flusso e complicanze','Una stenosi può limitare la riserva di flusso. La rottura di una placca può innescare trombosi acuta e ischemia a valle. Adesione e aggregazione piastrinica e coagulazione con deposito di fibrina contribuiscono al trombo. Se l’ischemia persiste può verificarsi un infarto.'],
 ['Due percorsi distinti','Un frammento di trombo carotideo può raggiungere il circolo cerebrale a valle. Un trombo venoso profondo di un arto inferiore può invece embolizzare attraverso la vena cava inferiore e il cuore destro fino alle arterie polmonari. Vedi il modulo venoso.'],
 ['Rischio e prevenzione','LDL elevato, pressione alta, fumo, diabete, familiarità ed età contribuiscono al rischio. L’aterosclerosi non è una conseguenza inevitabile dell’obesità.'],
 ['Clinica','La sede determina le manifestazioni. La valutazione può includere profilo lipidico e imaging vascolare. Riduzione dei fattori di rischio, farmaci ipolipemizzanti e rivascolarizzazione hanno indicazioni specifiche.']],[artery,['Gui et al. · Foam Cells in Atherosclerosis · 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC9043520/'],['Atherosclerotic Disease Pathogenesis · 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10547111/'],['NHLBI · Causes and Risk Factors','https://www.nhlbi.nih.gov/health/atherosclerosis/causes']]],
 fat:['Adiposità e obesità','Cute','obesita adipociti sottocutaneo viscerale BMI IMC',['Distribuzione di base','Prevalenza sottocutanea','Prevalenza viscerale'],[
 ['Distribuzione','Confronto qualitativo su due profili modificabili. Il grasso sottocutaneo si trova sotto la cute, quello viscerale circonda gli organi interni. I confronti sono qualitativi e non descrivono singole persone.'],
 ['Interpretazione','I profili derivano da una deformazione locale della superficie dell’atlante. Non sono scansioni di persone con obesità. La finestra del sottocute e il deposito omentale sono indicativi e possono intersecare le superfici. Il controllo modifica l’esempio grafico, non l’IMC.'],
 ['Classificazione','Negli adulti l’OMS utilizza come riferimento un indice di massa corporea di almeno 30 kg/m² per l’obesità. L’indice è il peso in kg diviso per la statura in metri al quadrato. Non descrive da solo composizione corporea e distribuzione.'],
 ['Contesto','Genetica, ambiente, fattori biologici e sociali contribuiscono in misura variabile. Il rischio cardiometabolico richiede valutazione individuale. Nessuna diagnosi si ricava dalla sagoma.']],[['The greater omentum · Anatomia e funzione','https://pmc.ncbi.nlm.nih.gov/articles/PMC7000303/'],['Subcutaneous adipose tissue & visceral adipose tissue','https://pmc.ncbi.nlm.nih.gov/articles/PMC6702693/'],['OMS · Obesity and overweight','https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight']]],
 drug:['Salbutamolo inalatorio','Respiratorio','albuterol broncodilatatore beta 2 aerosol farmacologia BPCO',['Broncospasmo','Deposizione locale','Broncodilatazione'],[
 ['Farmaco e bersaglio','Salbutamolo, detto albuterol negli Stati Uniti. Agonista β₂ a breve durata d’azione per il broncospasmo reversibile. Qui è rappresentato un aerosol predosato per inalazione orale.'],
 ['Farmacodinamica','L’attivazione dei recettori β₂ aumenta il cAMP nella muscolatura liscia bronchiale. Il rilassamento amplia il lume. Il farmaco non ricostruisce i setti alveolari distrutti.'],
 ['Percorso qualitativo','Solo una frazione inalata raggiunge le vie aeree inferiori. Una parte può depositarsi in bocca ed essere deglutita. È possibile assorbimento sistemico. La scena rappresenta il compartimento bronchiale senza indicare dose o tempi.'],
 ['Sicurezza e interazioni','Controindicato in caso di ipersensibilità ai componenti. Possibili tremore, tachicardia e ipokaliemia. I beta-bloccanti possono antagonizzarne l’effetto. Il broncospasmo paradosso richiede assistenza immediata.'],
 ['Monitoraggio','Verificare tecnica e risposta respiratoria, frequenza cardiaca e ricorso crescente al farmaco. Il riferimento è una formulazione statunitense. Per il prodotto in uso consultare il relativo RCP italiano.']],[drug]],
 tubes:['Provette per prelievo',null,'laboratorio emocromo INR EDTA citrato siero prelievo provetta',['Esplora','Associa esame','Ordina'],[
 ['Protocollo dell’esercizio','Sottoinsieme della guida North Bristol NHS per reparti generali, basata su CLSI H3-A6. Fra le sole tre provette proposte l’ordine è citrato, siero SST, EDTA. Altri contenitori, fra cui emocolture, non sono inclusi.'],
 ['Sicurezza','Leggi sempre additivo e identificativo. I colori sono illustrativi e cambiano tra produttori. Segui il protocollo aggiornato del laboratorio locale per sequenza, riempimento e miscelazione.']],[['North Bristol NHS · Tube Guide and Recommended Order of Draw · CLSI H3-A6, 6ª ed.','https://www.nbt.nhs.uk/sites/default/files/attachments/Tube%20Guide%20and%20Recommended%20Order%20of%20Draw%20-%20General%20Wards.pdf']]],
 devices:['Calibro dei dispositivi',null,'gauge aghi ago french cateteri calibro Fr',['Aghi · G','Cateteri · Fr'],[
 ['Come leggere le misure','A parità di convenzione, un numero Gauge maggiore corrisponde a un diametro esterno minore. La scala French è diretta. Il diametro esterno in mm equivale a Fr diviso tre.'],
 ['Limiti','I modelli servono a confrontare diametri, con lunghezze ridotte. Non dedurre portata o indicazione clinica dal solo calibro.']],[['PMC · Understanding the Basics of Commonly Used Catheters in Interventional Radiology · 2023','https://pmc.ncbi.nlm.nih.gov/articles/PMC10275666/']]],
 mri:['RM encefalo · MNI152','Encefalo','MRI risonanza magnetica diagnostica immagini T1 assiale coronale sagittale',['Assiale','Coronale','Sagittale'],[
 ['Che cosa vedi','Volume T1 di riferimento ICBM 152, versione 2009a, media di immagini RM normalizzate. Non è un singolo esame clinico. Voxel di 1 mm isotropi. Orientamento neurologico, sinistra dell’immagine a sinistra del soggetto nelle viste assiale e coronale.'],
 ['Coordinate','Le tre viste condividono lo stesso punto del volume. La posizione è espressa in mm nello spazio del template. Il corpo dell’atlante proviene da altri dati e non è allineato al volume.']],[['McGill · ICBM 152 Nonlinear 2009','https://www.bic.mni.mcgill.ca/ServicesAtlases/ICBM152NLin2009'],['Nilearn · ICBM 152 template','https://nilearn.github.io/stable/modules/description/icbm152_2009.html'],['Copyright e licenza MNI','MNI.txt']]]
}
import {vision,visionCases} from './vision.js'
import {hearing} from './hearing.js'
import {vascular} from './embolo.js'
Object.assign(catalog,vision,hearing,vascular)
export const cases=[
 ...visionCases,
 ['vte',1,'Dopo un intervento compaiono dolore e gonfiore monolaterale della gamba. Quale esame studia le vene?',['Ecografia venosa','Spirometria','Radiografia del torace'],0,'L’ecografia permette di studiare il sistema venoso. Occorre una valutazione tempestiva.'],
 ['vte',2,'Quale cavità cardiaca incontra prima un embolo proveniente dalla vena cava inferiore?',['Ventricolo destro','Atrio destro','Atrio sinistro'],1,'Il ritorno venoso sistemico entra nell’atrio destro.'],
 ['vte',3,'Quale esame può identificare un embolo nei rami arteriosi polmonari?',['Ecografia della gamba','D-dimero da solo','Angio-TC polmonare'],2,'L’angio-TC dedicata visualizza il circolo arterioso polmonare.'],
 ['apix',2,'Qual è il bersaglio diretto di apixaban?',['Fattore Xa','Emoglobina','Vitamina K'],0,'L’inibizione del fattore Xa riduce la generazione di trombina.'],
 ['otitis',1,'Dolore alla trazione del padiglione e condotto edematoso. Quale distretto è interessato?',['Orecchio interno','Orecchio esterno','Coclea'],1,'Il gonfiore interessa il condotto esterno.'],
 ['otitis',2,'Dopo una precedente infezione persiste un versamento medio. Dove lo cerchi?',['Dietro il timpano','Sulla superficie del padiglione','Dentro la coclea'],0,'Il versamento si raccoglie nella cavità dell’orecchio medio.'],
 ['cipro',2,'Quale bersaglio è associato alla ciprofloxacina?',['Recettori beta','Canali del calcio','DNA girasi e topoisomerasi IV batteriche'],2,'Questi enzimi sono coinvolti nella replicazione del DNA batterico.'],
 ['crohn',2,'In un tratto di ileo trovi segmenti risparmiati alternati ad aree con parete ispessita. Il lume è ristretto. Quale quadro spiega meglio i reperti?',['Rettocolite limitata al retto','Crohn con stenosi','Megacolon tossico'],1,'La distribuzione segmentaria e il coinvolgimento profondo orientano verso Crohn. La stenosi riduce il calibro del lume.'],
 ['rcu',2,'Diarrea ematica e tenesmo. La mucosa è infiammata in continuità dal retto. Tra le erosioni si osservano isole sporgenti di mucosa rigenerata. Come le descrivi?',['Pseudopolipi infiammatori','Villi del colon','Fistole'],0,'Gli pseudopolipi sono rilievi della mucosa residua o rigenerata. La loro identificazione clinica richiede valutazione endoscopica e, se indicata, istologica.'],
 ['mega',2,'Durante il monitoraggio di una persona con colite grave compaiono febbre, tachicardia e distensione. Si osserva dilatazione colica non ostruttiva. Qual è la priorità assistenziale?',['Attendere la prossima rilevazione di routine','Registrare soltanto la frequenza delle scariche','Segnalare subito il deterioramento per valutazione urgente'],2,'Dilatazione e tossicità sistemica fanno sospettare megacolon tossico. Il rischio di perforazione richiede una valutazione immediata.'],
 ['copd',2,'Il confronto mostra spazi aerei aumentati con perdita dei setti. Che cosa favorisce lo svuotamento incompleto?',['Aumento del ritorno elastico','Riduzione del ritorno elastico','Aumento dei setti alveolari'],1,'La perdita di sostegno elastico nell’enfisema favorisce la limitazione del flusso espiratorio.'],
 ['plaque',3,'Un deposito nella parete arteriosa è complicato dalla rottura della placca. Quale fenomeno può ridurre rapidamente la perfusione a valle?',['Trombosi locale','Aumento del calibro del lume','Rigenerazione dell’endotelio'],0,'Un trombo sovrapposto alla placca può ostruire parzialmente o completamente il lume.'],
 ['drug',2,'Dopo inalazione di salbutamolo, quale bersaglio spiega la broncodilatazione?',['I setti alveolari distrutti','I globuli rossi','La muscolatura liscia bronchiale'],2,'L’attivazione dei recettori beta-2 favorisce il rilassamento della muscolatura liscia.']
]

catalog.cycle=['Ciclo cardiaco','Cuore','sistole diastole valvole atri ventricoli eiezione riempimento sangue circolazione',['Ciclo continuo','Riempimento','Contrazione isovolumetrica','Eiezione','Rilasciamento isovolumetrico'],[
 ['Come leggere lo schema','Vista frontale. Il cuore destro è a sinistra dello schermo. Blu e rosso distinguono il sangue relativamente povero e ricco di ossigeno. I dischi indicano lo stato delle valvole. Per vedere forma e rapporti reali apri Dentro il cuore.'],
 ['Circuito destro','Vene cave → atrio destro → tricuspide → ventricolo destro → valvola polmonare → tronco polmonare → polmoni.'],
 ['Circuito sinistro','Vene polmonari → atrio sinistro → mitrale → ventricolo sinistro → valvola aortica → aorta → tessuti.'],
 ['Pressioni e valvole','Quando la pressione ventricolare sale oltre quella atriale si chiudono le valvole atrioventricolari. Le semilunari si aprono superata la pressione arteriosa. Durante le due fasi isovolumetriche tutte le valvole sono chiuse.'],
 ['Limiti','Schema funzionale rallentato con vie di uscita separate per leggibilità. Non misura tempi, pressioni o portate. Gli indicatori si riferiscono al passaggio attraverso le valvole, non all’intero ritorno venoso.']
],[['OpenStax · Anatomy and Physiology 2e, §19.3 · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle'],['NHLBI · What the Heart Looks Like','https://www.nhlbi.nih.gov/health/heart/anatomy']]]
catalog.circulation=['Circolazione sanguigna','Cuore','sangue flusso arterie vene piccola grande circolazione polmonare sistemica coronarica',['Circuito completo','Piccola circolazione','Grande circolazione','Circolo coronarico'],[
 ['Percorso completo','Il sangue venoso sistemico raggiunge atrio e ventricolo destri, viene inviato ai polmoni, torna al cuore sinistro e viene distribuito ai distretti attraverso l’aorta. Il ritorno avviene attraverso il sistema venoso.'],
 ['Piccola circolazione','Ventricolo destro → tronco e arterie polmonari → capillari alveolari → vene polmonari → atrio sinistro. Il cambio di colore rappresenta didatticamente l’ossigenazione, non una misura continua della saturazione.'],
 ['Grande circolazione','Ventricolo sinistro → aorta → arterie e microcircolo dei tessuti → vene → vene cave → atrio destro. I rami sono una ricostruzione funzionale semplificata e non sostituiscono il patrimonio vascolare segmentato dell’atlante.'],
 ['Circolo coronarico','Le coronarie originano dalla radice aortica e irrorano il miocardio. Il ritorno venoso cardiaco confluisce principalmente nel seno coronario e nell’atrio destro.'],
 ['Limiti del modello','Animazione direzionale tridimensionale qualitativa. Frequenza, pressioni, velocità e portate non sono calcolate da un modello emodinamico e non devono essere interpretate come valori clinici.']
],[['OpenStax · Anatomy and Physiology 2e, §20.2 · Blood Flow, Blood Pressure, and Resistance · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/20-2-blood-flow-blood-pressure-and-resistance'],['NHLBI · How the Heart Works','https://www.nhlbi.nih.gov/health/heart/how-heart-works']]]
catalog.neuron=['Neurone in 3D','Encefalo','neurone dendriti soma assone mielina sinapsi impulso nervoso',['Struttura','Impulso nervoso','Guaina mielinica'],[
 ['Struttura','Modello tridimensionale didattico di un neurone multipolare: dendriti, soma, nucleo, cono di emergenza, assone e terminazioni sinaptiche. Le proporzioni sono adattate per rendere leggibili le parti.'],
 ['Impulso','Le particelle luminose indicano la direzione di propagazione lungo l’assone. Non rappresentano il movimento fisico degli ioni né la velocità reale del potenziale d’azione.'],
 ['Mielina','I segmenti isolanti sono separati dai nodi di Ranvier. La conduzione saltatoria dipende dalla rigenerazione del potenziale nei nodi; l’animazione è rallentata per lo studio.']
],[['OpenStax · Anatomy and Physiology 2e, §12.2 · Nervous Tissue','https://openstax.org/books/anatomy-and-physiology-2e/pages/12-2-nervous-tissue']]]
catalog.vedo=['Vedolizumab','Intestino','entyvio anticorpo monoclonale integrina Crohn colite ulcerosa MAdCAM-1 linfociti',['Adesione','Blocco di α4β7'],[
 ['Bersaglio','Il linfocita T esprime l’integrina α4β7. Il legame con MAdCAM-1 sull’endotelio intestinale facilita il reclutamento nel tessuto. Confronta la traiettoria con e senza anticorpo.'],
 ['Azione e limiti','Vedolizumab è un anticorpo monoclonale che ostacola questa interazione. La scena isola una via di adesione, senza rappresentare tutta la risposta immunitaria o prevedere la risposta clinica.'],
 ['Indicazioni e vie','Tra gli impieghi autorizzati figurano forme attive da moderate a gravi di Crohn e colite ulcerosa in specifici pazienti adulti con risposta insufficiente, persa o intolleranza ad altre terapie. Infusione endovenosa e, nei casi previsti, mantenimento sottocutaneo.'],
 ['Sorveglianza','Verificare infezioni, ipersensibilità e reazioni durante e dopo l’infusione secondo il protocollo. Le infezioni gravi attive sono una controindicazione. Per controlli, interazioni e precauzioni fare riferimento al riassunto EMA aggiornato.']
],[['EMA · Entyvio, EPAR · prima autorizzazione UE 2014','https://www.ema.europa.eu/en/medicines/human/EPAR/entyvio'],['EMA · Entyvio, informazioni sul prodotto, §§ 4 e 5','https://www.ema.europa.eu/en/documents/product-information/entyvio-epar-product-information_en.pdf']]]
catalog.wound=['Medicazione chirurgica',null,'ferita chirurgica infermieristica asepsi medicazione incisione sutura infezione',['Guidata','Pratica','Esame'],[
 ['Scenario','Incisione suturata in guarigione per prima intenzione. Cambio indicato nel piano di cura. Esercizio di ragionamento su un segmento cutaneo, con materiale semplificato. Non rappresenta l’intera tecnica manuale.'],
 ['Prima di iniziare','Nel caso si presumono già verificati identità, consenso, dolore, allergie e piano assistenziale. Durante tutta la procedura applica igiene delle mani, DPI e protocollo locale. Non toccare le parti critiche.'],
 ['Osservazione','Considera margini, cute circostante, essudato, dolore, calore e segni sistemici. In caso di peggioramento segnala la variazione per valutazione clinica. Detersione e prodotti dipendono da indicazioni e protocollo.'],
 ['Limiti','La valutazione misura solo le decisioni proposte. La tecnica richiede addestramento clinico supervisionato.']
],[['NICE · Surgical site infections, NG125 · 2019, §1.4','https://www.nice.org.uk/guidance/ng125/chapter/Recommendations']]]
cases.push(
 ['cycle',2,'La pressione nei ventricoli sta salendo. Le valvole atrioventricolari si sono appena chiuse e le semilunari sono ancora chiuse. In quale fase ti trovi?',['Riempimento','Contrazione isovolumetrica','Eiezione'],1,'Il volume rimane costante finché la pressione non permette l’apertura delle semilunari.'],
 ['cycle',3,'Quale valvola attraversa il sangue che lascia il ventricolo destro durante l’eiezione?',['Polmonare','Mitrale','Aortica'],0,'La polmonare si apre verso il tronco polmonare.'],
 ['vedo',1,'Quale interazione viene ostacolata dal vedolizumab?',['Emoglobina e ossigeno','Recettore beta-2 e agonista','Integrina α4β7 e MAdCAM-1'],2,'Il blocco limita il reclutamento di specifici linfociti nella mucosa intestinale.'])
catalog.renal=['Rene e nefrone','Kidney.r','rene reni piramidi calici corticale midollare glomerulo tubulo urina calcolo uretere filtrazione colica',['Sezione frontale','Nefrone','Calcolo ostruttivo'],[
 ['Orientamento','Sezione schematica di un rene destro in vista anteriore. La corticale circonda la midollare e si estende tra le piramidi. Le papille, agli apici delle piramidi, riversano urina nei calici minori. I calici maggiori confluiscono nella pelvi, che prosegue nell’uretere.'],
 ['Dal sangue al filtrato','Nel corpuscolo renale il glomerulo filtra parte del plasma nello spazio della capsula di Bowman. Cellule del sangue e gran parte delle proteine restano normalmente nel circolo.'],
 ['Percorso tubulare','Tubulo prossimale → ansa di Henle → tubulo distale → sistema dei dotti collettori. Riassorbimento e secrezione modificano il filtrato. Il tracciante rappresenta la direzione del flusso. Il nefrone è un ingrandimento separato, senza scala metrica.'],
 ['Calcolosi','Un calcolo può arrestarsi nell’uretere. Nello scenario il deflusso si interrompe e le vie escretrici si dilatano a monte. Non tutti i calcoli provocano un’ostruzione completa.'],
 ['Inquadramento','Dolore al fianco irradiato all’inguine, sangue nelle urine e nausea sono possibili. Febbre, brividi o impossibilità a urinare richiedono valutazione urgente. Inquadramento con anamnesi, esame clinico, esami di sangue e urine e imaging secondo il caso.']
],[['OpenStax · Anatomy and Physiology 2e, §25.3 · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/25-3-gross-anatomy-of-the-kidney'],['NIDDK · Your Kidneys & How They Work','https://www.niddk.nih.gov/health-information/kidney-disease/kidneys-how-they-work'],['NIDDK · Symptoms & Causes of Kidney Stones · 2017','https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/symptoms-causes'],['NIDDK · Diagnosis of Kidney Stones','https://www.niddk.nih.gov/health-information/urologic-diseases/kidney-stones/diagnosis']]]
cases.push(['renal',1,'Dove viene raccolto inizialmente il filtrato glomerulare?',['Pelvi renale','Spazio della capsula di Bowman','Uretere'],1,'Il filtrato raggiunge il tubulo prossimale dallo spazio capsulare.'],
['renal',2,'Nella simulazione un calcolo blocca l’uretere. Dove si osserva la dilatazione associata all’ostruzione?',['A monte del calcolo','Nell’uretra','Solo nella vescica'],0,'Il deflusso ostacolato può dilatare l’uretere a monte, la pelvi e i calici.'])

import {valveInfo,valveSources} from './valves.js'
import {procedure} from './procedure.js'
catalog.valves=['Valvole cardiache','Cuore','mitrale tricuspide aortica polmonare corde tendinee papillari',['Mitrale','Tricuspide','Aortica','Polmonare'],valveInfo,valveSources]
catalog.mega[3].splice(2,1,'Dilatazione del trasverso','Dilatazione estesa')
catalog.mega[4].splice(1,0,['Forma e distribuzione','La dilatazione può essere segmentaria o estesa. Spesso si nota soprattutto nel trasverso. Le haustra, le sacculazioni del colon, possono appiattirsi. Sono illustrati esempi alternativi con motilità molto ridotta, senza una sequenza obbligata.'])
catalog.mega[5].push(anatomy,['BMJ Case Reports · Imaging features of toxic megacolon · 2018','https://pmc.ncbi.nlm.nih.gov/articles/PMC6169719/'])
catalog.copd[5].push(['OpenStax · The Lungs · 2013','https://openstax.org/books/anatomy-and-physiology/pages/22-2-the-lungs'],['Suki et al. · Remodeling of the Aged and Emphysematous Lungs · 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC11470990/'])
for(let [k,p] of Object.entries(procedure))catalog[k]=[p.title,null,k+' '+p.title+' '+p.steps.map(s=>s[0]).join(' '),['Guidata','Pratica','Esame'],[['Scenario',p.summary],['Limiti','Esercizio di ragionamento da integrare con addestramento supervisionato e protocolli locali. La valutazione riguarda solo le scelte proposte.']],p.sources]
export const volumes={mri:[[197,233,189],[98,134,91],1], 'tc-addome':[[252,179,219],[120,83,120],1,50,400],'tc-pelvi':[[252,179,128],[123,85,66],1,50,400],'tc-torace':[[252,179,187],[120,83,102],1,-550,1500],'rm-addome':[[320,290,72],[155,150,34],2.5/1.1875,300,600]}
for(let k of Object.keys(volumes).slice(1)){
 let ct=k.startsWith('tc'),title=ct?k.endsWith('torace')?'TC torace':k==='tc-pelvi'?'TC pelvi':'TC addome':'RM addome'
 catalog[k]=[title,null,ct?'TAC tomografia computerizzata':'MRI risonanza magnetica addominale',catalog.mri[3],[['Volume di ricerca',ct?'Tre ritagli dello stesso esame TotalSegmentator. Voxel ricampionati a 1,6 mm.':'Caso AMOS22. Voxel di 1,1875 × 1,1875 × 2,5 mm. Intensità relative.'],['Orientamento','Nelle viste assiale e coronale la destra del paziente è a sinistra dello schermo. Il mirino collega le viste dello stesso esame. TC e RM riguardano persone diverse. Nessuna registrazione con il corpo dell’atlante.']], [ct?['Wasserthal · TotalSegmentator · 2022','https://doi.org/10.5281/zenodo.6802614']:['Ji · AMOS · 2022','https://doi.org/10.5281/zenodo.7262581'],['Copia MedOtter · adattamento e licenza CC BY 4.0','FONTI-VOLUMI.md']]]
}
catalog.rx=['RX torace',null,'radiografia raggi x toracica',['Posteroanteriore','Laterale'],[['Proiezioni','Confronta le due proiezioni dello stesso caso. Sono radiografie preacquisite, indipendenti dalla TC.']], [['Mikael Häggström · 2017 · CC0 e originali','FONTI-RX.md'],['ACR e RSNA · Chest X-ray','https://www.radiologyinfo.org/en/info/chestrad']]]

import {accessCatalog} from './access.js'
import {tissueCatalog} from './tissues.js'
import {visceraCatalog} from './viscera.js'
Object.assign(catalog,{access:accessCatalog},tissueCatalog,visceraCatalog)
for(let k of ['tc-torace','tc-addome','tc-pelvi','rm-addome']){
 catalog[k][4].push(['Contorni e 3D','Le superfici derivano dalle annotazioni dello stesso esame. Il piano turchese segue la sezione e il punto dorato segue il mirino. Il modello è una superficie semplificata con colori convenzionali. Sono visibili solo gli organi annotati nel ritaglio. Un contorno mancante non indica l’assenza di una struttura. Il test valuta il riconoscimento rispetto alla segmentazione di ricerca.'])
}

catalog.mega[4].push(['Come leggere il confronto','La dilatazione è frequente nel trasverso e nell’ascendente. Confronta lo stesso tratto in entrambe le viste. Le haustra sono le sacculazioni visibili lungo il colon. I rilievi possono attenuarsi nelle zone dilatate. Le alterazioni superficiali nell’esempio di colite sono schematiche.'],['Limiti della ricostruzione','Le forme localizzata ed estesa sono esempi alternativi. La vista del lume è un taglio perpendicolare al decorso del colon, con due brevi tratti raddrizzati. Il movimento è qualitativo. Il modello non deriva da un singolo paziente e non permette una diagnosi.'])

catalog.wound[3].push('Gesti 3D','Esame gesti')

cases.push(...metabolicCases,...exercises)

