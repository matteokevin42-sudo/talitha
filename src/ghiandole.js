// Pancreas e fegato in sezione, muscolo. Geometria originale.
import * as T from 'three'
import {officina,V,sin,cos,PI,exp,max,min,abs,pow,liscia,caso} from './modella.js'
import {viscera} from './viscera.js'
const os='https://openstax.org/books/anatomy-and-physiology-2e/pages/'
export function pancreas(ctx){
 const o=officina(ctx),{n,motions}=ctx
 if(n===1)return acini(ctx,o)
 o.inquadra([.15,0,0],1.08)
 const CORPO=[[-1.12,-.72,.0],[-1.08,-.3,.02],[-.85,.08,.04],[-.35,.22,.1],[.35,.28,.05],[1.05,.48,-.05],[1.7,.72,-.15],[2.12,.86,-.2]]
 const r=t=>.12+.36*exp(-(((t-.1)/.17)**2))+.2*sin(PI*min(1,t*.95+.05))-.1*liscia(t,.8,1),A=[1.15,2*PI-1.15]
 const bozze=(t,a)=>1+.05*sin(38*t+4*sin(3*a))*cos(6*a+9*t)
 o.tubo('Pancreas',0xe2ab66,CORPO,(t,a)=>r(t)*bozze(t,a),{arco:A,seg:140,lati:50,tex:'lobuli',ru:7,rv:3,rilievo:3})
 const c=o.curva(CORPO),z=V(0,0,1)
 o.foglio('Parenchima in sezione',0xd9975a,140,26,(u,w)=>{const t=c.getTangentAt(u),N=z.clone().addScaledVector(t,-z.dot(t)).normalize(),B=t.clone().cross(N),q=2*w-1,k=r(u);return c.getPointAt(u).addScaledVector(B,q*k*sin(1.15)*.99).addScaledVector(N,k*cos(1.15)-.03*(1-q*q))},{tex:'lobuli',ru:9,rv:2,rilievo:3})
 o.massa('Pancreas',0xe2ab66,CORPO[7],[.14,.14,.13],{tex:'lobuli'})
 // duodeno a C, aperto
 const DU=[[-1.0,1.1,0],[-1.5,1.08,0],[-1.85,.7,0],[-1.88,.0,0],[-1.8,-.75,0],[-1.45,-1.2,0],[-.8,-1.3,0],[-.2,-1.22,-.05]],B=[1.0,2*PI-1.0]
 o.tubo('Duodeno',0xe39a86,DU,.35,{arco:B,seg:120,lati:40,tex:'grana'});o.tubo('Pliche circolari del duodeno',0xd06f5e,DU,(t,a)=>.31-.045*pow(.5+.5*sin(t*150+1.3*sin(a*2)),2),{arco:B,seg:300,lati:36})
 for(const e of B)o.foglio('Duodeno',0xf3c2ab,100,2,(u,w)=>{const q=o._du||(o._du=o.curva(DU)),t=q.getTangentAt(u),N=z.clone().addScaledVector(t,-z.dot(t)).normalize(),b=t.clone().cross(N),k=.31+.04*w;return q.getPointAt(u).addScaledVector(N,k*cos(e)).addScaledVector(b,k*sin(e))})
 // dotto principale (Wirsung) con affluenti, accessorio (Santorini), coledoco, ampolla
 const zz=t=>r(t)*cos(1.15)+.03,W=Array.from({length:16},(_,i)=>{const u=.975-i/15*.86,p=c.getPointAt(u);p.z+=zz(u);return p}).concat([V(-1.38,-.42,.22),V(-1.56,-.44,.16)])
 o.tubo('Dotto pancreatico principale',0xf6edc6,W,t=>.028+.03*t,{seg:90,lati:14})
 for(let i=1;i<15;i++)for(const s of [-1,1]){const p=W[i],u=.975-i/15*.86,t=c.getTangentAt(u),b=V(-t.y,t.x,0).normalize(),k=r(u)*.72;const m=p.clone().addScaledVector(b,s*k*.5).addScaledVector(t,.07),e=p.clone().addScaledVector(b,s*k).addScaledVector(t,.14*(caso(i)+.4));o.tubo('Dotti interlobulari',0xf2dfa4,[p,m,e],q=>.019*(1-.55*q),{seg:10,lati:7});o.tubo('Dotti interlobulari',0xf2dfa4,[m,m.clone().addScaledVector(b,s*k*.25).addScaledVector(t,-.09)],.008,{seg:5,lati:5})}
 o.tubo('Dotto pancreatico accessorio',0xf2dfa4,[W[13],[-1.18,.02,.2],[-1.4,.08,.18],[-1.56,.1,.14]],.022,{seg:18,lati:9})
 o.tubo('Coledoco',0x86a94a,[[-.62,1.75,-.1],[-.72,1.1,-.05],[-.92,.4,.1],[-1.2,-.12,.24],[-1.4,-.36,.24],[-1.56,-.44,.17]],t=>.07-.02*t,{seg:50,lati:16})
 o.massa('Papilla duodenale maggiore',0xd9685c,[-1.6,-.45,.13],[.1,.085,.08]);o.massa('Papilla duodenale minore',0xd9685c,[-1.6,.1,.11],[.055,.05,.05])
 for(let i=0;i<46;i++){const u=.12+.84*caso(i),p=c.getPointAt(u),t=c.getTangentAt(u),b=V(-t.y,t.x,0).normalize(),q=(caso(i+90)-.5)*1.5*r(u);p.addScaledVector(b,q);p.z+=r(u)*cos(1.15)-.01;o.goccia('Isole di Langerhans',0xb06bb3,p.toArray(),.017+.01*caso(i+7),{n:6,n2:8})}
 o.tubo('Arteria splenica',0xd8322c,Array.from({length:26},(_,i)=>{const u=.4+.6*i/25,p=c.getPointAt(u);return [p.x,p.y+r(u)+.05+.05*sin(i*1.3),p.z-.05]}),.034,{seg:80,lati:10})
 o.tubo('Vena splenica',0x3c67b4,Array.from({length:14},(_,i)=>{const u=.42+.58*i/13,p=c.getPointAt(u);return [p.x,p.y+r(u)*.25,p.z-r(u)-.02]}),.05,{seg:50,lati:10})
 o.flusso(motions,'Succo pancreatico · direzione',0xfffde0,W.map(p=>V(p.x,p.y,p.z+.05)),.026,7,.1)
}
function acini(ctx,o){
 o.inquadra([0,0,0],1.12)
 const {motions}=ctx,centri=[[-1.6,.95],[-1.75,.05],[-1.45,-.95],[-.6,1.35],[-.5,-1.35]],T0=[-.72,.0,0]
 for(const [i,[x,y]] of centri.entries()){
  const d=V(T0[0]-x,T0[1]-y,0).normalize()
  for(let k=0;k<46;k++){const b=Math.acos(1-2*(k+.5)/46),a=k*2.4,v=V(sin(b)*cos(a),cos(b),sin(b)*sin(a));if(v.dot(d)>.86||(v.z>.62))continue
   const q=V(x,y,0).addScaledVector(v,.33);o.massa('Cellule acinose',k%2?0xe08a7b:0xd87a78,q.toArray(),[.13,.13,.13],{n:9,n2:12,forma:w=>1-.18*max(0,-w.dot(v))})
   const e=V(x,y,0).addScaledVector(v,.41);if(v.z>-.1){o.goccia('Nuclei',0x4b2f6d,e.toArray(),.046,{n:6,n2:8});for(let z=0;z<3;z++)o.goccia('Granuli di zimogeno',0xffd77a,V(x,y,.03).addScaledVector(v,.2).add(V(.03*cos(z*2),.03*sin(z*2),.03)).toArray(),.02,{n:5,n2:6})}}
  const m=V(x,y,.03).addScaledVector(d,.42)
  o.tubo('Dotto intercalare',0xf4e3a8,[[x,y,.05],m,[(m.x+T0[0])/2,(m.y+T0[1])/2+.05*(i%2?1:-1),.05],[T0[0],T0[1]+(y>0?.12:-.12)*(abs(y)>.2?1:0),.05]],.06,{seg:22,lati:14})
  o.flusso(motions,'Enzimi · direzione',0xfff3b0,[[x,y,.14],[m.x,m.y,.14],[T0[0],T0[1],.16]],.03,2,.2)
 }
 o.tubo('Dotto intralobulare',0xe9d08a,[[-.75,1.0,-.02],[-.72,0,.03],[-.75,-1.0,-.02],[-.7,-2.0,-.05]],t=>.1+.05*t,{seg:40,lati:20})
 // isola con capillari
 const C=V(1.05,.0,0),tipi=[['Cellule beta',0x5f9fd6],['Cellule alfa',0xe06a78],['Cellule delta',0x6bbf83]]
 for(let k=0;k<150;k++){const b=Math.acos(1-2*(k+.5)/150),a=k*2.4,R=.95*Math.cbrt(.18+.82*caso(k)),v=V(sin(b)*cos(a),cos(b),sin(b)*sin(a)*.6);if(v.z*R>.33)continue
  const [nm,c]=tipi[caso(k+300)<.62?0:caso(k+300)<.9?1:2],p=C.clone().addScaledVector(v,R);o.massa(nm,c,p.toArray(),[.13,.125,.12],{n:8,n2:11})
  if(v.z>0)o.goccia('Nuclei',0x3a2a5c,[p.x,p.y,p.z+.085],.05,{n:6,n2:8})}
 const cap=[[2.6,.75,.1],[1.9,.55,.35],[1.5,.5,.42],[1.2,.15,.45],[.85,.35,.44],[.55,.05,.42],[.9,-.25,.46],[1.3,-.2,.45],[1.45,-.55,.4],[1.0,-.75,.36],[1.2,-1.2,.2],[1.7,-1.75,.1]]
 o.tubo('Capillare fenestrato',0xd0413d,cap,.055,{seg:130,lati:12});o.tubo('Capsula dell’isola',0xf3dcc0,Array.from({length:50},(_,i)=>{const a=i/49*2*PI;return [C.x+1.12*cos(a),1.12*sin(a),0]}),.02,{seg:100,lati:7})
 o.flusso(motions,'Insulina nel sangue',0x9fe6ff,cap.map(([x,y,z])=>[x,y,z+.07]),.034,7,.09)
}
export const pancreasCatalogo=['Pancreas in sezione','Pancreas','pancreas dotto wirsung santorini papilla ampolla acini isole di langerhans cellule beta alfa duodeno coledoco',['Pancreas e duodeno','Acini e isole'],[
 ['Dalla testa alla coda','La testa è accolta nella curva del duodeno, a sinistra di chi guarda. Corpo e coda si dirigono verso la milza. Il pancreas è in gran parte retroperitoneale.'],
 ['Dotti','Il dotto principale raccoglie il succo pancreatico e di solito si unisce al coledoco prima di aprirsi sulla papilla duodenale maggiore. Il dotto accessorio, quando è pervio, sbocca più in alto sulla papilla minore.'],
 ['Parte esocrina','Le cellule acinose producono enzimi digestivi, conservati nei granuli di zimogeno. Il secreto passa nei dotti intercalari e poi nei dotti di calibro maggiore.'],
 ['Parte endocrina','Le isole di Langerhans riversano ormoni nei capillari. Le cellule beta producono insulina, le alfa glucagone, le delta somatostatina.'],
 ['Limiti','Isole molto ingrandite rispetto all’organo. Numero e disposizione delle cellule sono schematici. I dotti presentano numerose varianti anatomiche.']
],[['OpenStax · Anatomy and Physiology 2e · §17.9 The Endocrine Pancreas · 2022',os+'17-9-the-endocrine-pancreas'],['OpenStax · Anatomy and Physiology 2e · §23.6 Accessory Organs in Digestion · 2022',os+'23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder']]]

