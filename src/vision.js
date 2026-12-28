import * as T from 'three'
const nei='https://www.nei.nih.gov/eye-health-information/'
const anatomy=['NIH · National Eye Institute · How the Eyes Work · 2022',nei+'healthy-vision/how-eyes-work']
const cataract=['NIH · National Eye Institute · Cataracts',nei+'eye-conditions-and-diseases/cataracts']
const glaucoma=['NIH · National Eye Institute · Glaucoma · 2026',nei+'eye-conditions-and-diseases/glaucoma']
const flow=['Goel et al. · Aqueous Humor Dynamics · 2010','https://pmc.ncbi.nlm.nih.gov/articles/PMC3032230/']
const structures=['StatPearls · Anatomy, Head and Neck, Eye','https://www.ncbi.nlm.nih.gov/books/NBK482428/']
const drug=['DailyMed · Timolol maleate ophthalmic solution · 2025','https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9c14ca2d-80f3-48ef-b99a-beafaa728a24']
const smpc=['Timoptol · Scheda tecnica britannica · 2019','https://www.medicines.org.uk/emc/product/10611/smpc']
const drops=['NHS · Timolol eye drops · 2026','https://www.nhs.uk/medicines/timolol-eye-drops/']
const moor=['Moorfields Eye Hospital NHS · How to use your eye drops','https://www.moorfields.nhs.uk/for-patients/information-hub/how-to-use-your-eye-drops']
export const vision={
 eye:['Occhio in sezione',null,'vista occhio bulbo pupilla iride cornea retina cristallino vitreo sclera cataratta glaucoma nervo ottico umore acqueo',['Sezione','Percorso della luce','Cataratta','Deflusso ridotto','Strati della retina','Muscoli oculari'],[
 ['Orientamento','La cornea è a sinistra. Segui la luce attraverso la pupilla, l’apertura delimitata dall’iride. Cornea e cristallino la focalizzano sulla retina. Il nervo ottico trasmette i segnali al cervello.'],
 ['Parete e cavità','Dall’esterno trovi sclera, coroide e retina nella parte posteriore. Il vitreo occupa lo spazio dietro il cristallino. L’umore acqueo circola invece davanti al cristallino.'],
 ['Cataratta','Il cristallino perde trasparenza. L’esempio mostra una zona opaca centrale, con dispersione della luce. Visione annebbiata e abbagliamento sono possibili. La valutazione oculistica guida la decisione chirurgica.'],
 ['Glaucoma e pressione','Il glaucoma comprende patologie che danneggiano il nervo ottico. Nell’esempio il deflusso dell’umore acqueo è ostacolato. La pressione può aumentare. Esiste anche glaucoma a pressione normale. La pressione da sola non stabilisce la diagnosi.'],
 ['Retina','La luce attraversa gli strati interni prima di raggiungere coni e bastoncelli. Il segnale passa poi alle cellule bipolari e alle gangliari, i cui assoni formano il nervo ottico. La fovea, ricca di coni, permette la visione più nitida.'],
 ['Muscoli estrinseci','Quattro retti e due obliqui muovono ciascun occhio. Il tendine dell’obliquo superiore passa nella troclea. Il nervo abducente innerva il retto laterale, il trocleare l’obliquo superiore, l’oculomotore gli altri quattro.'],
 ['Come leggere la scena','Occhio destro in sezione orizzontale, visto dall’alto. La cornea è a sinistra, il lato nasale in basso. Nella vista dei muscoli il lato nasale è a destra di chi guarda. Raggi dorati e traccianti azzurri mostrano direzioni qualitative. La dispersione non simula ciò che vede una persona. Il modello non misura pressione e non mostra il danno alle fibre nervose.']
 ],[anatomy,structures,['OpenStax · Anatomy and Physiology 2e · §14.1 Sensory Perception · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception'],flow,cataract,glaucoma]],
 timolol:['Timololo oftalmico',null,'timoptol beta bloccante glaucoma pressione collirio umore acqueo',['Flusso di riferimento','Deflusso ridotto','Con timololo'],[
 ['Indicazioni e bersaglio','Timololo maleato, soluzione oftalmica. Betabloccante non selettivo impiegato in alcune forme di glaucoma, fra cui quello ad angolo aperto, e nell’ipertensione oculare.'],
 ['Meccanismo','Il blocco dei recettori β1 e β2 è associato a una riduzione della produzione di umore acqueo. Il meccanismo della riduzione pressoria non è completamente definito. Il farmaco non ripara le fibre del nervo ottico già danneggiate.'],
 ['Leggi il flusso','Le particelle azzurre rappresentano l’umore acqueo, dai processi ciliari attraverso la pupilla fino all’angolo tra cornea e iride. Nel terzo esempio ne entra meno, mentre l’ostacolo al deflusso rimane. È illustrata solo la via trabecolare. Frequenze e quantità sono arbitrarie.'],
 ['Assorbimento e sicurezza','Anche l’uso oculare può produrre effetti sistemici. L’occlusione nasolacrimale riduce l’assorbimento. Possibili irritazione, bradicardia e broncospasmo. Asma anche pregressa, BPCO grave e bradicardia sinusale sono tra le controindicazioni.'],
 ['Interazioni e osservazione','Altri betabloccanti e alcuni calcioantagonisti possono accentuare gli effetti cardiovascolari. Verifica terapia concomitante, tollerabilità, sintomi respiratori e frequenza cardiaca secondo il piano assistenziale. Il controllo della pressione intraoculare richiede valutazione oculistica.'],
 ['Limiti','Riferimenti britannici e statunitensi. Nessun calcolo di dose o di concentrazione. Per l’uso in Italia occorrono prescrizione e scheda tecnica della formulazione effettiva.']
 ],[drug,smpc,drops,glaucoma,flow]]
}
export const eyeProcedure={title:'Instillazione di collirio',summary:'Caso adulto con timololo prescritto. La scena ravvicinata mostra i gesti principali in tempi abbreviati. Prima di procedere valgono le verifiche di identità, prescrizione, occhio e consenso del protocollo locale.',sources:[moor,drops,smpc],steps:[
 ['Sicurezza','L’anamnesi riporta asma pregressa. Come gestisci la prescrizione di timololo?','Sospendo la procedura e chiedo una verifica al prescrittore','Procedo perché si tratta di un collirio','Anche una storia di asma è una controindicazione. I passi seguenti riguardano un secondo paziente già valutato e idoneo.'],
 ['Preparazione','Per il secondo paziente hai verificato prescrizione e lato. Cosa controlli prima di aprire il flacone?','Scadenza, validità dopo apertura e igiene delle mani','Mi basta riconoscere il colore del tappo','Segui il foglietto del prodotto. Agita solo se previsto.'],
 ['Sede','La persona inclina il capo indietro e guarda in alto. Dove prepari la tasca?','Abbasso con delicatezza la palpebra inferiore','Premo al centro della cornea','La tasca congiuntivale inferiore accoglie la goccia.'],
 ['Instillazione','Come mantieni il beccuccio durante l’instillazione?','Distante da cute, ciglia e occhio','Appoggiato alle ciglia per stabilizzarlo','Il contatto può contaminare il flacone. Se avviene, interrompi e segui le indicazioni per la sostituzione.'],
 ['Dopo la goccia','Quale gesto riduce l’assorbimento sistemico del timololo in questo esempio?','Chiudo delicatamente l’occhio e comprimo l’angolo vicino al naso per due minuti','Strofino le palpebre','La pressione va applicata delicatamente all’angolo interno. L’animazione abbrevia il tempo.'],
 ['Sorveglianza','Dopo la procedura compare difficoltà respiratoria. Come reagisci?','Attivo subito la valutazione urgente prevista dal protocollo','Attendo la prossima somministrazione','Il broncospasmo è un possibile effetto sistemico grave. Registra prodotto, lato, ora, risposta e interventi secondo il protocollo.']
]}
export const visionCases=[
 ['eye',2,'La zona opaca si trova nel cristallino. Quale reperto è rappresentato?',['Cataratta','Opacità della cornea','Lesione della retina'],0,'Nella cataratta si riduce la trasparenza del cristallino.'],
 ['eye',3,'Una pressione intraoculare nei limiti esclude da sola il glaucoma?',['Sì','No'],1,'Il danno del nervo ottico può verificarsi anche a pressione normale.'],
 ['timolol',2,'Che cosa rappresenta la riduzione dei traccianti con timololo?',['Rigenerazione del nervo','Dilatazione della pupilla','Minore produzione di umore acqueo'],2,'Il modello illustra un meccanismo qualitativo, senza stimare la pressione.']
]
const V=(...a)=>new T.Vector3(...a),{sin,cos,PI}=Math
function path(ctx,name,col,points,w){
 let curve=new T.CatmullRomCurve3(points.map(p=>V(...p)))
 let m=ctx.mesh(new T.TubeGeometry(curve,34,w,8),col,name)
 return {curve,m}
}
function shell(ctx,name,col,profile,opacity=1){
 const points=profile.map(([x,r])=>new T.Vector2(r,x))
 const g=new T.LatheGeometry(points,64,PI/2,PI)
 g.rotateZ(-PI/2)
 return ctx.mesh(g,col,name,0,0,0,opacity)
}
export function eyeball(ctx){
 const {ball,mesh,n,k,motions}=ctx,cloud=k==='eye'&&n===2,water=k==='timolol'||n===3
 for(const [name,col,r,thick] of [['Sclera',0xe8d8ba,1.76,.10],['Coroide',0x943631,1.658,.08],['Retina',0xe8875a,1.576,.05]]){
  let outer=[],inner=[]
  for(let i=0;i<=70;i++){
   let a=.665+i*(PI-.665)/70
   outer.push([-r*cos(a),r*sin(a)]);inner.unshift([-(r-thick)*cos(a),(r-thick)*sin(a)])
  }
  shell(ctx,name,col,[...outer,...inner,outer[0]])
  for(let sign of [-1,1]){
   let pts=[],ids=[]
   for(let j=0;j<outer.length;j++){
    for(let [x,y] of [outer[j],inner[inner.length-1-j]])pts.push(x,sign*y,.001)
    let a=2*j
    if(j)ids.push(a-2,a-1,a,a,a-1,a+1)
   }
   let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setIndex(ids);g.computeVertexNormals();mesh(g,col,name)
  }
 }
 shell(ctx,'Cornea',0x8fe6fb,[[-1.38,1.09],[-1.63,.88],[-1.84,.56],[-1.92,.28],[-1.94,0],[-1.87,0],[-1.85,.28],[-1.77,.56],[-1.56,.86],[-1.31,1.03],[-1.38,1.09]],.76)
 shell(ctx,'Corpo vitreo',0x8acbd1,Array.from({length:64},(_,i)=>{let a=.93+i*(PI-.93)/63;return [-1.52*cos(a),1.52*sin(a)]}),.16)
 shell(ctx,'Iride',0x3e9a85,[[-1.32,1.01],[-1.41,.57],[-1.39,.29],[-1.34,.29],[-1.35,.61],[-1.27,1],[-1.32,1.01]])
 shell(ctx,'Corpo ciliare',0x993743,[[-1.32,1.03],[-1.08,.82],[-.71,1.34],[-1.31,1.04]])
 shell(ctx,'Trabecolato',0xcda663,[[-1.43,.97],[-1.35,.93],[-1.35,1.035],[-1.43,.97]])
 for(let i=0;i<=24;i++){
  let a=i*PI/24
  ball('Processi ciliari',i%2?0xa44948:0xcb5a52,-1.09,.86*cos(a),-.86*sin(a),.13,.067,.067)
  let m=mesh(new T.CylinderGeometry(.009,.009,.28,6),0xf9e6c6,'Fibre zonulari',-1.026,.701*cos(a),-.701*sin(a))
  m.rotation.x=-a
 }
 ball('Cristallino',0xb6dce9,-1.04,0,0,.289,.612,.612).material.setValues({transparent:true,opacity:.46,depthWrite:false})
 if(cloud){
  ball('Opacità del cristallino',0xeac88c,-1.04,0,0,.19,.396,.396)
  for(let i=0;i<60;i++){
   let a=i*2.4,r=.31*Math.sqrt(i/60)
   ball('Opacità del cristallino',i%3?0xeed7ab:0xc9a265,-1.04+.115*sin(i),r*sin(a),r*cos(a),.055,.084,.085)
  }
 }
 path(ctx,'Nervo ottico',0xe7be86,[[1.49,-.25,0],[1.84,-.31,0],[2.15,-.45,-.08],[2.52,-.55,-.15]],.16)
 ball('Disco ottico',0xffdc98,1.505,-.26,0,.05,.164,.1)
 for(let s of [-1,1])for(let i=0;i<4;i++){
  let pts=Array.from({length:20},(_,j)=>{
   let a=j/19,u=-.17+s*a*(.55+i*.26),v=a*(1.15-.28*i)+.03*sin(14*a)
   return [1.507*cos(u)*cos(v),1.507*sin(u),-1.507*cos(u)*sin(v)]
  })
  path(ctx,'Vasi retinici',i%2?0xad2726:0x752a3c,pts,.012)
 }
 if(water){
  const slow=n!==0,treated=k==='timolol'&&n===2
  for(let s of [-1,1]){
   let curve=new T.CatmullRomCurve3([[-1.19,.783],[-1.26,.526],[-1.31,.31],[-1.43,.198],[-1.61,.39],[-1.51,.77],[-1.4,.953]].map(([x,y])=>V(x,y*s,.014)))
   for(let j=0;j<(treated?5:10);j++){
    let m=ball('Umore acqueo',0x42ebff,0,0,0,.029)
    motions.push(t=>{let u=(t*.21+j/(treated?5:10))%1;m.position.copy(curve.getPointAt(slow?1-(1-u)**2:u));m.scale.setScalar(.032*Math.min(1,20*u,20*(1-u)))})
   }
  }
 }else if(n){
  for(let i=-2;i<=2;i++){
   let last=[1.49,cloud?.48*i:0,.02],{curve,m}=path(ctx,'Luce · schema',0xffcc55,[[-2.63,i*.183,.02],[-1.91,i*.183,.02],[-1.39,i*.11,.02],[-1.04,i*.085,.02],[-.775,i*.078,.02],last],.006)
   m.material.emissive.setHex(0x865212)
   let p=ball('Luce · schema',0xffeb93,0,0,0,.033)
   motions.push(t=>p.position.copy(curve.getPointAt(t*.45%1)))
  }
 }
}
export function eyeCare(ctx,step){
 const {mesh,ball,motions}=ctx
 // Supine teaching view, medial corner on the viewer's right.
 const closed=step>=4,pocket=step===2||step===3
 ball('Sclera',0xfff4e3,0,-.32,-.04,1.51,.91,.72)
 if(!closed){
  let y=pocket?-.04:-.32
  ball('Iride',0x398477,0,y,.617,.453,.453,.092)
  ball('Pupilla',0x1b1715,0,y,.69,.206,.206,.048)
  ball('Riflesso',0xffffff,-.14,y+.12,.735,.05)
 }
 for(let side of [-1,1]){
  const xyz=[],idx=[],rim=[]
  for(let i=0;i<=80;i++){
   let x=i/40-1,r=Math.max(0,1-x*x),y=-.32+.089*x+(closed?-.09:side>0?.59:pocket?-.77:-.46)*r
   rim.push([1.54*x,y,.29+.49*r])
   for(let j=0;j<=16;j++){
    let t=j/16
    xyz.push(1.54*x*(1+.54*t),y+side*1.52*t,.29+.49*r+.12*sin(t*PI)-.44*t*t)
    let a=i*17+j
    if(i<80&&j<16)idx.push(a,a+1,a+17,a+1,a+18,a+17)
   }
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setIndex(idx);g.computeVertexNormals()
  mesh(g,0xd18c6c,side>0?'Palpebra superiore':'Palpebra inferiore')
  path(ctx,'Margine palpebrale',0xad574d,rim,.04)
  if(side<0&&pocket)path(ctx,'Tasca congiuntivale',0xed837a,rim.slice(16,65).map(([x,y,z])=>[x,y+.073,z]),.088)
  if(side>0)for(let i=5;i<75;i+=2){
   let [x,y,z]=rim[i]
   path(ctx,'Ciglia',0x522a1e,[[x,y,z],[x*.99,y+.04,z+.09],[x*1.04,y+.15,z+.16]],.011)
  }
 }
 if(!closed){
  let x=step<2?1.98:-.35,y=step<2?1.3:.58
  for(let [label,r1,r2,h,dy,col] of [['Flacone',.33,.33,.86,.89,0xe6f3ff],['Etichetta',.338,.338,.33,.88,0x227e90],['Collo',.21,.21,.18,.37,0xafd6dc],['Beccuccio',.15,.048,.3,.13,0xe4f0ef]]){
   mesh(new T.CylinderGeometry(r1,r2,h,32),col,label,x,y+dy,1.6)
  }
  if(step===3){
   let drop=ball('Goccia simulata',0x49d6ee,x,y,1.6,.062)
   motions.push(t=>{let u=Math.min(1,t/1.3);drop.position.set(x,y-1.49*u*u,1.6-.81*u);drop.scale.set(.071+.1*u**8,.085-.06*u**8,.07)})
  }
 }else if(step===4){
  let m=ball('Polpastrello · angolo nasale',0xe8a588,1.56,-.27,1,.34,.43,.48)
  motions.push(t=>m.position.z=1.48-.72*Math.min(1,t))
 }
}

