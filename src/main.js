import {discs,segments,discIndex,buildDiscs,sectionDisc} from './vertebrae.js'
import {districtsFor} from './distretti.js'
let anatomy,openedDisc=''
import {chordIndex,attach} from './chordae.js'
import {smoothVessel} from './perfusion.js'
import {extra,senses} from './sensi.js'
import {strati,testi} from './integrazioni.js'
import {strumenti} from './strumenti.js'
import {costruisci,libera} from './lesioni.js'
import {scene3d} from './patologie3d.js'
import {quiz3d} from './quiz3d.js'
import {VERSIONE,avvisoIniziale,informazioni,salvaFile,avviaNativo,nativo,NOTA} from './avvisi.js'
let lesioni=null,Q3=null,mutoEtichette=false
function togliLesioni(){if(lesioni){scene.remove(lesioni.g);libera(lesioni.g);lesioni=null}mutoEtichette=false}
let S3=null,stile=null,prossimo=null,scuro=true
import {colore,velo,ALIAS} from './strati2.js'
import {areaStyle} from './areas.js'
areaStyle()
function microHub(){
 setSection('micro');panel('Microscopia')
 const grid=hubGrid()
 hubCard(grid,'microscope','Preparati','Esplora la raccolta di immagini e le annotazioni.',()=>specimens(),'Osserva')
 hubCard(grid,'scan','Riconoscimento','Metti alla prova la lettura dei preparati.',()=>specimens(0,'quiz'),'Esercitati')
 griglia(S,['epi','connective','muscle','skin','bone','neuron'].map(k=>P.lab(k)));icons()
}
function physiologyHub(){
 if(!pronta('physiology'))return inArrivo('physiology')
 setSection('physiology');panel('Fisiologia')
 for(const [titolo,voci] of [
  ['Cuore e circolazione',[['heart-pulse','Torrente circolatorio','Segui il sangue nel corpo e varia la gittata cardiaca.',()=>startFlow()],['activity','Conduzione cardiaca','Dal nodo senoatriale alle fibre di Purkinje.',()=>lesson('heart',1)],['heart-pulse','Valvole cardiache','Movimento dei lembi durante il ciclo.',()=>lesson('valves')],['activity','Ciclo cardiaco','Riempimento, contrazione, eiezione, rilasciamento.',()=>lesson('cycle')],['network','Circuiti vascolari','Circolo sistemico, polmonare e coronarico.',()=>lesson('circulation')]]],
  ['Respiro, rene e digestione',[['wind','Alveoli e scambi','Ventilazione e rapporto con i capillari.',()=>lesson('copd')],['mic','Corde vocali','Apertura e chiusura della glottide.',()=>lesson('larynx',1)],['droplets','Nefrone','Percorso del filtrato dal glomerulo al dotto collettore.',()=>lesson('renal',1)],['droplets','Vescica','Arrivo dell’urina e trigono.',()=>lesson('bladder')],['utensils','Peristalsi','Movimento della parete intestinale.',()=>lesson('bowel')],['shapes','Pancreas esocrino','Percorso degli enzimi verso il duodeno.',()=>lesson('pancreas')]]],
  ['Sistema nervoso e sensi',[['zap','Impulso nervoso','Conduzione continua e saltatoria.',()=>lesson('neuron',2)],['brain','Circolazione del liquor','Dai ventricoli laterali al quarto.',()=>lesson('brain',1)],['ear','Udito','Dal timpano alla coclea.',()=>lesson('ear')],['ear','Organo del Corti','Vibrazione della membrana basilare.',()=>lesson('ear',3)],['eye','Percorso della luce','Dalla cornea alla fovea.',()=>lesson('eye',1)]]],
  ['Muscolo, ormoni e riproduzione',[['biceps-flexed','Contrazione del sarcomero','Scorrimento di actina e miosina.',()=>lesson('muscle',1)],['shapes','Insulina e glucosio','Trasporto del glucosio nella cellula.',()=>lesson('diabetes')],['shapes','Follicoli tiroidei','Rilascio degli ormoni nel sangue.',()=>lesson('thyroid',1)],['circle-dot','Secrezione del latte','Alveoli, prolattina e ossitocina.',()=>lesson('breast',1)],['users','Percorso dell’ovocita','Dall’ovaio alla cavità uterina.',()=>lesson('female')],['waypoints','Linfonodo','Flusso della linfa e centri germinativi.',()=>lesson('lymph',1)]]]
 ]){put('<h3>'+titolo+'</h3>');const g=hubGrid();for(const [ic,t,c,f] of voci)hubCard(g,ic,t,c,f,'Animazione')}
}
function generalHub(){
 setSection('general');panel('Patologia generale');S.append(etichettaIA());hubIntro('MECCANISMI DI MALATTIA','Come le cellule rispondono al danno, come nasce l’infiammazione e come si riparano i tessuti.')
 const g=hubGrid(),t=catalog.general[3];g.coperte=Object.fromEntries(t.map((x,i)=>[x,['l-general-'+i,'Tegumentario']]));const d=['Organuli e membrana integri: il riferimento.','Rigonfiamento, vacuoli e bolle di membrana.','Rottura della membrana e richiamo infiammatorio.','Frammentazione ordinata e fagocitosi.','Vasodilatazione, edema e migrazione dei neutrofili.','Tessuto di granulazione, collagene e nuovi vasi.','Alterazione cellulare, invasione e angiogenesi.']
 t.forEach((x,i)=>hubCard(g,['box','droplets','flame','scissors','thermometer','bandage','network'][i],x,d[i],()=>lesson('general',i),'Modello 3D'))
 put('<h3>Collegamenti</h3>');for(const [x,k,n] of [['Trombosi ed embolia','vte',1],['Aterosclerosi','plaque',1],['Infiammazione cronica intestinale','crohn',1],['Lesione da pressione','pressure',0]])add(x+' · 3D',()=>lesson(k,n))
}
function areaNav(){
 const key=document.body.dataset.area
 if(!key)return
 S.classList.remove('conTestata')
 const h=S.querySelector('h2').textContent
 if(RADICI.has(h))return
 let nav=document.createElement('nav');nav.id='areaNav'
 nav.append(html('←  Indietro',()=>window.history.back(),''))
 S.prepend(nav)
}
const apri={imaging:()=>imagingHub(),nursing:()=>proceduresHub(),drugs:()=>pharmacy(),micro:()=>microHub(),physiology:()=>physiologyHub(),pathologies:()=>pathologiesHub(),theory:()=>theoryHub(),exercises:()=>exercisesHub(),general:()=>generalHub()}
function inArrivo(id){toast(sezioni[id].titolo+' · '+ETICHETTA)}
function schedaSezione(grid,id){
 const s=sezioni[id],ok=pronta(id)
 hubCard(grid,s.icona,s.titolo,s.sotto,apri[id],ok?'Apri':ETICHETTA,!ok)
}
function ambiente(id){
 setSection(id);tip.hidden=true;quiz='';panel(ambienti[id].titolo)
 const ids=Object.keys(sezioni).filter(k=>sezioni[k].ambiente===id)
 const g=hubGrid()
 for(const k of ids.filter(pronta))schedaSezione(g,k)
 if(id==='pratica'){
  put('<h3>Continua a studiare</h3>')
  add('Percorsi guidati',()=>{setSection('exercises');guided()})
  add('Progressi e ripasso degli errori',()=>{setSection('exercises');progress()})
 }
 icons()
}
// Profondità: 0 home, 1 ambiente o atlante, 2 sezione o scheda dell'atlante, 3 pagina interna, +1 per finestra
function livello(){
 const finestre=document.querySelectorAll('dialog[open]').length
 if(document.body.classList.contains('landing'))return finestre
 const a=document.body.dataset.area,s=sezioni[a]
 if(!a)return (S.hidden||atlanteDaCasa?1:ritorno?daCasa===ritorno?2:3:2)+finestre
 {const h=S.querySelector('h2')?.textContent;if(h&&(h===daCasa||RADICI.has(h)))return 1+finestre}
 return (s?S.querySelector('h2')?.textContent===s.titolo?1:2:1)+finestre
}
function sali(){
 const d=[...document.querySelectorAll('dialog[open]')].pop()
 if(d)return d.close()
 const a=document.body.dataset.area,s=sezioni[a]
 if(!a&&!S.hidden&&atlanteDaCasa){atlanteDaCasa=false;return vetrina.casa()}
 if(!a&&!S.hidden&&ritorno){const t=ritorno;setSection('pathologies');return recordPage(autori.get(t))}
 if(!a&&!S.hidden)return close()
 if(a&&(h=>h===daCasa||RADICI.has(h))(S.querySelector('h2').textContent)){daCasa='';return vetrina.casa()}
 if(!s)return $('#appHeader strong').click()
 S.querySelector('h2').textContent===s.titolo?vetrina.casa():apri[a]()
}
import {complications} from './complications.js'
import {compareMR} from './paired.js'
import {proteggi} from './grafica.js'
import {star,portal,saved as salvatiCasa} from './portal.js'
import {tessera,fila,griglia,testata,barra,stileVetrina,ricorda,slug,TINTE} from './vetrina.js'
import {pagine,cop,COPERTA} from './pagine.js'
stileVetrina()
const RADICI=new Set(['Patologie','Esercizi','Cerca'])
let vetrina=null,P=null,daCasa='',atlanteDaCasa=false,ritorno=''
// Apre qualcosa dalla pagina iniziale: "indietro" riporta alla pagina iniziale.
function dalla(f){return ()=>{const era=vetrina?.esci();const r=f();atlanteDaCasa=!!era&&!document.body.dataset.area;daCasa=era&&document.body.dataset.area&&!S.hidden?S.querySelector('h2')?.textContent||'':daCasa;return r}}
function etichettaIA(){const e=document.createElement('small');e.className='etichettaIA';e.textContent='Testo creato con l’IA. Verifica sulla fonte.';return e}
import {pressure} from './pressure.js'
function auscultate(){pressure({panel,S,html,back:exercisesHub});star(S,()=>({kind:'exercise',key:'bp',title:'Pressione arteriosa'}))}
import {ears,earPanel} from './hearing.js'
import {pinch,blankPair} from './gesture.js'
import {archiveQuiz} from './review.js'
function reviewDiseases(){archiveQuiz({entries:archivio,root:S,panel,put,add,html,read:recordPage,storage:localStorage})}
import {fdi,archIds,arches,dentalPanel} from './dental.js'
let stack=[]
import {archivio} from './archivio.js'
import {clinica,VOCI,nuoveSchedePatologia,modello3d,eccezioni3d} from './clinica.js'
archivio.push(...nuoveSchedePatologia)
import {procedure} from './procedure.js'
import {makeFlow,districts,flowSources,pulmonary} from './flusso.js'
import {microscope,specimenStats,slides} from './reperti.js'
function specimens(i=0,mode='study'){quiz='';microscope(lesson,i,mode)}
import {apriPercorsi} from './percorsi.js'
function guided(){quiz='';apriPercorsi({S,panel,add,catalog,cases,lesson,study})}
import {catalog,cases} from './modules.js'
import {ambienti,sezioni,pronta,applicaBlocchi,ETICHETTA} from './sezioni.js'
import {indietro} from './indietro.js'
applicaBlocchi(catalog,cases)
import {showLab} from './lab.js'
async function bodyForLab(){
 await Promise.all(['Cute','Digerente'].map(load))
 let skin=Object.values(objs).filter(m=>m.userData.g==='Cute')
 let gut=['Liver','Stomach','Pancreas','Jejunum','Ileum','Duodenum',...large].map(id=>objs[id]).filter(Boolean)
 if(!skin.length||!gut.length)throw Error('Asset non disponibili')
 return {skin,gut,sex}
}
function lesson(key,stage=0,paired='',saved){if(!catalog[key])return toast(ETICHETTA);quiz='';ricorda({t:catalog[key][0],tipo:'lab',k:key,n:stage});showLab(key,software,id=>{vetrina?.esci();return id==='embolus'?startFlow(8):focusOn(id)},stage,paired,specimens,saved,bodyForLab)}
function clinical(deck=cases.slice(),i=0,points=0){
 panel('Casi clinici')
 if(i===deck.length){put('<h3>'+points+' su '+i+' risposte corrette</h3>');add('Ripeti',()=>clinical());add('Progressi',progress);return}
 let [key,stage,question,options,right,why]=deck[i]
 put('<small>CASO SIMULATO · '+(i+1)+' DI '+deck.length+'</small><p>'+question+'</p>')
 let group=document.createElement('div');S.append(group)
 options.forEach((op,j)=>group.append(html(op,()=>{
 let ok=j===right
 for(let b of group.children)b.disabled=true
 group.children[right].classList.add('accent')
 put('<h3>'+(ok?'Corretto':'Da ripassare')+'</h3><p>'+why+'</p>')
 let stats=JSON.parse(localStorage.atlasCases||'{}'),a=stats[key]||{n:0,ok:0}
 a.n++;a.ok+=Number(ok);a.review=!ok;stats[key]=a;localStorage.atlasCases=JSON.stringify(stats)
 add('Osserva in laboratorio · '+catalog[key][3][stage],()=>lesson(key,stage))
 add(i===deck.length-1?'Risultato':'Caso successivo',()=>clinical(deck,i+1,points+Number(ok)),'wide accent')
 S.scrollTop=S.scrollHeight
 })))
}

function laboratory(){
 panel('Laboratorio')
 for(let [title,keys] of [['ANATOMIA E ISTOLOGIA',['ear','eye','brain','heart','larynx','thyroid','breast','renal','bladder','adrenal','liver','pancreas','bowel','lymph','female','male','knee','muscle','connective','epi','neuron']],['PATOLOGIA E FISIOLOGIA',['general','cycle','circulation','crohn','rcu','mega','copd','plaque','fat']],['ASSISTENZA',['wound']],['ESERCIZI CON OGGETTI 3D',['tubes','devices']],['DIAGNOSTICA PER IMMAGINI',['mri']]]){
 put('<small>'+title+'</small>')
 for(let k of keys)add(catalog[k][0],()=>lesson(k))
 }
}

