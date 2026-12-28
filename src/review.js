// Recognition of definitions from the study archive. Distractors are other titles.
const shuffle=items=>{
 let a=[...items]
 for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a
}
export function archiveQuiz({entries,root,panel,put,add,html,read,storage}){
 const key='anatomia.patologie.1',stats=JSON.parse(storage.getItem(key)||'{}')
 const doc=root.ownerDocument
 let system='',mode=0,deck=[],i=0,right=0,miss=[]
 const pool=()=>entries.filter(r=>!system||r[1]===system)
 function start(){
  panel('Ripasso delle patologie')
  put('<p>Riconosci la definizione della scheda. Esercizio di terminologia, senza diagnosi clinica.</p>')
  function menu(label,items,selected,change){
   let box=doc.createElement('label'),select=doc.createElement('select')
   box.textContent=label;box.style.display='block';box.append(select);root.append(box)
   for(let [value,title] of items){let o=doc.createElement('option');o.textContent=title;o.value=value;select.append(o)}
   select.value=selected;select.onchange=()=>{change(select.value);start()}
  }
  menu('Apparato',[['','Tutti'],...[...new Set(entries.map(r=>r[1]))].map(x=>[x,x])],system,x=>system=x)
  menu('Modalità',[[0,'Scelta multipla'],[1,'Distrattori dello stesso apparato'],[2,'Risposta libera con autovalutazione']],mode,x=>mode=+x)
  let a=pool(),errors=a.filter(r=>stats[r[0]]?.miss)
  put('<p>'+a.length+' schede · '+a.filter(r=>stats[r[0]]?.n).length+' provate · '+errors.length+' da ripassare</p>')
  add('Inizia · '+Math.min(10,a.length)+' domande',()=>begin(a),'wide accent')
  if(errors.length)add('Ripassa gli errori',()=>begin(errors),'wide on')
 }
 function begin(a){deck=shuffle(a).slice(0,10);i=right=0;miss=[];question()}
 function question(){
  panel('Patologie · '+(i+1)+' / '+deck.length)
  let row=deck[i],title=row[0]
  put('<small>QUALE SCHEDA DESCRIVE?</small><p>'+row[3]+'</p>')
  let group=doc.createElement('div');root.append(group)
  let options=entries.filter(a=>a[0]!==title&&(mode!==1||a[1]===row[1]))
  if(mode===2||!options.length){
   let field=doc.createElement('input');field.placeholder='La tua risposta';field.ariaLabel=field.placeholder
   group.append(field,html('Scopri la risposta',()=>{
    group.replaceChildren();let value=doc.createElement('p');value.textContent='Hai scritto “'+field.value+'”. Risposta della scheda · '+title
    group.append(value,html('Ricordata',()=>score(true)),html('Da rivedere',()=>score(false)))
   }))
  }else for(let choice of shuffle([row,...shuffle(options).slice(0,3)]))group.append(html(choice[0],()=>score(choice===row)))
  let exit=html('Interrompi',start);root.append(exit)
  function score(ok){
   exit.remove();group.remove()
   let d=stats[title]||{n:0,correct:0};d.n++;d.correct+=Number(ok);d.miss=!ok;stats[title]=d
   storage.setItem(key,JSON.stringify(stats))
   if(ok)right++;else miss.push(row)
   put('<h3>'+(ok?'Corretto':'Da ripassare')+' · '+title+'</h3><p>'+row[4]+'</p><p><a rel="noopener" target="_blank" href="'+row[6]+'">'+row[5]+'</a></p>')
   add(i+1===deck.length?'Risultato':'Successiva',()=>++i===deck.length?result():question(),'wide accent')
  }
 }
 function result(){
  panel('Risultato · '+right+' / '+deck.length)
  if(miss.length){
   add('Riprova queste schede',()=>begin(miss),'wide accent')
   put('<p>Apri una scheda da ripassare</p>')
   for(let row of miss)add(row[0],()=>read(row))
  }else put('<p>Hai riconosciuto tutte le definizioni della sessione.</p>')
  add('Nuova sessione',start)
 }
 start()
}

