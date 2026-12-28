import * as T from 'three'
import {stream} from './bloodstream.js'
// Longitudinal hemisection. The front cut exposes the intimal core.
export function arteryModel({mesh,ball,motions,n}){
 const {sin,cos,exp,PI}=Math
 const bump=(x,a)=>exp(-1.37*x*x-1.42*(a-PI)**2)*(1+.036*sin(14*x+7*a)*cos(8*a))
 const h=[0,.18,.77,.77,.77][n]
 const cap=(x,a)=>n<2?0:.095*bump(x,a)*(n>=3?1-exp(-((x+.31+.04*sin(a*22))**2)/.013-((a-PI)**2)/.13):1)
 const core=(x,a)=>.87-h*bump(x,a)
 const lumen=(x,a)=>core(x,a)-cap(x,a)
 function layer(name,color,inner,outer){
  const p=[],indices=[],rgb=[],nx=142,na=86,w=na+1,len=(nx+1)*w,base=new T.Color(color)
  for(let side of [0,1])for(let i=0;i<=nx;i++)for(let j=0;j<=na;j++){
   let x=4.5*(i/nx-.5),a=PI+PI*j/na,r=(side?outer:inner)(x,a)
   p.push(x,r*cos(a),r*sin(a))
   let l=.95+.045*sin(x*22+4*cos(11*a))+.035*sin(45*x+37*a)+.02*cos(83*a-62*x)
   let tint=base
   if(name.includes('Cappuccio')||name.includes('lipidico'))tint=new T.Color(0xed8974).lerp(base,Math.min(1,Math.max(0,(bump(x,a)-.02)*6)))
   rgb.push(tint.r*l,tint.g*l,tint.b*l)
  }
  function quad(a,b,c,d){indices.push(a,b,d,b,c,d)}
  for(let i=0;i<nx;i++)for(let j=0;j<na;j++){
   let a=i*w+j,b=a+len
   if(name==='Trombo'&&Math.abs(4.5*((i+.5)/nx-.5)+.16)>.31)continue
   if((name.includes('lipidico')||name.includes('Cappuccio'))&&bump(4.5*((i+.5)/nx-.5),PI+PI*(j+.5)/na)<.016)continue
   quad(a,a+w,a+w+1,a+1);quad(b,b+1,b+w+1,b+w)
  }
  for(let i=0;i<nx;i++)for(let j of [0,na]){let a=i*w+j;quad(a,a+len,a+len+w,a+w)}
  for(let j=0;j<na;j++)for(let i of [0,nx]){let a=i*w+j;quad(a,a+1,a+len+1,a+len)}
  const g=new T.BufferGeometry()
  g.setIndex(indices);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
  let m=mesh(g,0xffffff,name);m.material.vertexColors=true
 }
 layer('Avventizia',0xc89482,()=>1.14,(x,a)=>1.25+.012*sin(25*a+9*x))
 layer('Media',0xab3947,()=>.96,()=>1.14)
 layer('Intima',0xed8974,()=>.87,()=>.96)
 if(n){
  layer(n===1?'Accumulo lipidico':'Nucleo lipidico',0xe8a43c,core,()=>.87)
  if(n>=2)layer(n>=3?'Cappuccio fibroso discontinuo':'Cappuccio fibroso',0xffddb5,lumen,core)
  for(let i=0;i<15;i++){
   let x=(i-7)*.115,y=-.87+h*bump(x,PI)*(.4+.18*sin(7*i)),q=.044+.009*cos(i)
   let m=ball('Cellule schiumose · ingrandite',0xffd989,x,y,0,q*1.17,q,q)
   m.rotation.z=cos(i)
   for(let j=0;j<3;j++)ball('Gocce lipidiche · ingrandite',0xeb9519,x+.022*cos(2*j),y+.022*sin(2*j),q*.87,.013)
  }
 }
 if(n>=3){
  let full=n===4
  let g=new T.SphereGeometry(1,44,32),p=g.attributes.position
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i),w=1+.1*sin(17*x+12*y)*cos(19*z-6*y)+.06*sin(31*y+30*z)
   p.setXYZ(i,x*w*.51,y*w*(full?.62:.31),z*w*.46)
  }
  g.computeVertexNormals()
  mesh(g,0x781327,'Trombo',-.19,full?.36:.028,-.16)
  for(let i=0;i<39;i++){
   let u=i*2.4,r=Math.sqrt(i/39)
   ball('Aggregati piastrinici',i%3?0xb54350:0xe49987,-.19+.45*r*cos(u),(full?.36:.028)+(full?.55:.26)*r*sin(u),-.16+.46*Math.sqrt(1-r*r),.058,.031,.047).rotation.z=u
  }
  for(let i=0;i<7;i++){
   let points=Array.from({length:12},(_,j)=>new T.Vector3(-.57+j*.066,(full?.36:.028)+.16*sin(i+j*.51),.18+.07*cos(i+j*.7)))
   mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),32,.008,6),0xf5c4a4,'Rete di fibrina')
  }
 }
 if(n===4){
  layer('Trombo',0x781327,(x,a)=>lumen(x,a)*(1-exp(-((x+.16)**8)/.000025)),lumen)
 }
 if(n!==4){
  for(let i=0;i<5;i++){
   const path=new T.CatmullRomCurve3(Array.from({length:47},(_,j)=>{
    let x=-2.24+j*4.48/46,b=exp(-((x+.09)**2)/.95)
    return new T.Vector3(x,.07+i*.128+[0,.05,.22,.46][n]*b*(1-i*.20),-.22+.12*cos(i*4))
   }))
   const m=mesh(new T.TubeGeometry(path,100,.045,10),0xde3341,'Flusso ematico indicativo',0,0,0,.79)
   const f=stream(m,0xeb3448,2.4);f.move(0)
   motions.push(t=>f.move(t*[1.22,1.22,.96,.45][n]+.11*i))
  }
 }
}

