import * as T from 'three'
import {stream} from './bloodstream.js'
const nih='https://www.niddk.nih.gov/health-information/diabetes/overview/'
export const diabetes=['Diabete e insulina','Pancreas','diabete mellito pancreas cellule beta isole insulinoresistenza glucosio GLUT4 iperglicemia DM1 DM2 T1D T2D',['Dopo il pasto','Tipo 1 autoimmune','Tipo 2 · compenso','Tipo 2 · deficit relativo'],[
 ['Come leggere il modello','Due sedi a scale diverse. A sinistra un gruppo di cellule beta pancreatiche, al centro il sangue, a destra una porzione di cellula muscolare. In turchese l’insulina, in oro il glucosio. Il collegamento riassume il trasporto attraverso circolo portale, fegato e circolo sistemico. I due tessuti non sono adiacenti.'],
 ['Risposta fisiologica','L’aumento del glucosio stimola la secrezione di insulina dai granuli delle cellule beta. Nel muscolo il segnale insulinico aumenta la presenza di trasportatori GLUT4 sulla membrana e favorisce l’ingresso di glucosio. L’insulina non trasporta direttamente il glucosio.'],
 ['Diabete di tipo 1','Nella forma autoimmune, la risposta immunitaria danneggia le cellule beta. Una grave carenza di insulina riduce la captazione insulinodipendente e favorisce l’iperglicemia. La terapia insulinica è necessaria. Non si tratta di una fase del tipo 2.'],
 ['Diabete di tipo 2','Muscolo, fegato e tessuto adiposo possono rispondere meno all’insulina. All’inizio il pancreas può compensare aumentando la secrezione, anche prima del diabete manifesto. Quando la secrezione non copre il fabbisogno la glicemia può aumentare. Gli esempi non descrivono una progressione obbligata.'],
 ['Possibili conseguenze','Nel tempo il diabete può danneggiare piccoli vasi, retina, reni e nervi e aumentare il rischio cardiovascolare. Diminuzione della sensibilità e problemi circolatori possono favorire lesioni del piede. Le viste collegate confrontano esempi di danno retinico, renale e nervoso con un riferimento anatomico.'],
 ['Limiti','Animazione qualitativa. Le molecole sono simboli ingranditi, i loro numeri non indicano concentrazioni. I trasportatori mostrati rappresentano la quota reclutata dall’insulina. Non sono simulati la produzione epatica di glucosio, l’esercizio e le altre vie di captazione.']
],[['NIDDK · Type 1 Diabetes',nih+'what-is-diabetes/type-1-diabetes'],['NIDDK · Type 2 Diabetes',nih+'what-is-diabetes/type-2-diabetes'],['NIDDK · Insulin Resistance & Prediabetes',nih+'what-is-diabetes/prediabetes-insulin-resistance'],['NIDDK · Diabetic Eye Disease',nih+'preventing-problems/diabetic-eye-disease'],['Regulation of Insulin Synthesis and Secretion · 2013','https://pmc.ncbi.nlm.nih.gov/articles/PMC3934755/'],['The cell biology of systemic insulin function · 2018','https://pmc.ncbi.nlm.nih.gov/articles/PMC6028526/']]]
export const metabolicCases=[
 ['diabetes',1,'Autoimmunità diretta contro le cellule beta. Quale difetto prevale?',['Ridotta secrezione insulinica','Aumento dei recettori muscolari','Ostruzione del dotto pancreatico'],0,'La perdita delle cellule beta compromette la produzione di insulina.'],
 ['diabetes',2,'La risposta muscolare all’insulina è ridotta, ma la glicemia è ancora compensata. Quale meccanismo può spiegarlo?',['Perdita completa delle cellule beta','Maggiore secrezione insulinica','Scomparsa del glucosio dalla dieta'],1,'Le cellule beta possono aumentare la secrezione in risposta alla minore sensibilità dei tessuti.'],
 ['diabetes',0,'Quale struttura facilita il passaggio del glucosio nel muscolo in risposta all’insulina?',['Granulo secretorio','Capillare pancreatico','Trasportatore GLUT4'],2,'Il segnale dell’insulina favorisce il trasferimento di GLUT4 sulla membrana muscolare.'],
 ['fat',2,'Due persone hanno lo stesso indice di massa corporea. Che cosa non si può dedurre dal solo indice?',['Il rapporto peso / statura al quadrato','La distribuzione del grasso viscerale','Il valore numerico dell’indice'],1,'La distribuzione dei depositi richiede informazioni aggiuntive. La forma esterna non identifica i depositi interni.']
]
export const explanation=[
 'Dopo un pasto le cellule beta liberano insulina. Segui i simboli dorati che attraversano GLUT4 nel muscolo.',
 'Esempio avanzato di tipo 1. Restano poche cellule beta funzionanti. Il segnale insulinico è scarso.',
 'Resistenza compensata. Aumenta la secrezione di insulina per sostenere la captazione muscolare.',
 'La secrezione non basta a compensare la resistenza. Osserva il glucosio che rimane in circolo.'
]
const {sin,cos,PI}=Math
export function metabolism({n,ball,mesh,motions}){
 let beta=n===1?1:6,release=[8,1,14,5][n],transport=[4,1,4,2][n]
 const tube=(points,r,col,name,alpha=1)=>mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),48,r,16),col,name,0,0,0,alpha)
 const line=Array.from({length:13},(_,i)=>[-.13+.11*sin(i*.52),1.68-i*.28,-.05])
 const blood=tube(line,.31,0xb03047,'Circolo sanguigno',.56),f=stream(blood,0xc83542,2)
 motions.push(t=>f.move(t*.5))
 for(let i=0;i<beta;i++){
  const x=-1.38-.36*(i%2),y=(Math.floor(i/2)-1)*.86+(i%2?.24:-.17),z=i%2?-.25:.16
  let cell=ball('Cellula beta',0x498e9b,x,y,z,.55,.49,.43)
  cell.material.setValues({transparent:true,opacity:.43,depthWrite:false})
  ball('Nucleo della cellula beta',0x8c719c,x-.12,y,z,.2,.17,.17)
  for(let j=0;j<12;j++){
   let a=j*2.4
   ball('Granuli secretori',0x63ffe1,x+.32*cos(a),y+.32*sin(a),z+.14+.055*cos(3*a),.043)
  }
 }
 for(let i=0;i<9;i++){
  const y=(i-4)*.31
  let fiber=ball('Fibra muscolare',i%2?0xb65756:0xc56b62,1.9,y,-.15,1.06,.21,.45)
  fiber.rotation.z=.025*sin(i)
 }
 const membrane=Array.from({length:20},(_,i)=>[.89+.02*sin(i*1.4),1.47-.155*i,.28])
 tube(membrane,.057,0xf2ab85,'Membrana muscolare')
 let gates=[]
 for(let i=0;i<transport;i++){
  const y=(i-(transport-1)/2)*.62
  gates.push(y)
  for(let sign of [-1,1])ball('Trasportatore GLUT4',0x7592d1,.89,y+sign*.115,.33,.15,.06,.12)
 }
 for(let i=0;i<3;i++){
  const y=-1.23+i*1.23
  tube([[.65,y+.09,.31],[.73,y,.31],[.65,y-.09,.31]],.037,0x68c9ab,'Recettore insulinico')
  tube([[.73,y,.31],[.87,y,.31],[1.04,y,.31]],.04,0x68c9ab,'Recettore insulinico')
 }
 for(let i=0;i<release;i++){
  let m=ball('Insulina',0x40fbe4,0,0,0,.065,.044,.055)
  motions.push(t=>{
   let q=(i/release+t*.24)%1,b=(i%3-1)*1.23
   let y=n===1?-.99:(Math.floor((i%6)/2)-1)*.86-.17
   m.position.set(-1.11+1.74*q,y+(b-y)*q,.36);m.rotation.z=q*7;m.scale.setScalar(.063*Math.min(1,12*q,12*(1-q)))
  })
 }
 for(let i=0;i<18;i++){
  let m=mesh(new T.CylinderGeometry(.063,.063,.055,6),0xffc24d,'Glucosio')
  m.rotation.x=PI/2
  motions.push(t=>{
   let q=(i/18+t*.29)%1,y=gates[i%transport],cross=i<transport*3
   m.position.set(cross?-.13+2.25*q:-.14+.15*sin(i*2.2+q*3),cross?y+.23*cos(i*8)*Math.max(0,1-3*q):1.54-3.08*q,.37)
   m.rotation.y=q*PI;m.scale.setScalar(Math.min(1,14*q,14*(1-q)))
  })
 }
 motions.forEach(fn=>fn(0))
}

