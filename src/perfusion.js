import * as T from 'three'
// Advected formed elements within a pulsatile, translucent column. Relative
// calibre, cell size and transit are for visibility. Not a CFD computation.
export function column(mesh,col,cycles,add){
 const g=mesh.geometry,{tubularSegments:m,radialSegments:r,radius:w}=g.parameters
 const attr=g.attributes.position,rest=attr.array.slice(),colors=new T.BufferAttribute(new Float32Array(rest.length),3)
 g.setAttribute('color',colors)
 const axis=Array.from({length:m+1},(_,i)=>new T.Vector3().fromBufferAttribute(attr,i*(r+1)).add(new T.Vector3().fromBufferAttribute(attr,i*(r+1)+r/2)).multiplyScalar(.5))
 mesh.userData.stream=true
 Object.assign(mesh.material,{vertexColors:true,transparent:true,opacity:.56,depthWrite:false,roughness:.7})
 mesh.material.color.setHex(0xffffff)
 const count=Math.min(48,Math.ceil(cycles*5)),cell=new T.SphereGeometry(1,10,8)
 const p=cell.attributes.position
 for(let i=0;i<p.count;i++){
  const y=p.getY(i)
  p.setY(i,y*(.58-.41*y**6))
 }
 cell.computeVertexNormals()
 const geo=new T.BufferGeometry(),indices=[]
 for(let i=0;i<count;i++)for(let j of cell.index.array)indices.push(j+i*p.count)
 geo.setIndex(indices)
 const pos=new T.Float32BufferAttribute(new Float32Array(p.count*count*3),3),nor=pos.clone()
 geo.setAttribute('position',pos);geo.setAttribute('normal',nor)
 const cells=add(geo,col,1,0);cells.frustumCulled=false
 const base=new T.Color(col),tint=base.clone()
 function palette(real){
  tint.copy(base)
  if(real)tint.setHex(base.b>base.r?0x76142b:0xbf1822)
  cells.material.color.copy(tint).multiplyScalar(1.3)
 }
 const v=new T.Vector3(),center=v.clone(),x=v.clone(),y=v.clone(),z=v.clone(),mat=new T.Matrix4()
 function move(offset,strength){
  for(let i=0,k=0;i<=m;i++){
   const pressure=Math.cos(6.283*(i/m*cycles-offset))*strength
   const c=axis[i],scale=1+.043*pressure,density=.95+.045*pressure
   for(let j=0;j<=r;j++,k++){
    attr.setXYZ(k,c.x+(rest[3*k]-c.x)*scale,c.y+(rest[3*k+1]-c.y)*scale,c.z+(rest[3*k+2]-c.z)*scale)
    colors.setXYZ(k,tint.r*density,tint.g*density,tint.b*density)
   }
  }
  attr.needsUpdate=colors.needsUpdate=true
  for(let i=0;i<count;i++){
   let radial=.49*(i%4)/3,angle=i*2.4
   let f=((i/count+offset/cycles*(1-radial**2))%1)*m,j=Math.min(m-1,Math.floor(f))
   center.lerpVectors(axis[j],axis[j+1],f-j)
   x.lerpVectors(g.normals[j],g.normals[j+1],f-j).normalize()
   z.lerpVectors(g.tangents[j],g.tangents[j+1],f-j).normalize()
   y.crossVectors(z,x).normalize()
   center.addScaledVector(x,w*radial*Math.sin(angle)).addScaledVector(y,w*radial*Math.cos(angle))
   mat.makeBasis(x,y,z).multiply(new T.Matrix4().makeRotationZ(angle+f*.08))
   const size=w*.41*Math.min(1,f*2,(m-f)*2)
   for(let b=0;b<p.count;b++){
    v.fromBufferAttribute(p,b).applyMatrix4(mat).multiplyScalar(size).add(center)
    pos.setXYZ(i*p.count+b,v.x,v.y,v.z)
    v.fromBufferAttribute(cell.attributes.normal,b).transformDirection(mat)
    nor.setXYZ(i*p.count+b,v.x,v.y,v.z)
   }
  }
  pos.needsUpdate=nor.needsUpdate=true
 }
 return {move,palette}
}
// Relax sharp facets while holding every exposed boundary fixed.
export function smoothVessel(geo){
 const a=geo.attributes.position.array,idx=geo.index.array,n=a.length/3,edges=new Map()
 const neighbors=Array.from({length:n},()=>[])
 for(let k=0;k<idx.length;k+=3)for(let j=0;j<3;j++){
  const i=idx[k+j],b=idx[k+(j+1)%3],key=Math.min(i,b)*n+Math.max(i,b)
  if(!edges.has(key)){neighbors[i].push(b);neighbors[b].push(i)}
  edges.set(key,(edges.get(key)||0)+1)
 }
 for(let [key,c] of edges)if(c!==2)neighbors[Math.floor(key/n)]=neighbors[key%n]=null
 const tmp=a.slice()
 for(let weight of [.44,-.45,.44,-.45]){
  tmp.set(a)
  neighbors.forEach((list,i)=>{
   if(!list?.length)return
   for(let j=0;j<3;j++){
    let sum=0
    for(let b of list)sum+=tmp[3*b+j]
    a[3*i+j]+=weight*(sum/list.length-tmp[3*i+j])
   }
  })
 }
}

