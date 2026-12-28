import * as T from 'three'
const niddk='https://www.niddk.nih.gov/health-information/diabetes/overview/preventing-problems/'
const paper=id=>'https://pmc.ncbi.nlm.nih.gov/articles/PMC'+id+'/'
const kidney=['NIDDK · Diabetic Kidney Disease',niddk+'diabetic-kidney-disease']
const nerve=['NIDDK · Peripheral Neuropathy',niddk+'nerve-damage-diabetic-neuropathies/peripheral-neuropathy']
export const newCards=[
 ['Malattia renale diabetica','Urinario','Kidney.r','Il diabete può danneggiare progressivamente i reni. La funzione può ridursi anche in assenza di sintomi evidenti.','Albuminuria e filtrato glomerulare stimato forniscono informazioni complementari.',...kidney,'nefropatia diabetica glomerulopatia diabete rene albumina eGFR'],
 ['Polineuropatia diabetica distale','Nervoso','Nervoso','Un danno dei nervi periferici associato al diabete può causare dolore, formicolio o ridotta sensibilità, spesso a entrambi i piedi.','Una lesione può passare inosservata se manca la sensibilità protettiva. È importante osservare la cute dei piedi.',...nerve,'neuropatia diabetica diabete fibre nervose piede diabetico']
]
export const complications={
 retinaD:['Retinopatia diabetica',null,'retina diabete microaneurismi edema maculare proliferante fondo oculare',['Retina di riferimento','Non proliferante','Edema maculare','Proliferante'],[
 ['Orientamento','Vista dal vitreo. Il disco ottico chiaro è a sinistra dello schermo, la macula più scura a destra. Tocca i reperti per leggerne il significato. Ricostruzione illustrativa del polo posteriore, fuori scala.'],
 ['Danno microvascolare','Alterazioni dei capillari possono causare microaneurismi, emorragie e fuoriuscita di liquido. I depositi lipidici residui sono detti essudati duri. Le aree non perfuse possono contribuire alla formazione di neovasi.'],
 ['Due fenomeni distinti','L’edema maculare può comparire in diversi stadi e compromettere la visione centrale. La forma proliferante si distingue per la comparsa di neovasi fragili che possono sanguinare nel vitreo. Le alternative nel menu non sono una sequenza obbligata.'],
 ['Studio clinico','All’inizio possono mancare sintomi. L’esame del fondo oculare valuta la retina. La tomografia a coerenza ottica permette di studiare l’ispessimento e il liquido intraretinico. Le scene non sono fotografie o scansioni OCT.']
 ],[['National Eye Institute · Diabetic Retinopathy','https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/diabetic-retinopathy'],['StatPearls · Diabetic Retinopathy','https://www.ncbi.nlm.nih.gov/books/NBK560805/'],['Diabetic retinopathy for the non-ophthalmologist',paper(8966825)]]],
 kidneyD:['Malattia renale diabetica','Kidney.r',newCards[0][7],['Barriera di riferimento','Membrana ispessita','Danno podocitario'],[
 ['Come leggere la sezione','In alto il sangue, sotto l’endotelio fenestrato la membrana basale, poi i pedicelli dei podociti verso lo spazio urinario. Ruota il frammento di parete capillare per distinguere i piani. Le dimensioni sono accentuate.'],
 ['Danno glomerulare','L’ispessimento della membrana basale e l’espansione del mesangio sono alterazioni della glomerulopatia diabetica. Qui è rappresentata la parete, non il mesangio. Il danno dei podociti può appiattire e allargare i pedicelli.'],
 ['Albumina e filtrazione','La barriera di riferimento limita fortemente il passaggio dell’albumina. Un danno della barriera può aumentarne la perdita urinaria. L’animazione mostra un esito possibile. Lo spessore da solo non predice la perdita.'],
 ['Valutazione','Si studiano insieme il rapporto albumina/creatinina nelle urine e il filtrato glomerulare stimato nel sangue, tenendo conto dell’andamento nel tempo. Un singolo reperto non identifica la causa.']
 ],[kidney,['Histopathology of diabetic nephropathy',paper(2746982)],['Thickness of glomerular and tubular basement membranes',paper(2813125)]]],
 nerveD:['Polineuropatia diabetica distale','Nervoso',newCards[1][7],['Innervazione di riferimento','Riduzione delle fibre','Perdita più estesa'],[
 ['Sezione cutanea','Il plesso nel derma invia sottili terminazioni nell’epidermide. Il preparato schematico confronta la densità di piccole fibre in campi della stessa ampiezza. Le fibre gialle sono ingrandite.'],
 ['Sintomi e meccanismi','Il danno delle piccole fibre può alterare la sensibilità al dolore e alla temperatura. Bruciore, dolore e ridotta sensibilità possono coesistere. La densità mostrata non corrisponde a un grado clinico.'],
 ['Piede e assistenza','Una lesione può sfuggire alla persona con perdita della sensibilità protettiva. L’ispezione quotidiana comprende pianta e spazi tra le dita. Ferite o segni di infezione richiedono valutazione sanitaria.'],
 ['Limiti','La neuropatia può interessare anche grandi fibre e nervi autonomici. Questa vista non simula l’intero nervo, né quantifica la sensibilità di un paziente. La riduzione delle fibre non è specifica del diabete.']
 ],[nerve,['Assessing Corneal Confocal Microscopy and Other Small Fiber Measures in Diabetic Polyneuropathy',paper(10115507)],['Lost in Translation? Measuring Diabetic Neuropathy in Humans and Animals',paper(7850880)]]]
}
export const links={retinaD:['eye',0,'Occhio in sezione'],kidneyD:['renal',1,'Nefrone'],nerveD:['skin',0,'Cute in sezione']}
export const prompts={
 retinaD:['Trova la macula e il disco ottico.','Confronta le piccole dilatazioni capillari con le emorragie più scure.','Ruota la retina di lato. Il rilievo indica ispessimento nella regione maculare.','Ruota la scena per vedere i neovasi che crescono verso il vitreo.'],
 kidneyD:['Segui il liquido in azzurro e l’albumina in oro.','Confronta lo spessore della fascia color crema.','Cerca i pedicelli allargati e il passaggio di albumina verso lo spazio urinario.'],
 nerveD:['Segui le fibre gialle dal derma all’epidermide.','Confronta il numero di fibre che attraversano il confine ondulato.','Esplora le zone dell’epidermide rimaste prive di terminazioni nel campo simulato.']
}
export const findings={
 'Microaneurisma':'Piccola dilatazione della parete di un capillare retinico.',
 'Emorragia intraretinica':'Sangue fuori dai vasi, nello spessore della retina.',
 'Essudati duri':'Depositi ricchi di lipidi che possono residuare dopo una perdita vascolare.',
 'Neovasi':'Vasi fragili sulla superficie della retina. La loro presenza distingue la forma proliferante.',
 'Edema maculare':'Accumulo di liquido nella regione maculare. Il rilievo rappresenta lo spessore aumentato del tessuto.',
 'Disco ottico':'Sede di uscita degli assoni delle cellule gangliari.',
 'Macula':'Regione della retina specializzata nella visione centrale.',
 'Endotelio fenestrato':'Rivestimento del capillare con aperture che permettono il passaggio di acqua e piccoli soluti.',
 'Membrana basale glomerulare':'Matrice comune tra l’endotelio e i podociti. Nel diabete può ispessirsi.',
 'Pedicelli':'Prolungamenti interdigitati dei podociti che delimitano le fessure di filtrazione.',
 'Pedicelli appiattiti':'Il danno può allargare i pedicelli e modificare le fessure di filtrazione.',
 'Albumina':'Proteina plasmatica normalmente trattenuta in gran parte dalla barriera.',
 'Terminazioni intraepidermiche':'Piccole fibre sensitive che oltrepassano la giunzione dermoepidermica.',
 'Plesso subepidermico':'Rete di fibre nervose nel derma superficiale.'
}
export const exercises=[
 ['retinaD',3,'Quale reperto distingue la retinopatia proliferante?',['Microaneurismi isolati','Neovasi retinici','Solo edema maculare'],1,'I neovasi definiscono la forma proliferante. L’edema maculare può comparire anche senza proliferazione.'],
 ['kidneyD',2,'Quali misure si completano nello studio del danno renale diabetico?',['Albuminuria e filtrato glomerulare stimato','Solo glicemia a digiuno','Solo volume urinario'],0,'La perdita di albumina e la capacità filtrante descrivono aspetti diversi della funzione renale.'],
 ['nerveD',2,'Perché ispezionare i piedi anche in assenza di dolore?',['Il dolore esclude sempre il danno nervoso','La cute è sempre infetta','Una lesione può passare inosservata'],2,'La riduzione della sensibilità può nascondere una lesione.']
]
const {sin,cos,exp,PI}=Math
function pipe(ctx,label,col,r,coords){
 let curve=new T.CatmullRomCurve3(coords.map(p=>new T.Vector3(...p)))
 return ctx.mesh(new T.TubeGeometry(curve,Math.max(14,coords.length*2),r,8),col,label)
}
function retina(ctx){
 let {mesh,ball,n}=ctx
 const depth=(x,y)=>.107*(x*x+y*y),raise=(x,y)=>n===2?.37*exp(-((x-.72)**2+y*y)/.16):0
 const geo=new T.RingGeometry(.0001,2.1,128,66),p=geo.attributes.position,colors=[]
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=depth(x,y),q=.86+.06*sin(12*x+4*cos(11*y))+.055*cos(29*y+3*sin(24*x))+.05*sin(i*7.7)
  p.setZ(i,z+raise(x,y));let c=new T.Color(0xc45637).lerp(new T.Color(0x612634),.83*exp(-((x-.72)**2+y*y)/.23)).multiplyScalar(q)
  colors.push(c.r,c.g,c.b)
 }
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
 mesh(geo,0xffffff,'Retina').material.vertexColors=true
 ball('Disco ottico',0xf3b682,-.94,.04,.113,.235,.284,.054)
 ball('Escavazione del disco',0xffdba0,-.96,.05,.16,.106,.134,.02)
 if(n!==2)ball('Macula',0x652638,.72,0,.066,.235,.198,.032)
 else ball('Edema maculare',0xe88e64,.72,0,.23,.365,.36,.225)
 const point=(x,y,h=.032)=>[x,y,depth(x,y)+raise(x,y)+h]
 const arcs={}
 for(let side of [-1,1])for(let sign of [-1,1])for(let j of [0,1]){
  let color=j?0x782039:0xb42322,label=j?'Venula retinica':'Arteriola retinica'
  let path=Array.from({length:26},(_,i)=>{
   let t=i/25,x=-.94+side*(side>0?2.59:.79)*t+.046*sin(t*9+j)*sin(PI*t)+.024*(j?1:-1),y=sign*((side>0?1.13:.76)*sin(t*2.53)+.22*t+j*.119*(1-exp(-t*10)))
   return point(x,y,.05+.018*j)
  })
  if(side===1)arcs[sign+"_"+j]=path
  pipe(ctx,label,color,j?.033:.024,path)
  for(let i of [6,12,17,21]){
   let [x,y]=path[i],a=i===12?-1:1,pts=[[x,y,path[i][2]]]
   for(let b=1;b<10;b++){
    let t=b/9,u=x+side*(.18+.16*j)*t+.032*sin(t*6),v=y+sign*a*t*.47
    if(u*u+v*v<4.2)pts.push(point(u,v))
   }
   if(pts.length>2)pipe(ctx,label,color,.012,pts)
  }
 }
 for(let i=0;i<7;i++){
  let x=-.49+i*.279,y=(i%2?1:-1)*(.46+.12*sin(7*i))
  let sign=Math.sign(y),from=point(x,y),j=Math.round((x+.94)*25/2.59)
  let a=arcs[sign+'_0'][j],b=arcs[sign+'_1'][j+1]
  function twig(start,end,phase){
   let pts=Array.from({length:16},(_,j)=>{
    let t=j/15
    return point(start[0]+(end[0]-start[0])*t+.027*sin(13*t+phase)*sin(PI*t),start[1]+(end[1]-start[1])*t,.032+(start[2]-depth(start[0],start[1])-.032)*(1-t))
   })
   pts[0]=start;pts[15]=end
   pipe(ctx,'Capillare retinico',0x8c2031,.0085,pts)
   return pts
  }
  let bridge=point(x+.11,y+.08*sign)
  let first=twig(a,from,i),second=twig(b,bridge,i+PI)
  twig(bridge,from,i*.33);twig(first[9],second[9],i)
  if(!n)continue
  ball('Microaneurisma',0x950e24,...from,.052,.049,.043)
  if(i%2===0)ball('Emorragia intraretinica',0x6a1426,...point(x-.12,y*1.36),.105,.075,.025)
 }
 if(n===2)for(let i=0;i<21;i++){
  let a=i*2.4,r=.43+.075*cos(7*i)
  ball('Essudati duri',0xffd27a,...point(.72+r*cos(a),r*sin(a)),.03+.013*sin(i),.025,.018)
 }
 if(n===3)for(let i=0;i<17;i++){
  let a=i*2.4,r=.38+.25*cos(i)
  let pts=Array.from({length:23},(_,j)=>{
   let t=j/22,u=r*sin(PI*t)
   return [-.94+u*cos(a+t)+.04*sin(20*t),.04+u*sin(a+t)+.04*cos(17*t),.19+u*.88+.04*sin(t*13)]
  })
  pipe(ctx,'Neovasi',i%2?0xa81032:0x81102a,.015,pts)
 }
}
function filtration(ctx){
 const {n,mesh,ball,motions}=ctx
 let thickness=n ? .43 : .19,level=.22+thickness
 const shape=new T.Shape()
 shape.moveTo(-2.2,-.92);shape.lineTo(2.2,-.92);shape.lineTo(2.2,.92);shape.lineTo(-2.2,.92);shape.closePath()
 for(let i=0;i<10;i++)for(let j=0;j<4;j++){
  const hole=new T.Path()
  hole.absarc(-1.98+.44*i,-.66+.44*j,.104,0,PI*2,true)
  shape.holes.push(hole)
 }
 let wall=new T.ExtrudeGeometry(shape,{depth:.085,bevelEnabled:false,curveSegments:12})
 wall.setIndex(Array.from({length:wall.attributes.position.count},(_,i)=>i))
 wall.rotateX(-PI/2)
 mesh(wall,0xc57876,'Endotelio fenestrato',0,level,0)
 mesh(new T.BoxGeometry(4.4,thickness,1.84),0xeed4a0,'Membrana basale glomerulare',0,.22+thickness/2,0)
 for(let sign of [-1,1]){
  const x=sign*1.21
  ball('Podocita',0x719cb2,x,-1.03,-.04,.63,.39,.45)
  ball('Nucleo del podocita',0x63567e,x,-1.03,.32,.28,.19,.12)
  pipe(ctx,'Prolungamento primario',0x6a9fb6,.138,[[x,-.99,-.04],[x*.86,-.57,.67*sign],[x*.73,-.26,.78*sign]])
  pipe(ctx,'Prolungamento primario',0x6a9fb6,.122,[[-2.11,-.24,.78*sign],[0,-.25,.78*sign],[2.11,-.24,.78*sign]])
 }
 const many=n===2?10:20
 for(let i=0;i<many;i++){
  const x=-2.2+4.4*(i+.5)/many,sign=i%2?1:-1
  let foot=pipe(ctx,n===2?'Pedicelli appiattiti':'Pedicelli',sign>0?0x729fbb:0x9abcca,.087,[[0,-.24,.78*sign],[0,.044,.66*sign],[0,.125,.36*sign],[0,.125,-.38*sign],[0,.095,-.7*sign]])
  foot.position.x=x;foot.scale.x=n===2?2.45:1.04
 }
 for(let i=0;i<7;i++){
  let m=ball('Eritrocita',0xb32038,0,0,0,.235,.078,.216)
  motions.push(t=>{m.position.set((t*.72+i*.63)%4.4-2.2,level+.44+.14*cos(i),.37*sin(i*7));m.rotation.z=.38*sin(t+i)})
 }
 for(let i=0;i<10;i++){
  const m=ball('Acqua e piccoli soluti',0x4bddf2,0,0,0,.035)
  motions.push(t=>{
   let q=(i*.39+t*.32)%1
   m.position.set(-1.98+i*.44+Math.min(.11,Math.max(0,q*(level+1.9)-.29)*.65),level+.29-q*(level+1.9),.22)
   m.scale.setScalar(.032*Math.min(1,q*10,(1-q)*10))
  })
 }
 for(let i=0;i<6;i++){
  let m=ball('Albumina',0xf6b341,0,0,0,.067,.048,.054)
  motions.push(t=>{
   let q=(i*.41+t*.22)%1,cross=n===2&&i%2===0
   m.position.set(cross?-1.98+.44*i+Math.min(.218,Math.max(0,q*(level+1.9)-.32)*.65):q*4.2-2.1,level+.32-(cross?q*(level+1.9):.078*sin(13*q)),cross?-.22:.66)
   m.scale.setScalar(.066*Math.min(1,q*12,(1-q)*12))
  })
 }
 motions.forEach(fn=>fn(0))
}
function cutaneous(ctx){
 const {mesh,ball,n}=ctx
 const boundary=x=>.31+.075*cos(7*x)+.028*sin(15*x)
 for(let layer=0;layer<2;layer++){
  let geo=new T.BoxGeometry(4.48,1,1.04,124,1,10),p=geo.attributes.position
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),z=p.getZ(i)
   p.setY(i,layer?(y>0?1.19+.03*sin(x*3+z):boundary(x)):(y>0?boundary(x):-1.25))
  }
  geo.computeVertexNormals()
  mesh(geo,layer?0xda986e:0xba6865,layer?'Epidermide':'Derma',0,0,0,.36)
 }
 const pts=Array.from({length:55},(_,j)=>[-2.2+j*4.4/54,-.54+.074*sin(j*.46),.28])
 pipe(ctx,'Plesso subepidermico',0xe19636,.055,pts)
 for(let i=0;i<13;i++){
  let j=i*4+3,[x,y,z]=pts[j]
  let keep=n===0||n===1&&i%2===0||n===2&&[2,10].includes(i)
  let a=Array.from({length:16},(_,b)=>{
   let t=b/15
   return [x+.057*sin(t*8+i)*t,y+t*(keep?.8:.46),z+.08*t]
  })
  pipe(ctx,'Fibra dermica',0xffc64a,.029,a)
  if(!keep)continue
  let [u,v,w]=a.at(-1)
  let tip=Array.from({length:17},(_,b)=>{
   let t=b/16
   return [u+.061*sin(t*7+i)*t,v+t*(.57+.118*sin(i*3)),w+.044*sin(t*4)]
  })
  pipe(ctx,'Terminazioni intraepidermiche',0xffdf6c,.023,tip)
  if(i%3!==0)pipe(ctx,'Terminazioni intraepidermiche',0xffdf6c,.017,[tip[8],[u-.12,v+.39,w],[u-.116,v+.55,w+.05]])
 }
 for(let j=0;j<3;j++)for(let i=0;i<29;i++){
  let x=-2.14+.15*i
  ball('Cheratinociti · campione',0xe0a47b,x,boundary(x)+.09+j*.139,-.16,.071,.062,.06)
 }
}
export function complicationScene(ctx){
 ;({retinaD:retina,kidneyD:filtration,nerveD:cutaneous})[ctx.k](ctx)
}