let activeSection='atlas'
function setSection(id){
 vetrina?.esci();if(id!=='atlas'){ritorno='';atlanteDaCasa=false}
 if(id==='atlas')delete document.body.dataset.area
 else document.body.dataset.area=id
 activeSection=id
 document.querySelectorAll('#primaryNav .primary').forEach(b=>b.classList.toggle('on',b.id===id))
}
function hubIntro(kicker,copy){put('<small class="section-kicker">'+kicker+'</small><p class="hub-intro">'+copy+'</p>')}
function hubCard(grid,ico,title,copy,action,status='Apri',disabled=false){
 const im=COPERTA[title]||grid.coperte?.[title]
 if(im&&cop(im[0])&&!disabled&&document.body.dataset.area){grid.className='muro larga';const t=tessera({t:title,s:copy,img:im[0],tinta:im[1],fn:action});grid.append(t);return t}
 let b=document.createElement(disabled?'article':'button');b.className='hub-card'+(disabled?' disabled':'')
 b.innerHTML=icon(ico)+'<b></b><small></small><span class=status></span>'
 b.querySelector('b').textContent=title;b.querySelector('small').textContent=copy;b.querySelector('.status').textContent=status
 if(!disabled)b.onclick=action;grid.append(b);queueMicrotask(icons);return b
}
function hubGrid(){let g=document.createElement('div');g.className='hub-grid';S.append(g);return g}
function recordPage(entry){
 let [title,system,organ,definition,point,source,url]=entry,model=Object.keys(complications).find(k=>complications[k][0]===title)
 if(!document.body.dataset.area)setSection('pathologies')
 panel(title);ricorda({t:title,tipo:'pat',k:title});if(cop('p-'+slug(title)))testata(S,{img:'p-'+slug(title),tinta:system})
 star(S.querySelector('.spread .row')||S,()=>({kind:'card',key:title,title}))
 if(scene3d[title])add('Guarda in 3D',()=>{patologia3d(title);ritorno=title},'wide accent')
 S.append(etichettaIA())
 put('<p class=attacco>'+definition+'</p><h3>Da ricordare</h3><p>'+point+'</p><a target="_blank" rel="noopener" href="'+url+'">'+source+'</a><p><small>Fonte per l’approfondimento, dicembre 2026</small></p>')
 const testo=clinica[title]
 if(testo){testo.forEach((t,i)=>{const d=document.createElement('details');d.className='course';d.open=i<1;const h=document.createElement('summary');h.textContent=VOCI[i];const c=document.createElement('p');c.style.padding='0 14px 12px';c.style.margin='0';c.textContent=t;d.append(h,c);S.append(d)});put('<p><small>'+NOTA+' Non sostituisce protocolli e linee guida locali.</small></p>')}
 let id=({Appendice:'Vermiform appendix',Esofago:'Oesophagus',Prostata:'Prostate',Tiroide:'Thyroid gland',Surreni:'Suprarenal gland.r',Paratiroidi:'Superior parathyroid gland.r',Epididimo:'Epididymis.r',Testicolo:'Testis.r',Mammella:'Mammelle',Ipofisi:'Adenohypophysis','Canale anale':'Rectum'})[organ]||organ,det=eccezioni3d[title]||modello3d[organ]
 if(title.startsWith('Diabete mellito'))add('Insulina e glucosio · 3D',()=>lesson('diabetes',title.endsWith('1')?1:3),'wide accent')
 if(model){
  add('Studia in 3D · '+title,()=>lesson(model,1),'wide accent')
  add('Ripassa il metabolismo del glucosio',()=>lesson('diabetes'))
 }else if(['Trombosi venosa profonda','Embolia polmonare'].includes(title)){
  add('Alterazione in 3D',()=>lesson('vte',title.startsWith('Trombosi')?1:3),'wide accent')
  add('Segui l’embolo nel corpo',()=>startFlow(8))
  add('Scenario postoperatorio',()=>lesson('vteCare'))
 }else if(system==='Occhio'){
  add('Anatomia di riferimento · occhio',()=>lesson('eye'))
  put('<small>Sezione dell’occhio per il ripasso anatomico.</small>')
 }else if(members(id).length){
  add('Anatomia di riferimento · '+(id==='Kidney.r'?'Reni':name(id)),async()=>{if(id==='Kidney.r'){stopFlow();draft=['Kidney.r','Kidney.l'];await applyCompare()}else{await focusOn(id);solo=true;refresh()}recordPage(entry)},'wide')
  put('<small>Struttura normale, per confronto.</small>')
 }else if(!det)put('<p>Nessun modello specifico disponibile nella vista corrente.</p>')
 if(title==='Lesioni da pressione')add('Caso sul tallone',()=>lesson('pressure'))
 if(det&&!model)add('Dettaglio 3D · '+catalog[det[0]][0]+' · '+catalog[det[0]][3][det[1]],()=>lesson(...det),members(id).length?'wide':'wide accent')
 add('Appunti',()=>note(title))
 fila(S,system,P.simili(title),{forma:'poster',tutto:pathologiesHub,etichetta:'Tutte'});icons()
}
const SPECIALI=[['Retinopatia diabetica','Occhio','retinaD',1],['Malattia renale diabetica','Urinario','kidneyD',1],['Polineuropatia diabetica distale','Nervoso','nerveD',1],['Diabete · tipo 1','Endocrino','diabetes',1],['Diabete · tipo 2','Endocrino','diabetes',3],['Carie dentale','Digerente','incisor',2],['Trombosi venosa profonda','Cardiovascolare','vte',1],['Embolia polmonare','Cardiovascolare','vte',3],['Otite esterna','Orecchio','otitis',1],['Otite media con effusione','Orecchio','otitis',2],['Cataratta','Occhio','eye',2],['Glaucoma · esempio di deflusso ridotto','Occhio','eye',3],['Malattia di Crohn','Digerente','crohn',1],['Rettocolite ulcerosa','Digerente','rcu',1],['Megacolon tossico','Digerente','mega',2],['BPCO','Respiratorio','copd',2],['Aterosclerosi','Cardiovascolare','plaque',2],['Obesità','Endocrino','fat',1]]
const visibile3d=t=>!scene3d[t]?.sesso||scene3d[t].sesso===sex
function archiveList(filter=''){
 let q=document.createElement('input'),sys=document.createElement('select'),list=document.createElement('div')
 q.type='search';q.placeholder='Cerca patologia o organo';q.ariaLabel=q.placeholder;sys.ariaLabel='Apparato'
 for(let t of ['Tutti gli apparati',...new Set([...archivio.map(a=>a[1]),'Orecchio'])]){let o=document.createElement('option');o.textContent=t;sys.append(o)}
 S.append(q,sys,list)
 let special=SPECIALI
 function draw(){
  list.replaceChildren()
  let match=(t,s)=>clean(t).includes(clean(q.value))&&(!sys.selectedIndex||sys.value===s)
  for(let [t,s,k,i] of special)if(match(t+' '+(k==='diabetes'?(i===1?'diabete mellito di tipo 1 dm1 t1d':'diabete mellito di tipo 2 dm2 t2d insulinoresistenza'):k==='eye'?'occhio oculare':k==='vte'?(i===1?'tvp dvt trombo':'tep embolo ep'):catalog[k][2]),s))list.append(html(t+' · 3D',()=>lesson(k,i),'wide on'))
  let rows=archivio.filter(([t,s,id,,,,,alias])=>match([t,s,name(id),alias].join(' '),s))
  let count=document.createElement('small');count.textContent=rows.length+' schede cliniche';list.append(count)
  for(let entry of rows.sort((a,b)=>a[0].localeCompare(b[0],'it')))list.append(html(entry[0],()=>recordPage(entry)))
 }
 q.oninput=sys.onchange=draw;q.value=filter;draw()
}
function pathologiesHub(){
 setSection('pathologies');tip.hidden=true;quiz='';panel('Patologie')
 const box=document.createElement('div');box.className='cercaBox';box.innerHTML=icon('search')+'<input type=search placeholder="Cerca patologia o organo" aria-label="Cerca patologia o organo">';S.append(box)
 const chips=document.createElement('div'),corpo=document.createElement('div'),q=box.querySelector('input'),gruppi=P.gruppi();chips.className='chip-row';S.append(chips,corpo)
 let scelto=''
 const vedi=e=>visibile3d(e[0])
 for(const t of ['Tutte',...gruppi.map(g=>g[0])]){const b=html(t,()=>{scelto=t==='Tutte'?'':t;for(const x of chips.children)x.classList.toggle('on',x===b);disegna()},t==='Tutte'?'on':'');chips.append(b)}
 function disegna(){
  corpo.replaceChildren();const cerca=clean(q.value)
  if(!cerca&&!scelto){for(const [s,l] of gruppi)fila(corpo,s,l.filter(vedi).slice(0,14).map(e=>P.pat(e,0,0,1)),{forma:'poster',tutto:l.length>3?()=>{chips.children[1+gruppi.findIndex(g=>g[0]===s)].click();S.scrollTop=0}:null,etichetta:'Tutte · '+l.length});
   const h=document.createElement('div');corpo.append(h);h.append(html('Ripasso per apparato',reviewDiseases,'wide'),html('Le mie schede',()=>library(),'wide'))}
  else{const l=archivio.filter(e=>(!scelto||e[1]===scelto)&&clean([e[0],e[1],name(e[2]),e[7]||''].join(' ')).includes(cerca)).sort((a,b)=>a[0].localeCompare(b[0],'it')).map(e=>P.pat(e,0,0,!!scelto))
   const sp=SPECIALI.filter(([t,s])=>(!scelto||s===scelto)&&clean(t+' '+s).includes(cerca)).map(([t,s,k,i])=>({...P.lab(k,i,t),s:'Dettaglio 3D',tinta:s}))
   if(l.length||sp.length)griglia(corpo,[...l,...sp],'poster');else corpo.textContent='Nessuna patologia trovata. Prova con un organo o un sintomo.'}
  icons()
 }
 q.oninput=disegna;disegna()
}
function exercisesHub(){
 setSection('exercises');tip.hidden=true;quiz='';panel('Esercizi')
 let chips=document.createElement('div');chips.className='chip-row';S.append(chips)
 for(let [t,f] of [['Percorsi',guided],['Esame',()=>clinical()],['Progressi',progress]])chips.append(html(t,f,''))
 function group(title,open=false){
  let box=document.createElement('details'),head=document.createElement('summary')
  box.open=open;head.textContent=title;box.className='exerciseGroup'
  box.append(head);S.append(box);return box
 }
 fila(S,'Esercizi sul corpo in 3D',P.quiz(),{tutto:()=>Q3.menu(),etichetta:'Risultati'})
 fila(S,'Assistenza',P.assist(),{forma:'larga',tutto:proceduresHub})
 let g=group('Assistenza e strumenti')
 function option(t,f){let b=html(t,f);b.ariaLabel=t;g.append(b)}
 option('Procedure assistenziali · '+Object.keys(procedure).length+' scenari',proceduresHub)
 option('Gesti di medicazione · trascina in 3D',()=>lesson('wound',3))
 option('Pressione · suoni di Korotkoff',auscultate)
 option('Riconosci le provette',()=>lesson('tubes',1))
 option('Aghi e cateteri in 3D',()=>lesson('devices'))
 option('CVP, PICC, Midline e CVC in 3D',()=>lesson('access'))
 g=group('Anatomia e riconoscimento')
 option('Anatomia a punti',practice)
 option('Riconoscimento sulle sezioni 3D',()=>{
 panel('Riconoscimento 3D')
 put('<p>Scegli una sezione e premi “Esercitati sul modello”. Tocca le strutture richieste e ripassa gli errori.</p>')
 for(let k of ['retinaD','kidneyD','nerveD','diabetes','incisor','plaque','vte','ear','eye','brain','heart','valves','larynx','thyroid','breast','bladder','adrenal','lymph','female','male','knee','connective','renal','pancreas','muscle','neuron','skin','bone','stomach','liver','access','mega']){
 let d=document.createElement('details'),head=document.createElement('summary');head.textContent=catalog[k][0]+' · '+catalog[k][3].length;d.append(head);S.append(d)
 catalog[k][3].forEach((t,i)=>d.append(html(t,()=>lesson(k,i))))
 }
 add('Progressi',progress)
 })
 option('Riconosci gli ossicini',()=>dentalPractice('Ossicini destri'))
 option('Riconosci i denti · FDI',()=>dentalPractice(arches[0]))
 g=group('Patologie e casi clinici')
 option('Casi clinici · '+cases.length+' domande',()=>clinical())
 option('Ripasso delle patologie · '+archivio.length+' schede',reviewDiseases)
 option('Scenario postoperatorio · tromboembolia',()=>lesson('vteCare'))
 g=group('Imaging e microscopia')
 option('Riconoscimento su TC e RM',imagingHub)
 option('Micrografie ed endoscopie',()=>specimens(0,'test'))
}
function proceduresHub(){setSection('nursing')
 panel('Procedure')
 S.append(etichettaIA());griglia(S,P.assist(),'larga')
 add('Accessi venosi in sezione',()=>lesson('access'),'wide accent')
 add('Pressione · suoni di Korotkoff',auscultate)
 for(let [k,p] of Object.entries(procedure))add(p.title+(['vteCare','otic','drops','cvp','picc','cvc','wound'].includes(k)?' · 3D':' · Caso')+(localStorage['case-'+k]?' · '+localStorage['case-'+k]:''),()=>lesson(k))
 add('Altri esercizi',exercisesHub)
}
function imagingHub(){
 setSection('imaging');tip.hidden=true;quiz='';panel('Radiologia')
 hubIntro('DIAGNOSTICA PER IMMAGINI','Scorri i piani, riconosci gli organi e confrontali con il modello 3D.')
 let g=hubGrid()
 g.remove();griglia(S,P.esami());g=hubGrid()
 if(0)hubCard(g,'brain','RM encefalo · MNI152','Tre piani sincronizzati, coordinate e contrasto.',()=>lesson('mri'),'Dataset disponibile')
 if(0)for(let k of ['tc-torace','tc-addome','tc-pelvi','rm-addome','rx'])hubCard(g,'scan-line',catalog[k][0],k==='rx'?'Due proiezioni e test di riconoscimento':'Tre piani, scorrimento e riconoscimento al tocco',()=>lesson(k),'Esame di ricerca')
 hubCard(g,'scan','Confronto RM locale','Due sequenze o pre e post-MDC su griglia comune.',compareMR,'Richiede due file NIfTI')
 put('<div class=source-note>Esami preacquisiti per lo studio. Il corpo dell’atlante proviene da altri dati.</div>')
}
function internals(){
 if(document.body.dataset.area!=='theory')setSection('theory');panel('Anatomia interna')
 for(let [label,keys] of [['Organi e apparati',['ear','eye','brain','incisor','heart','valves','larynx','copd','thyroid','breast','stomach','liver','pancreas','bowel','renal','bladder','adrenal','lymph','female','male','knee']],['Tessuti e cellule',['skin','connective','bone','muscle','epi','neuron']],['Accessi venosi',['access']]]){
 put('<h3>'+label+'</h3>');griglia(S,keys.map(k=>P.lab(k,0,k==='copd'?'Bronchioli e alveoli':undefined)))
 }
 add('Torna a Teoria',theoryHub)
}
function pharmacy(){if(!pronta('drugs'))return inArrivo('drugs');setSection('drugs')
 panel('Farmacologia')
 hubIntro('FARMACI IN 3D','Scegli un principio attivo. Le animazioni illustrano i meccanismi e non calcolano dosi.')
 let grid=hubGrid()
 for(let [key,details] of [['drug','Via inalatoria · muscolatura bronchiale'],['vedo','Anticorpo · adesione dei linfociti intestinali'],['apix','Via orale · fattore Xa'],['cipro','Via auricolare · condotto esterno'],['timolol','Via oftalmica · produzione di umore acqueo']])hubCard(grid,'pill',catalog[key][0],details,()=>lesson(key),'Studia')
 add('Gocce auricolari',()=>lesson('otic'))
 add('Instillazione di collirio',()=>lesson('drops'))
 add('Torna a Teoria',theoryHub)
}
function theoryHub(){
 setSection('theory');tip.hidden=true;quiz='';panel('Teoria')
 hubIntro('ATLANTE E TEORIA','Contenuti collegati al modello: anatomia, malattia, procedure e assistenza.')
 add('Cerca un argomento o fai una domanda',()=>ask(pick||sel),'wide accent')
 add('Anatomia interna e istologia',internals,'wide on')
 let g=hubGrid()
 hubCard(g,'bone','Anatomia e rapporti','Strutture, apparati, selezione multipla e interno.',study,'Consulta')
 schedaSezione(g,'physiology')
 schedaSezione(g,'general')
 hubCard(g,'stethoscope','Patologia','Definizioni, meccanismi, diagnosi e complicanze.',pathologiesHub,'Schede collegate')
 schedaSezione(g,'drugs')
 hubCard(g,'clipboard-plus','Procedure','Sequenze guidate, sicurezza e assistenza.',proceduresHub,'Simulazioni')
 hubCard(g,'notebook-pen','Note personali','Appunti e viste salvate su questo dispositivo.',notes,'Personale')
}
function scope(){
 panel('Contenuti e limiti')
 for(let [label,description,fn] of [
 ['Atlante','Tocca più parti, fai doppio tocco per rimuoverne una o tieni premuta una parte selezionata per isolare il gruppo. Due tocchi sullo sfondo azzerano la selezione. I gesti nei singoli laboratori possono differire.',reset],
 ['Anatomia interna','Sezioni e ricostruzioni didattiche disponibili per una selezione di organi. Le superfici dell’atlante non descrivono ogni struttura interna.',internals],
 ['Patologie',archivio.length+' schede con sintomi, diagnosi, trattamento, assistenza e segnali d’allarme. I modelli patologici dedicati sono segnalati in elenco. L’anatomia di riferimento è distinta dalla lesione.',pathologiesHub],
 ['Circolazione','Torrente circolatorio con percorsi guidati. Tempi e portate illustrativi, senza misure emodinamiche.',()=>startFlow()],
 ['Assistenza',Object.keys(procedure).length+' scenari. Gesti 3D ed Esame gesti valutano quattro movimenti vincolati. Gli altri scenari valutano le decisioni. Nessuna prova certifica la tecnica clinica.',proceduresHub],
 ['Imaging','Volumi preacquisiti, template cerebrale e radiografie. Il confronto locale richiede due serie NIfTI già registrate. Nessuna simulazione validata dell’acquisizione o refertazione.',imagingHub]
 ]){put('<h3>'+label+'</h3><p>'+description+'</p>');add('Apri · '+label,fn)}
 put('<small>Uso didattico. I modelli sono semplificati e uniscono soggetti diversi.</small>')
}
function moreHub(){
 if(vetrina?.esci())setSection('altro')
 panel('Altri strumenti');hubIntro('IMPOSTAZIONI E SUPPORTO','Impostazioni, appunti e fonti.')
 put('<p>Un tocco aggiunge una struttura. Due tocchi sulla struttura la rimuovono. Tieni premuto per isolare il gruppo. Due tocchi sullo sfondo azzerano la selezione. Allarga due dita sul dettaglio da ingrandire.</p>')
 add('Domande e risposte',()=>ask(pick||sel),'wide accent');add('Contenuti disponibili e limiti',scope);add('Seleziona più organi',()=>choose(pick||sel));add('Note e viste salvate',notes);add('Dimensione del testo',fontPanel);add('Cambia colore',()=>{document.body.dataset.tone=localStorage.atlasTone=document.body.dataset.tone==='iris'?'sea':'iris'});if(!nativo())add('Installa e condividi',install);add('Informazioni e privacy',()=>informazioni({panel,put,add,fonti:()=>$('#info').click()}),'wide on');add('Fonti, licenze e limiti',()=>$('#info').click())
}
let lastTap=null,isolated=null,condition="",lab=null,pick="",compare=[],draft=[],editing=false;
import * as T from 'three'
import {nomeIt,senzaNome} from './nomi.js'
import {OrbitControls} from 'three/examples/jsm/controls/OrbitControls.js'
import {gunzipSync} from 'fflate'
const $=s=>document.querySelector(s),c=$('canvas'),L=$('#layers'),S=$('#sheet'),A=$('#labels'),tip=$('#tip'),mobile=()=>innerWidth<=760,icon=i=>'<i data-lucide="'+i+'"></i>',icons=()=>lucide.createIcons(),btn=(id,i,t)=>'<button id="'+id+'" title="'+t+'" aria-label="'+t+'">'+icon(i)+'</button>',html=(t,f,k='wide')=>{let b=document.createElement('button');b.className=k;b.textContent=t;b.onclick=f;return b},v=(...a)=>new T.Vector3(...a)
const groups={Encefalo:['brain','d89b89'],[discs]:['layers','d9ba93'],Cute:['fingerprint','e4ad85'],Muscoli:['biceps-flexed','be5950'],Scheletro:['bone','e9ddc9'],Cuore:['heart-pulse','c83938'],Respiratorio:['wind','e48b87'],Digerente:['utensils','e39b6c'],Visceri:['shapes','b86567'],Arterie:['git-fork','ed484d'],Vene:['network','427ee2'],Linfatico:['waypoints','57c88c'],Nervoso:['zap','f1c95d']}
let sex=localStorage.anatomiaSex==='F'?'F':'M',female=sex==='F',custom=JSON.parse(localStorage.atlasDiseases||'[]');let marked=[];let data=await(await fetch('data'+sex+'.json?v=8')).json(),all=[],objs={},loads={},opacity={},base=['Scheletro','Cuore','Respiratorio','Digerente','Visceri'],scene=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.001,30),r=c.getContext('webgl2',{alpha:true,antialias:true})?new T.WebGLRenderer({canvas:c,alpha:true,antialias:true}):software(),controls=new OrbitControls(cam,c)
let enabled=new Set(base),sel='',mode=1,solo=false,anim=null,dirty=true,play=!window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches,cut=false,history=[],quiz='',rcu=0,timer,db=JSON.parse(localStorage.atlas3||'{}'),saved=JSON.parse(localStorage.viste3||'[]')
let switching=false,backdrop=null,turn=null,preview=null
const soloFemale={Utero:['body_of_uterus','fundus_of_uterus','cornua','lower_uterine_segment','posterior_wall_of_uterus','anterior_wall_of_uterus','cervix','internal_cervical_os','external_cervical_os'],Ovaie:['Ovary_L','Ovary_R'],'Tube uterine':['Fallopian_Tube_L','Fallopian_Tube_R','abdominal_ostium_of_uterine_tube']}
soloFemale['Pelvi femminile']=[...Object.values(soloFemale).flat(),'Urinary bladder','Rectum']
let regional={}
let bpm=72,stroke=70,bloodRed=true,flow=null,flowState=null,flowSerial=0,clock=0,rate=1,airwayMode=false
function stopFlow(){
 flowSerial++
 if(!flowState)return
 flow?.dispose();flow=null
 ;({enabled,opacity,mode,play}=flowState)
 flowState=null
 for(let o of Object.values(objs))o.scale.setScalar(1)
 tools();layers()
}
function flowVisibility(o){
 let {g,id}=o.userData,n=flow.n
 if(flow.inline&&!['Cuore','Arterie','Vene'].includes(g))return enabled.has(sense.layers.get(id)||g)?(g==='Cute'?.07:.26):0
 if(!enabled.has(g)||!opacity[g])return 0
 if(g==='Cuore')return id.startsWith('Valvola')?.73:.33
 if(g==='Respiratorio')return /lobe of/.test(id)?.095:.29
 if(g==='Visceri')return id.startsWith('Kidney')?.19:0
 if(g==='Arterie'||g==='Vene'){
  let lung=pulmonary(id),heart=/coronary|cardiac vein|interventricular/i.test(id)
  if(n===1&&!lung||n===2&&lung||n===3&&!heart&&!/Ascending aorta/.test(id)||n>=4&&!flow.used.has(id))return 0
  return flow.used.has(id)?.53:.28
 }
 return .11
}
function frameFlow(){
 let s=flow.bounds.getSize(v()),mid=flow.bounds.getCenter(v())
 fly(mid,Math.max(s.y,s.x/cam.aspect,s.z,.13)*(mobile()?3.32:2.48))
}
async function startFlow(n=0,inline=false){
 if(switching)return
 let token=++flowSerial
 if(!flowState)flowState={enabled:new Set(enabled),opacity:{...opacity},mode,play}
 if(!flow)play=!window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
 solo=cut=editing=airwayMode=false;condition=sel=pick=quiz='';isolated=lastTap=lab=null;rcu=0;marked=[];mode=0
 enabled=inline?new Set([...flowState.enabled,'Cuore','Arterie','Vene']):new Set(['Cuore','Arterie','Vene',...[0,1,8].includes(n)?['Respiratorio']:[],...[0,2,6].includes(n)?['Visceri']:[],...[0,2,7].includes(n)?['Scheletro']:[],...[4].includes(n)?['Encefalo']:[]])
 for(let g of enabled)if(!inline||['Cuore','Arterie','Vene'].includes(g))opacity[g]=1
 setSection('atlas')
 if(inline){close();toast('Carico il torrente circolatorio…')}
 else {panel('Torrente circolatorio');put('<p>Preparo il tracciato sui vasi…</p>')}
 await Promise.all([...enabled].map(load))
 if(token!==flowSerial)return
 flow?.dispose();flow=null
 if([...enabled].some(g=>!loads[g])){stopFlow();reset();toast('Impossibile caricare tutti i vasi. Riprova.');return}
 flow=makeFlow(scene,objs,n);flow.palette(bloodRed)
 flow.inline=inline;tip.hidden=true
 flow.frame(clock,stroke);if(!inline)flowPanel();layers();refresh();tools();if(!inline)frameFlow()
}
function flowPanel(){
 const n=flow.n
 panel('Torrente circolatorio')
 put(`<div class="oxygen"><span>Più ossigeno</span><span style="color:${bloodRed?'#ed98ab':'#68bcff'}">Meno ossigeno</span></div><div class="wrap" id=playflow></div><h3>Segui il percorso</h3><div id=districts class=choices></div>`)
 let toggle=html(play?'Pausa':'Riprendi',()=>{play=!play;tools();toggle.textContent=play?'Pausa':'Riprendi'},'on')
 toggle.id='pauseFlow'
 $('#playflow').append(toggle)
 for(let r of [.25,.5,1,2])$('#playflow').append(html(String(r).replace('.',',')+'×',()=>{rate=r;flowPanel()},rate===r?'on':''))
 districts.forEach((s,i)=>$('#districts').append(html(s,()=>startFlow(i),i===n?'on':'')))
 if(n===8)return embolusPanel()
 put('<details open><summary>Gittata cardiaca · <output id="co"></output></summary><p><label>Frequenza <output id="fc"></output><input id="pulseRate" type="range" min="45" max="140" step="1" value="'+bpm+'"></label><label>Volume sistolico <output id="vs"></output><input id="pulseVolume" type="range" min="40" max="110" step="5" value="'+stroke+'"></label></p><small>Frequenza × volume sistolico ÷ 1000 = litri al minuto. Valori impostati a scopo didattico. <a target="_blank" rel="noopener" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/19-4-cardiac-physiology">OpenStax · 19.4, 2022</a></small></details>')
 const updateCO=()=>{
  bpm=+$('#pulseRate').value;stroke=+$('#pulseVolume').value
  $('#co').textContent=(bpm*stroke/1000).toFixed(2).replace('.',',')+' L/min'
  $('#fc').textContent=bpm+' battiti/min';$('#vs').textContent=stroke+' mL'
 }
 $('#pulseRate').oninput=$('#pulseVolume').oninput=updateCO;updateCO()
 let info=catalog.circulation[4][n<4?n:2][1]
 put('<p>'+info+'</p>')
 if(n>=4)put('<p>'+['Carotidi interne → tessuti encefalici → giugulari interne.','Succlavie → ascellari → brachiali → radiali. Il ritorno raggiunge la cava superiore.','Aorta addominale → arterie renali → reni → vene renali → cava inferiore.','Iliache → femorali → poplitee → tibiali anteriori. Il ritorno raggiunge la cava inferiore.'][n-4]+'</p>')
 add(bloodRed?'Colori didattici · rosso e blu':'Sangue · due tonalità di rosso',()=>{bloodRed=!bloodRed;flow.palette(bloodRed);flow.frame(clock,stroke);flowPanel();refresh();render()})
 add('Ferma in sistole',()=>{play=false;flow.snap=true;clock=.85*.36;flow.frame(clock,stroke);flowPanel();tools();render()})
 add('Ferma in diastole',()=>{play=false;flow.snap=true;clock=.85*.76;flow.frame(clock,stroke);flowPanel();tools();render()})
 add('Ricentra percorso',frameFlow)
 add('Microcircolo renale · arteriole',()=>lesson('renal',1))
 add('Acino e arteriola polmonare',()=>lesson('copd',0))
 add('Dentro il cuore',heart);add('Valvole in movimento',()=>lesson('valves'))
 add('Schema dei circuiti',()=>lesson('circulation',n>3?2:n))
 put('<details><summary>Come leggere il flusso e fonti</summary><p>Colonna pulsante con eritrociti ingranditi. Percorsi indicativi ricavati da sezioni vascolari. Raccordi, letti capillari e tratti distali sono schematici. La frequenza regola il ciclo, il volume modula lo scorrimento. Colori e velocità sono illustrativi. La simulazione non calcola la dinamica dei fluidi. La gittata è calcolata sui parametri scelti. La velocità locale non è quantitativa.</p>'+flowSources.map(([t,u])=>'<p><a target="_blank" rel="noopener" href="'+u+'">'+t+'</a></p>').join('')+'<small>Fonti consultate il 20 dicembre 2026. Ricostruzione didattica.</small></details>')
 add('Disattiva circolazione',()=>{stopFlow();close();refresh();fly(center,3.55);if(!mobile())$('#open').click()})
}
function updateTravel(){
 let t=flow.travel,bar=$('#embolusRange'),name=$('#embolusName')
 if(t.progress>=6&&play){play=false;tools();if($('#pauseFlow'))$('#pauseFlow').textContent='Riprendi'}
 if(!bar)return
 bar.value=t.progress
 let label=['Vene poplitea e femorale destre','Vene iliache','Vena cava inferiore → atrio destro','Tricuspide → ventricolo destro','Valvola polmonare → tronco polmonare','Arteria polmonare destra','Arresto nel ramo polmonare'][Math.floor(t.progress)]
 if(name.textContent!==label)name.textContent=label
}
function embolusPanel(){
 let t=flow.travel,b=$('#pauseFlow')
 put('<h3>Embolia polmonare</h3><div class=result id=embolusName></div><input id=embolusRange type=range min=0 max=6 step=.005 aria-label="Percorso embolico" style="width:100%;accent-color:#69dcca">')
 let seek=x=>{play=false;t.seek(x);tools();b.textContent='Riprendi';updateTravel();render()}
 $('#embolusRange').oninput=e=>seek(+e.target.value)
 b.onclick=()=>{if(!play&&t.progress>=6)t.seek(0);play=!play;tools();b.textContent=play?'Pausa':'Riprendi';updateTravel();render()}
 add('Riparti dalla gamba',()=>{seek(0);frameFlow();b.click()})
 add('Inquadra il frammento',()=>{seek(t.progress);fly(t.o.position.clone(),.31)})
 add('Intero percorso',frameFlow)
 put('<p>Il frammento dorato è ingrandito. Usa il cursore per seguire una possibile migrazione dalla gamba destra al polmone destro. Raccordi e tempi sono schematici. La progressione è indipendente dai singoli battiti. L’ostruzione si studia in sezione.</p>')
 add('Vedi il vaso ostruito',()=>lesson('vte',3),'wide accent')
 add('Caso postoperatorio',()=>lesson('vteCare'))
 put('<a href="https://www.cdc.gov/blood-clots/about/index.html" target="_blank" rel="noopener">CDC · About Venous Thromboembolism</a><p><a href="'+flowSources[0][1]+'" target="_blank" rel="noopener">'+flowSources[0][0]+'</a></p>')
 add('Disattiva circolazione',reset)
 updateTravel()
}
function flowRow(){
 let row=document.createElement('div');row.className='row flowRow'
 let b=html('',()=>flow?flowPanel():startFlow(),'');b.id='flowButton';b.innerHTML='<span>'+icon('activity')+'</span>Torrente circolatorio'
 let sw=html('',()=>{if(flow){let keep=flow.inline;stopFlow();refresh();if(!keep)fly(center,3.55)}else startFlow(0,true)},flow?'active':'')
 sw.setAttribute('aria-label','Visibilità torrente circolatorio');sw.setAttribute('role','switch');sw.setAttribute('aria-checked',String(!!flow))
 sw.innerHTML='<span class=switch></span>';row.append(b,sw);L.append(row)
}

