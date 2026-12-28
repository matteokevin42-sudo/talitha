import * as T from 'three'
import {readFileSync,writeFileSync} from 'node:fs'
import {gunzipSync} from 'node:zlib'
let buf=readFileSync('dist/Scheletro.bin')
if(buf[0]===31)buf=gunzipSync(buf)
let k=0,meshes={}
for(let [id,,,n,t] of JSON.parse(readFileSync('dist/dataM.json')).Scheletro){
 let arr=[]
 for(let i=0;i<n;i++,k+=6)arr.push(buf.readInt16LE(k)/16,buf.readInt16LE(k+4)/16,-buf.readInt16LE(k+2)/16)
 let idx=[]
 for(let i=0;i<t;i++,k+=2)idx.push(buf.readUInt16LE(k))
 if(!/^(Vertebra |Axis |Sacrum)/.test(id))continue
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(arr,3));geo.setIndex(idx);geo.computeBoundingBox()
 meshes[id]=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}))
}
let levels=['Axis (C2)',...['C','T','L'].flatMap((p,i)=>Array.from({length:[5,12,5][i]},(_,j)=>'Vertebra '+p+(j+(i?1:3)))),'Sacrum']
function range(o,x,z){
 let hits=new T.Raycaster(new T.Vector3(x,1700,z),new T.Vector3(0,-1,0)).intersectObject(o)
 return hits.length?[hits.at(-1).point.y,hits[0].point.y]:null
}
let out=[]
for(let i=0;i<23;i++){
 let a=meshes[levels[i]],b=meshes[levels[i+1]],front=Math.min(a.geometry.boundingBox.max.z,b.geometry.boundingBox.max.z)
 let rows=[]
 for(let z=front-1;z>front-45;z-=1){
  let A=range(a,.13,z),B=range(b,.13,z)
  if(!A||!B||A[0]-B[1]>20){if(rows.length>3)break;continue}
  rows.push([z,A[0],B[1]])
 }
 if(rows.length<10)throw Error('Missing endplate '+i)
 const [z0,y0,b0]=rows[Math.floor(rows.length/2)],ring=[]
 for(let j=0;j<64;j++){
  const t=j*Math.PI/32,dx=Math.sin(t),dz=Math.cos(t)
  let last
  for(let r=0;r<=32;r+=.4){
   let x=dx*r,z=z0+dz*r,A=range(a,x,z),B=range(b,x,z)
   if(!A||!B||A[0]-B[1]>1.65*(y0-b0)+1||A[0]-B[1]<.5||r>rows.length*.86)break
   last=r
  }
  if(!(last>3))throw Error('Invalid radial extent '+i)
  ring.push(last)
 }
 const sample=ring.map((r,j)=>{
  let t=j*Math.PI/32
  r=Math.min(r,(ring[(j+63)%64]+2*r+ring[(j+1)%64])/4)*.96
  let x=Math.sin(t)*r,z=z0+Math.cos(t)*r
  let A=range(a,x,z),B=range(b,x,z)
  return [x,z,A[0],B[1]].map(v=>Math.round(v*100)/100)
 })
 out.push({top:levels[i],bottom:levels[i+1],center:[0,z0,y0,b0],ring:sample})
}
writeFileSync('endplates.json',JSON.stringify(out)+'\n')

