// Orecchio destro in sezione frontale, visto da davanti. Geometria originale, proporzioni didattiche.
import * as T from 'three'
import {officina,V,sin,cos,PI,exp,max,min,pow,abs,liscia,caso} from './modella.js'
const PELLE=0xe0a582,OSSO=0xe6d2a6,AVORIO=0xf1dfbb,NERVO=0xf0cf62
const g=(x,c,w)=>exp(-(((x-c)/w)**2))
const RAGGI=[.62,.86,1.04,.74,.44,.42,1.02,.76]
function contorno(a){const q=((a/(PI/4))%8+8)%8,i=Math.floor(q),f=q-i,P=k=>RAGGI[(k+8)%8];const p0=P(i-1),p1=P(i),p2=P(i+1),p3=P(i+2);return p1+.5*f*(p2-p0+f*(2*p0-5*p1+4*p2-p3+f*(3*(p1-p2)+p3-p0)))}
const arcoDi=(a,c,w)=>{let d=((a-c+PI)%(2*PI)+2*PI)%(2*PI)-PI;return exp(-((d/w)**4))}
function padiglione(o){
 const C=V(-2.42,.02,.12),N=V(-.66,0,.75),P=V(-.75,0,-.66),U=V(.03,1,0)
 const rilievo=(r,a)=>{
  let h=.22*r*max(0,cos(a))+.08*r
  h+=.2*g(r,.92,.075)*max(arcoDi(a,1.45,1.95),0)                         // elice
  h-=.05*g(r,.78,.08)*arcoDi(a,.5,1.1)                                    // scafa
  h+=.17*g(r,.6,.095)*arcoDi(a,-.15,1.15)                                 // antelice
  h+=.12*g(r,.55+.1*(a-1.3),.075)*arcoDi(a,1.45,.42)                      // radice inferiore
  h-=.07*g(r,.72,.1)*arcoDi(a,1.55,.3)                                    // fossa triangolare
  h-=.36*(1-liscia(r,.2,.52))                                             // conca
  h-=.2*exp(-((r/.15)**2))
  h+=.12*g(a,2.75,.17)*g(r,.52,.33)                                       // radice dell'elice
  h+=.27*g(r,.62,.2)*arcoDi(a,3.35,.42)                                   // trago
  h+=.16*g(r,.42,.1)*arcoDi(a,5.35,.42)                                   // antitrago
  h+=.09*g(r,.72,.26)*arcoDi(a,4.72,.5)                                   // lobo
  return h-.13*liscia(r,.95,1)
 }
 const faccia=(dietro)=>(u,w)=>{
  const a=w*2*PI,r=u,R=contorno(a),h=rilievo(r,a)-(dietro?.085*(1-pow(u,14)):0)
  const p=C.clone().addScaledVector(P,cos(a)*r*R).addScaledVector(U,sin(a)*r*R).addScaledVector(N,h)
  return [p,max(.42,.93+.55*(h-.1*r-.05)-.4*exp(-((r/.17)**2)))]
 }
 o.foglio('Padiglione auricolare',PELLE,56,120,faccia(false),{chiuso:true,ruvido:.6})
 o.foglio('Padiglione auricolare',0xcf9474,30,90,faccia(true),{chiuso:true})
}
const CONDOTTO=[[-2.2,-.06,.02],[-1.85,.03,.03],[-1.45,.08,0],[-1.05,.03,-.03],[-.7,-.02,0],[-.42,-.03,0]]
function condotto(o,{gonfio=0,spesso=.055}={}){
 const r=(t)=>.29-.06*sin(PI*min(1,t*1.15))+.03*t-gonfio*.17*exp(-(((t-.42)/.3)**2)),A=[1.05,2*PI-1.05]
 const pelle=gonfio?0xd2504a:0xdb9a7e
 o.tubo('Condotto uditivo esterno',pelle,CONDOTTO,(t,a)=>r(t)+.008*sin(30*t+3*a),{arco:A,seg:70,lati:34,tex:'grana',rilievo:1})
 o.tubo('Condotto uditivo esterno',gonfio?0xb9433f:0xc88469,CONDOTTO,t=>r(t)+spesso+gonfio*.1,{arco:A,seg:60,lati:30})
 for(const e of A)o.foglio('Condotto uditivo esterno',gonfio?0xe0675b:0xe9b395,60,2,(()=>{const c=o.curva(CONDOTTO),z=V(0,0,1);return (u,w)=>{const t=c.getTangentAt(u),N=z.clone().addScaledVector(t,-z.dot(t)).normalize(),B=t.clone().cross(N),k=r(u)+w*(spesso+gonfio*.1);return c.getPointAt(u).addScaledVector(N,k*cos(e)).addScaledVector(B,k*sin(e))}})())
 // cartilagine del terzo laterale
 for(const s of [-1,1])o.massa('Cartilagine del condotto',0xa9cfd6,[-1.83,s*.47+.02,-.05],[.3,.075,.22],{rot:[0,0,.08*s],forma:n=>1+.08*sin(9*n.x)})
 if(!gonfio)for(let i=0;i<16;i++){const x=-2.1+.5*caso(i),s=i%2?1:-1,z=-.2+.26*caso(i+9);o.tubo('Peli e ghiandole ceruminose',0x6b4a32,[[x,s*.26,z],[x-.03,s*.2,z+.02],[x-.09,s*.15,z+.05]],.006,{seg:5,lati:5})}
 if(!gonfio)for(let i=0;i<7;i++)o.goccia('Cerume',0xc48a35,[-2.02+.09*i,-.235+.02*caso(i),-.12+.03*i],[.05,.028,.045])
}
const TM={c:V(-.4,-.02,0),d:V(.26,-.966,0),n:V(.966,.26,0),z:V(0,0,1)}
function timpano(o,{op=.72,col=0xc9b9b0,bomba=0}={}){
 const pt=(r,a,off=0)=>TM.c.clone().addScaledVector(TM.d,r*.36*cos(a)).addScaledVector(TM.z,r*.33*sin(a)).addScaledVector(TM.n,.11*(1-r)**1.3-bomba*.13*(1-r*r)+off)
 const m=o.foglio('Membrana timpanica',col,22,56,(u,w)=>{const a=w*2*PI,raggio=.94+.08*sin(40*a);return [pt(u,a),raggio+(abs(a-.75)<.22&&u>.2&&u<.9?.32:0)]},{chiuso:true,op,ruvido:.25})
 o.tubo('Anello timpanico',0xe9c9a3,Array.from({length:41},(_,i)=>pt(1,i/40*2*PI)),.026,{seg:60,lati:8})
 return m
}
function ossicini(o){
 const pezzi=[],k=m=>(pezzi.push(m),m)
 const t=(n,p,r,x={})=>k(o.tubo(n,AVORIO,p,r,{seg:22,lati:14,tex:'grana',rilievo:.5,...x}))
 t('Martello',[[-.292,.0,0],[-.35,.13,.01],[-.405,.27,.015],[-.385,.36,.01],[-.345,.45,0]],u=>.026+.02*u+.012*sin(u*PI))
 k(o.massa('Martello',AVORIO,[-.33,.52,.01],[.1,.125,.1],{forma:n=>1+.07*sin(5*n.y+2)-.08*max(0,n.x),tex:'grana',rilievo:.5}))
 t('Martello',[[-.4,.25,.01],[-.445,.28,.02],[-.475,.29,.03]],u=>.03*(1-.6*u))
 t('Martello',[[-.385,.35,.02],[-.36,.35,.12],[-.33,.31,.24]],u=>.02*(1-.7*u))
 k(o.massa('Incudine',0xead2a6,[-.18,.51,-.02],[.095,.12,.085],{rot:[0,0,-.3],forma:n=>1-.1*max(0,-n.x)+.05*sin(6*n.y),tex:'grana',rilievo:.5}))
 t('Incudine',[[-.16,.53,-.05],[-.06,.55,-.14],[.02,.54,-.25]],u=>.062*(1-.62*u))
 t('Incudine',[[-.17,.46,-.02],[-.13,.32,-.03],[-.105,.2,-.02],[-.085,.13,0],[-.05,.112,0]],u=>.056*(1-.52*u))
 k(o.massa('Incudine',0xead2a6,[-.035,.112,0],[.022,.032,.032]))
 k(o.massa('Staffa',0xf7ecd0,[.0,.112,0],[.032,.036,.036]))
 for(const s of [-1,1])t('Staffa',[[.0,.112,0],[.06,.112+s*.05,s*.062],[.13,.112+s*.07,s*.09],[.205,.112+s*.055,s*.08]],u=>.015+.006*abs(u-.5))
 k(o.massa('Staffa',0xf7ecd0,[.215,.112,0],[.018,.088,.125],{rot:[-.55,0,0]}))
 o.tubo('Tendine del tensore del timpano',0xc9564c,[[.62,-.12,.42],[.3,.06,.36],[.06,.17,.24]],u=>.055*sin(PI*min(1,.25+u*.85))+.012,{tex:'fibre',ru:2,rv:2})
 o.tubo('Tendine del tensore del timpano',0xeee0c4,[[.06,.17,.24],[-.14,.19,.14],[-.385,.235,.03]],.012,{seg:10,lati:7})
 o.tubo('Muscolo stapedio',0xc9564c,[[-.02,-.12,-.42],[.0,-.0,-.24],[.0,.1,-.04]],u=>.05*(1-u)+.008,{tex:'fibre',ru:2,rv:2})
 return pezzi
}
const ASSE=V(-.45,-.2,.87).normalize(),E1=V(1,0,0).addScaledVector(ASSE,.45).normalize(),E2=ASSE.clone().cross(E1)
const CC=V(.9,-.2,-.06)
function spirale(t){const a=3.55+t*2.55*2*PI,r=.375*(1-.8*pow(t,.82));return CC.clone().addScaledVector(E1,r*cos(a)).addScaledVector(E2,r*sin(a)).addScaledVector(ASSE,.36*t)}
const RC=t=>.128*(1-.52*t)
function coclea(o,aperta){
 const c=o.curva(Array.from({length:90},(_,i)=>spirale(i/89)))
 o.tubo('Coclea',AVORIO,c,(t,a)=>RC(t)*(1+.02*sin(60*t+3*a)),{rif:ASSE,seg:220,lati:26,tex:'grana',rilievo:.7,...(aperta?{arco:[1.15,2*PI-1.15]}:{})})
 if(!aperta){o.massa('Coclea',AVORIO,spirale(1).toArray(),RC(1)*1.02);return c}
 const lato=(t,x,y)=>{const p=c.getPointAt(t),q=c.getTangentAt(t),N=ASSE.clone().addScaledVector(q,-ASSE.dot(q)).normalize(),B=q.clone().cross(N),k=RC(t);return p.addScaledVector(N,k*x).addScaledVector(B,k*y)}
 o.foglio('Lamina spirale e membrana basilare',0xf3c66b,220,4,(u,w)=>lato(u,.05,1.9*w-.95))
 o.foglio('Membrana vestibolare',0xf0a9a2,220,3,(u,w)=>lato(u,.08+.42*w,.1+.75*w),{op:.75})
 o.tubo('Organo del Corti',0xd6577a,o.curva(Array.from({length:120},(_,i)=>lato(i/119,.12,.05))),t=>.016*(1-.3*t),{seg:220,lati:8})
 return c
}
function canali(o){
 const anello=(nome,c,r,ax,ay,a0,a1,cima,inizio,fine)=>o.tubo(nome,AVORIO,[inizio,...Array.from({length:26},(_,i)=>{const a=a0+(a1-a0)*i/25;return V(...c).addScaledVector(ax,r*cos(a)).addScaledVector(ay,r*sin(a))}),...fine],(t)=>.047+.042*g(t,cima,.085),{seg:70,lati:16,tex:'grana',rilievo:.6})
 const s=Math.SQRT1_2
 anello('Canale semicircolare superiore',[.42,.45,.02],.3,V(s,0,-s),V(0,1,0),PI+.25,-.1,.09,[.4,.24,.04],[[.56,.33,-.17],[.46,.2,-.09]])
 anello('Canale semicircolare posteriore',[.24,.28,-.33],.27,V(-s,0,-s),V(0,1,0),-.95,PI-.25,.1,[.36,.08,-.1],[[.54,.33,-.19],[.46,.2,-.1]])
 anello('Canale semicircolare laterale',[.2,.29,-.1],.25,V(-.94,.34,0).normalize(),V(.1,.18,-.98).normalize(),-1.9,1.75,.1,[.38,.22,-.02],[[.38,.2,-.08]])
}
function vestibolo(o,trasparente){
 o.massa('Vestibolo',AVORIO,[.41,.14,-.03],[.18,.21,.17],{forma:n=>1+.06*sin(4*n.y+3*n.x),tex:trasparente?'':'grana',rilievo:.6,op:trasparente?.3:1})
 o.tubo('Vestibolo',AVORIO,[[.42,.06,0],[.5,-.08,.02],spirale(0).toArray()],.125,{seg:12,op:trasparente?.3:1})
 if(trasparente){
  o.massa('Utricolo',0x6fb3c9,[.41,.22,-.05],[.12,.085,.1]);o.massa('Sacculo',0x4f8fb8,[.47,.05,.01],[.075,.08,.07])
  o.massa('Macula otolitica',0xf2e6b0,[.41,.18,.03],[.07,.012,.05]);o.massa('Macula otolitica',0xf2e6b0,[.47,.05,.075],[.04,.05,.012])
 }
 o.massa('Finestra ovale',0xd6877d,[.235,.112,0],[.012,.1,.14],{rot:[-.55,0,0]})
 o.massa('Finestra rotonda',0xd6877d,[.5,-.235,.1],[.055,.055,.02])
}
function nervi(o){
 const f=(nome,col,p,r,n)=>{for(let i=0;i<n;i++){const a=i*2.4,q=r*sqrtDi(i/n);o.tubo(nome,col,p.map(([x,y,z],j)=>[x,y+q*sin(a+.35*j),z+q*cos(a+.35*j)]),r/sqrtDi(n)*1.05,{seg:26,lati:8})}}
 f('Nervo cocleare',NERVO,[[.93,-.2,-.12],[1.15,-.12,-.17],[1.5,-.03,-.16],[1.95,.0,-.16],[2.35,.0,-.16]],.075,9)
 f('Nervo vestibolare',0xe0b44a,[[.5,.2,-.1],[.72,.24,-.17],[1.05,.17,-.2],[1.5,.13,-.2],[1.95,.13,-.18],[2.35,.13,-.18]],.06,7)
 o.tubo('Nervo facciale',0xf6e39a,[[2.35,.27,-.08],[1.6,.3,-.08],[1.05,.36,-.02],[.78,.42,.16],[.55,.36,.22],[.2,.27,.02],[-.05,.18,-.32],[-.12,-.2,-.42],[-.12,-1.15,-.4]],.036,{seg:60,lati:10})
}
const sqrtDi=Math.sqrt
function osso(o){
 const alto=o.sagoma([[-1.45,.42],[-1,.36],[-.6,.38],[-.5,.6],[-.38,.8],[-.1,.84],[.05,.92],[.3,1.02],[.6,1.0],[.95,.72],[1.3,.44],[2.02,.42],[2.06,.9],[1.6,1.32],[.9,1.42],[.1,1.52],[-.8,1.5],[-1.45,1.42],[-1.72,1.05],[-1.62,.6]],160)
 const basso=o.sagoma([[-1.42,-.32],[-1,-.33],[-.6,-.37],[-.36,-.47],[-.1,-.5],[.2,-.42],[.45,-.55],[.75,-.72],[1.15,-.68],[1.35,-.36],[2.02,-.18],[2.06,-.8],[1.5,-1.22],[.7,-1.5],[-.1,-1.38],[-.7,-1.5],[-1.15,-1.7],[-1.45,-1.4],[-1.62,-.8]],160)
 for(const s of [alto,basso]){o.estruso('Osso temporale',OSSO,s,-.95,.9,{tex:'spugna',ru:1.4,rv:1.4,rilievo:3})
  o.estruso('Osso temporale',0xf6e8c6,s,-.98,.02)}
 o.foglio('Osso temporale',0x9c7b5c,24,20,(u,w)=>V(-1.45+3.45*u,-.75+1.8*w,-.93+.03*sin(u*17)*cos(w*13)),{tex:'grana',ru:4,rv:3})
}
function tuba(o){o.tubo('Tuba uditiva (di Eustachio)',0xd98b7a,[[-.02,-.28,.12],[.22,-.52,.3],[.55,-.86,.48],[.95,-1.22,.62],[1.35,-1.55,.72]],(t,a)=>.115-.05*sin(PI*t)+.05*t*t,{arco:[.8,2*PI-.8],seg:36,lati:22,tex:'grana'})}
function cassa(o){ // parete mediale della cassa: promontorio e nicchie
 o.foglio('Promontorio',0xe2a78e,34,34,(u,w)=>{const y=-.45+1.15*u,z=-.5+.95*w;const b=.17*exp(-(((y+.17)/.24)**2)-((z-.0)/.3)**2);return V(.4-b+.09*exp(-(((y-.11)/.1)**2)-((z/.14)**2)),y,z)},{tex:'grana',ru:2,rv:2,op:.55})
}
export function orecchio(ctx){
 const o=officina(ctx),{motions,n}=ctx
 if(n===3)return corti(ctx,o)
 if(n===0)o.inquadra([-.45,-.05,0],.93)
 if(n===1)o.inquadra([-.06,.12,0],2.45,[0,-.25,0])
 if(n===2)o.inquadra([.62,.16,-.05],2.75)
 if(n<2){
  if(n===0)padiglione(o)
  condotto(o);osso(o);tuba(o)
  const tm=timpano(o,{op:n?.55:.8}),oss=ossicini(o)
  if(n===1)cassa(o)
  const base=o.g*.012
  motions.push(t=>{const q=base*sin(t*9);tm.position.x=q;for(const m of oss)m.position.x=q*.8})
 }
 if(n===0||n===2){canali(o);const c=coclea(o,n===2);vestibolo(o,n===2);nervi(o)
  if(n===2)o.flusso(motions,'Onda nella perilinfa',0x6fe6ff,c,.022,7,.1)
 }else{vestibolo(o,false);canali(o)}
 if(n===0){
  // fronti sonori lungo il condotto
  const c=o.curva(CONDOTTO)
  for(let i=0;i<4;i++){const m=ctx.mesh(new T.TorusGeometry(.17*o.g,.009,6,32),0x69e8ff,'Direzione del suono');m.rotation.y=PI/2;m.material.transparent=true;m.material.emissive.setHex(0x1b7f93)
   motions.push(t=>{const u=(t*.33+i/4)%1;m.position.copy(o.punto(c.getPointAt(u)));m.material.opacity=min(1,5*u,5*(1-u))})}
 }
}
export function otite(ctx){ // stesse strutture, ingrandite, per i tre stati della scheda
 const o=officina(ctx),{motions,n}=ctx
 o.inquadra([-.62,.0,0],1.3)
 condotto(o,{gonfio:n===1?1:0});osso(o);tuba(o)
 const tm=timpano(o,{op:n===2?.78:.7,col:n===2?0xcf9f55:n===1?0xd48a7e:0xc9b9b0,bomba:n===2?.35:0}),oss=ossicini(o)
 vestibolo(o,false);canali(o);coclea(o,false)
 if(n===1)o.tubo('Secrezioni',0xe6d48a,[[-1.95,-.21,-.02],[-1.6,-.12,0],[-1.3,-.07,0],[-1,-.13,0],[-.75,-.22,0]],(t,a)=>(.035+.016*sin(23*t+a))*sin(PI*min(1,max(.05,t*1.05)))**.4,{op:.92,ruvido:.2,seg:50,lati:12})
 if(n===2){
  o.massa('Versamento',0xd9962f,[-.02,-.16,-.16],[.36,.32,.3],{op:.7,ruvido:.12,n:30,forma:v=>v.y>.42?.42/v.y:1-.16*max(0,-v.x)})
  for(let i=0;i<5;i++)o.goccia('Versamento',0xffe2a0,[-.22+.09*i,-.025,.02+.06*caso(i+7)],.022+.012*caso(i+3),{op:.8})
 }
 const base=o.g*(n===2?.0025:.012)
 motions.push(t=>{const q=base*sin(t*9);tm.position.x=q;for(const m of oss)m.position.x=q*.8})
}
function corti(ctx,o){
 const D=1.25,{motions}=ctx,mov=[]
 o.inquadra([0,0,0],1.12,[.12,-.38,0])
 const cerchio=(r,k)=>Array.from({length:40},(_,i)=>{const a=i/40*2*PI;return [r*cos(a)*(1+.05*k*sin(3*a)),r*sin(a)]})
 const guscio=o.sagoma(cerchio(1.95,1));guscio.holes.push(new T.Path(o.sagoma(cerchio(1.62,1)).getPoints()))
 o.estruso('Capsula ossea della coclea',OSSO,guscio,-D,D,{tex:'spugna',ru:1,rv:1,rilievo:3})
 // lamina spirale ossea e modiolo a sinistra, legamento spirale a destra
 o.estruso('Lamina spirale ossea',0xf0ddb2,o.sagoma([[-1.66,.5],[-1.2,.2],[-.62,.06],[-.6,-.06],[-1.15,-.16],[-1.62,-.55]]),-D,D+.01,{tex:'spugna',ru:2,rv:2,rilievo:2})
 for(let i=0;i<26;i++)o.goccia('Ganglio spirale',0xe8bd55,[-1.42+.3*caso(i),-.02+.34*(caso(i+40)-.5),.0],[.055,.05,.05])
 for(let j=0;j<5;j++)o.tubo('Fibre del nervo cocleare',NERVO,[[-1.35,.06-.03*j,-.1-.24*j],[-1,.0,-.1-.24*j],[-.6,.0,-.1-.24*j],[-.22,.05,-.1-.24*j]],.02,{seg:14,lati:6})
 o.estruso('Legamento spirale',0xc98f86,o.sagoma([[1.64,.78],[1.3,.62],[1.12,.3],[1.02,.0],[1.16,-.3],[1.62,-.62],[1.78,0]]),-D,D+.01,{tex:'grana',ru:2,rv:2})
 o.foglio('Stria vascolare',0xb93c4c,40,10,(u,w)=>{const a=V(1.34,.66,0),b=V(1.06,.1,0);const p=a.lerp(b,u);p.x-=.05+.02*sin(u*40+w*9);p.z=.02-D*w;return p},{tex:'grana',ru:5,rv:2})
 const bas=x=>-.02*sin(PI*(x+.6)/1.62)
 const mb=o.foglio('Membrana basilare',0xf4c95f,50,4,(u,w)=>V(-.62+1.66*u,bas(-.62+1.66*u),.015-D*w));mov.push(mb)
 o.foglio('Membrana vestibolare (di Reissner)',0xf2b8b0,40,4,(u,w)=>V(-.86+2.18*u,.18+.58*u+.05*sin(PI*u),.015-D*w),{op:.72})
 mov.push(o.estruso('Membrana tettoria',0x9fc7d6,o.sagoma([[-.78,.2],[-.5,.3],[-.1,.41],[.36,.44],[.42,.4],[.2,.36],[-.12,.335],[-.45,.2],[-.76,.14]]),-D,D+.01,{ruvido:.3}))
 const nome=[['Cellula ciliata interna',0xe0527a],['Cellula ciliata esterna',0x5a7ed0]]
 for(let j=0;j<6;j++){
  const z=-.08-.21*j
  const cel=(tipo,x,h,inc,r)=>{
   const [nm,c]=nome[tipo],base=.075+(tipo?.07:.05)
   mov.push(o.tubo(nm,c,[[x,base,z],[x+inc*.4,base+h*.5,z],[x+inc,base+h,z]],t=>r*(tipo?1:1.25-.45*t)*sin(PI*(.12+.76*t))**.35,{seg:12,lati:12}))
   mov.push(o.goccia('Nucleo cellulare',0x3d2a5c,[x+.01,base+.06,z+r*.72],r*.5))
   for(let s=-1;s<=1;s++)mov.push(o.tubo('Stereociglia',0xfff2c8,[[x+inc+s*r*.45,base+h-.005,z],[x+inc+s*r*.45+.004,base+h+.05+.014*s,z]],.009,{seg:3,lati:5}))
  }
  cel(0,-.32,.19,-.03,.052)
  for(let i=0;i<3;i++)cel(1,.12+.135*i,.215,-.04,.036)
  for(let i=0;i<3;i++)mov.push(o.massa('Cellule di sostegno',0xeebf9e,[.13+.135*i,.055,z],[.062,.07,.09],{n:10,n2:12}))
  for(let i=0;i<3;i++)mov.push(o.massa('Cellule di sostegno',0xf1cdb0,[.56+.13*i,.12-.025*i,z],[.075,.13-.03*i,.1],{n:10,n2:12}))
  mov.push(o.massa('Cellule di sostegno',0xeebf9e,[-.45,.1,z],[.07,.12,.1],{n:10,n2:12}))
  for(const s of [-1,1])mov.push(o.tubo('Pilastri del tunnel',0x7fbf8e,[[-.09+s*.12,.0,z],[-.09+s*.07,.15,z],[-.09,.29,z]],.018,{seg:8,lati:7}))
 }
 const arc=(a0,a1)=>Array.from({length:22},(_,i)=>{const a=a0+(a1-a0)*i/21;return [1.62*cos(a),1.62*sin(a)]})
 o.estruso('Rampa vestibolare · perilinfa',0x2c6f93,o.sagoma([...arc(.48,2.8),[-.86,.18]],0,false),-D-.02,.03)
 o.estruso('Rampa media · endolinfa',0x3f9c84,o.sagoma([[-.86,.18],[1.34,.76],[1.1,.2],[1.02,0],[-.62,0]],0,false),-D-.01,.03)
 o.estruso('Rampa timpanica · perilinfa',0x2c6f93,o.sagoma([...arc(-2.75,-.3),[1.02,0],[-.62,0]],0,false),-D-.02,.03)
 motions.push(t=>{const q=.028*sin(t*4);for(const m of mov)m.position.y=q})
}
const os='https://openstax.org/books/anatomy-and-physiology-2e/pages/14-1-sensory-perception'
export const orecchioCatalogo=['Orecchio completo','Orecchio destro','orecchio padiglione condotto timpano martello incudine staffa coclea chiocciola labirinto canali semicircolari vestibolo udito equilibrio tuba di eustachio organo del corti',['Orecchio in sezione','Orecchio medio','Labirinto e coclea','Organo del Corti'],[
 ['Tre parti','Orecchio destro visto da davanti, in sezione frontale. L’orecchio esterno comprende padiglione e condotto. L’orecchio medio è la cassa del timpano con i tre ossicini. L’orecchio interno contiene coclea, vestibolo e canali semicircolari.'],
 ['Orecchio medio','Il manico del martello aderisce alla membrana timpanica. La testa si articola con il corpo dell’incudine, il cui processo lungo raggiunge la staffa. La base della staffa chiude la finestra ovale. La tuba uditiva collega la cassa alla rinofaringe e contribuisce a equilibrare la pressione.'],
 ['Coclea','La coclea umana compie circa due giri e mezzo. Le rampe vestibolare e timpanica contengono perilinfa, la rampa media endolinfa. I suoni acuti sollecitano soprattutto la base, quelli gravi l’apice.'],
 ['Organo del Corti','Poggia sulla membrana basilare. Una fila di cellule ciliate interne invia la maggior parte dei segnali uditivi. Tre file di cellule ciliate esterne amplificano la vibrazione. Le stereociglia si flettono contro la membrana tettoria.'],
 ['Equilibrio','I tre canali semicircolari rilevano le rotazioni del capo nelle ampolle. Utricolo e sacculo, nel vestibolo, rilevano accelerazioni lineari e posizione rispetto alla gravità.'],
 ['Limiti','Ricostruzione originale a scopo didattico. Proporzioni adattate per leggere le strutture più piccole, movimenti amplificati e rallentati. L’osso è aperto e semplificato.']
],[['OpenStax · Anatomy and Physiology 2e · §14.1 Sensory Perception · 2022',os],['NIH · NIDCD · How Do We Hear?','https://www.nidcd.nih.gov/health/how-do-we-hear']]]

