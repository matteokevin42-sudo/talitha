import * as T from 'three'
import plates from './endplates.json' with {type:'json'}
export const discs='Dischi intervertebrali'
export const segments=new Map()
function code(s){return s==='Sacrum'?'S1':s==='Axis (C2)'?'C2':s.split(' ')[1]}
export function discIndex(all,regional){
 segments.clear()
 for(const p of plates){
  const level=code(p.top)+'–'+code(p.bottom),key='Disco '+level,near='Segmento '+level
  const ids=['Anello fibroso','Nucleo polposo'].map(label=>label+' '+level)
  regional[key]=ids;regional[near]=[p.top,...ids,p.bottom]
  const seg={key,near,level,ids,p}
  for(let id of [key,near,...ids])segments.set(id,seg)
  ids.forEach((id,j)=>all.push({id,it:id,la:j?'Nucleus pulposus':'Anulus fibrosus',g:discs}))
 }
}
// Profile around the annulus and the nucleus. Outer margins are sampled from
// opposing vertebral surfaces in scripts/discs.mjs. Internal boundaries inferred.
function part({center,ring},core,half=false){
 const vertices=[],idx=[],rows=core?[[0,0],[.34,0],[.45,.04],[.457,.13],[.457,.87],[.45,.96],[.34,1],[0,1]]:[[.46,.13],[.47,.03],[.54,0],[.8,0],[.96,.02],[1,.11],[1.02,.37],[1.02,.63],[1,.89],[.96,.98],[.8,1],[.54,1],[.47,.97],[.46,.87]]
 const n=ring.length
 for(let [r,h] of rows)for(let edge of ring){
  let [x,z,u,l]=center.map((v,k)=>v+(edge[k]-v)*r)
  vertices.push(x*.001,(l+(u-l)*h)*.001,z*.001)
 }
 for(let k=0;k<rows.length-(core?1:0);k++)for(let j=half?n/2:0;j<n;j++){
  const a=k*n+j,b=k*n+(j+1)%n,c=(k+1)%rows.length*n+j,d=(k+1)%rows.length*n+(j+1)%n
  idx.push(a,b,c,b,d,c)
 }
 if(half){
  for(const j of [0,n/2]){
   const start=vertices.length/3,profile=[]
   for(let k=0;k<rows.length;k++){
    let i=3*(k*n+j)
    profile.push(new T.Vector2(vertices[i+1],vertices[i+2]))
    vertices.push(0,vertices[i+1],vertices[i+2])
   }
   for(let [a,b,c] of T.ShapeUtils.triangulateShape(profile,[])){
    let e=profile[b].clone().sub(profile[a]),f=profile[c].clone().sub(profile[a])
    if(e.cross(f)<0)[b,c]=[c,b]
    idx.push(start+a,start+b,start+c)
   }
  }
 }
 let geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
 geo.setIndex(idx);geo.computeVertexNormals();geo.computeBoundingBox()
 return geo
}
export function buildDiscs(scene,objs,get){
 for(const {p,ids} of new Set(segments.values()))ids.forEach((id,j)=>{
  let geo=part(p,j),mid=geo.boundingBox.getCenter(new T.Vector3())
  geo.translate(-mid.x,-mid.y,-mid.z)
  let mat=new T.MeshStandardMaterial({color:j?0x8bc4cb:0xe1bb93,side:T.DoubleSide,roughness:j?.32:.62})
  const m=new T.Mesh(geo,mat)
  m.position.copy(mid);m.userData=get(id);m.userData.baseColor=mat.color.clone()
  m.name=id;objs[id]=m;scene.add(m)
 })
}

export function sectionDisc(mesh,show){
 if(!mesh.fullDisc)mesh.fullDisc=mesh.geometry
 if(show&&!mesh.crossDisc){
  const {p,ids}=segments.get(mesh.name),mid=mesh.position
  mesh.crossDisc=part(p,ids[1]===mesh.name,true).translate(-mid.x,-mid.y,-mid.z)
 }
 mesh.geometry=show?mesh.crossDisc:mesh.fullDisc
}

