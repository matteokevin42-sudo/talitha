import {proteggi} from './grafica.js'
import {complicationScene,complications,findings,links,prompts} from './complications.js'
import {metabolism,explanation} from './metabolism.js'
import {adiposity} from './adiposity.js'
import {incisor} from './incisor.js'
import {arteryModel} from './arterial.js'
import {star} from './portal.js'
import {steps as manualSteps,gestureProgress} from './woundPractice.js'
import {vascularScene} from './embolo.js'
import {scanZoom} from './scanzoom.js'
import {slab} from './slab.js'
import {earScene} from './hearing.js'
import {pinch,blankPair} from './gesture.js'
import {eyeball,eyeCare} from './vision.js'
import {targets,touchChallenge} from './challenge.js'
import {pairedStudy} from './reconstruction.js'
import {access} from './access.js'
import {tissues} from './tissues.js'
import {viscera} from './viscera.js'
import {volumes} from './modules.js'
import {fullColon} from './colon.js'
import {valves} from './valves.js'
import {acinus} from './acinus.js'
import {procedure} from './procedure.js'
import {dressing} from './dressing.js'
import {advanced} from './extra.js'
import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {gunzipSync} from 'fflate'
import {catalog} from './modules.js'
import {nuoveScene} from './nuove.js'
import {gocce} from './orecchio.js'
const css=`
#work [hidden]{display:none!important}
#work{background:#0b1521;color:#ebf4ff;border:1px solid #304457;max-width:100%;max-height:100%;width:1250px;height:min(94dvh,900px);padding:0;border-radius:20px;overflow:hidden;font-size:var(--reading)}
#work::backdrop{background:#030810df}
#work .desk{display:grid;height:100%;grid-template:60px 1fr / minmax(0,1fr) min(37%,360px)}
#work .top{grid-column:1/-1;display:flex;align-items:center;gap:12px;padding:8px 14px;border-bottom:1px solid #293847}
#work select{background:#162739;color:#fff;padding:8px;border-radius:9px;min-width:0;width:auto;font:inherit;border:1px solid #304659}
#work .top button{margin-left:auto;font-size:22px}
#work .view{position:relative;min-height:0;background:radial-gradient(ellipse,#243951,#080f19);overflow:hidden}
#work .rail{padding:18px;overflow:auto;touch-action:pan-y;line-height:1.55;border-left:1px solid #28394a}
#work .rail button,#work .barL button{font-size:.92em;display:inline-flex;background:#1a2c3d;margin:3px;padding:10px;border-radius:9px;white-space:normal}
#work button.active{background:#a6f1dc;color:#0b292c}
#work small,#work a{color:#94dbd4}
#work details{border-top:1px solid #2a3949;padding:12px 0}
#work summary{cursor:pointer;font-weight:600}
#work p{color:#c3d2e0;margin:9px 0;font-size:.95em}
#work .barL,#work .tag{position:absolute;left:8px;right:8px;display:flex;flex-wrap:wrap;justify-content:center;bottom:8px;align-items:center}
#work .tag{top:12px;bottom:auto;color:#b8d5df;font-size:.87em;pointer-events:none}
#work .barL button,#work .barL select{font-size:14px;padding:8px}
#work .feed{border-radius:11px;padding:11px 12px;background:#102e36;margin:12px 0;color:#befff1}
#work .scans{display:grid;grid-template:repeat(2,minmax(0,1fr))/2fr 1fr;height:100%;gap:3px;background:#172536}
#work .scan{position:relative;min-height:0;background:#03070a;display:grid;place-items:center;overflow:hidden}
#work .scan:first-child{grid-row:span 2}
#work .scans.blind{grid-template-columns:1fr}
#work .scan small{position:absolute;z-index:1;top:3px;left:6px;pointer-events:none;font-size:12px}
#work .scans.paired{grid-template-columns:1fr 1fr;grid-template-rows:minmax(0,1fr)}
#work .paired .scan:not(:first-child):not(.scan3d){display:none}
#work .paired .scan:first-child{grid-row:auto}
#work .scan3d canvas{width:100%;height:100%;touch-action:none}
#work .scan3d{background:radial-gradient(ellipse,#243951,#080f19)}
#work .annotate{padding:10px 0 15px;border-bottom:1px solid #314557;color:#b6efe8;font-size:.95em}
#work .annotate select{display:block;width:100%;margin:6px 0}
#work .scan canvas{cursor:crosshair;max-width:100%;max-height:100%}
@media(max-width:740px),(orientation:portrait){#work{height:100dvh;border-radius:0}#work .desk{grid-template:52px minmax(0,47%) 1fr / 100%}#work .rail{padding:12px 15px}#work .top b{display:none}#work .rail button{padding:8px}#work .tag{top:5px}}
`
function el(parent,tag,txt='',cls=''){let a=document.createElement(tag);a.className=cls;a.textContent=txt;parent.append(a);return a}
const automatici=new Set()
function button(p,t,f,on=false){let b=el(p,'button',t,on?'active':'');b.onclick=f;return b}
export function showLab(key,software,focus,initial=0,pair='',photos,saved,bodyForLab){
 const d=el(document.body,'dialog');d.id='work';let dispose=()=>{}
 d.onclose=()=>{dispose();d.remove()}
 d.showModal()
 function open(k){
 dispose();dispose=()=>{};d.replaceChildren();el(d,'style',css)
 let [title,id,aliases,stages,copy,sources]=catalog[k]
 const desk=el(d,'div','','desk'),top=el(desk,'div','','top')
 let position=()=>undefined
 let change=el(top,'select');change.setAttribute('aria-label','Modulo')
 for(let j in catalog)el(change,'option',catalog[j][0]).value=j
 change.value=k;change.onchange=()=>{initial=({mega:2,copd:2,rcu:1,crohn:1,plaque:2,fat:1})[change.value]||0;open(change.value)}
 button(top,'×',()=>d.close()).setAttribute('aria-label','Chiudi laboratorio')
 let view=el(desk,'div','','view'),rail=el(desk,'div','','rail'),mri=!!volumes[k],test=['tubes','devices'].includes(k)
 el(rail,'small',mri||k==='rx'?title:procedure[k]?'CASO SIMULATO':test?'ESERCITAZIONE  /  OGGETTI 3D':'RICOSTRUZIONE 3D  /  FUORI SCALA')
 let choices=el(rail,'div'),actions=el(rail,'div'),feed=el(rail,'div','','feed');feed.setAttribute('aria-live','polite')
 let stage=initial,update=()=>{},compare=pair,otherStage=1;initial=0;pair=''
 const syncStar=star(top,()=>({kind:'lab',key:k,stage,pos:position(),title:title+' · '+stages[stage]+(position()?' · Sezione '+(position()[2-stage]+1):'')}))
 let restored=saved;saved=null
 const gut=['bowel','crohn','rcu','mega'].includes(k)
 let compareSelect,otherSelect,lower
 if(gut){
  const row=el(rail,'div')
  compareSelect=el(row,'select');compareSelect.setAttribute('aria-label','Confronta con')
  for(let [value,label] of [['','Vista singola'],...(k==='bowel'?[]:[['normal','Confronta con il sano']]),['crohn','Confronta con Crohn'],['rcu','Confronta con rettocolite'],['mega','Confronta con megacolon']])if(value!==k)el(compareSelect,'option',label).value=value
  compareSelect.value=compare
  otherSelect=el(row,'select');otherSelect.setAttribute('aria-label','Stato del confronto')
  const options=()=>{otherSelect.replaceChildren();otherSelect.hidden=!compare||compare==='normal';if(!otherSelect.hidden){catalog[compare][3].forEach((label,i)=>el(otherSelect,'option',label).value=i);otherSelect.value=otherStage}}
  compareSelect.onchange=()=>{cut=false;compare=compareSelect.value;otherStage=compare==='mega'?2:1;options();update();reset()}
  otherSelect.onchange=()=>{otherStage=+otherSelect.value;update()}
  options()
  if(photos&&k!=='mega')button(row,'Immagini reali',()=>{d.close();photos(k==='crohn'?3:k==='rcu'?4:0)})
 }
 stages.forEach((s,i)=>button(choices,s,()=>{stage=i;syncStar();[...choices.children].forEach((a,j)=>a.classList.toggle('active',j===i));update()},i===stage))
 copy.forEach(([h,t],i)=>{let a=el(rail,'details');el(a,'summary',h);el(a,'p',t);a.open=!i&&!test})
 let src=el(rail,'details');el(src,'summary','Fonti e limiti')
 for(let [t,url] of sources){let a=el(el(src,'p'),'a',t);a.href=url;a.rel='noopener';a.target='_blank'}
 el(src,'p','Consultazione bibliografica · '+(nuoveScene[k]?'28':['retinaD','kidneyD','nerveD','diabetes','fat'].includes(k)?'22':['incisor','plaque','tc-pelvi','vte','apix','vteCare','otitis','otic','cipro','eye','timolol','drops','mega'].includes(k)?'21':procedure[k]||['access','skin','bone','liver','stomach','valves','copd','mega','tc-torace','tc-addome','rm-addome','rx'].includes(k)?'20':'19')+' dicembre 2026. '+(mri||k==='rx'?'Esempio per lo studio.':'Schemi didattici semplificati, senza validazione clinica indipendente. ')+' Uso didattico, non diagnostico.')
 if(['cvp','picc','cvc'].includes(k))button(rail,'Percorso e punta in 3D',()=>{initial={cvp:0,picc:1,cvc:3}[k];open('access')})
 if(id&&!(id==='Mammelle'&&!document.querySelector('#female')?.classList.contains('on')))button(rail,k==='diabetes'?'Pancreas nell’atlante':'Apri nell’atlante',()=>{d.close();focus(id)})
 if(['vte','apix','vteCare'].includes(k))button(rail,'Segui l’embolo nel corpo',()=>{d.close();focus('embolus')})
 if(links[k]){
  let [target,idx,label]=links[k]
  button(rail,label,()=>{initial=idx;open(target)})
  button(rail,'Diabete e insulina',()=>open('diabetes'))
 }
 for(let [key,[normal]] of Object.entries(links))if(normal===k)button(rail,complications[key][0],()=>{initial=1;open(key)})
 if(k==='diabetes'){
  const related=el(rail,'details');el(related,'summary','Complicanze e organi bersaglio')
  el(related,'p','Scegli una possibile complicanza. Le scene illustrano meccanismi distinti e non indicano un decorso obbligato.')
  for(let [label,moduleKey,index] of [['Retinopatia diabetica','retinaD',1],['Malattia renale diabetica','kidneyD',1],['Polineuropatia distale','nerveD',1],['Rischio vascolare · placca','plaque',2],['Distribuzione adiposa','fat',2]])button(related,label,()=>{initial=index;open(moduleKey)})
 }
 if(k==='fat')button(rail,'Insulino-resistenza · 3D',()=>{initial=2;open('diabetes')})
 for(let set of [['vte','apix','vteCare'],['otitis','cipro','otic'],['eye','timolol','drops'],['bowel','crohn','rcu','mega','vedo'],['copd','drug'],['tubes','devices','access'],['skin','bone','epi'],['stomach','liver','bowel'],['plaque','fat','cycle','circulation'],['epi','neuron']])if(set.includes(k))for(let j of set)if(j!==k&&catalog[j])button(rail,catalog[j][0],()=>open(j))
 if(k==='rx'){
 let image=el(view,'img');image.style.cssText='width:100%;height:100%;object-fit:contain;display:block'
 let q=0
 update=()=>{image.src='rx-torace-'+(stage?'laterale':'pa')+'.jpg';image.alt=stages[stage];feed.textContent=stages[stage]}
 update()
 button(actions,'Riconosci la proiezione',()=>{q=Math.random()>.5?1:0;stage=q;update();feed.textContent='Quale proiezione riconosci?';for(let b of choices.children)b.classList.remove('active');stages.forEach((s,i)=>button(feed,s,()=>{update();feed.prepend(i===q?'Corretto · ':'Rivedi · ')}))})
 return
 }
 if(mri){
 let [size,home,zscale,level,width]=volumes[k],template=k==='mri',pos=home.slice(),axis=[2,1,0],bytes,contrast=1,grid=el(view,'div','','scans'),range=el(actions,'input'),gain=el(actions,'input')
 if(restored?.key===k&&restored.pos?.length===3&&restored.pos.every((v,i)=>Number.isInteger(v)&&v>=0&&v<size[i]))pos=restored.pos.slice()
 position=()=>pos.slice()
 for(let [a,t] of [[range,'Sezione'],[gain,'Contrasto']]){a.type='range';a.min=0;a.setAttribute('aria-label',t);a.before(document.createTextNode(t))}
 gain.min=50;gain.max=200;gain.value=100
 gain.oninput=()=>{contrast=gain.value/100;paint()}
 range.oninput=()=>{clearRuler();pos[axis[stage]]=+range.value;paint()}
 button(actions,'Ricentra',()=>{clearRuler();pos=home.slice();paint()});el(actions,'br')
 if(!template){
 for(let [label,min,max,val,set] of [['Livello',-1050,1500,level,x=>level=x],['Ampiezza',5,3500,width,x=>width=x]]){
 let a=el(actions,'input');a.type='range';a.min=min;a.max=max;a.value=val;a.ariaLabel=label;a.before(document.createTextNode(label));a.oninput=()=>{set(+a.value);paint()}
 }
 }
 let linked,locked=false,timer,mip,radius=0
 if(k.startsWith('tc-')){
  mip=el(actions,'select');mip.ariaLabel='Proiezione TC'
  for(let r of [0,1,3,7,15])el(mip,'option',r?'MIP · '+(2*r+1)+' sezioni':'Sezione singola').value=r
  mip.onchange=()=>{stopCine();clearRuler();radius=+mip.value;measureBtn.disabled=!!radius;linked?.projection(!!radius);paint()}
  let help=el(actions,'details');el(help,'summary','Come leggere la MIP')
  el(help,'p','La vista principale mostra il valore massimo di ogni colonna di voxel prima di applicare la finestra. Ai bordi lo spessore si riduce. Le viste laterali indicano il centro del blocco. La proiezione perde la profondità e può nascondere dettagli. Torna alla sezione singola per test e contorni.')
  let a=el(help,'a','PubMed · Use of maximum intensity projections in CT angiography · 1997');a.href='https://pubmed.ncbi.nlm.nih.gov/9084083/';a.target='_blank'
 }
 let cine=button(actions,'Scorri sezioni',()=>{
  if(timer)return stopCine()
  if(!bytes||locked)return
  clearRuler();let a=axis[stage]
  if(pos[a]>=size[a]-1)pos[a]=0
  cine.textContent='Ferma scorrimento'
  timer=setInterval(()=>{
   if(document.hidden)return
   if(++pos[a]>=size[a]-1){pos[a]=size[a]-1;stopCine()}
   paint()
  },+pace.value)
 })
 let pace=el(actions,'select');pace.ariaLabel='Velocità di scorrimento'
 for(let [ms,label] of [[500,'2 sezioni/s'],[250,'4 sezioni/s'],[125,'8 sezioni/s']])el(pace,'option',label).value=ms
 pace.value='250';pace.onchange=stopCine
 function stopCine(){clearInterval(timer);timer=null;cine.textContent='Scorri sezioni'}
 range.addEventListener('input',stopCine)

 let measure=false,ends=[],measureBtn,reading
 function clearRuler(){measure=false;ends=[];if(measureBtn){measureBtn.textContent='Misura sul piano';reading.textContent=''}}
 let planes=axis.map((f,i)=>{
 let box=el(grid,'div','','scan'),c=el(box,'canvas'),u=i===2?1:0,v=i===0?1:2,w=c.width=size[u],h=c.height=size[v]
 el(box,'small',stages[i]+(i===2?' · P → A':template?' · S → D':' · D → S'))
 let selectPoint=e=>{if(!bytes||locked&&i!==stage)return;stopCine();let p=pos.slice(),b=c.getBoundingClientRect();p[u]=Math.max(0,Math.min(w-1,Math.floor((e.clientX-b.left)*w/b.width)));if(!template&&u===0)p[u]=w-1-p[u];p[v]=Math.max(0,h-1-Math.floor((e.clientY-b.top)*h/b.height));if(locked)return linked?.target(p)
 if(measure&&i===stage){
  if(ends.length===2)ends=[]
  ends.push([p[u],p[v]])
  if(ends.length===2){
   let mm=k==='rm-addome'?1.1875:template?1:1.6
   let d=mm*Math.hypot(ends[1][0]-ends[0][0],(ends[1][1]-ends[0][1])*(v===2?zscale:1))
   reading.textContent='Distanza sul piano ≈ '+d.toFixed(1).replace('.',',')+' mm · uso didattico'
  }else reading.textContent='Tocca il secondo punto'
  paint();return
 }
 if(measure)clearRuler()
 pos=p;if(!radius)linked?.click(pos);paint()}
 let lens=scanZoom(c,box,selectPoint,dir=>{if(!bytes||locked)return;stopCine();clearRuler();pos[f]=Math.max(0,Math.min(size[f]-1,pos[f]+dir));paint()})
 return {box,c,u,v,w,h,lens}
 })
 measureBtn=button(actions,'Misura sul piano',()=>{
  stopCine()
  if(measure)clearRuler()
  else{measure=true;measureBtn.textContent='Chiudi misura';reading.textContent='Tocca due punti sulla vista principale. Stima basata sui voxel del volume didattico.'}
  paint()
 })
 reading=el(actions,'small')
 button(actions,'Zoom −',()=>planes[stage].lens.scale(1/1.4))
 button(actions,'Zoom +',()=>planes[stage].lens.scale(1.4))
 button(actions,'Adatta viste',()=>planes.forEach(p=>p.lens.reset()))
 function paint(){syncStar();
 range.max=size[axis[stage]]-1;range.value=pos[axis[stage]]
 if(!bytes)return
 feed.textContent=!template?'Sezione '+(pos[axis[stage]]+1)+' / '+size[axis[stage]]+' · L '+level+' · A '+width+(locked?' · Mirino bloccato.':' · Tocca per allineare.'):'MNI (mm)  ·  X '+(pos[0]-98)+'   Y '+(pos[1]-134)+'   Z '+(pos[2]-72)+'  ·  Tocca un punto per allineare le viste.'
 let projection=radius?slab(size,pos,axis[stage],radius):null;if(projection)feed.textContent='MIP · '+projection.count+' sezioni · centro '+(pos[axis[stage]]+1);let region=radius?null:linked?.frame(pos,axis[stage]);if(region?.hideAim)feed.textContent='Tocca la sezione principale per rispondere. Puoi cambiare piano.'
 grid.classList.toggle('blind',!!region?.hideAim)
 for(let {box} of planes)box.hidden=!!region?.hideAim&&box!==planes[stage].box
 for(let {box,c,u,v,w,h,lens} of planes){
 if(box.hidden||!box.clientWidth)continue
 let height=h*(v===2?zscale:1),s=Math.min(box.clientWidth/w,box.clientHeight/height);c.style.width=w*s+'px';c.style.height=height*s+'px';lens.draw()
 let ctx=c.getContext('2d'),img=ctx.createImageData(w,h),a=img.data,p=pos.slice()
 for(let y=0,j=0;y<h;y++){p[v]=h-y-1;for(let x=0;x<w;x++){
 p[u]=u===0&&!template?w-1-x:x;let index3=p[0]+size[0]*(p[1]+size[1]*p[2]),raw=projection&&box===planes[stage].box?projection.read(bytes,index3):bytes[index3],r=(template?raw:255*((raw-level)/width+.5))*contrast,line=!region?.hideAim&&(p[u]===pos[u]||p[v]===pos[v])
 if(region?.mask&&!line){
  let index=p[0]+size[0]*(p[1]+size[1]*p[2]),m=region.mask,t=region.chosen
  if(m[index]===t){
   let a1=[1,size[0],size[0]*size[1]],edge=m[index-a1[u]]!==t||m[index+a1[u]]!==t||m[index-a1[v]]!==t||m[index+a1[v]]!==t
   a[j++]=edge?255:r*.84+36;a[j++]=edge?191:r*.84+25;a[j++]=edge?76:r*.84+8;a[j++]=255;continue
  }
 }
 a[j++]=line?r*.5:r;a[j++]=line?220:r;a[j++]=line?192:r;a[j++]=255
 }}
 ctx.putImageData(img,0,0)
 if(measure&&ends.length&&box===planes[stage].box){
  ctx.strokeStyle=ctx.fillStyle='#ffcb54';ctx.lineWidth=1.5;ctx.beginPath()
  for(let [x,y] of ends){if(u===0&&!template)x=w-1-x;let a=x+.5,b=h-y-.5;ctx.fillRect(a-2,b-2,4,4);ctx.lineTo(a,b)}
  ctx.stroke()
 }
 }}
 update=()=>{stopCine();clearRuler();grid.prepend(planes[stage].box);paint()};update()
 let challenge=el(actions,'div'),target=null
 function nextTarget(){
 let a=()=>Math.floor(Math.random()*61)-30
 target=[a(),a(),a()+25]
 challenge.textContent='Esercizio · raggiungi il punto MNI ('+target.join(', ')+') entro 2 mm per asse.'
 button(challenge,'Controlla',()=>{
 let delta=target.map((v,i)=>v-(pos[i]-[98,134,72][i]))
 let ok=delta.every(v=>Math.abs(v)<=2)
 feed.textContent=ok?'Punto raggiunto nelle tre viste.':'Correzione in mm · '+delta.map((v,i)=>'XYZ'[i]+' '+(v>0?'+':'')+v).join('   ')
 if(ok){challenge.replaceChildren();button(challenge,'Nuovo punto',nextTarget)}
 })
 }
 if(template)button(challenge,'Esercizio di orientamento',nextTarget)
 let ro=new ResizeObserver(paint);ro.observe(grid);let abort=new AbortController()
 if(!template)linked=pairedStudy({k,grid,actions,software,el,button,signal:abort.signal,size,zscale,paint,locate:v=>{stopCine();clearRuler();pos=v;planes.forEach(p=>p.lens.reset())},activate:v=>{stopCine();locked=v;clearRuler();measureBtn.disabled=v;planes.forEach(p=>p.lens.reset());if(mip)mip.disabled=v;cine.disabled=pace.disabled=range.disabled=v;for(let b of actions.children)if(b.textContent==='Ricentra')b.disabled=v}})
 dispose=()=>{stopCine();abort.abort();linked?.dispose();ro.disconnect()}
 feed.textContent='Apertura del volume…'
 fetch((template?'mni':k)+'.vol',{signal:abort.signal}).then(r=>r.arrayBuffer()).then(b=>{let a=new Uint8Array(b);bytes=a[0]===31?gunzipSync(a):a;if(bytes.length!==352+size.reduce((x,y)=>x*y)*(template?1:2))throw Error();bytes=template?bytes.subarray(352):new Int16Array(bytes.buffer,bytes.byteOffset+352,size.reduce((x,y)=>x*y));paint()}).catch(()=>{feed.textContent='Volume non disponibile. Verifica la connessione e riapri la scheda.'})
 return
 }
 if(gut){lower=el(view,'div','','tag');lower.style.top='50%'}
 const canvas=el(view,'canvas'),tag=el(view,'div','','tag'),bar=el(view,'div','','barL')
 const gl=canvas.getContext('webgl2'),r=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):software(canvas,true)
 proteggi(r,canvas,()=>dirty=true)
 let scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.05,100),ctrl=new OrbitControls(cam,canvas)
 ctrl.enablePan=false;ctrl.minDistance=3;ctrl.maxDistance=32
 let light=new T.DirectionalLight(0xffeddf,2.1);light.position.set(-3,4,5);let controluce=new T.DirectionalLight(0xa9d4ff,1.1);controluce.position.set(5,2,-3);scene.add(controluce,light,new T.HemisphereLight(0xfffaff,0xabbfdd,1.85))
 let onObject=null,objects=[],motions=[],playing=true,rate=1,time=0,last=0,raf,dirty=true,chosen='',isolated=false,drag=null,order=[],selectSlot=()=>{},refreshNames=()=>{}
 const selection=new Set();let pairTime=0,pairName=''
 function clear(){selection.clear();pairTime=0;pairName='';for(let m of objects){scene.remove(m);m.geometry.dispose();m.material.dispose()}objects=[];motions=[];chosen='';isolated=false;dirty=true}
 dispose=()=>{cancelAnimationFrame(raf);ro.disconnect();clear();ctrl.dispose();r.dispose?.()}
 function mesh(g,col,title,x=0,y=0,z=0,opacity=1,slot=-1){
 let m=new T.Mesh(g,new T.MeshStandardMaterial({color:col,side:T.DoubleSide,roughness:.58,transparent:opacity<1,opacity,depthWrite:opacity===1}))
 m.name=title;m.position.set(x,y,z);m.userData.slot=slot;scene.add(m);objects.push(m);return m
 }
 function ball(name,color,x,y,z,a,b=a,c=a){let m=mesh(new T.SphereGeometry(1,26,18),color,name,x,y,z);m.scale.set(a,b,c);return m}
 function reset(){cam.position.set(0,test||cut||['kidneyD','retinaD','nerveD','fat','diabetes','incisor','drops','eye','timolol'].includes(k)?0:1,Math.max(compare?15.6:9,8.2/cam.aspect));ctrl.target.set(0,0,0);ctrl.update();dirty=true}
 let ro=new ResizeObserver(()=>{let w=view.clientWidth,h=view.clientHeight;if(!w||!h)return;r.setPixelRatio(Math.min(devicePixelRatio,1.6));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();reset()});ro.observe(view)
 ctrl.addEventListener('change',()=>dirty=true)
 let pause=button(bar,'Pausa',()=>{if(timeline&&time>=timeline.end)time=0;playing=!playing;pause.textContent=playing?'Pausa':'Riprendi'})
 let speed=el(bar,'select');speed.ariaLabel='Velocità';for(let n of [.5,1,2])el(speed,'option',n+'×').value=n
 speed.value=1;speed.onchange=()=>rate=+speed.value
 button(bar,'Ricentra',reset)
 function highlight(name){
 if(!name||test||onObject)selection.clear()
 if(name)selection.add(name)
 chosen=name;dirty=true
 for(let m of objects){m.visible=!isolated||m.name===name;m.userData.initialLight??=m.material.emissive.clone();if(selection.has(m.name))m.material.emissive.setHex(0x13796c);else m.material.emissive.copy(m.userData.initialLight)}
 if(!test){feed.textContent=name?(isolated?name:[...selection].join(' · ')):'Tocca per aggiungere, tocca due volte per rimuovere. Tieni premuto su una parte selezionata per isolarla.'
 if(links[k]&&findings[name])el(feed,'p',findings[name])
 if(k==='mega'&&!cut&&!segment&&!compare&&name){
  let zone=name==='Colon trasverso'||(stage===3&&/^Colon /.test(name))
  if(zone&&stage>=2)el(feed,'p','In questo esempio il lume si amplia e le haustra si appiattiscono. Osserva il movimento ridotto della parete.')
  if(name==='Retto')el(feed,'p','Il retto è il segmento terminale rappresentato. Qui la dilatazione prevale più a monte.')
 }
 if(selection.size>1&&!isolated)button(feed,'Azzera selezione',()=>highlight(''))
 if(name)button(feed,isolated?'Mostra tutto':'Isola',()=>{isolated=!isolated;highlight(name)})}
 }
 function hit(e){let b=canvas.getBoundingClientRect(),ray=new T.Raycaster();ray.setFromCamera(new T.Vector2((e.clientX-b.left)*2/b.width-1,1-(e.clientY-b.top)*2/b.height),cam);const hits=ray.intersectObjects(objects.filter(m=>m.visible&&!(k==='diabetes'&&onObject&&['Insulina','Glucosio','Granuli secretori'].includes(m.name))&&!['sangue in movimento','Direzione del flusso','Impulso nervoso · direzione','Luce · schema','Umore acqueo','Direzione del suono','Onda nella perilinfa','Impulso nervoso · direzione'].includes(m.name)&&!m.userData.percorso),false)
 return (hits.find(h=>h.object.material.opacity>.4)||hits[0])?.object}
 pinch(ctrl,r=>r.intersectObjects(objects.filter(m=>m.visible),false).find(h=>h.object.material.opacity>.4)?.point)
 let emptyPair=blankPair(),blank,manual=null,task=0,errors=0,attempts=[],taskMode=-1
 function woundTask(){
  const exam=stage===4
  function restart(){taskMode=stage;task=errors=0;attempts=[]}
  if(taskMode!==stage)restart()
  function submit(message){
   attempts.push(message);if(message)errors++
   task++;update()
  }
  reset();ctrl.enableRotate=false;ctrl.enablePan=false;ctrl.enableZoom=false
  if(task===manualSteps.length){
   dressing({mesh,ball,motions,step:5,wide:false})
   let result=el(actions,'h3','Quattro gesti completati')
   feed.textContent='Tentativi da correggere · '+errors+'. Valutazione del movimento sullo schermo. La tecnica sterile e la pressione esercitata richiedono supervisione.'
   if(!exam)localStorage.manualWound=String(errors)
   if(exam){
    result.textContent='Gesti corretti · '+(4-errors)+' / 4'
    localStorage.woundExam=String(4-errors)
    attempts.forEach((err,i)=>{el(actions,'b',manualSteps[i][1]);el(actions,'p',err?err+' '+manualSteps[i][2]:'Gesto corretto.')})
   }
   button(actions,'Nuova prova',()=>{restart();update()})
   onObject=()=>{};return
  }
  let [step,title,description,from,to,,,target]=manualSteps[task]
  dressing({mesh,ball,motions,step,wide:false})
  let label=el(actions,'h3',(task+1)+' / 4 · '+title)
  if(!exam)el(actions,'p',description)
  el(actions,'small','Esercizio su gesti selezionati del caso. La detersione mostra solo due passaggi. Per la sequenza decisionale apri Guidata.')
  let progress=el(actions,'progress');progress.hidden=exam;progress.max=1;progress.value=0
  let set=t=>{for(let fn of motions)fn(t);dirty=true}
  set(from);playing=false
  feed.textContent=exam?'Un tentativo per gesto. Revisione alla fine.':'Trascina sul paziente · '+target
  let done=false
  function fail(message){if(exam){submit(message);return}errors++;feed.textContent=message+' Riparti dal presidio indicato.';progress.value=0;set(from)}
  button(actions,'Ricomincia la prova',()=>{restart();update()})
  if(exam)button(actions,'Salta gesto',()=>submit('Gesto saltato.'))
  manual={start(m){
   if(done)return false
   if(m?.name===target||step===3&&m?.name==='Pinza')return true
   if(exam){manual.invalid=m?.name||'lo sfondo';return true}
   if(m)fail('Hai toccato '+m.name.toLowerCase()+'. Cerca '+target.toLowerCase()+'.')
   return false
  },move(dx,dy,finish){
   if(manual.invalid){if(finish)submit('Punto di presa errato. Hai toccato '+manual.invalid+'.');return}
   const distance=Math.max(38,Math.min(canvas.clientWidth,canvas.clientHeight)*.21)
   const {error,fraction,time}=gestureProgress(task,dx,dy,distance)
   if(error){if(finish)fail(error);else if(!exam)feed.textContent=error;return}
   progress.value=fraction;set(time)
   if(!finish){if(!exam)feed.textContent='Gesto · '+Math.round(100*fraction)+'%';return}
   if(fraction<.9){fail('Gesto incompleto.');return}
   done=true;progress.value=1;set(to);if(exam)return submit('')
   feed.textContent='Gesto completato. '
   button(feed,task===3?'Risultato':'Prossimo gesto',()=>{task++;update()},true)
  },cancel(){manual.invalid=null;progress.value=0;set(from)}}
  onObject=()=>{}
 }
 canvas.addEventListener('pointerdown',e=>{
 blank=null
 if(manual){
  if(!e.isPrimary){if(drag)manual.cancel();drag=null;return}
  if(manual.start(hit(e))){drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture(e.pointerId)}
  e.stopImmediatePropagation();return
 }
 if(!e.isPrimary){emptyPair(null);drag=null;ctrl.enabled=true;return}
 if(drag){drag=null;ctrl.enabled=true;return}
 let m=hit(e);if(!m){blank={x:e.clientX,y:e.clientY,id:e.pointerId};return}emptyPair(null)
 drag={x:e.clientX,y:e.clientY,m,id:e.pointerId,startAt:performance.now()}
 if(timeline&&k==='wound'&&((step===1||step===4)&&m.name.startsWith('Medicazione')||step===3&&/Pinza|Garza/.test(m.name))){
  drag.scrub=true;drag.start=time;ctrl.enabled=false;canvas.setPointerCapture(e.pointerId);e.stopImmediatePropagation()
 }
 if(test){ctrl.enabled=false;canvas.setPointerCapture(e.pointerId)}
 },true)
 canvas.addEventListener('pointermove',e=>{
 if(manual){if(drag?.id===e.pointerId)manual.move(e.clientX-drag.x,e.clientY-drag.y,false);return}
 if(blank&&Math.hypot(e.clientX-blank.x,e.clientY-blank.y)>7){blank=null;emptyPair(null)}
 if(drag?.scrub&&drag.id===e.pointerId&&timeline){
  let delta=step===3?e.clientX-drag.x:(step===4?1:-1)*(e.clientY-drag.y)
  timeline.seek(drag.start+delta*4/Math.min(245,canvas.clientHeight*.46));return
 }
 if(!test||drag?.id!==e.pointerId)return
 let scale=2*ctrl.getDistance()*Math.tan(Math.PI/10)/canvas.clientHeight,delta=new T.Vector3((e.clientX-drag.x)*scale,(drag.y-e.clientY)*scale,0).applyQuaternion(cam.quaternion)
 for(let m of objects)if(m.userData.slot===drag.m.userData.slot)m.position.copy(m.userData.base).add(delta)
 dirty=true
 })
 function release(e){
 if(manual){
  if(drag?.id===e.pointerId){let d=drag;drag=null;if(e.type==='pointercancel')manual.cancel();else manual.move(e.clientX-d.x,e.clientY-d.y,true)}
  return
 }
 if(blank?.id===e.pointerId){
  blank=null
  if(!test&&!onObject&&e.type==='pointerup'&&emptyPair(e)){pairName='';isolated=false;highlight('')}
  return
 }
 if(!drag||drag.id!==e.pointerId)return
 let {m,x,y,startAt}=drag;drag=null;ctrl.enabled=true
 if(e.type==="pointercancel")return
 let click=Math.hypot(e.clientX-x,e.clientY-y)<7
 if(!test){if(click){if(onObject){onObject(m.name);dirty=true}else{
 let now=performance.now()
 if(now-startAt>=510&&selection.has(m.name)){isolated=true;pairTime=0;highlight(m.name)}
 else if(pairName===m.name&&now-pairTime<380){selection.delete(m.name);isolated=false;pairName='';highlight([...selection].at(-1)||'')}
 else{pairName=m.name;pairTime=now;highlight(m.name)}
 }}return}
 let i=m.userData.slot
 for(let o of objects)o.position.copy(o.userData.base)
 dirty=true
 if(e.type==='pointercancel')return
 if(click)selectSlot(i)
 else{let b=canvas.getBoundingClientRect(),dist=Infinity,to=i
 for(let j=0;j<3;j++){let v=new T.Vector3((j-1)*1.6,0,0).project(cam),dx=(v.x+1)*b.width/2+b.left-e.clientX,dy=(1-v.y)*b.height/2+b.top-e.clientY,l=Math.hypot(dx,dy);if(l<dist){dist=l;to=j}}
 if(i!==to)selectSlot(i,to)}
 }
 canvas.addEventListener('pointerup',release);canvas.addEventListener('pointercancel',release)
 function tools(){
 let tube=k==='tubes',fr=!tube&&stage,match=tube&&stage===1,explore=tube&&!stage
 let labels=tube?['Citrato di sodio','Siero · SST','K₂EDTA']:fr?['10 Fr','14 Fr','18 Fr']:['22 G','20 G','18 G']
 let exams=['PT / INR','Ferritina','Emocromo'],task=[2,0,1],round=0,score=0,first=-1,done=false
 order=[2,0,1]
 let prompt=el(actions,'p'),names=el(actions,'div')
 prompt.textContent=explore?'Seleziona una provetta per leggerne l’impiego.':match?'Quale provetta per '+exams[task[0]]+'?':tube?'Da sinistra a destra, secondo la guida NHS indicata.':'Dal diametro esterno minore al maggiore.'
 function draw(){
 clear();names.replaceChildren()
 order.forEach((v,i)=>{
 let x=1.6*(i-1),name=labels[v],color=tube?[0x70bdff,0xe9aa36,0xb38adc][v]:[0x64cdc2,0x719ed8,0xe6a387][v]
 function cyl(r1,r2,h,y,col,alpha=1){return mesh(new T.CylinderGeometry(r1,r2,h,32),col,name,x,y,0,alpha,i)}
 if(tube){
 cyl(.315,.315,2.52,-.1,0xc0e7f2,.35);cyl(.29,.29,1.42,-.57,0x822136)
 cyl(.31,.31,.89,-.1,0xedece3);cyl(.36,.36,.53,1.22,color);cyl(.38,.38,.07,1.49,color)
 for(let j=0;j<20;j++){let a=j*Math.PI/10,m=cyl(.016,.016,.42,1.22,color);m.position.x+=.36*Math.cos(a);m.position.z=.36*Math.sin(a)}
 let b=ball(name,0x822136,x,-1.27,0,.29,.26,.29);b.userData.slot=i
 for(let j=0;j<8;j++)cyl(.319,.319,.015+j%3*.009,.27-.068*j,0x25364a)
 }else if(fr){
 let a=[.105,.147,.189][v];cyl(a,a,2.59,.18,0xcbe5d8);cyl(.32,a,.44,-1.22,color);cyl(.33,.33,.2,-1.54,color)
 let hole=mesh(new T.TorusGeometry(a*.82,a*.19,10,28),color,name,x,1.48,0,1,i);hole.rotation.x=Math.PI/2
 let port=ball(name,0x243546,x,1.2,a,.05,.097,.012);port.userData.slot=i
 }else{
 let a=[.052,.07,.092][v];let shaft=cyl(a,a,2.28,.47,0xcbdae3)
 let p=shaft.geometry.attributes.position
 for(let j=0;j<p.count;j++)if(p.getY(j)>0)p.setY(j,p.getY(j)+p.getX(j)*1.7)
 shaft.geometry.computeVertexNormals();cyl(.14,.28,.8,-1.05,color);cyl(.31,.31,.18,-1.51,color);cyl(.17,.17,.1,-.68,0xefeff4)
 }
 button(names,(i+1)+' · '+name,()=>selectSlot(i),first===i)
 })
 for(let m of objects)m.userData.base=m.position.clone()
 if(first>=0)highlight(labels[order[first]])
 }
 function restart(){update()}
 selectSlot=(i,j)=>{
 if(done)return
 if(explore){first=i;draw();feed.textContent=labels[order[i]]+'  →  '+exams[order[i]];return}
 if(match){
 if(j!=null)return
 let ok=order[i]===task[round];score+=Number(ok);first=i;draw()
 feed.textContent=(ok?'Corretto. ':'Da ripassare. ')+exams[task[round]]+' → '+labels[task[round]]
 if(++round===3){done=true;prompt.textContent='Risultato · '+score+'/3';button(feed,'Ripeti',restart)}
 else prompt.textContent='Quale provetta per '+exams[task[round]]+'?'
 return
 }
 if(j===undefined&&first<0){first=i;draw();return}
 let a=j===undefined?first:j;[order[i],order[a]]=[order[a],order[i]];first=-1;draw();feed.textContent='Ordine modificato. Verifica la sequenza.'
 }
 draw();feed.textContent=match||explore?'Tocca un oggetto o il suo nome.':'Trascina un oggetto su un altro o tocca due nomi per scambiarli.'
 if(!explore&&!match)button(actions,'Verifica',()=>{
 done=true;feed.textContent=(order.every((v,i)=>i===v)?'Corretto! ':'Da ripassare. ')+labels.join(' → ');button(feed,'Ripeti',restart)})
 }
 let opened=false,segment=false,cut=false,location=7.6
 function build(k,stage){
 if(k==='mega'&&!segment&&(!compare||compare==='normal'))return fullColon({mesh,ball,motions,n:stage,opened})
 if(k==='mega'&&stage===3)stage=2
 let n=stage,C=k==='crohn',U=k==='rcu',M=k==='mega',L=k==='copd',D=k==='drug',B=k==='bowel',inflamed=(C||U||M)&&n,air=L||D
 let {cos,sin,exp,PI}=Math
 if(k==='epi'){
 mesh(new T.BoxGeometry(4.5,.1,2.1),0x6abdb9,'Membrana basale',0,-.8)
 let y=-.75
 for(let l=0;l<(n===3?4:1);l++){
 let h=n===3?[.67,.51,.31,.14][l]:[.16,.65,1.45][n]
 for(let i=0;i<6;i++)for(let j=0;j<3;j++){
 let x=(i-2.5)*.705,z=(j-1)*.66
 mesh(new T.BoxGeometry(.676,h*.96,.636),[0xe9a3a6,0xe99599,0xffb299,0xffcbb2][l],n===3?['Strato basale','Strato intermedio','Strato intermedio','Strato superficiale'][l]:'Cellula epiteliale',x,y+h/2,z,.62)
 ball('Nucleo',0x542764,x,y+h*.42,z,.17,h*.235,.16)
 }y+=h
 }cam.position.y=4;ctrl.update();return
 }
 let end=L?.5:2.17,span=end+2.17,scale=L?.72:1
 let layers=air?['Mucosa bronchiale','Sottomucosa','Muscolatura liscia','Parete esterna']:['Mucosa','Sottomucosa','Tonaca muscolare','Sierosa']
 let colors=[inflamed&&!C?0xcc4148:0xe98e83,0xf5c29d,0xaf4547,0xf3b5a4]
 function patch(x){return exp(-((x+.86)**6)/.055)+exp(-((x-.91)**6)/.13)}
 function radius(x,a,j){
 let t=[0,.11,.21,.38,.42][j],f=j/layers.length,noise=sin(14*x+sin(a*9))*cos(11*a+x)
 let r=.86+t+.021*noise*(1-f)
 if(C&&n){
 let p=patch(x),split=Math.pow(Math.abs(sin(x*9+.45*sin(a*7))*cos(a*7+x)),.45)
 r+=p*((.24*f-.15)+(1-f)*(.24-.37*split))
 if(n===2)r-=.47*exp(-((x-.91)**2)/.17)*(1-f)
 }
 if((U||M)&&n)r+=(.035*noise+.075*Math.pow(Math.max(0,cos(7*x+sin(a*6))*sin(9*a+2*x)),3))*(1-f)
 if(M&&n===2)r+=.61-.23*f
 if((D&&n<2)||(L&&n===1))r-=.36*(1-f)
 return scale*r
 }
 let wave=B||M
 for(let layer=0;layer<layers.length;layer++){
 let vs=[],ids=[],rgb=[],meta=[],nx=72,na=60,g=new T.BufferGeometry()
 for(let b=0;b<2;b++)for(let i=0;i<=nx;i++)for(let j=0;j<=na;j++){
 let x=-2.17+i*span/nx,a=2.38+4.66*j/na,r=radius(x,a,layer+b)
 let col=new T.Color(colors[layer])
 if((U||M)&&n&&layer===0)col.lerp(new T.Color(0x89132c),.25+.22*sin(x*17+a)*cos(a*13))
 if(C&&n)col.lerp(new T.Color(layer?0xa63336:0xc52c41),.76*patch(x))
 rgb.push(col.r,col.g,col.b);vs.push(x,r*cos(a),r*sin(a));meta.push([x,r*cos(a),r*sin(a)])
 }
 let stride=na+1,len=(nx+1)*stride
 function quad(a,b,c,d){ids.push(a,b,d,b,c,d)}
 for(let i=0;i<nx;i++)for(let j=0;j<na;j++){
 let a=i*stride+j,b=a+len;quad(a,a+stride,a+stride+1,a+1);quad(b,b+1,b+stride+1,b+stride)
 }
 for(let i=0;i<nx;i++)for(let j of [0,na]){let a=i*stride+j;quad(a,a+len,a+len+stride,a+stride)}
 for(let j=0;j<na;j++)for(let i of [0,nx]){let a=i*stride+j;quad(a,a+1,a+len+1,a+len)}
 g.setIndex(ids);g.setAttribute('position',new T.Float32BufferAttribute(vs,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
 let m=mesh(g,0xffffff,layers[layer]);m.material.vertexColors=true;if(gut)m.userData.wall=layer
 if(wave)motions.push(t=>{let p=g.attributes.position
 for(let i=0;i<meta.length;i+=stride){let x=meta[i][0],q=1-(M&&n===2?.014:.18)*exp(-((x+3-t%6)**2)/.32)
 for(let j=i;j<i+stride;j++){p.setY(j,meta[j][1]*q);p.setZ(j,meta[j][2]*q)}}
 p.needsUpdate=true;g.computeVertexNormals()})
 }
 if(B&&!n)for(let i=0;i<22;i++)for(let j=0;j<7;j++){
 let x=-2+i*.19,a=3.19+j*.45+.09*sin(i+j),m=ball('Villi del tenue',0xffb196,x,.78*cos(a),.78*sin(a),.053,.126,.054)
 m.rotation.x=a;motions.push(t=>{let q=1-.18*exp(-((x+3-t%6)**2)/.32);m.position.y=.78*q*cos(a);m.position.z=.78*q*sin(a)})}
 if(C&&n){
 for(let side of [-.86,.91])for(let i=0;i<5;i++){
 let x=side+.055*sin(i*1.65),a=3.7+.26*i,rr=radius(x,a,0)
 let groove=ball('Fissurazioni della mucosa',0x892834,x,rr*cos(a),rr*sin(a),.037,.074,.15);groove.rotation.x=a
 }}
 if(C&&n>=3){
 let points=[[.87,-.56,-.32],[.96,-1.18,-.34],[1.3,-1.58,.04],[1.81,-1.61,.64]].map(a=>new T.Vector3(...a))
 mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points),30,.102,14,false),0xba5246,n===3?'Tramite fistoloso · estremità schematica':'Tramite penetrante')
 if(n===4){ball('Parete della raccolta',0x942d31,1.7,-1.55,.62,.48,.41,.42);ball('Raccolta purulenta',0xe8c271,1.7,-1.55,.83,.36,.31,.32)}
 }
 if(U&&n)for(let j=0;j<20;j++){
  let x=-2+j*.21,a=3.36+1.93*(.5+.5*sin(j*4.3)),r=radius(x,a,0)
  let erosion=ball('Erosioni superficiali',0xe8b585,x,r*cos(a),r*sin(a),.074+.028*cos(j),.024,.084);erosion.rotation.x=a
 }
 if(U&&n>=2)for(let i=0;i<22;i++){
 let a=3.46+i%5*.53,x=-1.98+i*.183
 ball(n===2?'Pseudopolipo':'Sanguinamento mucoso',n===2?0xd2575c:0x8e0016,x,.78*cos(a),.78*sin(a),.085,n===2?.16:.084,n===2?.18:.09)}
 if(L){
 let leftLung=ball('Polmone · contesto anatomico',0xb96c73,-.35,.53,-1.05,1.08,1.62,.34),rightLung=ball('Polmone · contesto anatomico',0xb96c73,.85,.53,-1.05,1.08,1.62,.34)
 for(let lung of [leftLung,rightLung]){lung.material.transparent=true;lung.material.opacity=.11;lung.material.depthWrite=false}
 let airwayPoints=[[-2.05,.03,-.82],[-1.42,.03,-.82],[-.95,.18,-.86],[-.48,.5,-.94]].map(v=>new T.Vector3(...v))
 mesh(new T.TubeGeometry(new T.CatmullRomCurve3(airwayPoints),28,.09,14,false),0xe2b7a3,'Bronco · percorso verso gli alveoli')
 if(n===1)for(let i=0;i<16;i++)ball('Muco',0xe3c781,-1.93+i*.14,-.27,.065*sin(i),.16,.11+.06*sin(i),.13)
 for(let j=0;j<(n===2?4:16);j++){let a=j*2.4,f=.24+.57*(j%5)/5,m=ball(n===2?'Spazi aerei confluenti':'Alveoli · dettaglio separato',0xecaaa5,1.66+.85*f*cos(a),1.25*f*sin(a),.32*sin(j),1)
 motions.push(t=>m.scale.setScalar(n===2?.518+.027*sin(2*t):.291+(n===1?.027:.06)*sin(2*t)))}
 if(n===2)for(let j=0;j<14;j++){let a=j*2.1,f=.34+.5*(j%4)/4;ball('Residui dei setti alveolari',0xb95c63,1.66+.82*f*cos(a),1.25*f*sin(a),.31*sin(j),.055,.16,.045)}
 }
 if(D&&n===1)for(let j=0;j<36;j++){let m=ball('Particelle inalate',0x80eaea,0,0,0,.046)
 motions.push(t=>{let q=(t*.42+j*.112)%1;m.position.set(-2.16+q*(2+2*sin(j)**2),q*.48*cos(j),q*.48*sin(j))})}
 }
 let timeline=null,step=0,wide=true,answers=[],caseMode=-1
 function practiceCase(ctx){
  if(caseMode!==stage){caseMode=stage;answers=[];step=0;wide=true}
  let p=procedure[k],steps=p.steps,done=step===steps.length
  if(['cvp','picc','cvc'].includes(k))access({...ctx,n:{cvp:0,picc:1,cvc:3}[k],procedureMode:true})
  if(k==='vteCare')vascularScene({...ctx,k:'vte',n:[0,1,1,2,3,3,3][step]})
  if(k==='otic')gocce(ctx,step)
  if(k==='drops'){
   eyeCare(ctx,Math.min(step,5))
   if(motions.length)button(actions,'Rivedi il gesto',()=>{time=0;playing=true;pause.textContent='Pausa';dirty=true})
  }
  if(k==='wound'){
   dressing({mesh,ball,motions,step:Math.min(step,5),wide})
   button(actions,wide?'Ingrandisci ferita':'Paziente intero',()=>{wide=!wide;reset();update()})
   button(actions,'Rivedi animazione',()=>{time=0;playing=true;pause.textContent='Pausa';dirty=true})
  }
  if(motions.length&&['wound','drops','otic'].includes(k)&&!done){
   let end=k==='wound'?4:step===3?1.3:1
   let seek=el(actions,'input')
   seek.type='range';seek.min=0;seek.max=end;seek.step=.01;seek.ariaLabel='Avanzamento del gesto';seek.style.cssText='width:100%;accent-color:#69dcca'
   timeline={end,seek:t=>{
    playing=false;pause.textContent='Riprendi';time=Math.min(end,Math.max(0,t));seek.value=time
    for(let f of motions)f(time)
    dirty=true
   },sync:()=>seek.value=time}
   seek.oninput=()=>timeline.seek(+seek.value)
   if(stage===1){
    timeline.seek(step===3&&k==='wound'?.32:0)
    el(actions,'small',k!=='wound'?'Scorri per controllare il gesto.':(step===3?'Trascina la pinza verso destra':step===1?'Trascina la medicazione verso l’alto':'Trascina la medicazione verso il basso')+' oppure usa il cursore. Movimento vincolato, valutazione delle sole risposte.')
   }
  }
  if(done){
   let score=answers.filter(Boolean).length
   feed.textContent=stage?'Risultato · '+score+' / '+steps.length:'Sequenza completata'
   if(stage){
    localStorage['case-'+k]=score+'/'+steps.length
    steps.forEach(([h,q,c,w,f],i)=>{if(!answers[i]){el(actions,'b',h);el(actions,'p',c+'. '+f)}})
   }
   button(actions,'Ripeti',()=>{step=0;answers=[];update()})
   return ()=>{}
  }
  let [h,q,c,w,f]=steps[step]
  el(actions,'h3',(step+1)+' / '+steps.length+' · '+h)
  el(actions,'p',q)
  function next(){step++;wide=false;playing=true;pause.textContent='Pausa';update()}
  function advance(){button(feed,step===5?'Concludi':'Avanti',next,true)}
  if(stage===0){
   el(actions,'b',c);feed.textContent=f;advance()
   if(step)button(feed,'Indietro',()=>{step--;update()})
  }else{
   let row=el(actions,'div')
   for(let option of Math.random()<.5?[c,w]:[w,c])button(row,option,()=>{
    answers[step]=option===c
    if(stage===2)return next()
    row.remove();feed.textContent=(option===c?'Corretto. ':'Da rivedere. ')+f;advance()
   })
   feed.textContent=stage===1?'Seleziona una risposta.':'Valutazione alla fine del caso.'
  }
  return name=>{for(let m of objects)m.material.emissive.setHex(m.name===name?0x154943:0);tag.textContent=name}
 }
 let body=null,loading=false,lastFinding=1
 const profile={bare:false,deep:false,amount:.75,side(){cam.position.set(ctrl.getDistance(),0,0);ctrl.update()}}
 update=()=>{
 if(k==='fat'&&!body){
  if(loading)return
  loading=true;tag.textContent='Caricamento delle geometrie dell’atlante…'
  bodyForLab().then(data=>{if(!desk.isConnected)return;body=data;update()}).catch(()=>{loading=false;tag.textContent='Modello non disponibile. Riprova dalla scheda.'})
  return
 }
 timeline=null;drag=null;ctrl.enabled=true;clear();rail.scrollTop=0;actions.replaceChildren();feed.replaceChildren();time=0;if(!cam.userData.ready||test){reset();cam.userData.ready=true}
 onObject=null;manual=null;ctrl.enableZoom=ctrl.enableRotate=true
 if(k==='wound'&&stage>=3)woundTask()
 else if(test)tools();else{
 let context={k,mesh,ball,motions,n:stage,actions,feed,button:(p,t,f)=>button(p,t,()=>{f();dirty=true}),el,cam,ctrl}
 if(nuoveScene[k])onObject=nuoveScene[k](context)||null
 else if(['apix','vte'].includes(k))vascularScene(context)
 else if(['otitis','cipro'].includes(k))earScene(context)
 else if(['eye','timolol'].includes(k))eyeball(context)
 else if(links[k]){
  complicationScene(context)
  el(actions,'p',prompts[k][stage])
  if(k==='kidneyD')button(actions,'Vista delle fenestrature',()=>{cam.position.set(0,7,5);ctrl.target.set(0,0,0);ctrl.update()})
  if(stage)button(actions,'Confronta con il riferimento',()=>{lastFinding=stage;choices.children[0].click()})
  else button(actions,'Mostra alterazione',()=>choices.children[lastFinding].click())
 }
 else if(k==='diabetes'){
  metabolism(context);el(actions,'p',explanation[stage])
  let legend=el(actions,'p','● Insulina');legend.style.color='#66eddb'
  let marker=el(actions,'p','⬢ Glucosio');marker.style.color='#ffc55e'
 }
 else if(k==='fat')adiposity(context,body,profile,()=>{reset();update()},()=>{dirty=true})
 else if(k==='incisor')incisor(context)
 else if(k==='plaque'){
  arteryModel(context)
  el(actions,'p',['Parete di riferimento. Il flusso procede da sinistra a destra nella vista iniziale.','Intima in sezione. Le cellule e le gocce lipidiche sono ingrandite.','Il cappuccio separa il nucleo lipidico dal lume.','Una possibile complicanza. Cerca la discontinuità sotto il trombo.','Esempio di occlusione. Il flusso anterogrado si interrompe localmente.'][stage])
  button(actions,'Confronta con la tromboembolia venosa',()=>open('vte'))
 }
 else if(k==='access')access(context)
 else if(k==='skin'||k==='bone')tissues(context)
 else if(k==='stomach'||k==='liver')viscera(context)
 else if(k==='valves')valves(context)
 else if(k==='copd')onObject=acinus(context)
 else if(procedure[k])onObject=practiceCase(context)
 else if(['cycle','circulation','neuron','vedo','renal'].includes(k)){
 onObject=advanced({k,n:stage,mesh,ball,motions,actions,feed,button:(p,t,f)=>button(p,t,()=>{f();dirty=true}),el,stages,update})
 }else{
  if(k==='mega'&&cut){
   let move=fullColon({mesh,ball,motions,n:stage,cut:true})
   let name=el(actions,'h3')
   let input=el(actions,'input')
   input.type='range';input.min=1.1;input.max=21.6;input.step=.025;input.style.width='100%';input.setAttribute('aria-label','Posizione della sezione')
   function slide(t){location=t;input.value=t;name.textContent=move(t);dirty=true}
   input.oninput=()=>slide(+input.value)
   slide(location)
   for(let [t,label] of [[2.55,'Ascendente'],[7.6,'Trasverso'],[13.8,'Discendente'],[18.4,'Sigma']])button(actions,label,()=>slide(t))
   el(actions,'p','Le sezioni sono orientate di fronte e alla stessa scala. Scorri dal cieco al retto. Il calibro è illustrativo e non esprime misure cliniche.')
   button(actions,'Torna al colon intero',()=>{cut=false;reset();update()})
   lower.hidden=true
  }else{
  if(k==='mega'&&(!compare||compare==='normal')){
   button(actions,'Confronta il lume',()=>{cut=true;segment=false;compare='';compareSelect.value='';otherSelect.hidden=true;reset();update()})
   button(actions,segment?'Colon intero':'Strati della parete',()=>{segment=!segment;update()})
   if(!segment)button(actions,opened?'Vista esterna':'Apri il lume',()=>{opened=!opened;update()})
  }
  build(k,stage)
  if(gut){
   lower.hidden=!compare
   if(compare){
    const first=objects.length,key2=compare==='normal'?k:compare,stage2=compare==='normal'?(k==='bowel'?stage:0):otherStage
    build(key2,stage2)
    objects.forEach((m,i)=>{m.userData.pane=i<first?1:-1;m.userData.origin=m.position.clone()})
    lower.textContent=catalog[key2][0]+' · '+catalog[key2][3][stage2]
   }
  }
 }
 }
 if(!onObject){highlight('')
 if((targets[k]||nuoveScene[k])&&(k!=='mega'||(!segment&&!cut&&!compare))){
 let b=button(actions,'Esercitati sul modello',()=>{
  if(!targets[k]||automatici.has(k)){ // sceglie solo strutture davvero visibili dalla vista attuale
   automatici.add(k);const viste=new Map(),q=new T.Raycaster(),vivi=objects.filter(m=>m.visible&&!m.userData.percorso)
   cam.updateMatrixWorld()
   for(let i=0;i<22;i++)for(let j=0;j<22;j++){q.setFromCamera(new T.Vector2(-.86+i*.082,-.86+j*.082),cam);const h=q.intersectObjects(vivi,false).find(h=>h.object.material.opacity>.4);if(h)viste.set(h.object.name,(viste.get(h.object.name)||0)+1)}
   const nomi=[...viste].filter(a=>a[1]>1).sort((a,b)=>b[1]-a[1]).map(a=>a[0]).slice(0,8)
   if(nomi.length<2){feed.textContent='Avvicina o ruota il modello, poi riprova.';return}
   (targets[k]??=[])[stage]=nomi
  }
  onObject=touchChallenge({k,n:stage,objects,el,button,actions,feed,update,render:()=>dirty=true,rail})},true)
 actions.prepend(b)
 }
 let list=el(actions,'details');el(list,'summary','Strutture selezionabili');for(let s of new Set(objects.map(m=>m.name)))if(!/sangue in movimento|Sagoma corporea/.test(s))button(list,s,()=>{isolated=false;highlight(s)})}}
 if(procedure[k]&&!['vteCare','otic','drops','wound','cvp','picc','cvc'].includes(k)){
  view.style.display='none';rail.style.gridColumn='1/-1';rail.style.width='min(100%,760px)';rail.style.margin='auto';rail.style.maxHeight='100%';desk.style.gridTemplateRows='auto minmax(0,1fr)'
 }
 tag.textContent=manual?'Gesto guidato · trascina sul modello':cut?'Sinistra · sano     /     Destra · '+stages[stage]:compare?title+' · '+stages[stage]:test?'Ruota dallo sfondo · pizzica per lo zoom':'Trascina per ruotare · pizzica per lo zoom'
 pause.style.display=speed.style.display=motions.length&&!manual?'':'none'
 }
 function frame(now){raf=requestAnimationFrame(frame);let dt=now-last;if(dt<(gl?32:90))return;last=now
 if(playing&&motions.length){time+=Math.min(.15,dt/1000)*rate;if(timeline){if(time>=timeline.end){time=timeline.end;playing=false;pause.textContent='Rivedi'}timeline.sync()}for(let fn of motions)fn(time);dirty=true}
 if(dirty){
  cam.updateMatrixWorld()
  if(cut)for(let m of objects)m.position.set(m.name==="Sezione sana"?-1.27:1.27,0,0).applyQuaternion(cam.quaternion)
  if(compare){
   let up=new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).multiplyScalar(ctrl.getDistance()*.148)
   for(let m of objects)m.position.copy(m.userData.origin).addScaledVector(up,m.userData.pane)
  }
  r.render(scene,cam);dirty=false;canvas.dataset.tri=r.info?.render?.triangles;canvas.dataset.calls=r.info?.render?.calls}}
 update();raf=requestAnimationFrame(frame)
 }
 open(key)
}

