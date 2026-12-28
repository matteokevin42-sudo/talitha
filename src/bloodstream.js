import * as T from 'three'
// Advect contrast along a tubular mesh. No inferred pressure, flow rate or wall stress.
export function stream(mesh,col,cycles=3){
 const g=mesh.geometry,{tubularSegments:m,radialSegments:r}=g.parameters
 const attr=new T.BufferAttribute(new Float32Array(g.attributes.position.count*3),3).setUsage(T.DynamicDrawUsage)
 g.setAttribute('color',attr)
 mesh.userData.stream=true
 mesh.material.vertexColors=true;mesh.material.color.setHex(0xffffff)
 mesh.material.roughness=.32
 let base=new T.Color(col),high=new T.Color(),low=new T.Color()
 function palette(real=false){
  let c=real?new T.Color(base.b>base.r?0x74162b:0xc41c26):base
  low.copy(c).multiplyScalar(.39);high.copy(c).lerp(new T.Color(0xffffff),real?.19:.33)
 }
 palette()
 function move(offset,strength=1){
  for(let i=0,k=0;i<=m;i++){
   let f=i/m*cycles-offset
   // The steep leading edge and trailing gradient travel downstream.
   let x=f-Math.floor(f),p=(x<.82?x/.82:(1-x)/.18)
   let a=(.06+.94*p*p)*strength
   let R=low.r+(high.r-low.r)*a,G=low.g+(high.g-low.g)*a,B=low.b+(high.b-low.b)*a
   for(let j=0;j<=r;j++){attr.array[k++]=R;attr.array[k++]=G;attr.array[k++]=B}
  }
  attr.needsUpdate=true
 }
 return {move,palette}
}
export function cardiac(time){
 let beat=time/.85,phase=beat%1
 let gate=(a,b)=>Math.floor(beat)+T.MathUtils.smoothstep(phase,a,b)
 let out=gate(.21,.5),av=gate(.6,.95)*.75+gate(0,.14)*.25
 return {phase,out,av,arterial:.39*time+.61*out*.85,venous:.84*time+.16*av*.85}
}

