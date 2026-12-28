import * as T from 'three'

export const accessCatalog=['Accessi venosi in sezione',null,
 'catetere ago cannula agocannula accesso periferico centrale PICC Midline CVP CVC vena basilica giugulare interna ascellare succlavia cava superiore punta',
 ['CVP','PICC','Midline','CVC'],
 [
  ['Confronta le punte','Vista anteriore del braccio destro e del torace. Segui il catetere dorato nelle vene blu aperte longitudinalmente. Il punto bianco ripercorre il dispositivo per orientarti. L’anello verde localizza la punta. Il movimento è un ausilio visivo.'],
  ['CVP · periferico','Il catetere venoso periferico corto termina in una vena periferica. Qui si vede un esempio sull’avambraccio.'],
  ['PICC · centrale','Il catetere centrale a inserzione periferica raggiunge il circolo centrale dal braccio. Nell’esempio attraversa basilica, ascellare, succlavia e brachiocefalica destra fino alla vena cava superiore.'],
  ['Midline · periferico','Confrontalo con il PICC. A parità di punto di accesso nel braccio, la punta del Midline resta periferica, in questo esempio nella basilica prossimale vicino all’ascella.'],
  ['CVC · centrale','Qui è illustrato un catetere centrale non tunnellizzato con accesso dalla giugulare interna destra. Passa nella brachiocefalica destra e termina nella cava superiore. Il PICC è anch’esso un catetere centrale.'],
  ['Posizione e limiti','Nei due esempi centrali la punta si trova nel terzo inferiore della cava superiore, sopra la giunzione cavoatriale. È una delle possibili sedi. La posizione può variare con postura e respirazione. Le geometrie, i calibri e i raccordi sono didattici e fuori scala. I tessuti anteriori sono rimossi, i vasi secondari e il cuore sono parziali. La scena non insegna il posizionamento e non verifica una sede clinica.']
 ],
 [
  ['CDC · Background Information: Catheter Types · tabella 1, linee guida 2011, pagina 2024','https://www.cdc.gov/infection-control/hcp/intravascular-catheter-related-infection/table-1-catheter-types.html'],
  ['Association of Anaesthetists · Safe vascular access · 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12519924/'],
  ['OpenStax · Anatomy and Physiology 2e · §20.5 Circulatory Pathways · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/20-5-circulatory-pathways'],
  ['University College London Hospitals NHS · VA Midline Insertion · data non indicata','https://www.uclh.nhs.uk/patients-and-visitors/patient-information-pages/va-midline-insertion']
 ]]

