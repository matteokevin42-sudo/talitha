import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
// Individual attachment points are estimated from existing surfaces.
// Only AV valves have chordae. Do not infer patient-specific insertions.
export function chordIndex(all){
 for(let valve of ['mitrale','tricuspide']){
  let id='Corde tendinee · '+valve
  all.push({id,it:id,la:'Chordae tendineae',g:'Cuore',valve})
 }
}
function nearest(o,target){
 const points=o.geometry.attributes.position,p=new T.Vector3(),out=p.clone()
 let d=Infinity
 for(let j=0;j<points.count;j++){
  p.fromBufferAttribute(points,j).add(o.position)
  const dist=p.distanceToSquared(target)
  if(dist<d){out.copy(p);d=dist}
 }
 return out
}
export function attach(scene,all,objs){
 for(const a of all.filter(a=>a.valve)){
  const valve=objs['Valvola '+a.valve],left=a.valve==='mitrale',tubes=[]
  const branch=(start,end,r)=>{
   const mid=start.clone().lerp(end,.5);mid.y-=.00025
   tubes.push(new T.TubeGeometry(new T.CatmullRomCurve3([start,mid,end]),9,r,8))
  }
  for(const name of left?['anterolaterale','posteromediale']:['anteriore','mediale','posteriore']){
   let pap=objs['Muscolo papillare '+name]
   let tip=nearest(pap,valve.position),anchor=nearest(valve,tip)
   let across=tip.clone().sub(valve.position).cross(new T.Vector3(0,1,0)).normalize()
   for(let dir of [-1,1]){
    let start=nearest(pap,tip.clone().addScaledVector(across,.002*dir))
    let fork=start.clone().lerp(anchor,.54).addScaledVector(across,.0021*dir)
    branch(start,fork,.00048)
    for(let d of [.001,.005,.009]){
     let end=nearest(valve,anchor.clone().addScaledVector(across,d*dir))
     branch(fork,end,.00029)
    }
   }
  }
  const geo=mergeGeometries(tubes);geo.computeBoundingBox()
  let mid=geo.boundingBox.getCenter(new T.Vector3())
  geo.translate(-mid.x,-mid.y,-mid.z)
  const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xf6d8b0,roughness:.48,side:T.DoubleSide}))
  o.position.copy(mid);o.name=a.id;a.baseColor=o.material.color.clone();o.userData=a;objs[a.id]=o;scene.add(o)
 }
}

