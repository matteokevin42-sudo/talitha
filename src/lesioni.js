// Alterazioni patologiche costruite sulla superficie reale delle strutture dell'atlante. Geometria originale, scala didattica.
import * as T from 'three'
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
const palla=d=>{const g=new T.IcosahedronGeometry(1,d);g.deleteAttribute('uv');g.deleteAttribute('normal');return mergeVertices(g,1e-4)}
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z)
const hash=(x,y,z)=>{const s=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)}
function rumore(x,y,z){const a=Math.floor(x),b=Math.floor(y),c=Math.floor(z);let u=x-a,v=y-b,w=z-c;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);const l=(p,q,t)=>p+(q-p)*t,h=(i,j,k)=>hash(a+i,b+j,c+k);return l(l(l(h(0,0,0),h(1,0,0),u),l(h(0,1,0),h(1,1,0),u),v),l(l(h(0,0,1),h(1,0,1),u),l(h(0,1,1),h(1,1,1),u),v),w)-.5}
const fbm=(x,y,z)=>rumore(x,y,z)+.5*rumore(x*2.1+7,y*2.1,z*2.1)+.25*rumore(x*4.3,y*4.3+3,z*4.3)
const caso=s=>()=>{s=(s*16807)%2147483647;return s/2147483647}
const raggioV=new T.Raycaster()
function segno(o){ // verso delle normali: fuori se il raggio che parte dal vertice attraversa la superficie un numero pari di volte
 if(/Cute|Encefalo/.test(o.userData.g))return 1;if(o.userData._verso)return o.userData._verso
 const p=o.geometry.attributes.position,n=o.geometry.attributes.normal;let v=0;o.updateMatrixWorld()
 for(let k=0;k<11;k++){const i=Math.floor((k+.5)/11*p.count),d=V().fromBufferAttribute(n,i).normalize(),q=V().fromBufferAttribute(p,i).add(o.position);raggioV.set(q.addScaledVector(d,2e-4),d);const h=raggioV.intersectObject(o,false).map(x=>x.distance).filter((x,j,a)=>!j||x-a[j-1]>1e-5).length;v+=h%2?-1:1}
 return o.userData._verso=v<0?-1:1}
