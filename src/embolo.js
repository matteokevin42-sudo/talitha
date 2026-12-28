import * as T from 'three'
import {stream} from './bloodstream.js'
const cdc=['CDC · About Venous Thromboembolism','https://www.cdc.gov/blood-clots/about/index.html']
const nh='https://www.nhlbi.nih.gov/health/'
const dx=['NIH · NHLBI · Venous Thromboembolism, Diagnosis',nh+'venous-thromboembolism/diagnosis']
const tx=['NIH · NHLBI · Venous Thromboembolism, Treatment',nh+'venous-thromboembolism/treatment']
const anatomy=['NIH · NHLBI · How Blood Flows through the Heart',nh+'heart/blood-flow']
const ema=['EMA · Eliquis, RCP europeo · §§ 4.1–4.5, 4.8, 5.1–5.2','https://www.ema.europa.eu/en/documents/product-information/eliquis-epar-product-information_en.pdf']
export const vascular={
 vte:['Tromboembolia venosa',null,'trombosi venosa profonda embolia polmonare coagulo TVP EP TEP DVT PE embolo trombo',['Vena pervia','Trombosi profonda','Distacco','Embolia polmonare'],[
 ['Che cosa cambia','La TVP è la formazione di un trombo in una vena profonda, spesso in una gamba. Il trombo può restringere il lume. Il distacco di un frammento è una possibile complicanza. Le viste sono esempi distinti.'],
 ['Percorso','Dalla gamba il frammento può raggiungere la vena cava inferiore, l’atrio destro e il ventricolo destro, quindi fermarsi in un ramo arterioso polmonare. Il sangue in quel ramo incontra un ostacolo.'],
 ['Fattori di rischio','Intervento chirurgico, immobilità, danno venoso, tumore e precedenti episodi tromboembolici sono elementi da ricercare. Più fattori possono coesistere.'],
 ['Riconoscimento','La TVP può passare inosservata o dare dolore, calore e gonfiore monolaterale. Dispnea improvvisa, dolore toracico, emottisi o sincope possono accompagnare una embolia. Richiedono valutazione di emergenza.'],
 ['Accertamenti','L’ecografia venosa studia i vasi della gamba. L’angio-TC polmonare può individuare emboli nelle arterie polmonari. Un D-dimero elevato da solo non conferma la diagnosi.'],
 ['Terapia e sorveglianza','Gli anticoagulanti limitano l’estensione e la formazione di trombi. In casi selezionati si considerano trombolisi o rimozione. In terapia controllare i segni di sanguinamento. Non modificare la terapia autonomamente.'],
 ['Come leggere la sezione','Il lume è aperto longitudinalmente nelle prime tre viste. Il flusso va da sinistra a destra. Nell’ultima il frammento si arresta in una biforcazione polmonare. Geometria, colore dorato del frammento e velocità sono didattici. Il modello non stima la gravità.']],[cdc,anatomy,dx,tx]],
 apix:['Apixaban',null,'eliquis anticoagulante orale TVP embolia polmonare fattore Xa',['Fattore Xa','Legame','Inibizione'],[
 ['Classe e indicazioni','Anticoagulante orale diretto. Tra le indicazioni nell’adulto figurano trattamento della TVP e dell’embolia polmonare e prevenzione delle recidive. Per formulazioni e condizioni d’uso consulta il RCP.'],
 ['Bersaglio','Il fattore Xa partecipa alla conversione della protrombina in trombina. Apixaban ne occupa reversibilmente il sito attivo, riducendo la generazione di trombina. Non scioglie direttamente un trombo.'],
 ['Farmacocinetica','Dopo assunzione orale il farmaco viene assorbito e passa in circolo. Il metabolismo coinvolge principalmente CYP3A4/5. L’eliminazione comprende vie renali e non renali.'],
 ['Rischi e interazioni','Il sanguinamento clinicamente significativo in atto è una controindicazione. Verificare funzione renale, malattia epatica e terapie concomitanti, in particolare altri anticoagulanti, antiaggreganti e forti inibitori congiunti di CYP3A4 e P-gp. Elenco parziale.'],
 ['Assistenza','Ricercare perdite ematiche e possibili segni di anemia. Riferire immediatamente sanguinamenti importanti. Ricordare di comunicare la terapia prima di interventi e di non sospenderla autonomamente.'],
 ['Limiti','Schema del bersaglio fuori scala. I profili illustrano il principio di occupazione del sito. Non sono strutture cristallografiche né una stima quantitativa dell’effetto.']],[ema,tx]]
}
export const vteCare={title:'Sospetta tromboembolia nel postoperatorio',summary:'Caso adulto simulato in reparto. Riconosci i segnali e comunica il cambiamento clinico. Le scene indicano il meccanismo possibile, senza stabilire una diagnosi per il paziente.',sources:[cdc,dx,tx,ema],steps:[
 ['Rischio','Un paziente è stato operato e rimane immobile. Cosa registri?','Intervento e ridotta mobilità aumentano il rischio','L’intervento esclude una trombosi','Entrambi possono contribuire al rischio tromboembolico.'],
 ['Gamba gonfia','Compaiono dolore e gonfiore monolaterale. Come interpreti il cambiamento?','Segnalo subito il sospetto e richiedo valutazione','Attendo la comparsa di dispnea','La TVP può dare sintomi locali e richiede valutazione tempestiva.'],
 ['Indagini','Quale esame può studiare direttamente le vene della gamba?','Ecografia venosa','Radiografia del torace','L’ecografia può identificare un trombo nel distretto esplorato.'],
 ['Deterioramento','Il paziente riferisce dispnea improvvisa e dolore toracico. Qual è la priorità?','Attivo subito la risposta di emergenza del reparto','Rimando alla visita programmata','Il quadro è compatibile con una possibile embolia polmonare e richiede assistenza immediata.'],
 ['Dopo la valutazione','Il team conferma una embolia. Che cosa può mostrare l’angio-TC polmonare?','Un difetto di riempimento nel ramo arterioso interessato','Soltanto la struttura delle ossa','La TC con contrasto dedicata studia le arterie polmonari. La scena è uno schema anatomico.'],
 ['Sorveglianza','Dopo stabilizzazione e prescrizione di un anticoagulante compare sanguinamento importante. Come reagisci?','Allerto immediatamente il team','Lo considero sempre innocuo','L’emorragia è una complicanza potenzialmente grave. Segui il protocollo di emergenza locale.']]}
