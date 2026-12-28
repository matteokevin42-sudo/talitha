const key='atlante.preferiti.1'
function saved(){try{let a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a))return a.filter(x=>x&&typeof x.title==='string')}catch{}return []}
function id(x){return JSON.stringify([x.kind,x.key,x.stage,x.pos,x.sex])}
export function star(parent,get){
 let b=parent.ownerDocument.createElement('button')
 const refresh=()=>{let on=saved().some(x=>id(x)===id(get()));b.textContent=on?'★':'☆';b.title=on?'Rimuovi dai preferiti':'Aggiungi ai preferiti';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',String(on))}
 b.style.cssText='font-size:23px;color:var(--a);padding:3px 11px;min-width:42px;width:auto'
 b.onclick=()=>{let a=saved(),x=get(),n=a.filter(y=>id(y)!==id(x));if(a.length===n.length)n.unshift(x);localStorage.setItem(key,JSON.stringify(n));refresh()}
 parent.append(b);refresh();return refresh
}
import {ambienti,sezioni,ETICHETTA} from './sezioni.js'
export function portal({actions,restore,resize,icons,reset}){
 const main=document.querySelector('main'),head=document.querySelector('#appHeader'),logo=head.querySelector('strong')
 const home=document.createElement('div')
 home.id='campus';document.body.append(home)
 home.innerHTML=`<style>
 #campus[hidden]{display:none!important}
 #campus{position:fixed;inset:0;z-index:500;overflow:auto;touch-action:pan-y;background:radial-gradient(ellipse at 70% 0,#122635,transparent 58%),#080f19}
 #campus article{max-width:1180px;margin:auto;padding:clamp(16px,4vw,48px);padding-top:max(18px,env(safe-area-inset-top))}
 #campus .head{display:flex;align-items:center;gap:12px;margin-bottom:22px}
 #campus .head b{display:flex;align-items:center;gap:12px;margin-right:auto;letter-spacing:.23em}
 #campus svg{color:var(--a);width:24px;height:24px;flex-shrink:0}
 #campus .hero{position:relative;overflow:hidden;border:1px solid #ffffff20;border-radius:22px;background:radial-gradient(circle at 76% 45%,#325369,transparent 39%),linear-gradient(115deg,#102331,#132537);padding:clamp(20px,4vw,48px)}
 #campus .hero:before{content:'';position:absolute;inset:0;background:repeating-linear-gradient(90deg,#ffffff08 0 1px,transparent 1px 42px),repeating-linear-gradient(#ffffff08 0 1px,transparent 1px 42px);mask-image:linear-gradient(90deg,transparent 25%,black)}
 #campus .copy{position:relative;width:59%;z-index:2}
 #campus small{color:var(--a);font-size:11px;letter-spacing:.12em;font-weight:650}
 #campus h1{font-size:clamp(26px,4vw,47px);letter-spacing:-.04em;line-height:1.04;margin:14px 0 24px}
 #campus button{display:flex;align-items:center;justify-content:center;gap:12px;border:1px solid #ffffff1a;border-radius:14px;background:#ffffff05;color:#eff8ff;padding:11px;font-size:15px;cursor:pointer}
 #campus .launch{background:var(--a);color:#082129;font-weight:650;padding:12px 19px}
 #campus .launch svg{color:inherit;width:18px}
 #campus .grid{display:grid;grid-template-columns:repeat(2,1fr);gap:12px}
 #campus .grid em{font-style:normal;font-size:12px;color:#93a9ba;margin-top:8px}
 #campus .grid button{flex-direction:column;align-items:start;text-align:left;padding:20px;gap:6px;justify-content:flex-start}
 #campus button:hover,#campus button:focus-visible{border-color:var(--a);filter:brightness(1.16)}
 #campus .grid b{font-size:17px;margin-top:8px}#campus span{font-size:13px;color:#b1c2d0}
 #campus h2{font-size:18px;margin:26px 0 14px}
 #campus #anatomySlot{position:absolute;top:0;right:0;width:48%;height:100%;pointer-events:none}
 #campus #anatomySlot main{position:absolute;inset:0;height:100%;width:100%;background:none}
 .landing #appHeader,.landing main>:not(canvas){display:none!important}
 #appHeader strong{cursor:pointer;display:flex!important}
 body[data-tone=iris]{--a:#c4b5fd}body[data-tone=iris] :is(#campus,#sheet,#layers,#appHeader,#work .rail){background:#171628}
 body[data-tone=iris] :is(#campus .hero,main:not(#anatomySlot main),#work .view){background:radial-gradient(ellipse at center,#383651,#121221)}
 @media(max-width:540px){#campus .envs{grid-template-columns:1fr}}
 @media(max-width:540px){#campus .grid button{padding:14px}#campus .grid b{font-size:15px}#campus .head{gap:5px}#campus .head b{font-size:12px;gap:6px}#campus .head button{padding:8px}#campus .launch{padding:10px;font-size:14px}#campus .hero{padding:20px 14px}#campus .grid{gap:9px}}
 </style><article><div class="head"><b><svg class="marchio" viewBox="190 120 644 700" width="22" height="22" fill="none" stroke="currentColor" style="stroke-width:60" stroke-linecap="round" aria-hidden="true"><path d="M322 318c120 0 190-28 190-28s70 28 190 28M372 430c86 6 140 34 140 34s54-28 140-34M400 536c70 8 112 34 112 34s42-26 112-34M428 640c50 8 84 30 84 30s34-22 84-30"/><circle cx="512" cy="186" r="50" fill="currentColor" stroke="none"/></svg> TALITHA</b><button title="Preferiti" aria-label="Preferiti"><i data-lucide="star"></i></button><button title="Cambia tema" aria-label="Cambia tema"><i data-lucide="palette"></i></button></div>
 <div class="hero"><div class="copy"><small>MEDICAL EDUCATION</small><h1>Atlante anatomico 3D</h1><button class="launch">Apri atlante <i data-lucide="arrow-right"></i></button></div><div id="anatomySlot"></div></div>
 <section hidden><h2>Preferiti</h2><div class="grid"></div></section><h2>Ambienti</h2><div class="grid envs"></div><p style="margin-top:22px"><span>Uso didattico · Simulazioni illustrative · Preferiti salvati su questo dispositivo</span></p></article>`
 const [fav,theme,launch]=home.querySelectorAll('button'),[items,grid]=home.querySelectorAll('.grid'),box=home.querySelector('section'),slot=home.querySelector('#anatomySlot')
 document.body.dataset.tone=localStorage.atlasTone||'sea'
 theme.onclick=()=>document.body.dataset.tone=localStorage.atlasTone=document.body.dataset.tone==='iris'?'sea':'iris'
 function exit(fn){head.after(main);home.hidden=true;document.body.classList.remove('landing');resize();fn()}
 launch.onclick=()=>exit(actions.atlas)
 for(let [k,{titolo,icona,sotto}] of Object.entries(ambienti)){let b=document.createElement('button');b.innerHTML='<i data-lucide="'+icona+'"></i><b>'+titolo+'</b><span>'+sotto+'</span>';b.onclick=()=>exit(actions[k]);grid.append(b)}
 function list(){items.replaceChildren();let all=saved();if(!all.length)items.textContent='Usa ☆ in una scheda o nel laboratorio per salvarla.'
 for(let x of all){let b=document.createElement('button');b.textContent=x.title;b.onclick=()=>exit(()=>restore(x));items.append(b)}}
 fav.onclick=()=>{box.hidden=!box.hidden;list();if(!box.hidden)box.scrollIntoView({block:'nearest'})}
 function enter(){home.hidden=false;document.body.classList.add('landing');slot.append(main);box.hidden=true;home.scrollTop=0;resize();icons()}
 logo.title='Homepage';logo.tabIndex=0;logo.setAttribute('role','button');logo.setAttribute('aria-label','Homepage')
 logo.onclick=()=>{reset();enter()};logo.onkeydown=e=>{if(['Enter',' '].includes(e.key))logo.click()}
 enter()
}

