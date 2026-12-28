// Occhio destro in sezione orizzontale, visto dall'alto: cornea a sinistra, lato nasale in basso.
import * as T from 'three'
import {officina,V,sin,cos,PI,exp,max,min,abs,pow,liscia,caso} from './modella.js'
const g=(x,c,w)=>exp(-(((x-c)/w)**2))
// superficie di rotazione attorno all'asse ottico, metà posteriore (z<=0) così la sezione guarda l'osservatore
const giro=(p,w)=>{const a=PI/2+w*PI;return V(p[0],p[1]*sin(a),p[1]*cos(a))}
const profilo=(pt,u)=>{const q=u*(pt.length-1),i=min(pt.length-2,Math.floor(q)),f=q-i;return [pt[i][0]*(1-f)+pt[i+1][0]*f,pt[i][1]*(1-f)+pt[i+1][1]*f]}
function solido(o,nome,col,est,int,opt={}){ // guscio con spessore e facce di taglio
 const nx=opt.nx||64
 o.foglio(nome,opt.fuori||col,nx,64,(u,w)=>giro(est(u),w),opt)
 o.foglio(nome,col,nx,64,(u,w)=>opt.tinta?[giro(int(u),w),opt.tinta(u,w)]:giro(int(u),w),opt)
 for(const s of [-1,1])o.foglio(nome,opt.taglio||col,nx,3,(u,w)=>{const a=est(u),b=int(u);return V(a[0]*(1-w)+b[0]*w,s*(a[1]*(1-w)+b[1]*w),.002)},{...opt,ruvido:.7,tinta:undefined})
}
const arco=(r,a0,a1=PI)=>u=>{const a=a0+(a1-a0)*u;return [-r*cos(a),r*sin(a)]}
function bulbo(ctx,o,velato){
 const op=velato?.25:1
 const FOV=PI-.09                                        // la fovea sta appena temporale (in alto)
 solido(o,'Sclera',0xeadfca,arco(1.78,.63),u=>{const t=.09+.055*u;return arco(1.78-t,.63)(u)},{fuori:0xf3ebdc,tex:'grana',ru:6,rv:6,rilievo:.8,taglio:0xf4ead6,op})
 solido(o,'Coroide',0xa03a2e,u=>arco(1.68-.05*u,.67)(u),arco(1.595,.67),{tex:'grana',ru:10,rv:10,rilievo:1.6,taglio:0x8e2a26,op})
 solido(o,'Retina',0xe59263,arco(1.59,.93),u=>{const a=.93+(PI-.93)*u,t=.045+.02*liscia(u,.1,.9);return arco(1.59-t,.93)(u)},{taglio:0xf6c98f,tex:'grana',ru:5,rv:5,rilievo:.4,op})
 // ora serrata
 o.tubo('Ora serrata',0xb96a4c,Array.from({length:97},(_,i)=>{const w=i/96,a=.93+.035*(i%4<2?1:-1);return giro([-1.57*cos(a),1.57*sin(a)],w)}),.022,{seg:190,lati:6})
 if(velato)return
 // cornea in tre strati
 const C=(d,k)=>u=>{const a=(1-u)*1.02,r=1.13-d;return [-.835-r*cos(a)*1.0+k,r*sin(a)*1.0]}
 const cor=(nome,col,d1,d2,opt)=>solido(o,nome,col,C(d1,0),C(d2,0),{nx:40,ruvido:.08,op:.5,...opt})
 cor('Cornea',0xa9e4f5,.0,.03);cor('Cornea',0x86cfe6,.03,.1);cor('Cornea',0xc7f2fb,.1,.115)
 // congiuntiva e limbus
 for(const s of [-1,1]){
  o.tubo('Congiuntiva',0xf0a9a0,[[-1.44,s*1.02,.01],[-1.3,s*1.25,.01],[-1.02,s*1.49,.01],[-.75,s*1.66,.01],[-.66,s*1.83,.01],[-.85,s*1.93,.01]],.022,{seg:30,lati:8})
  // muscoli retti: mediale in basso (nasale), laterale in alto (temporale)
  const nome=s<0?'Muscolo retto mediale':'Muscolo retto laterale'
  o.foglio(nome,0xb8453d,40,18,(u,w)=>{const x=-.86+3.3*u,y=s*(max(1.79,0)*0+(1.8-.02*u+(x>-.2?0:0)))*1,b=x<1.1?Math.sqrt(max(.2,1.81*1.81-min(x,.9)**2))+.04+.09*sin(PI*min(1,u*1.2)):1.62-.36*(x-1.1);return V(x,s*(x<1.1?max(b,1.62):b),(-.42+.42*w)*(.5+.6*sin(PI*min(1,.15+u))))},{tex:'fibre',ru:2,rv:3,rilievo:2})
  o.tubo(nome,0xcf5a4c,Array.from({length:14},(_,i)=>{const u=i/13,x=-.86+3.3*u,b=x<1.1?max(Math.sqrt(max(.2,1.81*1.81-min(x,.9)**2))+.04+.09*sin(PI*min(1,u*1.2)),1.62):1.62-.36*(x-1.1);return [x,s*(b+.03),-.03]}),u=>.02+.075*pow(sin(PI*min(1,.04+u*.9)),.7),{tex:'fibre',ru:3,rv:2,lati:14})
 }
 // corpo ciliare, processi, zonula
 solido(o,'Corpo ciliare',0x8d3038,u=>profilo([[-1.35,1.12],[-1.2,1.24],[-1.02,1.34]],u),u=>profilo([[-1.27,.98],[-1.12,1.0],[-.98,1.27]],u),{nx:14,tex:'fibre',ru:2,rv:20})
 for(let i=0;i<=44;i++){
  const w=i/44,e=.03*(i%2)
  o.foglio('Processi ciliari',i%2?0xb85149:0xcc6a5b,8,5,(u,v)=>{const p=giro([-1.2+.27*u,1.0+.1*u-.17*sin(PI*min(1,.15+u))*v-e*v],min(1,max(0,w+.0045*sin(9*u+v*5))));return p})
  for(const k of [-.075,.075])o.tubo('Fibre zonulari',0xfbeecb,[giro([-1.1,.9],w),giro([-1.07+k,.635],w)],.0045,{seg:2,lati:4})
 }
 // iride con stroma radiale e margine pupillare
 const iri=(u,w,d)=>{const r=.27+.79*u,x=-1.3-.075*sin(PI*pow(u,.6))+.04*u+d;return giro([x,r],w)}
 o.foglio('Iride',0x3f8f83,40,220,(u,w)=>{const f=.5+.5*sin(w*PI*96+5*sin(u*7+w*30)),c=g(u,.28,.07),k=.62+.45*f*(.4+u*.6)+.35*c-.25*g(u,.97,.06)-.45*g(u,0,.05);const q=new T.Color(0x2f7f86).lerp(new T.Color(0xc59a4a),.55*g(u,.2,.17)).multiplyScalar(k);const p=iri(u,w,-.018*f*(1-u)-.02*c);return [p,q]},{ruvido:.65})
 o.foglio('Iride',0x3a1f1c,14,60,(u,w)=>iri(u,w,.05))
 for(const s of [-1,1]){o.tubo('Muscolo sfintere della pupilla',0xc9594e,[[-1.31,s*.29,.004],[-1.315,s*.36,.004],[-1.32,s*.42,.004]],.022,{seg:6,lati:8})
  o.foglio('Iride',0x2f6b66,24,3,(u,w)=>{const p=iri(u,0,.05*w);return V(p.x,s*p.y*(p.y<0?-1:1),.003)})
  o.massa('Trabecolato',0xd9b26d,[-1.4,s*1.0,-.01],[.045,.06,.03],{n:8,n2:10});o.massa('Canale di Schlemm',0x3f7fc0,[-1.43,s*1.075,.0],[.035,.022,.03],{n:8,n2:10})}
 // cristallino: capsula, corticale, nucleo
 const cloud=ctx.k==='eye'&&ctx.n===2
 const L=(k,z)=>u=>{const a=PI*u;return [-1.0-(cos(a)>0?.22:.3)*k*cos(a),.6*k*pow(sin(a),.86)]}
 o.foglio('Cristallino',0xcfeaf2,40,60,(u,w)=>giro(L(1)(u),w),{op:.45,ruvido:.08})
 for(const [k,c,p] of [[.99,0xd7edf0,.34],[.74,0xe6eed2,.34],[cloud?.72:.46,cloud?0xc99548:0xf0e3b0,cloud?.97:.5]])for(const s of [-1,1])o.foglio('Cristallino',c,34,8,(u,w)=>{const a=L(k)(u);return V(a[0]*w+(-1.02)*(1-w),s*a[1]*w,-.004+.004*k)},{op:p,ruvido:.15})
 if(cloud)for(let i=0;i<70;i++){const a=i*2.4,r=.47*Math.sqrt(i/70);o.goccia('Opacità del cristallino',i%3?0xeed7ab:0xc9a265,[-1.01+.13*(caso(i)-.5),r*sin(a),-abs(r*cos(a))],[.05,.075,.07],{op:.9})}
 // corpo vitreo
 o.foglio('Corpo vitreo',0x9fdbe6,40,50,(u,w)=>giro(profilo([[-.68,.0],[-.72,.5],[-.9,1.05],[-.62,1.4],[0,1.52],[.8,1.29],[1.3,.78],[1.52,0]],u),w),{op:.1,ruvido:.05})
 // nervo ottico con guaina, lamina cribrosa e vasi centrali
 const N=[[1.52,-.5,-.02],[1.8,-.6,-.03],[2.15,-.68,-.04],[2.75,-.7,-.05]]
 const A=[PI/2,3*PI/2]
 o.tubo('Guaina del nervo ottico',0xe9dcc2,N.slice(1),.27,{arco:A,seg:30,lati:20,tex:'grana'});o.tubo('Guaina del nervo ottico',0xc9b592,N.slice(1),.235,{arco:A,seg:30,lati:20})
 for(let i=0;i<11;i++){const y=-.17+.034*i;o.tubo('Nervo ottico',i%2?0xf0cf83:0xe3b963,N.map(([x,b],j)=>[x,b+y*(j?1.08:.9),-.005]),.021,{seg:26,lati:7})}
 o.tubo('Nervo ottico',0xe3bd70,N,.18,{arco:A,seg:30,lati:18,tex:'fibre',ru:2,rv:4})
 for(let i=0;i<5;i++)o.tubo('Lamina cribrosa',0xd4b48c,[[1.655,-.7+.07*i,.012],[1.675,-.665+.07*i,.012]],.02,{seg:4,lati:6})
 o.tubo('Arteria centrale della retina',0xd3322c,[[2.75,-.68,.03],[2.1,-.665,.03],[1.75,-.58,.035],[1.47,-.5,.02]],.022,{seg:24,lati:8})
 o.tubo('Vena centrale della retina',0x3a63ad,[[2.75,-.74,.03],[2.1,-.725,.03],[1.75,-.63,.035],[1.46,-.53,.02]],.026,{seg:24,lati:8})
 const sulla=(x,y,r=1.515)=>{const X=V(0,x,-y),h=Math.sqrt(max(0,r*r-x*x-y*y));return V(h,x,-y)}
 o.massa('Disco ottico',0xffdf9e,sulla(-.5,.1,1.53).toArray(),[.03,.15,.15],{rot:[0,0,-.33]})
 // macula e fovea, temporali rispetto al disco
 o.massa('Macula',0xc66b3e,sulla(.12,.1,1.53).toArray(),[.02,.2,.17]);o.massa('Fovea',0x8f3f28,sulla(.12,.1,1.515).toArray(),[.02,.06,.055])
 // arcate vascolari ramificate
 function ramo(x,y,a,l,r,liv,col,nome){
  const p=[];let X=x,Y=y,A=a
  for(let i=0;i<=8;i++){p.push(sulla(X,max(.02,Y)));A+=(.09+.05*liv)*(caso(i+liv*7+a*13)-.5)*2;X+=l/8*cos(A);Y+=l/8*sin(A);if(X*X+Y*Y>1.95||Y<.02)break}
  if(p.length<3)return
  o.tubo(nome,col,p,u=>r*(1-.45*u),{seg:20,lati:6})
  if(liv<3)for(const s of [-1,1])ramo(X-(s>0?.12*cos(A):0),Y-(s>0?.12*sin(A):0),A+s*(.42+.2*caso(liv+a)),l*.66,r*.62,liv+1,col,nome)
 }
 for(const [a,d] of [[.62,0],[2.35,0],[1.45,.02],[2.9,.03]]){ramo(-.5+.03*cos(a),.08+d,a,.72,.017,0,0xc22a25,'Vasi retinici');ramo(-.5+.05*cos(a),.12+d,a+.13,.7,.021,0,0x6d2338,'Vasi retinici')}
 for(let i=0;i<4;i++)o.tubo('Vasi coroideali',0xc8433a,Array.from({length:18},(_,j)=>{const a=1.0+j*.1,r=1.64;return [-r*cos(a),(i%2?1:-1)*r*sin(a),.006+.004*(i>1)]}),.013,{seg:40,lati:6})
}
export function occhio(ctx){
 const o=officina(ctx),{k,n,motions}=ctx
 if(k==='eye'&&n===4)return strati(ctx,o)
 if(k==='eye'&&n===5)return muscoli(ctx,o)
 o.inquadra([.3,0,0],1.06,[.0,0,0])
 bulbo(ctx,o,false)
 if(n===3||k==='timolol'){
  const lento=n!==0
  for(const s of [-1,1])o.flusso(motions,'Umore acqueo',0x42ebff,[[-1.13,s*.84,.03],[-1.2,s*.62,.03],[-1.235,s*.3,.03],[-1.42,s*.2,.03],[-1.62,s*.4,.03],[-1.55,s*.75,.03],[-1.42,s*.97,.03]],.026,lento?4:9,lento?.09:.2)
  if(lento)for(const s of [-1,1])o.massa('Trabecolato',0x9b4b2a,[-1.41,s*1.0,.015],[.055,.07,.03],{n:8,n2:10})
 }else if(n===1||n===2)for(let i=-2;i<=2;i++){
  const p=[[-2.75,i*.17,.02],[-1.95,i*.17,.02],[-1.4,i*.12,.02],[-1.0,i*.1,.02],[-.7,i*.088,.02],n===2?[1.49,.42*i,.02]:[1.5,.115,.02]]
  const m=o.tubo('Luce · schema',0xffcc55,p,.007,{seg:50,lati:6,luce:0x865212});m.userData.percorso=true
  o.flusso(motions,'Luce · schema',0xffeb93,p,.028,2,.4)
 }
}
function strati(ctx,o){ // retina: interno (vitreo) in alto, coroide in basso
 o.inquadra([0,-.1,0],1.18,[.16,-.42,0])
 const X=1.9,Z=.62,lam=(nm,c,y,h,x={})=>o.foglio(nm,c,40,6,(u,w)=>V(-X+2*X*u,y+h*(w-.5)+.012*sin(u*26),Z*.0+Z),x)
 const lastra=(nm,c,y0,y1,op=1,tex='grana')=>o.estruso(nm,c,o.sagoma([[-X,y0],[X,y0],[X,y1],[-X,y1]],0,false),-Z,2*Z,{op,tex,ru:2,rv:2})
 lastra('Coroide',0x8e2f2b,-1.75,-1.36)
 for(let i=0;i<9;i++)o.massa('Vasi coroideali',i%2?0xc9463c:0x4a6db0,[-1.7+.42*i,-1.55+.06*sin(i*2),Z+.01],[.13,.075,.05],{n:10,n2:14})
 lastra('Membrana di Bruch',0xf0dcae,-1.36,-1.31)
 for(let i=0;i<12;i++)for(let j=0;j<4;j++){const x=-X+.158+i*.317,z=-Z+.155+j*.31;o.estruso('Epitelio pigmentato',0x5a3327,o.sagoma([[x-.15,-1.3],[x+.15,-1.3],[x+.15,-1.08],[x-.15,-1.08]],0,false),z-.145,.29);if(j===3)for(let q=0;q<5;q++)o.goccia('Epitelio pigmentato',0x22120d,[x-.1+.05*q,-1.14+.03*caso(i+q),z+.15],.017)}
 for(let i=0;i<24;i++)for(let j=0;j<4;j++){
  const x=-X+.08+i*.163,z=-Z+.14+j*.31,cono=(i+2*j)%5===2,nm=cono?'Coni':'Bastoncelli',c=cono?[0xe25d57,0x5fae6b,0x5b7fdc][(i+j)%3]:0xd9d2c4
  o.tubo(nm,c,[[x,-1.08+(cono?.13:.0),z],[x,-.72,z],[x,-.5,z]],t=>cono?.012+.05*min(1,t*1.6):.026+(t>.52&&t<.58?-.012:0),{seg:12,lati:8})
  o.tubo(nm,c,[[x,-.5,z],[x+.02*sin(i),-.3,z],[x,-.04,z]],.012,{seg:6,lati:5})
  o.goccia(nm,cono?0x7a3f7f:0x6b4f8f,[x+.012*sin(i),-.33+.13*((i*7+j)%3)/2,z],[.045,.055,.045])
 }
 lastra('Strato plessiforme esterno',0xe9c9b4,-.1,.02,.5)
 for(let i=0;i<14;i++)for(let j=0;j<3;j++){const x=-X+.14+i*.28,z=-Z+.2+j*.42;o.tubo('Cellule bipolari',0x4fa59a,[[x-.05,-.05,z],[x,.1,z],[x,.42,z],[x+.05,.58,z]],.014,{seg:12,lati:6});o.goccia('Cellule bipolari',0x54b3a7,[x,.2+.07*((i+j)%2),z],[.062,.075,.06])}
 for(let i=0;i<4;i++){const x=-1.45+.95*i;o.massa('Cellule orizzontali',0xd9a441,[x,.08,Z-.02],[.08,.05,.06]);for(const s of [-1,1])o.tubo('Cellule orizzontali',0xd9a441,[[x,.08,Z-.02],[x+s*.2,.05,Z],[x+s*.36,-.03,Z]],.012,{seg:8,lati:5});o.massa('Cellule amacrine',0x9a6ac0,[x+.45,.42,Z-.02],[.075,.06,.06]);for(const s of [-1,0,1])o.tubo('Cellule amacrine',0x9a6ac0,[[x+.45,.42,Z-.02],[x+.45+s*.1,.55,Z],[x+.45+s*.22,.64,Z]],.01,{seg:7,lati:5})}
 lastra('Strato plessiforme interno',0xefd2bd,.5,.7,.5)
 for(let i=0;i<8;i++)for(let j=0;j<2;j++){const x=-X+.25+i*.485+.1*j,z=-.25+j*.6;o.massa('Cellule gangliari',0xe08a4b,[x,.88,z],[.115,.1,.1],{forma:v=>1+.08*sin(5*v.x)});o.goccia('Cellule gangliari',0x51306b,[x,.89,z+.075],[.05,.05,.04]);for(const s of [-1,1])o.tubo('Cellule gangliari',0xe08a4b,[[x,.84,z],[x+s*.07,.72,z],[x+s*.15,.6,z]],t=>.025*(1-.7*t),{seg:7,lati:6});o.tubo('Fibre del nervo ottico',0xf2cd62,[[x,.96,z],[x+.08,1.08,z],[x+.3,1.13+.02*(i%3),z],[X,1.13+.02*(i%3),z]],.017,{seg:20,lati:6})}
 lastra('Membrana limitante interna',0xbfe4ee,1.2,1.23,.6)
 for(let i=0;i<5;i++){const x=-1.5+.72*i,p=[[x,1.9,Z+.1],[x,.6,Z+.1],[x,-.95,Z+.1]];o.flusso(ctx.motions,'Luce · schema',0xffdf72,p,.032,3,.28)}
}
function muscoli(ctx,o){ // occhio destro nell'orbita, visto da davanti e dal lato temporale
 o.inquadra([.1,0,-.55],1.5,[.2,.5,0])
 o.massa('Sclera',0xf4ede0,[0,0,0],1,{n:40,n2:60,tex:'grana',ru:4,rv:4,rilievo:.3,tinta:n=>n.z>.86?new T.Color(0x9fdbe6):1})
 o.foglio('Iride',0x3f8f83,20,120,(u,w)=>{const r=.17+.3*u,a=w*2*PI,f=.5+.5*sin(a*48+5*sin(u*6+a*3));return [V(r*cos(a),r*sin(a),Math.sqrt(1.01-r*r)+.005),new T.Color(0x2f7f86).multiplyScalar(.6+.6*f*u+.2)]},{chiuso:true})
 o.massa('Pupilla',0x0b0a0a,[0,0,.985],[.17,.17,.015]);o.massa('Cornea',0xc9f1fb,[0,0,.72],[.56,.56,.42],{op:.22,ruvido:.03,n:24,n2:36})
 const apice=V(.62,.05,-2.75),MUS=0xb9433b
 // nasale = +x (occhio destro visto da davanti)
 const retto=(nome,dx,dy,ang)=>{const d=V(dx,dy,0),lat=V(-dy,dx,0);o.foglio(nome,MUS,44,22,(u,w)=>{
   const a=w*2*PI,s=liscia(u,0,.13),largo=.3*(1-.55*u)*(1-.25*(1-s)),alto=.018+.085*sin(PI*min(1,max(0,(u-.08)*1.05)))
   const th=ang+(PI-.25-ang)*min(1,u*1.0),R=1.02+.05*u;let c
   if(u<.42)c=d.clone().multiplyScalar(R*sin(ang+(PI/2+.28-ang)*u/.42)).add(V(0,0,R*cos(ang+(PI/2+.28-ang)*u/.42)))
   else{const f=(u-.42)/.58,A=PI/2+.28,b=d.clone().multiplyScalar(R*sin(A)).add(V(0,0,R*cos(A)));c=b.lerp(apice.clone().addScaledVector(d,.13),f)}
   const r=c.addScaledVector(lat,largo*cos(a)).addScaledVector(d,alto*sin(a)+alto);return [r,u<.12?new T.Color(0xf0e3cc):new T.Color(MUS)]},{chiuso:true,tex:'fibre',ru:1,rv:5,rilievo:2})}
 retto('Muscolo retto superiore',0,1,.72);retto('Muscolo retto inferiore',0,-1,.68);retto('Muscolo retto mediale',1,0,.62);retto('Muscolo retto laterale',-1,0,.72)
 // obliquo superiore: ventre, troclea, tendine riflesso
 o.tubo('Muscolo obliquo superiore',0xa93a36,[[.72,.3,-2.6],[1.08,.85,-1.5],[1.2,1.05,-.4],[1.17,1.08,.35]],t=>.09*pow(sin(PI*min(1,.12+.86*t)),.7),{tex:'fibre',ru:4,rv:2})
 o.tubo('Troclea',0xe8d7ae,Array.from({length:22},(_,i)=>{const a=i/21*5.4;return [1.16+.1*cos(a),1.08+.1*sin(a),.45]}),.035,{seg:30,lati:9})
 o.tubo('Muscolo obliquo superiore',0xf0e3cc,[[1.17,1.08,.35],[1.14,1.08,.47],[.95,1.09,.38],[.5,1.12,.05],[.1,1.08,-.22],[-.2,.98,-.4]],t=>.035+.03*t,{seg:40,lati:10})
 o.tubo('Muscolo obliquo inferiore',0xb9433b,[[1.12,-.98,.55],[.7,-1.16,.35],[.05,-1.2,.0],[-.6,-.97,-.3],[-.88,-.52,-.52]],t=>.05+.07*sin(PI*t),{tex:'fibre',ru:4,rv:2})
 o.tubo('Nervo ottico',0xf0d28c,[[.1,0,-.97],[.3,.02,-1.5],[.5,.04,-2.2],[.66,.06,-3.0]],.15,{tex:'grana'})
 o.tubo('Anello tendineo comune',0xe8d7ae,Array.from({length:33},(_,i)=>{const a=i/32*2*PI;return [.62+.24*cos(a),.05+.24*sin(a),-2.72]}),.04,{seg:40,lati:8})
}
