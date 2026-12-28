import * as T from 'three'
import {integra,strati} from './integrazioni.js'
import {STRATO} from './strati2.js'
// Approximate atlas placements in millimetres. Separate meshes share the atlas
// clipping plane and picking path. No diagnostic morphometry.
export const extra={Occhi:['eye','7acbd0'],Orecchie:['ear','eeaa99'],Denti:['smile','f1e4d4'],...Object.fromEntries(Object.entries(strati).map(([k,s])=>[k,[s.icona,s.colore]]))}
export function senses(all,regional,donna){
 const shapes=new Map(),layers=new Map()
 for(const sign of [-1,1]){
  const side=sign<0?'destro':'sinistro',suffix=sign<0?'.r':'.l'
  function part(group,label,color,make,alpha=1){
   const id=label+suffix
   all.push({id,g:'Sensi',it:label+' · '+(sign<0?'dx':'sx'),la:''})
   shapes.set(id,{color,make,alpha})
   layers.set(id,group)
  }
  function globe(r,start=0,end=Math.PI,z=0,depth=1){
   return new T.SphereGeometry(r,64,40,0,Math.PI*2,start,end-start).rotateX(Math.PI/2).scale(1,1,depth).translate(sign*32,1595,72.8+z)
  }
  const eye=(...a)=>part('Occhi',...a)
  eye('Sclera',0xe8e2d7,()=>globe(11.9,.52))
  eye('Coroide',0x783131,()=>globe(11.35,.61))
  eye('Retina',0xe9a062,()=>globe(11.05,1.08))
  eye('Cornea',0xbadbe2,()=>globe(7.8,0,.865,5.25),.22)
  eye('Cristallino',0xc7e4f2,()=>globe(4.5,0,Math.PI,6.45,.46),.72)
  eye('Iride',0xffffff,()=>{
   const geo=new T.RingGeometry(1.95,5.94,128,12),p=geo.attributes.position,arr=[]
   for(let i=0;i<p.count;i++){
    let x=p.getX(i),y=p.getY(i),r=Math.hypot(x,y),a=Math.atan2(y,x)
    let k=.68+.13*Math.cos(71*a+r)+.17*Math.sin(28*a+.65*r)+.11*Math.sin(45*a-r)
    k*=1-.76*T.MathUtils.smoothstep(r,5.15,5.85)
    arr.push(k*(.07+.22*Math.exp(-((r-2.5)**2))),k*.24,k*.21)
    p.setZ(i,.15*Math.sin(r))
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(arr,3))
   return geo.translate(sign*32,1595,81.5)
  })
  part('Orecchie','Condotto uditivo esterno',0xca866d,()=>{
   let curve=new T.CatmullRomCurve3([[70,1576,-5],[64,1577,-4],[58,1577,-6],[50,1579,-4]].map(([x,y,z])=>new T.Vector3(x*sign,y,z)))
   return new T.TubeGeometry(curve,48,3.1,32,false)
  })
  part('Orecchie','Membrana timpanica',0xd6bcaa,()=>new T.SphereGeometry(3.9,48,24).scale(.13,1.16,1).rotateZ(-sign*.31).translate(50*sign,1579,-4),.84)
  for(const key of ['Orecchio ','Padiglione '])for(let id of regional[key+side]||[])layers.set(id,'Orecchie')
 }
 integra((group,label,color,make,alpha,lato)=>{
  const id=label+(lato?lato<0?'.r':'.l':'')
  all.push({id,g:'Sensi',it:label+(lato?lato<0?' · dx':' · sx':''),la:''})
  shapes.set(id,{color,make,alpha});layers.set(id,group);if(group==='Ghiandole')regional.Ghiandole.push(id)
 },donna)
 for(const a of all)if(STRATO[a.g])layers.set(a.id,STRATO[a.g]);else if(a.g==='Endocrine')regional.Ghiandole.push(a.id)
 for(let id of regional['Arcate dentarie'])layers.set(id,'Denti')
 for(let key of Object.keys(extra))regional[key]=[...layers.keys()].filter(id=>layers.get(id)===key)
 return {layers,build(scene,objs,get){
  for(const [id,{color,make,alpha}] of shapes){
   const geo=make().scale(.001,.001,.001)
   geo.computeBoundingBox()
   const mid=geo.boundingBox.getCenter(new T.Vector3())
   geo.translate(-mid.x,-mid.y,-mid.z)
   const m=new T.MeshStandardMaterial({color,side:T.DoubleSide,roughness:alpha<1?.18:.53,vertexColors:!!geo.attributes.color})
   const o=new T.Mesh(geo,m)
   o.position.copy(mid);o.name=id;o.userData=get(id);o.userData.baseColor=m.color.clone();o.userData.alpha=alpha
   objs[id]=o;scene.add(o)
  }
 }}
}