export function fegato(ctx){
 if(ctx.n)return viscera(ctx)
 const o=officina(ctx);o.inquadra([0,.1,0],1.12)
 const su=o.curva([[-2.24,-.2,0],[-2.12,.75,0],[-1.6,1.33,0],[-.8,1.52,0],[.1,1.42,0],[1.25,1.2,0],[2.05,.92,0],[2.32,.68,0]]),giu=o.curva([[-2.24,-.2,0],[-2.08,-.85,0],[-1.5,-1.12,0],[-.75,-.86,0],[.1,-.45,0],[1.25,.18,0],[2.0,.52,0],[2.32,.68,0]])
 const taglio=(u,w)=>su.getPoint(u).lerp(giu.getPoint(u),w)
 o.foglio('Parenchima epatico',0x8a3a2d,90,44,(u,w)=>{const p=taglio(u,(1-cos(w*PI))/2);p.z=-1.05*pow(sin(PI*min(1,u*1.0)),.55)*sin(w*PI)*(1-.45*u);return p},{tex:'grana',ru:6,rv:5,rilievo:.7,ruvido:.3})
 o.foglio('Superficie di sezione',0xa84e3d,170,90,(u,w)=>{const p=taglio(u,w);return [p,.93+.16*sin(p.x*62+3*sin(p.y*31))*sin(p.y*66+3*sin(p.x*29))]},{tex:'lobuli',ru:14,rv:9,rilievo:2.2,ruvido:.45})
 o.foglio('Capsula di Glisson',0xe2b79c,150,3,(u,w)=>{const q=u*2%1.00001,p=u<.5?taglio(u*2,.012*w):taglio(2-u*2,1-.012*w);p.z=.006;return p})
 const dentro=p=>{for(let i=0;i<40;i++){const a=su.getPoint(i/39),b=giu.getPoint(i/39);if(abs(a.x-p.x)<.07&&p.y<a.y-.09&&p.y>b.y+.09)return true}return false}
 // alberi vascolari ramificati, distribuiti sulla superficie di sezione
 function albero(voci,p,a,l,liv,s){
  const pts=[p.clone()],q=p.clone();let A=a
  for(let i=0;i<4;i++){A+=(caso(s+i)-.5)*.34;const e=q.clone().add(V(cos(A)*l/4,sin(A)*l/4,0));if(!dentro(e))break;q.copy(e);pts.push(e)}
  if(pts.length<2)return
  for(const [nome,col,r,dx,dz] of voci){const R=r*pow(.66,liv);if(R<.005)continue;const f=pow(.72,liv);o.tubo(nome,col,pts.map((v,i)=>{const t=V(-sin(a),cos(a),0);return v.clone().addScaledVector(t,dx*f).add(V(0,0,dz*f+.012))}),t=>R*(1-.3*t),{seg:12,lati:liv<2?12:6})}
  if(liv<4)for(const k of [-1,1])albero(voci,q,A+k*(.36+.3*caso(s+k+5)),l*.76,liv+1,s*2+k+13)
 }
 const TR=[['Vena porta',0x7a5bb0,.085,0,.06],['Arteria epatica',0xe0382f,.036,.1,.1],['Dotti biliari',0x86a93c,.032,-.095,.1]]
 const ilo=V(-.12,-.2,0)
 for(const [a,l,s] of [[2.75,.62,3],[3.5,.55,17],[2.1,.55,29],[1.05,.5,57]])albero(TR,ilo,a,l,0,s)
 const sin1=V(.62,.42,0);for(const [nome,col,r,dx,dz] of TR)o.tubo(nome,col,[[ilo.x,ilo.y,dz],[.1,.1+dx*.5,dz+.01],[.35,.3+dx,dz],[sin1.x,sin1.y+dx,dz]],t=>r*(1-.25*t),{seg:20,lati:12})
 for(const [a,l,s] of [[.42,.55,41],[1.15,.42,71],[.02,.4,83]])albero(TR,sin1,a,l,1,s)
 const VE=[['Vene epatiche',0x3a6db5,.075,0,.035]],cava=V(-.18,1.3,0)
 for(const [a,l,s] of [[3.6,.66,5],[4.45,.6,23],[-.38,.62,37]])albero(VE,cava,a,l,0,s)
 albero(VE,V(.45,1.05,0),-.18,.62,1,91)
 o.tubo('Vena cava inferiore',0x3a6db5,[[-.18,-1.55,-.75],[-.18,0,-.6],[-.18,1.25,-.25],[-.18,1.95,-.3]],.15,{lati:20})
 const peduncolo=(nome,c,r,p)=>o.tubo(nome,c,p,r,{lati:16})
 peduncolo('Vena porta',0x7a5bb0,.095,[ilo.clone().setZ(.07),[-.1,-.7,.12],[.02,-1.2,.1],[.1,-1.75,.05]])
 peduncolo('Arteria epatica',0xe0382f,.042,[[-.08,-.2,.13],[.06,-.7,.24],[.25,-1.15,.2],[.5,-1.6,.12]])
 peduncolo('Dotto epatico comune',0x86a93c,.048,[[-.17,-.2,.13],[-.24,-.6,.24],[-.24,-.95,.24]]);peduncolo('Coledoco',0x86a93c,.052,[[-.24,-.95,.24],[-.2,-1.35,.2],[-.12,-1.8,.14]])
 o.tubo('Dotto cistico',0x86a93c,[[-.74,-.72,.3],[-.6,-.66,.34],[-.5,-.78,.32],[-.36,-.8,.3],[-.24,-.95,.24]],(t,a)=>.036+.008*sin(t*50),{seg:50,lati:12})
 o.tubo('Colecisti',0x6f9a45,[[-1.42,-1.62,.22],[-1.3,-1.42,.26],[-1.05,-1.05,.3],[-.86,-.8,.31],[-.74,-.72,.3]],t=>.27*pow(sin(PI*min(.93,.05+.88*t)),.6)*(1-.5*t),{seg:44,lati:28,tex:'grana'})
 o.foglio('Legamento falciforme',0xe8cdb0,14,8,(u,w)=>V(.42,1.38-1.5*u*.8,.02+.0*w).add(V(0,0,-.95*w*(1-.6*u))),{op:.55})
}

