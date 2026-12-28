import {star} from './portal.js'
export const slides=[
 ['normal-colon.jpg','Colon normale · cripte regolari','In sezione trasversale le cripte appaiono come profili rotondi, con lume centrale e distribuzione relativamente uniforme. Anche l’orientamento del taglio modifica l’aspetto.','Taraali4','CC BY 4.0','bowel',1],
 ['crypt-abscess.jpg','Ascesso criptico','Nel lume della cripta sono raccolti neutrofili. È un segno di attività infiammatoria e, isolatamente, non distingue Crohn, rettocolite e altre coliti.','Mikael Häggström, M.D.','CC0 1.0','rcu',1],
 ['crypt-branching.jpg','Ramificazione delle cripte','La cripta biforcata mostra una distorsione architetturale. Il campione proviene da un caso di Crohn, ma una singola ramificazione non permette una diagnosi.','Nephron','CC BY-SA 3.0','crohn',1],
 ['crohn-endoscopy.jpg','Crohn · ulcera serpiginosa','Esempio endoscopico di ulcera dal decorso sinuoso nel colon. La profondità della lesione richiede ulteriori valutazioni.','Samir (The Scope)','CC BY-SA 3.0','crohn',1],
 ['uc-endoscopy.jpg','Rettocolite · colon sinistro','Esempio endoscopico di rettocolite ulcerosa nel colon sinistro. Una singola inquadratura non dimostra l’estensione della malattia.','Samir at English Wikipedia','CC BY-SA 3.0','rcu',1]
]
const licenses={'CC BY 4.0':'licenses/by/4.0','CC BY-SA 3.0':'licenses/by-sa/3.0','CC0 1.0':'publicdomain/zero/1.0'}
const el=(p,t,x='',c='')=>{let n=document.createElement(t);n.textContent=x;n.className=c;p.append(n);return n}
const button=(p,x,f,c='')=>{let b=el(p,'button',x,c);b.onclick=f;return b}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
export function specimenStats(){try{return JSON.parse(localStorage.atlasSpecimens||'{}')}catch{return {}}}
export function microscope(open3d,start=0,mode='study'){
 const d=el(document.body,'dialog');d.id='specimen';d.innerHTML='<style>\
#specimen[open]{background:#0b1521;color:#e8f3fa;width:1200px;height:94dvh;max-width:100%;max-height:100%;padding:0;display:grid;grid-template:56px 1fr/1fr 360px;overflow:hidden;font-size:var(--reading)}\
#specimen::backdrop{background:#030912e8}#specimen header{grid-column:1/-1;display:flex;align-items:center;gap:8px;padding:8px 14px;border-bottom:1px solid #2c3b4b}#specimen header b{flex:1}\
#specimen .image{position:relative;background:#030a11;overflow:auto;display:grid;place-items:center;touch-action:pan-x pan-y}#specimen img{display:block;max-width:none;max-height:none}\
#specimen aside{overflow:auto;padding:16px;line-height:1.55;border-left:1px solid #2c3b4b}#specimen aside button{display:flex;width:100%;justify-content:flex-start;text-align:left;background:#182b3d;margin:6px 0}\
#specimen aside small,#specimen a{color:#90d9d4}#specimen .zoom{display:flex;align-items:center;gap:8px;position:absolute;bottom:10px;background:#102131e8;padding:6px 10px;border-radius:12px}\
@media(max-width:740px),(orientation:portrait){#specimen[open]{height:100dvh;border-radius:0;grid-template:52px 44% 1fr/100%}#specimen aside{padding:10px 14px;border:0}#specimen header{padding:5px 8px}}\
</style>'
 const head=el(d,'header'),title=el(head,'b','Reperti intestinali'),study=button(head,'Studia',()=>begin('study')),quiz=button(head,'Test',()=>begin('test'));button(head,'×',()=>d.close()).ariaLabel='Chiudi'
 const image=el(d,'div','','image'),img=el(image,'img'),zoom=el(image,'div','','zoom'),minus=button(zoom,'−',()=>scaleTo(scale/1.4)),level=button(zoom,'100%',()=>scaleTo(1)),plus=button(zoom,'+',()=>scaleTo(scale*1.4)),aside=el(d,'aside')
 let list,index,scale=1,score=0,missed=[],stats=specimenStats()
 const scaleTo=v=>{scale=Math.min(6,Math.max(1,v));img.style.width=scale*100+'%';level.textContent=Math.round(scale*100)+'%'}
 d.onclose=()=>d.remove();img.draggable=false
 function source(s){let box=el(aside,'details'),sum=el(box,'summary','Fonte, licenza e limiti'),p=el(box,'p',s[3]+' · Wikimedia Commons · '),a=el(p,'a',s[4]);a.href='https://creativecommons.org/'+licenses[s[4]]+'/';a.target='_blank';a.rel='noopener';let original=el(box,'a','Apri la pagina originale');original.href='https://commons.wikimedia.org/wiki/File:'+s[0].replaceAll('-','_');original.target='_blank';original.rel='noopener';el(box,'p','Immagine ottimizzata per il web. Le immagini non condividono la stessa scala. Lo zoom è digitale. Il reperto non sostituisce la valutazione del campione completo.')}
 function reveal(s){el(aside,'h2',s[1]);el(aside,'p',s[2]);button(aside,'Apri lo schema 3D associato',()=>{d.close();open3d(s[5],s[6])},'accent');source(s)}
 function show(){let s=list[index];aside.replaceChildren();scaleTo(1);title.textContent=(mode==='study'?'Reperti':'Test')+' · '+(index+1)+' / '+list.length;img.src='reperti/'+s[0];img.alt=mode==='study'?s[1]:'Reperto da riconoscere';el(aside,'small',s[0].includes('endoscopy')?'ENDOSCOPIA · IMMAGINE REALE':'MICROGRAFIA · IMMAGINE REALE')
  if(mode==='study'){let nav=el(aside,'div');star(nav,()=>({kind:'slide',key:index,title:s[1]}));button(nav,'Indietro',()=>{index=(index-1+list.length)%list.length;show()});button(nav,'Avanti',()=>{index=(index+1)%list.length;show()});reveal(s);let all=el(aside,'details');el(all,'summary','Tutte le immagini');slides.forEach((v,i)=>button(all,v[1],()=>{index=i;show()}));let review=slides.filter(v=>stats[v[0]]?.review);if(review.length)button(aside,'Ripassa gli errori · '+review.length,()=>begin('test',review))}
  else{el(aside,'h2','Quale reperto riconosci?');let answers=el(aside,'div'),choices=shuffle([...shuffle(slides.filter(v=>v!==s)).slice(0,3),s]);choices.forEach(v=>button(answers,v[1],()=>{let ok=v===s;if(ok)score++;else missed.push(s);let x=stats[s[0]]||{total:0,correct:0};x.total++;x.correct+=Number(ok);x.review=!ok;stats[s[0]]=x;try{localStorage.atlasSpecimens=JSON.stringify(stats)}catch{}answers.replaceChildren();el(answers,'p',ok?'Corretto':'Hai scelto '+v[1]);reveal(s);if(++index<list.length)button(answers,'Prossimo reperto',show,'accent');else{el(answers,'b','Risultato · '+score+' / '+list.length);if(missed.length)button(answers,'Ripassa gli errori',()=>begin('test',missed),'accent');button(answers,'Nuovo test',()=>begin('test'))}}))}
 }
 function begin(next,deck){mode=next;score=0;missed=[];list=deck||(mode==='study'?slides:shuffle(slides));index=mode==='study'?start:0;study.classList.toggle('on',mode==='study');quiz.classList.toggle('on',mode==='test');show()}
 d.showModal();begin(mode,mode==='errors'?slides.filter(v=>stats[v[0]]?.review):null)
}

