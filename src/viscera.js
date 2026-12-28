import * as T from 'three'

const book='https://openstax.org/books/anatomy-and-physiology-2e/pages/'
export const visceraCatalog={
 stomach:['Stomaco in sezione','Stomach','gastrico stomaco cardias fondo corpo antro canale piloro sfintere duodeno pliche gastriche fossette ghiandole',['Cavità e pliche','Parete gastrica'],[
 ['Dal cardias al duodeno','Nella vista iniziale osservi lo stomaco da davanti. Segui l’esofago fino al cardias. Il fondo si solleva a cupola sul lato sinistro della persona. Il corpo continua nell’antro, poi nel canale pilorico. Lo sfintere pilorico regola lo svuotamento nel duodeno.'],
 ['Pliche e distensione','Nello stomaco poco disteso, mucosa e sottomucosa formano le pliche gastriche. Con la distensione le pliche si appianano. Il modello ne illustra un possibile andamento.'],
 ['Dal lume alla sierosa','Nella parete ingrandita il lume è in alto. Le fossette si continuano nelle ghiandole della mucosa. Più in profondità trovi sottomucosa e muscolatura liscia con fibre oblique interne, circolari medie e longitudinali esterne, poi la sierosa.'],
 ['Limiti','Sezione anteriore e dettaglio didattico del corpo gastrico a ingrandimenti diversi. Le fibre indicano gli orientamenti prevalenti. Densità delle ghiandole, spessori e pliche sono schematici.']
 ],[['OpenStax · Anatomy and Physiology 2e · 2022 · §23.4 The Stomach',book+'23-4-the-stomach'],['OpenStax · Anatomy and Physiology 2e · 2022 · §23.1 Overview of the Digestive System',book+'23-1-overview-of-the-digestive-system']]],
 liver:['Fegato in sezione','Liver','epatico fegato colecisti cistifellea vena porta arteria epatica lobulo epatociti sinusoidi triade portale bile coledoco',['Vasi e vie biliari','Lobulo epatico'],[
 ['Tre reti da seguire','In questa sezione anteriore, la vena porta in viola e l’arteria epatica in rosso portano sangue al fegato. Le vene epatiche in blu lo convogliano verso la vena cava inferiore. I dotti biliari sono verdi.'],
 ['Percorso della bile','I dotti epatici destro e sinistro confluiscono nel dotto epatico comune. La sua unione con il dotto cistico della colecisti dà origine al coledoco.'],
 ['Triade portale','Nel lobulo classico, cerca in periferia una diramazione della vena porta, una dell’arteria epatica e un piccolo dotto biliare. Le lamine di epatociti si dispongono intorno alla vena centrale.'],
 ['Direzioni opposte','Segui i traccianti rossi nei sinusoidi verso la vena centrale. La bile, in verde, scorre nei canalicoli tra epatociti verso i duttuli periferici.'],
 ['Limiti','I rami principali sono separati per leggibilità. Non sono rappresentati tutti i segmenti o le varianti vascolari. Il lobulo è idealizzato e ingrandito senza scala metrica. Tempi e dimensioni dei traccianti sono illustrativi.']
 ],[['OpenStax · Anatomy and Physiology 2e · 2022 · §23.6 Accessory Organs in Digestion',book+'23-6-accessory-organs-in-digestion-the-liver-pancreas-and-gallbladder']]]
}

