// percorsi.js • Atlante 3D v9
const tracks = {
  complicanze:['Diabete · retina, rene e nervi',[['retinaD',0],['retinaD',1],['retinaD',2],['retinaD',3],['kidneyD',0],['kidneyD',1],['kidneyD',2],['nerveD',0],['nerveD',1],['nerveD',2]]],
  metabolismo:['Dal pancreas al muscolo',[['diabetes',0],['diabetes',1],['diabetes',2],['diabetes',3],['fat',1],['fat',2]]],
  trombosi:['Dalla TVP all’embolia polmonare',[['vte',0],['vte',1],['vte',2],['vte',3],['apix',0],['apix',1],['apix',2],['vteCare',0]]],
  orecchio:['Orecchio, otiti e via auricolare',[['otitis',0],['otitis',1],['otitis',2],['cipro',0],['cipro',1],['cipro',2],['otic',0]]],
  occhio:['Occhio, glaucoma e instillazione',[['eye',0],['eye',1],['eye',2],['eye',3],['timolol',0],['timolol',1],['timolol',2],['drops',0]]],
  intestino: ['Intestino e malattie infiammatorie', [
    ['bowel',0], ['bowel',1], ['crohn',1], ['crohn',2],
    ['crohn',3], ['crohn',4], ['rcu',1], ['rcu',2], ['rcu',3], ['mega',2], ['vedo',0], ['vedo',1]
  ]],
  respiro: ['Bronchi, alveoli e BPCO', [
    ['copd',0], ['copd',1], ['copd',2], ['drug',0], ['drug',1], ['drug',2]
  ]],
  rene: ['Rene e calcolosi', [['renal',0],['renal',1],['renal',2]]],
  cuore: ['Cuore e valvole', [['cycle',0],['cycle',1],['cycle',2],['cycle',3],['cycle',4]]],
  arterie: ['Parete arteriosa e flusso', [
    ['plaque',0], ['plaque',1], ['plaque',2], ['plaque',3]
  ]]
}

export function percorso(id,catalog,cases,storage){
  const title=tracks[id][0],stops=tracks[id][1].filter(([k])=>catalog[k])
  const bank=cases.filter(([key])=>stops.some(([k])=>k===key))
  const valid=([k,i])=>Boolean(catalog[k]?.[3]?.[i])
  if(!stops.every(valid)||!bank.length||!bank.every(valid))
    throw Error('Contenuti da riallineare')
  const key='anatomia.percorsi.3.'+id
  const fresh=()=>({mode:'scene',i:0,deck:bank.map((_,j)=>j),answers:[],errors:[],attempts:0})
  let s=fresh(),saved=false
  try{
    const a=JSON.parse(storage.getItem(key))
    const ok=j=>Number.isInteger(j)&&j>=0&&j<bank.length
    if(a&&['scene','quiz','end'].includes(a.mode)&&Array.isArray(a.deck)&&a.deck.length&&a.deck.every(ok)
      &&Array.isArray(a.answers)&&a.answers.length<=a.deck.length&&Number.isInteger(a.i)
      &&a.i>=0&&a.i<stops.length&&Array.isArray(a.errors)&&a.errors.every(ok)
      &&a.answers.every((v,j)=>Number.isInteger(v)&&v>=0&&v<bank[a.deck[j]][3].length)
      &&(a.mode==='end')===(a.answers.length===a.deck.length)) s=a
    saved=true
  }catch{}
  function save(){
    try{storage.setItem(key,JSON.stringify(s));saved=true}catch{saved=false}
  }
  function state(){
    const n=s.answers.length
    let question=bank[s.deck[n]], score=0
    s.answers.forEach((v,j)=>{if(v===bank[s.deck[j]][4])score++})
    return {...JSON.parse(JSON.stringify(s)),saved,score,title,question,stops,bank}
  }
  function move(action,value){
    const n=s.answers.length
    if(action==='reset')s=fresh()
    else if(action==='review'&&s.mode==='end'&&s.errors.length){
      s.deck=s.errors.slice()
      s.errors=[];s.answers=[];s.mode='quiz'
    }else if(action==='next'&&s.mode==='scene'){
      if(s.i===stops.length-1)s.mode='quiz'
      else s.i++
    }else if(action==='prev'&&s.mode==='scene'&&s.i>0)s.i--
    else if(action==='answer'&&s.mode==='quiz'&&value?.index===n&&value.attempt===s.attempts){
      const item=bank[s.deck[n]]
      if(!Number.isInteger(value.choice)||value.choice<0||value.choice>=item[3].length)return state()
      if(value.choice!==item[4])s.errors.push(s.deck[n])
      s.answers.push(value.choice)
      if(s.answers.length===s.deck.length){s.mode='end';s.attempts++}
    }else return state()
    save();return state()
  }
  return {state,move}
}