export function gocce(ctx,passo){ // persona sul fianco: orecchio interessato in alto
 const o=officina(ctx),{motions,mesh}=ctx
 o.inquadra([-1.25,.05,0],1.05,[0,0,-PI/2])
 padiglione(o);condotto(o,{gonfio:1});osso(o);timpano(o,{op:.8,col:0xd48a7e});ossicini(o)
 const f=passo>=6?2:passo===3?1:passo>3?2:0,su=o.punto([-2.55,.0,.05])
 if(f<2){const F=(g,c,nm,y)=>{const m=mesh(g,c,nm);m.position.set(su.x,su.y+y,su.z+.1)};F(new T.CylinderGeometry(.2,.055,.4,28),0xd6eded,'Monodose',.62);F(new T.CylinderGeometry(.2,.2,.42,28),0x6cbbcc,'Monodose',1.02)}
 if(f===1){const c=o.curva([[-2.8,0,.05],...CONDOTTO.map(([x,y,z])=>[x,y-.1*0,z-.02])]),m=mesh(new T.SphereGeometry(.075,18,14),0x69edff,'Soluzione auricolare');motions.push(t=>m.position.copy(c.getPointAt(min(.97,t/1.3)).applyMatrix4(o.m)))}
 if(f===2)o.tubo('Soluzione auricolare',0x71d7e5,[[-1.5,.06,-.03],[-1.05,.03,-.06],[-.7,-.02,-.03],[-.47,-.03,0]],(t,a)=>.11+.09*t,{op:.7,ruvido:.1,lati:20})
}
