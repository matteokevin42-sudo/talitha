// Contenuti della pagina iniziale e delle sezioni: quali copertine mostrare e cosa aprono.
import {fila,griglia,tessera,recenti,slug} from './vetrina.js'
import {COPERTINE} from './copertine.js'
import {TOUR} from './tour.js'
export const cop=n=>COPERTINE.has(n)?n:''
const VISTE=[['Muscoli','Muscolatura disponibile'],['Cranio','Cranio e mandibola'],['Cuore e coronarie'],['Encefalo'],['Polmoni e bronchi','Polmoni, bronchi e diaframma'],['Fegato e pancreas','Fegato, colecisti, pancreas e dotti'],['Reni','Reni e vie escretrici'],['Arterie','Albero arterioso disponibile'],['Vene','Rete venosa disponibile'],['Colonna vertebrale','Colonna vertebrale e dischi'],['Ginocchio','Ginocchio · legamenti e menischi'],['Mano','Mano · muscoli intrinseci'],['Spalla','Spalla · muscoli'],['Muscoli mimici'],['Nervi cranici'],['Plesso brachiale'],['Orecchio','Orecchio medio e interno'],['Occhi','Bulbi, nervi ottici e muscoli oculari'],['Laringe'],['Intestino tenue','Tenue e giunzione ileocecale'],['Denti e gengiva','Gengiva e denti'],['Linfonodi','Stazioni linfonodali'],['Bacino','Bacino osseo'],['Mammella','Mammelle e ghiandola mammaria','l-breast-0'],['Utero e ovaie','Utero, tube e ovaie','l-female-0']]
const RILIEVO=['Infarto miocardico','Ictus cerebrale','Polmonite','Artrosi','Cirrosi epatica','Embolia polmonare','Appendicite','Frattura del braccio o del polso','Tubercolosi','Aneurisma dell’aorta addominale','Calcolosi renale','Endometriosi','Aneurisma cerebrale','Psoriasi','Pleurite','Diverticolite','Osteoporosi','Sclerosi multipla','Gotta','Ulcera gastrica','Scompenso cardiaco','Calcolosi biliare','Tumore del polmone','Ernia iatale','Meningite infettiva','Cardiomiopatie','Glomerulonefrite','Fibromi uterini']
const ORGANI=['heart','brain','eye','ear','renal','liver','stomach','pancreas','larynx','thyroid','breast','knee','incisor','bladder','adrenal','lymph','female','male','bowel','copd']
const TESSUTI=['muscle','neuron','skin','bone','connective','epi']
const MOTO=[['Conduzione cardiaca','heart',1],['Valvole cardiache','valves',0],['Contrazione del sarcomero','muscle',1],['Impulso nervoso','neuron',2],['Nefrone','renal',1],['Circolazione del liquor','brain',1],['Udito','ear',0],['Percorso della luce','eye',1],['Insulina e glucosio','diabetes',0],['Alveoli e scambi','copd',0],['Ciclo cardiaco','cycle',0],['Corde vocali','larynx',1],['Peristalsi','bowel',0]]
const ESAMI=[['RM encefalo','mri'],['TC torace','tc-torace'],['TC addome','tc-addome'],['TC pelvi','tc-pelvi'],['RM addome','rm-addome'],['RX torace','rx']]
export function pagine(X){
 const lab=(k,n=0,t)=>X.catalog[k]&&{t:t||X.catalog[k][0],img:cop('l-'+k+'-'+n)||cop('l-'+k+'-0'),icona:'box',tinta:X.tintaLab(k),fn:()=>X.lesson(k,n)}
 const pat=(e,i,a,solo)=>{const [t,s]=typeof e==='string'?X.autori.get(e)||[]:e;return t&&{t,s:solo?'':s,img:cop('p-'+slug(t)),icona:'activity',tinta:s,fn:()=>X.scheda(t)}}
 const viste=()=>VISTE.map(([t,v=t,im])=>{const k=X.chiaveVista(v);return k&&{t,img:cop(im||'v-'+slug(v)),tinta:'atlante',icona:'person-standing',fn:()=>X.vista(k,t,v)}}).filter(Boolean)
 const percorsi=()=>TOUR.map((t,i)=>({t:t.t,s:t.c.length+' tappe',img:cop('t-'+slug(t.t)),tinta:'studio',icona:'route',fn:()=>X.percorso(i)}))
 const esami=()=>ESAMI.map(([t,k])=>({t,img:cop('r-'+k),tinta:'immagini',icona:'scan-line',fn:()=>X.lesson(k)}))
 const moto=()=>MOTO.map(([t,k,n])=>({...lab(k,n,t),badge:'Animato'})).filter(x=>x.fn)
 const quiz=()=>[['nomi','Che cos’è?','Riconosci la struttura','v-cranio-e-mandibola'],['muscoli','Muscoli','Innervazione e azione','v-spalla-muscoli'],['aree','Aree sull’osso','Origini e inserzioni','v-bacino-osseo'],['patologie','Riconosci la patologia','Osserva e scegli','p-infarto-miocardico']].map(([m,t,s,i])=>({t,s,img:cop(i),tinta:'pratica',icona:'target',fn:()=>X.quiz(m)}))
 const assist=()=>[['CVP, PICC, Midline e CVC','access'],['Medicazione di una ferita','wound'],['Riconosci le provette','tubes'],['Aghi e cateteri','devices'],['Lesione da pressione','pressure'],['Gocce auricolari','otic']].map(([t,k])=>lab(k,0,t)).filter(Boolean)
 const oggi=()=>{const a=RILIEVO.filter(t=>X.autori.has(t)&&X.visibile(t)),d=Math.floor(Date.now()/864e5)%a.length;return [...a.slice(d),...a.slice(0,d)].slice(0,14).map(pat).filter(Boolean)}
 const riprendi=()=>recenti().map(r=>r.tipo==='pat'?pat(r.k):r.tipo==='lab'?lab(r.k,r.n):r.tipo==='vista'?X.chiaveVista(r.k)&&{t:r.t,img:cop('v-'+slug(r.k)),tinta:'atlante',fn:()=>X.vista(X.chiaveVista(r.k),r.t,r.k)}:null).filter(Boolean)
 const gruppi=()=>{const g=new Map;for(const e of X.archivio){if(!g.has(e[1]))g.set(e[1],[]);g.get(e[1]).push(e)}return [...g].map(([s,l])=>[s,l.sort((a,b)=>a[0].localeCompare(b[0],'it'))]).sort((a,b)=>b[1].length-a[1].length)}
 return {
  casa(el){
   el.replaceChildren();const r=riprendi(),f=X.preferiti()
   if(r.length)fila(el,'Riprendi da qui',r)
   fila(el,'Esplora il corpo',viste(),{tutto:X.indice,etichetta:'Indice'})
   fila(el,'Patologie in 3D',oggi(),{forma:'poster',tutto:X.patologie})
   fila(el,'Percorsi guidati',percorsi(),{forma:'larga'})
   fila(el,'Allenati',quiz(),{tutto:X.esercizi})
   if(f.length)fila(el,'Preferiti',f.map(x=>{const v=x.kind==='card'?pat(x.key):X.catalog[x.key]?lab(x.key,x.stage||0,x.title):{t:x.title,icona:'star',tinta:'atlante'};return {...(v||{t:x.title,icona:'star'}),fn:()=>X.riapri(x)}}))
   fila(el,'Dentro gli organi',ORGANI.map(k=>lab(k)).filter(Boolean),{tutto:X.interni})
   fila(el,'Il corpo in movimento',moto(),{forma:'larga',tutto:X.fisiologia})
   fila(el,'Radiologia',esami(),{tutto:X.radiologia})
   fila(el,'Tessuti e cellule',TESSUTI.map(k=>lab(k)).filter(Boolean),{tutto:X.microscopia})
   fila(el,'Pratica assistenziale',assist(),{forma:'larga',tutto:X.procedure})
  },
  gruppi,pat,quiz,assist,esami,lab,
  simili:t=>{const s=X.autori.get(t)?.[1];return X.archivio.filter(e=>e[1]===s&&e[0]!==t&&X.visibile(e[0])).slice(0,14).map(e=>pat(e,0,0,1))},
  sfoglia:()=>[['Patologie','activity','Cardiovascolare',X.patologie,'p-infarto-miocardico'],['Radiologia','scan-line','immagini',X.radiologia,'r-tc-torace'],['Fisiologia','heart-pulse','Digerente',X.fisiologia,'l-heart-1'],['Microscopia','microscope','micro',X.microscopia,'l-connective-0'],['Procedure','stethoscope','pratica',X.procedure,'l-access-0'],['Anatomia interna','layers','Urinario',X.interni,'l-renal-0'],['Patologia generale','network','Tegumentario',X.generale,'l-general-4'],['Teoria e appunti','book-open','studio',X.teoria,'l-neuron-0']].map(([t,icona,tinta,fn,i])=>({t,icona,tinta,fn,img:cop(i)}))
 }
}

