import * as T from 'three'

// Generated teaching cutaway. No clinical dimensions, time course or spirometry.
// Anatomy: OpenStax Anatomy & Physiology §22.1. COPD: NHLBI, What Is COPD?
// Loss of septa: Suki et al., Compr Physiol 2022, PMID 35766835.
const {sin,cos,hypot,PI,min,max,pow}=Math, tau=2*PI
const V=(...a)=>new T.Vector3(...a)
const clamp=u=>min(1,max(0,u))
const smooth=u=>{const s=clamp(u);return s*s*(3-2*s)}

// Batch surfaces by selectable structure. The CPU renderer also requires indices
// and top-level meshes. No per-frame geometry allocation or shader dependency.
function batch(){
 const vertices=[],colors=[],indices=[]
 function grid(n,m,point,reverse=false){
  const first=vertices.length/3,step=m+1
  for(let i=0;i<=n;i++)for(let j=0;j<=m;j++){
   const [p,c=1]=point(i/n,j/m)
   vertices.push(p.x,p.y,p.z)
   colors.push(c,c,c)
   if(i<n&&j<m){
    const a=first+i*step+j,b=a+step
    if(reverse)indices.push(a,a+1,b,a+1,b+1,b)
    else indices.push(a,b,a+1,a+1,b,b+1)
   }
  }
 }
 function tube(fn,radius,steps=24,sides=6){
  let axis=V(0,0,1),p,q,r
  grid(steps,sides,(u,v)=>{
   if(!v){
    p=fn(u)
    const d=fn(min(1,u+.001)).sub(fn(max(0,u-.001))).normalize()
    if(Math.abs(d.dot(axis))>.999)axis=V(0,1,0)
    q=V().crossVectors(d,axis).normalize()
    axis=V().crossVectors(q,d).normalize()
    r=typeof radius==='function'?radius(u):radius
   }
   return [p.clone().addScaledVector(q,r*cos(tau*v)).addScaledVector(axis,r*sin(tau*v))]
  })
 }
 function finish(){
  const geometry=new T.BufferGeometry()
  geometry.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  geometry.computeBoundingSphere()
  return geometry
 }
 return {grid,tube,finish}
}

// A single continuous surface. Distances to two neighbouring airspaces
// define each shared septum, with an open alveolar duct entering on the left.
function cutaway(sheet,posterior,plexus,emphysema){
 const seeds=[],rest=[],depth=[],shade=[],loss=[]
 const duct=(x,y)=>hypot(max(0,x-.57),y+.08+.14*x-.065*sin(4*x))-.035
 for(let row=-3;row<=3;row++)for(let k=-3;k<=3;k++){
  const i=row*7+k,x=.78+.49*(k+.5*(row%2))+.087*sin(i*7.1)
  const y=-.06+row*.43+.067*cos(i*3.71)
  if(hypot((x-.78)/1.30,(y+.06)/1.35)<1.02&&duct(x,y)>.31)seeds.push([x,y])
 }
 function surface(u,v,back=false){
  const a=v*tau,r=u*(1+.024*sin(7*a+.3)+.029*cos(11*a-2)+.016*sin(19*a))
  const x=.78+1.30*r*cos(a),y=-.06+1.35*r*sin(a)
  const X=x+.029*sin(11*y+3*x)+.011*sin(21*y-19*x)
  const Y=y+.032*cos(10*x-3*y)+.011*cos(15*x+18*y)
  const inlet=duct(X,Y)
  let d1=inlet,d2=10
  for(const [sx,sy] of seeds){
   const d=hypot(sx-X,sy-Y)
   if(d<d1){d2=d1;d1=d}else if(d<d2)d2=d
  }
  const opening=smooth((x+.48)*4)+smooth((inlet-.105)*7)
  const edge=(1-u)*1.32
  const dist=max(0,min((d2-d1)*.5,edge+.28*(1-min(1,opening))))
  const t=1/(1+pow(dist/.070,1.8))
  const irregular=.008*sin(25*x+17*y)*cos(14*x-19*y)+.005*cos(41*x-31*y)
  const z=.14+.095*sin(x*3+y*2)+.053*cos(4*y-2*x)+irregular
  const base=z-.395+.038*sin(8*x-5*y)+.13*smooth((u-.74)*4)
  const light=.59+.42*t+.045*sin(10*x+7*y)+irregular
  const h=base+(z-base)*t
  const shell=min(h-.16*smooth((1-u)*8),z-Math.sqrt(max(0,1-u*u))*(1.01+.17*(1-t)))
  if(back)return [V(x,y,shell),.86+.12*(1-t)]
  if(emphysema){
   rest.push(h)
   depth.push(max(shell+.10,-.36+.055*sin(4*x-2*y)+.08*cos(4*y-2*x)+.035*sin(8*x-5*y)+irregular*.25))
   shade.push(light)
   // Irregular focal loss, growing to contiguous loss. The rim is spared.
   loss.push(max(.92*hypot(x-.91,y+.14)+.16*sin(6*x+4*y)*cos(3*x-5*y)+.045*sin(17*x-8*y),smooth((u-.75)*5.5)*1.8))
  }
  return [V(x,y,h),light]
 }
 sheet.grid(52,156,surface)
 posterior.grid(24,156,(u,v)=>surface(u,v,true),true)
 // Peripheral capillary paths track the curved posterior surface. The cut
 // face intentionally omits the microscopic capillaries inside the septa.
 const posteriorPoint=(x,y)=>{
  const [p]=surface(min(.998,hypot(x,y)),Math.atan2(y,x)/tau,true)
  p.z-=.015
  return p
 }
 for(let i=-5;i<=5;i++){
  const x=i*.165,a=Math.sqrt(.98-x*x)
  plexus.tube(u=>posteriorPoint(x+.025*sin(29*u+6*x),a*(2*u-1)),.0125,40,5)
  plexus.tube(u=>posteriorPoint(a*(2*u-1),x+.04*cos(27*u+5*x)),.0105,40,5)
 }
 function deform(g,amount){
  const {position,color}=g.attributes
  for(let k=0;k<rest.length;k++){
   const f=smooth((amount*1.04-loss[k])/.21)
   position.array[3*k+2]=rest[k]+f*(depth[k]-rest[k])
   const lum=shade[k]+f*(.55+.05*sin(19*depth[k])-shade[k])
   color.array[3*k]=color.array[3*k+1]=color.array[3*k+2]=lum
  }
  position.needsUpdate=color.needsUpdate=true
  g.computeVertexNormals()
 }
 return {deform,posteriorPoint}
}

