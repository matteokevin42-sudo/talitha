import * as T from 'three'
const nid=['NIH · NIDCD · How Do We Hear?','https://www.nidcd.nih.gov/health/how-do-we-hear']
const eff=['NIH · NIDCD · Ear Infections in Children','https://www.nidcd.nih.gov/health/ear-infections-children']
const cdc=['CDC · Preventing Swimmer’s Ear','https://www.cdc.gov/healthy-swimming/prevention/preventing-swimmers-ear.html']
const smpc=['Cetraxal 2 mg/ml · SmPC britannico · emc, 2018 · §§ 4 e 5','https://www.medicines.org.uk/emc/product/8847/smpc']
const chain=['Malleus','Incus','Stapes'],inner=['Cochlea','Vestibule','Vestibulocochlear nerve (VIII)','Vestibular nerve']
const outer=['Helix','Antihelix','Tragus','Antitragus','Lobule of auricle','Concha of auricle','Crura of antihelix','Auricular tubercle','Apex of auricle','Anterior notch of auricle','Posterior auricular groove']
export const ears={}
for(let [side,end] of [['destro','.r'],['sinistro','.l']]){
 for(let [key,ids] of [['Orecchio',chain.concat(inner)],['Ossicini',chain],['Padiglione',outer]]){
  ears[key+' '+(key==='Ossicini'?side.slice(0,-1)+'i':side)]=ids.map(x=>x+end)
 }
}
export function earPanel({sel,add,put,focusOn,practice,highlight,members,pick}){
 let right=sel.endsWith('o')?sel.endsWith('destro'):sel.endsWith('destri'),keys=Object.keys(ears),i=keys.indexOf(sel)
 put('<p>'+['Dalla catena degli ossicini alla coclea e al nervo vestibolococleare. Modello parziale. Il timpano è visibile nello schema separato.','Segui le vibrazioni dal martello all’incudine e poi alla staffa.','Il padiglione raccoglie il suono e lo convoglia verso il condotto. Qui esplori i rilievi della superficie.'][i%3]+'</p>')
 add('Cambia lato · '+(right?'sinistra':'destra'),()=>focusOn(keys[right?i+3:i-3]))
 for(let j of right?[0,1,2]:[3,4,5])if(j!==i&&members(keys[j]).length)add(keys[j],()=>focusOn(keys[j]))
 if(!members(keys[2]).length)put('<small>Il padiglione è suddiviso in regioni solo nel modello Uomo.</small>')
 add('Riconosci in 3D',()=>practice(sel),'wide accent')
 for(let a of members(sel).sort((a,b)=>ears[sel].indexOf(a.id)-ears[sel].indexOf(b.id)))add(a.it,()=>highlight(a.id),pick===a.id?'wide on':'wide')
 put('<p><a target="_blank" href="'+nid[1]+'">'+nid[0]+'</a> · 21 dicembre 2026</p>')
}
export const hearing={
 otitis:['Condotto e timpano',null,'udito orecchio otite media effusione versamento otite esterna timpano',['Riferimento','Otite esterna','Versamento medio'],[
 ['Orientamento','Dall’alto verso il basso trovi il condotto aperto longitudinalmente, il timpano e parte dell’orecchio medio. La membrana vibra in risposta al suono e trasmette il movimento al martello.'],
 ['Otite esterna','Esempio batterico con gonfiore e arrossamento del condotto. Sono possibili dolore alla trazione del padiglione, prurito e secrezioni.'],
 ['Otite media con effusione','Il liquido si raccoglie dietro il timpano. Può persistere dopo un’infezione e interferire con l’udito. L’effusione da sola non dimostra infezione acuta.'],
 ['Limiti','Schema aperto fuori scala. Casi distinti, senza progressione obbligata. Movimento rallentato e amplificato. Per gli ossicini esplora Orecchio nell’atlante.']],[nid,cdc,eff]],
 cipro:['Ciprofloxacina auricolare',null,'cipro cetraxal otite esterna antibiotico fluorochinolone',['Sede','Instillazione','Contatto locale'],[
 ['Prodotto di riferimento','Cetraxal 2 mg/ml, soluzione auricolare monodose. Esempio britannico per otite esterna acuta da batteri sensibili con timpano integro. Verifica sempre il prodotto locale.'],
 ['Bersaglio','Fluorochinolone battericida che inibisce la DNA girasi e la topoisomerasi IV dei batteri. Lo schema mostra il deposito nel condotto. Numero e velocità delle gocce sono illustrativi.'],
 ['Assorbimento e interazioni','Con questa via si prevedono livelli plasmatici molto bassi. Le interazioni sistemiche sono improbabili. Mancano studi specifici di interazione.'],
 ['Sicurezza','Controindicato in caso di ipersensibilità ai chinoloni o agli eccipienti. Verificare con il prescrittore eventuale sospetta perforazione. Sorvegliare prurito, dolore locale e cefalea. In caso di rash o ipersensibilità interrompere e richiedere valutazione immediata.']],[smpc,cdc]]
}
export const otic={title:'Gocce auricolari',summary:'Adulto con otite esterna e Cetraxal monodose prescritto. Identità, lato e consenso già verificati. Scenario tratto dalla scheda britannica. Tempi abbreviati, quantità simboliche.',sources:[smpc],steps:[
 ['Allergie','È documentata allergia ai chinoloni. Come procedi?','Fermo la procedura e contatto il prescrittore','Procedo perché la via è locale','L’ipersensibilità è una controindicazione. I passaggi successivi riguardano un altro adulto idoneo con timpano integro.'],
 ['Preparazione','Come eviti lo stimolo dovuto a una soluzione fredda?','Tengo la monodose in mano per alcuni minuti','Uso la soluzione appena refrigerata','Il freddo può provocare vertigini.'],
 ['Posizione','Come posizioni il paziente disteso?','Orecchio interessato verso l’alto','Orecchio interessato verso il basso','In questa posizione la soluzione può entrare nel condotto.'],
 ['Applicazione','Cosa accompagna l’instillazione secondo questa scheda?','Trazioni ripetute del padiglione','Introduzione del contenitore fino al timpano','La soluzione va nel condotto. La scena mostra la discesa della goccia, omettendo il gesto sul padiglione.'],
 ['Attesa','Quanto mantenere la posizione secondo questa formulazione?','Circa cinque minuti','Cambiare lato subito','Il tempo di contatto facilita la penetrazione nel condotto.'],
 ['Conclusione','Come gestisci la monodose aperta?','La elimino dopo l’uso','La conservo per il prossimo uso','Il contenitore è monouso.']]}
