// Esercizi sul corpo in 3D. Dieci domande per volta, punteggio e ripasso degli errori salvati sul dispositivo.
import {schedaMuscolo,CAMPI} from './muscoli.js'
import {scene3d} from './patologie3d.js'
const mescola=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const uno=a=>a[Math.floor(Math.random()*a.length)]
const legge=()=>{try{return JSON.parse(localStorage['talitha.quiz']||'{}')}catch{return {}}},scrive=v=>{try{localStorage['talitha.quiz']=JSON.stringify(v)}catch{}}
export const MODI={
 nomi:['scan-search','Che cos’è?','Una struttura si accende nel corpo: scegli il nome.'],
 muscoli:['biceps-flexed','Muscoli','Innervazione, azione, origine e inserzione del muscolo mostrato.'],
 aree:['map-pin','Aree sull’osso','Un’area colorata sull’osso: di quale muscolo è?'],
 patologie:['activity','Riconosci la patologia','Osserva l’alterazione in 3D e scegli la diagnosi.']
}
export function quiz3d(X){
 const {S,html,panel,put,add,name}=X
 let turno=0
 // Alternative plausibili: strutture vicine a quella mostrata, mai prese a caso da tutto il corpo.
 const breve=t=>t.replace(/\s*[(,;].*$/,'').toLowerCase()
 function vicine(id,voci,evita,quante=16){
  const c=X.centro(id),viste=new Set(evita.map(breve)),out=[]
  const ord=voci.map(([v,t])=>{const q=c&&X.centro(v);return [q?q.distanceTo(c):9,t]}).sort((a,b)=>a[0]-b[0])
  for(const [,t] of ord){if(!t||viste.has(breve(t)))continue;viste.add(breve(t));out.push(t);if(out.length>=quante)break}
  return mescola(out).slice(0,3)
 }
 const puro=s=>s.replace(/ · (sx|dx)$/,'')
 function menu(){
  turno++;panel('Esercizi sul corpo');put('<p>Dieci domande sul modello 3D. Gli errori tornano nel ripasso.</p>');const st=legge()
  for(const [k,[i,t,d]] of Object.entries(MODI)){const v=st[k]||{},b=html('',()=>avvia(k),'wide quizModo');b.innerHTML=X.icon(i)+'<span><b>'+t+'</b><small>'+d+(v.n?' · '+Math.round(100*v.ok/v.n)+'% su '+v.n:'')+'</small></span>';S.append(b)
   if(v.err?.length)S.append(html('Ripassa '+v.err.length+(v.err.length===1?' errore':' errori')+' · '+t,()=>avvia(k,v.err.slice(0,10)),'wide'))}
  add('Tocca la struttura richiesta',X.practice,'wide');add('Punti di riferimento sulle ossa',X.reperi,'wide');add('Tutti gli esercizi',X.indietro,'wide');X.icone()
 }
 // Ogni generatore restituisce {id, mostra, domanda, giusta, altre, spiega}
 function domandaNomi(id){
  const buoni=X.all().filter(a=>!['Cute','Sensi'].includes(a.g)&&a.n>90&&!/^\(|\*|Lat_Fis|\?|bursa|sheath|papillary|Skin/i.test(a.id)&&/[àèéìòùa-z]/i.test(a.it));const g=uno(['Muscoli','Muscoli','Scheletro','Scheletro','Digerente','Visceri','Cuore','Respiratorio','Arterie','Vene','Nervoso','Legamenti','Gola','Encefalo']),a=id?X.get(id):uno(buoni.filter(q=>q.g===g));if(!a)return null
  const giusta=puro(a.it),voci=buoni.filter(q=>q.g===a.g).map(q=>[q.id,puro(q.it)]);if(voci.length<8)return null
  const lato=a.id.slice(-2),vicini=a.g==='Muscoli'?buoni.filter(q=>q.g==='Scheletro'&&(q.id.endsWith(lato)||!/\.[lr]$/.test(q.id))):buoni.filter(q=>q.g===a.g&&q.id!==a.id)
  return {id:a.id,giusta,altre:()=>vicine(a.id,voci,[giusta],12),domanda:'Quale struttura è evidenziata?',mostra:()=>X.gruppo([a.id,...vicini.map(q=>q.id)],'Che cos’è?',[[a.id,'10daca']],vicini.map(q=>q.id),{fuoco:[a.id],dir:dietro(a.id)?[-.3,.1,-1]:[.3,.1,1],zoom:a.g==='Muscoli'?1.7:2.6,velo:.26,muto:true}),spiega:(a.la?a.la+'. ':'')+(schedaMuscolo(a.id)?.campi[3]&&a.g==='Muscoli'?schedaMuscolo(a.id).campi[3]:X.testo(a.id)||''),apri:()=>X.focusOn(a.id)}
 }
 const dietro=id=>/triceps|gastroc|Soleus|Glute|spinatus|Teres|trapezius|Latissimus|Rhomboid|Semi|biceps femoris|extensor|Anconeus|Longissimus|Iliocost|Spinalis|Splenius|Scapula|Sacrum|Occipital|Vertebra|Calcaneus|posterior/i.test(id)
 function domandaMuscolo(k){
  const m=X.all().filter(a=>a.g==='Muscoli'&&schedaMuscolo(a.id)&&!/\.l$/.test(a.id));const [id,j]=k?k.split('|'):[uno(m).id,uno([0,1,2,2,3,3])],a=X.get(id),q=a&&schedaMuscolo(id);if(!q)return null
  const giusta=q.campi[+j],altre=()=>vicine(id,m.map(x=>[x.id,schedaMuscolo(x.id).campi[+j]]),[giusta],+j===2?14:18),ossa=X.all().filter(x=>x.g==='Scheletro'&&(x.id.endsWith('.r')||!/\.[lr]$/.test(x.id))).map(x=>x.id)
  return {id:id+'|'+j,giusta,altre,domanda:CAMPI[+j]+' di: '+puro(a.it),mostra:()=>X.gruppo([id,...ossa],puro(a.it),[],ossa,{fuoco:[id],dir:dietro(id)?[-.3,.1,-1]:[-.3,.1,1],zoom:1.6,velo:.34,muto:true}),spiega:CAMPI.map((c,i)=>i===+j?'':c+': '+q.campi[i]).filter(Boolean).join(' '),apri:()=>X.focusOn(id)}
 }
 async function domandaArea(k){const d=await X.area(k);if(!d)return null;const nomi=[...new Set(d.mus.map(m=>puro(name(m))))],giusta=nomi[0],altre=()=>vicine(d.mus[0],d.altri.map(m=>[m,puro(name(m))]),nomi,14);return {id:d.k,giusta,altre,domanda:(d.tipo==='o'?'Quale muscolo origina qui?':'Quale muscolo si inserisce qui?'),mostra:d.mostra,spiega:(schedaMuscolo(d.mus[0])?.campi||[]).slice(0,2).map((c,i)=>CAMPI[i]+': '+c).join('. ')+'.',apri:()=>X.focusOn(d.mus[0])}}
 function domandaPat(t){
  const l=Object.keys(scene3d).filter(k=>!scene3d[k].sesso||scene3d[k].sesso===X.sesso());t=t&&scene3d[t]&&(!scene3d[t].sesso||scene3d[t].sesso===X.sesso())?t:uno(l);const gr=X.sistema(t),vic=mescola(l.filter(k=>k!==t&&X.sistema(k)===gr)),alt=[...vic,...mescola(l.filter(k=>k!==t&&X.sistema(k)!==gr))].slice(0,3)
  return {id:t,giusta:t,altre:alt,domanda:'Quale patologia è rappresentata?',mostra:()=>X.patologia(t,true),spiega:scene3d[t].n,apri:()=>X.scheda(t)}
 }
 const GEN={nomi:domandaNomi,muscoli:domandaMuscolo,aree:domandaArea,patologie:domandaPat}
 async function avvia(modo,lista){
  const io=++turno,tot=lista?lista.length:10;let n=0,ok=0;const visti=new Set(),sbagli=[]
  async function avanti(){
   if(io!==turno)return
   if(n>=tot){panel(MODI[modo][1]);put('<h3>'+ok+' su '+tot+'</h3><p>'+(ok===tot?'Tutto corretto.':ok/tot>=.7?'Buon risultato. Ripassa gli errori per fissarli.':'Ripassa le strutture sbagliate e riprova.')+'</p>');if(sbagli.length)add('Ripassa '+sbagli.length+(sbagli.length===1?' errore':' errori'),()=>avvia(modo,sbagli),'wide accent');add('Altre dieci domande',()=>avvia(modo),'wide');add('Scegli un altro esercizio',menu,'wide');return X.icone()}
   let q=null;for(let i=0;i<14&&!q;i++){q=await GEN[modo](lista?.[n]);if(q&&!lista&&visti.has(q.id))q=null;if(lista&&!q)break}
   if(io!==turno)return;if(!q){n++;return avanti()}visti.add(q.id)
   panel(MODI[modo][1]);put('<small>'+(n+1)+' DI '+tot+'</small><p>Preparo il modello…</p>')
   await q.mostra();if(io!==turno)return
   panel(MODI[modo][1]);put('<small>'+(n+1)+' DI '+tot+' · CORRETTE '+ok+'</small><h3></h3>');S.querySelector('h3').textContent=q.domanda
   const box=document.createElement('div');S.append(box)
   for(const t of mescola([q.giusta,...(typeof q.altre==='function'?q.altre():q.altre)]))box.append(html(t,()=>{
    const si=t===q.giusta;for(const b of box.children){b.disabled=true;if(b.textContent===q.giusta)b.classList.add('accent');else if(b.textContent===t)b.classList.add('sbagliata')}
    ok+=si;n++;const st=legge(),v=st[modo]||{n:0,ok:0,err:[]};v.n++;v.ok+=+si;v.err=(v.err||[]).filter(x=>x!==q.id);if(!si){v.err.unshift(q.id);v.err=v.err.slice(0,40);sbagli.push(q.id)}st[modo]=v;scrive(st)
    const e=document.createElement('div');e.className='result';const h=document.createElement('b'),p=document.createElement('p');h.textContent=si?'Corretto':'Risposta: '+q.giusta;p.textContent=q.spiega;e.append(h,p);S.append(e)
    S.append(html(n<tot?'Avanti':'Risultato',avanti,'wide accent'));if(q.apri)S.append(html('Apri la scheda',()=>{turno++;q.apri()},'wide'));if(modo==='patologie')X.mostraSegni?.();S.scrollTop=S.scrollHeight
   },'wide'))
   S.append(html('Esci',menu,'wide'));X.icone()
  }
  avanti()
 }
 return {menu,avvia,ferma(){turno++}}
}