function airway(bronchitis,wall,muscle,mucus){
 const center=t=>V(-1.96+1.59*t,.77*(1-t)**1.55,.78*(1-t)**2-.12)
 // Reflected edges of a longitudinal cut. No cartilage rings in bronchioles.
 function at(t,v,h){
  const a=.87*smooth((t-.05)/.33)+.12*t
  const angle=a+(tau-2*a)*v
  const radius=.49-.226*t+.015*sin(10*t)
  const relief=.023*cos(11*angle+2*t)+.014*sin(7*angle+6*t)
  const swelling=bronchitis?(.115+.025*sin(4*angle+12*t))*(1-.63*t):0
  const r=radius-(1-h)*(.105-.046*t+swelling+relief)
  const d=V(1,-.75*(1-t)**.55,-.98*(1-t)).normalize()
  const right=V().crossVectors(V(0,0,1),d).normalize()
  const forward=V().crossVectors(d,right)
  return center(t).addScaledVector(right,r*sin(angle)).addScaledVector(forward,r*cos(angle))
 }
 wall.grid(30,46,(t,v)=>[at(t,v,0),.78+.04*sin(68*v+2*t)+.1*cos(4*v)],true)
 wall.grid(25,36,(t,v)=>[at(t,v,1),.85+.11*sin(26*t+3*v)])
 for(let edge of [0,1]){
  wall.grid(30,6,(t,h)=>[at(t,edge,h),.91+.1*cos(h*12)],!!edge)
  wall.grid(46,5,(v,h)=>[at(edge,v,h),.95+.1*cos(h*11)],!edge)
 }
 for(let i=0;i<12;i++){
  const t=.026+i*.073
  muscle.tube(v=>at(t+.029*v,v,.97),.019-.006*t,25,6)
 }
 if(bronchitis){
  // A continuous adherent film with thicker strands inside the lumen.
  mucus.grid(26,28,(u,v)=>{
   const t=.055+.79*u
   const h=.025-sin(PI*v)*sin(PI*u)*(.33+.17*sin(15*u+4*v)+.14*cos(17*v))
   return [at(t,.22+.73*v,h),.84+.13*sin(5*u+7*v)]
  },true)
  for(let i=0;i<4;i++)mucus.tube(u=>at(.055+.58*u,.31+.176*i+.025*cos(11*u+i),-.145),u=>.008+.038*pow(sin(PI*u),2),19,7)
 }
}