export function viscera({mesh,ball,motions,k,n}){
 const {sin,cos,PI,exp,sqrt,pow}=Math,tau=PI*2
 const v=(x,y,z=0)=>new T.Vector3(x,y,z),curve=a=>new T.CatmullRomCurve3(a.map(p=>Array.isArray(p)?v(...p):p))
 function sheet(name,col,nx,ny,fn){
  const pos=[],idx=[],rgb=[],g=new T.BufferGeometry(),C=new T.Color(col)
  for(let i=0;i<=nx;i++)for(let j=0;j<=ny;j++){
   let [p,b=1]=fn(i/nx,j/ny)
   pos.push(p.x,p.y,p.z);rgb.push(b*C.r,b*C.g,b*C.b)
   let a=i*(ny+1)+j
   if(i*j)idx.push(a-ny-2,a-1,a,a-ny-2,a,a-ny-1)
  }
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
  g.setIndex(idx);g.computeVertexNormals()
  let m=mesh(g,0xffffff,name);m.material.vertexColors=true;m.material.roughness=.45
  return m
 }
 function line(name,col,r,path){
  let c=curve(path)
  mesh(new T.TubeGeometry(c,Math.max(8,path.length*4),r,9),col,name)
  return c
 }
 if(k==='stomach'&&!n){
  // Paired boundaries from the lower oesophagus to the proximal duodenum.
  const A=curve([[-.16,1.82,-.1],[-.15,1.42,-.07],[-.11,1.02],[-.045,.84],[.055,.61],[.105,.4],[.095,.19],[.04,.01],[-.12,-.14],[-.36,-.21],[-.63,-.18],[-.94,-.09],[-1.16,-.05],[-1.36,-.04],[-1.63,-.05,-.07],[-1.9,-.24,-.14],[-2.06,-.73,-.24],[-1.99,-1.23,-.27]]),
        B=curve([[.21,1.82,-.1],[.22,1.42,-.07],[.265,1.02],[.57,1.42],[1.08,1.56],[1.61,1.3],[1.95,.68],[1.92,-.13],[1.57,-.95],[.81,-1.47],[-.1,-1.52],[-.82,-1.05],[-1.19,-.63],[-1.35,-.53],[-1.53,-.51,-.07],[-1.62,-.63,-.14],[-1.65,-.84,-.24],[-1.6,-1.21,-.27]])
  const sections=[[0,1.8,'Esofago'],[1.8,2.52,'Cardias'],[2.52,5.75,'Fondo gastrico'],[5.75,9.6,'Corpo gastrico'],[9.6,11.75,'Antro pilorico'],[11.75,12.67,'Canale pilorico'],[12.67,13.28,'Sfintere pilorico'],[13.28,17,'Duodeno']]
  const point=(s,a,h)=>{
   let lo=A.getPoint(s/17),hi=B.getPoint(s/17),r=lo.distanceTo(hi)*.5
   let t=hi.sub(lo).normalize(),mid=lo.addScaledVector(t,r)
   let wave=sin(a*18+1.6*sin(s*1.63+a*5)+.52*cos(3*s+a*7))
   let ridges=pow(.5+.5*wave,1.54)*(.77+.21*cos(s*3-a*5))
   let pyl=exp(-(((s-13)/.37)**2))
   let gastric=T.MathUtils.smoothstep(s,1.7,3)*(1-T.MathUtils.smoothstep(s,11.35,12.8))
   let fold=gastric*.109*ridges+.013*(1-gastric)*(.5+.5*cos(s*19))
   let d=h*(.042+.034*gastric+.112*pyl+fold),depth=Math.min(.87,r*.97)
   let p=mid.addScaledVector(t,(r-d)*cos(a));p.z+=(depth-d)*sin(a)
   return [p,.99+h*gastric*(.27*ridges-.21)+.032*sin(s*17+10*a)*sin(72*a)+.027*sin(s*49+a*15)]
  }
  for(let [start,end,name] of sections){
   let samples=Math.ceil((end-start)*14)
   for(let h of [0,1])sheet(name,h?(start>13?0xe1a076:0xc86159):0xe29680,samples,h?102:44,(u,w)=>point(start+(end-start)*u,2.29+w*(tau-1.44),h))
   for(let a of [2.29,2.29+tau-1.44])for(let [f,l,c] of [[0,.4,0xa94940],[.4,.62,0xf6c694],[.62,1,0xdf7965]])sheet(name,c,samples,2,(u,w)=>point(start+(end-start)*u,a,f+(l-f)*w))
  }
  for(let s of [0,17])sheet(s?'Duodeno':'Esofago',0xe8a677,58,2,(u,w)=>point(s,2.29+u*(tau-1.44),w))
  return
 }
 if(k==='stomach'){
  const block=(name,col,y,h)=>mesh(new T.BoxGeometry(4,h,1.55),col,name,0,y,0)
  block('Sierosa',0xeab991,-1.33,.09)
  for(let [title,y,c,angle] of [['Muscoli longitudinali',-1.14,0xb95754,0],['Muscoli circolari',-.825,0x923436,PI/2],['Muscoli obliqui',-.51,0xbd5047,.63]]){
   block(title,c,y,.31)
   for(let i=-16;i<=16;i++){
    let mid=i*.139
    let x
    if(angle===0){
     if(Math.abs(i)>1)continue
     line(title,0xea8b79,.017,[[-2,y+i*.085,.781],[0,y+i*.085,.78],[2,y+i*.085,.78]])
    }else if(Math.abs(mid)<1.9){
     x=angle>1?0:.132/Math.tan(angle)
     if(Math.abs(mid)+x<=2)line(title,0xe68b7c,.026,[[mid-x,y-.132,.78],[mid,y,.78],[mid+x,y+.132,.78]])
    }
   }
  }
  block('Sottomucosa',0xe6a375,-.15,.41)
  block('Muscolaris mucosae',0x9e4443,.092,.075)
  let vessels=Array.from({length:31},(_,i)=>[-1.99+i*.133,-.15+.04*sin(.5*i),.79])
  line('Vasi sottomucosi',0x9b3442,.036,vessels)
  for(let i=3;i<30;i+=5){let [x,y,z]=vessels[i];line('Vasi sottomucosi',0xa8454c,.018,[[x,y,z],[x+.09,y+.09,z],[x+.3,.07,z]])}
  mesh(new T.BoxGeometry(4,1.17,1.36),0xdc8b78,'Mucosa gastrica',0,.713,-.095)
  sheet('Fossette gastriche',0xfaab90,144,72,(u,w)=>{
   let d=exp(-7.3*(sin(PI*(u*9-.5))**2+sin(PI*(w*4-.5))**2))
   return [v(4*u-2,1.4-d*.25,.78-1.56*w),1-.76*d]
  })
  for(let i=0;i<9;i++){
   let x=(i+.5)*4/9-2
   line('Fossette gastriche',0xab4c47,.075,[[x,1.32,.605],[x,1.19,.67],[x,1.01,.71]])
   for(let side of [-1,1]){
    let path=Array.from({length:12},(_,j)=>[x+side*(.04+.06*Math.min(1,j/3))+.022*sin(j*1.16+i),1.04-j*.072,.71+.018*cos(j+i)])
    line('Ghiandole gastriche',0xf3b995,.081,path)
    ball('Ghiandole gastriche',0xf3b995,...path.at(-1),.081)
   }
  }
  return
 }
 const port=0x73569c,artery=0xe14f3d,bile=0x83a948,vein=0x397ca9
 if(!n){
  const front=curve([[-2.24,-.32],[-2.03,.92],[-1.46,1.39],[-.68,1.55],[.13,1.41],[1.32,1.13],[2.28,.63]])
  const bottom=curve([[-2.24,-.32],[-1.99,-.92],[-1.46,-1.15],[-.68,-.93],[.13,-.56],[1.32,.12],[2.28,.63]])
  function shell(u,w){
   let p=front.getPoint(u),q=bottom.getPoint(u)
   let m=p.lerp(q,(1-cos(w))*.5)
   m.z=-.22-.92*pow(sin(u*PI),.64)*sin(w)
   return [m,.96+.08*sin(41*u+sin(7*w))*sin(22*w)+.035*sin(u*118)*cos(w*54)]
  }
  sheet('Parenchima epatico',0x984135,100,64,(u,w)=>shell(u,w*PI))
  sheet('Superficie di sezione',0xb85d4d,120,54,(u,w)=>{
   let [p,b]=shell(u,PI*w);p.z=-.22;return [p,b*.85+.09*sin(u*341)*cos(w*127)]
  })
  line('Vena cava inferiore',vein,.139,[[-.14,-1.25,-.53],[-.14,.91,-.45],[-.14,1.83,-.35]])
  for(let [x,y] of [[-1.91,-.25],[-1.57,.98],[.02,.16],[1.78,.65]]){
   const a=[x*.48,.86+.18*y,-.074]
   line('Vene epatiche',vein,.077,[[x,y,-.09],a,[-.14,1.29,-.13],[-.14,1.58,-.38]])
   line('Vene epatiche',vein,.04,[a,[x*.67,.83,-.07],[x*.75,.47,-.07]])
  }
  for(let [name,col,r,dx,z] of [['Vena porta',port,.097,-.15,.15],['Arteria epatica',artery,.051,.035,.28],['Dotto epatico comune',bile,.053,.21,.38]]){
   let root=[dx,-.27,z]
   line(name,col,r,[[dx,name==='Dotto epatico comune'?-.99:-1.55,z],[dx-.06,-.62,z+.02],root])
   for(let s of [-1,1]){
    let title=col===bile?s<0?'Dotto epatico destro':'Dotto epatico sinistro':name
    let route=[root,[s*.46,.02+dx,z],[s*1.03,.17+dx,z],[s*1.7,.45+dx,z-.08]]
    line(title,col,.71*r,route)
    for(let i=1;i<=2;i++){
     let [x,y]=route[i]
     line(title,col,r*.45,[route[i],[x+.13*s,y+.37,z],[x+.34*s,.93+dx*.44,z-.12]])
     if(s<0)line(title,col,r*.46,[route[i],[x-.2,y-.27,z],[x-.53,-.56+dx,z-.04]])
    }
   }
  }
  line('Coledoco',bile,.056,[[.21,-.99,.38],[.13,-1.2,.37],[.02,-1.72,.29]])
  line('Dotto cistico',bile,.047,[[-.75,-.74,.56],[-.61,-.58,.58],[-.41,-.73,.54],[-.17,-.76,.49],[.21,-.99,.38]])
  sheet('Colecisti',0x699141,32,28,(u,w)=>{
   let r=.29*pow(sin(PI*u),.47)*(1.36-u)
   return [v(-1.22+.5*u+r*cos(tau*w),-1.58+.9*u+.4*r*cos(tau*w),.56+r*sin(tau*w))]
  })
  return
 }
 const rad=(a,r,z)=>v(cos(a)*r,sin(a)*r,z)
 const body=mesh(new T.CylinderGeometry(1.98,1.98,.52,6),0x914853,'Lobulo epatico',0,0,-.27)
 body.rotation.x=PI/2;body.rotation.y=PI/6
 function vessel(name,col,c,r){
  let m=mesh(new T.CylinderGeometry(r,r,1,22,1,true),col,name,c.x,c.y,-.06)
  m.rotation.x=PI/2
  let rim=mesh(new T.TorusGeometry(r,.018,6,24),col,name,c.x,c.y,.44)
  let disc=mesh(new T.CircleGeometry(r,24),0x672c42,name,c.x,c.y,.29)
 }
 vessel('Vena centrale',vein,v(0,0),.198)
 function tracer(path,name,color,phase){
  let o=ball(name,color,0,0,0,.041)
  let move=t=>{path.getPointAt((1+phase+t*.22)%1,o.position);o.position.z+=.039}
  move(0);motions.push(move)
 }
 for(let i=0;i<6;i++){
  let a=i*PI/3
  let pv=rad(a,1.72,.23),art=rad(a+.106,1.68,.22),duct=rad(a-.102,1.69,.2)
  vessel('Ramo portale',port,pv,.092);vessel('Ramo arterioso',artery,art,.053);vessel('Duttulo biliare',bile,duct,.053)
  let start=rad(a,1.39,.24)
  line('Ramo portale',port,.066,[pv,rad(a,1.53,.22),start])
  line('Ramo arterioso',artery,.036,[art,rad(a+.08,1.5,.23),start])
  for(let j=-1;j<2;j++){
   let b=a+j*.327
   let path=line('Sinusoidi epatici',0x97344c,.041,[start,rad(a+j*.19,1.22,.21),rad(b,.92,.19),rad(b+.05,.63,.18),rad(b,.18,.19)])
   tracer(path,'Sangue verso la vena centrale',0xff7c72,(i+j+2)*.21)
   for(let l=0;l<6;l++){
    let t=.36+l*.193,angle=b+.157
    let o=ball('Epatociti',l%2?0xe29d79:0xe9a484,...rad(angle,t,.102).toArray(),.12,t*.132,.12)
    o.rotation.z=angle
    ball('Nuclei degli epatociti',0x744967,...rad(angle+.05,t,.215).toArray(),.031)
   }
  }
  for(let sign of [-1,1]){
   let path=line('Canalicoli biliari',bile,.019,[rad(a+.15*sign,.41,.224),rad(a+.15*sign,.99,.239),rad(a+.135*sign,1.38,.235),duct])
   tracer(path,'Bile verso la periferia',0xdcf464,.33*i+.1*sign)
  }
 }
}

