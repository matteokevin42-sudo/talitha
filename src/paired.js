import {scanZoom} from './scanzoom.js'
const limit=64*1024*1024
export function parseNifti(buffer){
 const invalid=()=>{throw Error('Richiesto NIfTI-1 3D little-endian, sform RAS+ ortogonale in mm, uint8, int16, uint16 o float32. Massimo 64 MiB espansi.')}
 if(buffer.byteLength<352||buffer.byteLength>limit)invalid()
 const d=new DataView(buffer),i=o=>d.getInt16(o,true),f=o=>d.getFloat32(o,true)
 if(d.getInt32(0,true)!==348||d.getUint32(344,true)!==0x00312b6e||i(40)!==3||i(254)<=0||(d.getUint8(123)&7)!==2)invalid()
 const size=[i(42),i(44),i(46)],affine=Array.from({length:12},(_,j)=>f(280+j*4)),space=[affine[0],affine[5],affine[10]]
 if(size.some(x=>x<2||x>1024)||!affine.every(Number.isFinite)||space.some(x=>x<=0||x>100)||[1,2,4,6,8,9].some(j=>Math.abs(affine[j])>1e-6))invalid()
 const type=({2:Uint8Array,4:Int16Array,512:Uint16Array,16:Float32Array})[i(70)],at=f(108),count=size[0]*size[1]*size[2]
 if(!type||i(72)!==8*type.BYTES_PER_ELEMENT||!Number.isInteger(at)||at<352||at%16||at+count*type.BYTES_PER_ELEMENT>buffer.byteLength)invalid()
 const data=new type(buffer,at,count),slope=f(112)||1,intercept=f(112)?f(116):0
 if(!Number.isFinite(slope)||!Number.isFinite(intercept))invalid()
 const read=j=>data[j]*slope+intercept
 let sample=[]
 for(let j=0;j<count;j+=Math.max(1,Math.floor(count/50000)))if(Number.isFinite(read(j)))sample.push(read(j))
 sample.sort((a,b)=>a-b)
 const low=sample[Math.floor(sample.length*.005)],high=sample[Math.floor(sample.length*.998)]
 if(!(high>low))throw Error('Contrasto insufficiente nei dati campionati.')
 return {size,space,affine,read,low,high}
}
export function checkPair(a,b){
 if(a.size.some((x,j)=>x!==b.size[j])||a.affine.some((x,j)=>Math.abs(x-b.affine[j])>.0001))throw Error('Griglie differenti. Servono due acquisizioni già registrate e ricampionate sulla stessa griglia.')
}
async function load(file){
 if(!file||file.size>limit)throw Error('Seleziona due file fino a 64 MiB ciascuno.')
 if(!file.name.toLowerCase().endsWith('.gz'))return parseNifti(await file.arrayBuffer())
 if(!window.DecompressionStream)throw Error('Usa file .nii non compressi in questo browser.')
 const reader=file.stream().pipeThrough(new DecompressionStream('gzip')).getReader(),chunks=[]
 let total=0
 while(true){let {done,value}=await reader.read();if(done)break
  if((total+=value.length)>limit){await reader.cancel();throw Error('Volume oltre 64 MiB espansi.')}
  chunks.push(value)
 }
 return parseNifti(await new Blob(chunks).arrayBuffer())
}
export function compareMR(){
 let d=document.createElement('dialog');document.body.append(d)
 d.style.cssText='background:#0b1521;color:white;width:1180px;max-width:96vw;max-height:95dvh;overflow:auto;border:1px solid #334658;border-radius:20px;padding:20px'
 d.innerHTML=`<button style="float:right">Chiudi</button><h2>Confronto RM</h2>
 <section><p>Solo serie didattiche autorizzate, anonimizzate e già registrate dello stesso soggetto. Nessun caricamento in rete o salvataggio dei file. Il lettore usa la geometria sform e controlla la griglia. Non può verificare soggetto, registrazione anatomica o contrasto.</p>
 <p>NIfTI-1 · .nii o .nii.gz · 3D RAS+ in mm, senza obliquità · 64 MiB espansi per volume.</p>
 <select aria-label="Tipo di confronto"><option>Due sequenze</option><option>Basale e post-MDC</option></select>
 <p><label>Prima serie o basale<input type="file" accept=".nii,.gz"></label></p>
 <p><label>Seconda serie o post-MDC<input type="file" accept=".nii,.gz"></label></p>
 <label><input style="width:auto" type="checkbox"> Confermo provenienza, anonimizzazione, registrazione e ordine delle serie.</label>
 <p><button>Confronta</button></p><p role="status"></p><a target="_blank" rel="noopener" href="https://nifti.nimh.nih.gov/nifti-1/documentation/nifti1fields/">Specifica NIH · NIfTI-1</a></section>
 <section hidden><small>DATI LOCALI · Ordine dichiarato dall’utente · Finestre indipendenti · Solo studio</small><p><select aria-label="Piano"><option>Assiale</option><option>Coronale</option><option>Sagittale</option></select> <button>−</button> <button>+</button> <button>Ricentra</button></p>
 <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px"></div>
 <label>Sezione <output></output><input type="range" min="0" style="width:100%"></label>
 <p>Scorri o usa il cursore. Zoom e spostamento sono sincronizzati. In assiale e coronale la destra del soggetto è a sinistra. In sagittale l’anteriore è a sinistra. L’intensità RM non è una misura diretta dell’impregnazione.</p></section>`
 let [form,view]=d.querySelectorAll('section'),[close,submit,minus,plus,reset]=d.querySelectorAll('button'),[a,b,ok,range]=d.querySelectorAll('input'),[mode,plane]=d.querySelectorAll('select'),log=d.querySelector('[role=status]'),grid=view.querySelector('div')
 let observer
 d.onclose=()=>{observer?.disconnect();d.remove()};close.onclick=()=>d.close();d.showModal()
 submit.onclick=async()=>{
  if(!ok.checked||!a.files[0]||!b.files[0]){log.textContent='Seleziona le due serie e conferma i requisiti.';return}
  if(a.files[0].name===b.files[0].name&&a.files[0].size===b.files[0].size){log.textContent='Scegli file distinti con nomi differenti.';return}
  submit.disabled=true;log.textContent='Controllo dei volumi…'
  try{
   let files=[a.files[0],b.files[0]],post=mode.selectedIndex
   let first=await load(files[0]),second=await load(files[1]);checkPair(first,second)
   if(!d.open)return
   form.hidden=true;view.hidden=false
   let {size,space}=first,pos=size.map(x=>Math.floor(x/2)),out=view.querySelector('output')
   const panels=[first,second].map((vol,i)=>{
    let wrap=document.createElement('section'),box=document.createElement('div'),c=document.createElement('canvas'),gain=document.createElement('input')
    wrap.textContent=(post?['Basale','Post-MDC']:['Serie A','Serie B'])[i];grid.append(wrap);wrap.append(box,gain);box.append(c)
    box.style.cssText='height:48dvh;display:grid;place-items:center;overflow:hidden;background:black;grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr)'
    gain.type='range';gain.min=20;gain.max=300;gain.value=100;gain.ariaLabel='Contrasto '+wrap.textContent;gain.style.width='100%';gain.oninput=draw
    let lens=scanZoom(c,box,()=>{},delta=>{range.value=+range.value+delta;range.oninput()},(z,x,y)=>panels[1-i].lens.sync(z,x,y))
    return {box,c,gain,lens,vol}
   })
   function draw(){
    let [u,v,w]=[[0,1,2],[0,2,1],[1,2,0]][plane.selectedIndex],cols=size[u],rows=size[v],p=pos.slice()
    range.max=size[w]-1;range.value=pos[w];out.value=(pos[w]+1)+' / '+size[w]
    for(let {box,c,gain,lens,vol} of panels){
     let scale=Math.min(box.clientWidth/(cols*space[u]),box.clientHeight/(rows*space[v]))
     c.style.width=cols*space[u]*scale+'px';c.style.height=rows*space[v]*scale+'px'
     c.width=cols;c.height=rows
     let ctx=c.getContext('2d'),im=ctx.createImageData(cols,rows),factor=2.55*gain.value/(vol.high-vol.low)
     for(let j=0,h=0;j<rows;j++){p[v]=rows-1-j
      for(let i=0;i<cols;i++){
       p[u]=cols-1-i
       let gray=(vol.read(p[0]+size[0]*(p[1]+size[1]*p[2]))-vol.low)*factor
       im.data[h++]=gray;im.data[h++]=gray;im.data[h++]=gray;im.data[h++]=255
      }
     }
     ctx.putImageData(im,0,0);lens.draw()
    }
   }
   range.oninput=()=>{pos[2-plane.selectedIndex]=+range.value;draw()}
   minus.onclick=()=>panels[0].lens.scale(.8);plus.onclick=()=>panels[0].lens.scale(1.25)
   reset.onclick=()=>{pos=size.map(x=>Math.floor(x/2));panels[0].lens.reset();draw()}
   plane.onchange=()=>{panels[0].lens.reset();draw()}
   observer=new ResizeObserver(draw);observer.observe(grid);draw()
  }catch(e){submit.disabled=false;log.textContent=e.message}
 }
}

