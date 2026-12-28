import {fragment} from './embolo.js'
import {column} from './perfusion.js'
import {cardiac} from './bloodstream.js'
import * as T from 'three'

// Coordinates in the local space of the atlas. Binned cross sections follow the
// existing mesh. Short anastomoses, distal beds and transit times are illustrative.
export const districts=['Tutto il corpo','Piccola circolazione','Grande circolazione','Coronarie','Encefalo','Arti superiori','Reni','Arti inferiori','Percorso di un embolo']
export const flowSources=[
 ['NHLBI · How Blood Flows through the Heart · 2025','https://www.nhlbi.nih.gov/health/heart/blood-flow'],
 ['OpenStax · Anatomy and Physiology 2e, §20.5 · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways'],
 ['OpenStax · Anatomy and Physiology 2e, §19.3 · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle']]
export const pulmonary=id=>/pulmonary|of (right|left) lung|lingular|lobar (artery|vein)/i.test(id)
export function makeFlow(scene,objs,n){
 const v=(x,y,z)=>new T.Vector3(x*.001,y*.001,z*.001),at=id=>objs[id].position.clone(),red=0xef3949,blue=0x288af8
 const routes=[],nodes=[],used=new Set(),bounds=new T.Box3()
 function track(id,axis=1,dir=-1,count=7){
  const o=objs[id]
  if(!o)throw Error('Missing vessel '+id)
  used.add(id)
  let a=o.geometry.attributes.position,p=new T.Vector3(),min=Infinity,max=-Infinity
  const bins=Array.from({length:count},()=>({sum:new T.Vector3(),n:0}))
  for(let i=0;i<a.count;i++){let d=a.getComponent(i,axis);min=Math.min(d,min);max=Math.max(d,max)}
  for(let i=0;i<a.count;i++){
   let bin=bins[Math.min(count-1,Math.floor(count*(a.getComponent(i,axis)-min)/(max-min||1)))]
   bin.n++;bin.sum.add(p.fromBufferAttribute(a,i))
  }
  let out=bins.filter(b=>b.n).map(b=>b.sum.divideScalar(b.n).add(o.position))
  return dir===-1?out.reverse():out
 }
 function add(geo,col,alpha,shine){
  let mat=new T.MeshStandardMaterial({color:col,emissive:shine,transparent:alpha<1,opacity:alpha,depthWrite:alpha===1,roughness:.36})
  let o=new T.Mesh(geo,mat)
  o.userData.ghost=true
  scene.add(o);nodes.push(o)
  return o
 }
 // A shared time base drives both ventricles. AV and outlet tracers
 // advance only in their respective opening windows.
 function route(points,col,phase='',width=.0022){
  let path=new T.CatmullRomCurve3(points.map((p,i)=>!i||i===points.length-1||phase?p:p.clone().lerp(points[i-1].clone().lerp(points[i+1],.5),.24)).filter((a,i)=>!i||a.distanceTo(points[i-1])>.0001))
  let len=path.getLength(),steps=Math.max(16,Math.ceil(len*176))
  for(let p of points)bounds.expandByPoint(p)
  let cycles=phase?1:Math.max(1,len/(n===0||n===2?.10:n===3?.022:.056))
  let body=add(new T.TubeGeometry(path,Math.max(steps,Math.ceil(cycles*15)),width,12),col,1,0)
  let venous=points.at(-1)===la||points.at(-1)===ra||points[0]===cava||points.at(-1)===cava||points.at(-1)===svc||points[0]===svc||col===blue&&points[0]!==pt
  routes.push({phase,len,cycles,venous,...column(body,col,cycles,add)})
 }
 const ra=at('Right atrium'),la=at('Left atrium'),rv=at('Right ventricle'),lv=at('Left ventricle')
 const root=v(10,1330,23),pt=v(24,1347,14),arch=v(10,1384,11),svc=v(-16,1373,24),bif=v(8,1028,21),cava=v(-11,1030,21)
 const full=n===0,systemic=full||n===2,arms=systemic||n===5,head=systemic||n===4,legs=systemic||n===7,kidneys=systemic||n===6
 let travel=null
 if(n===8){
  let segments=[
   [...track('Popliteal vein.r',1,1),...track('Femoral vein.r',1,1)],
   [...track('External iliac vein.r',1,1),...track('Common iliac vein.r',1,1),cava],
   [...track('Inferior vena cava (abdominal part)',1,1,10),...track('Inferior vena cava (thoracic part)',1,1),ra],
   [at('Valvola tricuspide'),rv],
   [at('Valvola polmonare'),at('Pulmonary trunk'),pt],
   [...track('Right pulmonary artery',0,-1).slice(0,4),v(-56,1337,-29)]
  ]
  let paths=segments.map((points,i)=>{
   let a=i?[segments[i-1].at(-1),...points]:points
   route(a,blue,i===3?'av':i===4?'out':'',.0036)
   return new T.CatmullRomCurve3(a)
  })
  let o=add(fragment(),0xffb335,1,0x7d3900)
  o.scale.set(.014,.007,.007);o.userData.embolus=true
  let axis=new T.Vector3(1,0,0),tangent=new T.Vector3()
  travel={o,progress:0,stamp:null,seek(value){
   this.progress=T.MathUtils.clamp(value,0,6)
   let i=Math.min(5,Math.floor(this.progress)),t=this.progress-i
   paths[i].getPointAt(t,o.position)
   o.quaternion.setFromUnitVectors(axis,paths[i].getTangentAt(t,tangent))
  }}
 }
 if(n!==8&&(full||n===1||n===2||n>=4)){
  route([ra,at('Valvola tricuspide'),rv],blue,'av',.0036)
  route([la,at('Valvola mitrale'),lv],red,'av',.0036)
 }
 if(full||n===1)route([rv,at('Valvola polmonare'),at('Pulmonary trunk'),pt],blue,'out',.0036)
 if(n!==8&&n!==1)route([lv,at('Valvola aortica'),root],red,'out',.0038)
 if(n!==8&&n!==1&&n!==3){
  route([root,...track('Ascending aorta',1,1,6).slice(3),arch],red,'',.0044)
  if(arms||head){
   route([svc,...track('Superior vena cava'),ra],blue,'',.0045)
   route([arch,...track('Brachiocephalic trunk',1,1)],red,'',.0034)
  }
  if(legs||kidneys){
   let a=track('Abdominal aorta',1,-1,12),b=track('Inferior vena cava (abdominal part)',1,1,10)
   route([arch,v(19,1381,-17),...track('Thoracic aorta'),...a.slice(0,6)],red,'',.0042)
   route([...b.slice(5),...track('Inferior vena cava (thoracic part)',1,1),ra],blue,'',.004)
   if(legs){
    route([...a.slice(5),bif],red,'',.0036)
    route([cava,...b.slice(0,6)],blue,'',.0036)
   }
  }
 }
 for(let s of [-1,1]){
  const side=s<0?'Right ':'Left ',suffix=s<0?'.r':'.l',branch=s<0?v(-14,1410,12):arch
  const ax=(id,reverse=false)=>track(side+id,0,reverse?-s:s),down=id=>track(id+suffix),up=id=>track(id+suffix,1,1)
  if(full||n===1){
   let bed=v(s*88,1314,-38)
   route([pt,...ax('pulmonary artery').slice(0,4),v(56*s,1337,-29),v(77*s,1331,-46),bed],blue)
   route([bed,v(75*s,1293,-29),...ax('inferior pulmonary vein',true),la],red)
  }
  if(head||arms){
   let junction=v(25*s,1408,11)
   route([junction,...track(side+'brachiocephalic vein'),svc],blue,'',.0031)
   if(head){
    let bed=v(s*42,1593,16)
    route([branch,...track(side+'common carotid artery',1,1),...up('Internal carotid artery'),v(s*31,1585,7),bed],red)
    route([bed,v(s*46,1574,-28),...down('Internal jugular vein'),junction],blue)
   }
   if(arms){
    let bed=v(s*285,831,13)
    route([branch,...ax('subclavian artery'),...down('Axillary artery'),...down('Brachial artery'),...down('Radial artery'),bed],red)
    route([bed,...up('Radial veins'),...up('Brachial veins'),...up('Axillary vein'),...ax('subclavian vein',true),junction],blue)
   }
  }
  if(kidneys){
   let bed=v(66*s,1104,-14)
   route([v(7,1118,14),...ax('renal artery'),v(54*s,1125,-2),bed],red)
   route([bed,v(53*s,1088,-4),...ax('renal vein',true),v(-10,1105,15)],blue)
  }
  if(legs){
   let bed=v(104*s,72,-8)
   route([bif,...down('Common iliac artery'),...down('External iliac artery'),...down('Femoral artery'),...down('Popliteal artery'),...down('Anterior tibial artery'),bed],red)
   route([bed,...up('Anterior tibial veins'),...up('Popliteal vein'),...up('Femoral vein'),...up('External iliac vein'),...up('Common iliac vein'),cava],blue)
  }
 }
 if(full||n===3){
  let apex=v(56,1254,65)
  route([root,at('Left coronary artery'),v(37,1317,65),v(49,1287,81),apex],red,'',.00155)
  route([apex,v(60,1287,72),v(63,1301,38),v(48,1281,-5),...track('Coronary sinus',0,-1),ra],blue,'',.00155)
 }
 function frame(time,stroke=70){
  if(travel){
   let dt=travel.stamp===null?0:Math.max(0,Math.min(.4,time-travel.stamp))
   travel.stamp=time;travel.seek(travel.progress+dt/2.5)
  }
  let {out,av,phase,arterial,venous}=cardiac(time)
  for(let r of routes){
   let p=r.phase,open=p==='out'?phase>=.21&&phase<=.5:phase<=.14||phase>=.6
   let advance=p==='out'?out:p==='av'?av:(r.venous?venous:arterial)*(n===3?.058:n===1?.09:.18)*r.cycles/r.len
   r.move(advance*stroke/70,!p||open?1:.12)
  }
 }
 frame(0)
 return {travel,palette:real=>routes.forEach(r=>r.palette(real)),frame,n,used,bounds,clip:planes=>{for(let o of nodes)o.material.clippingPlanes=planes},dispose(){for(let o of nodes){scene.remove(o);o.material.dispose();o.geometry.dispose()}}}
}

