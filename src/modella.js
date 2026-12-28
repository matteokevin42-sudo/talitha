// Strumenti per ricostruzioni anatomiche originali: superfici, tubi rastremati, masse irregolari, trame.
import * as T from 'three'
export const V=(...a)=>new T.Vector3(...a)
export const {sin,cos,PI,exp,abs,min,max,sqrt,pow}=Math
export const liscia=(x,a,b)=>T.MathUtils.smoothstep(x,a,b)
export const caso=i=>{const s=sin(i*127.1+311.7)*43758.5453;return s-Math.floor(s)}
const memoria={}
function rumore(x,y,p,s){ // rumore periodico su griglia p
 const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g)
 const h=(a,b)=>caso(((a%p+p)%p)*17.3+((b%p+p)%p)*91.7+s)
 return (h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v
}
export function trama(tipo,ru=1,rv=1){
 const nome=tipo+ru+'/'+rv
 if(memoria[nome])return memoria[nome]
 if(!memoria[tipo]){
  const n=256,c=document.createElement('canvas');c.width=c.height=n
  const g=c.getContext('2d'),d=g.createImageData(n,n),semi=Array.from({length:49},(_,i)=>[(i%7+.15+.7*caso(i))/7,(Math.floor(i/7)+.15+.7*caso(i+80))/7])
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const X=x/n,Y=y/n;let k
   if(tipo==='fibre')k=.45+.4*rumore(X*4,Y*48,48,3)+.25*rumore(X*8,Y*96,96,8)
   else if(tipo==='lobuli'){
    let a=9,b=9
    for(const [p,q] of semi){let dx=abs(X-p),dy=abs(Y-q);dx=min(dx,1-dx);dy=min(dy,1-dy);const r=sqrt(dx*dx+dy*dy);if(r<a){b=a;a=r}else if(r<b)b=r}
    k=.35+.65*liscia(b-a,0,.045)-.1*rumore(X*64,Y*64,64,2)
   }else if(tipo==='spugna'){
    const a=rumore(X*16,Y*16,16,1)*.6+rumore(X*36,Y*36,36,5)*.4;k=.52+.42*liscia(a,.34,.47)+.1*rumore(X*60,Y*60,60,9)
   }else k=.5+.3*rumore(X*24,Y*24,24,1)+.24*rumore(X*70,Y*70,70,4)
   const q=(y*n+x)*4,w=max(0,min(255,k*255));d.data[q]=d.data[q+1]=d.data[q+2]=w;d.data[q+3]=255
  }
  g.putImageData(d,0,0);memoria[tipo]=c
 }
 const t=new T.CanvasTexture(memoria[tipo]);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(ru,rv);t.anisotropy=4
 return memoria[nome]=t
}
export function officina({mesh}){
 const o={m:new T.Matrix4(),g:1}
 o.inquadra=(c,s,rot=[0,0,0])=>{o.g=s;o.m.makeRotationFromEuler(new T.Euler(...rot)).multiply(new T.Matrix4().makeScale(s,s,s)).multiply(new T.Matrix4().makeTranslation(-c[0],-c[1],-c[2]))}
 o.punto=p=>(Array.isArray(p)?V(...p):p.clone()).applyMatrix4(o.m)
 function finisci(m,{tex,ru=1,rv=1,rilievo=1.2,ruvido=.52,op=1,luce}={}){
  const a=m.material;a.roughness=ruvido
  if(tex){a.bumpMap=trama(tex,ru,rv);a.bumpScale=rilievo;a.map=trama(tex,ru,rv);a.color.multiplyScalar(1.32)}
  if(op<1){a.transparent=true;a.opacity=op;a.depthWrite=false}
  if(luce)a.emissive.setHex(luce)
  return m
 }
 o.foglio=(nome,col,nx,ny,fn,opt={})=>{
  const pos=[],uv=[],rgb=[],idx=[],C=new T.Color(col);let tinta=false
  for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){
   let p=fn(i/nx,j/ny),b=1
   if(Array.isArray(p)){[p,b]=p;tinta=true}
   p=p.clone().applyMatrix4(o.m);pos.push(p.x,p.y,p.z);uv.push(i/nx,j/ny)
   const c=b.isColor?b:C.clone().multiplyScalar(b);rgb.push(c.r,c.g,c.b)
   const a=i*(ny+1)+j;if(i&&j)idx.push(a-ny-2,a-1,a,a-ny-2,a,a-ny-1)
  }
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(idx)
  if(tinta)g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.computeVertexNormals()
  if(opt.chiuso){ // salda le normali lungo la cucitura
   const n=g.attributes.normal
   for(let i=0;i<=nx;i++){const a=i*(ny+1),b=a+ny,q=V(n.getX(a)+n.getX(b),n.getY(a)+n.getY(b),n.getZ(a)+n.getZ(b)).normalize();n.setXYZ(a,q.x,q.y,q.z);n.setXYZ(b,q.x,q.y,q.z)}
  }
  const m=mesh(g,tinta?0xffffff:col,nome);if(tinta)m.material.vertexColors=true
  return finisci(m,opt)
 }
 o.curva=p=>new T.CatmullRomCurve3(p.map(a=>Array.isArray(a)?V(...a):a),false,'centripetal')
 // r: numero o funzione(t,angolo). arco: porzione visibile, con angolo 0 rivolto verso "rif".
 o.tubo=(nome,col,punti,r,opt={})=>{
  const c=punti.getPointAt?punti:o.curva(punti),L=c.getLength(),n=opt.seg||max(10,min(180,Math.round(punti.length*7||60)))
  const R=typeof r==='function'?r:()=>r,rif=opt.rif||V(0,0,1),fr=opt.arco||opt.rif?null:c.computeFrenetFrames(n)
  const arco=opt.arco||[0,PI*2]
  const m=o.foglio(nome,col,n,opt.lati||(o.g*R(.5,0)>.07?22:9),(u,w)=>{
   const q=c.getPointAt(u),a=arco[0]+(arco[1]-arco[0])*w;let N,B
   if(fr){const i=Math.round(u*n);N=fr.normals[i];B=fr.binormals[i]}
   else{const t=c.getTangentAt(u);N=rif.clone().addScaledVector(t,-rif.dot(t)).normalize();B=t.clone().cross(N)}
   const k=R(u,a),p=q.addScaledVector(N,k*cos(a)).addScaledVector(B,k*sin(a))
   return opt.tinta?[p,opt.tinta(u,a)]:p
  },{ru:max(1,Math.round(L*2)),rv:1,chiuso:!opt.arco,...opt})
  m.userData.curva=c;return m
 }
 o.massa=(nome,col,c,s,opt={})=>{
  const [a,b,d]=Array.isArray(s)?s:[s,s,s],E=new T.Euler(...(opt.rot||[0,0,0])),f=opt.forma||(()=>1),C=V(...c),A=opt.arco||[0,PI*2]
  return o.foglio(nome,col,opt.n||20,opt.n2||28,(u,w)=>{
   const t=u*PI,q=A[0]+w*(A[1]-A[0]),n=V(sin(t)*sin(q),cos(t),sin(t)*cos(q)),k=f(n)
   const p=V(n.x*a*k,n.y*b*k,n.z*d*k).applyEuler(E).add(C)
   return opt.tinta?[p,opt.tinta(n)]:p
  },{ru:2,rv:3,chiuso:!opt.arco,...opt})
 }
 o.sagoma=(punti,n=140,curva=true)=>new T.Shape(curva?new T.SplineCurve([...punti,punti[0]].map(p=>new T.Vector2(...p))).getPoints(n):punti.map(p=>new T.Vector2(...p)))
 o.estruso=(nome,col,forma,z,spessore,opt={})=>{
  const g=new T.ExtrudeGeometry(forma,{depth:spessore,bevelEnabled:!!opt.smusso,bevelThickness:opt.smusso||0,bevelSize:opt.smusso||0,bevelSegments:3,curveSegments:opt.cs||12})
  g.translate(0,0,z);g.applyMatrix4(o.m);g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
  return finisci(mesh(g,col,nome),opt)
 }
 o.goccia=(nome,col,c,r,opt)=>o.massa(nome,col,c,r,{n:10,n2:14,...opt})
 // particelle che seguono un percorso
 o.flusso=(motions,nome,col,punti,r,n=5,v=.2)=>{
  const c=punti.getPointAt?punti:o.curva(punti)
  for(let i=0;i<n;i++){const m=mesh(new T.SphereGeometry(r*o.g,12,8),col,nome);m.material.emissive.setHex(col).multiplyScalar(.35);m.userData.percorso=true
   motions.push(t=>{const u=(t*v+i/n)%1;m.position.copy(c.getPointAt(u).applyMatrix4(o.m));m.scale.setScalar(max(.01,min(1,12*u,12*(1-u))))})}
 }
 return o
}