let sense,indice=new Map()
function indexModel(){
base.length=5;if(female)base.push('Mammelle')
all.length=0;regional=female?{...soloFemale}:{}
for(let g in data){opacity[g]=1;for(let [id,it,la,n,t,nt] of data[g])if(!senzaNome(id)&&!altroSesso(id))all.push({id,g,it:nomeIt(id,it),la,n,t,nt})}
 Object.assign(regional,archIds(all),Object.fromEntries(Object.entries(ears).filter(([k,a])=>a.every(id=>all.some(x=>x.id===id)))))
 chordIndex(all)
 regional.Ghiandole=['Adenohypophysis','Neurohypophysis','Pineal gland','Thyroid gland','Pancreas'].filter(id=>all.some(a=>a.id===id))
 sense=senses(all,regional,female)
 if(female)regional['Pelvi femminile'].push('Vagina','Uretra femminile','Clitoride')
 discIndex(all,regional)
 opacity[discs]=1
 indice=new Map(all.map(a=>[a.id,a]))
 anatomy=districtsFor(all,regional)
 for(let key of ['Sensi','Ghiandole',...Object.keys(extra)])opacity[key]=1
}
function altroSesso(id){return female?/penis|testicular|scrotal|spermatic|prostatic|cremaster|\(male\)/i.test(id):/\(female\)/.test(id)}
indexModel()
const get=id=>indice.get(id),name=id=>id==='Rapporti'&&stile?.nome||get(id)?.it||id,render=()=>dirty=true,center=v(0,.84,0)
cam.position.set(0,.84,3.55);controls.target.copy(center);controls.minDistance=.012;controls.maxDistance=7;controls.addEventListener('change',render);controls.addEventListener('start',()=>anim=null)
scene.add(new T.HemisphereLight(0xfffaff,0x958699,1.15))
cam.add(new T.DirectionalLight(0xffe6ce,2.1));cam.children[0].position.set(-3,4,4);cam.add(new T.DirectionalLight(0xb9e8ff,2.5));cam.children[1].position.set(3,2,-3);scene.add(cam)
function resize(){let w=c.clientWidth,h=c.clientHeight;r.setPixelRatio(Math.min(1.75,devicePixelRatio,Math.sqrt(2350000/Math.max(1,w*h))));r.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();render()}
window.onresize=resize;resize()
function toast(t,ms=2000){clearTimeout(timer);tip.hidden=false;tip.textContent=t;timer=setTimeout(()=>tip.hidden=true,ms)}
async function load(g){if(loads[g])return loads[g];return loads[g]=(async()=>{
if(g==="Ghiandole"||extra[g]){await Promise.all([...new Set(members(g).map(a=>a.g))].map(load));return}
if(g===discs){buildDiscs(scene,objs,get);return}
if(g==='Sensi'){sense.build(scene,objs,get);return}
let raw=new Uint8Array(await(await fetch(g+(['Cuore','Digerente'].includes(g)?sex:g==='Nervoso'?'2':female&&['Cute','Visceri'].includes(g)?'F':'')+'.bin'+'?v=8')).arrayBuffer()),buf=raw[0]==31&&raw[1]==139?gunzipSync(raw).buffer:raw.buffer,k=0
for(let [key,,,count,tri] of data[g]){
if(senzaNome(key)||altroSesso(key)){k+=6*count+2*tri;continue}
let a=get(key)

let {id,n,t}=a,geo=new T.BufferGeometry(),p=new Int16Array(buf,k,n*3),pos=new Float32Array(n*3)
for(let i=0;i<p.length;i+=3){pos[i]=p[i]/16000;pos[i+1]=p[i+2]/16000;pos[i+2]=-p[i+1]/16000}
k+=6*n;geo.setAttribute('position',new T.BufferAttribute(pos,3));geo.setIndex(new T.BufferAttribute(new Uint16Array(buf,k,t),1));k+=2*t;if(g==='Arterie'||g==='Vene')smoothVessel(geo);geo.computeVertexNormals();geo.computeBoundingBox();let mid=geo.boundingBox.getCenter(v());geo.translate(-mid.x,-mid.y,-mid.z)
let col=({Liver:'963e36',Gallbladder:'7e9c52',Stomach:'e59583',Pancreas:'dfb370',Jejunum:'eda885',Ileum:'d98974',Spleen:'8f4764'})[id]||(/bronch|Trachea/.test(id)?'e4c4ac':colore(g,id)||groups[g][1])
if(id==='Bile duct'||/hepatic duct/.test(id))col='7d9f51';if(id==='Anal canal')col='c9776a';if(id==='Pancreatic duct')col='eac690';if(g==='Cuore')col=id.includes('Valvola')?'ffd6a9':id.includes('papillare')?'b95348':id.includes('atrium')?'a83f4c':'b43532'
if(g==='Encefalo')col=id.includes('ventricle')?'8bc1dc':/nucleus|Thalamus|Putamen|Hippocampus/.test(id)?'bd826a':'dca795'
if(g==='Digerente'&&gut.includes(id))col=large.includes(id)?'ca8167':'d99077'
if(female&&g==='Visceri')col=/Ovary/.test(id)?'e4bd91':/Tube|ostium/.test(id)?'d88579':/bladder/.test(id)?'d19b77':/Ureter/.test(id)?'e6c19a':id==='cervix'?'c97975':col
if(g==='Muscoli'){let q=new Float32Array(n);if(a.nt!=null)q.fill(1,a.nt);geo.setAttribute('tendine',new T.BufferAttribute(q,1))}
let o=new T.Mesh(geo,new T.MeshStandardMaterial({color:'#'+col,roughness:g==='Cute'?.83:g=='Scheletro'?.7:.37,side:T.DoubleSide}));finish(o,g,mid);o.position.copy(mid);o.name=id;a.baseColor=o.material.color.clone();a.alpha=velo(g,id);o.userData=a;objs[id]=o;scene.add(o)
}if(g==='Cuore')attach(scene,all,objs);refresh()})().catch(e=>{console.error(e);delete loads[g];toast('Caricamento non riuscito · '+g,4500)})}
function members(id){if(anatomy?.groups.has(id))return anatomy.groups.get(id).ids.map(get);if(regional[id])return all.filter(a=>regional[id].includes(a.id));if(id==='Rapporti')return all.filter(a=>compare.includes(a.id));return all.filter(a=>a.id===id||a.g===id||id==='Intestino'&&gut.includes(a.id)||id==='Colon'&&large.includes(a.id))}
const large=['Caecum','Ascending colon','Hepatic flexure','Transverse colon','Splenic flexure','Descending colon','Sigmoid colon','Rectum'],gut=['Duodenum','Jejunum','Ileum','Terminal ileum','Ileocecal valve','Vermiform appendix',...large]
const plane=new T.Plane(v(0,0,-1),0)
r.localClippingEnabled=true
function refresh(){if(turn)return;
if(sel!==openedDisc||cut||!solo)openedDisc=''
let bright=editing?draft:selectedIds(),list=members(sel),chosen=new Set(list.map(a=>a.id)),active=get(sel)?.g||sel
for(let o of Object.values(objs)){
let {id,g}=o.userData,m=o.material,hit=chosen.has(id),fade=sel&&list.length&&!hit&&(g!==active||!!get(sel))
if(g===discs)sectionDisc(o,!!openedDisc&&hit)
if(flow){
 const alpha=flowVisibility(o)*opacity[sense.layers.get(id)||g]
 o.visible=!!alpha
 if(o.visible){
  m.transparent=true;m.opacity=alpha;m.depthWrite=false;m.side=T.FrontSide;m.emissive.setHex(0)
  m.color.copy(o.userData.baseColor)
  if(['Arterie','Vene'].includes(g)&&pulmonary(id))m.color.setHex(g==='Arterie'?0x3986fd:0xf04647)
  if(bloodRed&&['Arterie','Vene'].includes(g))m.color.setHex((g==='Arterie')!==pulmonary(id)?0xbd2536:0x791b36)
  m.clippingPlanes=cut?[plane]:[]
 }
 continue
}
let layer=enabled.has('Ghiandole')&&regional.Ghiandole.includes(id)?'Ghiandole':sense.layers.get(id)||g
o.visible=(!isolated||bright.includes(id))&&(enabled.has(layer)||hit||bright.includes(id))&&(!solo||hit)&&opacity[g]>0
if(S3?.via(id))o.visible=false
if(!o.visible)continue
let op=(o.userData.alpha||1)*opacity[layer]*(fade?(g===active?.34:.105):1)*(S3?S3.velo(id,hit||bright.includes(id)):1)
if(stile&&sel==='Rapporti'&&stile.ctx.has(id))op*=stile.velo||.32
if(!sel&&id.startsWith('Testis')&&enabled.size>1)o.visible=false; if(!sel&&g==='Scheletro'&&enabled.has('Digerente')&&/rib|costal|sternum|xiphoid/i.test(id))op*=.34
if(airwayMode&&g==="Respiratorio"&&/lobe of/.test(id))op=.12;if(lab&&g==='Cuore'&&!lab.includes(id))op=.075;
m.opacity=op;m.transparent=op<1;m.depthWrite=!m.transparent;m.side=m.transparent?T.FrontSide:T.DoubleSide;m.color.copy(o.userData.baseColor);{const q=stile&&sel==='Rapporti'&&stile.col.get(id)||S3?.colori.get(id);if(q)m.color.set('#'+q)}if(marked.includes(id)||rcu&&large.slice(-rcu).includes(id))m.color.setHex(0xc42f3d);m.emissive.setHex(marked.includes(id)||rcu&&large.slice(-rcu).includes(id)?0x580409:hit&&!solo&&!rcu?0x044038:0);if(bright.includes(id)&&!isolated&&!(stile&&stile.ctx.has(id)&&S3?.insVive)){m.opacity=1;m.transparent=false;m.depthWrite=true;let affected=marked.includes(id)||rcu&&large.slice(-rcu).includes(id);m.color.setHex(affected?0xff6548:0x10daca);m.emissive.setHex(affected?0x8e190b:0x034741)}
m.clippingPlanes=cut?[plane]:[];m.needsUpdate=true
}
if(flow)flow.clip(cut?[plane]:[])
labels();render()
}
function fly(to,d,dir=v(0,0,1)){anim={t:performance.now(),from:cam.position.clone(),old:controls.target.clone(),to,end:to.clone().addScaledVector(dir,d)};render()}
function fit(items=members(sel)){let box=new T.Box3();for(let a of items)if(objs[a.id])box.expandByObject(objs[a.id]);if(box.isEmpty())return;let s=box.getSize(v()),mid=box.getCenter(v());plane.constant=mid.z;fly(mid,Math.max(ears[sel]?.length?.014:.05,Math.max(s.y,s.x/cam.aspect*(!mobile()&&innerWidth<1100?1.32:1),s.z)*(mobile()?3.6:2.65)),ears[sel]?v(/destr/.test(sel)?-1:1,0,.24).normalize():v(0,0,1))}
let giro=0;const ASSE_Y=new T.Vector3(0,1,0),calma=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches
proteggi(r,c,()=>dirty=true)
function tick(t){requestAnimationFrame(tick);if($("#work")||document.body.dataset.area&&!turn)return
if(anim){let u=Math.max(0,Math.min(1,(t-anim.t)/850));u=u*u*(3-2*u);cam.position.lerpVectors(anim.from,anim.end,u);controls.target.lerpVectors(anim.old,anim.to,u);controls.update();dirty=true;if(u>=1)anim=null}
if(vetrina?.eroeVisibile()&&!anim&&!calma&&!document.querySelector('dialog[open]')&&t-(giro||0)>30){const dt=Math.min(60,t-(giro||t)),o=cam.position.clone().sub(controls.target);o.applyAxisAngle(ASSE_Y,dt*.00016);cam.position.copy(controls.target).add(o);cam.lookAt(controls.target);giro=t;dirty=true}
if((play||flow?.snap)&&!switching&&t-(tick.last||0)>=(r.isWebGLRenderer?32:100)){if(flow?.snap)flow.snap=false;else clock+=Math.min(.18,(t-(tick.last||t))/1000)*(flow?rate*bpm*.85/60:1);tick.last=t
 if(flow){flow.frame(clock,stroke);if(flow.n===8)updateTravel();dirty=true}
 let pulse=(clock%.85)/.85,vent=Math.sin(Math.PI*Math.min(1,Math.max(0,(pulse-.15)/.41)))**2
 for(let o of Object.values(objs))if(o.visible){
 if(o.userData.g==='Cuore'){o.scale.setScalar(1-(/atrium/.test(o.name)?.046*Math.sin(Math.PI*Math.min(1,pulse/.15))**2:/ventricle/.test(o.name)?.065*vent:0));dirty=true}
 if(o.userData.g==='Respiratorio'&&/lung|lobe/i.test(o.name)){o.scale.y=1+.025*Math.sin(clock*1.6);dirty=true}
 }
}
if(switching&&!turn)return;if(turn)stageFrame(t)
if(!dirty)return;dirty=false
if(backdrop&&!turn)backdrop.visible=!document.body.classList.contains('landing')&&!flow&&!sel&&!cut&&!quiz&&!editing&&S.hidden&&controls.getDistance()>3.1&&cam.position.z>3.05&&cam.aspect>.85&&scuro&&Math.abs(cam.position.x)<.45

let w=c.clientWidth,h=c.clientHeight,dx=!S.hidden&&!S.classList.contains('folded')&&!mobile()?-Math.min(w*.17,175):0,dy=!S.hidden&&!S.classList.contains('folded')&&mobile()?-Math.max(.12*h,Math.min(.31*h,(h-S.offsetTop)/2-6)):!sel?-18:0
if(document.body.classList.contains('landing'))dx=dy=0;cam.setViewOffset(w,h,-dx,-dy,w,h);r.render(scene,cam);$('#zoom').textContent=Math.round(355/controls.getDistance())+'%'
S3.disegna(w,h,!!anim);if(turn)return;let prev=[[],[]]
let checkDepth=regional[sel]||sel==='Rapporti'&&compare.length<24
let solids=checkDepth?Object.values(objs).filter(o=>o.visible&&o.material.opacity>.65):[]
for(let b of A.children){
let anchor=objs[b.dataset.id].position.clone()
if(openedDisc&&segments.has(b.dataset.id)){
 const {p,ids}=segments.get(b.dataset.id),edge=p.ring[0],r=b.dataset.id===ids[0]?.74:0
 const [x,z,u,l]=p.center.map((v,k)=>v+(edge[k]-v)*r)
 anchor.set(x*.001,(u+l)*.0005,z*.001)
}
let p=anchor.project(cam),x=(p.x+1)*w/2,y=(1-p.y)*h/2,i=+(x>=w/2+dx),len=Math.min(w*.075,96),left=x+(i?len:-len)
if(checkDepth&&!anim&&!play){
 let obj=objs[b.dataset.id],hit=false
 for(let j of [-1,0,1,2,3]){
  let pp=j===-1?p:v().fromBufferAttribute(obj.geometry.attributes.position,Math.floor(obj.geometry.attributes.position.count*(.13+.21*j))).applyMatrix4(obj.matrixWorld).project(cam)
  ray.setFromCamera(pp,cam)
  let h=ray.intersectObjects(solids,false).find(a=>!cut||plane.distanceToPoint(a.point)>=0)
  if(h?.object===obj){hit=true;x=(pp.x+1)*w/2;y=(1-pp.y)*c.clientHeight/2;i=+(x>=w/2+dx);left=x+(i?len:-len);break}
 }
 if(!hit){b.hidden=true;continue}
}
b.className='label'+(parts(pick).includes(b.dataset.id)?' picked':'')+(i?'':' left');b.style.cssText='top:'+y+'px;left:'+left+'px;--w:'+len+'px';b.hidden=false
if(y<30||y>h-80||mobile()&&!S.hidden&&y>h-S.offsetHeight-25||prev[i].some(z=>Math.abs(z-y)<42)||left-(i?0:b.offsetWidth)<(L.hidden?0:L.offsetWidth+24)||left+(i?b.offsetWidth:0)>w-(S.hidden||mobile()||S.classList.contains('folded')?0:S.offsetWidth+28))b.hidden=true;else prev[i].push(y)}
}
function labels(){A.replaceChildren();if(mutoEtichette||!mode||quiz||turn)return;if((ears[sel]||arches.includes(sel))&&mode===1&&!pick)return
let ids=sel?members(sel).map(a=>a.id).filter(id=>!(stile&&sel==='Rapporti'&&stile.ctx.has(id))):['Humerus.l','Femur.r','Liver','Stomach','Trachea','Tibia.l','Left ventricle']
if(lab)ids=lab;else if(mode===2)ids.push(...Object.keys(objs).sort((a,b)=>get(b).n-get(a).n))
if(!sel&&mode===1&&!ids.some(id=>objs[id]?.visible))ids=Object.keys(objs).filter(id=>objs[id].visible).slice(0,12)
if((ears[sel]||arches.includes(sel))&&mode===1)ids=[];if(pick)ids=[...parts(pick),...ids];for(let id of [...new Set(ids)].filter(id=>objs[id]?.visible).slice(0,mode===2?100:10)){let b=html(name(id),e=>canvasSelect(id,e),'label');b.classList.toggle('picked',parts(pick).includes(id));b.dataset.id=id;A.append(b)}}
function hideLayers(){L.hidden=true;$('#open').hidden=false;render()}
function atlasIndex(query=''){
 panel('Indice anatomico')
 add('Copertura e limiti',coverage,'on')
 put('<input type="search" id="districtQuery" placeholder="Cerca per regione o struttura" aria-label="Cerca per regione o struttura"><div id="districtList"></div>')
 const input=$('#districtQuery'),list=$('#districtList')
 input.value=query
 function draw(){
  list.replaceChildren()
  const find=input.value.trim().toLowerCase().replace(/[-–—/]/g,' ')
  for(let area of anatomy.index){
   if(!area.items.length&&!area.links.length)continue
   const matches=area.items.filter(key=>!find||[key,area.title,...anatomy.groups.get(key).ids.map(name)].join(' ').toLowerCase().replace(/[-–—/]/g,' ').includes(find))
   const links=area.links.filter(([label])=>!find||(area.title+' '+label).toLowerCase().includes(find))
   if(!matches.length&&!links.length)continue
   let section=document.createElement('details'),head=document.createElement('summary')
   section.open=!!find
   head.textContent=area.title
   section.append(head);list.append(section)
   for(let key of matches){
    const view=anatomy.groups.get(key)
    section.append(html(view.label,()=>focusOn(key),'wide'))
   }
   for(let [label,k,n=0] of links)section.append(html(label+' · dettaglio 3D',()=>lesson(k,n),'wide on'))
   let note=document.createElement('small');note.textContent=area.gaps;section.append(note)
  }
  if(!list.children.length)list.textContent='Nessun modello corrispondente in questa vista.'
 }
 input.oninput=draw;draw()
}
function coverage(){
 panel('Copertura anatomica')
 add('Torna all’indice',()=>atlasIndex())
 put('<p>Modello '+(female?'Donna':'Uomo')+'. Le voci indicano le viste utilizzabili e le principali strutture ancora da integrare. Una vista può includere solo una parte del distretto.</p>')
 for(let a of anatomy.index){
  put('<details><summary>'+a.title+'</summary><p>'+[...a.items.map(k=>anatomy.groups.get(k).label),...a.links.map(l=>l[0]+' · dettaglio separato')].join(' · ')+'</p><small>'+a.gaps+'</small></details>')
 }
}
function districtDetail(view){
 const {area,ids}=view
 add('Torna all’indice',()=>atlasIndex())
 add('Confronta con altre strutture',()=>{choose();draft=ids.slice();drawCompare()})
 put('<small>'+area.gaps+'</small>')
 if(ids.some(x=>segments.has(x)))add('Esplora i dischi per livello',()=>focusOn(discs),'wide accent')
 for(let [label,k,n=0] of area.links)add(label+' · dettaglio 3D',()=>lesson(k,n))
 put('<p><small>Raggruppamento didattico delle geometrie disponibili. <a target="_blank" rel="noopener" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/1-introduction">OpenStax · Anatomy and Physiology 2e, 2022</a></small></p>')
 const list=document.createElement('details')
 list.innerHTML='<summary>Strutture visibili · '+ids.length+'</summary>'
 S.append(list)
 for(let id of ids)list.append(html(name(id),()=>highlight(id),'wide'))
}
function discPanel(id){
 const seg=segments.get(id)
 if(seg){
  add('Sezione sagittale del disco',async()=>{
   await focusOn(seg.key)
   if(sel!==seg.key)return
   const middle=anim.to.clone()
   openedDisc=seg.key
   fly(middle,Math.max(.05,anim.end.distanceTo(middle)),v(1,.12,.17).normalize())
   refresh()
   panel('Sezione sagittale · '+seg.level)
   add('Disco intero',()=>focusOn(seg.key),'wide accent')
   add('Con le vertebre',()=>focusOn(seg.near))
   put('<p>Il nucleo polposo è indicato in azzurro, l’anello fibroso in ocra. Sezione didattica con confini interni stimati.</p>')
   for(let sub of seg.ids)add(name(sub),()=>focusOn(sub))
  },'wide accent')
  if(id!==seg.near)add('Con le vertebre · '+seg.level,()=>focusOn(seg.near),'wide accent')
  if(id!==seg.key)add('Solo disco · '+seg.level,()=>focusOn(seg.key))
  for(let sub of seg.ids)add(name(sub),()=>focusOn(sub))
  add('Tutti i dischi',()=>focusOn(discs))
 }
 put('<p>Ogni disco ha un anello fibroso periferico e un nucleo polposo centrale. Apri la sezione per osservare la parte interna.</p><small>Ricostruzione didattica. Profili stimati dalle vertebre del modello e divisione interna indicativa. Non adatta a misure cliniche.</small>')
 add('Piano di sezione',slice)
 if(!seg){
  for(const s of new Set(segments.values())){
   if(['C2–C3','T1–T2','L1–L2'].includes(s.level))put('<h3>'+({'C':'Cervicale','T':'Toracico','L':'Lombare'})[s.level[0]]+'</h3>')
   add(s.key,()=>focusOn(s.near))
  }
 }
 put('<p><a target="_blank" rel="noopener" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/7-3-the-vertebral-column">OpenStax · The Vertebral Column, 2022</a></p><a href="https://www.ncbi.nlm.nih.gov/books/NBK470583/" target="_blank" rel="noopener">StatPearls · Anatomy, Back, Intervertebral Discs</a><p><small>Consultazione del 22 dicembre 2026</small></p>')
}

