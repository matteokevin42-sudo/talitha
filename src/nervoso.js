// Neurone multipolare ed encefalo in sezione. Geometria originale.
import * as T from 'three'
import {officina,V,sin,cos,PI,exp,max,min,abs,pow,liscia,caso} from './modella.js'
export function neurone(ctx){
 const o=officina(ctx),{n,motions,feed}=ctx,S=V(-1.25,.1,0),COL=0xd9896a
 o.inquadra([.35,.05,0],.94)
 // soma aperto davanti
 const forma=v=>1+.18*pow(max(0,v.x),3)+.09*sin(4*v.x+3*v.y)+.06*cos(6*v.y)
 o.massa('Soma',COL,S.toArray(),[.6,.55,.48],{arco:[.8,2*PI-.8],n:34,n2:44,forma,tex:'grana',ru:3,rv:3})
 o.massa('Citoplasma',0xf0b896,S.toArray(),[.565,.515,.44],{arco:[.8,2*PI-.8],n:26,n2:34,forma})
 o.massa('Nucleo',0x7b559c,[S.x-.06,S.y+.03,.05],.215,{n:24,n2:30,tex:'grana'});o.massa('Nucleolo',0x35204f,[S.x-.1,S.y+.09,.235],.06)
 for(let i=0;i<16;i++){const a=i*2.4,r=.3+.13*caso(i);o.massa('Corpi di Nissl',0x5f6fb5,[S.x+r*cos(a),S.y+r*.9*sin(a),.12+.08*caso(i+5)],[.06,.018,.04],{rot:[0,0,a+1.3],n:8,n2:10})}
 for(let i=0;i<8;i++){const a=i*2.4+.7,r=.33;o.massa('Mitocondri',0xe2683f,[S.x+r*cos(a),S.y+r*sin(a)*.85,.2],[.055,.026,.026],{rot:[0,0,a],n:10,n2:12})}
 for(let i=0;i<4;i++)o.tubo('Apparato di Golgi',0x56b59a,[[S.x+.2+.035*i,S.y-.2,.2],[S.x+.25+.035*i,S.y-.1,.22],[S.x+.23+.035*i,S.y+.0,.2]],.012,{seg:10,lati:6})
 // dendriti ramificati con spine
 function dendrite(p,d,l,r,liv,s){
  const pts=[p.clone()],q=p.clone(),v=d.clone()
  for(let i=0;i<6;i++){v.add(V(caso(s+i)-.5,caso(s+i+31)-.5,(caso(s+i+67)-.5)*.8).multiplyScalar(.42)).normalize();q.addScaledVector(v,l/6);pts.push(q.clone())}
  o.tubo(liv?'Ramificazioni dendritiche':'Dendriti',COL,pts,t=>r*(1.0-.5*t)*(1+(liv?0:.9*exp(-t*7))),{seg:20,lati:liv?7:12,tex:liv?'':'grana'})
  if(liv)for(let i=1;i<6;i++){const a=caso(s*3+i)*6.28,e=pts[i].clone().add(V(cos(a),sin(a),.3).multiplyScalar(.055+r));o.goccia('Spine dendritiche',0xf0b093,e.toArray(),.017,{n:5,n2:6})}
  if(liv<3)for(const k of [-1,1]){const w=v.clone().applyAxisAngle(V(0,0,1),k*(.38+.25*caso(s+k+9)));dendrite(q,w,l*.7,r*.56,liv+1,s*2+k+17)}
 }
 ;[[-.75,.7],[-1,.08],[-.72,-.72],[.02,1],[.05,-1],[-.35,.95]].forEach(([x,y],i)=>{const d=V(x,y,.12*(i%2?1:-1)).normalize();dendrite(S.clone().add(V(d.x*.5,d.y*.46,d.z*.3)),d,.55,.085,0,i*11+3)})
 // cono d'emergenza, assone, mielina
 const AX=[[-.74,.08,0],[-.45,.05,0],[.1,.1,.02],[.75,-.02,.05],[1.45,.08,0],[2.05,.02,0]]
 const ax=o.tubo('Assone',0xe7b35e,AX,t=>.058+.17*exp(-t*22),{seg:90,lati:14})
 const c=ax.userData.curva
 if(n!==1)for(let i=0;i<5;i++){
  const a=.2+i*.155,b=a+.138,pts=Array.from({length:10},(_,j)=>c.getPointAt(a+(b-a)*j/9)),aperta=n===2&&i===1
  const strati=aperta?[.15,.128,.106,.084]:[.15]
  strati.forEach((r,j)=>o.tubo('Guaina mielinica',j%2?0xd9c07c:0xf4e6b4,pts,t=>r*pow(sin(PI*min(1,max(0,.06+.88*t))),.28),{seg:22,lati:20,...(aperta?{arco:[.95-.12*j,2*PI-.95+.12*j]}:{})}))
  const m=c.getPointAt((a+b)/2);o.massa(n===2?'Oligodendrocita · nucleo':'Guaina mielinica',n===2?0x6b4a86:0xe6d49a,[m.x+.03,m.y+.15,.05],[.075,.035,.05])
  if(i<4){const q=c.getPointAt(b+.0085);o.massa('Nodo di Ranvier',0xe2683f,q.toArray(),[.022,.068,.068])}
 }
 // arborizzazione terminale
 const F=V(2.05,.02,0)
 ;[[.6,.75],[.95,.32],[1,-.1],[.8,-.5],[.45,-.85]].forEach(([x,y],i)=>{const e=F.clone().add(V(x*.85,y*.95,.12*sin(i*2)));o.tubo('Terminazioni assoniche',0xe7b35e,[F,F.clone().lerp(e,.45).add(V(.05,.06*sin(i*3),.04)),e],t=>.04*(1-.4*t),{seg:16,lati:9})
  o.massa('Bottone sinaptico',0xf0a04b,e.toArray(),[.1,.085,.085],{op:.8});for(let k=0;k<7;k++){const a=k*2.4;o.goccia('Vescicole sinaptiche',0x6fe0d0,[e.x+.05*cos(a)*Math.sqrt(k/7),e.y+.045*sin(a)*Math.sqrt(k/7),e.z+.05],.014,{n:6,n2:8})}
  o.massa('Membrana postsinaptica',COL,[e.x+.15,e.y+y*.05,e.z],[.022,.12,.1])})
 if(n>0)for(let i=0;i<5;i++){const m=ctx.mesh(new T.SphereGeometry(.05,14,10),0x69f2de,'Impulso nervoso · direzione');m.material.emissive.setHex(0x2aa090)
  motions.push(t=>{let u=(t*.16+i/5)%1;if(n===2)u=Math.floor(u*6.45)/6.45+min(1,(u*6.45%1)*3)/6.45;m.position.copy(c.getPointAt(min(1,u)).applyMatrix4(o.m));m.position.z+=.12})}
 feed.textContent=n===0?'Ruota il neurone e seleziona soma, dendriti, assone o terminazioni.':n===1?'Esempio di assone senza mielina: l’impulso avanza in modo continuo.':'Con la mielina l’impulso si rigenera ai nodi di Ranvier. L’animazione è rallentata.'
}
// --- encefalo, sezione frontale a livello del talamo ---
const M=p=>p.map(([x,y])=>[-x,y]).reverse()
function emisfero(){ // contorno esterno con solchi e contorno della sostanza bianca
 const base=[[.07,.62],[.06,1.02],[.12,1.42],[.42,1.6],[.86,1.5],[1.26,1.22],[1.55,.82],[1.68,.42],[1.62,.13],[1.36,.05],[1.02,.12],[.98,-.06],[1.2,-.14],[1.5,-.18],[1.66,-.42],[1.62,-.82],[1.36,-1.12],[.98,-1.18],[.66,-1.02],[.52,-.78]]
 const c=new T.CatmullRomCurve3(base.map(([x,y])=>V(x,y,0)),false,'centripetal'),n=620,est=[],bia=[]
 for(let i=0;i<=n;i++){
  const u=i/n,p=c.getPointAt(u),t=c.getTangentAt(u),N=V(t.y,-t.x,0)
  const fase=u*2*PI*17+1.6*sin(u*29)+.8*sin(u*61),s=.5+.5*cos(fase)
  const zona=1-exp(-(((u-.555)/.075)**4)),bordi=liscia(u,0,.05)*(1-liscia(u,.95,1)),prof=(.17+.09*sin(u*47))*zona*bordi
  est.push(p.clone().addScaledVector(N,prof*pow(s,7)-.035*(1-s)*zona).toArray().slice(0,2))
  bia.push(p.clone().addScaledVector(N,.105+(prof*1.02)*pow(s,2.6)*.95).toArray().slice(0,2))
 }
 return {est,bia}
}
export function encefalo(ctx){
 const o=officina(ctx),{n,motions}=ctx
 if(n===1)return ventricoli(ctx,o)
 o.inquadra([0,.1,0],1.24)
 const {est,bia}=emisfero(),D=.85,GR=0xc98f86,BI=0xf3e6d3
 const interno=[[.47,-.55],[.34,-.42],[.2,-.5],[.0,-.55]]
 for(const s of [1,-1]){
  const f=p=>s>0?p:M(p)
  o.estruso('Corteccia cerebrale',GR,o.sagoma(f([...est,[.46,-.6],[.5,-.35],[.4,.0],[.3,.4],[.07,.45]]),0,false),-D,D,{tex:'grana',ru:1.2,rv:1.2,rilievo:.6})
  o.estruso('Sostanza bianca',BI,o.sagoma(f([...bia,[.6,-.7],[.56,-.35],[.45,.0],[.35,.3],[.0,.4],[.0,.56],[.16,.6]]),0,false),-D+.05,D-.035,{tex:'grana',ru:.8,rv:.8,rilievo:.25})
 }
 for(const s of [1,-1]){const p=[[0,.5],[.6,.62],[.97,.34],[.97,-.18],[.7,-.62],[.42,-.5],[0,-.3]];o.estruso('Sostanza bianca',BI,o.sagoma(s>0?p:M(p),80),-.6,.56,{tex:'grana',ru:.8,rv:.8,rilievo:.25})}
 const doppio=(nome,col,p,z=.0,d=.05,opt={})=>{for(const s of [1,-1])o.estruso(nome,col,o.sagoma(s>0?p:M(p),90),z-d,d,{tex:'grana',ru:2,rv:2,rilievo:.4,smusso:.008,...opt})}
 o.estruso('Corpo calloso',0xfff6e4,o.sagoma([[0,.62],[.3,.63],[.62,.74],[.72,.68],[.5,.55],[.25,.49],[0,.48],[-.25,.49],[-.5,.55],[-.72,.68],[-.62,.74],[-.3,.63]],120),-.05,.06,{tex:'fibre',ru:1,rv:1})
 doppio('Ventricolo laterale',0x3f86b5,[[.05,.45],[.3,.47],[.5,.53],[.44,.42],[.3,.33],[.1,.32]],.015)
 doppio('Nucleo caudato',0xb5766f,[[.46,.5],[.56,.46],[.56,.33],[.45,.3],[.42,.4]],.02)
 doppio('Talamo',0xc08a7e,[[.05,.27],[.2,.31],[.38,.26],[.43,.1],[.35,-.05],[.18,-.1],[.06,-.03]],.02)
 o.estruso('Terzo ventricolo',0x3f86b5,o.sagoma([[0,.24],[.035,.1],[.03,-.15],[0,-.34],[-.03,-.15],[-.035,.1]],50),-.03,.06)
 doppio('Putamen',0xa9625e,[[.86,.32],[.94,.12],[.9,-.12],[.78,-.24],[.74,-.02],[.77,.2]],.02)
 doppio('Globo pallido',0xdcb39a,[[.72,.16],[.7,-.02],[.73,-.2],[.6,-.14],[.53,-.02],[.6,.08]],.022)
 doppio('Capsula interna',0xfffaf0,[[.62,.44],[.72,.3],[.62,.1],[.5,-.05],[.44,-.22],[.4,-.2],[.46,.05],[.52,.2],[.58,.33]],.024)
 doppio('Claustro',0xb0726b,[[.985,.25],[1.0,.05],[.95,-.17],[.935,-.16],[.975,.05],[.965,.25]],.022,.03)
 doppio('Nucleo subtalamico',0x9a4f55,[[.24,-.14],[.36,-.12],[.4,-.17],[.28,-.2]],.024,.03)
 doppio('Sostanza nera',0x2f2430,[[.17,-.33],[.32,-.25],[.4,-.27],[.28,-.36],[.18,-.4]],.03,.03)
 doppio('Mesencefalo',0xe8d2b8,[[0,-.28],[.2,-.22],[.42,-.24],[.44,-.4],[.36,-.62],[.24,-.8],[0,-.86]],.0,.4)
 doppio('Tratto ottico',0xf0d27c,[[.46,-.45],[.54,-.42],[.56,-.49],[.48,-.52]],.03,.06)
 doppio('Ippocampo',0xb0675f,[[.72,-.72],[.86,-.62],[1.0,-.66],[1.02,-.78],[.92,-.82],[.88,-.74],[.8,-.76],[.76,-.84],[.66,-.82]],.025)
 doppio('Corno temporale',0x3f86b5,[[.8,-.55],[.96,-.55],[1.1,-.66],[1.06,-.7],[.96,-.62],[.82,-.6]],.027,.03)
 doppio('Ponte',0xe2c5a6,[[0,-.8],[.3,-.78],[.42,-.98],[.36,-1.2],[.2,-1.32],[0,-1.35]],-.02,.42)
 for(let i=0;i<7;i++)o.tubo('Ponte',0xf6ead2,[[-.34,-.92-.05*i,-.01],[0,-.95-.05*i,.0],[.34,-.92-.05*i,-.01]],.006,{seg:12,lati:5})
 for(const s of [-1,1]){for(let i=0;i<6;i++)o.tubo('Capsula interna',0xffffff,[[s*(.66+.02*i),.4-.01*i,.04],[s*(.6+.012*i),.1,.04],[s*(.43+.012*i),-.2,.04]],.005,{seg:14,lati:4})
  o.tubo('Plesso corioideo',0xd4434a,Array.from({length:18},(_,i)=>[s*(.12+.017*i),.35+.012*sin(i*2)+.004*i,.05+.01*cos(i*2)]),.014,{seg:50,lati:6})}
 // dura madre e seno sagittale superiore
 o.estruso('Falce cerebrale',0xd8c6b4,o.sagoma([[-.013,.7],[.013,.7],[.02,1.7],[-.02,1.7]],0,false),-D,D-.02)
 o.estruso('Seno sagittale superiore',0x3558a5,o.sagoma([[-.12,1.74],[.12,1.74],[0,1.52]],0,false),-D,D+.01)
}
function ventricoli(ctx,o){ // vista laterale-anteriore del sistema ventricolare
 const {motions}=ctx
 o.inquadra([0,-.1,0],1.25,[.12,-.95,0])
 const L=0x4fa9d8
 o.massa('Encefalo · contesto',0xd99a90,[0,.35,-.05],[1.2,1.05,1.55],{op:.14,n:46,n2:60,forma:v=>(1+.035*sin(17*v.x+6*sin(9*v.y))*cos(15*v.z+5*sin(8*v.x)))*(1-.14*exp(-((v.x/.05)**2))*max(0,v.y+.3)),ruvido:.5})
 o.massa('Cervelletto · contesto',0xd99a90,[0,-.72,-.95],[.75,.42,.5],{op:.16,n:40,forma:v=>1+.03*sin(34*v.y)})
 o.tubo('Tronco encefalico · contesto',0xe3c0a4,[[0,-.2,-.1],[0,-.75,-.3],[0,-1.3,-.5],[0,-1.9,-.6]],t=>.27-.13*t,{op:.2})
 const lat=[]
 for(const s of [-1,1]){
  const corpo=[[s*.2,.42,.95],[s*.17,.58,.6],[s*.16,.66,.15],[s*.22,.62,-.3],[s*.42,.42,-.62],[s*.56,.12,-.55],[s*.62,-.1,-.2],[s*.6,-.2,.2],[s*.55,-.2,.38]]
  o.tubo('Ventricolo laterale',L,corpo,(t,a)=>(.1+.05*exp(-(((t-.52)/.1)**2))+.05*exp(-((t/.13)**2)))*(1-.4*liscia(t,.65,1))*(1-.35*abs(cos(a))),{seg:90,lati:22,op:.88,ruvido:.2})
  o.massa('Ventricolo laterale',L,corpo[0],[.11,.14,.12],{op:.88})
  o.tubo('Ventricolo laterale',L,[[s*.42,.4,-.6],[s*.42,.4,-.9],[s*.36,.36,-1.2]],t=>.1*(1-.75*t),{seg:18,op:.88,ruvido:.2})
  o.tubo('Forame interventricolare (di Monro)',0x82d3f0,[[s*.16,.5,.42],[s*.07,.38,.37],[0,.3,.33]],.036,{seg:10,lati:10})
  o.tubo('Plesso corioideo',0xd4434a,corpo.slice(2,7).map(([x,y,z],i)=>[x,y-.04,z]),(t,a)=>.035+.012*sin(60*t+3*a),{seg:90,lati:8})
  lat.push([...corpo.slice(1,6).reverse(),[s*.16,.5,.42],[0,.28,.3],[0,.08,.0],[0,-.18,-.28],[0,-.45,-.5],[0,-.72,-.66],[0,-1.05,-.62],[0,-1.35,-.62]])
 }
 o.massa('Terzo ventricolo',0x3c93c8,[0,.12,.1],[.05,.24,.34],{op:.9,forma:v=>1-.35*exp(-((v.z**2+v.y**2)/.05))+.12*max(0,v.z)})
 o.tubo('Acquedotto di Silvio',0x82d3f0,[[0,.02,-.2],[0,-.15,-.32],[0,-.35,-.46]],.03,{seg:16,lati:10})
 o.massa('Quarto ventricolo',0x3c93c8,[0,-.62,-.6],[.2,.27,.15],{op:.9,forma:v=>1-.4*pow(abs(v.y),2)+.25*max(0,-v.z)*(1-abs(v.y))})
 o.tubo('Canale centrale del midollo',0x82d3f0,[[0,-.85,-.6],[0,-1.3,-.6],[0,-1.9,-.62]],.017,{seg:18,lati:8})
 for(const s of [-1,1])o.tubo('Aperture laterali (di Luschka)',0x82d3f0,[[s*.14,-.62,-.6],[s*.3,-.66,-.5],[s*.38,-.7,-.42]],.026,{seg:10,lati:8})
 o.massa('Apertura mediana (di Magendie)',0x82d3f0,[0,-.88,-.68],[.04,.04,.05])
 for(const p of lat)o.flusso(motions,'Direzione del liquor',0xeaffff,p,.028,7,.07)
}
const os='https://openstax.org/books/anatomy-and-physiology-2e/pages/'
export const encefaloCatalogo=['Encefalo in sezione','Encefalo','cervello encefalo corteccia sostanza bianca talamo nuclei della base caudato putamen pallido capsula interna ippocampo ventricoli liquor plesso corioideo corpo calloso',['Sezione frontale','Ventricoli e liquor'],[
 ['Corteccia e sostanza bianca','La corteccia grigia segue giri e solchi. Sotto si trova la sostanza bianca, formata in prevalenza da assoni mielinizzati. Il corpo calloso collega i due emisferi.'],
 ['Nuclei profondi','Caudato, putamen e globo pallido fanno parte dei nuclei della base e partecipano al controllo del movimento. Il talamo ritrasmette alla corteccia la maggior parte delle informazioni sensitive.'],
 ['Capsula interna','È un fascio compatto di fibre ascendenti e discendenti tra talamo, caudato e nucleo lenticolare. Una lesione piccola in questa sede può dare deficit estesi al lato opposto del corpo.'],
 ['Circolazione del liquor','I plessi corioidei producono gran parte del liquor. Il percorso va dai ventricoli laterali al terzo, attraverso i forami interventricolari, poi all’acquedotto e al quarto ventricolo. Da qui passa nello spazio subaracnoideo.'],
 ['Limiti','Sezione schematica a livello del talamo. Alcune strutture di piani vicini sono riportate sulla stessa superficie. Giri e solchi non riproducono un encefalo reale. Movimento del liquor illustrativo.']
],[['OpenStax · Anatomy and Physiology 2e · §13.2 The Central Nervous System · 2022',os+'13-2-the-central-nervous-system'],['OpenStax · Anatomy and Physiology 2e · §13.3 Circulation and the Central Nervous System · 2022',os+'13-3-circulation-and-the-central-nervous-system']]]
