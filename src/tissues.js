import * as T from 'three'

const ref=(num,title,slug)=>['OpenStax · Anatomy and Physiology 2e · §'+num+' '+title+' · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/'+slug]
export const tissueCatalog={
 skin:['Cute e annessi','Cute','pelle epidermide derma ipoderma adipocita cheratinocita melanocita follicolo pilifero sudoripara sebacea recettori',['Cute sottile','Cellule epidermiche'],[
 ['Dalla superficie in profondità','La cute comprende epidermide e derma. Sotto il derma si trova l’ipoderma, ricco di tessuto adiposo. Confronta la superficie ondulata del derma papillare con il connettivo più profondo del derma reticolare.'],
 ['Ghiandole e peli','Il sebo lubrifica pelo e cute. Segui il breve dotto della ghiandola sebacea verso il follicolo. La ghiandola eccrina ha una porzione secernente avvolta a gomitolo e un dotto che sbocca con un poro sulla superficie.'],
 ['Cellule e barriera','L’epidermide è un epitelio pavimentoso stratificato cheratinizzato privo di vasi. I cheratinociti dallo strato basale maturano attraverso spinoso e granuloso, fino ai corneociti appiattiti privi di nucleo. I melanociti trasferiscono pigmento ai cheratinociti vicini.'],
 ['Limiti','Cute sottile con pelo. Lo strato lucido si osserva nella cute spessa del palmo e della pianta. Gli annessi sono esposti sul piano di dissezione. Cellule rappresentative, numero di file ridotto, spessori e colori illustrativi, nessuna scala metrica.']
 ],[ref('5.1','Layers of the Skin','5-1-layers-of-the-skin'),ref('5.2','Accessory Structures of the Skin','5-2-accessory-structures-of-the-skin')]],
 bone:['Osso lungo e osteone','Scheletro','tessuto osseo spugnoso corticale midollo periostio trabecole osteocita canale havers osteone endostio lamelle',['Estremità e diafisi','Osteone'],[
 ['Estremità di un osso lungo','L’epifisi contiene trabecole di osso spugnoso. La corticale compatta si ispessisce lungo la diafisi e delimita la cavità midollare. La cartilagine articolare riveste la superficie che partecipa all’articolazione.'],
 ['Membrane e midollo','Il periostio avvolge esternamente l’osso salvo le superfici articolari. L’endostio riveste la cavità midollare. L’esempio mostra midollo rosso tra le trabecole e midollo giallo nella diafisi. Distribuzione e composizione cambiano con l’età e la sede.'],
 ['Osteone','Nell’osso compatto le lamelle concentriche circondano il canale centrale di Havers con vasi e nervi. Gli osteociti occupano lacune e inviano prolungamenti nei canalicoli che collegano le lacune tra loro e al canale centrale.'],
 ['Limiti','Sezione longitudinale parziale di osso lungo adulto. La rete trabecolare è illustrativa. L’osteone è ingrandito separatamente, con un settore rimosso e pochi osteociti in evidenza. Proporzioni e colori sono didattici.']
 ],[ref('6.3','Bone Structure','6-3-bone-structure')]]
}

