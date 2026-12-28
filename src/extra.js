import {stream,cardiac} from './bloodstream.js'
import * as T from 'three'
export function advanced({k,n,mesh,ball,motions,actions,feed,button,el,stages,update}){
 const line=(name,color,path,r=.035)=>{
 let curve=new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a)))
 return mesh(new T.TubeGeometry(curve,24,r,10,false),color,name)}
 const block=(name,col,x,y,z,w,h,d)=>mesh(new T.BoxGeometry(w,h,d),col,name,x,y,z)
 if(k==='renal'){
 function route(name,color,path,r=.08,flow=false){
 const tube=line(name,color,path,r)
 if(flow){
 let dot=ball('Direzione del flusso',0xfff7a4,0,0,0,r*.78)
 motions.push(t=>{tube.geometry.parameters.path.getPointAt(t%4/4,dot.position);dot.position.z+=r*.86})
 }
 }
 if(n===1){
 let shell=ball('Capsula di Bowman',0xffcb98,-1.45,.82,0,.62)
 shell.material.transparent=true;shell.material.opacity=.35;shell.material.depthWrite=false
 let tuft=[]
 for(let i=0;i<120;i++){let a=i/119*6.28;tuft.push([-1.45+.32*Math.cos(a)+.11*Math.sin(10*a),.82+.31*Math.sin(a)+.12*Math.cos(10*a),.17*Math.sin(a*7)])}
 route('Glomerulo',0xc33540,tuft,.057)
 route('Arteriola afferente',0xcf4945,[[-2.35,1.3,0],[-1.95,1.13,0],[-1.74,1,0]],.085)
 route('Arteriola efferente',0xad3031,[[-1.77,.67,0],[-2,.51,0],[-2.34,.4,0]],.065)
 route('Tubulo prossimale',0xdb8d42,[[-.91,.73,0],[-.64,1.21,.2],[-.31,1.07,0],[-.67,.66,0],[-.58,.35,.13],[-.12,.52,0],[-.11,.03,0]],.094,true)
 route('Ansa di Henle',0xe8a264,[[-.11,.03,0],[-.11,-1.27,0],[.09,-1.46,0],[.32,-1.27,0],[.32,.19,0],[.23,.7,.2],[-.04,1.27,.1],[-.96,1.13,.14]],.058,true)
 route('Tubulo distale',0xefbc83,[[-.96,1.13,.14],[-.32,1.52,0],[.57,1.37,0],[.73,.91,0],[.53,.61,0],[1,.48,0],[1.22,1,0],[1.61,.71,0]],.084,true)
 route('Dotto collettore',0xbca16c,[[1.61,1.3,0],[1.61,.71,0],[1.61,-1.62,0]],.12,true)
 return
 }
 const shape=new T.Shape()
 shape.moveTo(.54,.54);shape.bezierCurveTo(1.24,1.15,.42,1.9,-.51,1.79);shape.bezierCurveTo(-2.16,1.6,-2.14,-1.34,-.6,-1.67);shape.bezierCurveTo(.41,-1.94,1.18,-.99,.53,-.51);shape.bezierCurveTo(.18,-.3,.16,.28,.54,.54)
 let g=new T.ExtrudeGeometry(shape,{depth:.47,bevelThickness:.065,bevelSize:.04,bevelSegments:5})
 g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
 mesh(g,0xbb5c50,'Corticale renale',0,0,-.6)
 const obstruct=n===2
 ball('Seno renale · tessuto adiposo',0xf3bd7e,-.18,.03,0,.62,1,.082)
 for(let i=0;i<7;i++){
 let angle=1.27+i*.63,c=Math.cos(angle),s=Math.sin(angle)
 let x=-.23+.6*c,y=.82*s
 let m=mesh(new T.ConeGeometry(.29,.64,26),0x973b3c,'Piramidi midollari',x+.31*c,y+.31*s,.016)
 m.rotation.z=angle+Math.PI/2
 ball('Papilla renale',0xe68c71,x,y,.095,.086)
 let gy=Math.sign(y)*.49
 route('Calice minore',0xf0cd91,[[x,y,.11],[x*.65,y*.83,.14],[-.13,gy,.17]],obstruct?.125:.073)
 }
 for(let sign of [-1,1])route('Calice maggiore',0xf4d699,[[-.13,.49*sign,.17],[.13,.35*sign,.17],[.36,.06,.17]],obstruct?.21:.12)
 ball('Pelvi renale',0xe7bf80,.43,.06,.18,obstruct?.55:.35,obstruct?.42:.23,.15)
 route('Uretere',0xe6b672,[[.54,.06,.17],[.96,-.13,.17],[1.04,-.48,.17],[1.04,-.93,.17]],obstruct?.14:.076,true)
 route('Uretere',0xe6b672,[[1.04,-.93,.17],[1.04,-1.31,.17],[1.07,-1.85,.17]],.076,!obstruct)
 if(obstruct){let stone=new T.IcosahedronGeometry(.15,0);stone.setIndex(Array.from({length:stone.attributes.position.count},(_,i)=>i));mesh(stone,0x765030,'Calcolo ureterale',1.04,-.93,.265)}
 return
 }
 if(k==='circulation'){
 const show=type=>n===0||n===type
 const route=(name,color,path,type,count=5,speed=.18)=>{
  if(!show(type))return
  let tube=mesh(new T.TubeGeometry(new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a))),count*16,.046,10,false),color,name)
  let blood=stream(tube,color,count)
  let venous=name.startsWith('Vene')
  motions.push(t=>blood.move(cardiac(t)[venous?'venous':'arterial']*speed*count))
  blood.move(0)
 }
 const ghost=(name,path)=>{let o=line(name,0x59748b,path,.018);o.material.transparent=true;o.material.opacity=.2;o.material.depthWrite=false}
 ghost('Sagoma corporea',[[-.5,2.85,0],[-.82,2.35,0],[-1.42,1.35,0],[-.62,.65,0],[-.7,-.65,0],[-.98,-2.72,0]])
 ghost('Sagoma corporea',[[.5,2.85,0],[.82,2.35,0],[1.42,1.35,0],[.62,.65,0],[.7,-.65,0],[.98,-2.72,0]])
 let ra=ball('Atrio destro',0x397fb3,-.25,.42,.1,.3,.28,.24),rv=ball('Ventricolo destro',0x397fb3,-.25,-.12,.1,.36,.4,.29)
 let la=ball('Atrio sinistro',0xc84f54,.25,.42,.1,.3,.28,.24),lv=ball('Ventricolo sinistro',0xc84f54,.25,-.12,.1,.36,.4,.29)
 for(let o of [ra,rv,la,lv]){o.material.transparent=true;o.material.opacity=.74}
 for(let side of [-1,1]){
  let lung=ball(side<0?'Polmone destro':'Polmone sinistro',0xd88d91,side*.95,1.25,-.12,.58,.82,.22)
  lung.material.transparent=true;lung.material.opacity=.22;lung.material.depthWrite=false
  route('Arterie polmonari',0x3e91c7,[[-.25,-.12,.1],[-.56,.38,.04],[side*.75,.82,-.02],[side*.95,1.25,-.08]],1,4,.2)
  route('Capillari alveolari',0x8e7d91,[[side*.95,1.25,-.08],[side*1.08,1.42,-.05],[side*.83,1.52,-.03],[side*.95,1.25,-.08]],1,3,.12)
  route('Vene polmonari',0xcf5558,[[side*.95,1.25,-.08],[side*.7,.83,.03],[.25,.42,.1]],1,4,.2)
 }
 const beds=[
  ['Distretto encefalico',[0,2.75,0]],['Arto superiore destro',[-1.65,1.2,0]],['Arto superiore sinistro',[1.65,1.2,0]],
  ['Distretto addominale',[0,-.8,0]],['Arto inferiore destro',[-.72,-2.55,0]],['Arto inferiore sinistro',[.72,-2.55,0]]
 ]
 for(let [name,end] of beds){
  let branch=end[0],mid=end[1]>.8?[branch*.45,1.03,0]:[branch*.35,-.55,0]
  route('Aorta e arterie · '+name,0xd94e50,[[.25,-.12,.1],[.5,.15,.02],[.48,.78,0],mid,end],2,4,.15)
  route('Vene e vene cave · '+name,0x377fb1,[end,[branch*.18,end[1]>.8?1.18:-.45,0],[-.48,end[1]>.8?.95:-.35,0],[-.25,.42,.1]],2,4,.15)
  if(show(2)){let bed=ball('Microcircolo · '+name,0xa56577,...end,.12,.08,.08);bed.material.transparent=true;bed.material.opacity=.8}
 }
 route('Arterie coronarie',0xe14e4f,[[.32,.08,.2],[.54,.12,.26],[.46,-.32,.28],[0,-.5,.25],[-.34,-.16,.22]],3,6,.17)
 route('Vene cardiache e seno coronario',0x397fb3,[[-.34,-.16,.22],[-.48,.05,.22],[-.25,.42,.1]],3,4,.14)
 const heart=[ra,rv,la,lv].map(o=>[o,o.scale.clone()])
 motions.push(t=>heart.forEach(([o,size],i)=>o.scale.copy(size).multiplyScalar(1-.065*Math.max(0,Math.sin(Math.PI*T.MathUtils.clamp((cardiac(t).phase-(i%2?.15:0))/(i%2?.41:.15),0,1)))**2)))
 let legend=el(actions,'div');el(legend,'p','Rosso · sangue relativamente ossigenato   Blu · sangue relativamente deossigenato. Il gradiente in movimento indica il verso del flusso.')
 feed.textContent=n===1?'Piccola circolazione isolata: cuore destro → polmoni → cuore sinistro.':n===2?'Grande circolazione isolata: cuore sinistro → tessuti → cuore destro.':n===3?'Circolo coronarico isolato: perfusione e ritorno venoso del miocardio.':'Circuito completo animato. Usa Pausa e Velocità per studiare il percorso.'
 return
 }
 if(k==='neuron'){
 let soma=ball('Soma',0xd99878,-1.15,.12,0,.62,.56,.48),nucleus=ball('Nucleo',0x6f4a78,-1.15,.13,.31,.31,.28,.16)
 const dendrites=[
  [[-1.45,.35,0],[-2.02,.92,0],[-2.58,1.18,.08]],
  [[-1.55,.18,0],[-2.18,.28,.12],[-2.72,.05,.03]],
  [[-1.48,-.12,0],[-2.05,-.72,.06],[-2.61,-1.02,0]],
  [[-1.08,.55,0],[-1.12,1.18,.04],[-.82,1.62,0]],
  [[-1.05,-.45,0],[-1.18,-1.04,.05],[-.82,-1.48,0]]
 ]
 for(let p of dendrites){line('Dendriti',0xc7836f,p,.085);let end=p.at(-1);for(let s of [-1,1])line('Ramificazioni dendritiche',0xc7836f,[end,[end[0]+s*.28,end[1]+.22*s,end[2]]],.038)}
 let axonPath=[[-.58,.08,0],[-.08,.03,0],[.52,.04,.03],[1.2,-.04,0],[1.92,.08,0],[2.65,.02,0]],axon=line('Assone',0xe4b66f,axonPath,.07),curve=axon.geometry.parameters.path
 if(n===2)for(let i=0;i<6;i++){
  let x=.05+i*.43,m=mesh(new T.CylinderGeometry(.13,.13,.34,24),0xe8d89e,'Guaina mielinica',x,.03,0);m.rotation.z=Math.PI/2
  ball('Nodo di Ranvier',0xf3b568,x+.21,.03,0,.035,.1,.1)
 }
 for(let s of [-1,1]){line('Terminazioni assoniche',0xe4b66f,[[2.65,.02,0],[2.98,.32*s,.02],[3.22,.55*s,0]],.045);ball('Bottone sinaptico',0xe6a45e,3.22,.55*s,0,.12)}
 if(n>0)for(let i=0;i<7;i++){
  let signal=ball('Impulso nervoso · direzione',0x69f2de,0,0,0,.07)
  motions.push(t=>curve.getPointAt((t*.24+i/7)%1,signal.position))
 }
 const sd=soma.scale.clone(),nd=nucleus.scale.clone();motions.push(t=>{let q=1+.018*Math.sin(t*4);soma.scale.copy(sd).multiplyScalar(q);nucleus.scale.copy(nd).multiplyScalar(q)})
 feed.textContent=n===0?'Ruota il neurone e seleziona soma, dendriti, assone o terminazioni.':n===1?'Le particelle indicano la propagazione dal cono di emergenza alle terminazioni.':'I segmenti di mielina sono separati dai nodi di Ranvier; l’animazione è rallentata.'
 return
 }
 if(k==='cycle'){
 let label=el(actions,'p'),state=-1
 const phases=['','Mitrale e tricuspide aperte. I ventricoli si riempiono.','Tutte chiuse. La pressione sale a volume costante.','Aortica e polmonare aperte. Il volume ventricolare diminuisce.','Tutte chiuse. La pressione scende a volume costante.']
 function at(t){
 const p=t%5
 return n|| (p<2?1:p<2.5?2:p<4?3:4)
 }
 function annotate(t){let phase=at(t);if(phase!==state){label.textContent=stages[phase]+' · '+phases[phase];state=phase}}
 if(!n)motions.push(annotate)
 annotate(0)
 for(const sign of [-1,1]){
 let R=sign<0,c=R?0x418ec6:0xd85455,x=sign*.76,side=R?'destro':'sinistro',av=R?'Tricuspide':'Mitrale',sl=R?'Polmonare':'Aortica'
 let a=ball('Atrio '+side,c,x,.86,0,.54,.48,.42),v=ball('Ventricolo '+side,c,x,-.78,0,.68,.74,.54)
 for(const o of [a,v]){o.material.transparent=true;o.material.opacity=.58;o.material.depthWrite=false}
 line(R?'Vene cave':'Vene polmonari',c,[[x,1.76,0],[x,1.28,0],[x,1.18,0]],.12)
 line(R?'Tronco polmonare':'Aorta',c,[[sign*1.22,-.86,0],[sign*1.88,-.65,0],[sign*1.9,.45,0],[sign*1.84,1.64,0]],.14)
 for(const out of [false,true]){
 let px=out?sign*1.89:x,py=out?-.09:.18,name=out?sl:av
 let ring=mesh(new T.TorusGeometry(.23,.035,10,36),0xf5dfaa,name,px,py,0);ring.rotation.x=Math.PI/2
 let gate=mesh(new T.CylinderGeometry(.215,.215,.066,28),0xffcf88,name,px,py,0)
 let dots=Array.from({length:4},()=>ball(out?'Eiezione':'Riempimento',R?0x8ddaff:0xff9a89,px,0,0,.061))
 function sync(t){
 let f=at(t),active=out?f===3:f===1,p=t%5,q=n?(f===1||f===2?1:0):f===1?p/2:f===2?1:f===3?1-(p-2.5)/1.5:0
 v.scale.set(.53+.15*q,.61+.13*q,.44+.1*q)
 gate.scale.set(active?.09:1,1,active?.09:1)
 gate.material.color.setHex(active?0x6defbf:0xffcf88)
 dots.forEach((m,j)=>{let z=(t*.83+j/4)%1;m.position.y=active?out?-.58+z*2.15:.81-z*1.48:py;m.scale.setScalar(active?.067:0)})
 }
 sync(0);motions.push(sync)
 }
 }
 return
 }
 if(k==='vedo'){
 for(let j=0;j<7;j++){
 let x=(j-3)*.65
 ball('Endotelio intestinale',0xc07573,x,-.86,0,.38,.22,.62)
 ball('Nucleo endoteliale',0x783c63,x,-.85,.52,.15,.082,.08)
 }
 for(let x of [-.17,.17])line('MAdCAM-1',0x51ccc1,[[x,-.73,0],[x,-.52,0],[x,-.38,0]],.055)
 const moving=[ball('Linfocita T',0x9ca5e3,0,.46,0,.62),ball('Nucleo del linfocita',0x513b82,0,.51,.34,.43)]
 for(let x of [-.17,.17]){
 moving.push(line('Integrina α4β7',0xf3bd52,[[x,-.08,0],[x,-.22,0],[x,-.34,0]],.053))
 if(n)for(let s of [-1,1])moving.push(line('Vedolizumab',0x56eec6,[[x,-.41,.03],[x,-.33,.03],[x+.11*s,-.22,.04]],.035))
 }
 motions.push(t=>{let p=t%5;for(let m of moving){m.position.x=n?p*.95-2.38:Math.min(0,p-2.3);m.position.y=(m.name==='Linfocita T'?.46:m.name==='Nucleo del linfocita'?.51:0)+(n?.46:.34*Math.max(0,1-p/2.3))}})
 return
 }
 if(k==='wound'){
 const old='Medicazione in sede',skin='Incisione suturata',fresh='Medicazione nuova',waste='Contenitore',chart='Scheda',set='Campo e materiale'
 const seq=[set,old,skin,fresh,waste,chart]
 const why=['Prepara materiale e protezioni. Mantieni separate le aree pulite e contaminate.','Rimuovi la copertura con tecnica asettica senza toccare le parti critiche. Gestisci subito il materiale usato secondo protocollo.','Valuta i margini prima di coprirli. Nel caso sono accostati, senza secrezioni visibili. Non applicare automaticamente antimicrobici topici.','Applica la copertura prevista preservando il lato di contatto.','Completa lo smaltimento, rimuovi i DPI ed esegui l’igiene delle mani.','Documenta aspetto, dolore, materiale, intervento e rivalutazione.']
 let step=0,errors=[],targets={},labels=[]
 function part(m,name){(targets[name]??=[]).push(m);return m}
 part(block(skin,0xd39878,-.56,.31,0,2.52,1.64,.45),skin)
 part(line(skin,0x913f38,[[-1.53,.32,.24],[-.65,.3,.25],[.38,.33,.24]],.03),skin)
 for(let x=-1.42;x<.4;x+=.29)part(line(skin,0x363748,[[x,.12,.23],[x+.03,.3,.31],[x,.49,.23]],.014),skin)
 part(block(old,0xd3c2a8,-.56,.31,.34,2.22,1,.08),old)
 part(block(fresh,0xfffcf4,1.36,.95,.18,1.06,.68,.13),fresh)
 part(block(set,0x418c9e,1.36,0,0,1.08,.82,.16),set)
 for(let i=0;i<3;i++)part(block(set,0xd5e9e9,1.04+i*.3,0,.12,.21,.6,.1),set)
 part(mesh(new T.CylinderGeometry(.38,.31,.69,28),0xd89948,waste,-1.45,-1.19,0),waste)
 part(block(chart,0x7b9fbb,.08,-1.22,0,1.35,.76,.14),chart)
 for(let i=0;i<4;i++)part(block(chart,0xeaf0f2,.08,-1+i*-.14,.09,1,.042,.02),chart)
 const prompt=el(actions,'p'),list=el(actions,'div')
 function status(){prompt.textContent='Decisione '+(step+1)+' / 6 · '+(!n?seq[step]+' — '+why[step]:'Seleziona il prossimo oggetto nella scena o sotto.')}
 function choose(name){
 if(step===6)return
 let valid=seq[step]===name
 if(!valid){
 if(!errors.some(x=>x[0]===step))errors.push([step,name])
 if(n!==2){feed.textContent='Rivedi la scelta. '+why[step];return}
 }
 if(step===1)targets[old].forEach(m=>m.visible=false)
 if(step===3){let m=targets[fresh][0];m.position.set(-.56,.31,.34);m.scale.set(2.07,1.46,1)}
 feed.textContent=n===2?'Decisione registrata. La scena prosegue nella sequenza di riferimento.':why[step]
 step++
 if(step<6){status();return}
 prompt.textContent='Risposte corrette al primo tentativo · '+(6-errors.length)+'/6'
 list.replaceChildren();feed.textContent=errors.length?'Ripasso':'Sequenza completata'
 for(let [j,t] of errors)el(feed,'p',(j+1)+'. Hai scelto '+t+'. '+why[j])
 button(feed,'Ripeti',update)
 }
 status();feed.textContent='Caso simulato · cambio programmato. Gli oggetti sono schematici.'
 for(let j of [4,2,5,0,3,1])labels.push(button(list,seq[j],()=>choose(seq[j])))
 return choose
 }
}