// Local coordinates, front of the open model towards +Z. Branches share the
// exact same splines as the catheter. The cut surfaces are real hollow arcs.
export function access({mesh,ball,motions,n,actions,button,el,cam,ctrl,procedureMode=false}){
 const V=(...a)=>new T.Vector3(...a),Z=V(0,0,1),Y=V(0,1,0),{PI,sin,cos}=Math
 const path=ps=>new T.CatmullRomCurve3(ps.map(a=>a.isVector3?a:V(...a)))
 const tube=(label,ps,r,color,res=20)=>{
  let c=ps.getPoint?ps:path(ps)
  let m=mesh(new T.TubeGeometry(c,res,r,12,false),color,label)
  m.material.roughness=.39
  return m
 }
 function seat(o,p,axis,along=Y){
  o.position.copy(p);o.quaternion.setFromUnitVectors(along,axis);return o
 }
 function shape(name,c,rad,first,last,count,arcs,col,shade=0){
  let xyz=[],rgb=[],idx=[],tint=new T.Color(col)
  for(let i=0;i<=count;i++){
   let u=i/count,p=c.getPointAt(u),a=c.getTangentAt(u),x=a.clone().cross(Z).normalize(),z=x.clone().cross(a).normalize()
   for(let j=0;j<=arcs;j++){
    let f=j/arcs,t=first+(last-first)*f,[r,h]=rad(u,f,t)
    xyz.push(...p.clone().addScaledVector(x,r*cos(t)).addScaledVector(z,h*sin(t)).toArray())
    let bright=1+shade*(.31*sin(42*u+sin(t*3))+.3*sin(81*t+u*5)+.39*sin(13*t+cos(7*u)))
    rgb.push(tint.r*bright,tint.g*bright,tint.b*bright)
    let b=i*(arcs+1)+j
    if(i<count&&j<arcs)idx.push(b,b+arcs+1,b+1,b+1,b+arcs+1,b+arcs+2)
   }
  }
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.setIndex(idx);g.computeVertexNormals()
  let m=mesh(g,0xffffff,name);m.material.vertexColors=true;return m
 }
 function section(name,c,r0,r1,count,outer,inner,edge,lip=.16,depth=1){
  const radius=(u,d)=>{let r=(r0+(r1-r0)*u)*d;return [r,r*depth]}
  let a=PI-.37,b=2*PI+.37
  shape(name,c,u=>radius(u,1),a,b,count,16,outer,.13)
  shape(name,c,u=>radius(u,1-lip),b,a,count,16,inner,.16)
  for(let angle of [a,b])shape(name,c,(u,f)=>radius(u,1-lip*f),angle,angle,count,1,edge)
 }
 const limb=path([[-2.08,-1.65,-.13],[-1.81,-1.19,-.13],[-1.47,-.61,-.13],[-1.14,.18,-.15],[-.82,.79,-.17]])
 const muscle='Piano muscolare del braccio',outline='Profilo del braccio'
 section(outline,limb,.186,.38,50,0xcc8669,0xedc494,0xf5c999,.13,.9)
 for(let s of [-1,1]){
  let pts=Array.from({length:15},(_,j)=>limb.getPointAt(j/14).add(V(s*(.055+.055*j/14),-s*.044,-.075)))
  shape(muscle,path(pts),u=>{let r=.044+.089*Math.abs(sin(PI*(u+.045)*2))**.81;return [r,r*.83]},0,2*PI,42,18,s>0?0xab5644:0x9d4240,.33)
 }
 ball('Spalla destra',0xba6255,-.87,.74,-.24,.39,.39,.34)
 // The thoracic landmarks sit behind the dissected venous layer.
 for(let s of [-1,1]){
  const reflect=p=>p.map(([x,y,z])=>[.58+s*x,y,z])
  for(let j=0;j<7;j++){
   let y=.66-j*.261,r=.82+.48*sin(.38*j+.25)
   tube('Coste · riferimento',reflect([[.11,y-.2,-.18],[r*.49,y-.25,-.28],[r*.93,y-.12,-.38],[r,y+.02,-.59],[.62*r,y+.12,-.89],[.13,y+.19,-.82]]),.049,0xbda891)
  }
  tube('Clavicola · riferimento',reflect([[.09,.78,-.098],[.47,.84,-.094],[.95,.96,-.17],[1.32,.93,-.2]]),.063,0xe3ccaa)
 }
 let sternum=path([[.58,.81,-.085],[.58,.35,-.065],[.58,-.58,-.07],[.58,-1.1,-.12]])
 shape('Sterno · riferimento',sternum,u=>[.11+.088*Math.exp(-((u-.08)**2)/.012)-.08*u**4,.06],0,PI*2,32,14,0xd1b391,.13)
 let neck=path([[.58,.87,-.25],[.58,1.22,-.27],[.58,1.73,-.31]])
 section('Profilo del collo',neck,.52,.45,14,0xcd8968,0xb96558,0xdfa98a)
 let atrium='Atrio destro · riferimento'
 ball(atrium,0x964752,.285,-.575,.15,.317,.406,.23)
 ball(atrium,0xaf5155,.46,-.382,.257,.16,.12,.099)
 ball('Cuore · profilo parziale',0xa44243,.918,-.785,.086,.588,.65,.31).rotation.z=.76
 ball('Cuore · profilo parziale',0xb1574c,.703,-.64,.15,.421,.458,.27)
 tube('Vena cava inferiore · tratto terminale',[[.285,-1.37,.04],[.29,-1.01,.04],[.313,-.8,.07]],.115,0x346995)
 const v=(name,pts,r0,r1)=>{
  const c=path(pts)
  section(name,c,r0,r1,Math.max(14,Math.ceil(c.getLength()*25)),0x316995,0x264f80,0x85c9e6)
  return c
 }
 const confluence=[-.974,.338,.145],firstRib=[-.615,.735,.155],angle=[.097,.85,.155],join=[.242,.562,.155]
 const ceph=v('Vena cefalica destra',[[-2.184,-1.57,.14],[-1.969,-1.176,.156],[-1.75,-.81,.16],[-1.64,-.52,.146],[-1.41,.03,.13],[-1.18,.603,.13],[-1,.812,.14],[-.8,.795,.15],[-.68,.707,.153]],.064,.065)
 const bas=v('Vena basilica destra',[[-1.99,-1.68,.09],[-1.75,-1.235,.11],[-1.553,-.937,.14],[-1.319,-.626,.16],[-1.19,-.276,.166],[-1.091,.066,.148],confluence],.045,.082)
 const ax=v('Vena ascellare destra',[confluence,[-.818,.573,.147],firstRib],.092,.1)
 const sub=v('Vena succlavia destra',[firstRib,[-.377,.811,.16],[-.11,.837,.157],angle],.101,.106)
 const jug=v('Giugulare interna destra',[[.147,1.77,.12],[.129,1.391,.163],[.095,1.13,.16],angle],.081,.11)
 const br=v('Vena brachiocefalica destra',[angle,[.183,.711,.155],join],.109,.121)
 const svc=v('Vena cava superiore',[join,[.27,.398,.157],[.272,.13,.16],[.27,-.223,.166]],.135,.145)
 v('Vena brachiocefalica sinistra',[[1.011,.86,.137],[.73,.768,.14],[.468,.664,.15],join],.105,.116)
 v('Giugulare interna sinistra',[[.97,1.76,.11],[1.023,1.26,.14],[1.011,.86,.137]],.078,.105)
 v('Vena succlavia sinistra',[[1.776,.75,.14],[1.39,.823,.14],[1.011,.86,.137]],.083,.105)
 tube('Vena mediana cubitale destra',[ceph.getPointAt(.32),[-1.486,-.61,.194],bas.getPointAt(.554)],.036,0x4681b6)
 tube('Vene brachiali destre',[[-1.49,-.53,.022],[-1.22,-.011,.035],confluence],.047,0x3a6e9a)
 // Match the endpoints and curvature of every segment. A short gap at the
 // skin window separates the exterior connector from the intravascular path.
 const cvp=n===0,cvc=n===3,mid=n===2
 const seq=cvp?[[ceph,.088,.245]]:cvc?[[jug,.384,1],[br,0,1],[svc,0,.831]]:mid?[[bas,.667,.92]]:[[bas,.667,1],[ax,0,1],[sub,0,1],[br,0,1],[svc,0,.831]]
 let pts=[]
 for(let [c,a,b] of seq){
  let count=Math.ceil(c.getLength()*(b-a)*23)
  for(let j=pts.length?1:0;j<=count;j++)pts.push(c.getPointAt(a+(b-a)*j/count))
 }
 let axis=pts[1].clone().sub(pts[0]).normalize()
 let hub=pts[0].clone().addScaledVector(axis,-.105).add(V(0,0,.196))
 let curve=path([hub,pts[0].clone().addScaledVector(axis,-.058).add(V(0,0,.123)),...pts])
 let radius=cvp?.022:cvc?.039:.029
 let name='Catetere · '+accessCatalog[3][n]
 tube(name,curve,radius,0xffbb33,Math.max(34,pts.length*2))
 let tip=pts.at(-1),dir=curve.getTangentAt(1)
 seat(mesh(new T.TorusGeometry(radius*.82,radius*.21,8,24),0xffe6a2,name),tip,dir,Z)
 let sky=seat(mesh(new T.TorusGeometry(.102,.009,8,48),0x51ffcd,'Indicatore della punta'),tip,Z,Z)
 sky.material.emissive.setHex(0x0f7458)
 const fitting='Raccordo esterno · schema'
 function collar(pos,r,h,col){
  seat(mesh(new T.CylinderGeometry(r*.89,r,h,18),col,fitting),hub.clone().addScaledVector(axis,-pos),axis)
 }
 collar(.053,.056,.11,0xf7edd9);collar(.115,.071,.025,0x71d2db)
 collar(.159,.056,.072,0xb5cdda);collar(.212,.064,.043,0x2ba6ae)
 let wing=seat(mesh(new T.BoxGeometry(.265,.101,.027),0x7ec4c6,fitting),hub.clone().addScaledVector(axis,-.049).add(V(0,0,-.045)),axis)
 wing.material.roughness=.29
 let marker=ball('Tracciante del percorso',0xffffff,0,0,0,.032)
 marker.material.emissive.setHex(0xabab94)
 function frame(t){
  let f=(t/4)%1
  curve.getPointAt(f,marker.position)
  marker.scale.setScalar((radius+.016)*Math.min(1,f*12,(1-f)*12))
  sky.scale.setScalar(1+.061*sin(t*4.5))
 }
 frame(0);motions.push(frame)
 if(cam&&ctrl){
  function aim(at,distance){
   ctrl.target.copy(at);cam.position.copy(at).add(V(0,.04,distance));ctrl.update()
  }
  const wide=()=>aim(V(0,0,0),Math.max(8,8.35/cam.aspect))
  wide()
  button(actions,'Punta',()=>aim(tip,3.05))
  button(actions,'Raccordo',()=>aim(hub,3.05))
  button(actions,'Intero',wide)
 }
 if(!procedureMode)el(actions,'p',['Avambraccio · punta periferica','Braccio · punta centrale','Braccio · punta periferica','Collo · punta centrale'][n])
}

