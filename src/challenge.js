export const targets={
 retinaD:[['Disco ottico','Macula','Retina'],['Microaneurisma','Emorragia intraretinica','Disco ottico'],['Essudati duri','Edema maculare','Disco ottico'],['Neovasi','Emorragia intraretinica','Macula']],
 kidneyD:[['Eritrocita','Membrana basale glomerulare','Pedicelli','Podocita'],['Endotelio fenestrato','Membrana basale glomerulare','Podocita'],['Pedicelli appiattiti','Podocita','Membrana basale glomerulare']],
 nerveD:[['Derma','Epidermide','Plesso subepidermico','Terminazioni intraepidermiche']],
 diabetes:[['Fibra muscolare','Circolo sanguigno','Cellula beta','Trasportatore GLUT4','Nucleo della cellula beta']],
 incisor:[['Smalto','Dentina','Polpa','Gengiva','Osso alveolare']],
 plaque:[['Media','Avventizia','Intima'],['Media','Accumulo lipidico','Avventizia'],['Nucleo lipidico','Cappuccio fibroso','Media'],['Trombo','Nucleo lipidico','Media'],['Trombo','Nucleo lipidico','Media']],
 vte:[['Vena profonda','Flusso venoso'],['Trombo aderente','Vena profonda','Flusso venoso'],['Frammento mobile','Trombo aderente','Vena profonda'],['Embolo','Ramo pervio','Arteria polmonare']],
 apix:[['Fattore Xa','Sito attivo','Apixaban']],
 valves:[['Lembo anteriore','Lembo posteriore','Parete del ventricolo sinistro','Anello mitralico','Papillare anterolaterale'],['Lembo settale','Parete del ventricolo destro','Anello tricuspidale','Papillare anteriore'],['Cuspide coronarica destra','Cuspide coronarica sinistra','Cuspide non coronarica','Radice aortica'],['Cuspide anteriore','Cuspide destra','Cuspide sinistra','Tronco polmonare']],
 renal:[['Uretere','Piramidi midollari','Corticale renale','Pelvi renale'],['Arteriola afferente','Tubulo prossimale','Ansa di Henle','Dotto collettore','Tubulo distale'],['Calcolo ureterale','Pelvi renale','Uretere','Piramidi midollari']],
 neuron:[['Soma','Nucleo','Dendriti','Assone','Bottone sinaptico'],['Soma','Dendriti','Assone','Terminazioni assoniche'],['Guaina mielinica','Nodo di Ranvier','Nucleo','Dendriti','Bottone sinaptico']],
 ear:[['Padiglione auricolare','Condotto uditivo esterno','Coclea','Canale semicircolare superiore','Tuba uditiva (di Eustachio)','Nervo cocleare'],['Martello','Incudine','Staffa','Membrana timpanica'],['Coclea','Vestibolo','Canale semicircolare superiore','Canale semicircolare laterale','Nervo cocleare'],['Membrana tettoria','Cellula ciliata interna','Cellula ciliata esterna','Membrana basilare','Legamento spirale']],
 brain:[['Corteccia cerebrale','Sostanza bianca','Corpo calloso','Talamo','Putamen','Globo pallido','Ippocampo','Ponte'],['Ventricolo laterale','Terzo ventricolo','Quarto ventricolo']],
 pancreas:[['Dotto pancreatico principale','Coledoco','Duodeno','Arteria splenica'],['Cellule acinose','Cellule beta','Cellule alfa','Cellule delta','Capillare fenestrato']],
 muscle:[['Tendine','Epimisio','Fascicolo muscolare','Sarcolemma','Miofibrilla'],['Disco Z','Miosina · filamento spesso','Actina · filamento sottile','Titina'],['Muscolo scheletrico','Muscolo cardiaco','Muscolo liscio','Disco intercalare']],
 eye:[['Cornea','Iride','Cristallino','Nervo ottico','Retina','Sclera','Corpo ciliare'],,,,['Coni','Bastoncelli','Cellule bipolari','Cellule gangliari','Epitelio pigmentato','Coroide'],['Muscolo retto superiore','Muscolo retto laterale','Muscolo retto inferiore','Muscolo obliquo superiore','Muscolo obliquo inferiore','Cornea']],
 timolol:[['Cornea','Cristallino','Processi ciliari','Iride','Trabecolato']],
 mega:[['Cieco','Colon ascendente','Flessura destra','Colon trasverso','Flessura sinistra','Colon discendente','Colon sigmoideo','Retto']],
 skin:[['Fusto del pelo','Ghiandola sudoripara eccrina','Ghiandola sebacea','Lobuli adiposi','Muscolo erettore del pelo','Derma reticolare'],['Strato corneo','Strato spinoso','Melanocita','Strato basale','Strato granuloso']],
 bone:[['Midollo giallo','Cartilagine articolare','Trabecole di osso spugnoso','Arteria nutritizia','Periostio'],['Lamelle concentriche','Osteociti','Venula','Arteriola','Fibra nervosa']],
 stomach:[['Fondo gastrico','Esofago','Duodeno','Antro pilorico','Corpo gastrico','Cardias'],['Muscoli obliqui','Sottomucosa','Muscoli circolari','Sierosa','Ghiandole gastriche','Muscoli longitudinali']],
 liver:[['Colecisti','Vena cava inferiore','Vena porta','Arteria epatica','Coledoco'],['Vena centrale','Ramo portale','Ramo arterioso','Epatociti','Sinusoidi epatici']],
 access:[['Raccordo esterno · schema','Indicatore della punta','Vena cava superiore','Giugulare interna destra','Vena basilica destra']]
}
export function stats(){return JSON.parse(localStorage.atlasTouch||'{}')}
export function touchChallenge({k,n,objects,el,button,actions,feed,update,render,rail}){
 const group=k+'-'+n, pool=targets[k][n]||targets[k][0]
 let list,score,index,accept=false,original=new Map(objects.map(m=>[m,m.material.emissive.clone()]))
 const paint=label=>{
  for(let m of objects){
   m.visible=true
   if(m.name===label)m.material.emissive.setHex(0x10aa96)
   else m.material.emissive.copy(original.get(m))
  }
  render()
 }
 function begin(retry){
  let db=stats()
  list=pool.filter(x=>!retry||db[group]?.miss.includes(x))
  for(let i=list.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[list[i],list[j]]=[list[j],list[i]]}
  score=index=0
  next()
 }
 function next(){
  actions.replaceChildren();feed.replaceChildren();rail.scrollTop=0;paint('')
  if(index===list.length){
   el(actions,'h3','Risultato · '+score+' su '+index)
   let errors=stats()[group].miss
   feed.textContent=errors.length?'Da ripassare · '+errors.join(', '):'Hai riconosciuto tutte le strutture di questa vista.'
   if(errors.length)button(actions,'Ripassa errori',()=>begin(true),true)
   button(actions,'Nuova prova',()=>begin(false));button(actions,'Esplora',update)
   return
  }
  accept=true
  el(actions,'small','RICONOSCIMENTO 3D · '+(index+1)+' / '+list.length)
  el(actions,'h3','Tocca sul modello · '+list[index])
  feed.textContent='Ruota o ingrandisci la sezione prima di toccare la struttura.'
  button(actions,'Mostra la soluzione',()=>answer(''))
  button(actions,'Esci dalla prova',update)
 }
 function answer(name){
  if(!accept)return
  accept=false
  let correct=list[index],ok=correct===name
  score+=Number(ok);paint(correct)
  let db=stats(),d=db[group]||{k,n,ok:0,total:0,miss:[]}
  d.total++;d.ok+=Number(ok);d.miss=d.miss.filter(x=>x!==correct)
  if(!ok)d.miss.push(correct)
  db[group]=d;localStorage.atlasTouch=JSON.stringify(db)
  feed.textContent=(ok?'Corretto. ':name?'Hai indicato '+name+'. ':'')+'In verde · '+correct+'.'
  actions.replaceChildren()
  button(actions,++index===list.length?'Risultato':'Successiva',next,true)
  button(actions,'Isola la risposta',()=>{for(let m of objects)m.visible=m.name===correct;render()})
  button(actions,'Contesto',()=>paint(correct))
  button(actions,'Esci',update)
 }
 begin(false)
 return answer
}