export function muscolo(ctx){
 const o=officina(ctx),{n,motions}=ctx,R=0xb8403a
 if(n===1)return sarcomero(ctx,o)
 if(n===2)return tipi(ctx,o)
 o.inquadra([-.25,0,0],.95,[.18,.5,0])
 const asse=V(1,0,0),disco=(k,r)=>{const a=k*2.4,q=r*Math.sqrt((k+.5)/19);return [q*cos(a),q*sin(a)]}
 // strati a cannocchiale lungo x: tendine, epimisio, fascicoli, fibra, miofibrille
 o.tubo('Tendine',0xf1e6d0,[[-3.0,0,0],[-2.4,0,0],[-1.9,0,0]],t=>.22+.55*t*t,{tex:'fibre',ru:2,rv:5,lati:40})
 o.tubo('Epimisio',0xe2c3ae,[[-1.95,0,0],[-1.2,0,0],[-.5,0,0]],t=>.77+.13*sin(PI*t*.6),{tex:'fibre',ru:2,rv:6,lati:50,op:1})
 for(let k=0;k<19;k++){const [y,z]=disco(k,.76),l=k===0?1.0:.15+.28*caso(k)
  o.tubo('Fascicolo muscolare',k%2?0xb23d38:0xc24a41,[[-.55,y,z],[-.2,y,z],[l-.1,y,z]],.145,{lati:18,tex:'fibre',ru:2,rv:4,rilievo:2})
  o.tubo('Perimisio',0xeed6c2,[[l-.13,y,z],[l-.1,y,z]],.152,{lati:18})
  for(let j=0;j<13;j++){const a=j*2.4,q=.12*Math.sqrt((j+.4)/13),L=k===0&&j===0?1.0:.1+.06*caso(k*9+j);o.tubo('Fibra muscolare',0xd9635a,[[l-.14,y+q*cos(a),z+q*sin(a)],[l-.1+L,y+q*cos(a),z+q*sin(a)]],.028,{seg:4,lati:9})}
 }
 // fibra ingrandita
 const F=[[1.0,0,0],[1.35,.12,.25],[1.7,.2,.5]]
 o.tubo('Fibra muscolare',0xd9635a,[[.9,0,0],[1.15,.02,.05],[1.3,.05,.12]],t=>.03+.3*t*t,{lati:26})
 o.tubo('Sarcolemma',0xe88b78,[[1.3,.05,.12],[1.8,.06,.14],[2.1,.06,.14]],.34,{lati:34,tinta:u=>.86+.2*(sin(u*70)>0?1:0)})
 for(let i=0;i<5;i++)o.massa('Nuclei periferici',0x5a3a86,[1.42+.14*i,.06+.33*cos(i*1.7-.5),.14+.33*sin(i*1.7-.5+1)],[.07,.03,.03])
 for(let k=0;k<22;k++){const a=k*2.4,q=.29*Math.sqrt((k+.4)/22),L=2.22+.5*caso(k);o.tubo('Miofibrilla',0xc9504a,[[2.05,.06+q*cos(a),.14+q*sin(a)],[L,.06+q*cos(a),.14+q*sin(a)]],.05,{seg:46,lati:10,tinta:u=>new T.Color(sin(u*(L-2.05)*62)>0?0x9d2f33:0xf0a793)})}
 for(let i=0;i<7;i++)o.tubo('Reticolo sarcoplasmatico',0x5fb0c9,Array.from({length:18},(_,j)=>{const a=j/17*5+i;return [2.02+.02*i+.02*sin(j*2),.06+.33*cos(a),.14+.33*sin(a)]}),.009,{seg:40,lati:5})
 o.tubo('Capillare',0xd8322c,Array.from({length:22},(_,i)=>[-.45+.075*i,.93+.03*sin(i),.1+.1*sin(i*.9)]),.028,{seg:60,lati:8});o.tubo('Fibra nervosa',0xf2cf5b,Array.from({length:22},(_,i)=>[-1.8+.13*i,1.02-.05*sin(i*.5),.35+.03*sin(i)]),.03,{seg:60,lati:8})
}
function sarcomero(ctx,o){
 o.inquadra([0,0,0],1.02,[.28,.3,0])
 const act=[],mio=[],zd=[],righe=[-.72,-.24,.24,.72]
 for(const s of [-1,1])zd.push([s,o.foglio('Disco Z',0x7a5bb0,40,24,(u,w)=>{const y=-1.15+2.3*u,z=-1.0+2*w;return V(s*(2.1+.05*(((Math.floor(u*20)+Math.floor(w*12))%2)?1:-1)),y,z)},{ruvido:.6})])
 for(const y of righe)for(const z of [-.6,0,.6]){
  o.tubo('Miosina · filamento spesso',0xb9433b,[[-1.12,y,z],[0,y,z],[1.12,y,z]],t=>.075*pow(sin(PI*min(1,max(0,.04+.92*t))),.3),{lati:14,seg:30})
  for(let i=0;i<9;i++)for(const s of [-1,1]){const x=s*(.26+.095*i),a=i*1.05;const m=o.tubo('Teste della miosina',0xf08d5b,[[x,y+.07*cos(a),z+.07*sin(a)],[x+s*.05,y+.14*cos(a),z+.14*sin(a)]],t=>.014+.022*t,{seg:5,lati:7});mio.push([m,s,i])}
  for(const s of [-1,1])o.tubo('Titina',0xf2d25f,Array.from({length:26},(_,i)=>[s*(1.12+.95*i/25),y+.03*cos(i*1.6),z+.03*sin(i*1.6)]),.01,{seg:70,lati:5})
 }
 for(const y of [-.96,-.48,0,.48,.96])for(const z of [-.3,.3])for(const s of [-1,1]){
  for(const f of [0,PI])act.push([s,o.tubo('Actina · filamento sottile',f?0x5fae9d:0x74c7b3,Array.from({length:40},(_,i)=>{const a=i*.55+f;return [s*(2.08-1.62*i/39),y+.034*cos(a),z+.034*sin(a)]}),.027,{seg:120,lati:7})])
  for(let i=0;i<6;i++)act.push([s,o.goccia('Troponina',0xf5e27a,[s*(1.85-.25*i),y+.055,z+.02],.03,{n:6,n2:8})])
 }
 o.foglio('Linea M',0xe8c9a4,10,10,(u,w)=>V(0,-1.0+2*u,-.8+1.6*w),{op:.4})
 const g=o.g;ctx.motions.push(t=>{const q=.5-.5*cos(t*1.5);for(const [s,m] of [...act,...zd])m.position.x=-s*q*.36*g;for(const [m,s,i] of mio)m.position.x=s*.03*g*sin(t*9+i)*(q>.03&&q<.97?1:0)})
}
function tipi(ctx,o){
 o.inquadra([0,0,0],1.12)
 const riga=(y)=>y,st=(f)=>u=>new T.Color(sin(u*f)>0?0xa5383a:0xe08b7d)
 // scheletrico
 for(let j=0;j<4;j++){const y=1.55-.24*j;o.tubo('Muscolo scheletrico',0xc9504a,[[-2,y,.02*(j%2)],[0,y+.02*sin(j),0],[2,y,0]],.115,{seg:240,lati:16,tinta:st(260)});for(let i=0;i<6;i++)o.massa('Nuclei periferici',0x4b2f78,[-1.7+.65*i+.2*(j%2),y+(i%2?.085:-.085),.07],[.075,.022,.03],{n:8,n2:10})}
 // cardiaco: cellule ramificate con dischi intercalari
 for(let j=0;j<4;j++)for(let i=0;i<5;i++){const y=.42-.26*j,x=-2+.82*i+(j%2?.32:0),x1=min(2.05,x+.8);if(x1-x<.3)continue;o.tubo('Muscolo cardiaco',0xc24a48,[[x,y,0],[(x+x1)/2,y+.02,0],[x1,y,0]],.105,{seg:70,lati:16,tinta:st(64)});if(j<3&&i<4)o.tubo('Muscolo cardiaco',0xc24a48,[[x+.42,y-.02,.0],[x+.56,y-.13,.02],[x+.7,y-.25,0]],.075,{seg:18,lati:12});o.massa('Nucleo centrale',0x4b2f78,[(x+x1)/2,y+.02,.095],[.085,.045,.03],{n:8,n2:12});o.massa('Disco intercalare',0x33203f,[x1+.008,y,0],[.016,.112,.112],{n:8,n2:14})}
 // liscio: cellule fusate
 for(let j=0;j<5;j++)for(let i=0;i<4;i++){const y=-.92-.17*j,x=-1.55+1.05*i+(j%2?.5:0);if(x>1.75)continue;o.tubo('Muscolo liscio',0xd98078,[[x-.55,y,0],[x,y+.012,.03],[x+.55,y,0]],t=>.092*pow(sin(PI*min(.98,max(.02,t))),.8),{seg:26,lati:14,tex:'fibre'});o.massa('Nucleo centrale',0x4b2f78,[x,y+.015,.115],[.12,.032,.025],{n:8,n2:12})}
}
export const muscoloCatalogo=['Muscolo e sarcomero','Muscoli','muscolo fibra fascicolo miofibrilla sarcomero actina miosina titina disco z contrazione scheletrico cardiaco liscio tessuto muscolare',['Dal muscolo alla miofibrilla','Sarcomero','Tre tipi di muscolo'],[
 ['Organizzazione','L’epimisio avvolge il muscolo, il perimisio i fascicoli, l’endomisio le singole fibre. Ogni fibra contiene molte miofibrille, formate da sarcomeri in serie.'],
 ['Sarcomero','È il tratto compreso tra due dischi Z. I filamenti spessi sono di miosina, quelli sottili soprattutto di actina. La titina collega la miosina ai dischi Z.'],
 ['Contrazione','Il calcio si lega alla troponina ed espone i siti di legame sull’actina. Le teste della miosina trascinano i filamenti sottili verso la linea M. Il sarcomero si accorcia, la lunghezza dei filamenti non cambia.'],
 ['Confronto','Scheletrico: fibre lunghe, striate, con nuclei periferici. Cardiaco: cellule striate e ramificate, unite da dischi intercalari. Liscio: cellule fusate senza striature, con un nucleo centrale.'],
 ['Limiti','Ingrandimenti diversi nella stessa scena. Numero dei filamenti, distanze e velocità sono schematici.']
],[['OpenStax · Anatomy and Physiology 2e · §10.2 Skeletal Muscle · 2022',os+'10-2-skeletal-muscle'],['OpenStax · Anatomy and Physiology 2e · §4.4 Muscle Tissue · 2022',os+'4-4-muscle-tissue']]]
