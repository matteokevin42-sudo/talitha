// Schede delle ricostruzioni di torace, bacino e tessuti.
const os=(t,p)=>['OpenStax · Anatomy and Physiology 2e · §'+t+' · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/'+p]
const lim=t=>['Limiti',t+' Ricostruzione originale a scopo didattico, con proporzioni e colori adattati. Revisione anatomica indipendente aperta.']
export const schede2={
 heart:['Cuore in sezione','Cuore','cuore atrio ventricolo setto miocardio endocardio epicardio pericardio nodo senoatriale atrioventricolare his purkinje conduzione coronarie corde tendinee',['Quattro camere','Sistema di conduzione','Strati della parete'],[
  ['Quattro camere','Il cuore è visto da davanti: la parte destra si trova a sinistra di chi guarda. Gli atri ricevono il sangue, i ventricoli lo spingono nelle arterie. La parete del ventricolo sinistro è più spessa perché lavora contro la pressione sistemica.'],
  ['Valvole','La tricuspide separa atrio e ventricolo destri, la mitrale atrio e ventricolo sinistri. Corde tendinee e muscoli papillari impediscono ai lembi di rovesciarsi negli atri durante la sistole.'],
  ['Sistema di conduzione','L’impulso nasce di norma nel nodo senoatriale. Rallenta nel nodo atrioventricolare, così gli atri completano lo svuotamento. Prosegue nel fascio di His, nelle due branche e nelle fibre di Purkinje.'],
  ['Strati','Dall’interno trovi endocardio, miocardio ed epicardio. Lo spazio tra i due foglietti del pericardio sieroso contiene poco liquido, che riduce l’attrito.'],
  lim('Sezione schematica che riunisce strutture di piani diversi. La sequenza dell’impulso è rallentata.')],[os('19.1 Heart Anatomy','19-1-heart-anatomy'),os('19.2 Cardiac Muscle and Electrical Activity','19-2-cardiac-muscle-and-electrical-activity')]],
 breast:['Mammella','Mammelle','mammella seno ghiandola mammaria lobi lobuli dotti galattofori capezzolo areola cooper tessuto adiposo allattamento linfonodi ascellari',['Mammella in sezione','Alveoli e secrezione','Drenaggio linfatico'],[
  ['Struttura','La ghiandola è divisa in lobi e lobuli. Sul capezzolo si aprono in genere 15-20 dotti galattofori, uno per lobo. Il tessuto adiposo e i legamenti di Cooper occupano gli spazi tra i lobi e danno sostegno.'],
  ['Alveoli','Le cellule alveolari producono il latte sotto l’azione della prolattina. L’ossitocina fa contrarre le cellule mioepiteliali, che spingono il latte nei dotti.'],
  ['Drenaggio linfatico','La maggior parte della linfa raggiunge i linfonodi ascellari. Una parte va ai parasternali. I livelli I, II e III si definiscono rispetto al muscolo piccolo pettorale. Il linfonodo sentinella è il primo a ricevere la linfa da una determinata area.'],
  ['Variazioni','Il rapporto tra tessuto ghiandolare e adiposo cambia con età, ciclo, gravidanza e allattamento. Anche la mammella maschile contiene dotti e può ammalarsi.'],
  lim('Lobi e alveoli molto ingranditi e ridotti di numero.')],[os('27.2 Anatomy and Physiology of the Ovarian Reproductive System','27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system'),os('28.6 Lactation','28-6-lactation')]],
 female:['Apparato genitale femminile','Utero','utero endometrio miometrio cervice vagina tube fimbrie ovaio follicolo ovulazione corpo luteo pelvi douglas clitoride',['Utero, tube e ovaie','Ovaio e follicoli','Pelvi in sezione sagittale'],[
  ['Utero','La parete comprende perimetrio, miometrio ed endometrio. Lo strato funzionale dell’endometrio si sfalda con la mestruazione e si ricostituisce a ogni ciclo.'],
  ['Tube','Le fimbrie raccolgono l’ovocita. La fecondazione avviene di solito nell’ampolla. Ciglia e contrazioni della parete spingono l’ovocita verso l’utero.'],
  ['Ciclo ovarico','I follicoli maturano da primordiali a primari, secondari e antrali. Dopo l’ovulazione il follicolo residuo diventa corpo luteo e produce progesterone. Senza gravidanza regredisce in corpo albicante.'],
  ['Rapporti','La vescica si trova davanti all’utero, il retto dietro. Il cavo di Douglas, tra utero e retto, è il punto più declive della cavità peritoneale in posizione eretta.'],
  lim('Nell’ovaio gli stadi del ciclo sono mostrati insieme, ma non coesistono in questo modo.')],[os('27.2 Anatomy and Physiology of the Ovarian Reproductive System','27-2-anatomy-and-physiology-of-the-ovarian-reproductive-system')]],
 male:['Apparato genitale maschile','Prostate','prostata testicolo epididimo deferente vescichette seminali uretra pene scroto tubuli seminiferi rete testis',['Pelvi in sezione sagittale','Testicolo ed epididimo','Prostata'],[
  ['Percorso','Gli spermatozoi si formano nei tubuli seminiferi, maturano nell’epididimo e percorrono il dotto deferente fino ai dotti eiaculatori e all’uretra.'],
  ['Testicolo','La tonaca albuginea invia setti che delimitano i lobuli. I tubuli confluiscono nella rete testis e nei condottini efferenti. Le cellule di Leydig, tra i tubuli, producono testosterone.'],
  ['Prostata','Circonda la prima parte dell’uretra. L’iperplasia benigna interessa soprattutto la zona di transizione, il carcinoma più spesso la zona periferica.'],
  lim('Numero dei tubuli ridotto. La sezione riunisce strutture laterali e mediane.')],[os('27.1 Anatomy and Physiology of the Testicular Reproductive System','27-1-anatomy-and-physiology-of-the-testicular-reproductive-system')]],
 bladder:['Vescica','Urinary bladder','vescica detrusore trigono urotelio uretra sfintere ureteri minzione',['Vescica in sezione','Parete e urotelio'],[
  ['Trigono','È l’area liscia compresa tra i due orifizi ureterali e quello uretrale interno. Il resto della mucosa forma pieghe quando la vescica è vuota.'],
  ['Minzione','Il muscolo detrusore si contrae per azione parasimpatica. Lo sfintere uretrale esterno è volontario. Il decorso obliquo degli ureteri nella parete ostacola il reflusso.'],
  ['Urotelio','Le cellule superficiali a ombrello si appiattiscono con la distensione e formano una barriera all’urina.'],
  lim('L’uretra è accorciata e non distingue le differenze tra i sessi.')],[os('25.2 Gross Anatomy of Urine Transport','25-2-gross-anatomy-of-urine-transport')]],
 thyroid:['Tiroide e paratiroidi','Thyroid gland','tiroide paratiroidi istmo follicolo colloide tireoglobulina cellule c calcitonina nervo laringeo ricorrente',['Tiroide e rapporti','Follicoli'],[
  ['Posizione','Due lobi uniti dall’istmo davanti alla trachea. Le paratiroidi, di solito quattro, si trovano sulla faccia posteriore. Il nervo laringeo ricorrente decorre tra trachea ed esofago ed è a rischio nella chirurgia tiroidea.'],
  ['Follicoli','Le cellule follicolari producono T4 e T3 a partire da tireoglobulina e iodio. La colloide è la riserva. Le cellule C secernono calcitonina.'],
  ['Regolazione','Il TSH ipofisario stimola la ghiandola. T3 e T4 riducono a loro volta la secrezione di TSH. Il paratormone aumenta la calcemia.'],
  lim('Paratiroidi spostate di lato per renderle visibili.')],[os('17.4 The Thyroid Gland','17-4-the-thyroid-gland'),os('17.5 The Parathyroid Glands','17-5-the-parathyroid-glands')]],
 larynx:['Laringe e gola','Trachea','laringe corde vocali glottide epiglottide cartilagine tiroidea cricoide aritenoidi faringe lingua palato tonsille naso',['Cartilagini della laringe','Corde vocali dall’alto','Naso, bocca e gola'],[
  ['Cartilagini','La tiroidea forma la prominenza del collo. La cricoide è un anello completo. La membrana cricotiroidea è la sede della cricotiroidotomia d’emergenza.'],
  ['Corde vocali','Si allontanano nell’inspirazione e si avvicinano nella fonazione. Il cricoaritenoideo posteriore è l’unico muscolo che le abduce.'],
  ['Vie aeree e digestive','Nella faringe i percorsi di aria e cibo si incrociano. Durante la deglutizione la laringe sale e l’epiglottide si piega a protezione delle vie aeree.'],
  lim('Le corde si muovono in modo rallentato e semplificato.')],[os('22.1 Organs and Structures of the Respiratory System','22-1-organs-and-structures-of-the-respiratory-system')]],
 adrenal:['Ghiandola surrenale','Surreni','surrene surrenale corticale glomerulare fascicolata reticolare midollare aldosterone cortisolo adrenalina',['Surrene in sezione','Zone e cellule'],[
  ['Corticale','La zona glomerulare produce aldosterone, la fascicolata soprattutto cortisolo, la reticolare androgeni.'],
  ['Midollare','Le cellule cromaffini rilasciano adrenalina e noradrenalina sotto controllo simpatico.'],
  ['Vasi','Più arterie raggiungono la capsula. Il sangue attraversa la corticale verso la midollare e confluisce in una sola vena surrenale principale.'],
  lim('Spessori delle zone non in scala.')],[os('17.6 The Adrenal Glands','17-6-the-adrenal-glands')]],
 lymph:['Milza e linfonodo','Spleen','milza linfonodo polpa rossa bianca centro germinativo corticale paracorticale midollare linfa',['Milza','Linfonodo'],[
  ['Milza','La polpa rossa rimuove gli eritrociti invecchiati. La polpa bianca, attorno alle arterie centrali, contiene linfociti e risponde agli antigeni presenti nel sangue.'],
  ['Linfonodo','La linfa entra dai vasi afferenti, attraversa i seni e lascia l’ilo dal vaso efferente. I linfociti B prevalgono nei follicoli, i T nella paracorticale.'],
  ['Centri germinativi','Compaiono nei follicoli attivati. Qui i linfociti B proliferano e selezionano anticorpi più affini.'],
  lim('Numero di follicoli e vasi ridotto.')],[os('21.1 Anatomy of the Lymphatic and Immune Systems','21-1-anatomy-of-the-lymphatic-and-immune-systems')]],
 knee:['Ginocchio e articolazione sinoviale','Scheletro','ginocchio menisco legamento crociato collaterale rotula cartilagine sinovia capsula borsa articolazione',['Ginocchio','Articolazione sinoviale'],[
  ['Legamenti','Il crociato anteriore limita lo scivolamento in avanti della tibia, il posteriore quello all’indietro. I collaterali limitano le deviazioni laterali.'],
  ['Menischi','Sono dischi di fibrocartilagine che distribuiscono il carico. Il mediale è meno mobile e si lesiona più spesso.'],
  ['Articolazione sinoviale','La capsula racchiude la cavità. La membrana sinoviale produce il liquido che nutre e lubrifica la cartilagine, priva di vasi.'],
  lim('Ginocchio destro visto da davanti, con rotula sollevata e tendine rotuleo trasparente.')],[os('9.4 Synovial Joints','9-4-synovial-joints')]],
 connective:['Tessuto connettivo','Scheletro','connettivo lasso denso adiposo cartilagine ialina fibroblasti collagene elastiche macrofagi mastociti condrociti tendine',['Lasso','Denso regolare','Adiposo','Cartilagine ialina'],[
  ['Lasso','Fibre poco addensate in abbondante matrice. Ospita fibroblasti, macrofagi, mastociti e plasmacellule e accompagna i vasi.'],
  ['Denso regolare','Fasci paralleli di collagene resistono alla trazione in una direzione. È tipico di tendini e legamenti.'],
  ['Adiposo','Nel tessuto adiposo bianco una grande goccia lipidica spinge il nucleo alla periferia. Fornisce riserva energetica, isolamento e segnali ormonali.'],
  ['Cartilagine ialina','I condrociti occupano le lacune, spesso in piccoli gruppi. È priva di vasi e si nutre per diffusione, quindi ripara lentamente.'],
  lim('Colori convenzionali, diversi da quelli di una colorazione istologica.')],[os('4.3 Connective Tissue Supports and Protects','4-3-connective-tissue-supports-and-protects')]]
}
