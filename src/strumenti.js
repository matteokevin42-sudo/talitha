// Strumenti di esplorazione dell'atlante: nascondi, sfuma, colora, etichetta, dissezione a strati, albero anatomico,
// origini e inserzioni, reperi ossei, disegno, immagine, percorsi personali, scorciatoie. Codice e grafica originali.
import * as T from 'three'
import {gunzipSync} from 'fflate'
import {schedaMuscolo,CAMPI} from './muscoli.js'
import {TOUR} from './tour.js'
const TINTE=[['Rosso','e5484d'],['Arancio','f28b30'],['Giallo','f0cf4a'],['Verde','46b87a'],['Azzurro','4aa8e8'],['Viola','9a78e0'],['Rosa','ea8fb8'],['Bianco','f4f1ea']]
const GESTI={sel:['mouse-pointer-2','Seleziona','Tocca una struttura per vederne nome e scheda.'],nascondi:['eye-off','Nascondi','Ogni tocco toglie una struttura e scopre ciò che sta sotto.'],sfuma:['droplet','Sfuma','Ogni tocco rende trasparente una struttura.'],colora:['paintbrush','Colora','Ogni tocco applica il colore scelto.'],etichetta:['tag','Etichetta','Tocca un punto del modello e scrivi il testo.']}
const SFONDI={notte:['Notte',''],grafite:['Grafite','radial-gradient(ellipse 60% 80% at 50% 45%,#3c4148,#23272c 70%,#17191c)'],nero:['Nero','#000'],carta:['Chiaro','radial-gradient(ellipse 60% 80% at 50% 45%,#ffffff,#e6ebf0 75%,#d3dbe3)']}
const SUPERFICIALI=/trapezius|Latissimus|deltoid|pectoralis major|External abdominal|Rectus abdominis|Gluteus maximus|Sartorius|Rectus femoris|Vastus (lateralis|medialis)|biceps brachii|(Lateral|Long) head of triceps|Flexor carpi radialis|flexor carpi ulnaris|Palmaris|Brachioradialis|Extensor carpi radialis longus|^Extensor digitorum\.|Extensor digiti|extensor carpi ulnaris|gastrocnemius\.|Tibialis anterior muscle|Gracilis|Semitendinosus|Long head of biceps femoris|Tensor fasciae|Sternocleido|Platysma|Zygomat|Risorius|Orbicularis|orbicularis|Levator (labii|nasol|anguli)|Depressor|Frontalis|Occipitalis|Temporoparietalis|Epicranial|Superficial part of masseter|Calcaneal tendon|Serratus anterior|Procerus|Nasalis|Mentalis|Corrugator|superficialis/
const LIVELLI=[['Cute','Superficie del corpo.',['Cute','Unghie']],['Fasce','Fasce profonde, setti e aponeurosi.',['Fasce','Muscoli','Unghie']],['Muscoli superficiali','Primo piano muscolare.',['Muscoli','Scheletro']],['Muscoli profondi','I muscoli superficiali sono rimossi.',['Muscoli','Scheletro']],['Vasi e nervi','Arterie, vene e nervi sullo scheletro.',['Arterie','Vene','Nervoso','Scheletro']],['Organi','Visceri di torace, addome e pelvi.',['Scheletro','Cuore','Respiratorio','Digerente','Visceri','Ghiandole']],['Legamenti e ossa','Articolazioni e scheletro.',['Articolazioni','Scheletro']],['Scheletro','Solo ossa e cartilagini.',['Scheletro']]]
const lsg=(k,d)=>{try{return JSON.parse(localStorage[k])??d}catch{return d}},lss=(k,v)=>{try{localStorage[k]=JSON.stringify(v);return true}catch{return false}}
const dato=async f=>{const r=await fetch(f+'?v=8');if(!r.ok)throw Error(f);return r}
export function strumenti(X){
 const {S,main,canvas,html,panel,put,add,toast,name,get,parts,scene,cam,controls,renderer,render,refresh,fly,load,scarica}=X
 const nascosti=new Set(),sfumati=new Set(),tolti=new Set(),colori=new Map();let etichette=[],resto=false
 let gesto='sel',tinta=TINTE[0][1],storia=[],futuro=[],gruppoIns=null,insDati=null,mappa=false,insAttive=[],pin=null,dove=null,tour=null,segni=[]
 const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
 const livello=el('div');livello.id='mie';main.append(livello)
 const barra=el('div','bar');barra.id='annulla';barra.hidden=true;main.append(barra)
 const avviso=el('div');avviso.id='gesto';avviso.hidden=true;main.append(avviso)
 // ---------- stato e cronologia
 const scatto=()=>({n:[...nascosti],s:[...sfumati],c:[...colori],r:resto,e:etichette.map(a=>({...a}))})
 function applica(a){nascosti.clear();a.n.forEach(x=>nascosti.add(x));sfumati.clear();a.s.forEach(x=>sfumati.add(x));colori.clear();a.c.forEach(([k,v])=>colori.set(k,v));resto=a.r;etichette=a.e.map(x=>({...x}));dopo()}
 function fai(f){storia.push(scatto());if(storia.length>60)storia.shift();futuro=[];f();dopo()}
 function annulla(){if(!storia.length)return;futuro.push(scatto());applica(storia.pop())}
 function ripeti(){if(!futuro.length)return;storia.push(scatto());applica(futuro.pop())}
 const pieno=()=>nascosti.size||sfumati.size||colori.size||etichette.length||resto
 function ripristina(){if(pieno())fai(()=>{nascosti.clear();sfumati.clear();colori.clear();etichette=[];resto=false})}
 function azzera(){nascosti.clear();sfumati.clear();tolti.clear();colori.clear();etichette=[];resto=false;storia=[];futuro=[];spegniIns();pin=null;imposta('sel',true);dopo(false)}
 function dopo(r=true){barraDisegna();etichetteCrea();if(r)refresh()}
 function barraDisegna(){
  barra.hidden=!storia.length&&!futuro.length&&!pieno();if(barra.hidden)return
  barra.replaceChildren()
  for(const [i,t,f,ok] of [['undo-2','Annulla',annulla,storia.length],['redo-2','Ripeti',ripeti,futuro.length],['rotate-ccw','Ripristina tutto',ripristina,pieno()]]){const b=html('',f,'icon');b.innerHTML=X.icon(i);b.title=t;b.setAttribute('aria-label',t);b.disabled=!ok;barra.append(b)}
  X.icone();if(nascosti.size)barra.append(el('small','',nascosti.size+(nascosti.size===1?' nascosta':' nascoste')))
 }
 // ---------- usato da refresh()
 const via=id=>nascosti.has(id)||tolti.has(id)
 const velo=(id,scelto)=>sfumati.has(id)?.16:resto&&!scelto?.1:1
 // ---------- strumento attivo
 function imposta(k,zitto){
  gesto=k;avviso.hidden=k==='sel';canvas.style.cursor=k==='sel'?'':'crosshair'
  if(k!=='sel'){avviso.replaceChildren();const i=el('span');i.innerHTML=X.icon(GESTI[k][0]);avviso.append(i,el('b','',GESTI[k][1]))
   if(k==='colora')for(const [n,c] of TINTE){const b=html('',()=>{tinta=c;imposta('colora',true)},'tinta'+(c===tinta?' scelta':''));b.style.background='#'+c;b.setAttribute('aria-label',n);avviso.append(b)}
   avviso.append(html('Fine',()=>imposta('sel'),'on'));X.icone()
   if(!zitto){toast(GESTI[k][2],3200);X.chiudi()}}
  X.barra()
 }
 function tocca(id,punto){
  if(gesto==='sel')return false
  if(gesto==='nascondi')fai(()=>nascosti.add(id))
  if(gesto==='sfuma')fai(()=>sfumati.has(id)?sfumati.delete(id):sfumati.add(id))
  if(gesto==='colora')fai(()=>colori.get(id)===tinta?colori.delete(id):colori.set(id,tinta))
  if(gesto==='etichetta')scriviEtichetta(id,punto)
  if(gesto!=='etichetta')toast(name(id)+(gesto==='nascondi'?' · nascosta':gesto==='sfuma'?sfumati.has(id)?' · sfumata':' · di nuovo piena':colori.has(id)?' · colorata':' · colore tolto'),1600)
  return true
 }
 function scriviEtichetta(id,p,vecchia){
  const pos=vecchia?.p||(p?p.toArray():X.objs()[id].position.toArray())
  panel(vecchia?'Modifica etichetta':'Nuova etichetta');put('<p><small>'+name(id)+'</small></p><input type="search" id="txEt" maxlength="60" placeholder="Testo dell’etichetta" aria-label="Testo dell’etichetta"><br><br><textarea id="noEt" maxlength="600" placeholder="Descrizione, facoltativa" aria-label="Descrizione"></textarea>')
  const a=S.querySelector('#txEt'),n=S.querySelector('#noEt');a.value=vecchia?.t||name(id).replace(/ · (sx|dx)$/,'');n.value=vecchia?.d||'';a.focus();a.select()
  add('Salva etichetta',()=>{const t=a.value.trim();if(!t)return toast('Scrivi un testo');fai(()=>{if(vecchia){const e=etichette.find(x=>x.k===vecchia.k);if(e){e.t=t;e.d=n.value.trim()}}else etichette.push({k:Date.now()+Math.random(),id,p:pos,t,d:n.value.trim()})});X.chiudi()},'wide accent')
  if(vecchia)add('Elimina etichetta',()=>{fai(()=>{etichette=etichette.filter(x=>x.k!==vecchia.k)});X.chiudi()},'wide')
  X.icone()
 }
 // ---------- etichette e puntini sul modello
 const raggio=new T.Raycaster()
 function etichetteCrea(){
  livello.replaceChildren();main.classList.toggle('conReperi',!!pin)
  for(const e of etichette){const b=html(e.t,()=>{panel(e.t);put('<p></p>');S.querySelector('p').textContent=e.d||name(e.id);add('Modifica',()=>scriviEtichetta(e.id,null,e));add('Vai alla struttura',()=>X.focusOn(e.id));X.icone()},'mia');b._p=new T.Vector3(...e.p);b._id=e.id;livello.append(b)}
  for(const q of segni){const b=el('div','segno',q.t);b._p=q.p;b._id='';livello.append(b)}
  if(pin)pin.punti.forEach((q,i)=>{const b=html('',()=>scegliRepero(i),'repero'+(i===pin.i?' vivo':''));b._p=q.p;b._id=pin.osso;b._r=true;b.setAttribute('aria-label',pin.muto?'Repero '+(i+1):q.t);const s=el('span','',i===pin.i&&!pin.muto?q.t:'');b.append(s);b.hidden=true;livello.append(b)})
  render()
 }
 function disegna(w,h,muove){
  if(!livello.children.length)return
  const v=new T.Vector3(),posti=[]
  for(const b of livello.children){
   const o=X.objs()[b._id];v.copy(b._p).project(cam)
   let su=v.z<1&&(!o||o.visible)
   if(su&&b._r&&o&&!muove){raggio.setFromCamera({x:v.x,y:v.y},cam);const q=raggio.intersectObject(o,false)[0];su=!q||q.distance>cam.position.distanceTo(b._p)-.006}
   b.hidden=!su;if(su)b.style.transform='translate('+((v.x+1)*w/2).toFixed(1)+'px,'+((1-v.y)*h/2).toFixed(1)+'px)'
   if(su&&b.className.startsWith('segno')){ // l’etichetta resta nello schermo e non copre le altre
    const x=(v.x+1)*w/2,y=(1-v.y)*h/2,L=b._w||=b.offsetWidth,sin=x+14+L>w-4&&x-14-L>4,x0=sin?x-14-L:x+14;let g=0;for(const q of posti)if(x0<q[1]&&x0+L>q[0]&&Math.abs(y+g-q[2])<30)g=q[2]+31-y;posti.push([x0,x0+L,y+g]);posti.sort((a,b)=>a[2]-b[2])
    b.classList.toggle('sin',sin);b.style.setProperty('--g',g.toFixed(0)+'px');b.style.transform='translate('+(sin?x-28-L:x).toFixed(1)+'px,'+(y+g).toFixed(1)+'px)'
   }
  }
 }
 // ---------- azioni sulla selezione, nella scheda della struttura
 function azioni(ids){
  const w=el('div','wrap attrezzi'),b=(i,t,f,on)=>{const x=html('',f,on?'on':'');x.innerHTML=X.icon(i)+'<span>'+t+'</span>';w.append(x)}
  b('eye-off','Nascondi',()=>{fai(()=>ids.forEach(x=>nascosti.add(x)));X.libera();toast(ids.length>1?ids.length+' strutture nascoste':name(ids[0])+' · nascosta')})
  b('droplet',ids.every(x=>sfumati.has(x))?'Rendi piena':'Sfuma',()=>{const t=ids.every(x=>sfumati.has(x));fai(()=>ids.forEach(x=>t?sfumati.delete(x):sfumati.add(x)));X.scheda()},ids.every(x=>sfumati.has(x)))
  b('focus',resto?'Mostra il resto':'Sfuma il resto',()=>{fai(()=>{resto=!resto});X.scheda()},resto)
  b('paintbrush','Colora',()=>{const r=S.querySelector('.tinte');if(r)return r.remove();const t=el('div','wrap tinte');for(const [n,c] of TINTE){const q=html('',()=>{fai(()=>ids.forEach(x=>colori.set(x,c)));X.libera(true)},'tinta');q.style.background='#'+c;q.setAttribute('aria-label',n);t.append(q)}t.append(html('Togli',()=>{fai(()=>ids.forEach(x=>colori.delete(x)));t.remove()},''));w.after(t)})
  b('tag','Etichetta',()=>scriviEtichetta(ids[0]))
  if('speechSynthesis' in window)b('volume-2','Ascolta',()=>pronuncia(get(ids[0])))
  S.append(w);X.icone()
  const a=get(ids[0]);if(!a)return
  if(a.la&&a.la!==a.it.replace(/ · (sx|dx)$/,'')){const p=el('p','latino',a.la);S.append(p)}
  const m=a.g==='Muscoli'&&schedaMuscolo(a.id)
  if(m){const d=el('dl','muscolo');m.campi.forEach((t,i)=>{d.append(el('dt','',CAMPI[i]),el('dd','',t))});S.append(d)
   const r=el('div','wrap');S.append(r)
   r.append(html(insAttive.length&&!mappa?'Chiudi origine e inserzione':'Origine e inserzione in 3D',()=>insAttive.length&&!mappa?(spegniIns(),refresh(),X.scheda()):mostraIns(ids),'on'))
   const nv=m.nervo&&X.all().filter(x=>['Nervoso','Scheletro'].includes(x.g)&&m.nervo.test(x.id)&&(x.id.slice(-2)===a.id.slice(-2)||!/\.[lr]$/.test(x.id)))
   if(nv?.length)r.append(html('Muscolo e nervo',()=>X.gruppo([...ids,...nv.map(x=>x.id)],'Muscolo e nervo',nv.map(x=>[x.id,'f0cf4a'])),''))
   S.append(el('small','','Testo di studio scritto con l’aiuto dell’intelligenza artificiale, senza revisione professionale. Sono possibili varianti individuali.'))}
  if(a.g==='Scheletro')reperiDi(a.id)
 }
 function pronuncia(a){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(a.it.replace(/ · (sx|dx)$/,'').replace(/\((.*?)\)/g,'')+(a.la&&a.la!==a.it?'. '+a.la.replace(/\((.*?)\)/g,''):''));u.lang='it-IT';u.rate=.88;speechSynthesis.speak(u)}catch{toast('Voce non disponibile su questo dispositivo')}}
 // ---------- origini e inserzioni
 async function caricaIns(){
  if(insDati)return insDati
  const [righe,bin]=await Promise.all([dato('inserzioni.json').then(r=>r.json()),dato('inserzioni.bin').then(r=>r.arrayBuffer())])
  let raw=new Uint8Array(bin);if(raw[0]===31&&raw[1]===139)raw=gunzipSync(raw)
  const buf=raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength);let k=0
  insDati=righe.map(([tipo,mus,ossa,n,t])=>{const p=new Int16Array(buf,k,n*3);k+=6*n;const ix=new Uint16Array(buf,k,t);k+=2*t;return {tipo,mus,ossa,p,ix}})
  return insDati
 }
 function meshIns(d){
  if(d.mesh)return d.mesh
  const g=new T.BufferGeometry(),q=new Float32Array(d.p.length);for(let i=0;i<q.length;i+=3){q[i]=d.p[i]/16000;q[i+1]=d.p[i+2]/16000;q[i+2]=-d.p[i+1]/16000}
  g.setAttribute('position',new T.BufferAttribute(q,3));g.setIndex(new T.BufferAttribute(d.ix,1));g.computeVertexNormals()
  const o=new T.Mesh(g,new T.MeshStandardMaterial({color:d.tipo==='o'?0xe5383b:0x2f7fe0,roughness:.6,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,emissive:d.tipo==='o'?0x3a0808:0x06183a}))
  o.userData.ghost=true;o.name=d.mus[0];o.renderOrder=2;return d.mesh=o
 }
 function spegniIns(){if(gruppoIns)scene.remove(gruppoIns);gruppoIns=null;insAttive=[];mappa=false;render()}
 async function mostraIns(ids){
  toast('Carico origine e inserzione…');let d;try{d=(await caricaIns()).filter(x=>x.mus.some(m=>ids.includes(m)))}catch{return toast('Caricamento non riuscito')}
  if(!d.length)return toast('Per questo muscolo l’area in 3D non è disponibile. Leggi la scheda.',3500)
  const ossa=[...new Set(d.flatMap(x=>x.ossa))].filter(x=>get(x))
  await X.gruppo([...ids,...ossa],'Origine e inserzione',[],ids,{fuoco:ids,zoom:1.6,dir:dietro(ids)?[0,0,-1]:[0,0,1]})
  spegniIns();gruppoIns=new T.Group();d.forEach(x=>gruppoIns.add(meshIns(x)));scene.add(gruppoIns);insAttive=d;refresh();leggenda(ossa)
 }
 const dietro=ids=>/triceps|gastroc|Soleus|Glute|spinatus|Teres|trapezius|Latissimus|Rhomboid|Semi|biceps femoris|extensor (carpi|digit|poll|ind)|Anconeus|Supinator|Longissimus|Iliocost|Spinalis|Splenius|Levator scap|Popliteus|posterior|Plantaris|Piriformis|scapular spinal/i.test(ids[0])
 function leggenda(ossa){const r=el('div');r.innerHTML='<p class="leg"><i style="background:#e5383b"></i>Origine <i style="background:#2f7fe0"></i>Inserzione</p>';const h=S.querySelector('.titoloGruppo')||S.querySelector('h2').closest('.spread');h.after(r);if(ossa?.length)r.append(el('small','','Ossa: '+ossa.map(name).join(', ')))}
 async function mappaIns(){
  toast('Carico tutte le aree…',4000);let d;try{d=await caricaIns()}catch{return toast('Caricamento non riuscito')}
  await X.soloStrati(['Scheletro']);spegniIns();gruppoIns=new T.Group();d.forEach(x=>gruppoIns.add(meshIns(x)));scene.add(gruppoIns);insAttive=d;mappa=true;refresh()
  panel('Origini e inserzioni');put('<p>Tocca un’area colorata sulle ossa per sapere a quale muscolo appartiene.</p><p class="leg"><i style="background:#e5383b"></i>Origine <i style="background:#2f7fe0"></i>Inserzione</p><div id="insOut" class="result">Nessuna area selezionata</div>')
  add('Chiudi la mappa',()=>{spegniIns();X.reset()},'wide');X.icone()
 }
 function colpoIns(e){
  if(!mappa||!gruppoIns)return false
  const r=canvas.getBoundingClientRect();raggio.setFromCamera({x:(e.clientX-r.left)/r.width*2-1,y:1-(e.clientY-r.top)/r.height*2},cam)
  const oss=raggio.intersectObjects(Object.values(X.objs()).filter(o=>o.visible),false)[0],q=raggio.intersectObjects(gruppoIns.children,false)[0]
  if(!q||oss&&oss.distance<q.distance-.004)return true
  const d=insAttive.find(x=>x.mesh===q.object);insAttive.forEach(x=>{if(x.mesh)x.mesh.material.emissiveIntensity=x===d?6:1});render()
  let out=S.querySelector('#insOut');if(!out){mappaIns();return true}
  out.replaceChildren(el('b','',(d.tipo==='o'?'Origine · ':'Inserzione · ')+[...new Set(d.mus.map(m=>name(m)))].join(', ')));const m=schedaMuscolo(d.mus[0]);if(m){out.append(el('p','',m.campi[d.tipo==='o'?0:1]));out.append(el('p','',m.campi[3]))}
  out.append(html('Apri il muscolo',()=>{const x=d.mus[0];spegniIns();X.focusOn(x)},'on'));return true
 }
 // ---------- reperi ossei
 let reperi=null
 async function caricaReperi(){return reperi||(reperi=await(await dato('reperi.json')).json())}
 async function puntiDi(id){
  const r=await caricaReperi(),dx=id.endsWith('.r'),k=dx?id.slice(0,-2)+'.l':id
  return r.filter(x=>x[2]===k).map(x=>({t:x[0],la:x[1],p:new T.Vector3(dx?-x[3]:x[3],x[4],x[5])})).sort((a,b)=>a.t.localeCompare(b.t))
 }
 async function reperiDi(id){
  const posto=el('div');S.append(posto);let q;try{q=await puntiDi(id)}catch{return}
  if(!q.length||!posto.isConnected)return
  posto.append(html('Reperi ossei in 3D · '+q.length,()=>apriReperi(id),'wide accent'))
 }
 async function apriReperi(id){
  const q=await puntiDi(id);if(!q.length)return toast('Nessun repero disponibile')
  await X.focusOn(id);X.solo();pin={osso:id,punti:q,i:-1};etichetteCrea()
  panel('Reperi · '+name(id));put('<p>Tocca un punto sull’osso o un nome nell’elenco. I punti dietro l’osso compaiono ruotandolo.</p>')
  if(q.length>3)add('Mettiti alla prova',()=>provaReperi(id),'wide accent')
  const l=el('div');l.id='listaReperi';S.append(l);q.forEach((x,i)=>{const b=html(x.t,()=>scegliRepero(i,true),'wide');if(x.la){const s=el('small','',x.la);b.append(s)}l.append(b)})
  add('Torna all’osso',()=>{pin=null;etichetteCrea();X.focusOn(id)},'wide');X.icone()
 }
 function scegliRepero(i,gira){
  if(!pin)return;if(pin.muto)return
  pin.i=i;etichetteCrea();const l=S.querySelector('#listaReperi');if(l)[...l.children].forEach((b,j)=>{b.classList.toggle('on',j===i);if(j===i&&!gira)b.scrollIntoView({block:'nearest'})})
  if(gira)verso(pin.punti[i].p,pin.osso)
 }
 function verso(p,osso){const o=X.objs()[osso];if(!o)return;const b=new T.Box3().setFromObject(o),c0=b.getCenter(new T.Vector3()),d=p.clone().sub(c0),k=b.getSize(new T.Vector3());d.y*=.25;if(d.length()<.002)d.set(0,0,1);fly(p.clone().lerp(c0,.35),Math.max(.12,k.length()*.95),d.normalize())}
 async function provaReperi(id,n=0,ok=0,mazzo){
  const q=pin?.osso===id?pin.punti:await puntiDi(id);mazzo=mazzo||q.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,Math.min(8,q.length))
  panel('Riconosci il repero')
  if(n===mazzo.length){put('<h3>'+ok+' su '+n+'</h3>');add('Ripeti',()=>provaReperi(id),'wide accent');add('Torna ai reperi',()=>apriReperi(id),'wide');X.icone();return}
  const giusto=mazzo[n];pin={osso:id,punti:q,i:giusto,muto:true};etichetteCrea();verso(q[giusto].p,id)
  put('<small>'+(n+1)+' DI '+mazzo.length+'</small><p>Quale struttura è indicata dal punto acceso?</p>')
  const alt=q.map((_,i)=>i).filter(i=>q[i].t!==q[giusto].t).sort(()=>Math.random()-.5).slice(0,3),g=el('div');S.append(g)
  for(const i of [giusto,...alt].sort(()=>Math.random()-.5))g.append(html(q[i].t,()=>{for(const b of g.children){b.disabled=true;if(b.textContent===q[giusto].t)b.classList.add('accent')}const si=i===giusto;put('<h3>'+(si?'Corretto':'Era '+q[giusto].t)+'</h3>');add('Avanti',()=>provaReperi(id,n+1,ok+si,mazzo),'wide accent')},'wide'))
  add('Esci dalla prova',()=>apriReperi(id),'wide');X.icone()
 }
 // ---------- albero anatomico
 let alb=null
 async function albero(){
  panel('Albero anatomico');put('<p>Apri i livelli dal sistema alla singola struttura. L’occhio mostra o nasconde, il mirino inquadra.</p><div id="albero"></div>')
  try{alb=alb||await(await dato('albero.json')).json()}catch{return put('<p>Caricamento non riuscito.</p>')}
  const radice={f:new Map(),ids:[]},box=S.querySelector('#albero');if(!box)return
  const ordine=['Scheletro','Articolazioni','Muscoli','Fasce','Borse e guaine','Cuore','Arterie','Vene','Linfatico','Linfatico centrale','Encefalo','Meningi','Midollo e radici','Nervoso','Respiratorio','Collo e gola','Pleura e peritoneo','Digerente','Segmenti epatici','Visceri','Apparato genitale','Mammelle','Ghiandole','Occhi','Orecchie','Denti','Cute','Unghie'],peso=a=>{const i=ordine.indexOf(X.strato(a.id));return i<0?99:i}
  for(const a of [...X.all()].sort((a,b)=>peso(a)-peso(b))){let n=radice;const st=X.strato(a.id),cat=alb.id[a.id]?.map(i=>alb.nomi[i])||[];while(cat.length&&/^(Sistema (arterioso|venoso|nervoso|respiratorio|scheletrico|muscolare|linfatico)|Fasce|Meningi|Sistema digerente|Apparato (digerente|respiratorio))$/i.test(cat[0]))cat.shift();const via=[st==='Nervoso'?'Nervi':st,...cat];for(const k of via){if(!n.f.has(k))n.f.set(k,{f:new Map(),ids:[],k});n=n.f.get(k)}n.ids.push(a.id)}
  const tutti=n=>[...n.ids,...[...n.f.values()].flatMap(tutti)]
  const occhio=(ids,riga)=>{const b=html('',async()=>{const st=[...new Set(ids.map(X.strato))],acc=ids.some(x=>X.visibile(x));if(acc)fai(()=>ids.forEach(x=>nascosti.add(x)));else{const nuovi=await X.accendi(st),q=new Set(ids);fai(()=>{if(nuovi.length)for(const a of X.all())if(!q.has(a.id)&&nuovi.includes(X.strato(a.id)))nascosti.add(a.id);ids.forEach(x=>{nascosti.delete(x);tolti.delete(x)})})}segna()},'icon');b.setAttribute('aria-label','Mostra o nascondi');const segna=()=>{const v=ids.some(x=>X.visibile(x));b.innerHTML=X.icon(v?'eye':'eye-off');b.classList.toggle('on',v);X.icone()};segna();riga.append(b)}
  const mira=(f,riga)=>{const b=html('',f,'icon');b.innerHTML=X.icon('focus');b.setAttribute('aria-label','Inquadra');riga.append(b)}
  function ramo(n,dentro,liv){
   for(const [k,q] of [...n.f].sort((a,b)=>liv?a[0].localeCompare(b[0]):0)){
    const ids=tutti(q),d=el('details'),s=el('summary'),r=el('div','ramo');s.textContent=k;s.append(el('small','',' '+ids.length));r.append(s);d.append(s);const c=el('span','azRamo');occhio(ids,c);if(ids.length<400)mira(()=>X.gruppo(ids,k),c);s.append(c);c.onclick=e=>e.preventDefault()
    d.ontoggle=()=>{if(d.open&&!d.dataset.ok){d.dataset.ok=1;const g=el('div','figli');d.append(g);ramo(q,g,liv+1);X.icone()}};dentro.append(d)}
   for(const id of n.ids.sort((a,b)=>name(a).localeCompare(name(b)))){const r=el('div','foglia');r.append(html(name(id),()=>X.focusOn(id),''));const c=el('span','azRamo');occhio([id],c);r.append(c);dentro.append(r)}
  }
  ramo(radice,box,0);X.icone()
 }
 // ---------- dissezione a strati
 async function dissezione(i=2){
  panel('Dissezione a strati');put('<p>Scorri dalla superficie alla profondità. Con «Nascondi» puoi poi togliere una struttura alla volta.</p><input type="range" id="str" min="0" max="'+(LIVELLI.length-1)+'" step="1" aria-label="Profondità"><h3 id="strT"></h3><p id="strD"></p><div class="wrap" id="strB"></div>')
  const r=S.querySelector('#str');r.value=i
  LIVELLI.forEach(([t],j)=>S.querySelector('#strB').append(html(t,()=>{r.value=j;vai()},'')))
  let giro=0
  async function vai(){
   const j=+r.value,[t,d,g]=LIVELLI[j],k=++giro;S.querySelector('#strT').textContent=t;S.querySelector('#strD').textContent=d;[...S.querySelector('#strB').children].forEach((b,q)=>b.classList.toggle('on',q===j))
   tolti.clear();if(t==='Muscoli profondi')for(const a of X.all())if(a.g==='Muscoli'&&SUPERFICIALI.test(a.id))tolti.add(a.id)
   await X.soloStrati(g,()=>k===giro)
  }
  r.oninput=vai
  add('Togli una struttura alla volta',()=>imposta('nascondi'),'wide accent');X.icone();await vai()
 }
 // ---------- immagine e disegno
 function foto(){
  renderer.render(scene,cam);const w=canvas.width,h=canvas.height,o=document.createElement('canvas');o.width=w;o.height=h;const g=o.getContext('2d')
  const sf=main.dataset.sfondo||'notte',gr=g.createRadialGradient(w/2,h*.45,0,w/2,h*.45,Math.hypot(w,h)*.55);for(const [p,c] of ({notte:[[0,'#21384c'],[.6,'#0f1d2c'],[1,'#070e18']],grafite:[[0,'#3c4148'],[1,'#17191c']],nero:[[0,'#000'],[1,'#000']],carta:[[0,'#fff'],[1,'#d3dbe3']]})[sf])gr.addColorStop(p,c)
  g.fillStyle=gr;g.fillRect(0,0,w,h);g.drawImage(canvas,0,0)
  const s=w/canvas.clientWidth,q=canvas.getBoundingClientRect(),chiaro=sf==='carta';g.font=Math.round(13*s)+'px system-ui,sans-serif';g.textBaseline='middle'
  for(const b of [...X.etichetteAtlante(),...livello.children])if(!b.hidden&&b.textContent&&b.offsetWidth){const a=b.getBoundingClientRect(),x=(a.left-q.left)*s,y=(a.top-q.top)*s;g.fillStyle=chiaro?'#fffffff0':'#0b1622e6';g.strokeStyle=chiaro?'#8aa0b5':'#5f86a5';g.lineWidth=s;g.beginPath();g.roundRect(x,y,a.width*s,a.height*s,7*s);g.fill();g.stroke();g.fillStyle=chiaro?'#122':'#eaf4fc';g.fillText(b.textContent,x+9*s,y+a.height*s/2,(a.width-14)*s)}
  return o
 }
 function firma(o){const g=o.getContext('2d'),k=Math.max(11,o.width/85);g.font='600 '+k+'px system-ui,sans-serif';g.textAlign='right';g.textBaseline='bottom';g.fillStyle=main.dataset.sfondo==='carta'?'#334':'#cfe';g.fillText('TALITHA · modello adattato da Z-Anatomy, CC BY-SA 4.0',o.width-k,o.height-k*.7);return o}
 function lavagna(penna=true){
  const base=foto(),d=el('dialog');d.id='lavagna';const area=el('div','area'),c=document.createElement('canvas');c.width=base.width;c.height=base.height;area.append(c);const g=c.getContext('2d');let tratti=[],vivo=null,col='f0cf4a',sp=5
  const ridis=()=>{g.drawImage(base,0,0);for(const t of tratti){g.strokeStyle='#'+t.c;g.lineWidth=t.s;g.lineCap=g.lineJoin='round';g.beginPath();t.p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(t.p.length===1)g.lineTo(t.p[0][0]+.1,t.p[0][1]);g.stroke()}}
  const xy=e=>{const r=c.getBoundingClientRect();return [(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]}
  c.onpointerdown=e=>{if(!penna)return;c.setPointerCapture(e.pointerId);vivo={c:col,s:sp*c.width/900,p:[xy(e)]};tratti.push(vivo);ridis()};c.onpointermove=e=>{if(vivo){vivo.p.push(xy(e));ridis()}};c.onpointerup=c.onpointercancel=()=>vivo=null
  const b=el('div','comandi')
  if(penna){const cs=el('span','wrap');for(const [n,x] of TINTE){const q=html('',()=>{col=x;[...cs.children].forEach(y=>y.classList.toggle('scelta',y===q))},'tinta'+(x===col?' scelta':''));q.style.background='#'+x;q.setAttribute('aria-label',n);cs.append(q)}b.append(cs,html('Fine',()=>sp=3,''),html('Media',()=>sp=5,''),html('Grossa',()=>sp=11,''),html('Annulla',()=>{tratti.pop();ridis()},''),html('Cancella',()=>{tratti=[];ridis()},''))}
  const finale=()=>{const o=document.createElement('canvas');o.width=c.width;o.height=c.height;o.getContext('2d').drawImage(c,0,0);return firma(o)}
  b.append(html('Scarica',()=>finale().toBlob(z=>scarica(z,'TALITHA.png')),'on'))
  if(navigator.canShare)b.append(html('Condividi',()=>finale().toBlob(async z=>{const f=new File([z],'TALITHA.png',{type:'image/png'});if(!navigator.canShare({files:[f]}))return toast('Condivisione non disponibile, usa Scarica');try{await navigator.share({files:[f],title:'TALITHA'})}catch{}}),'on'))
  b.append(html('Chiudi',()=>d.close(),''));d.append(area,b);d.onclose=()=>d.remove();document.body.append(d);ridis();d.showModal()
 }
 // ---------- sfondo
 function sfondo(k){main.dataset.sfondo=k;main.style.background=SFONDI[k][1];try{localStorage.talithaSfondo=k}catch{}X.ombra(k==='notte');render()}
 {let k;try{k=localStorage.talithaSfondo}catch{}if(SFONDI[k]&&k!=='notte')sfondo(k)}
 // ---------- percorsi
 const miei=()=>lsg('talitha.percorsi',[])
 function percorsi(){
  panel('Percorsi nel corpo');put('<p>Sequenze guidate di viste 3D. Puoi crearne di tue con i tuoi testi.</p><h3>Pronti</h3>')
  for(const t of TOUR)add(t.t+' · '+t.c.length+' tappe',()=>pronto(t,0),'wide')
  put('<h3>I miei percorsi</h3>');const m=miei();if(!m.length)put('<p><small>Nessun percorso. Prepara una vista nell’atlante, poi crea il primo.</small></p>')
  m.forEach((p,i)=>add(p.nome+' · '+p.capitoli.length+' tappe',()=>modifica(i),'wide'))
  add('＋ Nuovo percorso dalla vista attuale',()=>{const m=miei();m.push({nome:'Percorso '+(m.length+1),capitoli:[]});lss('talitha.percorsi',m);tappa(m.length-1)},'wide accent')
  const f=html('Importa da file',()=>{const i=document.createElement('input');i.type='file';i.accept='.json,application/json';i.onchange=async()=>{try{const p=JSON.parse(await i.files[0].text());if(p?.tipo!=='talitha-percorso'||typeof p.nome!=='string'||!Array.isArray(p.capitoli)||!p.capitoli.every(c=>typeof c.titolo==='string'&&c.vista&&Array.isArray(c.vista.cam)&&Array.isArray(c.vista.target)&&Array.isArray(c.vista.groups)))throw 0;const m=miei();m.push({nome:p.nome.slice(0,80),capitoli:p.capitoli.slice(0,60)});lss('talitha.percorsi',m);percorsi();toast('Percorso importato')}catch{toast('File non valido')}};i.click()},'wide');S.append(f);X.icone()
 }
 async function pronto(t,i){
  tour={t,i};const q=t.c[i],a=X.all(),fu=q.f&&a.filter(x=>q.f.test(x.id)).map(x=>x.id),ids=a.filter(x=>q.s.test(x.id)&&(!q.g||q.g.includes(x.g))).map(x=>x.id),ctx=q.x?a.filter(x=>q.x.test(x.id)).map(x=>x.id).filter(x=>!ids.includes(x)):[]
  if(!ids.length)return i<t.c.length-1?pronto(t,i+1):percorsi()
  await X.gruppo([...ids,...ctx],t.t,[],ctx.length?ctx:[],{dir:q.d,fuoco:fu?.length?fu:ids,zoom:q.z,velo:.42})
  passi(t.t,q.n,q.p,i,t.c.length,j=>pronto(t,j),percorsi)
 }
 function passi(tit,n,testo,i,tot,vai,fine){
  panel(tit);put('<small>TAPPA '+(i+1)+' DI '+tot+'</small><h3></h3><p></p>');S.querySelector('h3').textContent=n;S.querySelector('p').textContent=testo
  const w=el('div','wrap');S.append(w);if(i)w.append(html('← Indietro',()=>vai(i-1),''));if(i<tot-1)w.append(html('Avanti →',()=>vai(i+1),'on'));w.append(html('Esci',()=>{tour=null;resto=false;fine()},''));X.icone()
 }
 function tappa(i,j=-1){
  const m=miei(),p=m[i],v=j<0?X.vista():p.capitoli[j].vista;panel(j<0?'Nuova tappa':'Modifica tappa');put('<p><small>'+(j<0?'Sarà salvata la vista che vedi ora, con strutture nascoste, colori ed etichette.':'Puoi cambiare i testi oppure sostituire la vista.')+'</small></p><input type="search" id="tT" maxlength="80" placeholder="Titolo della tappa" aria-label="Titolo"><br><br><textarea id="tX" maxlength="1200" placeholder="Testo da leggere" aria-label="Testo"></textarea>')
  const a=S.querySelector('#tT'),b=S.querySelector('#tX');if(j>=0){a.value=p.capitoli[j].titolo;b.value=p.capitoli[j].testo}
  const salva=nv=>{const c={titolo:a.value.trim()||'Tappa '+((j<0?p.capitoli.length:j)+1),testo:b.value.trim(),vista:nv||v};if(j<0)p.capitoli.push(c);else p.capitoli[j]=c;toast(lss('talitha.percorsi',m)?'Tappa salvata':'Spazio insufficiente');modifica(i)}
  add('Salva tappa',()=>salva(),'wide accent');if(j>=0)add('Salva con la vista attuale',()=>salva(X.vista()),'wide');add('Annulla',()=>modifica(i),'wide');X.icone()
 }
 function modifica(i){
  const m=miei(),p=m[i];if(!p)return percorsi();panel(p.nome);put('<input type="search" id="nP" maxlength="80" aria-label="Nome del percorso">');const n=S.querySelector('#nP');n.value=p.nome;n.onchange=()=>{p.nome=n.value.trim()||p.nome;lss('talitha.percorsi',m)}
  if(p.capitoli.length)add('Avvia',()=>avvia(i,0),'wide accent')
  p.capitoli.forEach((c,j)=>{const r=el('div','foglia');r.append(html((j+1)+'. '+c.titolo,()=>tappa(i,j),''));const z=el('span','azRamo'),sp=d=>{const k=j+d;if(k<0||k>=p.capitoli.length)return;[p.capitoli[j],p.capitoli[k]]=[p.capitoli[k],p.capitoli[j]];lss('talitha.percorsi',m);modifica(i)};for(const [t,l,f] of [['↑','Sposta su',()=>sp(-1)],['↓','Sposta giù',()=>sp(1)],['✕','Elimina tappa',()=>{p.capitoli.splice(j,1);lss('talitha.percorsi',m);modifica(i)}]]){const b=html(t,f,'icon');b.setAttribute('aria-label',l);z.append(b)}r.append(z);S.append(r)})
  add('＋ Aggiungi la vista attuale',()=>tappa(i),'wide');put('<p><small>Per un’altra tappa chiudi il pannello, prepara la vista e torna qui.</small></p>')
  if(p.capitoli.length)add('Esporta su file',()=>scarica(new Blob([JSON.stringify({tipo:'talitha-percorso',versione:1,...p})],{type:'application/json'}),p.nome.replace(/[^\p{L}\d _-]/gu,'')+'.json'),'wide')
  add('Elimina percorso',()=>{m.splice(i,1);lss('talitha.percorsi',m);percorsi()},'wide');add('Tutti i percorsi',percorsi,'wide');X.icone()
 }
 async function avvia(i,j){const p=miei()[i],c=p.capitoli[j];if(await X.apriVista(c.vista)===false)return;passi(p.nome,c.titolo,c.testo,j,p.capitoli.length,k=>avvia(i,k),()=>modifica(i))}
 // ---------- pannello
 function apri(){
  panel('Strumenti 3D');put('<h3>Tocca il modello con</h3>');const g=el('div','griglia');S.append(g)
  for(const [k,[i,t]] of Object.entries(GESTI)){const b=html('',()=>imposta(k),gesto===k?'on':'');b.innerHTML=X.icon(i)+'<span>'+t+'</span>';g.append(b)}
  put('<h3>Esplora</h3>');const h=el('div','griglia');S.append(h)
  for(const [i,t,f] of [['layers','Dissezione a strati',()=>dissezione()],['network','Albero anatomico',albero],['map-pin','Origini e inserzioni',mappaIns],['bone','Reperi ossei',scegliOsso],['route','Percorsi nel corpo',percorsi],['slice','Piano di taglio',X.slice]]){const b=html('',f,'');b.innerHTML=X.icon(i)+'<span>'+t+'</span>';h.append(b)}
  put('<h3>Immagine</h3>');const q=el('div','griglia');S.append(q)
  for(const [i,t,f] of [['pencil','Disegna',()=>lavagna(true)],['camera','Salva immagine',()=>lavagna(false)],['bookmark','Salva vista',X.salva]]){const b=html('',f,'');b.innerHTML=X.icon(i)+'<span>'+t+'</span>';q.append(b)}
  put('<h3>Sfondo</h3>');const s=el('div','wrap');S.append(s);for(const [k,[t]] of Object.entries(SFONDI))s.append(html(t,()=>{sfondo(k);apri()},(main.dataset.sfondo||'notte')===k?'on':''))
  if(!matchMedia('(pointer:coarse)').matches)add('Scorciatoie da tastiera',scorciatoie,'wide');X.icone()
 }
 async function scegliOsso(){
  panel('Reperi ossei');put('<p>Scegli un osso per vederne i punti di riferimento.</p>');const r=await caricaReperi(),c=new Map();for(const x of r)c.set(x[2],(c.get(x[2])||0)+1)
  for(const [id,n] of [...c].filter(([id,n])=>get(id)&&n>2).sort((a,b)=>name(a[0]).localeCompare(name(b[0]))))add(name(id).replace(/ · sx$/,'')+' · '+n,()=>apriReperi(id),'wide');X.icone()
 }
 const TASTI=[['1 – 5','Seleziona, nascondi, sfuma, colora, etichetta'],['Canc','Nascondi la selezione'],['Ctrl Z','Annulla'],['Ctrl Maiusc Z','Ripeti'],['Frecce','Ruota il modello'],['W A S D','Sposta la vista'],['+ −','Ingrandisci e riduci'],['H','Corpo intero'],['/','Cerca'],['Esc','Chiudi il pannello o lo strumento']]
 function scorciatoie(){panel('Scorciatoie da tastiera');const d=el('dl','muscolo');for(const [k,t] of TASTI)d.append(el('dt','',k),el('dd','',t));S.append(d);add('Torna agli strumenti',apri,'wide');X.icone()}
 addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||!X.attivo())return
  const k=e.key.toLowerCase(),c=e.ctrlKey||e.metaKey
  if(c&&k==='z'){e.preventDefault();return e.shiftKey?ripeti():annulla()}if(c&&k==='y'){e.preventDefault();return ripeti()}if(c||e.altKey)return
  const gira=(a,b)=>{e.preventDefault();const d=cam.position.clone().sub(controls.target),s=new T.Spherical().setFromVector3(d);s.theta+=a;s.phi=Math.max(.1,Math.min(3.04,s.phi+b));cam.position.copy(controls.target).add(d.setFromSpherical(s));controls.update();render()}
  const pan=(x,y)=>{const z=controls.getDistance()*.05,a=new T.Vector3(1,0,0).applyQuaternion(cam.quaternion).multiplyScalar(x*z).add(new T.Vector3(0,1,0).applyQuaternion(cam.quaternion).multiplyScalar(y*z));cam.position.add(a);controls.target.add(a);controls.update();render()}
  const p=e.shiftKey?.03:.13
  if(k>='1'&&k<='5')imposta(Object.keys(GESTI)[k-1]);else if(k==='arrowleft')gira(-p,0);else if(k==='arrowright')gira(p,0);else if(k==='arrowup')gira(0,-p);else if(k==='arrowdown')gira(0,p)
  else if(k==='w')pan(0,1);else if(k==='s')pan(0,-1);else if(k==='a')pan(-1,0);else if(k==='d')pan(1,0);else if(k==='h')X.reset()
  else if(k==='+'||k==='=')document.querySelector('#plus')?.click();else if(k==='-')document.querySelector('#minus')?.click()
  else if(k==='/'){e.preventDefault();document.querySelector('#find').click()}
  else if(k==='delete'||k==='backspace'){const s=X.scelti();if(s.length){fai(()=>s.forEach(x=>nascosti.add(x)));X.libera()}}
  else if(k==='escape'){if(gesto!=='sel')imposta('sel');else X.chiudi()}
 })
 async function areaCasuale(k){let d;try{d=await caricaIns()}catch{toast('Caricamento non riuscito');return null}const buone=d.map((x,i)=>[x,i]).filter(([x])=>x.ossa.some(o=>get(o))&&x.mus.some(m=>get(m)?.g==='Muscoli'&&schedaMuscolo(m))&&!x.mus[0].endsWith('.l'));const [x,i]=k!=null&&d[+k]?[d[+k],+k]:buone[Math.floor(Math.random()*buone.length)],mus=x.mus.filter(m=>get(m)?.g==='Muscoli')
  return {k:String(i),tipo:x.tipo,mus,altri:buone.flatMap(([q])=>q.mus).filter(m=>get(m)?.g==='Muscoli'),mostra:async()=>{await X.load?.('Muscoli');const ossa=x.ossa.filter(o=>get(o)),lato=mus[0].slice(-2),vic=X.all().filter(a=>a.g==='Scheletro'&&(a.id.endsWith(lato)||!/\.[lr]$/.test(a.id))&&!ossa.includes(a.id)).map(a=>a.id);const o=meshIns(x);o.geometry.computeBoundingBox();const c0=o.geometry.boundingBox.getCenter(new T.Vector3());await X.gruppo([...ossa,...vic],'Aree sull’osso',[],vic,{fuoco:ossa,velo:.3,muto:true});spegniIns();o.material.emissiveIntensity=1;gruppoIns=new T.Group();gruppoIns.add(o);const vela=new T.Mesh(o.geometry,new T.MeshBasicMaterial({color:o.material.color,transparent:true,opacity:.5,depthTest:false,depthWrite:false,side:T.DoubleSide}));vela.userData.ghost=true;vela.renderOrder=9;gruppoIns.add(vela);scene.add(gruppoIns);insAttive=[x];refresh();const n=new T.Vector3(),q=o.geometry.attributes.normal;for(let j=0;j<q.count;j++)n.add(new T.Vector3().fromBufferAttribute(q,j));n.y*=.3;const b=o.geometry.boundingBox.getSize(new T.Vector3());fly(c0,Math.max(.34,b.length()*3.4),n.lengthSq()>1e-6?n.normalize():new T.Vector3(0,0,1))}}}
 return {areaCasuale,scegliOsso,segna(l){segni=l||[];etichetteCrea()},via,velo,colori,tocca,azioni,azzera,disegna,apri,imposta,albero,dissezione,percorsi,mappaIns,colpoIns,scatto,applica:a=>{if(a){storia=[];futuro=[];applica(a)}},get gesto(){return gesto},get mappa(){return mappa},mostra(ids){for(const x of ids){nascosti.delete(x);tolti.delete(x)}},fineVista(){if(segni.length){segni=[];etichetteCrea()}if(pin){pin=null;etichetteCrea()}if(insAttive.length&&!mappa)spegniIns()},spegniResto(){resto=false},get insVive(){return insAttive.length>0}}
}
