// Cuore in sezione, mammella, laringe e gola, tiroide. Geometria originale, proporzioni didattiche.
import * as T from 'three'
import {officina,V,sin,cos,PI,exp,max,min,abs,pow,liscia,caso} from './modella.js'
const ART=0xd8322c,VEN=0x3c67b4,NER=0xf0cf62,GRA=0xf2cc74
const TOT=2*PI
// guscio posteriore bombato a partire da un contorno
export function dorso(o,nome,col,P,C,prof,opt={}){const c=new T.CatmullRomCurve3(P.map(([x,y])=>V(x,y,0)),true,'centripetal');return o.foglio(nome,col,120,20,(u,w)=>{const p=c.getPointAt(u%1).lerp(V(...C,0),1-cos(w*PI/2));p.z=-prof*sin(w*PI/2);return p},{chiuso:false,...opt})}
export const anello=(c,r,n=40,k=1)=>Array.from({length:n+1},(_,i)=>[c[0]+r*cos(i/n*TOT),c[1]+k*r*sin(i/n*TOT),c[2]||0])
function camere(o,velo){
 const op=velo?.32:1
 const EST=[[-1.38,1.05],[-1.58,.4],[-1.42,-.2],[-1.0,-.85],[-.3,-1.42],[.55,-1.85],[1.05,-1.9],[1.5,-1.5],[1.7,-.8],[1.62,0],[1.52,.6],[1.35,1.05],[.8,1.28],[.1,1.2],[-.6,1.32]]
 const DX=[[-.24,.12],[-.18,.6],[-.3,1.03],[-.8,1.17],[-1.26,.95],[-1.44,.45],[-1.24,.08],[-1.24,-.18],[-.82,-.82],[-.15,-1.26],[.42,-1.55],[.2,-1.08],[-.07,-.6],[-.22,-.1]]
 const SX=[[.12,.12],[-.02,.35],[.0,.95],[.3,1.08],[.8,1.1],[1.27,.88],[1.36,.42],[1.2,.08],[1.24,-.5],[1.12,-1.12],[.9,-1.46],[.68,-1.18],[.44,-.65],[.3,-.1]]
 const s=o.sagoma(EST,160);s.holes.push(new T.Path(o.sagoma(DX,120).getPoints()),new T.Path(o.sagoma(SX,120).getPoints()))
 o.estruso('Miocardio',0xb1443c,s,-.62,.62,{tex:'fibre',ru:.7,rv:.7,rilievo:1.5,op})
 dorso(o,'Epicardio',0xc8604f,EST,[.1,-.2],.98,{tex:'grana',ru:6,rv:2,op})
 const cavo=(nome,col,P,C)=>dorso(o,nome,col,P,C,.72,{tex:'fibre',ru:9,rv:1,rilievo:2,op:velo?.25:1})
 cavo('Endocardio · cavità destre',0x8f3b46,DX,[-.6,-.1]);cavo('Endocardio · cavità sinistre',0xa83a38,SX,[.65,-.1])
 o.tubo('Grasso epicardico',GRA,[[-1.52,.12,.02],[-1.45,.02,.02],[-1.36,-.1,.02]],.075,{op});o.tubo('Grasso epicardico',GRA,[[1.62,.2,.02],[1.6,.05,.02],[1.62,-.12,.02]],.075,{op})
 return {DX,SX,op}
}
function vasiCuore(o,op){
 o.tubo('Vena cava superiore',VEN,[[-1.0,2.1,-.3],[-.98,1.6,-.28],[-.92,1.1,-.25]],.21,{op,lati:22});o.tubo('Vena cava inferiore',VEN,[[-1.05,-1.55,-.55],[-1.1,-.9,-.6],[-1.05,.1,-.5]],.2,{op,lati:22})
 o.tubo('Aorta',ART,[[.18,.15,-.45],[.05,.9,-.4],[-.12,1.6,-.25],[.18,2.05,-.35],[.62,1.95,-.6],[.75,1.5,-.8],[.78,.6,-1.05]],.215,{op,lati:24})
 for(const [x,y] of [[-.05,2.5],[.2,2.62],[.45,2.5]])o.tubo('Aorta',ART,[[x*.8+.05,2.05,-.4],[x,2.3,-.38],[x*1.1,y,-.36]],.07,{op})
 o.tubo('Tronco polmonare',0x4f7cc4,[[-.05,-.3,.02],[.12,.5,.2],[.38,1.2,.12],[.55,1.62,-.15]],.2,{op,lati:22});for(const s of [-1,1])o.tubo('Arterie polmonari',0x4f7cc4,[[.55,1.62,-.15],[.55+s*.45,1.6,-.4],[.45+s*1.15,1.5,-.5]],.14,{op})
 for(const [x,y] of [[1.75,.95],[1.8,.55]])o.tubo('Vene polmonari',0xd8544a,[[2.1,y+.05,-.4],[x-.2,y,-.35],[1.25,y-.05,-.3]],.1,{op})
}
function valvole(o){
 const lembo=(nome,a,b,z0)=>o.foglio(nome,0xf3dcb4,14,20,(u,w)=>{const z=-.6*sin(w*PI/2)*(1-.25*u);const p=V(a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,0);p.x+=(b[0]-a[0])*.18*sin(u*PI);p.z=z;return p},{op:.95,ruvido:.4})
 const c=[['Valvola tricuspide',[-.25,.02],[-.5,-.45]],['Valvola tricuspide',[-1.22,.0],[-.88,-.42]],['Valvola mitrale',[.3,.02],[.62,-.5]],['Valvola mitrale',[1.2,.0],[.92,-.42]]]
 c.forEach(([n,a,b],i)=>{lembo(n,a,b);const pap=[[-.25,-.72],[-.72,-.66],[.6,-.98],[1.05,-.9]][i],base=[[.0,-.95],[-.6,-.95],[.72,-1.25],[1.1,-1.1]][i];o.tubo('Muscoli papillari',0xb84a42,[[base[0],base[1],-.12],[(base[0]+pap[0])/2,(base[1]+pap[1])/2,-.1],[pap[0],pap[1],-.1]],t=>.1*(1-.55*t),{tex:'fibre'});for(let k=0;k<5;k++)o.tubo('Corde tendinee',0xfbf0d6,[[pap[0],pap[1],-.1],[b[0]+.05*(k-2)*.5,b[1]-.02,-.02-.09*k]],.0085,{seg:4,lati:5})})
 for(const [x0,x1] of [[-1.24,-.24],[.29,1.21]])for(const x of [x0,x1])o.goccia('Anelli fibrosi',0xf7e8c6,[x,.03,.0],[.05,.05,.05])
}
export function cuore(ctx){
 const o=officina(ctx),{n,motions}=ctx
 if(n===2)return parete(ctx,o)
 o.inquadra([.08,.2,0],1.0)
 const {op}=camere(o,n===1);vasiCuore(o,n===1?.18:1)
 if(n===0){valvole(o)
  for(let i=0;i<14;i++){const d=i<8,x=d?-.95+.12*i:.6+.09*(i-8),y=d?-.72-.1*i*.8:-1.12-.03*i;o.tubo('Trabecole carnose',0xa53d3a,[[x,y,-.25],[x+.12,y+.12,-.3],[x+.2,y+.3,-.42]],.03,{seg:10,lati:7})}
  o.goccia('Fossa ovale',0xc77a72,[-.17,.55,-.2],[.03,.14,.14])
  o.flusso(motions,'Sangue venoso',0x7fb0ff,[[-.95,1.9,.05],[-.85,.7,.05],[-.7,-.1,.05],[-.35,-.85,.05],[-.12,-.35,.12],[.12,.5,.45],[.5,1.5,.15]],.045,8,.14)
  o.flusso(motions,'Sangue arterioso',0xffa08a,[[1.9,.95,.05],[1.0,.7,.05],[.76,-.05,.05],[.85,-1.0,.05],[.45,-.4,.1],[.2,.3,.05],[.0,1.2,-.1]],.045,8,.14)
  return}
 const E=0xf7e05a,filo=(nome,p,r)=>o.tubo(nome,E,p,r,{luce:0x5a4a08,lati:9})
 o.massa('Nodo senoatriale',0xffd23e,[-1.02,1.02,.08],[.12,.16,.06],{luce:0x6a5200});o.massa('Nodo atrioventricolare',0xffd23e,[-.2,.2,.08],[.1,.075,.06],{luce:0x6a5200})
 for(const q of [[[-1.02,1.02,.08],[-.6,.98,.1],[-.28,.65,.1],[-.2,.2,.08]],[[-1.02,1.02,.08],[-.9,.6,.1],[-.6,.35,.1],[-.2,.2,.08]],[[-1.02,1.02,.08],[-1.28,.6,.1],[-1.0,.15,.1],[-.2,.2,.08]],[[-1.02,1.02,.08],[-.4,1.18,.1],[.4,1.16,.1],[1.05,1.0,.1]]])filo('Vie internodali e interatriali',q,.017)
 filo('Fascio di His',[[-.2,.2,.08],[.02,.06,.1],[.07,-.15,.1]],.035)
 const D=[[.07,-.15,.1],[.05,-.6,.1],[.3,-1.15,.1],[.5,-1.55,.1],[.0,-1.35,.1],[-.7,-.92,.1],[-1.2,-.35,.1]],S=[[.07,-.15,.1],[.3,-.6,.1],[.55,-1.15,.1],[.85,-1.6,.1],[1.2,-1.3,.1],[1.38,-.7,.1],[1.38,-.1,.1]]
 filo('Branca destra',D.slice(0,4),.026);filo('Branca sinistra',S.slice(0,4),.03);filo('Fibre di Purkinje',D.slice(3),.017);filo('Fibre di Purkinje',S.slice(3),.017)
 for(const A of [D,S])for(let i=3;i<7;i++)for(const k of [-1,1])filo('Fibre di Purkinje',[A[i],[A[i][0]+.1*k,A[i][1]+.12,.1],[A[i][0]+.16*k,A[i][1]+.2,.05]],.009)
 // impulso: atri, ritardo al nodo AV, ventricoli
 const seg=[[[[-1.02,1.02,.16],[-.6,.98,.16],[-.28,.65,.16],[-.2,.2,.16]],0,.28],[[[-1.02,1.02,.16],[-.4,1.18,.16],[.4,1.16,.16],[1.05,1.0,.16]],0,.28],[[[-.2,.2,.16],[.02,.06,.16],[.07,-.15,.16]],.45,.55],[D.map(([x,y])=>[x,y,.16]),.55,.85],[S.map(([x,y])=>[x,y,.16]),.55,.85]]
 for(const [p,a,b] of seg){const c=o.curva(p),m=ctx.mesh(new T.SphereGeometry(.065,16,12),0x7dfff0,'Impulso elettrico');m.material.emissive.setHex(0x2aa090);m.userData.percorso=true;motions.push(t=>{const q=(t*.38)%1,u=(q-a)/(b-a);m.visible=u>=0&&u<=1;if(m.visible)m.position.copy(c.getPointAt(min(1,u)).applyMatrix4(o.m))})}
}
function parete(ctx,o){
 o.inquadra([0,0,0],1.12,[.22,-.5,0])
 const L=(nome,c,y0,y1,x={})=>o.estruso(nome,c,o.sagoma([[-1.7,y0],[1.7,y0],[1.7,y1],[-1.7,y1]],0,false),-.7,1.4,{tex:'grana',ru:2,rv:2,...x})
 L('Pericardio fibroso',0xe8d8bd,1.42,1.6,{tex:'fibre'});L('Pericardio sieroso · foglietto parietale',0xf0b9a4,1.36,1.42);L('Cavità pericardica',0x7fc6dd,1.2,1.36,{op:.45,tex:''});L('Epicardio',0xf0b9a4,1.14,1.2);L('Grasso epicardico',GRA,.86,1.14,{tex:'lobuli'})
 o.tubo('Arteria coronaria',ART,[[-1.75,1.0,.72],[-.6,1.02,.72],[.5,.98,.72],[1.75,1.0,.72]],.08);o.tubo('Vena cardiaca',VEN,[[-1.75,.93,.55],[0,.95,.6],[1.75,.92,.55]],.07)
 for(let i=0;i<6;i++)o.tubo('Arteria coronaria',ART,[[-1.4+.55*i,1.0,.72],[-1.36+.55*i,.5,.73],[-1.25+.55*i,-.2-.3*caso(i),.72]],t=>.035*(1-.6*t),{seg:14,lati:8})
 ;[[.86,.35,.9],[.35,-.35,0],[-.35,-.86,-.9]].forEach(([y1,y0,a],k)=>{L('Miocardio',[0xb8453d,0xa63a36,0xb8453d][k],y0,y1,{tex:'fibre'});for(let i=-9;i<=9;i++){const x=i*.19,y=(y0+y1)/2,h=(y1-y0)/2-.02;if(k===1){if(abs(i)<3)o.tubo('Miocardio',0xd0605a,[[-1.7,y+i*.11,.71],[1.7,y+i*.11,.71]],.035,{seg:6,lati:7});continue}const d=h*Math.tan(.75)*Math.sign(a);if(abs(x)+abs(d)<1.7)o.tubo('Miocardio',0xd0605a,[[x-d,y-h,.71],[x+d,y+h,.71]],.035,{seg:5,lati:7})}})
 L('Endocardio',0xf3cdb6,-1.0,-.86);for(let i=0;i<14;i++)for(let j=0;j<6;j++)o.massa('Endotelio',0xe39a8e,[-1.58+.243*i,-1.02,-.58+.235*j],[.115,.025,.11],{n:6,n2:10})
}
// --- mammella ---
export function mammella(ctx){
 const o=officina(ctx),{n,motions}=ctx
 if(n===1)return alveolo(ctx,o);if(n===2)return linfaMammella(ctx,o)
 o.inquadra([-.15,-.05,0],1.12)
 const pt=(s,a)=>{const h=s*PI/2,x=-.62+1.78*pow(cos(h),.8),r=1.42*pow(sin(h),.92),y=r*cos(a);return V(x,y-.24*(1-s*s)-(y<0?.12*sin(PI*s):0),-r*.92*abs(sin(a)))}
 o.foglio('Cute',0xe3ab8b,50,60,(u,w)=>pt(u,w*PI),{tex:'grana',ru:5,rv:5,rilievo:.4})
 const taglio=(q,d)=>{const s=abs(q);const p=pt(s,q>0?0:PI),c=V(-.62,-.05,0);return p.lerp(c,d)}
 o.foglio('Cute',0xf1c6ab,160,3,(u,w)=>taglio(2*u-1,.035*w).setZ(.006))
 o.foglio('Tessuto adiposo',GRA,120,40,(u,w)=>taglio(2*u-1,.035+.965*w).setZ(0),{tex:'lobuli',ru:9,rv:4,rilievo:3})
 for(let i=0;i<150;i++){const q=2*caso(i)-1,d=.05+.32*caso(i+300)*(abs(q)>.25?1:.3),p=taglio(q,d);o.massa('Tessuto adiposo',i%3?0xf4d07c:0xeabf62,[p.x,p.y,.0],[.075+.04*caso(i+9),.065+.035*caso(i+4),.055],{n:7,n2:9})}
 const cap=pt(0,0)
 // areola e capezzolo
 o.foglio('Areola',0xa8604c,10,40,(u,w)=>{const p=pt(.02+.22*u,w*PI);p.x+=.008;return p},{tex:'grana',ru:4,rv:4});for(let i=0;i<7;i++){const p=pt(.17,.2+i*.42);o.goccia('Ghiandole areolari (di Montgomery)',0xc07a62,p.toArray(),.026)}
 o.massa('Capezzolo',0x9c5543,[cap.x+.08,cap.y,0],[.15,.11,.11],{arco:[PI/2,3*PI/2],tex:'grana'});o.foglio('Capezzolo',0xb9705a,14,14,(u,w)=>V(cap.x+.08+.15*(2*u-1),cap.y+(2*w-1)*.11*Math.sqrt(max(0,1-(2*u-1)**2)),.004))
 // lobi: alveoli raccolti in lobuli, dotti fino al capezzolo
 const lobi=[[.42,.86,0],[-.02,.62,1],[.34,.42,2],[-.12,.12,3],[.3,-.02,4],[-.1,-.42,5],[.32,-.46,6],[.1,-.86,7],[.5,-.86,8]]
 for(const [x,y,i] of lobi){
  const fine=V(cap.x+.2,cap.y+(4-i)*.018,.05),sen=V(cap.x-.2,cap.y+(4-i)*.055,.06),c=V(x,y,.05)
  o.tubo('Dotti galattofori',0xf6e2c4,[c,c.clone().lerp(sen,.55).add(V(0,(y-cap.y)*.14,0)),sen,fine],t=>.026+.022*exp(-(((t-.76)/.09)**2)),{seg:40,lati:12})
  for(let l=0;l<4;l++){const a=l*1.6+i,q=V(x-.17+.17*cos(a),y+.17*sin(a),.03);o.tubo('Dotti lobulari',0xf6e2c4,[c,q],.014,{seg:5,lati:6});for(let k=0;k<15;k++){const b=Math.acos(1-2*(k+.5)/15),e=k*2.4;o.goccia('Lobuli ghiandolari',k%2?0xd9737a:0xe58a8a,[q.x+.085*sin(b)*cos(e),q.y+.085*cos(b),q.z+.06*sin(b)*sin(e)],.04,{n:6,n2:8})}}}
 for(let i=0;i<9;i++){const q=-.88+.22*i,p=taglio(q,.03),e=taglio(q*.9,.86);o.tubo('Legamenti sospensori (di Cooper)',0xfbf3e2,[p,p.clone().lerp(e,.5).add(V(.04*sin(i*3),.05*cos(i*2),0)),e].map(v=>V(v.x,v.y,.02)),t=>.02*(1-.5*sin(PI*t)),{seg:16,lati:6})}
 // parete toracica
 const blocco=(nome,c,x0,x1,opt)=>o.estruso(nome,c,o.sagoma([[x0,-1.75],[x1,-1.75],[x1,1.65],[x0,1.65]],0,false),-1.1,1.1,opt)
 blocco('Fascia pettorale',0xf3e6d0,-.68,-.63,{});blocco('Muscolo grande pettorale',0xb33c38,-.95,-.68,{tex:'fibre',ru:1,rv:1});blocco('Muscoli intercostali',0x98322f,-1.32,-.97,{tex:'fibre',ru:2,rv:2})
 for(let i=0;i<4;i++)o.massa('Coste',0xeadcb8,[-1.15,1.25-.85*i,.0],[.15,.25,.04],{tex:'spugna'});blocco('Pleura parietale',0xe7a99b,-1.38,-1.33,{})
 o.flusso(motions,'Percorso del latte',0xffffff,[[.05,.62,.12],[.55,.3,.12],[cap.x-.2,cap.y+.05,.13],[cap.x+.24,cap.y+.02,.12]],.024,4,.12)
}
function alveolo(ctx,o){
 o.inquadra([-.1,0,0],1.15)
 const {motions}=ctx,A=[[-1.05,.75,0],[-1.15,-.65,0],[.05,1.05,-.2]]
 for(const [i,[x,y,z]] of A.entries()){
  const usc=V(.35,-.05,0).sub(V(x,y,z)).normalize()
  for(let k=0;k<74;k++){const b=Math.acos(1-2*(k+.5)/74),a=k*2.4,v=V(sin(b)*cos(a),cos(b),sin(b)*sin(a));if(v.z>.5||v.dot(usc)>.9)continue;const p=V(x,y,z).addScaledVector(v,.5);o.massa('Lattociti',k%2?0xe6948f:0xdf8480,p.toArray(),.115,{n:8,n2:11});const e=p.clone().addScaledVector(v,.02);if(v.z>-.15&&v.z<.5)o.goccia('Nuclei',0x5a3478,[e.x,e.y,e.z+.09],.042,{n:6,n2:7})}
  o.massa('Latte nel lume',0xfff8e6,[x,y,z],.38,{op:.9,ruvido:.15});for(let k=0;k<12;k++)o.goccia('Globuli di grasso',0xffe08a,[x+.27*cos(k*2.4)*Math.sqrt(k/12),y+.27*sin(k*2.4)*Math.sqrt(k/12),z+.33],.03,{n:6,n2:8})
  for(let k=0;k<7;k++){const a=k*.9+i;o.tubo('Cellule mioepiteliali',0x8fc07f,Array.from({length:14},(_,j)=>{const t=-1.25+j*.19;const v=V(cos(a)*cos(t),sin(t),sin(a)*cos(t));if(v.z>.35)v.z=.35;v.normalize();return V(x,y,z).addScaledVector(v,.625)}),t=>.022*(1-.6*abs(2*t-1)),{seg:26,lati:6})}
  o.tubo('Capillari',i%2?VEN:ART,Array.from({length:22},(_,j)=>{const t=j*.34+i;return [x+.69*cos(t),y+.69*sin(t),z-.12+.16*sin(j)]}),.025,{seg:80,lati:7})
  const d=V(.35,-.05,0);o.tubo('Dotto lobulare',0xf3d2b4,[V(x,y,z+.02).addScaledVector(usc,.4),V(x,y,z).lerp(d,.75),d],.13,{seg:18,lati:18,op:.92});o.flusso(motions,'Percorso del latte',0xffffff,[[x,y,z+.42],V(x,y,z+.2).addScaledVector(usc,.55),[.35,-.05,.2],[1.2,-.3,.24],[2.0,-.5,.24]],.035,3,.12)}
 o.tubo('Dotto galattoforo',0xf3d2b4,[[.3,-.03,0],[.9,-.2,0],[1.5,-.4,0],[2.1,-.55,0]],t=>.17+.05*t,{lati:22,op:.92})
}
function linfaMammella(ctx,o){ // mammella destra vista da davanti: ascella a sinistra di chi guarda
 o.inquadra([-.2,.25,0],1.02)
 const {motions}=ctx,B=[.25,-.45,0]
 for(let i=0;i<5;i++)o.tubo('Coste',0xe5d6b0,[[1.75,1.35-.62*i,-.55],[.9,1.2-.62*i,-.35],[-.2,1.3-.62*i,-.5],[-1.2,1.65-.62*i,-.95]],.1,{lati:12});o.estruso('Sterno',0xe5d6b0,o.sagoma([[1.72,1.7],[2.1,1.7],[2.05,.6],[2.1,-1.5],[1.75,-1.5],[1.8,.6]],80),-.62,.16,{tex:'spugna'})
 o.tubo('Clavicola',0xeadcb8,[[1.75,1.85,-.2],[.8,1.95,-.05],[-.3,2.1,-.3],[-1.2,2.0,-.45]],.1,{lati:14})
 o.foglio('Muscolo piccolo pettorale',0xb33c38,30,20,(u,w)=>{const a=V(-1.0,1.62,-.15),b=V(.95-.75*w,.95-1.25*w,-.22);return a.lerp(b,u).add(V(0,0,.09*sin(PI*w)))},{tex:'fibre',ru:1,rv:4,op:.85})
 o.massa('Mammella',0xe3ab8b,B,[1.15,1.05,.62],{arco:[-PI/2,PI/2],op:.32});o.tubo('Areola',0xa8604c,anello([.25,-.5,.6],.17),.03,{op:.8});o.goccia('Capezzolo',0x9c5543,[.25,-.5,.64],.08)
 const N=(nome,c,l)=>l.forEach(([x,y,z],i)=>{o.massa(nome,c,[x,y,z],[.095,.13,.08],{rot:[0,0,.5*i],n:12,n2:16,tex:'grana'})})
 N('Linfonodi ascellari · livello I',0x59b26b,[[-1.55,.2,-.1],[-1.4,.5,-.05],[-1.62,.75,-.15],[-1.25,.85,-.02],[-1.35,-.1,-.1],[-1.7,.45,-.2]]);N('Linfonodi ascellari · livello II',0x3f9f86,[[-.62,1.12,.02],[-.42,.92,.03]]);N('Linfonodi ascellari · livello III',0x2f86a0,[[.12,1.5,-.05],[.38,1.56,-.02]]);N('Linfonodi parasternali',0x8a78c9,[[1.55,.95,-.28],[1.55,.35,-.28],[1.55,-.25,-.28]]);N('Linfonodi sopraclaveari',0x6b8fd0,[[.65,2.2,-.05],[.3,2.28,-.1]])
 const vie=[[[.25,-.5,.62],[-.4,-.15,.45],[-1.0,.0,.1],[-1.4,.2,-.02],[-1.35,.6,.02],[-.6,1.1,.1],[.2,1.52,.05],[.6,2.18,.0]],[[-.1,-1.0,.4],[-.7,-.6,.3],[-1.2,-.2,.05],[-1.35,-.1,-.05]],[[.1,.1,.5],[-.5,.3,.3],[-1.1,.55,.05],[-1.4,.5,0]],[[.25,-.5,.62],[.8,-.3,.45],[1.35,-.1,-.1],[1.55,.35,-.2],[1.55,.95,-.2]]]
 for(const p of vie){o.tubo('Vasi linfatici',0x8fe0a0,p,.022,{lati:7});o.flusso(motions,'Direzione della linfa',0xeaffea,p.map(([x,y,z])=>[x,y,z+.05]),.032,5,.1)}
 o.tubo('Vena ascellare',VEN,[[-1.95,1.2,-.35],[-1.2,1.35,-.3],[-.2,1.7,-.25],[.8,1.8,-.25]],.1,{lati:14})
}
// --- laringe e gola ---
export function laringe(ctx){
 const o=officina(ctx),{n,motions}=ctx,CA=0xa9cbd3
 if(n===1){ // glottide vista dall'alto, anteriore in alto
  o.inquadra([0,-.1,0],1.15)
  o.tubo('Trachea',0xe39a8c,[[0,0,-1.6],[0,0,-.9],[0,0,-.3]],(t,a)=>.92-.03*sin(t*50),{rif:V(0,1,0),lati:40});const m=[]
  o.tubo('Cartilagine tiroidea',CA,[[-1.45,-.75,-.1],[-1.25,.25,-.1],[-.55,1.15,-.1],[0,1.5,-.1],[.55,1.15,-.1],[1.25,.25,-.1],[1.45,-.75,-.1]],.12,{lati:14});o.tubo('Cartilagine cricoide',0x8fb8c4,anello([0,-.1,-.45],1.05),.11,{lati:12})
  for(const s of [-1,1]){
   const corda=o.foglio('Corde vocali',0xfdf3e4,30,14,(u,w)=>V(s*(.03+.0*u+.36*w),1.12-1.62*u,.0-.09*w+.05*sin(PI*w)),{ruvido:.25})
   const falda=o.foglio('Pliche vestibolari (false corde)',0xdb7f77,30,16,(u,w)=>V(s*(.36+.55*w+.06*sin(PI*u)),1.18-1.8*u,.16+.14*sin(PI*w)),{tex:'grana',ru:3,rv:2});const ar=o.massa('Cartilagini aritenoidi',0x9cc4cf,[s*.3,-.68,.0],[.2,.22,.2]);const mu=o.tubo('Muscolo cricoaritenoideo posteriore',0xb8443d,[[s*.4,-.72,-.05],[s*.3,-1.05,-.3],[s*.12,-1.2,-.5]],t=>.07+.08*sin(PI*t),{tex:'fibre'})
   corda.userData.lato=s;m.push([corda,s,ar]);o.goccia('Tubercoli corniculati',0xe58f86,[s*.24,-.86,.2],.1);o.foglio('Pliche ariepiglottiche',0xe08a80,26,10,(u,w)=>V(s*(.95+.08*sin(PI*u))*(1-.68*u*u),.95-1.75*u,.28+.13*sin(PI*w)-.0).add(V(s*.14*(w-.5),0,0)),{tex:'grana'})}
  o.foglio('Epiglottide',0xe9a08f,24,30,(u,w)=>{const a=(w-.5)*2.5;return V(.78*sin(a)*(1-.15*u),1.2+.42*cos(a)*.5+.22*u,.15+.6*u-.18*a*a*.3)},{tex:'grana'})
  const pos=m.map(([c])=>c.geometry.attributes.position.array.slice());motions.push(t=>{const ap=.5+.5*sin(t*.9);m.forEach(([c,s],i)=>{const a=c.geometry.attributes.position,q=pos[i];for(let j=0;j<a.count;j++){const u=Math.floor(j/15)/30;a.array[3*j]=q[3*j]+s*o.g*.34*ap*u*(1-.5*((j%15)/14))}a.needsUpdate=true})});return}
 if(n===2)return gola(ctx,o)
 o.inquadra([0,.15,0],1.05,[.08,-.55,0])
 o.tubo('Osso ioide',0xeadcb8,[[-.85,1.62,-.75],[-.72,1.55,-.2],[-.35,1.5,.32],[0,1.5,.42],[.35,1.5,.32],[.72,1.55,-.2],[.85,1.62,-.75]],t=>.075+.05*sin(PI*t),{tex:'spugna',lati:14});for(const s of [-1,1])o.tubo('Osso ioide',0xeadcb8,[[s*.42,1.55,.25],[s*.48,1.78,.2]],.05)
 for(const s of [-1,1]){
  o.foglio('Cartilagine tiroidea',CA,26,20,(u,w)=>{const x=s*(.02+.86*pow(u,.85)),z=.62-1.15*u;return V(x,.08+(1.02-.05*u+(.0-.24*exp(-((u/.09)**2))))*w-.06*(1-w)*cos(u*4),z+.07*sin(PI*w)*(1-u))},{tex:'grana',rilievo:.6});o.tubo('Corna della cartilagine tiroidea',CA,[[s*.86,1.05,-.53],[s*.88,1.3,-.62],[s*.86,1.52,-.7]],.05);o.tubo('Corna della cartilagine tiroidea',CA,[[s*.86,.12,-.53],[s*.82,-.08,-.52],[s*.74,-.24,-.45]],.05)
  o.tubo('Muscolo cricotiroideo',0xb8443d,[[s*.16,-.18,.52],[s*.4,-.0,.36],[s*.62,.12,.02]],t=>.05+.07*sin(PI*t),{tex:'fibre',ru:2,rv:3});o.massa('Cartilagini aritenoidi',0x8fbac6,[s*.22,.2,-.5],[.12,.24,.12])}
 o.foglio('Membrana tiroioidea',0xf0dcc4,30,8,(u,w)=>{const a=(u-.5)*2;return V(.8*a,1.08+.4*w,.55-1.1*abs(a)*.95)},{op:.6})
 o.foglio('Epiglottide',0xe9c08f,30,24,(u,w)=>{const a=2*w-1,l=.34*pow(sin(PI*min(.96,.08+.72*u)),.7);return V(a*l*1.2,.62+1.45*u,.38-.55*u+.35*u*u-.18*(1-a*a)*0+.12*a*a)},{tex:'grana'})
 o.foglio('Cartilagine cricoide',0x8fb8c4,60,12,(u,w)=>{const a=u*TOT,r=.6,h=.17+.3*pow(.5-.5*cos(a),2);return V(r*sin(a)*1.05,-.42+(w)*h*1.35,.52*cos(a)-.02)},{chiuso:false,tex:'grana'});o.foglio('Membrana cricotiroidea',0xf7ecd2,14,6,(u,w)=>V(-.2+.4*u,-.18+.28*w,.56),{op:.9})
 o.tubo('Trachea',0xe39a8c,[[0,-.42,-.02],[0,-1.2,-.05],[0,-2.1,-.1]],.5,{lati:34});for(let i=0;i<6;i++)o.tubo('Anelli tracheali',CA,Array.from({length:26},(_,j)=>{const a=-2.3+4.6*j/25;return [.53*sin(a),-.65-.25*i,.53*cos(a)-.05]}),.07,{lati:10})
}
function gola(ctx,o){ // sezione sagittale mediana, volto a sinistra
 o.inquadra([-.1,.0,0],1.05)
 const D=.5,P=(nome,c,p,z=0,opt={})=>o.estruso(nome,c,o.sagoma(p,140),z-D,D,{tex:'grana',ru:1,rv:1,rilievo:.7,...opt})
 P('Tessuti del volto e del collo',0xe2ab8c,[[-1.15,2.0],[-1.3,1.5],[-1.75,1.0],[-1.7,.82],[-1.45,.75],[-1.6,.5],[-1.52,.38],[-1.6,.18],[-1.45,.02],[-1.5,-.35],[-1.2,-.6],[-.62,-.75],[-.5,-1.3],[-.52,-2.2],[1.5,-2.2],[1.45,-1.0],[1.55,.4],[1.5,2.0]],-.06)
 P('Base del cranio',0xe9d9b2,[[-1.0,2.0],[-.75,1.66],[-.1,1.58],[.35,1.5],[.75,1.1],[.9,1.05],[1.0,1.4],[1.4,1.95]],-.03,{tex:'spugna'})
 P('Cavità nasale',0xd47d74,[[-1.6,.93],[-1.2,1.45],[-.7,1.55],[.1,1.45],[.2,1.0],[-.2,.82],[-.9,.78],[-1.45,.82]],-.02);for(const [y,l] of [[1.32,.7],[1.12,.95],[.93,1.0]])o.tubo('Cornetti nasali',0xe59a8d,[[-.95,y,.02],[-.5,y+.03,.05],[-.95+l+.1,y-.03,.02]],t=>.07*pow(sin(PI*min(.97,.06+.9*t)),.6),{tex:'grana'})
 P('Palato duro',0xeadcb8,[[-1.42,.68],[-1.1,.74],[-.35,.74],[-.32,.66],[-1.1,.62],[-1.4,.56]],.0,{tex:'spugna'});P('Palato molle e ugola',0xd9736b,[[-.35,.76],[-.05,.74],[.2,.5],[.22,.25],[.13,.24],[.05,.48],[-.12,.63],[-.35,.64]],.01)
 P('Lingua',0xcf6262,[[-1.3,.3],[-1.0,.52],[-.5,.55],[-.05,.4],[.1,.05],[.02,-.35],[-.25,-.45],[-.6,-.25],[-1.05,-.02],[-1.25,.12]],.015,{tex:'fibre'});P('Mandibola',0xeadcb8,[[-1.38,.05],[-1.22,.05],[-1.12,-.25],[-1.25,-.42],[-1.4,-.32]],.02,{tex:'spugna'});P('Osso ioide',0xeadcb8,[[-.42,-.52],[-.28,-.52],[-.28,-.64],[-.42,-.64]],.02)
 for(const y of [.5,.16])P('Denti',0xfbf5e6,y>.3?[[-1.42,.58],[-1.32,.58],[-1.35,.36],[-1.42,.36]]:[[-1.38,.32],[-1.29,.32],[-1.28,.06],[-1.37,.06]],.03,{tex:''})
 P('Rinofaringe',0x5a2430,[[.2,1.4],[.48,1.2],[.55,.8],[.42,.55],[.24,.62],[.1,.8],[.18,1.05]],.0);P('Orofaringe',0x6b2a34,[[.42,.56],[.55,.8],[.58,.1],[.5,-.38],[.12,-.36],[.16,.05],[.25,.3]],.0);P('Laringofaringe',0x5a2430,[[.5,-.38],[.58,.05],[.6,-.6],[.52,-1.12],[.36,-1.1],[.3,-.75],[.18,-.42]],.0)
 P('Tonsilla faringea',0xc98aa0,[[.22,1.42],[.5,1.22],[.56,1.0],[.48,1.0],[.4,1.2],[.2,1.34]],.02,{tex:'lobuli'});o.massa('Tonsilla palatina',0xd58aa0,[.18,.12,.02],[.1,.17,.05],{tex:'lobuli'});o.massa('Ostio della tuba uditiva',0xf0b0a0,[.28,.98,.02],[.05,.08,.03])
 P('Epiglottide',0xf2d79c,[[-.18,-.42],[-.05,-.35],[.12,-.12],[.18,-.14],[.06,-.42],[-.1,-.62]],.03);P('Laringe',0x7a323a,[[-.08,-.55],[.08,-.45],[.28,-.72],[.3,-1.15],[-.2,-1.15],[-.2,-.8]],.0);P('Cartilagine tiroidea',0xa9cbd3,[[-.32,-.68],[-.24,-.68],[-.22,-1.0],[-.3,-1.02]],.03);P('Cartilagine cricoide',0xa9cbd3,[[.22,-.85],[.33,-.85],[.36,-1.2],[.26,-1.2]],.03)
 for(const [y,c,nm] of [[-.86,0xe58f86,'Pliche vestibolari (false corde)'],[-.96,0xfdf3e4,'Corde vocali']])o.tubo(nm,c,[[-.2,y,.03],[.0,y-.0,.04],[.22,y+.02,.03]],.03)
 P('Trachea',0x7a323a,[[-.2,-1.15],[.28,-1.15],[.24,-2.2],[-.24,-2.2]],.0);for(let i=0;i<5;i++)P('Anelli tracheali',0xa9cbd3,[[-.31,-1.27-.19*i],[-.21,-1.27-.19*i],[-.21,-1.38-.19*i],[-.31,-1.38-.19*i]],.03)
 P('Esofago',0xc0625c,[[.36,-1.1],[.52,-1.12],[.56,-2.2],[.34,-2.2]],.01,{tex:'fibre'})
 for(let i=0;i<6;i++)P('Vertebre cervicali',0xeadcb8,[[.78+.02*i,.82-.5*i],[1.18+.02*i,.84-.5*i],[1.2+.02*i,.45-.5*i],[.78+.02*i,.43-.5*i]],.0,{tex:'spugna'});for(let i=0;i<5;i++)P('Dischi intervertebrali',0x9fc7d6,[[.8,.41-.5*i],[1.18,.43-.5*i],[1.18,.36-.5*i],[.8,.34-.5*i]],.0);o.tubo('Midollo spinale',0xf2dc9a,[[1.2,1.2,.02],[1.33,.6,.02],[1.36,-.6,.02],[1.38,-2.2,.02]],.075)
 o.flusso(ctx.motions,'Aria',0x9fe8ff,[[-1.9,.86,.12],[-1.0,1.0,.12],[0,1.1,.12],[.42,.8,.12],[.4,.1,.12],[.15,-.5,.12],[.05,-1.1,.12],[0,-2.1,.12]],.032,8,.11)
}
// --- tiroide ---
export function tiroide(ctx){
 const o=officina(ctx),{n,motions}=ctx
 if(n===1){
  o.inquadra([0,0,0],1.12);const F=[[-1.1,.75,.62],[.55,.95,.7],[-.35,-.75,.72],[1.3,-.45,.55],[-1.75,-.45,.42],[1.75,.65,.4],[.55,-1.6,.42]]
  o.foglio('Stroma connettivale',0x6d3038,10,10,(u,w)=>V(-2.4+4.8*u,-2.1+4.2*w,-.55),{tex:'grana',ru:4,rv:4})
  F.forEach(([x,y,r],i)=>{o.massa('Colloide',0xf0a94a,[x,y,-.1],[r*.78,r*.74,r*.6],{ruvido:.12,op:.92});const N=Math.round(r*34);for(const [h,rr] of [[.12,1],[-.18,.93]])for(let k=0;k<N;k++){const a=k/N*TOT,p=[x+r*.9*rr*cos(a),y+r*.86*rr*sin(a),h-.05];o.massa('Cellule follicolari',k%2?0xe59a90:0xdc8a82,p,[.085,.085,.1],{n:7,n2:9});if(h>0)o.goccia('Nuclei',0x5a3478,[p[0]+.012*cos(a),p[1]+.012*sin(a),p[2]+.085],.034,{n:5,n2:7})}
   for(let k=0;k<2;k++){const a=1.1+i*1.7+k*.5;o.massa('Cellule parafollicolari (C)',0x7fb8dd,[x+(r+.13)*cos(a),y+(r+.12)*sin(a),.06],[.1,.085,.09],{n:9,n2:12})}
   o.tubo('Capillari',i%2?VEN:ART,Array.from({length:26},(_,j)=>{const a=j*.25+i;return [x+(r+.07)*cos(a)*.98,y+(r+.05)*sin(a)*.98,.12+.05*sin(j)]}),.022,{seg:70,lati:6})
   if(r>.6)o.flusso(motions,'Ormoni verso il sangue',0xfff2a0,[[x,y,.55],[x+r*.6,y+r*.5,.45],[x+(r+.1)*cos(.8),y+(r+.1)*sin(.8),.2]],.03,3,.16)});return}
 o.inquadra([0,.05,0],1.12,[.05,-.3,0])
 o.tubo('Trachea',0xe39a8c,[[0,.35,0],[0,-.9,-.04],[0,-2.0,-.1]],.44,{lati:34});for(let i=0;i<8;i++)o.tubo('Anelli tracheali',0xa9cbd3,Array.from({length:26},(_,j)=>{const a=-2.3+4.6*j/25;return [.47*sin(a),.18-.27*i,.47*cos(a)-.02]}),.06,{lati:9})
 for(const s of [-1,1]){o.foglio('Cartilagine tiroidea',0xa9cbd3,22,16,(u,w)=>V(s*(.02+.72*pow(u,.85)),.62+(.92-.2*exp(-((u/.1)**2)))*w,.6-1.0*u),{tex:'grana'});
  o.massa('Lobi della tiroide',0xb04a44,[s*.6,-.12,.08],[.34,.98,.36],{rot:[0,0,s*.16],n:34,n2:44,tex:'lobuli',ru:5,rv:5,rilievo:2.2,forma:v=>1+.05*sin(7*v.y+4*v.x)-.18*max(0,v.y)})
  for(const y of [.45,-.62])o.massa('Paratiroidi',0xe2b04a,[s*.72,y,-.27],[.09,.12,.07]);o.tubo('Nervo laringeo ricorrente',NER,[[s*.5,-2.0,-.35],[s*.42,-.9,-.42],[s*.45,.2,-.42],[s*.4,.55,-.35]],.022)
  o.tubo('Arteria carotide comune',ART,[[s*.95,-2.0,-.15],[s*1.08,-.6,-.2],[s*1.12,.7,-.2],[s*1.15,1.4,-.2]],.12,{lati:16});o.tubo('Arteria tiroidea superiore',ART,[[s*1.13,1.1,-.12],[s*.95,1.15,.05],[s*.74,.8,.15],[s*.62,.4,.4]],t=>.045*(1-.5*t));o.tubo('Arteria tiroidea inferiore',ART,[[s*1.0,-1.3,-.3],[s*.98,-.5,-.45],[s*.75,-.4,-.3]],.04);o.tubo('Vena giugulare interna',VEN,[[s*1.22,-2.0,-.05],[s*1.38,-.6,-.1],[s*1.42,1.4,-.12]],.14,{lati:16});o.tubo('Vene tiroidee',VEN,[[s*.35,-.9,.38],[s*.2,-1.4,.42],[s*.12,-2.0,.35]],.045)
  for(let k=0;k<6;k++){const a=.5+k*.45;o.tubo('Rami sulla ghiandola',k%2?VEN:ART,[[s*.6,.4-.05*k,.42],[s*(.5+.12*cos(a)),.1-.12*k,.45],[s*(.42+.2*sin(a*2)),-.2-.12*k,.42]],t=>.018*(1-.5*t),{seg:14,lati:6})}}
 o.massa('Istmo della tiroide',0xb04a44,[0,-.35,.47],[.38,.26,.14],{tex:'lobuli',ru:3,rv:3,rilievo:2});o.tubo('Lobo piramidale',0xb04a44,[[.08,-.18,.5],[.1,.2,.52],[.08,.55,.6]],t=>.085*(1-.7*t),{tex:'lobuli'})
}