const scatola=o=>{const b=new T.Box3().setFromBufferAttribute(o.geometry.attributes.position);b.translate(o.position);return b}
function ancora(o,p=[.5,.5,.5]){const b=scatola(o),s=b.getSize(V());return V(b.min.x+s.x*p[0],b.min.y+s.y*p[1],b.min.z+s.z*p[2])}
function vicino(mesh,q){ // vertice di superficie più vicino, con normale
 let best=1e9,r=null;for(const o of mesh){const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,x=q.x-o.position.x,y=q.y-o.position.y,z=q.z-o.position.z
  for(let i=0;i<p.count;i++){const a=p.getX(i)-x,b=p.getY(i)-y,c=p.getZ(i)-z,d=a*a+b*b+c*c;if(d<best){best=d;r=[o,i]}}}
 if(!r)return null;const [o,i]=r;return {p:V().fromBufferAttribute(o.geometry.attributes.position,i).add(o.position),n:V().fromBufferAttribute(o.geometry.attributes.normal,i).normalize().multiplyScalar(segno(o)),o}
}
const mat=(o={})=>new T.MeshStandardMaterial({vertexColors:true,roughness:.42,side:T.DoubleSide,...o})
function massa(c,r,col,{irr=.32,vene=.6,schiaccia,seme=1,col2='8e2b26'}={}){
 const g=palla(r>.006?24:14),p=g.attributes.position,q=new Float32Array(p.count*3),A=new T.Color('#'+col),B=new T.Color('#'+col2),k=V()
 for(let i=0;i<p.count;i++){k.fromBufferAttribute(p,i);const n=fbm(k.x*1.9+seme*3,k.y*1.9,k.z*1.9),m=fbm(k.x*5+seme,k.y*5,k.z*5),w=Math.max(0,1-Math.abs(rumore(k.x*4+9,k.y*4+seme,k.z*4))*9);k.multiplyScalar(r*(1+irr*n+irr*.28*m));p.setXYZ(i,k.x,k.y,k.z);const c3=A.clone().lerp(B,Math.min(1,vene*w+.35*Math.max(0,n))).multiplyScalar(1+.25*m);q.set([c3.r,c3.g,c3.b],i*3)}
 g.setAttribute('color',new T.BufferAttribute(q,3));g.computeVertexNormals();const o=new T.Mesh(g,mat());o.position.copy(c);if(schiaccia){o.quaternion.setFromUnitVectors(V(0,0,1),schiaccia[0]);o.scale.set(1,1,schiaccia[1])}return o
}
// tratto di superficie alterato: colore, rigonfiamento e bordo sfumato
function zona(mesh,c,R,col,{gonfia=0,ruvido=0,bordo=.45,col2,forza=1,taglio}={}){
 const out=[],A=new T.Color('#'+col),B=new T.Color('#'+(col2||col))
 for(const o of mesh){const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,ix=o.geometry.index.array,q=c.clone().sub(o.position),g=new Float32Array(p.count);let tocca=false
  for(let i=0;i<p.count;i++){const a=p.getX(i)-q.x,b=p.getY(i)-q.y,d=p.getZ(i)-q.z;let e=1-Math.sqrt(a*a+b*b+d*d)/R;if(taglio)e=Math.min(e,(taglio-Math.abs(b)+taglio*.5*rumore(a*400,b*90,d*400))/taglio);e=Math.max(0,Math.min(1,e/bordo));g[i]=e*e*(3-2*e);if(g[i]>0)tocca=true}
  if(!tocca)continue
  const mappa=new Map(),P=[],C=[],I=[],vs=segno(o);const vert=i=>{let k=mappa.get(i);if(k!=null)return k;k=P.length/3;mappa.set(i,k);const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=fbm(x*160,y*160,z*160),s=vs*(g[i]*(gonfia+ruvido*f)+.00025);P.push(x+n.getX(i)*s,y+n.getY(i)*s,z+n.getZ(i)*s);const t=A.clone().lerp(B,Math.max(0,Math.min(1,.5+f)));C.push(t.r,t.g,t.b,Math.min(1,g[i]*(Math.abs(gonfia)>.0035?4:1.15))*forza);return k}
  for(let i=0;i<ix.length;i+=3)if(g[ix[i]]+g[ix[i+1]]+g[ix[i+2]]>0)I.push(vert(ix[i]),vert(ix[i+1]),vert(ix[i+2]))
  const e=new T.BufferGeometry();e.setAttribute('position',new T.Float32BufferAttribute(P,3));e.setAttribute('color',new T.Float32BufferAttribute(C,4));e.setIndex(I);e.computeVertexNormals()
  const m=new T.Mesh(e,mat({transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,roughness:.5}));m.position.copy(o.position);m.renderOrder=3;out.push(m)}
 return out
}
function rilievi(mesh,{n=60,r=[.001,.003],h=.4,col,col2,seme=7,c,R,alto,irr=.25}){
 const f=caso(seme*7919+11),lista=[],tri=[];let tot=0 // punti casuali sui triangoli, in proporzione all'area
 const a=V(),b=V(),d=V(),m0=V();for(const o of mesh){const p=o.geometry.attributes.position,ix=o.geometry.index.array;if(c){o.geometry.boundingSphere||o.geometry.computeBoundingSphere();if(o.geometry.boundingSphere.center.clone().add(o.position).distanceTo(c)>o.geometry.boundingSphere.radius+R)continue}
  for(let i=0;i<ix.length;i+=3){a.fromBufferAttribute(p,ix[i]);b.fromBufferAttribute(p,ix[i+1]);d.fromBufferAttribute(p,ix[i+2]);if(c){m0.copy(a).add(b).add(d).divideScalar(3).add(o.position);if(m0.distanceTo(c)>R+.02)continue}const ar=b.clone().sub(a).cross(d.clone().sub(a)).length();if(ar>0)tri.push([tot+=ar,o,ix[i],ix[i+1],ix[i+2]])}}
 let giri=0;while(tri.length&&lista.length<n&&giri++<n*40){const w=f()*tot;let lo=0,hi=tri.length-1;while(lo<hi){const k=lo+hi>>1;tri[k][0]<w?lo=k+1:hi=k}const [,o,i,j,k]=tri[lo],P=o.geometry.attributes.position,N=o.geometry.attributes.normal;let u=f(),v=f();if(u+v>1){u=1-u;v=1-v}const z=1-u-v,mix=(A)=>V(A.getX(i)*z+A.getX(j)*u+A.getX(k)*v,A.getY(i)*z+A.getY(j)*u+A.getY(k)*v,A.getZ(i)*z+A.getZ(j)*u+A.getZ(k)*v);const p=mix(P).add(o.position);if(c&&p.distanceTo(c)>R*(.45+.55*f()))continue;if(alto&&!alto(p))continue;lista.push([p,mix(N).normalize().multiplyScalar(segno(o)),r[0]+(r[1]-r[0])*f()**1.6])}
 const g=palla(5),pp=g.attributes.position,k=V(),q=new Float32Array(pp.count*3).fill(1);for(let i=0;i<pp.count;i++){k.fromBufferAttribute(pp,i);const t=1+irr*fbm(k.x*2,k.y*2,k.z*2);pp.setXYZ(i,k.x*t,k.y*t,k.z*t);const s=.85+.5*fbm(k.x*4,k.y*4,k.z*4);q.set([s,s,s],i*3)}g.setAttribute('color',new T.BufferAttribute(q,3));g.computeVertexNormals()
 const m=new T.InstancedMesh(g,mat({roughness:.36}),lista.length),M=new T.Matrix4(),Q=new T.Quaternion(),A=new T.Color('#'+col),B=new T.Color('#'+(col2||col));lista.forEach(([p,nn,s],i)=>{Q.setFromUnitVectors(V(0,0,1),nn);M.compose(p,Q,V(s,s,s*h));m.setMatrixAt(i,M);m.setColorAt(i,A.clone().lerp(B,f()))});m.frustumCulled=false;return m
}
function ulcera(v,r,{fondo='7a1f1c',bordo='e08a72',seme=3}={}){
 const g=new T.Group(),q=new T.Quaternion().setFromUnitVectors(V(0,0,1),v.n);const anello=new T.TorusGeometry(r,r*.27,18,64),p=anello.attributes.position,c=new Float32Array(p.count*3),A=new T.Color('#'+bordo);for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=1+.22*fbm(x/r*1.6+seme,y/r*1.6,z/r);p.setXYZ(i,x*t,y*t,z*.75);const s=.8+.5*fbm(x/r*5,y/r*5,seme);c.set([A.r*s,A.g*s,A.b*s],i*3)}anello.setAttribute('color',new T.BufferAttribute(c,3));anello.computeVertexNormals()
 g.add(new T.Mesh(anello,mat()));const d=massa(V(),r*.98,fondo,{irr:.2,vene:.3,col2:'c9a86a',seme});d.scale.set(1,1,.12);g.add(d);g.position.copy(v.p);g.quaternion.copy(q);return g
}
// rima di frattura: contorno dell'osso tagliato da un piano irregolare
function frattura(mesh,c,{incl=.25,col='3a0c0c',sp=.0007}={}){
 const S=[],h=(x,y,z)=>y-(c.y+incl*(x-c.x)+.0032*fbm(x*260,3,z*260));for(const o of mesh){const p=o.geometry.attributes.position,n=o.geometry.attributes.normal,ix=o.geometry.index.array,q=[V(),V(),V()],w=[V(),V(),V()],vs=segno(o);for(let i=0;i<ix.length;i+=3){for(let k=0;k<3;k++){q[k].fromBufferAttribute(p,ix[i+k]).add(o.position);w[k].fromBufferAttribute(n,ix[i+k]).multiplyScalar(vs)}const e=q.map(a=>h(a.x,a.y,a.z)),P=[];for(let k=0;k<3;k++){const j=(k+1)%3;if(e[k]*e[j]<0){const t=e[k]/(e[k]-e[j]);P.push(q[k].clone().lerp(q[j],t).addScaledVector(w[k],sp*.5))}}if(P.length===2)S.push(P)}}
 const g=new T.CylinderGeometry(1,1,1,7),m=new T.InstancedMesh(g,new T.MeshStandardMaterial({color:'#'+col,roughness:.7}),S.length),M=new T.Matrix4(),Q=new T.Quaternion();S.forEach(([a,b],i)=>{const d=b.clone().sub(a),l=d.length();Q.setFromUnitVectors(V(0,1,0),d.normalize());const s=sp*(1+.6*fbm(a.x*500,a.y*500,a.z*500));M.compose(a.clone().add(b).multiplyScalar(.5),Q,V(s,l*1.25,s));m.setMatrixAt(i,M)});m.frustumCulled=false;return m
}
export function costruisci(spec,objs,strato){
 const g=new T.Group(),segni=[];g.userData.ghost=true
 const trova=re=>Object.values(objs).filter(o=>o.isMesh&&o.geometry.index&&re.test(o.name))
 for(const l of spec.L||[]){
  const mesh=l.pelle?Object.values(objs).filter(o=>o.userData.g==='Cute'&&!l.non?.test(o.name)):trova(l.su);if(!mesh.length)continue
  const a=l.da?trova(l.da)[0]:mesh[0];if(!a)continue
  const punti=l.pp||[l.p||[.5,.5,.5]];let primo=null
  punti.forEach((p,j)=>{const c0=ancora(a,p),sup=l.dentro?null:vicino(mesh,c0),c=sup?sup.p:c0,mm=(l.r||8)/1000;primo??=c
   if(l.k==='massa')g.add(massa(l.dentro?c:c.clone().addScaledVector(sup.n,mm*(l.fuori??.25)),mm*(1-(j%3)*.16),l.c||'c9a58c',{...l,seme:j+(l.seme||1),schiaccia:l.piatta&&sup?[sup.n,l.piatta]:null}))
   if(l.k==='zona')g.add(...zona(mesh,l.centro?c0:c,mm,l.c||'c8352e',{...l,gonfia:(l.gonfia||0)/1000,ruvido:(l.ruvido||0)/1000,taglio:l.taglio?l.taglio/1000:0}))
   if(l.k==='rilievi')g.add(rilievi(mesh,{...l,col:l.c,col2:l.c2,r:l.rr.map(x=>x/1000),c:l.ovunque?null:c,R:mm,seme:j+(l.seme||1)}))
   if(l.k==='frattura')g.add(frattura(mesh,c0,l))
   if(l.k==='ulcera'&&sup)g.add(ulcera(sup,mm,{...l,seme:j+2}))
  })
  if(l.t)segni.push({t:l.t,p:primo})
 }
 g.traverse(o=>{o.userData.ghost=true});return {g,segni}
}
export function libera(g){g.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}})}