export function fragment(){
 let g=new T.SphereGeometry(1,28,18),p=g.attributes.position
 for(let i=0;i<p.count;i++){
  let x=p.getX(i),y=p.getY(i),z=p.getZ(i),r=1+.09*Math.sin(x*11+y*3)*Math.cos(7*z-y*4)+.04*Math.sin(16*y)
  p.setXYZ(i,x*r,y*r+.12*Math.sin(4*x),z*r)
 }
 g.computeVertexNormals();return g
}
export function vascularScene({k,n,mesh,ball,motions}){
 if(k==='apix'){
  let body=mesh(new T.TorusGeometry(.91,.42,32,64,Math.PI*1.6),0x418fa2,'Fattore Xa',-.65,0,0)
  body.rotation.z=.2*Math.PI
  for(let i=0;i<14;i++){
   let t=.22*Math.PI+i*.12*Math.PI
   ball('Fattore Xa',0x328193,-.65+.95*Math.cos(t),.95*Math.sin(t),.18,.27+.07*Math.sin(5*i))
  }
  for(let sign of [-1,1])ball('Sito attivo',0xfac26f,.08,.37*sign,.14,.24,.14,.28)
  let ligand=mesh(fragment(),0x76eabe,'Apixaban')
  ligand.scale.set(.36,.19,.23)
  function move(t){let u=n===0?0:n===2?1:T.MathUtils.smoothstep(Math.min(t%6,6-t%6),0,2);ligand.position.set(1.84-u*1.75,.65*(1-u),.15)}
  move(0);if(n===1)motions.push(move);return
 }
 const lung=n===3
 function vessel(label,points,r,stop=false){
  let curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  let wall=mesh(new T.TubeGeometry(curve,64,r,32),lung?0x7188c4:0x567ca4,label,0,0,0,.32)
  wall.material.depthWrite=false
  if(!lung){
   let g=wall.geometry,idx=g.index.array,kept=[]
   for(let j=0;j<idx.length;j+=3)if(g.attributes.position.getZ(idx[j])<=.34)kept.push(idx[j],idx[j+1],idx[j+2])
   g.setIndex(kept)
  }
  if(!stop){
   let path=curve
   if(n===1||n===2)path=new T.CatmullRomCurve3([[-2.2,0,0],[-1.6,-.19,0],[-.65,-.42,0],[.45,-.26,0],[1.35,0,0],[2.2,0,0]].map(p=>new T.Vector3(...p)))
   let tube=mesh(new T.TubeGeometry(path,66,r*(n===1||n===2?.24:.42),14),0xffffff,'Flusso venoso')
   if(lung)tube.name='Flusso arterioso polmonare'
   let blood=stream(tube,0x317dd2,3);blood.move(0);motions.push(t=>blood.move(t*(n===1||n===2?.57:1.04)))
  }
 }
 if(lung){
  vessel('Arteria polmonare',[[-2.2,0,0],[-1,0,0],[0,0,0]],.5)
  vessel('Ramo pervio',[[0,0,0],[.8,-.52,0],[2.04,-1.34,.12]],.32)
  vessel('Ramo ostruito',[[0,0,0],[.8,.52,0],[2.04,1.34,-.12]],.32,true)
  let clot=mesh(fragment(),0xffb94a,'Embolo',.61,.39,0);clot.rotation.z=.58;clot.scale.set(.52,.3,.3)
 }else{
  vessel('Vena profonda',[[-2.2,0,0],[0,0,0],[2.2,0,0]],.69)
  if(n){
   let thrombus=mesh(fragment(),0x9d2937,'Trombo aderente',-.7,.23,0)
   thrombus.scale.set(.94,.39,.45)
   let tail=mesh(fragment(),n===2?0xffb94a:0xb4343e,n===2?'Frammento mobile':'Trombo aderente',.19,.17,0)
   tail.scale.set(.41,.235,.22)
   if(n===2)motions.push(t=>{let u=T.MathUtils.smoothstep(t%5,.5,3.8);tail.position.set(.19+1.6*u,.17+.05*Math.sin(u*6),.07*u);tail.rotation.x=u*2})
  }
 }
}

