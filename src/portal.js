const key='atlante.preferiti.1'
export function saved(){try{let a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a))return a.filter(x=>x&&typeof x.title==='string')}catch{}return []}
function id(x){return JSON.stringify([x.kind,x.key,x.stage,x.pos,x.sex])}
export function star(parent,get){
 let b=parent.ownerDocument.createElement('button')
 const refresh=()=>{let on=saved().some(x=>id(x)===id(get()));b.textContent=on?'★':'☆';b.title=on?'Rimuovi dai preferiti':'Aggiungi ai preferiti';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(on))}
 b.style.cssText='font-size:23px;color:var(--a);padding:3px 11px;min-width:42px;width:auto'
 b.onclick=()=>{let a=saved(),x=get(),n=a.filter(y=>id(y)!==id(x));if(a.length===n.length)n.unshift(x);localStorage.setItem(key,JSON.stringify(n));refresh()}
 parent.append(b);refresh();return refresh
}
export function portal({azioni,riempi,resize,icons,reset,posa}){
 const main=document.querySelector('main'),head=document.querySelector('#appHeader'),logo=head.querySelector('strong')
 const home=document.createElement('div');home.id='campus';document.body.append(home)
 home.innerHTML=`<div class="cima"><div><b><svg class="marchio" viewBox="190 120 644 700" width="22" height="22" fill="none" stroke="currentColor" style="stroke-width:60" stroke-linecap="round" aria-hidden="true"><path d="M322 318c120 0 190-28 190-28s70 28 190 28M372 430c86 6 140 34 140 34s54-28 140-34M400 536c70 8 112 34 112 34s42-26 112-34M428 640c50 8 84 30 84 30s34-22 84-30"/><circle cx="512" cy="186" r="50" fill="currentColor" stroke="none"/></svg>TALITHA</b><button type="button" data-a="cerca" aria-label="Cerca"><i data-lucide="search"></i></button><button type="button" data-a="altro" aria-label="Altri strumenti"><i data-lucide="ellipsis"></i></button></div></div>
 <div class="hero"><div id="anatomySlot"></div><div class="copy"><h1>Il corpo umano, da ogni lato</h1><p>Atlante 3D, patologie ed esercizi</p><div class="azioni"><button type="button" class="launch"><i data-lucide="rotate-3d"></i>Esplora</button><button type="button" data-a="esercizi"><i data-lucide="target"></i>Allenati</button></div></div></div>
 <div class="file"></div>`
 const file=home.querySelector('.file'),slot=home.querySelector('#anatomySlot'),nota=document.createElement('p');nota.className='nota';nota.textContent='Uso didattico. TALITHA non è un dispositivo medico.'
 document.body.dataset.tone=localStorage.atlasTone||'sea'
 const attiva=()=>document.body.classList.contains('landing')
 function esci(){if(!attiva())return false;head.after(main);home.hidden=true;document.body.classList.remove('landing');resize();return true}
 function aggiorna(){riempi(file);file.append(nota);icons()}
 function entra(){const y=home.dataset.y||0;home.hidden=false;document.body.classList.add('landing');slot.append(main);resize();posa();aggiorna();home.scrollTop=y}
 home.onscroll=()=>{home.classList.toggle('sceso',home.scrollTop>40);if(attiva())home.dataset.y=home.scrollTop}
 home.querySelector('.launch').onclick=()=>azioni.atlante()
 for(const b of home.querySelectorAll('[data-a]'))b.onclick=()=>azioni[b.dataset.a]()
 const casa=(cima)=>{if(cima)home.dataset.y=0;reset();entra()}
 logo.title='Home';logo.tabIndex=0;logo.setAttribute('role','button');logo.setAttribute('aria-label','Home')
 logo.onclick=()=>casa();logo.onkeydown=e=>{if(['Enter',' '].includes(e.key))logo.click()}
 entra();document.querySelector('#avvio')?.remove()
 return {esci,casa,aggiorna,attiva,eroeVisibile:()=>attiva()&&home.scrollTop<home.querySelector('.hero').offsetHeight-80}
}
