// Rene destro in sezione frontale (ilo verso destra di chi guarda) e nefrone ingrandito.
import * as T from 'three'
import {officina,V,sin,cos,PI,exp,max,min,abs,pow,liscia,caso} from './modella.js'
export function rene(ctx){
 const o=officina(ctx),{n,motions}=ctx
 if(n===1)return nefrone(ctx,o)
 const ostruito=n===2,C=V(-.42,.0,0)
 o.inquadra([-.25,-.12,0],1.12)
 const forma=new T.Shape();forma.moveTo(.5,.5);forma.bezierCurveTo(1.05,1.05,.42,1.92,-.51,1.79);forma.bezierCurveTo(-2.2,1.6,-2.16,-1.36,-.6,-1.67);forma.bezierCurveTo(.41,-1.94,1.08,-.95,.5,-.5);forma.bezierCurveTo(.22,-.28,.22,.28,.5,.5)
 const P=forma.getSpacedPoints(240),bordo=u=>{const q=u*240,i=min(239,Math.floor(q)),f=q-i;return V(P[i].x*(1-f)+P[i+1].x*f,P[i].y*(1-f)+P[i+1].y*f,0)}
 // raggio del contorno per angolo
 const R=a=>{const d=V(cos(a),sin(a),0);let best=0;for(let i=0;i<240;i+=1){const x=P[i].x-C.x,y=P[i].y-C.y,l=Math.hypot(x,y);if((x*d.x+y*d.y)/l>.9995)best=max(best,l)}return best||1}
 o.foglio('Capsula renale',0xa8483f,160,26,(u,w)=>{const p=bordo(u).lerp(C,1-cos(w*PI/2));p.z=-.92*sin(w*PI/2)*(1+.02*sin(u*50));return p},{tex:'grana',ru:8,rv:3,rilievo:.8,ruvido:.35})
 o.foglio('Capsula renale',0xf0c4a8,240,3,(u,w)=>{const p=bordo(u).lerp(C,.025*w);p.z=.004;return p})
 o.foglio('Corticale renale',0xb9584a,300,22,(u,w)=>{const p=bordo(u).lerp(C,.025+.5*w);return [p,.95+.13*sin(u*1500)*(1-w)+.09*(caso(Math.floor(u*300)*23+Math.floor(w*22))-.5)]},{tex:'grana',ru:20,rv:3})
 // puntini dei corpuscoli
 for(let i=0;i<110;i++){const p=bordo((.02+.93*caso(i))%1).lerp(C,.06+.2*caso(i+200));o.goccia('Corpuscoli renali',0x8e2622,[p.x,p.y,.012],.0135,{n:5,n2:7})}
 o.foglio('Seno renale · tessuto adiposo',0xf0c27f,50,20,(u,w)=>{const a=u*2*PI;return V(C.x+.12+w*.62*cos(a)*(1+.04*sin(9*a)),w*1.0*sin(a)*(1+.03*sin(11*a)),.016)},{tex:'lobuli',ru:3,rv:2,chiuso:true})
 const N=9,ang=i=>.98+i*(2*PI-1.96)/(N-1),pap=[],dil=ostruito?1.75:1
 const interno=a=>V(C.x+.06+.56*cos(a),.93*sin(a),0)
 for(let i=0;i<N;i++){
  const a=ang(i),mezza=(2*PI-1.96)/(N-1)/2*.8,pI=interno(a),L=R(a)*.75
  const arcuata=q=>{const b=a+mezza*q;return V(C.x+cos(b)*L*(1-.03*q*q),C.y+sin(b)*L*(1-.03*q*q),0)}
  o.foglio('Piramidi midollari',0x8a2f35,26,28,(u,w)=>{const q=2*w-1,base=arcuata(q),t=V(-sin(a),cos(a),0),ap=pI.clone().addScaledVector(t,q*.075);const p=ap.lerp(base,pow(u,.92));p.z=.02+.055*(1-q*q)*sin(PI*min(1,.2+.75*u));return [p,(.86+.3*u)*(1+.14*sin(q*42))]},{ruvido:.4})
  o.massa('Papilla renale',0xd98572,[pI.x+.02*cos(a),pI.y+.02*sin(a),.045],[.085,.085,.05]);pap.push([pI,a])
  // vasi: interlobari nelle colonne, arcuati alla base, interlobulari nella corteccia
  for(const [nome,c,d,z,r] of [['Arterie intrarenali',0xd8322c,.0,.075,.021],['Vene intrarenali',0x3c67b4,.055,.06,.027]]){
   const b=a+mezza*1.24+d*.6
   const p0=V(C.x+.1+.5*cos(b),.84*sin(b),z),p1=V(C.x+cos(b)*L*.72,C.y+sin(b)*L*.72,z),p2=arcuata(1.05+d);p2.z=z
   if(i<N-1){o.tubo(nome,c,[[.62,(c===0xd8322c?.17:-.1),z+.05],[.12,.4*sin(b),z+.03],p0,p1,p2],t=>r*(1.35-.6*t),{seg:36,lati:9})}
   const arc=Array.from({length:12},(_,j)=>{const p=arcuata(1.05+d-j*.19);p.addScaledVector(V(cos(a),sin(a),0),.012+d*.35);p.z=z;return p});o.tubo(nome,c,arc,r*.62,{seg:22,lati:7})
   for(let j=1;j<11;j+=2){const p=arc[j],b2=Math.atan2(p.y-C.y,p.x-C.x)+(d?.02:0),l=R(b2);o.tubo(nome,c,[p,V(C.x+cos(b2)*l*.9,C.y+sin(b2)*l*.9,z*.6)],t=>r*.36*(1-.5*t),{seg:5,lati:5})}
  }
 }
 // vie urinarie
 const UR=0xf2d79c,gruppi=[[0,1,2],[3,4,5],[6,7,8]],mag=[[.0,.62],[-.16,.02],[.0,-.6]]
 gruppi.forEach((gr,j)=>{const [mx,my]=mag[j]
  for(const i of gr){const [p,a]=pap[i];o.tubo('Calice minore',UR,[[p.x+.045*cos(a),p.y+.045*sin(a),.09],[p.x-.1*cos(a),p.y-.1*sin(a),.1],[(p.x+mx)/2,(p.y+my)/2,.12],[mx,my,.13]],t=>dil*(.055+.06*exp(-((t/.13)**2))),{seg:26,lati:16})}
  o.tubo('Calice maggiore',UR,[[mx,my,.13],[mx*.4+.12,my*.62,.14],[.3,my*.2+.02,.15],[.5,.02,.15]],t=>dil*(.085+.035*t),{seg:22,lati:16})})
 o.massa('Pelvi renale',UR,[.42,.02,.15],[.33*(ostruito?1.35:1),.25*dil,.13*dil],{forma:v=>1-.25*max(0,v.x)})
 const ure=[[.6,-.02,.15],[.86,-.14,.15],[.98,-.45,.14],[1.0,-.95,.12],[.97,-1.45,.1],[1.0,-2.0,.08]]
 o.tubo('Uretere',0xeac283,ure,(t,a)=>ostruito&&t<.52?.13:.066+.05*exp(-((t/.12)**2))+.005*sin(a*5),{seg:70,lati:18})
 o.flusso(motions,'Direzione del flusso',0xfff7a4,ostruito?ure.slice(0,3).map(([x,y,z])=>[x,y,z+.12]):ure.map(([x,y,z])=>[x,y,z+.07]),.028,4,ostruito?.05:.2)
 if(ostruito)o.massa('Calcolo ureterale',0x7a5230,[1.0,-1.02,.14],[.095,.13,.095],{n:12,n2:16,forma:v=>1+.16*sin(9*v.x+4*v.y)*cos(8*v.z+5*v.y),tex:'grana',rilievo:3})
 o.tubo('Arteria renale',0xd8322c,[[1.75,.3,-.02],[1.2,.24,.08],[.62,.17,.12]],.075,{lati:18});o.tubo('Vena renale',0x3c67b4,[[1.75,.02,.12],[1.25,-.03,.22],[.62,-.1,.13]],.095,{lati:18})
}
function gomitolo(c,r,n,seme,schiaccia=1){return Array.from({length:n},(_,i)=>{const a=i*1.9+seme,b=i*1.13+seme*2,k=r*(.55+.45*caso(i+seme*9));return [c[0]+k*sin(a)*cos(b),c[1]+k*cos(a)*schiaccia,c[2]+k*sin(a)*sin(b)]})}
function nefrone(ctx,o){
 o.inquadra([.0,-.25,0],1.1)
 const {motions}=ctx,G=[-1.5,.95,0]
 o.foglio('Corticale renale',0x8c4038,20,20,(u,w)=>[V(-2.5+5*u,-.35+2.4*w,-.62),.45+.1*caso(Math.floor(u*20)*21+Math.floor(w*20))],{tex:'grana',ru:4,rv:2})
 o.foglio('Midollare renale',0x6b2430,60,8,(u,w)=>[V(-2.5+5*u,-2.45+2.1*w,-.62),.5+.12*sin(u*260)],{tex:'fibre',ru:1,rv:1})
 // corpuscolo: capsula aperta davanti
 o.massa('Capsula di Bowman',0xf0c08c,G,.62,{arco:[.95,2*PI-.95],n:30,n2:40,tex:'grana',ru:3,rv:3});o.massa('Capsula di Bowman',0xd99b6a,G,.585,{arco:[.95,2*PI-.95],n:30,n2:40})
 for(let l=0;l<7;l++){const a=l*2.4,c=[G[0]+.02+.2*cos(a)*(l?1:0),G[1]+.2*sin(a)*(l?1:0),.12*sin(l*1.7)];o.tubo('Glomerulo',l%2?0xcf352f:0xe0483c,gomitolo(c,.24,26,l*3.1),.034,{seg:170,lati:8})}
 for(let i=0;i<16;i++){const a=i*2.4,b=.4+caso(i)*2.2,p=[G[0]+.02+.43*sin(b)*cos(a),G[1]+.43*cos(b)*.95,abs(.4*sin(b)*sin(a))*.95];o.goccia('Podociti',0xe9b7d2,p,[.065,.055,.045]);for(let k=0;k<4;k++){const q=k*1.6+i;o.tubo('Podociti',0xe9b7d2,[p,[p[0]+.07*cos(q),p[1]+.07*sin(q),p[2]-.01],[p[0]+.12*cos(q+.3),p[1]+.12*sin(q+.3),p[2]-.05]],t=>.014*(1-.5*t),{seg:5,lati:5})}}
 const aff=[[-2.55,1.62,-.1],[-2.2,1.5,0],[-1.95,1.28,.05],[-1.72,1.1,.08]],eff=[[-1.75,.86,.06],[-2.05,.72,.06],[-2.25,.42,0],[-2.1,.05,.1]]
 o.tubo('Arteriola afferente',0xd23a33,aff,.095,{lati:18});o.tubo('Arteriola efferente',0xa92f33,eff,.066,{lati:16})
 for(let i=0;i<8;i++)o.goccia('Cellule iuxtaglomerulari',0xf08a4e,[-2.02+.04*i,1.36-.035*i+.09*(i%2?1:-1),.1],[.055,.045,.04])
 // tubulo contorto prossimale, ansa, distale (passa accanto al glomerulo), collettore
 const PROX=[[-.92,.95,.02],[-.7,1.2,.1],[-.42,1.42,.0],[-.2,1.18,.18],[-.48,.95,.2],[-.6,.66,.05],[-.3,.52,-.1],[-.02,.72,.1],[.12,1.02,.2],[.36,.98,.0],[.34,.62,-.05],[.05,.38,.08],[-.08,.12,.05],[-.08,-.45,0]]
 const pr=o.tubo('Tubulo prossimale',0xe39a4e,PROX,(t,a)=>.112+.008*sin(a*6+t*40)-.03*liscia(t,.9,1),{seg:200,lati:22,tex:'lobuli',ru:22,rv:3,rilievo:1})
 const ANSA=[[-.08,-.45,0],[-.08,-1.2,0],[-.07,-2.0,0],[.04,-2.26,0],[.18,-2.02,0],[.2,-1.3,0],[.2,-.4,0],[.15,.1,-.2]]
 o.tubo('Ansa di Henle',0xeab979,ANSA,t=>t<.12?.085-.33*t:t<.6?.045:.045+.03*liscia(t,.6,.66),{seg:130,lati:14})
 const DIST=[[.15,.1,-.2],[-.4,.5,-.36],[-1.2,1.5,-.2],[-1.78,1.62,.02],[-1.3,1.84,.1],[-.5,1.8,.05],[.2,1.72,.0],[.7,1.5,.1],[.62,1.12,.2],[.95,.95,.05],[1.18,1.3,0],[1.45,1.18,0],[1.72,1.0,0]]
 o.tubo('Tubulo distale',0xf4cf98,DIST,.082,{seg:170,lati:18,tex:'lobuli',ru:18,rv:2})
 for(let i=0;i<6;i++)o.goccia('Macula densa',0x7b4fa8,[-1.93+.05*i,1.53+.012*i,.09],[.026,.045,.03])
 const COL=[[1.72,1.95,0],[1.72,1,0],[1.72,-.5,0],[1.74,-2.4,0]]
 o.tubo('Dotto collettore',0xd3b27a,COL,t=>.12+.05*t,{seg:60,lati:20,tex:'lobuli',ru:12,rv:3});for(const [y,s] of [[1.55,1],[.35,1]])o.tubo('Dotto collettore',0xd3b27a,[[2.3,y+.25,-.05],[2,y+.1,0],[1.74,y-.1,0]],.075,{lati:14})
 // capillari peritubulari e vasa recta
 for(let i=0;i<5;i++)o.tubo('Capillari peritubulari',i%2?0x5b63a8:0xc0413c,[eff[3],[-1.75,-.12,.14],[-1.1,.02+.05*i,.16],[-.75,.3+.05*i,.18],...gomitolo([-.12,.85,.08],.52,16,i*2.3,.8)],.02,{seg:120,lati:6})
 for(const [x,c] of [[-.24,0xc8403b],[.36,0x4a63ae]])o.tubo('Vasa recta',c,[[x-.05,.1,.12],[x,-.8,.1],[x+(x<0?.0:-.0),-1.9,.1],[.05,-2.4,.12]],.024,{seg:50,lati:8})
 const f=(p,r)=>{const c=o.curva(p);return Array.from({length:60},(_,i)=>{const q=c.getPointAt(i/59);q.z+=r;return q})}
 o.flusso(motions,'Direzione del flusso',0xfff7a4,f(PROX,.12),.03,5,.12);o.flusso(motions,'Direzione del flusso',0xfff7a4,f(ANSA,.085),.026,4,.12);o.flusso(motions,'Direzione del flusso',0xfff7a4,f(DIST,.09),.028,5,.1);o.flusso(motions,'Direzione del flusso',0xfff7a4,f(COL,.17),.034,4,.16)
}