function layers(){L.innerHTML='<div class=sex><button id=male>Uomo</button><button id=female>Donna</button></div><div class="row spread"><b>Sistemi anatomici</b>'+btn('closeL','chevron-left','Chiudi')+'</div><hr>'
L.insertAdjacentHTML('beforeend','<button id="multiStart">＋ Seleziona più organi</button>')
$('#multiStart').onclick=()=>choose(pick||sel)
L.append(html('Indice anatomico',()=>atlasIndex(),'wide on'))


if(female)L.append(html('Pelvi femminile',()=>focusOn('Pelvi femminile'),'on'))
$('#closeL').onclick=hideLayers;for(let [id,val] of [['male','M'],['female','F']]){let b=$('#'+id);b.classList.toggle('on',sex===val);b.onclick=()=>{if(sex!==val)switchModel(val)}}
for(let [g,[i,col]] of Object.entries({Encefalo:groups.Encefalo,...extra,...groups,Ghiandole:['shapes','f1b079']})){if(extra[g]&&!members(g).length)continue;let row=document.createElement('div');row.className='row';let b=html('',()=>focusOn(g),'');b.style.flex=1;b.innerHTML='<span style="display:flex;color:#'+col+'">'+icon(i)+'</span>'+g
let sw=html('',async()=>{if(flowState&&(!flow?.inline||['Cuore','Arterie','Vene'].includes(g))){stopFlow();refresh()}if(sel||quiz||pick){stack=[];isolated=lastTap=null;condition='';pick='';editing=false;lab=null;sel=quiz='';marked=[];solo=cut=false;rcu=0;close()}if(enabled.has(g))enabled.delete(g);else{enabled.add(g);opacity[g]=1;toast('Carico '+g+'…');await load(g);tip.hidden=true}if(flow?.inline){if(enabled.has(g))flowState.enabled.add(g);else flowState.enabled.delete(g)}layers();refresh()},enabled.has(g)?'active':'');sw.setAttribute('aria-label','Visibilità '+g);sw.style.width='34px';sw.innerHTML='<span class=switch></span>';row.append(b,sw);L.append(row);if(g==='Cuore')flowRow();}
L.insertAdjacentHTML('beforeend','<hr>');L.append(html('Gestisci opacità',opacityPanel,'on'));icons();render()}
function opacityPanel(){panel('Opacità');if(sel)add('Torna alla vista',detail);for(let g of enabled){let b=document.createElement('input');b.type='range';b.min=0;b.max=100;b.value=opacity[g]*100;b.oninput=()=>{opacity[g]=b.value/100;refresh()};S.append(g,b)}}
function close(){if(document.body.dataset.area)setSection('atlas');if(editing){editing=false;refresh()}S.hidden=true;render()}
function panel(t){S.classList.remove("folded");if(editing){editing=false;refresh()}hideLayers();S.hidden=false;S.innerHTML='<div class="row spread"><h2></h2>'+'<div class=row>'+btn('fold','minus','Riduci pannello')+btn('closeS','x','Chiudi')+'</div>'+'</div>';S.querySelector('h2').textContent=t;$('#closeS').onclick=close;$('#fold').onclick=()=>{S.classList.toggle('folded');S.scrollTop=0;$('#fold').setAttribute('aria-label',S.classList.contains('folded')?'Espandi pannello':'Riduci pannello');$('#fold').textContent=S.classList.contains('folded')?'+':'−';render()};S.scrollTop=0;areaNav();icons();render()}
function reset(){if(switching)return;stile=null;S3?.azzera();togliLesioni();Q3?.ferma();stack=[];stopFlow();airwayMode=false;setSection('atlas');isolated=lastTap=null;condition='';lab=null;pick='';editing=false;compare=[];marked=[];tip.hidden=true;sel=quiz='';enabled=new Set(base);solo=cut=false;rcu=0;mode=1;history=[];for(let g in groups)opacity[g]=1;close();if(!mobile()){$('#open').hidden=true;L.hidden=false}layers();refresh();fly(center,3.55);tools()}
async function focusOn(id,back=false){stile=prossimo;prossimo=null;S3.fineVista();togliLesioni();S3.mostra(members(id).map(a=>a.id));openedDisc='';setSection('atlas');stack=[];stopFlow();airwayMode=false;isolated=lastTap=null;condition='';lab=null;editing=false;pick='';if(!members(id).length)return toast('Struttura non disponibile per questo modello');if(quiz&&get(id)){answer(id);return}quiz=''
if(sel&&!back&&sel!==id)history.push(sel)
marked=[];sel=id;solo=anatomy.groups.has(id)||id===discs||segments.has(id)||!!regional[id]||id==='Intestino'||id==='Rapporti';cut=false;rcu=0;let g=members(id)[0]?.g;if(!g)return
for(const a of members(id)){let key=sense.layers.get(a.id)||a.g;enabled.add(key);opacity[key]=1}panel(name(id));if(!loads[g])toast('Carico '+g+'…');await load(g);if(id==='Rapporti'||regional[id]||anatomy.groups.has(id)){await Promise.all([...new Set(members(id).map(a=>a.g))].map(load))}if(sel!==id)return;tip.hidden=true;layers();{const f=anatomy.groups.get(id)?.foco;f?fit(f.map(get)):fit()}refresh();detail()}
function tools(){$('#tools').innerHTML=btn('strum','wrench','Strumenti 3D')+btn('tag','tags','Etichette')+btn('slice','slice','Sezione')+btn('save','bookmark','Salva vista')+btn('motion',play?'pause':'play','Animazione')+btn('full','maximize','Schermo intero')
$('#dock').innerHTML=btn('prev','undo-2','Indietro')+btn('home','house','Corpo intero')+'<i></i>'+btn('minus','minus','Riduci')+'<span id=zoom>100%</span>'+btn('plus','plus','Ingrandisci')+'<i></i>'+btn('rotate','rotate-3d','Ruota di 90°')
$('#tag').classList.toggle('on',!!mode);$('#tag').onclick=()=>{mode=(mode+1)%3;labels();render();tools();toast(['Etichette nascoste','Etichette principali','Etichette estese'][mode])}
$('#strum').classList.toggle('on',!!S3&&S3.gesto!=='sel');$('#strum').onclick=()=>S3.apri();$('#slice').onclick=slice;$('#save').onclick=save;$('#motion').onclick=()=>{play=!play;if(flow){if($('#pauseFlow'))$('#pauseFlow').textContent=play?'Pausa':'Riprendi';tools();return}if(!play)Object.values(objs).forEach(o=>o.scale.setScalar(1));else{toast('Battito e respiro · animazione schematica')}refresh();tools();layers()}
$('#full').onclick=()=>{if(document.fullscreenElement)document.exitFullscreen();else document.documentElement.requestFullscreen?.().catch(()=>toast('Schermo intero non disponibile'));hideLayers();close()}
$('#prev').onclick=()=>isolated?restorePart():history.length?focusOn(history.pop(),true):reset();$('#home').onclick=reset
for(let [i,z] of [['plus',.72],['minus',1.38],['rotate',1]])$('#'+i).onclick=()=>fly(controls.target.clone(),controls.getDistance()*z,cam.position.clone().sub(controls.target).normalize().applyAxisAngle(v(0,1,0),i==='rotate'?Math.PI/2:0))
icons();render()}
let down,ray=new T.Raycaster(),holdTimer
function colpo(e){
 const rect=c.getBoundingClientRect()
 ray.setFromCamera({x:(e.clientX-rect.left)/rect.width*2-1,y:1-(e.clientY-rect.top)/rect.height*2},cam)
 let hits=ray.intersectObjects(scene.children.filter(o=>o.isMesh&&!o.userData.ghost&&o.visible)).filter(h=>!cut||plane.distanceToPoint(h.point)>=0)
 return hits.find(h=>h.object.material.opacity>.5)||hits[0]
}
const hitPart=e=>colpo(e)?.object.name
const emptyPair=blankPair()
pinch(controls,r=>r.intersectObjects(scene.children.filter(o=>o.isMesh&&!o.userData.ghost&&o.visible),false).find(h=>(!cut||plane.distanceToPoint(h.point)>=0)&&h.object.material.opacity>.5)?.point)
function clearTouches(){
 lastTap=null
 if(quiz||flow)return
 if(editing)return $('#emptyMulti').click()
 if(!pick&&!isolated&&!stack.length)return
 if(isolated)restorePart()
 stack=[];pick='';refresh();if(sel)detail();else close()
}
function cancelTap(){emptyPair(null);clearTimeout(holdTimer);down=lastTap=null}
c.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return cancelTap()
 down={x:e.clientX,y:e.clientY,id:e.pointerId}
 if(!quiz&&!editing&&!flow&&pick&&!isolated){
  const id=hitPart(e)
  if(selectedIds().includes(id))holdTimer=setTimeout(()=>{if(!down||!selectedIds().includes(id))return;cancelTap();isolatePart()},550)
 }
}
c.addEventListener('pointermove',e=>{if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>7)cancelTap()})
c.onpointercancel=cancelTap
c.oncontextmenu=e=>e.preventDefault()
c.onpointerup=e=>{
 clearTimeout(holdTimer)
 if(!down||e.pointerId!==down.id||Math.hypot(e.clientX-down.x,e.clientY-down.y)>7)return
 down=null
 if(S3.mappa&&S3.colpoIns(e))return
 const preso=colpo(e)
 let id=preso?.object.name
 if(id&&!quiz&&!editing&&!flow&&S3.tocca(id,preso.point))return
 if(!id){lastTap=null;if(emptyPair(e))clearTouches();return}
 emptyPair(null)
 let repeated=lastTap?.x!=null&&performance.now()-lastTap.t<410&&Math.hypot(e.clientX-lastTap.x,e.clientY-lastTap.y)<9
 if(repeated||id)canvasSelect(repeated?lastTap.id:id,e)
}
function selectedIds(){return pick&&stack.includes(pick)?stack:parts(pick)}
function canvasSelect(id,e){
 if(quiz||editing||flow||!get(id))return selectPart(id,e)
 if(S3.tocca(id))return
 let now=performance.now(),twice=lastTap?.id===id&&now-lastTap.t<410
 let ids=selectedIds()
 if(isolated){
  if(!twice){lastTap={id,t:now};return pickedPanel()}
  restorePart()
 }
 stack=twice?ids.filter(x=>x!==id):[...new Set([...ids,id])]
 pick=twice?(stack.at(-1)||''):id
 lastTap=twice?null:{id,t:now,x:e?.clientX,y:e?.clientY}
 refresh()
 if(pick)pickedPanel()
 else if(sel)detail()
 else close()
}
const text={Duodenum:'Primo tratto del tenue, dopo il piloro. Riceve bile e succo pancreatico.',Jejunum:'Tratto intermedio del tenue. La superficie ricca di villi favorisce l’assorbimento dei nutrienti.',Ileum:'Tratto terminale del tenue. Si unisce al cieco. L’ileo terminale assorbe vitamina B12 e sali biliari.',Caecum:'Tasca iniziale del crasso in cui sbocca l’ileo. Da qui origina l’appendice.', 'Vermiform appendix':'Piccolo condotto a fondo cieco collegato al cieco, ricco di tessuto linfoide.', 'Ascending colon':'Risale a destra dal cieco fino alla flessura epatica.', 'Transverse colon':'Attraversa l’addome dalla flessura epatica alla flessura splenica.', 'Descending colon':'Scende sul lato sinistro verso il sigma.', 'Sigmoid colon':'Tratto mobile a forma di S tra colon discendente e retto.',Rectum:'Fa seguito al sigma e termina nel canale anale. Accoglie le feci prima dell’evacuazione.',Liver:'Produce bile ed elabora i nutrienti che arrivano dal circolo portale.',Stomach:'Tra esofago e duodeno, mescola il cibo con il succo gastrico.',Pancreas:'Riversa enzimi digestivi nel duodeno e ormoni come l’insulina nel sangue.',Gallbladder:'Raccoglie e concentra la bile prodotta dal fegato.',Oesophagus:'Trasporta il bolo dalla faringe allo stomaco.',Cuore:'Le cavità destre inviano il sangue verso i polmoni. Le sinistre lo ricevono dai polmoni e lo spingono nella circolazione sistemica.',Respiratorio:'Segui la trachea fino ai bronchi principali. Il polmone destro ha tre lobi e il sinistro due.',Intestino:'Il tenue comprende duodeno, digiuno e ileo. Il crasso comprende cieco, colon, retto e canale anale. Quest’ultimo non è segmentato qui.',Colon:'Il colon comprende i tratti ascendente, trasverso, discendente e sigmoideo. Qui sono visibili anche cieco e retto per orientarti.',Vene:'Le vene riportano il sangue verso il cuore. Il blu è un codice grafico.',Arterie:'Le arterie trasportano il sangue dal cuore verso i tessuti.',Linfatico:'I vasi linfatici drenano liquido interstiziale. I linfonodi partecipano alla risposta immunitaria.',Cute:'Esplora la superficie corporea per regioni. Regola l’opacità per vedere i piani profondi.',Scheletro:'Seleziona un osso per osservarlo da più angolazioni.',Digerente:'Seleziona un organo o segui i tratti del tubo digerente.'}
for(const [k,t] of Object.entries(testi))for(const x of ['','.r','.l'])text[(ALIAS[k]||k)+x]=t
const ref='<p><a target="_blank" href="https://openstax.org/books/anatomy-and-physiology-2e/pages/23-5-the-small-and-large-intestines">OpenStax · Intestino</a></p><p><a target="_blank" href="https://www.msdmanuals.com/it/professionale/patologie-gastrointestinali/malattia-infiammatoria-intestinale/colite-ulcerosa">Manuale MSD · Colite ulcerosa</a></p>'
function put(s){S.insertAdjacentHTML('beforeend',s)}
function add(t,f,k){S.append(html(t,f,k))}
async function openTooth(id){await focusOn(arches[0]);if(sel===arches[0])highlight(id)}
async function dentalPractice(key){
 quiz='';practiceGroup=key;await focusOn(key);if(sel!==key)return
 close();next()
}
function hearingPanel(){
 add('Orecchio completo in sezione · 3D',()=>lesson('ear'),'wide accent')
 add('Otite · condotto e timpano in 3D',()=>lesson('otitis'),'wide on')
 earPanel({sel,add,put,focusOn,practice:dentalPractice,highlight,members,pick})
 add('Torna al corpo',reset)
}
function dental(){
 add('Incisivo in sezione e carie · 3D',()=>lesson('incisor'),'wide accent')
 dentalPanel({sel:sel==='Denti'?arches[0]:sel,pick,put,add,html,focusOn,members,name,root:S,select:id=>{if(isolated)restorePart();highlight(id)},practice:dentalPractice,angle:y=>{
 fit();if(anim&&y)anim.end=anim.to.clone().addScaledVector(v(0,y,.001).normalize(),anim.end.distanceTo(anim.to))
 }})
}
function pinAnatomy(id){let entry={title:name(id)+' · '+sex,key:id,sex,kind:'body'};star(S,()=>entry)}
function detail(){editing=false;if(pick)return pickedPanel();let a=get(sel),g=a?.g||sel;panel(name(sel));pinAnatomy(sel);if(ears[sel])return hearingPanel();if(arches.includes(sel))return dental();if(sel==='Pancreas')add('Insulina e diabete · 3D',()=>lesson('diabetes'),'wide accent');if(sel==='Kidney.r')add('Sezione e nefrone',()=>lesson('renal'));if(['Intestino','Colon','Terminal ileum','Rectum'].includes(sel))add('Parete intestinale in 3D',()=>lesson('bowel'));if(a)put('<small>'+g+' · '+(a.la||a.id)+'</small>')
let wrap=document.createElement('div');wrap.className='wrap';wrap.append(html(solo?'Mostra contesto':'Isola',()=>{solo=!solo;refresh();detail()},'on'),html('Interno',()=>g==='Cuore'?heart():inside(),'on'),html('Note',()=>note(sel),''));S.append(wrap)
if(get(sel))S3.azioni([sel])
if(anatomy.groups.has(sel))return districtDetail(anatomy.groups.get(sel))
if(sel===discs||segments.has(sel))return discPanel(sel)
if(sel==='Ghiandole'){
 put('<p>Selezione parziale delle ghiandole disponibili. Il pancreas è mostrato per intero.</p>')
 for(let a of members(sel))add(a.it,()=>focusOn(a.id))
 put('<a href="https://openstax.org/books/anatomy-and-physiology-2e/pages/17-1-an-overview-of-the-endocrine-system" target="_blank" rel="noopener">OpenStax · Endocrine System, 2022</a>')
 return
}
if(extra[sel]||g==='Sensi'||sense.layers.has(sel)&&strati[sense.layers.get(sel)]||g==='Endocrine'){
 const layer=sense.layers.get(sel)||sel
 if(layer==='Denti')return dental()
 if(strati[layer]||layer==='Ghiandole'){
  const q=strati[layer],k=layer==='Ghiandole'?/^Suprarenal/.test(sel)?'adrenal':/parathyroid/.test(sel)?'thyroid':/thymus/.test(sel)?'lymph':'':q.scheda||(female?'female':'male')
  if(text[sel])put('<p>'+text[sel]+'</p>');else if(q)put('<p>'+q.testo+'</p>')
  if(k)add(q?q.pulsante:catalog[k][0]+' · 3D',()=>lesson(k),'wide accent')
  add('Patologie collegate',()=>library(sel))
 }else if(layer==='Occhi'){
  add('Occhio in sezione · 3D',()=>lesson('eye'),'wide accent')
  put('<p>La luce passa attraverso la cornea e la pupilla, l’apertura centrale dell’iride. Il cristallino contribuisce alla messa a fuoco sulla retina.</p><a target="_blank" rel="noopener" href="https://www.nei.nih.gov/learn-about-eye-health/healthy-vision/how-eyes-work">NIH · How the Eyes Work</a>')
 }else{
  add('Orecchio destro',()=>focusOn('Orecchio destro'))
  add('Orecchio sinistro',()=>focusOn('Orecchio sinistro'))
  put('<p>Il condotto esterno convoglia le onde sonore verso il timpano. Le vibrazioni si trasmettono al martello, all’incudine e alla staffa.</p><a target="_blank" rel="noopener" href="https://www.nidcd.nih.gov/health/how-do-we-hear">NIH · How Do We Hear?</a>')
 }
 put('<p><small>Modello didattico parziale. Posizione e dimensioni approssimative.</small></p>')
 add('Piano di sezione',slice)
 for(let a of members(layer))add(a.it,()=>focusOn(a.id))
 return
}
if(regional[sel]){
 put('<details><summary>Fonti e limiti del modello</summary><p>StatPearls, edizione 2026 · Anatomy, Abdomen and Pelvis</p><p><a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/29262069/">Uterus · aggiornamento 3 giugno 2025</a></p><p><a target="_blank" rel="noopener" href="https://pubmed.ncbi.nlm.nih.gov/30860705/">Female Pelvic Cavity</a></p><small>Consultazione 19 dicembre 2026. Le fonti descrivono i rapporti anatomici. Geometrie HRA adattate a uno scheletro condiviso. Il modello non ha validazione clinica.</small></details>')
 put('<div class=wrap id=angles></div>')
 for(let [t,dir] of [['Davanti',v(0,0,1)],['Profilo',v(1,0,0)],['Dall’alto',v(0,1,.001).normalize()]])$('#angles').append(html(t,()=>{fit();anim.end=anim.to.clone().addScaledVector(dir,anim.end.distanceTo(anim.to))},'on'))
 if(sel==='Pelvi femminile'){put('<p>Osserva di profilo la vescica davanti all’utero e il retto posteriormente. Ricostruzione parziale da soggetti diversi. Vagina, uretra e clitoride sono ricostruzioni originali con posizione stimata.</p>');for(let id of ['Utero','Ovaie','Tube uterine'])add(id,()=>focusOn(id))}
 else add('Pelvi femminile',()=>focusOn('Pelvi femminile'))
}
if(members(sel).length>1)put('<p><small>Tocca per aggiungere, tocca due volte per rimuovere. Tieni premuto per isolare.</small></p>')
if(['Intestino','Digerente','Colon'].includes(sel))gutButtons()
add('Domande · Che cos’è?',()=>ask(sel))
add(sel==='Rapporti'?'Modifica selezione':'Seleziona più organi',()=>choose(sel),'wide on')
if(a?.valve)put('<small>Fasci illustrativi con inserzioni stimate. Studio qualitativo.</small>')
if(sel==='Rapporti')add('Regola opacità dei sistemi',opacityPanel);if(sel==='Rapporti') {put('<div id=shown class=focusName></div>');$('#shown').textContent=units(compare).map(name).join(' · ')}
if(sel==='Rapporti')put('<p><small>Ruota la vista per confrontare profondità e contatti. Tocca una struttura per evidenziarla. I raccordi tra modelli diversi sono approssimativi.</small></p>')
if(sel!=='Rapporti')add('Patologie collegate',()=>library(sel));if(text[sel]||text[g])put('<p>'+(text[sel]||text[g])+'</p>')
if(g==='Cuore'||g==='Vene'||g==='Arterie')add('Torrente circolatorio',()=>startFlow())
if(g==='Digerente'||gut.includes(sel)||['Colon','Intestino'].includes(sel)){add('Rettocolite ulcerosa',disease,'wide accent');put('<p><small>Z-Anatomy e Human Reference Atlas. Raccordi adattati tra duodeno e digiuno. Superficie anteriore dello stomaco ricostruita per interpolazione.</small></p>');if(sel!=='Intestino')add('Esplora intestino',()=>focusOn('Intestino'))}
if(a)add('Vedi '+g,()=>focusOn(g))
else{let list=members(sel);if(['Intestino','Colon','Digerente'].includes(sel))list.sort((a,b)=>gut.indexOf(a.id)-gut.indexOf(b.id));put('<hr><h3>Strutture ('+list.length+')</h3>');list.forEach(a=>add(a.it,()=>selectPart(a.id)))}
add('Torna al corpo',reset)}
function slice(){lab=null;panel(sel?name(sel):'Sezione anatomica');cut=true;let mid=(anim?.to||controls.target).clone();plane.constant=mid.z;plane.normal.set(0,0,-1);refresh();put('<p>Scorri il piano di taglio sulla superficie 3D. Le cavità del modello non rappresentano l’istologia.</p><input type=range id=depth min=-100 max=100 value=0>')
let d=$('#depth');function set(){plane.constant=-plane.normal.dot(mid)+d.value/100*controls.getDistance()*.45;render()}d.oninput=set
for(let [t,n] of [['Frontale',[0,0,-1]],['Sagittale',[-1,0,0]],['Trasversale',[0,-1,0]]])add(t,()=>{plane.normal.set(...n);set()})
add('Vista esterna',()=>{cut=false;refresh();sel?detail():close()})}
async function disease(n=3){await focusOn('Intestino');solo=true;condition='Rettocolite ulcerosa';rcu=n;refresh();panel('Rettocolite ulcerosa');add('Parete e complicanze in 3D',()=>lesson('rcu'),'wide accent')
put('<p>L’infiammazione interessa principalmente la mucosa. Di solito comincia nel retto e si estende in modo continuo verso il colon prossimale.</p><h3>Estensione a confronto</h3>')
for(let [i,t] of [[0,'Senza evidenziazione'],[1,'Proctite'],[2,'Proctosigmoidite'],[3,'Colite sinistra'],[8,'Pancolite']])add(t,()=>disease(i),n===i?'wide on':'wide')
put('<p><small>Il rosso indica la sede sulla superficie esterna per orientarti. Le forme sono esempi, non fasi obbligatorie. Limiti anatomici approssimativi.</small></p><details open><summary>Mucosa sana e infiammata</summary><p>Una mucosa sana è integra. Durante una riacutizzazione può diventare arrossata, fragile e ulcerata. Possono comparire sangue nelle feci, diarrea, crampi e urgenza.</p></details><details><summary>Diagnosi e trattamento</summary><p>Gli esami delle feci aiutano a escludere infezioni. L’endoscopia con biopsie consente di valutare la mucosa. La terapia dipende da estensione e attività e può includere aminosalicilati, corticosteroidi per le riacutizzazioni, terapie avanzate o chirurgia.</p></details><details><summary>Osservazione infermieristica</summary><p>Ripassa frequenza e aspetto delle evacuazioni, dolore, temperatura, frequenza cardiaca, idratazione, diuresi e bilancio idrico. Collega ogni dato alla valutazione clinica e ai protocolli del reparto.</p></details>')
add('Confronta le pareti in 3D',()=>lesson('rcu',1,'crohn'));add('Rettocolite · endoscopia',()=>specimens(4));add('Confronta con il Crohn',()=>illness(0));add('Appunti sulla rettocolite',()=>note('Rettocolite ulcerosa'));put(ref)}
function note(id){panel(name(id));put('<textarea placeholder="Scrivi un appunto…"></textarea><p><small id=status>Salvataggio locale automatico</small></p>');let a=$('textarea');a.value=db[id]||'';a.oninput=()=>{db[id]=a.value;try{localStorage.atlas3=JSON.stringify(db);$('#status').textContent='Salvato su questo dispositivo'}catch{$('#status').textContent='Spazio insufficiente'}};add('Apri argomento',()=>id==='Rettocolite ulcerosa'?disease():id==='Generale'?reset():sets[id]?openResult(id):diseases().some(a=>a[0]===id)?illness(diseases().findIndex(a=>a[0]===id)):get(id)||groups[id]||['Intestino','Colon'].includes(id)?focusOn(id):toast('Struttura disponibile nell’altro modello'));add('Tutte le note',notes)}
function save(){saved.unshift(vista());localStorage.viste3=JSON.stringify(saved);toast('Vista salvata in Note')}
async function apriVista(s){if((s.sex||'M')!==sex){toast('Seleziona prima il modello '+(s.sex==='F'?'Donna':'Uomo'));return false}reset();enabled=new Set(s.groups.filter(g=>groups[g]||extra[g]||data[g]||g==='Ghiandole'||g==='Sensi'));Object.assign(opacity,s.opacity);await Promise.all([...enabled].map(load));if(s.sel==='Rapporti'&&s.compare)await Promise.all([...new Set(s.compare.map(x=>get(x)?.g).filter(Boolean))].map(load));if(s.gruppo)stile={nome:s.gruppo.nome,ctx:new Set(s.gruppo.ctx),col:new Map(s.gruppo.col)};S3.applica(s.st);sel=s.sel;condition=s.condition||"";marked=s.marked||[];isolated=s.isolated?{pos:v(...s.isolated.pos),target:v(...s.isolated.target),cut:false}:null;pick=s.pick||"";stack=s.stack||[];compare=s.compare||[];solo=s.solo;rcu=s.rcu;mode=s.mode;refresh();layers();let t=v(...s.target),p=v(...s.cam).sub(t);fly(t,p.length(),p.normalize())}
function vista(){return {st:S3.scatto(),gruppo:stile&&sel==='Rapporti'?{nome:stile.nome,ctx:[...stile.ctx],col:[...stile.col]}:null,sex,sel,pick,stack:[...stack],condition,marked:[...marked],isolated:isolated?{target:isolated.target.toArray(),pos:isolated.pos.toArray(),cut:false}:null,compare:[...compare],solo,rcu,mode,opacity:{...opacity},groups:[...enabled],cam:cam.position.toArray(),target:controls.target.toArray()}}
function notes(){panel('Le mie note');add('Scrivi su '+name(sel||'Generale'),()=>note(sel||'Generale'),'wide accent');for(let id in db)if(db[id])add(name(id)+' · '+db[id].slice(0,45),()=>note(id));add('Esporta schede personali',()=>{salvaFile(new Blob([JSON.stringify(custom,null,2)],{type:'application/json'}),'Patologie.json')});add('Esporta appunti',()=>{salvaFile(new Blob([Object.keys(db).map(i=>name(i)+'\n'+db[i]).join('\n\n')],{type:'text/plain'}),'Appunti.txt')});put('<hr><h3>Viste salvate</h3>');saved.forEach((s,i)=>{add(name(s.sel||'Corpo intero')+' · '+(saved.length-i),()=>apriVista(s));add('Elimina vista',()=>{saved.splice(i,1);localStorage.viste3=JSON.stringify(saved);notes()},'icon')})}
function next(){let options=members(practiceGroup).filter(a=>!/papillare|Valvola|Setto|wall_of|ostium|orifice|_os|cornua|lower_uterine|duct/i.test(a.id));quiz=options[Math.floor(Math.random()*options.length)].id;refresh();toast('Tocca sul modello · '+(fdi(quiz)?'FDI '+fdi(quiz):name(quiz)),120000)}
function answer(id){let ok=id===quiz;record(quiz,ok);localStorage.tot=+(localStorage.tot||0)+1;localStorage.ok=+(localStorage.ok||0)+Number(ok);let target=quiz;quiz='';tip.hidden=true;if(fdi(target)){pick=target;stack=[];refresh()}panel(ok?'Corretto!':'Hai selezionato '+name(id));put('<p>'+(fdi(target)?'FDI '+fdi(target)+' · ':'')+name(target)+' · '+(text[target]||get(target)?.g||'')+'</p>');add('Mostra '+name(target),()=>fdi(target)?openTooth(target):focusOn(target));add('Prossima domanda',()=>{pick='';stack=[];close();next()});add('Fine quiz',study)}
Object.assign(text,{'Terminal ileum':'Ultimo segmento dell’ileo, in prossimità della valvola ileocecale. È una sede frequente della malattia di Crohn.','Ileocecal valve':'Tra ileo e cieco, regola il passaggio del contenuto intestinale.','Hepatic flexure':'Curva tra colon ascendente e trasverso, vicino al fegato.','Splenic flexure':'Curva tra colon trasverso e discendente, vicino alla milza.',Encefalo:'Esplora i due emisferi. Apri Interno per la sezione con corteccia, nuclei profondi e ventricoli.',Muscoli:'Isola il muscolo e apri Interno per vedere fascicoli, fibre e sarcomeri.'})
$('#info').onclick=()=>{panel('Fonti e crediti');put('<p>Atlante didattico sperimentale. Due modelli parziali. Cute, cuore, intestino e selezione degli organi pelvici variano per sesso. Gli altri sistemi sono condivisi. I modelli provengono da soggetti diversi e possono sovrapporsi. Nomi e segmentazioni possono contenere errori. Verifica sui testi del corso prima dell’uso clinico.</p><p>Modelli di riferimento <a target="_blank" href="https://humanatlas.io/3d-reference-library">Human Reference Atlas</a>, HuBMAP e Visible Human Project, NLM, CC BY 4.0. Riduzione, conversione e riposizionamento.</p><p>Modelli adattati da <a href="https://github.com/Z-Anatomy/Models-of-human-anatomy" target="_blank">Z-Anatomy</a>, Gauthier Kervyn e Kousaku Okubo. BodyParts3D, The Database Center for Life Science. Traduzioni italiane di Paola Perin, Daniele Cossellu ed Elisa Vivado. Alcune strutture assenti nel modello di origine (tra cui tiroide, muscoli di lingua, palato e perineo, condotti biliari, plessi nervosi) sono ricostruzioni originali di TALITHA, con forme e posizioni indicative. Geometrie ridotte, segmentate e ricolorate. Reni, pelvi renale, orecchio interno e ossicini sono geometrie originali di TALITHA. Modello adattato e codice originale sotto <a target="_blank" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p><p><a href="crediti.txt" target="_blank">Crediti completi</a> · <a href="registro.txt" target="_blank">Registro delle risorse</a> · <a href="sorgente.txt" target="_blank">Codice</a></p>'+ref)}
$('#find').onclick=()=>{quiz='';if(mobile()||document.body.dataset.area||vetrina?.attiva())setSection('cerca');search()};$('#open').onclick=()=>{setSection('atlas');close();L.hidden=false;$('#open').hidden=true;render()};$('#atlas').onclick=()=>{setSection('atlas');reset()};$('#pathologies').onclick=pathologiesHub;$('#exercises').onclick=exercisesHub;$('#imaging').onclick=imagingHub;$('#theory').onclick=theoryHub;$('#more').onclick=moreHub
setupControls()
const sets={Colon:large.slice(1,-1),'Colon prossimale':large.slice(0,4),'Colon distale':large.slice(5,7),'Intestino tenue':gut.slice(0,4),'Intestino crasso':gut.slice(4)}
Object.assign(text,{'Colon prossimale':'Nella convenzione clinica qui usata, è il tratto iniziale del crasso dal cieco fino alla flessura splenica. Comprende cieco, ascendente, flessura epatica e trasverso. Il limite cambia secondo la classificazione.', 'Colon distale':'A valle della flessura splenica si trovano colon discendente e sigma. Il retto segue il sigma e viene indicato separatamente.', 'Intestino tenue':'Comprende duodeno, digiuno e ileo. Riceve il contenuto gastrico attraverso il piloro e termina alla valvola ileocecale.', 'Intestino crasso':'Comprende cieco con appendice, colon, retto e canale anale. Riassorbe acqua ed elettroliti. Il canale anale non è segmentato qui.', 'Bile duct':'Il coledoco porta la bile al duodeno.', 'Pancreatic duct':'Trasporta il succo pancreatico verso il duodeno.',Duodenum:'Il duodeno è il primo tratto del tenue. Inizia al piloro, circonda la testa del pancreas formando una C e prosegue nel digiuno. Riceve bile e succo pancreatico.',Stomach:'Lo stomaco riceve il cibo dall’esofago attraverso il cardias e riversa il chimo nel duodeno attraverso il piloro.', 'Valvola mitrale':'Valvola tra atrio sinistro e ventricolo sinistro. Si chiude durante la contrazione ventricolare.', 'Valvola tricuspide':'Valvola tra atrio destro e ventricolo destro.', 'Valvola aortica':'Valvola tra ventricolo sinistro e aorta.', 'Valvola polmonare':'Valvola tra ventricolo destro e tronco polmonare.', 'Left atrium':'Riceve sangue dalle vene polmonari e comunica con il ventricolo sinistro.', 'Right atrium':'Riceve il sangue delle vene cave e del seno coronario.', 'Left ventricle':'Spinge il sangue nell’aorta.', 'Right ventricle':'Spinge il sangue verso i polmoni attraverso il tronco polmonare.'})

