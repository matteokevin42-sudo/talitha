export function pressureRound(random=Math.random){
 const sys=104+2*Math.floor(random()*26),dia=60+2*Math.floor(random()*16)
 const estimate=Math.ceil((sys+random()*8-4)/10)*10,target=estimate+30,rate=62+Math.floor(random()*32),pitch=155+random()*65
 const beats=[]
 for(let t=0;target-2*t>=dia;t+=60/rate)if(target-2*t<=sys)beats.push(t)
 return {sys,dia,beats,target,rate,pitch,estimate}
}
export function pressure({panel,S,html,back}){
 panel('Pressione arteriosa')
 let root=document.createElement('section')
 root.innerHTML=`<small>ASCOLTO · CASO ADULTO SIMULATO</small>
 <p>Ascolta il primo e l’ultimo battito udibile. Segna i due valori durante la discesa o inseriscili alla fine.</p>
 <div style="position:sticky;top:0;z-index:2;text-align:center;background:#08121e;border-radius:16px;padding:8px"><output style="font:500 34px monospace;color:#79e0d1">0</output> mmHg<br><meter style="width:100%" min="0" max="200" value="0"></meter></div>
 <div class="wrap"></div>
 <p role="status">Usa un volume moderato. Controlla prima il suono.</p>
 <div style="display:flex;gap:12px"><label>Sistolica<input type="number" min="0" max="200" inputmode="numeric" style="width:100%"></label><label>Diastolica<input type="number" min="0" max="200" inputmode="numeric" style="width:100%"></label></div>
 <div class="wrap"></div><details><summary>Metodo e limiti</summary><p>Nel caso simulato il primo tono ripetuto corrisponde alla sistolica e la scomparsa dei toni alla diastolica. Ritmo regolare e toni sintetici. Il battito può cadere tra due letture. Discesa di riferimento di 2 mmHg al secondo. La tolleranza di 4 mmHg vale solo per il gioco. Il riferimento di gonfiaggio è la stima palpatoria simulata più 30 mmHg. Nella pratica il gonfiaggio va adattato alla persona.</p><a target="_blank" rel="noopener" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC11409525/">AHA · Measurement of Blood Pressure in Humans · 2019</a><p>Consultato il 21 dicembre 2026. Nessuna misurazione reale.</p></details>`
 S.append(root)
 let [commands,result]=root.querySelectorAll('.wrap'),[sys,dia]=root.querySelectorAll('input'),status=root.querySelector('[role=status]'),meter=root.querySelector('meter'),value=root.querySelector('output')
 let ctx,frame,round=pressureRound(),finished=false,active=false,run=0
 function show(v){value.value=String(Math.round(v));meter.value=v}
 function stop(){
  run++;cancelAnimationFrame(frame);ctx?.close().catch(()=>{});ctx=null;active=false
  start.textContent='Avvia ascolto';sample.disabled=false;mark1.disabled=mark2.disabled=true
 }
 function tone(time,hz=190,amp=.38){
  let o=ctx.createOscillator(),gain=ctx.createGain()
  o.type='triangle';o.frequency.setValueAtTime(hz,time);o.frequency.exponentialRampToValueAtTime(78,time+.1)
  gain.gain.setValueAtTime(.0001,time);gain.gain.exponentialRampToValueAtTime(amp,time+.009);gain.gain.exponentialRampToValueAtTime(.0001,time+.14)
  o.connect(gain);gain.connect(ctx.destination);o.start(time);o.stop(time+.16)
 }
 async function listen(test){
  if(active){stop();status.textContent='Prova interrotta. Puoi riascoltare lo stesso caso.';return}
  stop()
  let id=run
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   await ctx.resume()
   if(id!==run)return
   if(test){tone(ctx.currentTime+.05);status.textContent='Se hai sentito il tono, puoi iniziare.';return}
   active=true;finished=false;sys.value=dia.value='';sample.disabled=true;start.textContent='Interrompi'
   let zero=ctx.currentTime+2
   for(let beat of round.beats)tone(zero+beat,round.pitch)
   status.textContent='Gonfiaggio simulato fino a '+round.target+' mmHg, poi discesa automatica.'
   function draw(){
    if(id!==run)return
    let time=ctx.currentTime-zero
    show(time<0?(2+time)*round.target/2:round.target-2*time)
    mark1.disabled=mark2.disabled=time<0
    if(time>=(round.target-40)/2){stop();finished=true;status.textContent='Ascolto terminato. Verifica i valori.';return}
    frame=requestAnimationFrame(draw)
   }
   draw()
  }catch{stop();status.textContent='Audio non disponibile. Verifica i permessi audio del browser.'}
 }
 let sample=html('Prova audio',()=>listen(true)),start=html('Avvia ascolto',()=>listen(false),'accent')
 let mark1=html('Segna sistolica',()=>sys.value=value.value),mark2=html('Segna diastolica',()=>dia.value=value.value)
 commands.append(sample,start,mark1,mark2);mark1.disabled=mark2.disabled=true
 let pressure=0,peak=0,fast=false,placed=0
 const hand=document.createElement('details')
 hand.innerHTML=`<summary>Prova manuale</summary><p>Adulto seduto, braccio sostenuto. Posiziona prima il bracciale, poi lo stetoscopio sopra l’arteria brachiale. Seleziona le sedi nello schema.</p>
 <div style="background:#172231;display:flex;align-items:center;padding:12px;border-radius:32px;gap:3px">
 <button style="flex:3;background:#845844">Braccio</button><button style="flex:2;background:#976e57">Piega del gomito</button><button style="flex:2;background:#845844">Polso</button></div>
 <p class="hint"></p><div class="wrap"></div>
 <label>Valvola di scarico · <output>2</output> mmHg/s<input type="range" min="0" max="6" step=".5" value="2" style="width:100%"></label>
 <p>Durante la discesa segna i due valori qui sotto. 0 chiude la valvola.</p>`
 commands.before(hand)
 const sites=[...hand.querySelectorAll('button')],valve=hand.querySelector('input'),hint=hand.querySelector('.hint')
 valve.oninput=()=>hand.querySelector('output').value=valve.value
 function fresh(){
  stop();finished=false;sys.value=dia.value='';show(0);pressure=peak=placed=0;fast=false
  sites.forEach((s,i)=>{s.textContent=['Braccio','Piega del gomito','Polso'][i];s.style.background='#845844'})
  valve.value=2;valve.oninput();hint.textContent='Stima palpatoria simulata ≈ '+round.estimate+' mmHg. In questo esercizio gonfia fino a circa '+round.target+' mmHg.'
  status.textContent='Usa un volume moderato. Controlla prima il suono.'
 }
 sites.forEach((s,i)=>s.onclick=()=>{
  if(placed>=2)return
  if(i!==placed){status.textContent=placed?'Cerca il decorso della brachiale nella piega del gomito, subito sotto il bracciale.':'Questo bracciale va sul braccio, sopra la piega del gomito.';return}
  s.textContent=placed?'Stetoscopio':'Bracciale';s.style.background='#256858'
  status.textContent=++placed===2?'Ora gonfia il bracciale.':'Ora posiziona lo stetoscopio.'
 })
 hand.querySelector('.wrap').append(html('Pompa +10',()=>{
  if(active)return
  if(placed!==2){status.textContent='Posiziona entrambi i presidi prima di gonfiare.';return}
  if(finished){status.textContent='Ripeti il caso prima di gonfiare.';return}
  pressure=Math.min(pressure+10,200);show(pressure)
  status.textContent=pressure>round.target?'Hai superato il riferimento del caso. Evita un gonfiaggio eccessivo.':'Controlla il manometro.'
 }),html('Apri valvola',async()=>{
  if(active||finished)return
  if(pressure<round.target){status.textContent='Pressione insufficiente per il margine previsto. Rischi di non riconoscere i primi toni.';return}
  stop();let id=run;active=true;sample.disabled=true;peak=pressure
  try{
   ctx=new (window.AudioContext||window.webkitAudioContext)()
   await ctx.resume();if(id!==run)return
   mark1.disabled=mark2.disabled=false
   let prev=ctx.currentTime,beat=prev
   status.textContent='Segui i toni e controlla la velocità.'
   function step(){
    if(id!==run)return
    let now=ctx.currentTime,v=+valve.value
    if(now-prev>1){fresh();status.textContent='Audio interrotto. Ripeti il caso.';return}
    pressure-=(now-prev)*v;prev=now;show(Math.max(0,pressure))
    if(v>2&&pressure<round.sys+5&&pressure>round.dia-5)fast=true
    if(now>=beat){
     if(pressure<=round.sys&&pressure>=round.dia)tone(now,round.pitch,.24+.17*Math.sin(Math.PI*(pressure-round.dia)/(round.sys-round.dia)))
     beat+=60/round.rate
    }
    if(pressure<=40){stop();show(0);finished=true;status.textContent='Scarico concluso. Verifica la lettura.';return}
    frame=requestAnimationFrame(step)
   }
   step()
  }catch{stop();status.textContent='Audio non disponibile.'}
 }),html('Ripeti',fresh))
 hand.ontoggle=()=>{start.style.display=hand.open?"none":"";fresh()}
 fresh()
 result.append(html('Verifica',()=>{
  if(!finished||!sys.value||!dia.value){status.textContent='Completa l’ascolto e indica entrambi i valori.';return}
  let a=+sys.value-round.sys,b=+dia.value-round.dia
  status.textContent=(Math.max(Math.abs(a),Math.abs(b))<=4?'Entro la tolleranza. ':'Da riprovare. ')+'Caso '+round.sys+' / '+round.dia+' mmHg. Scarto sistolico '+a+' e diastolico '+b+' mmHg. '+round.rate+' bpm. '+(fast?'Discesa rapida. Puoi perdere i toni ai limiti, riprova a 2 mmHg/s. ':'')+(peak>round.target?'Gonfiaggio oltre il riferimento simulato. ':'')+(a<-4?'La prima pulsazione potrebbe esserti sfuggita. ':'')+(b>4?'Hai segnato il valore prima della scomparsa dei toni.':'')
 }),html('Nuovo caso',()=>{stop();finished=false;round=pressureRound();fresh();sys.value=dia.value='';show(0);status.textContent='Nuovi valori pronti per l’ascolto.'}))
 root.append(html('Torna agli esercizi',back))
 function hide(){if(document.hidden&&active){stop();status.textContent='Ascolto interrotto. Riparti dallo stesso caso.'}}
 document.addEventListener('visibilitychange',hide)
 let watcher=new MutationObserver(()=>{if(!root.isConnected||S.hidden){stop();watcher.disconnect();document.removeEventListener('visibilitychange',hide)}})
 watcher.observe(S,{childList:true,attributes:true,attributeFilter:['hidden']})
}