// Copertine delle schede di sezione, per titolo.
export const COPERTA={'Torrente circolatorio':['v-albero-arterioso-disponibile','Cardiovascolare'],'Conduzione cardiaca':['l-heart-1','Cardiovascolare'],'Valvole cardiache':['l-valves-0','Cardiovascolare'],'Ciclo cardiaco':['l-cycle-0','Cardiovascolare'],'Circuiti vascolari':['l-circulation-0','Cardiovascolare'],'Alveoli e scambi':['l-copd-0','Respiratorio'],'Corde vocali':['l-larynx-1','Respiratorio'],'Nefrone':['l-renal-1','Urinario'],'Vescica':['l-bladder-0','Urinario'],'Peristalsi':['l-bowel-0','Digerente'],'Pancreas esocrino':['l-pancreas-1','Digerente'],'Impulso nervoso':['l-neuron-1','Nervoso'],'Circolazione del liquor':['l-brain-1','Nervoso'],'Udito':['l-ear-0','Nervoso'],'Organo del Corti':['l-ear-3','Nervoso'],'Percorso della luce':['l-eye-1','Nervoso'],'Contrazione del sarcomero':['l-muscle-1','Muscoloscheletrico'],'Insulina e glucosio':['l-diabetes-0','Endocrino'],'Follicoli tiroidei':['l-thyroid-1','Endocrino'],'Secrezione del latte':['l-breast-1','Riproduttivo'],'Percorso dell’ovocita':['l-female-0','Riproduttivo'],'Linfonodo':['l-lymph-1','Linfatico'],
'Anatomia e rapporti':['v-cranio-e-mandibola','atlante'],'Fisiologia':['l-heart-1','Cardiovascolare'],'Patologia generale':['l-general-4','Tegumentario'],'Patologia':['p-infarto-miocardico','Cardiovascolare'],'Procedure':['l-access-0','pratica'],'Patologie':['p-infarto-miocardico','Cardiovascolare'],'Radiologia':['r-tc-torace','immagini'],'Microscopia':['l-connective-0','micro'],'Teoria':['l-neuron-0','studio'],'Esercizi':['v-spalla-muscoli','pratica']}