if(female)femaleNotes()
const autori=new Map(archivio.map(a=>[a[0],a]))
async function patologia3d(t,muto=false){
 const q=scene3d[t];if(!q)return
 if(q.sesso&&q.sesso!==sex){toast('Passo al modello '+(q.sesso==='F'?'Donna':'Uomo')+'…',5000);setSection('atlas');await switchModel(q.sesso)}
 const cerca=(re)=>re?all.filter(a=>re===scene3d.PELLE?a.g==='Cute':re.test(a.id)&&(a.g!=='Cute'||q.pelle||q.g?.includes('Cute'))).map(a=>a.id):[]
 const pelle=q.pelle||/\|skin\|/.test(q.x?.source||''),cute=pelle?all.filter(a=>a.g==='Cute').map(a=>a.id):[]
 const prim=q.pelle?cute:[...cerca(q.s),...cerca(q.s2)],ctx=[...(q.pelle?[]:pelle?cute:cerca(q.x)),...cerca(q.velati)].filter(x=>q.velati?.test(x)||!prim.includes(x))
 const ancore=[...cerca(q.f),...(q.L||[]).flatMap(l=>[...cerca(l.su),...cerca(l.da)])]
 toast('Preparo '+t+'…',4000);await Promise.all([...new Set(ancore.map(id=>get(id)?.g).filter(Boolean))].map(load))
 const col=(q.tinta||[]).flatMap(([re,c])=>[...prim,...ctx].filter(id=>re.test(id)).map(id=>[id,c])),fuoco=q.f?cerca(q.f):prim
 await gruppo([...prim,...ctx],muto?'Riconosci la patologia':t,col,ctx,{fuoco:fuoco.length?fuoco:prim,dir:q.d,zoom:q.z||1.35,velo:q.velaX||.34,muto:true})
 if(sel!=='Rapporti')return
 lesioni=costruisci(q,objs);scene.add(lesioni.g);refresh()
 if(!muto){S3.segna(lesioni.segni);pannelloPatologia(t);if(mobile())inquadra(fuoco.length?fuoco:prim,q.d,q.z||1.35)}
}
function pannelloPatologia(t){
 const l=archivio.map(a=>a[0]).filter(x=>scene3d[x]),i=l.indexOf(t),q=scene3d[t];panel(t);put('<small>'+(autori.get(t)?.[1]||'')+' · ALTERAZIONE IN 3D</small><p></p><div class=wrap></div>');S.querySelector('p').textContent=q.n;S.querySelector('p').before(etichettaIA())
 const w=S.querySelector('.wrap:last-of-type');let normale=false;const b=html('Confronta con il normale',()=>{normale=!normale;if(lesioni)lesioni.g.visible=!normale;if(stile){stile._c??=stile.col;stile.col=normale?new Map():stile._c}S3.segna(normale?[]:lesioni?.segni);b.textContent=normale?'Mostra la patologia':'Confronta con il normale';refresh()},'on');w.append(b)
 w.append(html('Scheda clinica',()=>recordPage(autori.get(t)),''));w.append(html('Mettiti alla prova',()=>Q3.avvia('patologie'),''))
 const n=document.createElement('div');n.className='wrap';S.append(n);if(i>0)n.append(html('← '+l[i-1],()=>patologia3d(l[i-1]),''));if(i<l.length-1)n.append(html(l[i+1]+' →',()=>patologia3d(l[i+1]),''))
 put('<p><small>Rappresentazione didattica con geometria originale. Sede, forma e colori sono semplificati e non provengono da un caso reale.</small></p>');icons()
}
S3=strumenti({S,main:$('main'),canvas:c,html,panel,put,add,toast,name,get,parts,scene,cam,controls,renderer:r,render,refresh,fly,load,icon,icone:icons,strato,gruppo,soloStrati,focusOn,reset,slice,salva:save,vista,apriVista,solo:()=>{solo=true;refresh()},
 all:()=>all,objs:()=>objs,visibile:id=>!!objs[id]?.visible,chiudi:()=>close(),scheda:()=>detail(),scelti:()=>pick?selectedIds():sel&&get(sel)?[sel]:[],
 libera:(tieni)=>{const k=pick;stack=[];pick='';refresh();if(tieni&&k)return sel?detail():close();sel&&!get(sel)?detail():close()},
 barra:()=>{$('#strum')?.classList.toggle('on',S3?.gesto!=='sel')},ombra:v=>{scuro=v;render()},etichetteAtlante:()=>[...A.children],attivo:()=>!$('#work')&&!document.body.dataset.area&&!document.body.classList.contains('landing'),
 accendi:async(st)=>{if(sel||pick){stack=[];pick=sel='';solo=false;stile=null}const nuovi=st.filter(g=>!enabled.has(g));for(const g of nuovi){enabled.add(g);opacity[g]=1}await Promise.all(nuovi.map(load));refresh();return nuovi},
 scarica:salvaFile})
avviaNativo();avvisoIniziale()
Q3=quiz3d({centro:id=>{const o=objs[id];if(!o)return null;return o.userData.centro||=new T.Box3().setFromObject(o).getCenter(v())},S,html,panel,put,add,name,icon,icone:icons,all:()=>all,get,gruppo,focusOn,testo:id=>text[id]||'',sesso:()=>sex,area:k=>S3.areaCasuale(k),patologia:patologia3d,scheda:t=>{setSection('pathologies');recordPage(autori.get(t))},sistema:t=>autori.get(t)?.[1],mostraSegni:()=>lesioni&&S3.segna(lesioni.segni),practice:()=>{setSection('exercises');practice()},reperi:()=>S3.scegliOsso(),indietro:()=>exercisesHub()})
tools();layers();if(mobile())hideLayers()
const chiaveVista=l=>[...anatomy.groups.keys()].find(k=>anatomy.groups.get(k).label===l)
const tintaLab=k=>/^(heart|valves|cycle|circulation|vte|plaque)/.test(k)?'Cardiovascolare':/^(brain|neuron|eye|ear|nerveD|retinaD)/.test(k)?'Nervoso':/^(renal|bladder|kidneyD)/.test(k)?'Urinario':/^(liver|stomach|pancreas|bowel|incisor|crohn|rcu|mega)/.test(k)?'Digerente':/^(copd|larynx)/.test(k)?'Respiratorio':/^(thyroid|adrenal|diabetes|fat)/.test(k)?'Endocrino':/^(breast|female|male)/.test(k)?'Riproduttivo':/^(knee|muscle|bone)/.test(k)?'Muscoloscheletrico':/^(skin|general)/.test(k)?'Tegumentario':/^lymph/.test(k)?'Linfatico':/^(epi|connective)/.test(k)?'micro':'pratica'
async function riapri(x){
 if(Object.hasOwn(catalog,x.key)&&!['exercise','card','slide','body'].includes(x.kind))return lesson(x.key,x.stage,'',x)
 return dalla(async()=>{
  if(x.kind==='exercise'&&x.key==='bp'){setSection('exercises');return auscultate()}
  if(x.kind==='card'){let item=autori.get(x.key);if(item)return recordPage(item)}
  if(x.kind==='slide')return specimens(x.key)
  if(x.kind==='body'){if(sex!==x.sex)await switchModel(x.sex);if(sex===x.sex)return openResult(x.key);return toast('Modello non disponibile')}
 })()
}
P=pagine({catalog,autori,archivio,lesson,tintaLab,chiaveVista,visibile:visibile3d,preferiti:salvatiCasa,riapri,
 scheda:t=>dalla(()=>{const casa=document.body.dataset.area;if(!casa)setSection('pathologies');recordPage(autori.get(t))})(),
 vista:(k,t,l)=>dalla(()=>{ricorda({t,tipo:'vista',k:l});return focusOn(k)})(),percorso:i=>dalla(()=>{setSection('atlas');return S3.percorso(i)})(),
 quiz:m=>dalla(()=>{setSection('atlas');return Q3.avvia(m)})(),
 indice:dalla(()=>{setSection('atlas');atlasIndex()}),patologie:dalla(()=>pathologiesHub()),esercizi:dalla(()=>exercisesHub()),interni:dalla(()=>internals()),fisiologia:dalla(()=>physiologyHub()),radiologia:dalla(()=>imagingHub()),microscopia:dalla(()=>microHub()),procedure:dalla(()=>proceduresHub()),generale:dalla(()=>generalHub()),teoria:dalla(()=>theoryHub())})