export function tissues({mesh,k,n}){
 const {sin,cos,PI,pow,sign,abs}=Math,tau=2*PI,V=(...a)=>new T.Vector3(...a)
 // Merge components of the same anatomical structure to keep the number of draw calls low.
 let bins=new Map(),seed=901
 function rand(){seed=seed*16807%2147483647;return seed/2147483647}
 function add(name,color,g){
  let key=name+color,bin=bins.get(key)
  if(!bin){bin={name,color,p:[],ix:[]};bins.set(key,bin)}
  let j=bin.p.length/3
  for(let x of g.attributes.position.array)bin.p.push(x)
  for(let i of g.index.array)bin.ix.push(i+j)
  g.dispose()
 }
 function bulb(name,c,x,y,z,w,h,d,angle=0,square=false){
  let g=new T.SphereGeometry(1,12,8),p=g.attributes.position
  if(square)for(let i=0;i<p.array.length;i++)p.array[i]=sign(p.array[i])*pow(abs(p.array[i]),.66)
  add(name,c,g.scale(w,h,d).rotateZ(angle).translate(x,y,z))
 }
 function tube(name,c,r,ps,res=18){
  const curve=new T.CatmullRomCurve3(ps.map(a=>V(...a)))
  add(name,c,new T.TubeGeometry(curve,res,r,7,false))
 }
 function grid(name,c,nx,ny,f){
  let p=[],ix=[]
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   p.push(...f(i/nx,j/ny))
   let a=j*(nx+1)+i
   if(i<nx&&j<ny)ix.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)
  }
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);add(name,c,g)
 }
 function slab(name,c,bottom,top){
  const x=u=>4.15*(u-.5),z=v=>1.15*v-.94
  for(let f of [bottom,top])grid(name,c,108,8,(u,v)=>[x(u),f(x(u),z(v)),z(v)])
  for(let h of [0,1]){
   grid(name,c,108,1,(u,v)=>[x(u),(v?top:bottom)(x(u),z(h)),z(h)])
   grid(name,c,8,1,(u,v)=>[x(h),(v?top:bottom)(x(h),z(u)),z(u)])
  }
 }
 if(k==='skin'&&!n){
  let surface=(x,z)=>1.08+.023*sin(5*x+z)+.009*cos(16*x+4*z)
  let junction=(x,z)=>.79+.085*cos(12*x+z*2)+.018*sin(19*x)
  let border=x=>.51+.032*cos(6*x),lower=x=>-.78+.052*cos(5*x)
  slab('Strato corneo',0xe8b58c,surface,(x,z)=>surface(x,z)+.06)
  slab('Epidermide vitale',0xb86556,junction,surface)
  slab('Derma papillare',0xe8a18e,border,junction)
  slab('Derma reticolare',0xcd8075,lower,border)
  slab('Ipoderma',0xd69653,()=>-1.42,lower)
  for(let i=0;i<15;i++)for(let j=0;j<3;j++)
   bulb('Lobuli adiposi',j%2?0xf9bd57:0xffcf70,-1.92+i*.274+(j%2)*.08,-1.29+j*.215+.04*rand(),.22,.13+.06*rand(),.11+.06*rand(),.12+.05*rand(),rand()-.5)
  for(let i=0;i<38;i++){
   let x=rand()*3.58-2,y=rand()*1.08-.68
   tube('Fibre connettivali',0xecaa94,.009,[[x,y,.218],[x+.16,y+.052,.225],[x+.34,y-.022,.224],[x+.44,y+.045,.219]],8)
  }
  const a=0xb13440,b=0x456fa0,nerve=0xffdb76
  for(let j=0;j<2;j++){
   let y=-.74-j*.125
   tube(j?'Vena':'Arteria',j?b:a,.048,[[-2,y,.41],[-1.28,y+.06,.4],[-.42,y-.035,.4],[.59,y+.018,.42],[2,y,.41]],40)
   for(let x of [-1.57,.026,1.56]){
    let u=x+.074*(j?1:-1)
    tube(j?'Venula':'Arteriola',j?b:a,.023,[[u,y,.4],[u-.097,-.31,.32],[u+.09,.02,.34],[u,.39,.31],[u,.55,.31]])
    tube('Ansa capillare nel derma',j?b:a,.014,[[u,.55,.31],[u,.68,.3],[x+(u-x)*.46,.762,.28],[x,.774,.28]])
   }
  }
  let follicle=[[-.61,-.58,.32],[-.75,-.12,.32],[-1.06,.53,.32],[-1.24,1.11,.32]]
  tube('Follicolo pilifero',0x943e46,.154,follicle)
  bulb('Bulbo pilifero',0xa9474d,-.61,-.58,.33,.204,.235,.18)
  bulb('Papilla del pelo',0xf3b995,-.59,-.674,.44,.085,.12,.064)
  tube('Radice del pelo',0x4e2921,.066,follicle.map(([x,y])=>[x,y,.444]))
  tube('Fusto del pelo',0x4e2921,.054,[[-1.24,1.1,.444],[-1.33,1.47,.45],[-1.52,1.79,.45]])
  bulb('Muscolo erettore del pelo',0xb33e38,-.55,.286,.31,.069,.535,.072,-.54)
  tube('Ghiandola sebacea',0xf2bd79,.048,[[-.75,.59,.37],[-.93,.7,.39],[-1.15,.78,.397]])
  for(let j=0;j<7;j++)bulb('Ghiandola sebacea',0xffcc88,-.75+.123*sin(j*2.39),.574+.118*cos(j*2.39),.39+rand()*.082,.118,.098,.086)
  let coil=Array.from({length:104},(_,i)=>{let t=i/103*tau*5;return [.769+.198*cos(t)+.064*cos(3.2*t),-.398+.17*sin(t)+.073*sin(3.2*t),.439+.122*cos(2*t)]})
  tube('Ghiandola sudoripara eccrina',0x96587c,.046,coil,178)
  tube('Dotto eccrino',0xc47a9d,.041,[coil.at(-1),[.868,-.006,.39],[.78,.41,.38],[.81,.78,.37],[.77,.947,.29],[.85,1.15,.085]])
  bulb('Poro sudoriparo',0x803744,.85,1.129,.085,.058,.032,.058)
  tube('Fibra nervosa',nerve,.026,[[-2.05,-1.25,.48],[-.8,-1.13,.45],[.394,-1.18,.42],[1.23,-1,.49],[1.69,-.61,.48]])
  for(let j=0;j<6;j++)bulb('Corpuscolo lamellare di Pacini',j%2?0xe0a14b:0xffe29b,1.75,-.43,.41+j*.032,.191-j*.027,.309-j*.04,.082,-.34)
  tube('Fibra nervosa',nerve,.018,[[-.83,-1.14,.44],[-1.11,-.44,.4],[-1.02,-.26,.396],[-.86,-.18,.47]])
  for(let i=0;i<4;i++)tube('Terminazioni nervose',nerve,.011,[[-.86,-.18,.47],[-.817,-.084+.044*i,.475],[-.91,.042+i*.072,.465]])
 }
 if(k==='skin'&&n===1){
  let wave=x=>.129*sin(x*3.1)
  slab('Derma papillare',0xcf7969,()=>-1.69,x=>-1.26+wave(x))
  slab('Membrana basale',0xffc991,x=>-1.26+wave(x),x=>-1.21+wave(x))
  let y=-1.21
  for(let j=0;j<11;j++){
   let type=j<1?0:j<5?1:j<7?2:3,h=[.415,.354,.204,.146][type],num=[13,10,8,7][type],w=4.15/num
   let label=['Strato basale','Strato spinoso','Strato granuloso','Strato corneo'][type],col=[0xb95a65,0xe68880,0xb35e79,0xf5c49e][type]
   for(let i=0;i<num;i++)for(let f=0;f<3;f++){
    let x=(i+.5)*w-2.075+.013*sin(j+i),cy=y+h*.5+wave(x)*(1-j*.088),z=.376-.43*f,mel=j===0&&i===4&&f===0
    bulb(mel?'Melanocita':label,mel?0x844033:col,x,cy,z,w*.499,h*.49,.222,.08*cos(i),true)
    if(type<3&&f===0)bulb('Nucleo',0x582e58,x,cy,z+.19,.075,h*.203,.047)
    if(type===2&&f===0)for(let r=0;r<8;r++)bulb('Granuli di cheratoialina',0x603669,x+(rand()-.5)*.37,cy+(rand()-.5)*.116,z+.216,.015,.012,.014)
    if(mel)for(let r=-1;r<2;r++)tube('Melanocita',0x844033,.024,[[x,cy,.57],[x+.23*r,cy+.215,.59],[x+.5*r,cy+.39,.59],[x+.56*r,cy+.53,.592]])
   }
   y+=h
  }
 }
 if(k!=='bone'&&k!=='skin')return
 // Closed annular sector with a longitudinal window facing the viewer.
 function shell(name,c,lo,hi,r1,r2,gap,detail=32){
  const pos=(u,v,r)=>{let a=gap+(tau-gap*2)*u;return [sin(a)*r(v),lo+(hi-lo)*v,cos(a)*r(v)]}
  for(let r of [r1,r2])grid(name,c,48,detail,(u,v)=>pos(u,v,r))
  for(let side of [0,1]){
   grid(name,c,48,1,(u,v)=>pos(u,side,v?r2:r1))
   grid(name,c,1,detail,(u,v)=>pos(side,v,u?r2:r1))
  }
 }
 if(k==='bone'&&n===0){
  let radius=t=>.529+.62*T.MathUtils.smoothstep(t,.43,.814)-.574*T.MathUtils.smoothstep(t,.862,1)
  let inner=t=>radius(t)-.208+.104*T.MathUtils.smoothstep(t,.46,.726)
  shell('Corticale compatta',0xf2ddb4,-1.76,1.54,inner,radius,1.44)
  shell('Periostio',0xdfaa8d,-1.76,1.119,t=>radius(t*.8724),t=>radius(t*.8724)+.036,1.44)
  shell('Cartilagine articolare',0xa5d6e0,1.119,1.54,t=>radius(.8724+.1276*t),t=>radius(.8724+.1276*t)+.079,1.44)
  bulb('Cartilagine articolare',0xa5d6e0,0,1.54,-.055,.665,.149,.596)
  shell('Endostio',0xd98966,-1.76,-.07,t=>inner(t*.512)-.028,t=>inner(t*.512),1.44)
  shell('Midollo giallo',0xe8a83c,-1.76,-.07,()=>.001,t=>inner(t*.512)-.028,1.44)
  shell('Midollo rosso',0xa9403a,-.07,1.54,()=>.001,t=>inner(.512+.488*t),1.54)
  const prev=[]
  for(let j=0;j<11;j++){
   let row=[],y=-.14+.154*j,r=inner((y+1.76)/3.3),num=Math.max(3,Math.floor(r*10))
   for(let i=0;i<=num;i++){
    let x=2*r*(i/num-.5),p=[x+.061*(rand()-.5),y+.08*(rand()-.5),.024+rand()*.089]
    let link=q=>tube('Trabecole di osso spugnoso',0xf2cc98,.017+.024*rand(),[q,p],2)
    if(i>0&&rand()>.21)link(row[i-1])
    if(j){
     let near=prev[j-1].slice().sort((a,b)=>abs(a[0]-x)-abs(b[0]-x))
     link(near[0]);if(rand()>.26)link(near[1])
    }
    row.push(p)
   }
   prev.push(row)
  }
  tube('Arteria nutritizia',0xc94239,.038,[[-1.15,-1.26,.053],[-.57,-1.125,.034],[-.14,-.94,.035],[-.03,-.671,.05],[0,-.07,.05]])
  tube('Arteria nutritizia',0xc94239,.022,[[-.14,-.94,.035],[-.075,-1.24,.043],[.018,-1.76,.045]])
 }
 if(k==='bone'&&n===1){
  // Orient the osteon obliquely to expose the transverse face and the canal.
  for(let j=0;j<7;j++){
   let r=.34+.169*j
   shell('Lamelle concentriche',j%2?0xe6bc89:0xf2d6ae,-1.05,1.05-j*.056,()=>r,()=>r+.166,.684,2)
   if(j===0)continue
   let count=6+j
   for(let i=0;i<count;i++){
    let angle=.845+(tau-1.69)*i/(count-1),y=1.05-j*.056
    const loc=(r,a)=>[r*sin(a),y+.018,r*cos(a)]
    let [x,cy,z]=loc(r,angle)
    add('Lacune',0x743c31,new T.SphereGeometry(1,10,6).scale(.077,.024,.038).rotateY(angle).translate(x,cy,z))
    add('Osteociti',0x492942,new T.SphereGeometry(1,10,6).scale(.051,.022,.026).rotateY(angle).translate(x,cy+.014,z))
    for(let d of [-1,0,1])tube('Canalicoli',0x8e5140,.0055,[[x,cy+.01,z],[...loc(r-.07,angle+.052*d)].map((a,i)=>i===1?a+.064:a),[...loc(r-(j===1?.172:.156),angle+.092*d)].map((a,i)=>i===1?a+.066:a)],5)
   }
  }
  shell('Parete del canale di Havers',0xc88361,-1.05,1.05,()=>.31,()=>.34,.684,2)
  for(let [x,z,r,c,title] of [[-.122,.015,.082,0xc5393c,'Arteriola'],[.092,-.041,.103,0x446997,'Venula'],[.033,.147,.036,0xe8aa4f,'Fibra nervosa']]){
   tube(title,c,r,[[x,-1.38,z],[x+.03,-.47,z],[x,.4,z],[x,1.32,z]])
  }
 }
 for(let {name,color,p,ix} of bins.values()){
  let g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals()
  if(k==='bone'&&n===1)g.rotateX(.722).rotateY(-.16)
  let m=mesh(g,color,name);m.material.roughness=.69
 }
}

