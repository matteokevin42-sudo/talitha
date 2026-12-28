import {proteggi} from './grafica.js'
import {planeLabels} from './sliceGuide.js'
import {pinch,blankPair} from './gesture.js'
import * as T from 'three'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import segments from './segmenti.json'
import {gunzipSync} from 'fflate'

const palette=[0,0x9861a8,0xda7060,0xda7060,0x78914d,0xe29d87,0x9e4545,0xec9785,0xcb3134,0x286fb4,0xe0b95e,0xffcf6b,0xffcf6b,0xf6b18c,0xc27659,0xce8086,0xc37881,0xdb8d88,0xe29c96,0xe29c96,0xe09b68,0xebe0c3,0xe19576]
const shuffle=items=>{let a=items.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function pairedStudy({k,grid,actions,software,el,button,signal,size,zscale,paint,locate,activate}){
 const meta=segments[k],voxelCount=size.reduce((a,b)=>a*b),names=new Map(meta.map(r=>[r.id,r.title]))
 const panel=el(actions,'div','','annotate'),message=el(panel,'div','Carico le annotazioni…'),commands=el(panel,'div'),test=el(panel,'div')
 actions.prepend(panel)
 let evaluatePoint,mask,chosen=0,shown=true,pair=false,view,closed=false,quiz=null,pos,axis
 function choose(id,jump=true){
  chosen=id;select.value=String(id)
  if(jump&&id)locate(meta.find(e=>e.id===id).point.slice())
  paint()
 }
 let select=el(commands,'select');select.ariaLabel='Struttura annotata';el(select,'option','Seleziona un organo').value=0
 for(let r of meta)el(select,'option',r.title).value=r.id
 select.onchange=()=>choose(+select.value)
 let live=false,lastSlice=''
 const mode=button(commands,'Guida per sezione',()=>{
  live=!live;lastSlice='';mode.textContent=live?'Chiudi guida':'Guida per sezione'
  hints.hidden=!live
  paint()
 })
 const hints=el(commands,'div');hints.hidden=true
 function guide(p,ax){
  let key=ax+'-'+p[ax]
  if(lastSlice===key)return
  lastSlice=key;hints.replaceChildren()
  let rows=planeLabels(mask,size,ax,p[ax])
  el(hints,'small',rows.length?'Annotazioni sul piano attivo · tocca per centrare':'Nessuna annotazione su questo piano')
  for(let row of rows)button(hints,names.get(row.code),()=>{
   locate(row.p.slice());shown=true;overlay.textContent='Nascondi contorni';choose(row.code,false)
  })
 }
 let overlay=button(commands,'Nascondi contorni',()=>{shown=!shown;overlay.textContent=shown?'Nascondi contorni':'Mostra contorni';paint()})
 let three=button(commands,'Affianca 3D',()=>toggle(!pair))
 function toggle(value){
  if(!mask)return
  if(!view&&value)view=sceneForStudy({grid,mask,meta,size,zscale,software,el,voxelCount,choose})
  pair=value
  if(view)view.box.hidden=!pair
  grid.classList.toggle('paired',pair)
  three.textContent=pair?'Tre piani':'Affianca 3D'
  paint()
 }
 function query(){
  if(!quiz)return
  let row=quiz.tasks[quiz.i]
  test.replaceChildren()
  el(test,'b','Prova '+(quiz.i+1)+' di '+quiz.tasks.length+(quiz.touch?' · Tocca '+row.title.toLowerCase()+' nella sezione principale.':' · Quale struttura attraversa il mirino?'))
  locate(row.point.slice());paint()
  if(quiz.touch){
   evaluatePoint=(p)=>{
    if(!quiz||quiz.reveal)return
    const id=mask[p[0]+size[0]*(p[1]+size[1]*p[2])]
    locate(id===row.id?p:row.point.slice())
    respond({id})
   }
   return
  }
  let answers=shuffle([row,...shuffle(meta.filter(a=>a.id!==row.id)).slice(0,3)])
  for(let answer of answers)button(test,answer.title,()=>respond(answer))
  function respond(answer){
   let ok=row.id===answer.id
   if(ok)quiz.score++
   let stats=JSON.parse(localStorage.imageScores||'{}'),stat=stats[k]||{ok:0,n:0,errors:[]}
   stat.n++;stat.ok+=Number(ok);stat.errors=stat.errors.filter(id=>id!==row.id)
   if(!ok)stat.errors.push(row.id)
   stats[k]=stat;localStorage.imageScores=JSON.stringify(stats)
   quiz.reveal=true;chosen=row.id;paint()
   test.replaceChildren();el(test,'p',(ok?'Corretto. ':'Da ripassare. ')+row.title+' · '+quiz.score+' su '+(quiz.i+1))
   button(test,quiz.i+1===quiz.tasks.length?'Termina':'Successiva',()=>{
    if(++quiz.i===quiz.tasks.length)end()
    else{quiz.reveal=false;chosen=0;query()}
   },true)
  }
 }
 function start(retry=false,touch=false){
  let errors=JSON.parse(localStorage.imageScores||'{}')[k]?.errors||[]
  let tasks=shuffle(meta.filter(r=>!retry||errors.includes(r.id))).slice(0,5)
  if(!tasks.length||!pos)return
  toggle(false);commands.hidden=true;chosen=0;quiz={tasks,touch,i:0,score:0}
  cancel.hidden=false;activate(true);query()
 }
 function end(){
  let score=quiz.score,count=quiz.i+Number(!!quiz.reveal)
  evaluatePoint=null;quiz=null;cancel.hidden=true;commands.hidden=false;activate(false)
  select.value=String(chosen);test.replaceChildren();el(test,'p',count?'Risposte corrette · '+score+' su '+count:'Prova interrotta')
  paint();retryButton.hidden=!JSON.parse(localStorage.imageScores||'{}')[k]?.errors?.length
 }
 button(commands,'Riconosci sul volume',()=>start(),true)
 button(commands,'Trova sulla sezione',()=>start(false,true))
 let retryButton=button(commands,'Ripassa gli errori',()=>start(true))
 retryButton.hidden=!JSON.parse(localStorage.imageScores||'{}')[k]?.errors?.length
 let cancel=button(panel,'Esci dalla prova',end);cancel.hidden=true;commands.hidden=true
 fetch(k+'.lab',{signal}).then(r=>r.arrayBuffer()).then(raw=>{
  if(closed)return
  let a=new Uint8Array(raw)
  if(a[0]===31)a=gunzipSync(a)
  if(a.length!==voxelCount+meta.reduce((s,e)=>s+6*(e.v+e.f),0))throw Error()
  mask=a;paint()
 }).catch(()=>{message.textContent='Annotazioni non disponibili. Sono accessibili le sezioni originali.'})
 return {
  projection(on){panel.hidden=on;if(on&&pair)toggle(false)},
  target(p){if(quiz?.touch&&!quiz.reveal)evaluatePoint?.(p)},
  click(p){if(quiz)return false;if(mask){chosen=mask[p[0]+size[0]*(p[1]+size[1]*p[2])];select.value=String(chosen)}return true},
  frame(p,ax){
   pos=p;axis=ax
   if(!mask)return
   commands.hidden=!!quiz; if(quiz&&!quiz.reveal)message.textContent=quiz.touch?'Scegli un punto interno alla struttura.':'Identifica la struttura al centro delle linee.'
   else message.textContent=chosen?names.get(chosen):'Tocca un organo annotato o sceglilo dalla lista.'
   if(live&&!quiz){
    guide(p,ax)
    let id=mask[p[0]+size[0]*(p[1]+size[1]*p[2])]
    chosen=id;select.value=String(id);message.textContent='Mirino · '+(names.get(id)||'area senza annotazione')
   }
   if(pair)view.update(pos,axis,chosen)
   if(quiz?.touch&&!quiz.reveal)return {hideAim:true}
   if((!quiz&&!shown)||quiz&&!quiz.reveal||!chosen)return
   return {mask,chosen}
  },
  dispose(){closed=true;view?.dispose();mask=null}
 }
}

export const frontX=(x,width)=>width/2-x
function sceneForStudy({grid,mask,meta,size,zscale,software,el,voxelCount,choose}){
 const box=el(grid,'div','','scan scan3d'),canvas=el(box,'canvas'),title=el(box,'small','3D · Ruota per orientarti')
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true}),renderer=gl?new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true}):software(canvas,true)
 proteggi(renderer,canvas,()=>render())
 let scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.1,5000),controls=new OrbitControls(cam,canvas)
 let extent=[size[0],size[2]*zscale,size[1]],span=Math.max(...extent),offset=voxelCount,parts=[]
 const map=(x,y,z)=>[frontX(x,size[0]),(z-size[2]/2)*zscale,y-size[1]/2]
 for(let r of meta){
  let xyz=new Uint16Array(mask.buffer,mask.byteOffset+offset,r.v*3);offset+=xyz.byteLength
  let idx=new Uint16Array(mask.buffer,mask.byteOffset+offset,r.f*3).slice();offset+=idx.byteLength
  for(let i=0;i<idx.length;i+=3){let tmp=idx[i];idx[i]=idx[i+1];idx[i+1]=tmp}
  let coords=new Float32Array(xyz.length)
  for(let i=0;i<xyz.length;i+=3)coords.set(map(xyz[i]/2,xyz[i+1]/2,xyz[i+2]/2),i)
  let g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(coords,3));g.setIndex(new T.BufferAttribute(idx,1));g.computeVertexNormals()
  let m=new T.Mesh(g,new T.MeshStandardMaterial({color:palette[r.id],side:T.DoubleSide,roughness:.65}))
  m.userData.code=r.id;parts.push(m);scene.add(m)
 }
 let light=new T.DirectionalLight(0xffefd9,2.4);light.position.set(-1,2,3);scene.add(light,new T.HemisphereLight(0xffffff,0x7799aa,1.8))
 const frame=new T.Mesh(new T.BoxGeometry(1,1,1),new T.MeshStandardMaterial({color:0x44eada,transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide}))
 let dot=new T.Mesh(new T.SphereGeometry(span*.014,14,10),new T.MeshStandardMaterial({color:0xffe491,emissive:0xa48225,depthTest:false,transparent:true}))
 dot.renderOrder=10;scene.add(frame,dot)
 let dirty=0
 function render(){if(!dirty&&!box.hidden)dirty=requestAnimationFrame(()=>{dirty=0;cam.updateMatrixWorld();renderer.render(scene,cam)})}
 controls.enablePan=false;controls.minDistance=span*.45;controls.maxDistance=span*6
 controls.addEventListener('change',render)
 function reset(){cam.position.set(0,0,1).normalize().multiplyScalar(span*1.95/Math.min(1,cam.aspect));controls.target.set(0,0,0);controls.update();render()}
 let ro=new ResizeObserver(()=>{let w=box.clientWidth,h=box.clientHeight;if(!w||!h)return
  renderer.setPixelRatio(Math.min(1.5,devicePixelRatio));renderer.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();reset()})
 let front=el(box,'button','Vista anteriore')
 front.style.cssText='position:absolute;bottom:6px;right:6px;font-size:12px';front.onclick=reset
 ro.observe(box)
 let start
 pinch(controls,r=>r.intersectObjects(parts,false)[0]?.point)
 canvas.onpointercancel=()=>start=null
 canvas.onpointerdown=e=>start=e.isPrimary?[e.clientX,e.clientY]:null
 canvas.onpointerup=e=>{
  if(!start||Math.hypot(e.clientX-start[0],e.clientY-start[1])>5)return
  let b=canvas.getBoundingClientRect(),ray=new T.Raycaster()
  ray.setFromCamera({x:2*(e.clientX-b.left)/b.width-1,y:1-2*(e.clientY-b.top)/b.height},cam)
  let hits=ray.intersectObjects(parts,false),hit=hits.find(x=>x.object.material.opacity===1)||hits[0]
  if(hit)choose(hit.object.userData.code)
 }
 return {box,update(pos,axis,chosen){
  let j=[0,2,1][axis],p=map(...pos)
  frame.scale.set(...extent);frame.scale.setComponent(j,.42);frame.position.set(0,0,0);frame.position.setComponent(j,p[j]);dot.position.set(...p)
  for(let m of parts){
   let fade=!!chosen&&m.userData.code!==chosen
   m.material.transparent=fade;m.material.opacity=fade?.095:1;m.material.depthWrite=!fade
  }
  render()
 },dispose(){cancelAnimationFrame(dirty);ro.disconnect();controls.dispose()
 for(let m of [...parts,frame,dot]){m.geometry.dispose();m.material.dispose()}renderer.dispose?.()}}
}