if(window.ResizeObserver)vetrina=portal({azioni:{atlante:()=>{vetrina.esci();ritorno='';atlanteDaCasa=false;setSection('atlas');reset()},cerca:()=>$('#find').click(),altro:moreHub,esercizi:dalla(()=>exercisesHub())},riempi:el=>P.casa(el),resize,icons,reset,posa:()=>fly(v(0,mobile()?1.12:1.05,0),mobile()?2.75:2.5)})
barra([['home','house','Home',()=>vetrina.attiva()?$('#campus').scrollTo({top:0,behavior:'smooth'}):vetrina.casa(true)],['atlante','layers-3','Atlante',()=>{vetrina.esci();daCasa=ritorno='';atlanteDaCasa=false;setSection('atlas');reset()}],['patologie','activity','Patologie',()=>{vetrina.esci();daCasa='';pathologiesHub();daCasa='Patologie'}],['esercizi','target','Esercizi',()=>{vetrina.esci();exercisesHub();daCasa='Esercizi'}],['cerca','search','Cerca',()=>{vetrina.esci();setSection('cerca');quiz='';search();daCasa='Cerca'}]]);icons()
indietro({livello,sali})
tick(0);await Promise.all(base.map(load));tip.hidden=true;refresh();prepareStage()
function software(c=$('main canvas'),isLab=false){
const ctx=c.getContext('2d')
return {setSize(w,h){c.width=w;c.height=h},setPixelRatio(){},render(scene,cam){
scene.updateMatrixWorld();let w=c.width,h=c.height,img=ctx.createImageData(w,h),pix=img.data,zbuf=new Float32Array(w*h).fill(2),fr=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)),P=v(),N=v()
for(let o of scene.children.filter(o=>o.isMesh&&o.visible&&fr.intersectsObject(o)).sort((a,b)=>a.renderOrder-b.renderOrder||b.material.opacity-a.material.opacity)){
let a=o.geometry.attributes,idx=o.geometry.index.array,m=o.material,C=m.color.clone().add(m.emissive).convertLinearToSRGB(),rgb=[C.r*255,C.g*255,C.b*255],n=a.position.count,q=new Float32Array(4*n),alpha=m.opacity
for(let j=0;j<n;j++){
P.fromBufferAttribute(a.position,j).applyMatrix4(o.matrixWorld)
if(!isLab&&cut&&plane.distanceToPoint(P)<0){q[4*j+2]=4;continue}
P.project(cam);N.fromBufferAttribute(a.normal,j).transformDirection(cam.matrixWorldInverse)
q[j*4]=(1+P.x)*w*.5;q[j*4+1]=(1-P.y)*h*.5;q[j*4+2]=P.z;q[j*4+3]=.36+.63*Math.max(0,-N.x*.44+N.y*.52+N.z*.73)+.16*Math.max(0,N.x-N.z*.8)
}
for(let j=0;j<idx.length;j+=3){
let i=4*idx[j],b=4*idx[j+1],d=4*idx[j+2],x=q[i],y=q[i+1],z=q[i+2],u=q[b],l=q[b+1],f=q[d],g=q[d+1],det=(u-x)*(g-y)-(f-x)*(l-y)
if(((cut||isLab)?det===0:det>=0)||z>1||q[b+2]>1||q[d+2]>1)continue
let xmin=Math.max(0,Math.ceil(Math.min(x,u,f))),xmax=Math.min(w-1,Math.max(x,u,f)),ymax=Math.min(h-1,Math.max(y,l,g))
for(let Y=Math.max(0,Math.ceil(Math.min(y,l,g)));Y<=ymax;Y++)for(let X=xmin;X<=xmax;X++){
let B=((X-x)*(g-y)-(Y-y)*(f-x))/det,D=((Y-y)*(u-x)-(X-x)*(l-y))/det,E=1-B-D
if(B<0||D<0||E<0)continue
let k=Y*w+X,Z=z*E+q[b+2]*B+q[d+2]*D
if(m.depthTest&&Z>=zbuf[k])continue
zbuf[k]=Z;k*=4;let lum=(q[i+3]*E+q[b+3]*B+q[d+3]*D),colors=m.vertexColors&&o.geometry.attributes.color?.array
let mix=pix[k+3]?alpha:1
for(let a=0;a<3;a++){
 let shade=colors?Math.sqrt(Math.max(0,colors[i*.75+a]*E+colors[b*.75+a]*B+colors[d*.75+a]*D)):1
 pix[k+a]=pix[k+a]*(1-mix)+rgb[a]*shade*lum*mix
}
pix[k+3]=Math.max(pix[k+3],alpha*255)
}
}
}
ctx.putImageData(img,0,0)
}}}
function finish(o,g,mid){
 const geo=o.geometry,p=geo.attributes.position,n=geo.attributes.normal,ix=geo.index.array,col=new Float32Array(p.count*3),shade=new Float32Array(p.count),count=new Uint16Array(p.count)
 for(let i=0;i<ix.length;i++){
 let a=ix[i],b=ix[i-i%3+(i+1)%3],dx=p.getX(b)-p.getX(a),dy=p.getY(b)-p.getY(a),dz=p.getZ(b)-p.getZ(a)
 shade[a]+=(dx*n.getX(a)+dy*n.getY(a)+dz*n.getZ(a))/(Math.sqrt(dx*dx+dy*dy+dz*dz)||1);count[a]++
 }
 for(let i=0;i<p.count;i++){
 let x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=.94-Math.min(.58,Math.max(-.13,shade[i]/(count[i]||1)*1.6))+.036*Math.sin(x*300+z*85)*Math.sin(y*370)+.02*Math.sin(i*37)
 if(g==='Cute'){
 let h=y+mid.y,r=Math.abs(x+mid.x),blush=.04+.055*Math.exp(-((h-1.54)**2)/.003)+.04*Math.exp(-((h-.45)**2)/.004)+(r>.22&&h<.9?.035:0),tone=1+.026*Math.sin(h*47+Math.sin(r*65))+.017*Math.cos(99*(z+mid.z)+h*32)
 col.set([t*tone,t*tone*(1-blush),t*tone*(1-blush*1.35)],i*3)
}else col.set([t,t*.985,t*.97],i*3)
 }
 geo.setAttribute('color',new T.BufferAttribute(col,3));o.material.vertexColors=true
 if(['Muscoli','Digerente','Cuore','Scheletro','Cute','Encefalo','Visceri'].includes(g)){
 let m=o.material
 m.roughness=({Cute:.74,Muscoli:.58,Cuore:.44,Digerente:.51,Scheletro:.78,Visceri:.52,Encefalo:.65})[g]
 m.customProgramCacheKey=()=>g
 m.onBeforeCompile=s=>{
 s.vertexShader=(g==='Muscoli'?'attribute float tendine;varying float vTen;':'')+'varying vec3 tissue;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n tissue=position;'+(g==='Muscoli'?'vTen=tendine;':''))

 s.fragmentShader=`${g==='Muscoli'?'varying float vTen;':''}varying vec3 tissue;
 float noiseHash(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float grain3(vec3 p){vec3 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
 vec4 d=mix(vec4(noiseHash(a),noiseHash(a+vec3(0,1,0)),noiseHash(a+vec3(0,0,1)),noiseHash(a+vec3(0,1,1))),
 vec4(noiseHash(a+vec3(1,0,0)),noiseHash(a+vec3(1,1,0)),noiseHash(a+vec3(1,0,1)),noiseHash(a+vec3(1))),b.x);
 return mix(mix(d.x,d.y,b.y),mix(d.z,d.w,b.y),b.z)-.5;}
 `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec3 q=tissue*1000.;
 float macroN=grain3(q*.065)+.5*grain3(q*.18);
 float grainN=grain3(q*2.7);
 float attenuation=1.-smoothstep(.15,.7,length(fwidth(q)));
 float microN=grainN*attenuation;
 ${g==='Muscoli'?'float ten=smoothstep(.12,.88,vTen)*step(diffuse.g*2.,diffuse.r);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb/max(diffuse,vec3(.001))*vec3(.78,.67,.49),ten);diffuseColor.rgb*=1.+.045*sin(q.x*4.+q.z*3.+macroN*2.)*(1.-smoothstep(.15,1.,length(fwidth(q))));':''}
 diffuseColor.rgb*=vec3(1.)+macroN*${g==='Cute'?'vec3(.045,.1,.13)':'vec3(.11,.18,.17)'}+microN*.085;
 `).replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
 roughnessFactor=clamp(roughnessFactor+.085*macroN+.14*microN,.25,.95);`)
 if(g==='Cute')s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
 vec3 skinDx=dFdx(-vViewPosition),skinDy=dFdy(-vViewPosition);
 vec3 skinR1=cross(skinDy,normal),skinR2=cross(normal,skinDx);
 float skinDet=dot(skinDx,skinR1);
 float pore=smoothstep(.15,.43,grainN);
 float folds=grain3(q*vec3(.62,1.55,.63)+macroN*.7);
 float skinHeight=(folds*.000027-pore*.000037+macroN*.000036);
 diffuseColor.rgb*=1.-attenuation*pore*.09;
 normal=normalize(normal-attenuation*sign(skinDet)*(dFdx(skinHeight)*skinR1+dFdy(skinHeight)*skinR2)/max(abs(skinDet),1.e-12));`)

 }
 }
}
function diseases(){return [
['Malattia di Crohn','Intestino','Può interessare qualunque tratto del tubo digerente, spesso ileo terminale e colon. L’infiammazione può attraversare l’intera parete e alternarsi a segmenti risparmiati.','Diarrea, dolore addominale e calo ponderale sono possibili. Tra le complicanze si studiano stenosi, fistole e ascessi. Ripassa idratazione, alvo, febbre e stato nutrizionale.','https://www.msdmanuals.com/it/professionale/disturbi-gastrointestinali/malattia-infiammatoria-intestinale/morbo-di-crohn',['Terminal ileum','Descending colon']],
['Appendicite','Vermiform appendix','Infiammazione dell’appendice. Il dolore può iniziare vicino all’ombelico e poi localizzarsi in basso a destra.','Studia il rapporto con il cieco e il rischio di perforazione.','https://www.niddk.nih.gov/health-information/digestive-diseases/appendicitis/symptoms-causes'],
['Diverticolite','Sigmoid colon','Infiammazione di uno o più diverticoli, piccole estroflessioni della parete del colon.','Il sigma è una possibile sede. Tra le manifestazioni si osservano dolore addominale e febbre.','https://www.niddk.nih.gov/health-information/digestive-diseases/diverticulosis-diverticulitis/symptoms-causes'],
['Stenosi aortica','Valvola aortica','L’apertura della valvola è ridotta. Il ventricolo sinistro incontra maggiore resistenza nel pompare il sangue in aorta.','Individua la valvola e poi osserva il ventricolo sinistro nella sezione del cuore.','https://www.nhlbi.nih.gov/health/heart-valve-diseases/types'],
['Osteoporosi','Femur.r','La riduzione della resistenza ossea aumenta la probabilità di fratture.','Il femore è un esempio di sede di frattura. Confronta osso compatto e spugnoso nel modello dell’osso lungo in sezione.','https://www.niams.nih.gov/health-topics/osteoporosis'],
['Dermatite atopica','Cute','Malattia infiammatoria cronica della pelle, spesso associata a prurito e secchezza.','Studia gli strati della cute e la funzione di barriera dell’epidermide.','https://www.niams.nih.gov/health-topics/atopic-dermatitis'],...custom]}
function library(link=''){
panel('Patologie');add('Cerca in tutte le schede',pathologiesHub);add('＋ Nuova patologia',()=>editor(link),'wide accent')
let g=get(link)?.g||link,ok=['Digerente','Colon','Intestino'].includes(g)
if(!link||ok)add('Rettocolite ulcerosa',()=>disease())
if(link)for(let entry of archivio)if(entry[2]===link||entry[2]===g||get(entry[2])?.g===link||ok&&['Colon','Intestino'].includes(entry[2]))add(entry[0],()=>recordPage(entry))
let num=0
diseases().forEach(([title,id],i)=>{if(!link||id===link||get(id)?.g===g||id===g||ok&&id==='Intestino'||g==='Scheletro'&&i===4){add(title,()=>illness(i));num++}})
if(link){if(!num&&!ok&&S.querySelectorAll('button').length<=4)put('<p>Nessuna scheda collegata. Puoi aggiungere la tua.</p>');add('Tutte le patologie',()=>library())}
}
async function illness(i){
let [title,id,desc,notes,url,ids]=diseases()[i]
if(members(id).length){await focusOn(id);solo=true;marked=ids||[];condition=title;refresh()}
panel(title);put('<small>'+(i>=6?'Scheda personale':'Scheda di studio')+'</small>')
for(let t of [desc,notes]){let p=document.createElement('p');p.textContent=t;S.append(p)}
if(i===0){add('Lesioni e complicanze in 3D',()=>lesson('crohn'),'wide accent');put('<p><small>In rosso un esempio di distribuzione discontinua su ileo terminale e colon discendente. Il colore indica le sedi, senza simulare la lesione.</small></p>');add('Confronta le pareti in 3D',()=>lesson('crohn',1,'rcu'));add('Crohn · endoscopia',()=>specimens(3));add('Confronta con la rettocolite',()=>disease())}
else put('<small>Modello anatomico di riferimento, senza simulazione della lesione.</small>')
if(members(id).length){add('Esplora · '+name(id),()=>focusOn(id));if(i===0)add('Isola ileo terminale',()=>focusOn('Terminal ileum'))}
else put('<p>Struttura non disponibile nel modello attuale.</p>')
if(url&&/^https:\/\//.test(url)){let a=document.createElement('a');a.textContent='Consulta la fonte';a.href=url;a.target='_blank';a.rel='noopener';S.append(a)}
if(i>=6)add('Modifica scheda',()=>editor(id,i-6))
add('Appunti',()=>note(title));add('Tutte le patologie',()=>library())
}
function editor(link,i){
panel('Scheda personale');let prev=custom[i]||['',link||'Intestino','','','']
put('<label>Nome<input id=titleD></label><label>Filtra strutture<input id=filterD placeholder="Es. ileo"></label><label>Struttura<select id=targetD></select></label><label>Descrizione<textarea id=descD></textarea></label><label>Clinica e assistenza<textarea id=careD></textarea></label><label>Fonte (https)<input id=srcD></label>')
let fields=['titleD','targetD','descD','careD','srcD'].map(x=>$('#'+x))
for(let id of [...Object.keys(groups),'Intestino','Colon',...all.map(a=>a.id).sort((a,b)=>name(a).localeCompare(name(b)))])fields[1].add(new Option(name(id),id))
fields.forEach((f,j)=>f.value=prev[j])
const options=[...fields[1].options];$('#filterD').oninput=e=>{let q=e.target.value.toLowerCase();fields[1].replaceChildren(...options.filter(a=>a.text.toLowerCase().includes(q)));fields[1].selectedIndex=0}
add('Salva scheda',()=>{let row=fields.map(f=>f.value.trim());if(row[0]==='Rettocolite ulcerosa'||get(row[0])||groups[row[0]])return toast('Scegli un nome distinto');if(!row[0]||!row[1]||!row[2])return toast('Inserisci nome, struttura e descrizione');if(row[4]&&!row[4].startsWith('https://'))return toast('Inserisci un link https');if(diseases().some((a,j)=>j!==i+6&&a[0].toLowerCase()===row[0].toLowerCase()))return toast('Nome già utilizzato');let index=i??custom.length;custom[index]=row;localStorage.atlasDiseases=JSON.stringify(custom);illness(index+6)},'wide accent');add('Annulla',()=>library())
}

async function inside(){
 if(anatomy.groups.has(sel)||sel===discs||segments.has(sel))return slice()
 let group=get(sel)?.g||sel
 const strato=sense.layers.get(sel)||sel
 if(strati[strato])return lesson(strati[strato].scheda||(female?'female':'male'),/Epididymis|deferens/.test(sel)?1:/pharynx|Tongue|Tonsill|gland|duct|palate/.test(sel)?2:0)
 if(group==='Cuore')return lesson('heart')
 for(const [re,k,n] of [[/^Suprarenal/,'adrenal',0],[/parathyroid|^Thyroid gland/,'thyroid',0],[/^Spleen|thymus/,'lymph',0],[/^Urinary bladder/,'bladder',0],[/^Prostate/,'male',2],[/^Testis/,'male',1],[/^(Gallbladder|Bile duct)/,'liver',0],[/^Pancreatic duct/,'pancreas',0],[/^Ureter/,'renal',0],[/^Ovar|^Ovaie/,'female',1],[/uter|cerv|Fallopian|cornua|ostium|^Utero|^Tube|^Pelvi femminile/i,'female',0],[/^Trachea/,'larynx',0],[/^Patella/,'knee',0]])if(re.test(sel))return lesson(k,n)
 if(group==='Linfatico')return lesson('lymph',1)
 if(group==='Arterie')return lesson('plaque',0)
 if(group==='Vene')return lesson('vte',0)
 if(group==='Occhi')return lesson('eye')
 if(group==='Denti')return lesson('incisor')
 if(group==='Orecchie'||ears[sel])return lesson('ear',/^Ossicini|Malleus|Incus|Stapes/.test(sel)?1:/Cochlea|Vestib/.test(sel)?2:0)
 if(group==='Sensi')return slice()
 if(group==='Encefalo')return lesson('brain')
 if(group==='Muscoli')return lesson('muscle')
 if(sel==='Pancreas')return lesson('pancreas')
 if(group==='Cute')return lesson('skin')
 if(group==='Scheletro'&&(sel==='Scheletro'||/^(Femur|Humerus|Tibia|Radius|Ulna|Fibula)\./.test(sel)))return lesson('bone')
 if(sel==='Stomach'||sel==='Liver')return lesson(sel.toLowerCase())
 if(group==='Respiratorio'){
  await focusOn('Respiratorio');solo=true;airwayMode=true;refresh();panel('Dentro i polmoni')
  add('Bronchioli e alveoli',()=>lesson('copd'),'wide accent')
  add('Bronchite cronica',()=>lesson('copd',1));add('Enfisema',()=>lesson('copd',2))
  add('Circolazione polmonare',()=>startFlow(1));add('Piano di sezione',slice)
  for(let a of members('Respiratorio'))add(a.it,()=>selectPart(a.id))
  return
 }
 if(/Kidney/.test(sel))return lesson('renal')
 if(gut.includes(sel)||['Colon','Intestino'].includes(sel))return lesson('bowel',large.includes(sel)||sel==='Colon'?1:0)
 solo=true;refresh()
 if(group!=='Nervoso')return slice()
 panel(name(sel));add('Neurone in 3D',()=>lesson('neuron'),'wide accent');add('Piano di taglio 3D',slice)
 put('<p>Il taglio 3D mostra solo le parti modellate.</p>')
 add('Torna alla struttura',detail)
}
async function heart(){stopFlow();
 play=false;Object.values(objs).forEach(o=>o.scale.setScalar(1));tools()
 await focusOn('Cuore');if(sel!=='Cuore'||!loads.Cuore)return
 solo=true;mode=1
 let path=['Right atrium','Valvola tricuspide','Right ventricle','Valvola polmonare','Left atrium','Valvola mitrale','Left ventricle','Valvola aortica']
 let tips=['Riceve il sangue dalle vene cave e dal seno coronario.','Tra atrio e ventricolo destri. Si chiude in sistole ventricolare.','Spinge il sangue nel tronco polmonare.','In uscita dal ventricolo destro. Dopo il passaggio nei polmoni il sangue torna al cuore attraverso le vene polmonari.','Riceve il sangue ossigenato dalle vene polmonari.','Tra atrio e ventricolo sinistri. Ha due lembi.','Pompa il sangue nell’aorta. Confronta la sua parete con quella del ventricolo destro.','Tra ventricolo sinistro e aorta. Si chiude quando la pressione aortica supera quella ventricolare.']
 function show(i){
 panel('Dentro il cuore');
 put('<small>Corde tendinee ricostruite a scopo didattico. Ramificazioni e punti di inserzione stimati. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6033960/" target="_blank" rel="noopener">Pozzoli et al., 2018</a></small>')
 add('Cuore in sezione e conduzione · 3D',()=>lesson('heart'),'wide accent');add('Setto interventricolare',()=>focusOn('Setto interventricolare'))
 add('Valvole, corde e papillari in 3D',()=>lesson('valves',({1:1,3:3,5:0,7:2})[i]||0),'wide accent');add('Torrente circolatorio',()=>startFlow());add('Valvole e ciclo cardiaco',()=>lesson('cycle'))
 lab=i>=0?[path[i]]:i===-1?path.filter((_,k)=>k%2):i===-2?path.filter((_,k)=>!(k%2)):members('Cuore').map(a=>a.id).filter(id=>id.startsWith('Muscolo')||id.startsWith('Corde')||/Valvola (mitrale|tricuspide)/.test(id))
 let box=new T.Box3()
 lab.forEach(id=>{if(objs[id])box.expandByObject(objs[id])})
 if(box.isEmpty())return toast('Elemento assente')
 let mid=box.getCenter(v()),s=box.getSize(v())
 fly(mid,Math.max(.09,Math.max(s.x/cam.aspect,s.y,s.z)*(mobile()?4:3.2)),i===-1?v(.12,.95,.32).normalize():v(0,0,1))
 refresh()
 put('<div class=wrap id=picks></div>')
 ;['Cavità','Valvole','Papillari e corde'].forEach((t,k)=>$('#picks').append(html(t,()=>show([-2,-1,-3][k]),i===[-2,-1,-3][k]?'on':'')))
 if(i>=0){
 put('<h3>'+(i+1)+' / 8 · '+name(path[i])+'</h3><p>'+tips[i]+'</p><div class=wrap id=step></div>')
 $('#step').append(html('Indietro',()=>show(i?i-1:-1),''),html(i===7?'Ricomincia':'Avanti',()=>show((i+1)%8),'on'))
 add('Isola '+name(path[i]).toLowerCase(),async()=>{await focusOn(path[i]);solo=true;refresh();detail()})
 }else{
 put('<p>'+({'-1':'Le quattro valvole sono visibili attraverso le pareti attenuate. Ruota il cuore per confrontarle.','-2':'Esplora atri e ventricoli. Apri la sezione per osservare le cavità.','-3':'Le corde tendinee collegano i muscoli papillari ai lembi delle valvole atrioventricolari. Osservale nella dissezione.'})[i]+'</p>')
 add('Segui il sangue · 8 tappe',()=>show(0),'wide accent')
 }
 add('Sezione 3D regolabile',()=>{fit();slice()})
 for(let id of lab)add(name(id),()=>path.includes(id)?show(path.indexOf(id)):focusOn(id))
 add('Cuore intero',()=>focusOn('Cuore'))
 }
 show(-1)
}
function install(){
 panel('Installa e condividi')
 let url=new URL('./',location.href).href
 put('<p>Su iPad o iPhone apri il link in Safari. Scegli Condividi → Aggiungi alla schermata Home. Se disponibile, attiva Apri come app web. Tocca Aggiungi.</p><p>Su computer o Android cerca Installa app nel menu del browser.</p>')
 if(navigator.share)add('Condividi atlante',()=>navigator.share({title:'TALITHA · Medical Education',url}).catch(()=>{}),'wide accent')
 add('Copia link',async()=>{try{await navigator.clipboard.writeText(url);toast('Link copiato')}catch{prompt('Copia il link',url)}})
 put('<p>Chiunque abbia il link può esplorare l’atlante. Note e schede personali restano locali e potrebbero essere separate tra Safari e l’app.</p><hr><h3>Studio offline</h3><p>Apri l’app dalla Home prima del download. Servono circa 100 MB. Il dispositivo può liberare lo spazio in seguito.</p><p id=progress role=status></p>')
 let status=$('#progress')
 add('Scarica per uso offline',async e=>{
 let b=e.currentTarget;b.disabled=true
 try{
 status.textContent='Verifico il supporto offline…'
 await navigator.serviceWorker.register('./sw.js')
 await Promise.race([navigator.serviceWorker.ready,new Promise((_,fail)=>setTimeout(fail,15000))])
 let cache=await caches.open('talitha-v'+VERSIONE),files=await(await fetch('./assets.json',{cache:'no-store'})).json()
 let done=0
 for(let file of files){
 let response=await fetch(file,{cache:'no-store',credentials:'omit'})
 if(!response.ok||response.redirected||(!file.endsWith('.html')&&response.headers.get('content-type')?.includes('text/html')))throw Error()
 await cache.put(file,response);status.textContent='Salvati '+(++done)+' di '+files.length
 }
 status.textContent='Materiali salvati. Verifica la riapertura in modalità aereo prima di studiare fuori rete.'
 }catch{status.textContent='Download non completato. Verifica spazio e connessione. Se il servizio non supporta l’uso offline, usa l’app online.'}finally{b.disabled=false}
 },'wide accent')
}
if('serviceWorker' in navigator&&!nativo())navigator.serviceWorker.register('./sw.js').catch(()=>{})
function parts(id){if(id==='Polmoni')return all.filter(a=>a.g==='Respiratorio'&&a.id.includes('lobe of')).map(a=>a.id);return sets[id]||(!id?[]:members(id).map(a=>a.id))}
function gutButtons(){
 put('<div class=wrap id=quick></div>')
 for(let id of Object.keys(sets))if(sets[id].every(x=>members(sel).some(a=>a.id===x)))$('#quick').append(html(id,()=>selectPart(id),pick===id?'on':''))
}
function selectPart(id,e){
 if(editing&&!S.hidden)return toggleCompare(id)
 if(quiz)return focusOn(id)
 let now=performance.now()
 if(lastTap?.id===id&&now-lastTap.t<410&&pick===id){lastTap=null;return isolated?restorePart():isolatePart()}
 if(isolated&&id===pick)return pickedPanel()
 if(members(sel).length>1&&parts(id).length&&parts(id).every(x=>members(sel).some(a=>a.id===x))){
  lab=null;lastTap={id,t:now,x:e?.clientX,y:e?.clientY};return highlight(id)
 }
 if(female&&soloFemale['Pelvi femminile'].includes(id)&&!gut.includes(id)&&!lab){
 let task=focusOn('Pelvi femminile');lastTap={id,t:now,x:e?.clientX,y:e?.clientY};return task.then(()=>{if(sel==='Pelvi femminile')highlight(id)})
}
if(!lab&&gut.includes(id)){
  let task=openResult(id);lastTap={id,t:now,x:e?.clientX,y:e?.clientY};return task
 }
 if(get(id)&&['Cuore','Encefalo','Respiratorio'].includes(get(id).g)){
  let task=focusOn(get(id).g);lastTap={id,t:now,x:e?.clientX,y:e?.clientY}
  return task.then(()=>{if(sel===get(id).g){solo=true;highlight(id)}})
 }
 if(get(id)){
  let task=focusOn(id);lastTap={id,t:now,x:e?.clientX,y:e?.clientY}
  return task.then(()=>{if(sel===id)highlight(id)})
 }
 return focusOn(id)
}
function isolatePart(){
 if(!pick||isolated)return
 isolated={planeD:plane.constant,target:(anim?.to||controls.target).clone(),pos:(anim?.end||cam.position).clone(),cut}
 cut=false;refresh();fit(all.filter(a=>selectedIds().includes(a.id)));pickedPanel()
}
function restorePart(){
 if(!isolated)return
 let {pos,target,cut:old,planeD}=isolated;if(planeD!=null)plane.constant=planeD;isolated=null;lastTap=null;cut=old
 let dir=pos.sub(target),distance=dir.length();fly(target,distance,dir.normalize());refresh();pickedPanel()
}
function highlight(id){stack=[];if(isolated)restorePart();pick=id;editing=false;refresh();detail()}
async function openResult(id){
 if(fdi(id))return openTooth(id)
 if(gut.includes(id)||sets[id]){
  if(sel!=='Intestino')await focusOn('Intestino')
  if(sel==='Intestino')highlight(id)
 }else await focusOn(id)
}
function pickedPanel(){
 let id=pick;panel(name(sel)||'Selezione');pinAnatomy(id)
 if(segments.has(id))add('Disco e vertebre · '+segments.get(id).level,()=>focusOn(segments.get(id).near))
 put('<div class=focusName></div>');$('.focusName').textContent='● '+name(id)
 put('<div class=wrap id=actions></div>')
 if(isolated)$('#actions').append(html(sel?'Ripristina · '+name(sel):'Torna al corpo',restorePart,'on'))
 else $('#actions').append(html('Azzera',()=>{stack=[];pick='';refresh();sel?detail():close()},''),html(selectedIds().length>1?'Isola ('+selectedIds().length+')':'Isola',isolatePart,'on'))
 $('#actions').append(html('Note',()=>note(id),''))
 if(get(id)&&!ears[sel]&&!arches.includes(sel))S3.azioni(stack.includes(id)?[id,...stack.filter(x=>x!==id)]:[id])
 if(!isolated)put('<small>Tocca per aggiungere, tocca due volte per rimuovere. Tieni premuto su una parte selezionata per isolare la selezione.</small>')
 if(stack.length>1){
  let chips=document.createElement('div');chips.className='wrap';S.append(chips)
  for(let x of stack)chips.append(html(name(x),()=>{pick=x;pickedPanel()},x===id?'on':''))
 }
 if(ears[sel])return hearingPanel();if(arches.includes(sel))return dental()
 if(fdi(id))add('FDI '+fdi(id)+' · Apri arcate',()=>openTooth(id))
 if(condition){
 let affected=parts(id).some(x=>marked.includes(x)||rcu&&large.slice(-rcu).includes(x))
 put('<div class=result><b id=conditionName></b><div id=localInfo></div></div>')
 $('#conditionName').textContent=condition
 $('#localInfo').textContent=marked.length||rcu?(affected?'Parte coinvolta nell’esempio. Il rosso indica l’estensione illustrata.':'Fuori dall’area rossa di questo esempio.'):'Scheda di studio attiva'
 add('Riapri la scheda',()=>condition==='Rettocolite ulcerosa'?disease(rcu):illness(diseases().findIndex(a=>a[0]===condition)))
 }
 let a=get(id)
 if(['Stomach','Liver'].includes(id))add('Interno 3D · '+name(id),()=>lesson(id.toLowerCase()),'wide accent')
 if(a?.g==='Cute')add('Strati e cellule in 3D',()=>lesson('skin'))
 if(a?.g==='Scheletro'&&!fdi(id))add('Esempio · osso lungo e osteone',()=>lesson('bone'))
 if(a?.g==='Respiratorio')add('Dentro i polmoni',()=>lesson('copd'))
 if(a?.g==='Cuore')add('Valvole in 3D',()=>lesson('valves',Math.max(0,['Valvola mitrale','Valvola tricuspide','Valvola aortica','Valvola polmonare'].indexOf(id))))
 if(a)add('Patologie collegate',()=>library(id))
 if(text[id])put('<p>'+text[id]+'</p>')
 else if(a){put('<p id=segmentName></p>');$('#segmentName').textContent=strato(a.id)+' · '+(a.la||a.id)}

 let ids=parts(id)
 if(ids.some(x=>large.includes(x))&&condition!=='Rettocolite ulcerosa')add('Rettocolite ulcerosa',()=>disease())
 diseases().forEach(([title,target],i)=>{
 if(title!==condition&&(ids.includes(target)||target===id||target==='Intestino'&&ids.some(x=>gut.includes(x))))add(title,()=>illness(i))
 })
 add('Che cos’è questo?',()=>ask(id,'Che cos’è questo?'),'wide accent')
 if(gut.includes(id)||sets[id])gutButtons()
 add('＋ Aggiungi altri organi',()=>choose(id),'wide on')
 add('Patologie collegate',()=>library(sets[id]?'Intestino':id))
 if(!sets[id])add('Apri scheda e interno',()=>focusOn(id))
 put('<hr><small>Seleziona un’altra parte sul modello o nell’elenco.</small>')
 for(let a of members(sel))add(a.it,()=>selectPart(a.id),parts(id).includes(a.id)?'wide on':'wide')
}
function toggleCompare(id){
 let ids=parts(id);draft=ids.every(x=>draft.includes(x))?draft.filter(x=>!ids.includes(x)):[...new Set([...draft,...ids])]
 drawCompare()
}
async function applyCompare(){
 if(!draft.length)return toast('Seleziona almeno una struttura')
 compare=[...draft]
 editing=false
 if(play){play=false;Object.values(objs).forEach(o=>o.scale.setScalar(1));tools()}
 await focusOn('Rapporti')
 if(sel==='Rapporti'&&compare.some(x=>!objs[x]))toast('Alcune strutture non sono state caricate. Riprova online.',4500)
}
function choose(id){stopFlow();airwayMode=false;
 quiz='';tip.hidden=true
 draft=stack.length&&pick?[...stack]:sel==='Rapporti'?[...compare]:id&&(get(id)||sets[id]||regional[id]||['Intestino','Cuore','Encefalo'].includes(id))?parts(id):[]
 panel('Seleziona più organi');editing=true;lastTap=null
 put('<div class=multiTop><div class=row><button id=applyMulti class=accent>Mostra solo selezionati</button><button id=emptyMulti>Azzera</button></div><div class=wrap id=chosen></div><input type=search id=organ placeholder="Cerca organo, tratto o sistema" aria-label="Cerca struttura"></div><small>Spunta le voci o tocca il modello. Conferma in alto per nascondere tutto il resto.</small><div id=choices></div><hr><h3>Gruppi pronti</h3>')
 $('#applyMulti').onclick=applyCompare
 $('#emptyMulti').onclick=()=>{draft=[];$('#organ').value='';drawCompare()}
 for(let [t,ids] of [['Cuore · Polmoni · Arterie · Vene',['Cuore','Polmoni','Arterie','Vene']],['Stomaco · Duodeno · Pancreas',['Stomach','Duodenum','Pancreas']],['Vie biliari e pancreas',['Liver','Gallbladder','Bile duct','Pancreas','Pancreatic duct','Duodenum']],['Cuore e polmoni',['Cuore','Polmoni']],['Intestino e stomaco',['Stomach','Intestino']]])add(t,()=>{draft=[...new Set(ids.flatMap(parts))];return applyCompare()})
 $('#organ').oninput=drawCompare;drawCompare()
}
function units(ids){
 let left=new Set(ids),rows=[]
 for(let id of [...Object.keys(regional),'Intestino','Colon','Intestino tenue','Intestino crasso','Cuore','Polmoni','Encefalo',...Object.keys(groups)]){
  let group=parts(id)
  if(group.length>1&&group.every(x=>left.has(x))){rows.push(id);group.forEach(x=>left.delete(x))}
 }
 return [...rows,...left]
}
function drawCompare(){
 if(!editing)return
 let q=clean($('#organ').value),selected=units(draft)
 $('#chosen').replaceChildren(...selected.map(x=>html(name(x)+' ×',()=>toggleCompare(x),'on')))
 $('#applyMulti').textContent=selected.length?'Mostra solo selezionati ('+selected.length+')':'Mostra solo selezionati'
 $('#applyMulti').disabled=!draft.length
 let popular=['Cuore','Polmoni','Arterie','Vene',...Object.keys(regional),'Stomach','Duodenum','Pancreas','Liver','Gallbladder','Oesophagus','Intestino','Colon','Intestino tenue','Intestino crasso','Spleen','Kidney.r','Kidney.l','Urinary bladder','Cuore','Polmoni','Encefalo','Bile duct','Pancreatic duct',...gut]
 let choices=[...new Set([...popular,...Object.keys(sets),...Object.keys(groups),...all.map(a=>a.id)])].filter(x=>(!q||clean(name(x)+' '+x).includes(q))&&(get(x)||parts(x).length))
 $('#choices').replaceChildren(...choices.slice(0,65).map(x=>{
  let ids=parts(x),ok=ids.every(a=>draft.includes(a)),some=ids.some(a=>draft.includes(a))
  let b=html((ok?'☑  ':some?'◩  ':'☐  ')+name(x),()=>toggleCompare(x),ok?'wide on':'wide')
  b.setAttribute('aria-pressed',ok?'true':some?'mixed':'false');return b
 }))
 if(!choices.length)$('#choices').textContent='Nessun risultato'
 refresh()
}
function clean(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,' ').trim()}
const topics=[
 ['vte',3,1,'embolia polmonare|embolo'],['vte',1,0,'trombosi venosa profonda|tvp'],['apix',1,1,'apixaban|eliquis'],
 ['otitis',2,2,'otite media|versamento medio'],['otitis',1,1,'otite esterna'],['cipro',1,0,'ciprofloxacina|cetraxal'],
 ['eye',2,2,'cataratta|cristallino opaco'],['eye',3,3,'glaucoma|pressione oculare'],['timolol',1,2,'timololo|timoptol'],['eye',0,1,'cornea|iride|come funziona l occhio'],['eye',4,4,'retina|coni e bastoncelli|fotorecettori'],['eye',5,5,'muscoli oculari|muscoli estrinseci|troclea'],
 ['ear',0,0,'orecchio|come funziona l orecchio|parti dell orecchio'],['ear',1,1,'ossicini|martello|incudine|staffa|tuba di eustachio|tuba uditiva'],['ear',2,2,'coclea|chiocciola'],['ear',3,3,'organo del corti|cellule ciliate'],['ear',4,2,'canali semicircolari|equilibrio|vestibolo'],
 ['brain',1,0,'nuclei della base|talamo|putamen|nucleo caudato'],['brain',2,0,'capsula interna'],['brain',3,1,'liquor|ventricoli cerebrali|liquido cerebrospinale'],
 ['pancreas',1,0,'dotto pancreatico|wirsung|papilla duodenale'],['pancreas',2,1,'acini|enzimi pancreatici'],['pancreas',3,1,'isole di langerhans|cellule beta|cellule alfa'],
 ['general',1,2,'necrosi'],['general',2,3,'apoptosi'],['general',3,4,'infiammazione acuta|infiammazione'],['general',4,5,'cicatrice|tessuto di granulazione'],['general',5,6,'displasia|metastasi|neoplasia'],['heart',0,0,'camere cardiache|atri e ventricoli'],['heart',2,1,'conduzione cardiaca|nodo senoatriale|fascio di his|purkinje'],['heart',3,2,'pericardio|miocardio|endocardio'],['breast',0,0,'mammella|seno|ghiandola mammaria|dotti galattofori'],['breast',1,1,'produzione del latte|prolattina|ossitocina'],['breast',2,2,'linfonodo sentinella|linfonodi ascellari'],['female',0,0,'endometrio|miometrio'],['female',2,1,'ciclo ovarico|ovulazione|corpo luteo|follicolo ovarico'],['female',3,2,'cavo di douglas'],['male',0,0,'percorso degli spermatozoi|dotto deferente'],['male',1,1,'testicolo|testosterone|epididimo'],['male',2,2,'prostata'],['bladder',0,0,'trigono vescicale'],['bladder',1,0,'minzione|detrusore'],['thyroid',0,0,'tiroide|paratiroidi'],['thyroid',1,1,'follicolo tiroideo|colloide'],['larynx',0,0,'laringe|cartilagine tiroidea|cricoide'],['larynx',1,1,'corde vocali|glottide'],['larynx',2,2,'faringe|epiglottide|deglutizione'],['adrenal',0,1,'surrene|corticale del surrene|cortisolo|aldosterone'],['adrenal',1,1,'adrenalina|midollare del surrene'],['lymph',0,0,'milza|polpa rossa|polpa bianca'],['lymph',1,1,'linfonodo'],['knee',0,0,'legamenti del ginocchio|crociato'],['knee',1,0,'menisco|menischi'],['knee',2,1,'liquido sinoviale|articolazione sinoviale'],['connective',0,0,'tessuto connettivo'],['connective',2,2,'tessuto adiposo'],['connective',3,3,'cartilagine ialina|condrociti'],
 ['muscle',1,1,'sarcomero|disco z'],['muscle',2,1,'contrazione muscolare|actina|miosina'],['muscle',3,2,'tipi di muscolo|muscolo liscio|muscolo cardiaco'],
 ['renal',1,1,'glomerulo|filtrazione glomerulare|capsula di bowman'],
 ['renal',2,1,'nefrone|tubulo|ansa di henle'],['renal',3,2,'calcolo renale|calcoli renali|calcolosi|calcolo ureterale'],
 ['cycle',3,0,'ciclo cardiaco|come funziona il cuore|sistole|diastole|valvole cardiache'],['circulation',1,1,'piccola circolazione|circolo polmonare|ventricolo destro'],['circulation',2,2,'grande circolazione|circolo sistemico|ventricolo sinistro'],['circulation',3,3,'circolo coronarico|coronarie'],['neuron',1,1,'neurone|impulso nervoso|assone|dendriti'],
 ['vedo',0,1,'vedolizumab|entyvio'],['drug',1,2,'salbutamolo|albuterol'],
 ['copd',0,1,'bpco|bronchite cronica'],['copd',1,2,'enfisema'],['plaque',0,2,'aterosclerosi|ateroma|placca aterosclerotica'],
 ['mega',0,2,'megacolon|megacolon tossico'],['rcu',2,2,'pseudopolipi|pseudopolipo'],['crohn',3,2,'complicanze del crohn|complicanze puo causare il crohn|stenosi intestinale'],['crohn',3,3,'fistola nel crohn|fistola intestinale'],
 ['bowel',0,0,'parete intestinale|strati dell intestino'],['bowel',1,0,'villi intestinali|villi'],['devices',0,0,'gauge|french'],['tubes',0,2,'ordine delle provette|ordine di prelievo'],
 ['wound',0,0,'medicazione chirurgica|ferita chirurgica']
].filter(([k])=>catalog[k])
function questions(){
 return [
 ...topics.map(([k,j,i,t])=>[k,t,catalog[k][0]+' · '+catalog[k][4][j][0],catalog[k][4][j][1],i]),
 ['Intestino','prossimale e distale|distale e prossimale','Prossimale e distale','Lungo il tubo digerente, prossimale significa più vicino all’inizio del percorso, distale più vicino alla fine. Il digiuno è distale rispetto al duodeno e prossimale rispetto all’ileo.'],
 ['Colon prossimale','colon prossimale|colon destro|prossimale|colon proximal'],
 ['Colon distale','colon distale|colon sinistro|distale'],
 ['Duodenum','piloro|dopo lo stomaco|stomaco e intestino|intestino e stomaco|uscita dello stomaco|intestino entra nello stomaco|stomaco e duodeno','Piloro e duodeno','Il piloro è l’uscita dello stomaco. Lo sfintere pilorico regola il passaggio del chimo nel duodeno, il primo tratto del tenue. Nel modello è evidenziato il duodeno. Lo sfintere non è segmentato separatamente.'],
 ['Intestino','differenza tra tenue e crasso|differenza tra colon e intestino|tenue e crasso|parti dell intestino'],
 ['Intestino','crohn e rettocolite|rettocolite e crohn|crohn|chron|rcu|rettocolite|colite ulcerosa','Crohn e rettocolite ulcerosa','La rettocolite ulcerosa interessa soprattutto la mucosa del crasso e di solito si estende in modo continuo dal retto. Il Crohn può interessare segmenti separati di tutto il tubo digerente e coinvolgere l’intera parete.'],
 ...Object.keys(text).map(id=>[id,name(id)+({'Sigmoid colon':'|sigma|colon sigmoide','Hepatic flexure':'|flessura destra','Splenic flexure':'|flessura sinistra','Intestino tenue':'|tenue','Intestino crasso':'|crasso','Vermiform appendix':'|appendice','Ileocecal valve':'|valvola ileo cecale','Valvola mitrale':'|mitrale','Valvola tricuspide':'|tricuspide'}[id]||'')])]
}
function matchQuestion(q,current){
 let s=' '+clean(q)+' '
 if(/^(che cos e |cos e |cosa e |che cosa e |cosa sto vedendo |cosa sto guardando |che cosa sto guardando |a cosa serve |dove si trova )?(questo|questa|quello|quella|questa parte|questa struttura|questo organo)?$/.test(s.trim())&&current)s=' '+clean(name(current))+' '
 let best=0,result
 for(let row of questions())for(let term of row[1].split('|').map(clean))if(term.length>best&&s.includes(' '+term+' ')){best=term.length;result=row}
 return result
}
function ask(id='',q=''){
 editing=false;quiz='';tip.hidden=true;panel('Domande')
 put('<small>Risposte preparate · Disponibili anche offline</small><form class=entry><input type=search aria-label="Domanda" placeholder="Che cos’è il colon prossimale?"><button>Cerca</button></form><div id=answer></div>')
 let input=$('.entry input'),out=$('#answer')
 function run(value){
 input.value=value;out.replaceChildren()
 let row=matchQuestion(value,id)
 if(!row&&get(id)&&/quest[oa]|quell[oa]/.test(clean(value))){let a=get(id);out.textContent=name(id)+' · '+a.g+'. '+(a.la?'Nome latino · '+a.la+'. ':'')+'Per questa struttura manca una definizione specifica.';return}
 if(!row){out.textContent='Nessuna risposta specifica. Prova il nome di una struttura o scegli una domanda qui sotto.';return}
 let [key,_,title,body]=row
 let box=document.createElement('div');box.className='result'
 let h=document.createElement('b'),p=document.createElement('p');h.textContent=title||name(key);p.textContent=body||text[key];box.append(h,p);out.append(box)
 if(row.length===5&&catalog[key]){
 out.append(html('Apri la scena 3D',()=>lesson(key,row[4]),'wide accent'))
 for(let [label,href] of catalog[key][5]){let link=document.createElement('a');link.textContent=label;link.href=href;link.target='_blank';link.rel='noopener';link.style.display='block';box.append(link)}
 return
 }
 if(title==='Piloro e duodeno')out.append(html('Mostra la giunzione',async()=>{compare=['Stomach','Duodenum','Pancreas'];await focusOn('Rapporti');highlight('Duodenum')},'wide accent'))
 else if(title==='Crohn e rettocolite ulcerosa')out.append(html('Studia il Crohn',()=>illness(0)),html('Studia la rettocolite',()=>disease()))
 else out.append(html('Mostra sul modello',()=>openResult(key),'wide accent'))
 if(key.startsWith('Colon '))box.insertAdjacentHTML('beforeend','<a target="_blank" rel="noopener" href="https://www.ncbi.nlm.nih.gov/books/NBK570917/">Fonte · NCBI Bookshelf</a>')
 }
 $('.entry').onsubmit=e=>{e.preventDefault();run(input.value);input.blur()}
 if(id)add('Che cos’è questo? · '+name(id),()=>run('Che cos’è questo?'))
 put('<h3>Domande frequenti</h3>')
 for(let t of ['Che cos’è il colon prossimale?','Come funziona il cuore?','Che cos’è il megacolon tossico?','Che cos’è il nefrone?','Dove si trova il colon distale?','Che cos’è il piloro?','Che differenza c’è tra tenue e crasso?','Che cos’è l’ileo terminale?','Crohn e rettocolite, cosa cambia?','A cosa serve la valvola mitrale?'])add(t,()=>run(t))
 if(q)run(q)
}

function femaleNotes(){
 Object.assign(text,{Utero:'Organo muscolare cavo situato tra vescica e retto. Il fondo è la porzione superiore, la cervice quella inferiore.',Ovaie:'Gonadi ai lati dell’utero. Nel modello sono rappresentate separatamente dalle tube.', 'Tube uterine':'Si estendono dai corni uterini verso la regione delle ovaie.',cervix:'Porzione inferiore dell’utero, attraversata dal canale cervicale.',body_of_uterus:'Corpo dell’utero, tra fondo e segmento inferiore.',fundus_of_uterus:'Porzione superiore dell’utero al di sopra degli sbocchi tubarici.'})
}
async function silhouette(code,manifest){
 let response=await fetch('Cute'+(code==='F'?'F':'')+'.bin?v=8')
 if(!response.ok)throw Error('skin')
 let raw=new Uint8Array(await response.arrayBuffer()),b=raw[0]===31?gunzipSync(raw).buffer:raw.buffer,k=0
 let ps=[],ix=[]
 for(let [,,,n,t] of manifest.Cute){
  let base=ps.length/3,src=new Int16Array(b,k,3*n);k+=n*6
  for(let i=0;i<src.length;i+=3)ps.push(src[i]/16000,src[i+2]/16000,-src[i+1]/16000)
  for(let j of new Uint16Array(b,k,t))ix.push(base+j)
  k+=t*2
 }
 let geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(ps,3));geo.setIndex(ix);geo.computeVertexNormals()
 let obj=new T.Mesh(geo,new T.MeshStandardMaterial({color:0x608896,roughness:.9,transparent:true,opacity:.32,depthWrite:true}))
 obj.userData.ghost=true;obj.visible=false;obj.position.set((code==="F"?1:-1)*Math.min(.97,cam.aspect*.78),0,-1.15);scene.add(obj)
 return obj
}
function prepareStage(){
 let code=female?'M':'F'
 preview=(async()=>{
  let manifest=await(await fetch('data'+code+'.json?v=8')).json()
  backdrop=await silhouette(code,manifest);render();return {code,manifest}
 })().catch(()=>null)
}
function stageFrame(t){
 const {front,back,from,old,offset,outgoing,incoming}=turn
 let f=window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches?1:Math.max(0,Math.min(1,(t-turn.start)/1450))
 let ease=x=>x*x*x*(x*(x*6-15)+10),u=ease(f),arc=Math.sin(Math.PI*u)
 let track=v(offset*u,.84,0)
 let approach=ease(Math.min(1,f*1.85)),dir=from.clone().sub(old),radius=dir.length()
 controls.target.lerpVectors(old,track,approach)
 let start=new T.Spherical().setFromVector3(dir)
 start.theta=start.theta*(1-approach)+.07*offset*arc
 start.phi=start.phi*(1-approach)+Math.PI/2*approach-.018*arc
 start.radius=radius+(3.55-radius)*approach+.32*arc
 cam.position.copy(controls.target).add(dir.setFromSpherical(start));controls.update()
 front.position.set(offset,0,-1.15*(1-u));back.position.set(0,0,-1.15*u)
 front.material.opacity=.32*(1-u)*(turn.wasVisible?1:ease(Math.min(1,f*4)));back.material.opacity=.32*u*(turn.showNext?1:1-ease(Math.max(0,4*f-3)))
 front.visible=f<.94;back.visible=f>.06
 for(let [o,pos,alpha] of outgoing){
  o.position.copy(pos);o.position.z-=1.15*u;o.visible=f<.79
  o.material.opacity=alpha*(1-ease(Math.min(1,f/.79)))
 }
 for(let [o,pos,alpha] of incoming){
  o.position.copy(pos);o.position.x+=offset;o.position.z-=1.15*(1-u)
  o.visible=f>.21;o.material.opacity=alpha*ease(Math.max(0,(f-.21)/.79))
 }
 dirty=true
 if(f===1){
  for(let [o,pos] of incoming)o.position.copy(pos)
  for(let [o] of outgoing){scene.remove(o);o.material.dispose();if(!objs[o.name]||objs[o.name].geometry!==o.geometry)o.geometry.dispose()}
  cam.position.set(0,.84,3.55);controls.target.copy(center);controls.update()
  turn=null;back.position.set(-offset,0,-1.15);front.visible=false;back.visible=false;refresh()
 }
}
async function switchModel(code){
 if(switching||code===sex)return
 stopFlow();airwayMode=false;stile=null;S3.azzera();togliLesioni();refresh()
 switching=true;document.body.classList.add('changing');controls.enabled=false
 let oldSex=sex,previous=data,other
 try{
  await Promise.all(Object.values(loads))
  other=await preview
  if(!other||other.code!==code){prepareStage();other=await preview}
  if(!other)throw Error('model')
  let front=backdrop,back=await silhouette(sex,data),wanted=[...enabled]
  if(!front)throw Error('preview')
  if(!wanted.length)wanted=[...base]
  anim=null;cut=solo=editing=false;sel=pick=quiz=condition='';history=[];isolated=lastTap=lab=null;compare=[];rcu=0;marked=[];close();A.replaceChildren()
  let outgoing=[]
  for(let [id,o] of Object.entries(objs)){
   if(o.visible){
    let copy=new T.Mesh(o.geometry,o.material.clone());copy.scale.copy(o.scale);copy.material.onBeforeCompile=o.material.onBeforeCompile;copy.material.customProgramCacheKey=o.material.customProgramCacheKey;copy.name=id;copy.position.copy(o.position);copy.userData.ghost=true
    copy.material.transparent=true;copy.material.depthWrite=true;copy.material.clippingPlanes=[]
    scene.add(copy);outgoing.push([copy,o.position.clone(),o.material.opacity])
   }
   o.visible=false;o.scale.setScalar(1)
   if(['Cuore','Cute','Visceri','Digerente','Arterie','Vene','Sensi','Genitali'].includes(o.userData.g)){
    scene.remove(o);o.material.dispose();if(!outgoing.some(a=>a[0].name===id))o.geometry.dispose();delete loads[o.userData.g];delete objs[id]
   }
  }
  sex=code;female=sex==='F';data=other.manifest;indexModel()
  for(let key of [...Object.keys(extra),'Ghiandole'])delete loads[key]
  for(let a of all)if((a.g==='Sensi'||a.g===discs)&&objs[a.id]){a.baseColor=objs[a.id].userData.baseColor;a.alpha=objs[a.id].userData.alpha;objs[a.id].userData=a}
  if(female)femaleNotes();else for(let id of [...Object.keys(soloFemale),...soloFemale.Utero])delete text[id]
  wanted=wanted.filter(g=>g!=='Mammelle');if(female)wanted.push('Mammelle')
  enabled=new Set(wanted);localStorage.anatomiaSex=sex
  backdrop=back;preview=Promise.resolve({code:oldSex,manifest:previous})
  await Promise.all(wanted.map(load));refresh()
  let incoming=Object.values(objs).filter(o=>o.visible).map(o=>{o.material.transparent=true;o.material.depthWrite=true;return [o,o.position.clone(),o.material.opacity]})
  turn={front,back,wasVisible:front.visible,showNext:cam.aspect>.85,outgoing,incoming,from:cam.position.clone(),old:controls.target.clone(),offset:(oldSex==='M'?1:-1)*Math.min(.97,cam.aspect*.78),start:performance.now()}
  await new Promise(resolve=>{function wait(){if(turn)requestAnimationFrame(wait);else resolve()}wait()})
  scene.remove(front);front.material.dispose();front.geometry.dispose()
  tools();layers();refresh()
 }catch(err){console.error(err);toast('Cambio non riuscito. Verifica la connessione.',4000)}
 finally{switching=false;document.body.classList.remove('changing');controls.enabled=true;render()}
}
async function gruppo(ids,nome,col=[],ctx=[],o={}){
 ids=[...new Set(ids)].filter(get);if(!ids.length)return toast('Strutture non disponibili in questo modello')
 stopFlow();if(play){play=false;Object.values(objs).forEach(q=>q.scale.setScalar(1));tools()}
 compare=ids;tip.hidden=true;prossimo={nome,ctx:new Set(ctx),col:new Map(col),velo:o.velo};await focusOn('Rapporti')
 mutoEtichette=!!o.muto;if(o.muto)labels()
 if(o.fuoco||o.dir||ctx.length)inquadra(o.fuoco||ids.filter(x=>!ctx.includes(x)),o.dir,o.zoom)
}
function inquadra(ids,dir=[0,0,1],zoom=1.25){
 const box=new T.Box3();for(const id of ids)if(objs[id])box.expandByObject(objs[id]);if(box.isEmpty())return
 const q=box.getSize(v()),m=box.getCenter(v()),w=c.clientWidth,h=c.clientHeight,cop=S.hidden?0:mobile()?(h-S.offsetTop)/h:S.offsetWidth/w,asp=mobile()?cam.aspect/(1-Math.min(.6,cop)):cam.aspect*(1-Math.min(.5,cop))
 const largo=Math.max(q.x,q.z*Math.abs(dir[0])),alto=Math.max(q.y,largo/asp*(1))
 fly(m,Math.max(.09,alto*(zoom||1.25)/(2*Math.tan(Math.PI*cam.fov/360))*(mobile()?1/(1-Math.min(.6,cop)):1)+q.z/2),v(...dir).normalize())
}
async function soloStrati(nomi,vivo=()=>true){
 stopFlow();setSection('atlas');stile=null;S3.fineVista();togliLesioni();const era=!!sel;stack=[];pick=sel=quiz=condition='';solo=cut=editing=false;isolated=lastTap=lab=null;marked=[];rcu=0;compare=[]
 nomi=nomi.filter(g=>data[g]||extra[g]||g==='Ghiandole');enabled=new Set(nomi);for(const g of nomi)opacity[g]=1
 refresh();toast('Carico…',900);await Promise.all(nomi.map(load));if(!vivo())return
 layers();refresh();if(era)fly(center,3.55)
}
function strato(id){const a=get(id);return sense.layers.get(id)||(a.g==='Endocrine'?'Ghiandole':a.g)}
function setupControls(){
 const outside=e=>e.target!==c&&!e.target.closest?.('.viewer .paper')
 for(let event of ['gesturestart','gesturechange','gestureend','touchmove','wheel']){
  document.addEventListener(event,e=>{
   if(outside(e)&&(event.startsWith('gesture')||e.touches?.length>1||event==='wheel'&&e.ctrlKey)&&e.cancelable)e.preventDefault()
  },{passive:false,capture:true})
 }
 document.body.style.setProperty('--reading',(Number(localStorage.reading)||16)+'px')
}
function study(){
 tip.hidden=true;quiz='';panel('Studio')
 function section(label,entries,open=false){
  let d=document.createElement('details');d.open=open;d.className='course'
  let title=document.createElement('summary');title.textContent=label;d.append(title)
  for(let [t,f] of entries){let b=html(t,f);b.setAttribute('aria-label',t);d.append(b)}
  S.append(d)
 }
 add('Percorsi guidati',guided,'wide accent')
 section('Intestino · immagini e confronto',[
 ['Crohn e rettocolite in 3D',()=>lesson('crohn',1,'rcu')],
 ['Micrografie ed endoscopie',()=>specimens()],
 ['Riconosci il reperto',()=>specimens(0,'test')]],true)
 put('<small>ATLANTE E TEORIA</small>')
 section('Anatomia e istologia',[
 ['Cerca una struttura',search],['Confronta più organi',()=>choose(pick||sel)],
 ['Cuore e valvole',()=>heart()],['Intestino tenue e crasso',()=>focusOn('Intestino')],
 ...(female?[['Pelvi femminile',()=>focusOn('Pelvi femminile')]]:[]),
 ['Cute ed epiteli in 3D',()=>lesson('epi')],['Neurone in 3D',()=>lesson('neuron')],['Encefalo',()=>focusOn('Encefalo')],['Polmoni e bronchi',()=>focusOn('Respiratorio')],['Circolazione sanguigna in 3D',()=>lesson('circulation')],['Patrimonio venoso',()=>focusOn('Vene')]])
 section('Patologie',[['Tutte le schede',()=>library()],['Malattia di Crohn',()=>illness(0)],['Rettocolite ulcerosa',()=>disease()],['Crea una scheda',()=>editor(pick||sel)]])
 put('<small>LABORATORIO DI SIMULAZIONE</small>')
 section('Esplora e simula',[['Tutti i moduli',laboratory],...Object.keys(catalog).map(k=>[catalog[k][0],()=>lesson(k)])])
 put('<small>STUDIO E VALUTAZIONE</small>')
 section('Allenati',[
 ['Domande con risposte preparate',()=>ask(pick||sel)],['Riconoscimento 3D',practice],['Casi clinici',()=>clinical()],['Esercizi con provette',()=>lesson('tubes',1)],
 ['Flashcard',()=>cards()],['Progressi e ripasso',progress]],true)
 section('Strumenti',[['Note e viste salvate',notes],['Dimensione del testo',fontPanel],['Installa e condividi',install],['Fonti e limiti',()=>$('#info').click()]])
}
function fontPanel(){
 panel('Dimensione del testo')
 put('<p>Scegli la dimensione per la lettura delle schede, dei menu e degli appunti.</p>')
 for(let [n,t] of [[16,'Standard'],[18,'Grande'],[21,'Molto grande']])add(t,()=>{localStorage.reading=n;document.body.style.setProperty('--reading',n+'px');fontPanel()},(Number(localStorage.reading)||16)===n?'wide on':'wide')
 add('Torna a Studio',study)
}
function cards(pool=Object.keys(text).filter(k=>members(k).length||sets[k]),i=0){
 panel('Flashcard')
 if(!pool.length){put('<p>Nessun errore da ripassare.</p>');add('Torna a Studio',study);return}
 let id=pool[i%pool.length]
 put('<small>'+((i%pool.length)+1)+' / '+pool.length+'</small><h3 id=cardName></h3>')
 $('#cardName').textContent=name(id)
 add('Scopri la risposta',e=>{
  e.currentTarget.remove()
  let p=document.createElement('p');p.textContent=text[id];S.append(p)
  for(let [t,ok] of [['Da ripassare',false],['Ricordata',true]])add(t,()=>{record(id,ok);cards(pool,i+1)})
  add('Mostra in 3D',()=>openResult(id))
 },'wide accent');add('Torna a Studio',study)
}
function scores(){return JSON.parse(localStorage['scores'+sex]||'{}')}
function record(id,ok){
 let db=scores(),a=db[id]||{total:0,correct:0};a.total++;a.correct+=+ok;a.review=!ok;db[id]=a;localStorage['scores'+sex]=JSON.stringify(db)
}
function progress(){
 panel('Progressi')
 if(localStorage.woundExam!=null)add('Esame gesti · '+localStorage.woundExam+' / 4',()=>lesson('wound',4))
 if(localStorage.manualWound!=null)add('Gesti di medicazione · '+localStorage.manualWound+' errori nell’ultima prova',()=>lesson('wound',3))
 let pat=Object.values(JSON.parse(localStorage['anatomia.patologie.1']||'{}'));if(pat.length)add('Patologie · '+pat.length+' provate · '+pat.filter(x=>x.miss).length+' da rivedere',reviewDiseases)
 for(let d of Object.values(JSON.parse(localStorage.atlasTouch||'{}'))){
 if(catalog[d.k])add(catalog[d.k][3][d.n]+' · '+d.ok+'/'+d.total+' · '+d.miss.length+' da ripassare',()=>lesson(d.k,d.n))
 }
 let imageScores=JSON.parse(localStorage.imageScores||'{}')
 for(let [k,d] of Object.entries(imageScores))if(catalog[k])add(catalog[k][0]+' · '+d.ok+'/'+d.n+' · '+d.errors.length+' da ripassare',()=>lesson(k))
 let specimensData=Object.values(specimenStats())
 if(specimensData.length){
  put('<h3>Reperti intestinali · '+specimensData.reduce((a,v)=>a+v.correct,0)+' su '+specimensData.reduce((a,v)=>a+v.total,0)+'</h3>')
  if(specimensData.some(v=>v.review))add('Ripassa i reperti errati',()=>specimens(0,'errors'))
  add('Test sui reperti',()=>specimens(0,'test'))
 }
 let d=scores(),errors=Object.keys(d).filter(k=>d[k].review),n=Object.values(d).reduce((s,a)=>s+a.total,0),ok=Object.values(d).reduce((s,a)=>s+a.correct,0)
 put('<p>Quiz e autovalutazioni · '+(female?'Donna':'Uomo')+'</p><h3>'+ok+' su '+n+' risposte positive</h3><p>'+errors.length+' argomenti da ripassare</p>')
 let results=JSON.parse(localStorage.atlasCases||'{}'),entries=Object.values(results)
 if(entries.length){
 put('<h3>Casi clinici · '+entries.reduce((a,b)=>a+b.ok,0)+' su '+entries.reduce((a,b)=>a+b.n,0)+'</h3>')
 let retry=cases.filter(([k])=>results[k]?.review)
 if(retry.length)add('Ripassa i casi errati ('+retry.length+')',()=>clinical(retry))
 }
 for(let k of errors)add(name(k),()=>openResult(k))
 if(errors.some(k=>text[k]))add('Ripassa con le flashcard',()=>cards(errors.filter(k=>text[k])))
 add('Torna a Studio',study)
}
var practiceGroup='Intestino'
function practice(){stopFlow();airwayMode=false;
 panel('Riconoscimento 3D')
 put('<p>Seleziona un distretto, poi tocca sul modello la struttura richiesta. Le etichette saranno nascoste.</p>')
 for(let g of ['Intestino','Cuore','Digerente',...(female?['Pelvi femminile']:[]),...['Cranio e mandibola','Arti superiori e cingolo scapolare','Arti inferiori','Muscoli mimici','Spalla · muscoli','Avambraccio · flessori e pronatori','Avambraccio · estensori e supinatore','Mano · muscoli intrinseci','Ileopsoas e glutei','Gamba · tricipite surale e loggia posteriore','Gamba · loggia anteriore e peronei','Ginocchio · legamenti e menischi','Laringe','Segmenti epatici','Encefalo'].map(l=>anatomy.groups.has('Vista · '+l)?'Vista · '+l:l).filter(k=>members(k).length)])add(g.replace('Vista · ',''),async()=>{practiceGroup=g;await focusOn(g);solo=true;close();next()})
 add('Torna a Studio',study)
}
function terms(t){
 return clean(t).replace(/\b(destro|destra|right|dx)\b/g,'dx').replace(/\b(sinistro|sinistra|left|sx)\b/g,'sx').replace(/\bchron\b/g,'crohn').split(' ').filter(x=>x.length>1)
}
function nearWord(a,b){
 if(a.length<4||Math.abs(a.length-b.length)>1)return false
 let i=0;while(i<a.length&&a[i]===b[i])i++
 return a.slice(i+1)===b.slice(i+1)||a.slice(i)===b.slice(i+1)||a.slice(i+1)===b.slice(i)||a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2)
}
function search(){
 panel('Cerca')
 put('<input type=search id=q placeholder="Struttura, patologia, tessuto…" aria-label="Cerca nel catalogo"><div id=res></div>')
 {const b=document.createElement('div');b.className='cercaBox';b.innerHTML=icon('search');$('#q').before(b);b.append($('#q'));icons()}
 let q=$('#q'),res=$('#res'),index=[]
 const aliases={Encefalo:'cervello brain',Cuore:'heart cardiaco',Polmoni:'polmone lungs',Cute:'pelle skin',Utero:'uterus',cervix:'collo uterino cervice',Ovaie:'ovaio ovaries','Tube uterine':'tube di falloppio salpingi','Sigmoid colon':'sigma',Caecum:'cieco',Stomach:'gastrico stomach stomaco',Intestino:'bowel intestine',Colon:'colon', 'Colon prossimale':'colon destro','Colon distale':'colon sinistro', 'Urinary bladder':'vescica urinaria'}
 function item(title,alias,group,fn){index.push({title,group,fn,words:terms(title+' '+alias)})}
 for(let id of ['Intestino','Colon','Polmoni',...Object.keys(regional),...Object.keys(sets).filter(x=>x!=='Colon'),...Object.keys(groups),...all.map(a=>a.id)]){
  let a=get(id)
  if(fdi(id)){item('FDI '+fdi(id)+' · '+name(id),'dente denti '+id+' '+a.la+' '+name(id).replace('mediale','centrale'),'Arcate dentarie',()=>openTooth(id));continue}
  item(name(id),[id,a?.la||'',aliases[id]||'',id.endsWith('.l')?'sx':id.endsWith('.r')?'dx':''].join(' '),a?strato(id):'Atlante',()=>id==='Polmoni'?(draft=parts(id),applyCompare()):openResult(id))
 }
 for(let [t,k,n] of [['Epidermide','skin',1],['Osteone','bone',1],['Lobulo epatico','liver',1],['Parete gastrica','stomach',1],['CVP','access',0],['Conduzione cardiaca','heart',1],['Alveoli mammari','breast',1],['Linfonodi ascellari e drenaggio mammario','breast',2],['Ovaio e follicoli','female',1],['Pelvi femminile in sezione sagittale','female',2],['Pelvi maschile in sezione sagittale','male',0],['Testicolo ed epididimo in sezione','male',1],['Corde vocali dall’alto','larynx',1],['Naso, bocca e gola in sezione','larynx',2],['Linfonodo','lymph',1],['Articolazione sinoviale','knee',1],['Coclea','ear',2],['Organo del Corti','ear',3],['Retina · strati','eye',4],['Muscoli oculari','eye',5],['Ventricoli cerebrali e liquor','brain',1],['Isole di Langerhans','pancreas',1],['Sarcomero','muscle',1],['PICC','access',1],['Midline','access',2],['CVC','access',3]])item(t,catalog[k][0],'Dettaglio 3D',()=>lesson(k,n))
 for(let [key,view] of anatomy.groups)item(view.label,view.area.title,'Vista 3D',()=>focusOn(key))
 item('Torrente circolatorio','circolo circolazione sanguigna flusso sangue cuore vasi ossigeno','Sistemi anatomici',()=>startFlow())
 for(let entry of archivio)item(entry[0],entry[7]+' '+entry[1]+' '+name(entry[2]),'Patologia',()=>recordPage(entry))
 for(let [k,[t,id,alias,states]] of Object.entries(catalog))item(t,alias+' '+states.join(' '),'Laboratorio',()=>lesson(k,({mega:2,copd:2,crohn:1,rcu:1,plaque:2,fat:1})[k]||0))
 slides.forEach(([file,t],i)=>item(t,'reperto '+(file.includes('endoscopy')?'endoscopia colonscopia':'micrografia istologia biopsia'),'Immagine reale',()=>specimens(i)))
 for(const [t,k,f] of [['Strumenti 3D','nascondi sfuma colora etichetta sfondo',()=>S3.apri()],['Dissezione a strati','muscoli profondi superficiali strati',()=>S3.dissezione()],['Albero anatomico','gerarchia sistemi elenco',()=>S3.albero()],['Origini e inserzioni dei muscoli','origine inserzione muscolo ossa',()=>S3.mappaIns()],['Percorsi nel corpo','tunnel carpale cuffia rotatori ginocchio nervo ischiatico sciatico respiro laringe midollo peritoneo tour',()=>S3.percorsi()]])item(t,k,'Strumenti',f)
 item('Crohn e rettocolite in 3D','confronto pareti intestinali','Confronto',()=>lesson('crohn',1,'rcu'))
 item('Riconosci il reperto','quiz istologia test visivo','Studio',()=>specimens(0,'test'))
 item('Rettocolite ulcerosa','rcu colite ulcerosa ulcerative colitis','Patologia',()=>disease())
 diseases().forEach(([t],i)=>item(t,i?'':'morbo di crohn chron','Patologia',()=>illness(i)))
 item('Pressione arteriosa','korotkoff sistolica diastolica','Ascolto',auscultate)
 item('Embolia polmonare','TEP EP embolo','Patologia 3D',()=>lesson('vte',3))
 item('Trombosi venosa profonda','TVP DVT','Patologia 3D',()=>lesson('vte',1))
 item('Otite media con effusione','versamento timpano','Patologia 3D',()=>lesson('otitis',2))
 item('Otite esterna','orecchio','Patologia 3D',()=>lesson('otitis',1))
 item('Cataratta','cristallino opaco','Patologia 3D',()=>lesson('eye',2))
 item('Glaucoma','pressione oculare deflusso ridotto','Patologia 3D',()=>lesson('eye',3))
 item('Ripasso delle patologie','quiz malattie definizioni', 'Esercizi',reviewDiseases)
 item('Neurone','dendriti soma assone mielina sinapsi','Modello 3D',()=>lesson('neuron'))
 for(let [t,f] of [['Percorsi guidati',guided],['Casi clinici',()=>clinical()],['Flashcard',()=>cards()],['Quiz anatomico',practice],['Appunti',notes],['Ripasso degli errori',progress]])item(t,'','Studio',f)
 q.oninput=()=>{
  let words=terms(q.value);res.replaceChildren()
  if(!words.length){
   if(document.body.dataset.area){griglia(res,P.sfoglia(),'larga');res.append(html('Fai una domanda',()=>ask(pick||sel),'wide'));icons();return}
   res.append(html('Torrente circolatorio',()=>startFlow()))
   res.append(html('Fai una domanda',()=>ask(pick||sel),'wide accent'))
   for(let id of ['Intestino','Cuore','Encefalo',...Object.keys(regional),'Vene','Arterie'])res.append(html(id,()=>openResult(id)))
   return
  }
  let results=[]
  for(let entry of index){
   let score=0,approx=false
   for(let x of words){
    if(entry.words.includes(x))score+=10
    else if(x!=='dx'&&x!=='sx'&&entry.words.some(y=>y.startsWith(x)))score+=6
    else if(entry.words.some(y=>nearWord(x,y))){score++;approx=true}
    else{score=0;break}
   }
   if(score)results.push({...entry,approx,score:score+(clean(entry.title)===clean(q.value)?20:clean(entry.title.replace(/ · (sx|dx)$/,''))===clean(q.value)?15:0)})
  }
  results.sort((a,b)=>b.score-a.score)
  if(!results.length)res.textContent='Nessuna corrispondenza nel catalogo attuale. Modello specifico non disponibile.'
  for(let a of results.slice(0,65)){
   let b=html(a.title,a.fn,'wide resultRow'),small=document.createElement('small');small.textContent=(a.approx?'Forse cercavi · ':'')+a.group;b.append(small);res.append(b)
  }
  res.append(html('Cerca tra le domande',()=>ask(pick||sel,q.value)))
 }
 q.oninput();if(!mobile())q.focus()
}