export function earScene({mesh,ball,motions,k,n},step){
 const swollen=k!=='otitis'||n===1,fluid=k==='otitis'&&n===2
 const name='Condotto uditivo esterno',red=swollen?0xbd5047:0xd4977c
 function tube(points,r,c,title){return mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),32,r,10,false),c,title)}
 function center(t){return .16*Math.sin(6*t)}
 function radius(t){return .65+.09*Math.cos(5*t)-(swollen?.27*Math.sin(Math.PI*t)**2:0)}
 const pos=[],idx=[]
 for(let i=0;i<=64;i++)for(let j=0;j<=48;j++){
  let t=i/64,u=j/48*Math.PI+Math.PI,r=radius(t)+.012*Math.cos(45*t+4*u)
  pos.push(center(t)+r*Math.cos(u),1.5-2.45*t+t*t*.19*Math.cos(u),r*Math.sin(u))
  if(i&&j){let a=i*49+j;idx.push(a-50,a-1,a,a-50,a,a-49)}
 }
 let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();mesh(g,red,name)
 for(let sign of [-1,1])tube(Array.from({length:25},(_,i)=>{let t=i/24;return [center(t)+sign*radius(t),1.5-2.45*t+t*t*.19*sign,0]}),swollen?.145:.09,red,name)
 let membrane=ball('Timpano',fluid?0xcdaf83:0xa1b6c0,-.04,-.96,0,.78,.055,.7);membrane.rotation.z=.27
 tube([[.02,-1,0],[.22,-1.23,0],[.51,-1.42,-.07]],.075,0xf0d4ac,'Martello · porzione')
 ball('Martello · porzione',0xf0d4ac,.54,-1.46,-.08,.17,.19,.16)
 if(fluid){ball('Versamento',0xd88c3e,-.13,-1.37,-.07,.72,.36,.56);for(let i=0;i<4;i++)ball('Versamento',0xffda7a,-.54+i*.19,-1.2,.27,.055+i*.01)}
 if(k==='otitis'){motions.push(t=>membrane.scale.y=.055+(fluid?.004:.026)*Math.sin(t*7));return}
 let active=k==='cipro'?n:step===3?1:step>3?2:0
 if(active!==2){
  mesh(new T.CylinderGeometry(.22,.06,.47,28),0xd6eded,'Monodose',0,2.01,0)
  mesh(new T.CylinderGeometry(.22,.22,.46,28),0x6cbbcc,'Monodose',0,2.47,0)
 }
 if(active===1){
  let drop=ball('Soluzione auricolare',0x69edff,0,1.72,0,.096,.14,.096)
  motions.push(t=>{let u=Math.min(1,k==='cipro'?(t%2)/1.35:t/1.26);drop.position.set(center(u),1.68-2.5*u*u,0)})
 }
 if(active===2)tube(Array.from({length:18},(_,i)=>{let t=.2+.75*i/17;return [center(t)-radius(t)+.11,1.5-2.45*t-.18*t*t,0]}),.078,0x71d7e5,'Soluzione auricolare')
}

