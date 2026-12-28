const types=['medial incisor','lateral incisor','canine','first premolar','second premolar','first molar tooth','second molar tooth']
export const arches=['Arcate dentarie','Arcata superiore','Arcata inferiore']
export function fdi(id){
 const match=/^(Upper|Lower) (.+)\.([rl])$/.exec(id)
 if(!match)return 0
 const rank=types.indexOf(match[2])+1
 if(!rank)return 0
 return (match[1]==='Upper'?(match[3]==='r'?10:20):(match[3]==='r'?40:30))+rank
}
export function archIds(data){
 let ids=data.filter(a=>fdi(a.id)).map(a=>a.id)
 return Object.fromEntries(arches.map((k,i)=>[k,ids.filter(id=>!i||(i===1)===(fdi(id)<30))]))
}
export function dentalPanel({sel,pick,put,add,html,focusOn,members,name,select,practice,angle,root}){
 let key=arches.includes(sel)?sel:arches[0]
 if(!arches.includes(sel))return add('Apri le arcate dentarie',()=>focusOn(key),'wide accent')
 let tab=root.ownerDocument.createElement('div');tab.className='wrap';root.append(tab)
 for(let [i,label] of ['Entrambe','Superiore','Inferiore'].entries())tab.append(html(label,()=>focusOn(arches[i]),key===arches[i]?'on':''))
 if(pick)put('<h3>FDI '+fdi(pick)+' · '+name(pick)+'</h3>')
 put('<p>Prima riga a destra del paziente, seconda a sinistra. Tocca un numero per evidenziare il dente.</p>')
 let codes=new Map(members(key).map(a=>[fdi(a.id),a.id]))
 for(let pair of [[1,2],[4,3]]){
  if(!codes.has(pair[0]*10+1))continue
  let label=root.ownerDocument.createElement("small");label.textContent=pair[0]===1?"SUPERIORE · DX poi SX":"INFERIORE · DX poi SX";root.append(label)
  let row=root.ownerDocument.createElement('div')
  row.style.cssText='display:grid;grid-template-columns:repeat(7,1fr);gap:3px;margin:9px 0'
  root.append(row)
  for(let q of pair)for(let j=1;j<=7;j++){
   let number=q*10+([1,4].includes(q)?8-j:j),id=codes.get(number)
   if(!id)continue
   let b=html(String(number),()=>select(id),pick===id?'on':'')
   b.style.cssText='padding:0;min-width:0;margin:0;height:40px;display:grid;place-items:center'
   b.ariaLabel='FDI '+number+' · '+name(id);row.append(b)
  }
 }
 if(key!==arches[0])add('Vista occlusale',()=>angle(key===arches[1]?-1:1))
 add('Vista frontale',()=>angle(0))
 add('Riconosci i denti in 3D',()=>practice(key),'wide accent')
 put('<details><summary>Numerazione FDI e fonti</summary><p>La prima cifra identifica il quadrante permanente. 1 indica il superiore destro, 2 il superiore sinistro, 3 l’inferiore sinistro e 4 l’inferiore destro. La seconda cifra conta dal centro verso il fondo, da 1 a 8.</p><p>Il modello contiene 28 denti. I terzi molari 18, 28, 38 e 48 non sono disponibili in 3D.</p><a target="_blank" rel="noopener" href="https://www.ada.org/-/media/project/ada-organization/ada/ada-org/files/publications/cdt/universal_tooth_designation_system_valueset_2.pdf">American Dental Association · Universal Tooth Designation System, tabella ISO 3950 · luglio 2024</a><p>Consultata il 21 dicembre 2026. Geometrie dell’atlante, senza validazione odontoiatrica indipendente.</p></details>')
}

