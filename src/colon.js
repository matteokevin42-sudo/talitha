import * as T from 'three'

// Independent, original didactic reconstruction. Coordinates are arbitrary.
// The axis of the transverse colon bows anteriorly and inferiorly.
const {sin,cos,PI,exp,sqrt}=Math
const smooth=(a,b,t)=>T.MathUtils.smoothstep(t,a,b)
const sectionNames=['Cieco','Colon ascendente','Flessura destra','Colon trasverso','Flessura sinistra','Colon discendente','Colon sigmoideo','Retto']
const breaks=[0,1.5,4,5.6,10.4,12,16,20,22]
export function fullColon({mesh,ball,motions,n,opened=false,cut=false}){
 const toxic=n>=2,diffuse=n===3
 const path=[[-1.42,-.91,.09],[-1.5,-.51,.02],[-1.6,.01,-.09],[-1.63,.65,-.13],[-1.59,1.05,-.13],[-1.32,1.34,.04],[-.93,1.24,.24],[-.49,1.07,.42],[.06,.97,.53],[.58,1.04,.45],[1.08,1.31,.2],[1.42,1.5,-.04],[1.67,1.20,-.26],[1.58,.68,-.31],[1.52,.24,-.29],[1.45,-.21,-.19],[1.3,-.56,.04],[.95,-.65,.31],[.59,-.41,.4],[.16,-.52,.23],[-.02,-.96,-.21],[.025,-1.34,-.32],[.008,-1.83,-.17]]
 let curve=new T.CatmullRomCurve3(path.map(p=>new T.Vector3(...p)))
 function frame(t,state=n){
  const toxic=state>=2,diffuse=state===3
  let P=curve.getPoint(t/22),tangent=curve.getTangent(t/22)
  let N=new T.Vector3(0,0,1).cross(tangent).normalize(),B=tangent.clone().cross(N)
  let dist=smooth(4.9,6.65,t)*(1-smooth(9.95,11.43,t))
  let extent=toxic?Math.max(dist,diffuse?.86*smooth(.25,1.9,t)*(1-smooth(18.9,20.2,t)):0):0
  let rect=smooth(19.2,20.3,t),diam=.246+.048*exp(-((t-1)**2)/3.2)-.024*smooth(10,14,t)-.087*smooth(20.8,22,t)
  // Reduce the outer radius at sharp turns to keep the surface continuous.
  let bend=[5,11,16.75,19.5].reduce((r,i)=>Math.max(r,exp(-((t-i)**2)/.4)),0)
  let r=(diam+(extent*(.306-.196*bend))+(state===1?.027:0))*(1-.09*bend)
  if(t<.78)r*=sqrt(1-((t-.78)/.78)**2)
  let wave=(t*.97+sin(2.81*t)*.052+sin(.92*t)*.14)*PI*2
  return {P,N,B,r,extent,rect,wave,t,state}
 }
 function point(f,a,inside=0){
  let {P,N,B,r,extent,rect,wave,t}=f,band=cos(3*a+sin(t*.72)*.32+t*.09)
  let fold=(.5+.5*cos(wave+.48*band+.17*sin(a*2)))**4
  let relief=(1-rect)*(1-.91*extent)
  let thickness=(f.state===1?.22:.147)*(1-.62*extent)
  // Irregular shallow depressions in the inflamed luminal surface.
  const pit=inside&&f.state?smooth(.77,1.44,sin(7*a+4*t+sin(t*3))+cos(10*t-3*a+.42*sin(a*12))+.22*sin(t*24+a*9)):0
  let m=1+relief*(.039*band-(.23+.085*inside)*fold)+.016*sin(t*4+a*5)+.011*cos(t*11+a*2)-inside*thickness*(1-.38*pit)
  let p=P.clone().addScaledVector(N,r*cos(a)*m).addScaledVector(B,r*sin(a)*m)
  let shadow=1-.39*relief*fold+.026*cos(16*a+t*7)+.043*sin(6*a+t*5)*sin(13*t+a)+.02*sin(122*a+t*19)
  return [p,shadow,fold,pit]
 }
 // Short sections are sampled from the same radial profile as the whole colon.
 if(cut){
  const sections=[],sides=88,depth=16,rows=2*(depth+1)
  for(const reference of [true,false]){
   let g=new T.BufferGeometry(),indices=[],colors=[]
   for(let j=0;j<rows;j++)for(let i=0;i<sides;i++){
    const a=j*sides+i,b=j*sides+(i+1)%sides,c=(a+sides)%(sides*rows),d=(b+sides)%(sides*rows)
    indices.push(a,b,c,b,d,c)
    const rim=[0,depth,depth+1,rows-1].includes(j)
    colors.push(...new T.Color(rim?0xffc7a2:reference||!n?0xe48a7b:j>depth?0xb53845:0xc95655).toArray())
   }
   g.setIndex(indices);g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(colors.length),3))
   let m=mesh(g,0xffffff,reference?'Sezione sana':'Sezione selezionata',reference?-1.27:1.27)
   m.material.vertexColors=true
   sections.push({reference,g})
  }
  return t=>{
   for(const {reference,g} of sections){
    let pos=g.attributes.position
    for(let j=0;j<rows;j++){
     let inside=j>depth,u=(inside?rows-1-j:j)/depth
     let f=frame(t+.46*(u-.5),reference?0:n)
     for(let i=0;i<sides;i++){
      let a=i*2*PI/sides,r=point(f,a,+inside)[0].distanceTo(f.P)*2
      pos.setXYZ(j*sides+i,r*cos(a),r*sin(a),.8*(u-.5))
     }
    }
    pos.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
   }
   return sectionNames[breaks.findIndex(v=>v>t)-1]
  }
 }
 let moving=[]
 function addSurface(from,to,label){
  let V=[],rgb=[],I=[],mid=[],weights=[]
  const W=48,H=Math.ceil((to-from)*23),cols=opened?W*2+2:W
  for(let i=0;i<=H;i++){
   let f=frame(from+(to-from)*i/H)
   for(let j=0;j<=cols;j++){
    let inner=opened&&j>W&&j<cols,q=inner?cols-1-j:j===cols?0:j
    let a=opened?2.36+4.71*q/W:q*2*PI/W
    let [p,b,fold,pit]=point(f,a,+inner),e=f.extent
    V.push(...p.toArray());mid.push(...f.P.toArray());weights.push(f.t,e)
    let color=new T.Color(inner?(n?0xbd494a:0xdf8076):(n?0xc76664:0xe79883))
    if(toxic)color.lerp(new T.Color(inner?0x802d39:0xb74d55),e*.83)
    if(opened&&[0,W,W+1,cols-1,cols].includes(j))color.setHex(0xf7bca2)
    if(pit)color.lerp(new T.Color(pit>.75?0xf0be91:0x821728),pit*.8)
    color.multiplyScalar(b*(inner?.87:1))
    rgb.push(color.r,color.g,color.b)
    let k=i*(cols+1)+j
    if(i<H&&j<cols)I.push(k,k+1,k+cols+1,k+1,k+cols+2,k+cols+1)
   }
  }
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(I)
  g.computeVertexNormals()
  let organ=mesh(g,0xffffff,label);organ.material.vertexColors=true;organ.material.roughness=.45
  moving.push({a:g.attributes.position,base:V,mid,weights})
 }
 for(let i=0;i<8;i++)addSurface(breaks[i],breaks[i+1],sectionNames[i])
 // Small superficial vessels with tapered branches on the serosal surface.
 const line=(pts,w,col,name)=>{
  let g=new T.TubeGeometry(new T.CatmullRomCurve3(pts),pts.length*2,w,5)
  let m=mesh(g,col,name);m.material.roughness=.6;return m
 }
 if(!opened){
  for(let i=0;i<23;i++){
   let t=.96+i*.812
   for(let branch=0;branch<3;branch++){
    let pts=[],anchors=[]
    for(let j=0;j<=14;j++){
     let u=j/14,ang=.17+1.23*(branch?.57:u)+.11*sin(i)
     if(branch)ang+=u*.74
     if(i%2)ang=PI-ang
     let s=t+(branch?(branch===1?.24:-.245)*u:0)+.022*sin(7*u+i)
     let f=frame(s),[p]=point(f,ang)
     anchors.push(f);pts.push(p.lerp(f.P,-.002))
    }
    let vessel=line(pts,branch?.0024:.0045,i%3===0?0x955065:0xa94147,'Vasi superficiali schematici')
    let a=vessel.geometry.attributes.position,mid=[],weights=[]
    for(let h=0;h<a.count;h++){
     let f=anchors[Math.round(Math.floor(h/6)*14/30)]
     mid.push(...f.P.toArray());weights.push(f.t,f.extent)
    }
    moving.push({a,base:a.array.slice(),mid,weights})
   }
  }
 }
 let app=line([[-1.34,-.73,.145],[-1.23,-.88,.085],[-1.21,-1.04,.09],[-1.08,-1.19,.1],[-1.06,-1.26,.085]].map(p=>new T.Vector3(...p)),.043,0xc37666,'Appendice vermiforme')
 ball(app.name,0xc37666,-1.06,-1.26,.085,.043)
 motions.push(time=>{
  let peak=(time*2.7)%26-2
  for(let {a,base,mid,weights} of moving){
   let last=-1,factor=1
   for(let j=0;j<a.count;j++){
    let t=weights[2*j]
    if(last!==t){factor=1-(toxic?.009:n?.062:.112)*exp(-((t-peak)**2)*2.1)*smooth(.8,2,t)*(1-smooth(19,20,t));last=t}
    for(let l=j*3;l<j*3+3;l++)a.array[l]=mid[l]+factor*(base[l]-mid[l])
   }
   a.needsUpdate=true
  }
 })
}