export function apriPercorsi({S,panel,add,catalog,cases,lesson,study}){
  let storage
  try{storage=window.localStorage}catch{}
  const say=(text,tag='p')=>{
    const node=document.createElement(tag)
    node.textContent=text;S.append(node)
  }
  function home(){
    panel('Percorsi')
    for(const id of Object.keys(tracks)){
      try{
        const path=percorso(id,catalog,cases,storage),s=path.state()
        const label=s.mode==='scene'?'Tappa '+(s.i+1)+' di '+s.stops.length:
          s.mode==='end'?'Risultati · '+s.errors.length+' da ripassare':'Riprendi il test'
        add(s.title+' · '+label,()=>draw(path))
      }catch{say(tracks[id][0]+' · contenuti da riallineare')}
    }
    add('Torna a Studio',study)
  }
  function draw(path){
    const s=path.state()
    panel(s.title)
    const advance=(a,v)=>{path.move(a,v);draw(path)}
    if(!s.saved)say('Salvataggio locale non disponibile. I progressi possono andare persi.')
    if(s.mode==='scene'){
      const [k,i]=s.stops[s.i],item=catalog[k]
      say('TAPPA '+(s.i+1)+' / '+s.stops.length,'small')
      say(item[0]+' · '+item[3][i],'h3')
      const previous=s.stops[s.i-1]
      say(previous?.[0]===k?'Confronta le due scene. Quali differenze osservi nella forma o nel movimento?':'Ruota il modello e identifica le parti selezionabili. Consulta le fonti della scheda.')
      add('Apri scena 3D',()=>lesson(k,i),'wide accent')
      if(previous)add('Rivedi la scena precedente',()=>lesson(...previous))
      add(s.i===s.stops.length-1?'Inizia il test':'Prosegui',()=>advance('next'))
      if(s.i)add('Tappa precedente',()=>advance('prev'))
    }else if(s.mode==='quiz'){
      const index=s.answers.length
      say('CASO SIMULATO '+(index+1)+' / '+s.deck.length,'small')
      say(s.question[2])
      s.question[3].forEach((choice,j)=>add(choice,()=>advance('answer',{choice:j,index,attempt:s.attempts})))
    }else{
      say('Risposte corrette · '+s.score+' su '+s.deck.length,'h3')
      if(s.errors.length)add('Ripassa solo gli errori',()=>advance('review'),'wide accent')
      s.deck.forEach((j,i)=>{
        const [k,stage,q,options,right,why]=s.bank[j]
        const row=document.createElement('details'),head=document.createElement('summary')
        head.textContent=(right===s.answers[i]?'Corretto':'Da ripassare')+' · '+(i+1)
        row.append(head)
        for(const t of [q,'Hai scelto '+options[s.answers[i]],'Risposta corretta · '+options[right],why]){
          const p=document.createElement('p');p.textContent=t;row.append(p)
        }
        const b=document.createElement('button')
        b.className='wide';b.textContent='Rivedi in 3D e consulta le fonti'
        b.onclick=()=>lesson(k,stage);row.append(b);S.append(row)
      })
      add('Ricomincia il percorso',()=>advance('reset'))
    }
    add('Tutti i percorsi',home)
    S.scrollTop=0
  }
  home()
}