export function acinus({mesh,ball,motions,n,actions,el,button,feed}){
 const bronchitis=n===1,emphysema=n===2
 const wall=batch(),muscle=batch(),mucus=batch(),sheet=batch(),back=batch()
 const lobes=batch(),artery=batch(),vein=batch(),plexus=batch()
 const pieces=[],supply=[],tip='Tocca una struttura per riconoscerla e isolarla.'
 const names={
  airway:bronchitis?'Bronchiolo infiammato':'Bronchiolo in sezione',
  muscle:'Muscolatura liscia',mucus:'Muco nel lume',inner:'Dotto alveolare e setti',
  outer:'Alveoli in superficie',cap:'Rete capillare',art:'Arteriola polmonare',vein:'Venula polmonare'
 }
 const notes={
  [names.airway]:bronchitis?'L’infiammazione e le secrezioni restringono il passaggio dell’aria.':'Il bronchiolo conduce l’aria verso la zona respiratoria.',
  [names.muscle]:'Le fibre muscolari regolano il calibro delle piccole vie aeree.',
  [names.mucus]:'Nella bronchite cronica le secrezioni dense possono ostacolare il flusso d’aria.',
  [names.inner]:emphysema?'La perdita dei setti unisce spazi aerei vicini e riduce la superficie di scambio.':'I setti separano gli alveoli vicini. L’apertura a sinistra mostra la continuità con la via aerea.',
  [names.outer]:'Il gruppo di alveoli è visto dall’esterno. Ruota il modello per osservarne il versante posteriore.',
  [names.cap]:'Tra aria alveolare e sangue capillare avvengono gli scambi di ossigeno e anidride carbonica.',
  [names.art]:'Il sangue povero di ossigeno arriva ai capillari polmonari dal ventricolo destro.',
  [names.vein]:'Il sangue ossigenato ritorna attraverso le vene polmonari verso l’atrio sinistro.'
 }
 function put(part,color,name,expansion=1){
  const m=mesh(part.finish(),color,name)
  m.material.vertexColors=true
  m.material.roughness=.64
  pieces.push({m,expansion})
  return m
 }
 const {deform,posteriorPoint}=cutaway(sheet,back,plexus,emphysema)
 const airspaces=put(sheet,0xf3a098,names.inner)
 put(back,0xd5847f,names.outer)
 airway(bronchitis,wall,muscle,mucus)
 put(wall,bronchitis?0xc95855:0xe9a495,names.airway,0)
 put(muscle,bronchitis?0x9e393a:0xb66b67,names.muscle,0)
 if(bronchitis)put(mucus,0xe2bb6e,names.mucus,0).material.roughness=.34

 // Undissected peripheral alveoli. Capillary loops follow their surfaces.
 const bulbs=[
  [-.82,-.51,-.14,.36],[-.61,-.95,-.20,.34],[-.19,-1.19,-.29,.34],
  [-.27,-.63,-.11,.36],[-.01,-.96,-.13,.31],[-.67,-.74,.06,.29],
  [-.48,.65,-.18,.32],[-.21,1,-.14,.34],[.17,1.21,-.19,.33],
  [.58,1.25,-.28,.32],[-.10,.77,.03,.29]
 ]
 for(const [x,y,z,r] of bulbs){
  function skin(a,b,s=1){
   const h=r*s*(1+.048*cos(4*a+7*x)*cos(b)+.03*sin(5*b+3*a)*cos(b))
   return V(x+h*cos(a)*cos(b),y+.95*h*sin(b),z+h*sin(a)*cos(b))
  }
  lobes.grid(12,18,(u,v)=>[skin(v*tau,(u-.5)*PI),.92+.065*sin(9*u+3*v)])
  for(let j=0;j<3;j++){
   const f=j*.76-.76
   plexus.tube(u=>skin(tau*u,f+.14*sin(8*PI*u+f*6+x),1.015),.013,22,5)
   plexus.tube(u=>skin(1.58+f+.16*cos(12*u+4*y+f),2.95*(u-.5),1.01),.008,13,5)
  }
 }
 put(lobes,0xdf8c89,names.outer)
 const path=ps=>{const c=new T.CatmullRomCurve3(ps.map(a=>V(...a)));return u=>c.getPoint(u)}
 const blue=path([[-2.05,1.47,-.15],[-1.53,1.13,-.30],[-.94,1.01,-.36],[-.58,1.18,.03],[-.24,1.33,.02],[.13,1.49,.02],[.63,1.46,.01],[1.16,1.28,-.02],[1.62,1.03,-.05],[1.98,.59,-.06]])
 const red=path([[1.98,-.63,-.06],[1.66,-1.09,-.03],[1.13,-1.4,.01],[.55,-1.44,.05],[.02,-1.39,.02],[-.53,-1.21,.04],[-.98,-.83,.07],[-1.23,-.27,-.16],[-1.61,.12,-.28],[-2.16,.19,-.24]])
 artery.tube(blue,u=>.082-.056*u,44,9)
 vein.tube(red,u=>.026+.056*u,44,9)
 const bridge=path([blue(1).toArray(),...Array.from({length:16},(_,i)=>
  posteriorPoint(.865+.024*cos(i*1.2),.46-i*.061).toArray()),red(0).toArray()])
 plexus.tube(bridge,.021,32,6)
 for(let i=0;i<3;i++){
  const a=blue(.26+i*.113),b=red(.46+i*.085)
  artery.tube(u=>a.clone().lerp(V(-.2+.33*i,.93+.17*i,.105),u),u=>.038-.024*u,8,6)
  vein.tube(u=>b.clone().lerp(V(-.24-.24*i,-1.03+.20*i,.145),u),u=>.038-.024*u,8,6)
  const x=.33*(i-1),y=Math.sqrt(.97-x*x)
  const art=blue(.60+.103*i),ven=red(.38-.11*i)
  const upper=posteriorPoint(x,y),lower=posteriorPoint(x,-y)
  artery.tube(u=>art.clone().lerp(upper,u),u=>.032-.019*u,8,6)
  vein.tube(u=>ven.clone().lerp(lower,u),u=>.032-.019*u,8,6)
 }
 put(artery,0x557fb3,names.art)
 put(vein,0xcf3a49,names.vein)
 put(plexus,0x9a5068,names.cap)
 for(let i=0;i<8;i++){
  const m=ball(names.cap,0xde6475,0,0,0,.033)
  pieces.push({m,expansion:0})
  supply.push(m)
 }

 let amount=0,start=0,clock=0,animate=emphysema,phase=-1,phaseText
 let selected='',isolated=false
 function select(name){
  if(name!==selected)isolated=false
  selected=name
  for(const {m} of pieces){
   m.visible=!isolated||m.name===name
   m.material.emissive.setHex(name===m.name?0x164c43:0)
  }
  chooser.textContent=name||'Esplora una struttura'
  picker.open=false
  feed.textContent=name?name+' · '+notes[name]:tip
  if(name)button(feed,isolated?'Mostra tutto':'Isola',()=>{isolated=!isolated;select(name)})
 }
 function move(t){
  clock=t
  if(animate){amount=min(1,(t-start)/11);if(amount>=1)animate=false}
  if(emphysema){
   const p=Math.round(amount*90)
   if(p!==phase){
    phase=p
    deform(airspaces.geometry,p/90)
    phaseText.textContent=p<12?'Setti conservati':p<58?'Perdita focale dei setti':'Spazi aerei confluenti'
   }
  }
  const breath=.5-.5*cos(tau*t*.23)
  const inflate=.065*amount+(.076-.046*amount-(bronchitis?.018:0))*breath
  function place(m,delta){
   const k=delta*inflate
   m.scale.set(1+.69*k,1+k,1+k)
   m.position.set(.35*k,0,0)
  }
  for(const {m,expansion} of pieces)if(expansion)place(m,expansion)
  for(let i=0;i<supply.length;i++){
   const m=supply[i],u=(t*.155+i/supply.length)%1
   const p=u<.43?blue(u/.43):u<.57?bridge((u-.43)/.14):red((u-.57)/.43)
   m.position.set(p.x*(1+.69*inflate)+.35*inflate,p.y*(1+inflate),p.z*(1+inflate))
   m.material.color.setHex(u<.43?0x8dbbf7:u<.57?0xef93a1:0xfe696f)
   m.scale.setScalar(.034+.134*Math.abs(u-.5))
   const key=u<.43?names.art:u<.57?names.cap:names.vein
   if(m.name!==key){
    m.name=key
    m.visible=!isolated||selected===key
    m.material.emissive.setHex(selected===key?0x164c43:0)
   }
  }
 }
 if(emphysema){
  phaseText=el(actions,'p')
  const seek=f=>{animate=false;amount=f;move(clock)}
  button(actions,'Inizio',()=>seek(0))
  button(actions,'Intermedio',()=>seek(.52))
  button(actions,'Avanzato',()=>seek(1))
  button(actions,'Rivedi',()=>{start=clock;animate=true;move(clock)})
  el(actions,'p','Sequenza illustrativa accelerata. Le tappe mostrano la perdita dei setti e non corrispondono a stadi clinici.')
 }
 const picker=el(actions,'details'),chooser=el(picker,'summary','Esplora una struttura')
 for(const key of new Set(pieces.map(p=>p.m.name)))button(picker,key,()=>select(key))
 button(picker,'Vista completa',()=>select(''))
 el(picker,'p','La sezione accosta un bronchiolo e alcuni alveoli a scale diverse. I punti seguono un percorso di perfusione esemplificativo. Il blu e il rosso indicano una minore e una maggiore ossigenazione del sangue.')
 select('')
 motions.push(move)
 move(0)
 return select
}

