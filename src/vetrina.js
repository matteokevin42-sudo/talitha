// Copertine, file scorrevoli, barra delle sezioni e pagina iniziale. Le immagini sono ricavate dai modelli dell'app.
import {PIENE} from './copertine.js'
const file=n=>window.PACCO?.[n]||'copertine/'+n+'.webp'
export const slug=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
export const TINTE={Respiratorio:['#3d7fa8','#0c1d2b'],Cardiovascolare:['#a83c50','#260b14'],Digerente:['#a9713a','#27170b'],Nervoso:['#6d57ad','#171129'],Endocrino:['#9a7f33','#241c0a'],Riproduttivo:['#a44b7f','#280d1e'],Muscoloscheletrico:['#7f7466','#1b1814'],Tegumentario:['#a86148','#29130c'],Urinario:['#328b87','#0a2123'],Ematologico:['#96303c','#23090d'],Linfatico:['#4c8d5b','#0e2114'],Sistemico:['#5b6c93','#121828'],atlante:['#2f7280','#0a1a24'],studio:['#40639a','#0d1728'],pratica:['#2c8b7c','#0a211e'],micro:['#8b4f95','#1f0f24'],immagini:['#4a5c70','#0c1218']}
const RECENTI='talitha.recenti'
export const recenti=()=>{try{const a=JSON.parse(localStorage[RECENTI]||'[]');return Array.isArray(a)?a.filter(x=>x&&x.t):[]}catch{return []}}
export function ricorda(x){try{localStorage[RECENTI]=JSON.stringify([x,...recenti().filter(y=>y.t!==x.t)].slice(0,12))}catch{}}
const icona=i=>'<i data-lucide="'+i+'"></i>'
// v: {t titolo, s sottotitolo, img, icona, tinta, badge, fn}
export function tessera(v){
 const b=document.createElement('button'),[c1,c2]=TINTE[v.tinta]||TINTE.atlante;b.type='button';b.className='tessera'
 b.innerHTML='<span class="cop'+(v.piena?' piena':'')+'">'+(v.img?'<img loading="lazy" decoding="async" alt="">':icona(v.icona||'box'))+(v.badge?'<em></em>':'')+'</span><b></b>'+(v.s?'<small></small>':'')
 const c=b.querySelector('.cop');c.style.setProperty('--c1',c1);c.style.setProperty('--c2',c2)
 if(v.img&&!v.piena&&!PIENE.has(v.img))c.classList.add('intera');if(v.img){const i=b.querySelector('img');i.onerror=()=>{i.outerHTML=icona(v.icona||'box');window.lucide?.createIcons()};i.src=v.piena?v.img:file(v.img)}
 b.querySelector('b').textContent=v.t;if(v.s)b.querySelector('small').textContent=v.s;if(v.badge)b.querySelector('em').textContent=v.badge
 b.onclick=v.fn;return b
}
export function fila(parent,titolo,voci,{forma='quadra',tutto,etichetta='Vedi tutto'}={}){
 if(!voci.length)return null
 const s=document.createElement('section');s.className='fila '+forma;s.innerHTML='<div class="capo"><h3></h3></div><div class="binario"><div class="lista"></div></div>'
 s.querySelector('h3').textContent=titolo
 if(tutto){const b=document.createElement('button');b.type='button';b.className='tutto';b.textContent=etichetta;b.setAttribute('aria-label',etichetta+' · '+titolo);b.onclick=tutto;s.querySelector('.capo').append(b)}
 const l=s.querySelector('.lista');for(const v of voci)l.append(tessera(v))
 for(const [k,g] of [['prima',-1],['dopo',1]]){const b=document.createElement('button');b.type='button';b.className='freccia '+k;b.tabIndex=-1;b.setAttribute('aria-hidden','true');b.innerHTML=icona(g<0?'chevron-left':'chevron-right');b.onclick=()=>l.scrollBy({left:g*l.clientWidth*.8,behavior:'smooth'});s.querySelector('.binario').append(b)}
 const orlo=()=>{s.classList.toggle('inizio',l.scrollLeft<8);s.classList.toggle('fine',l.scrollLeft+l.clientWidth>l.scrollWidth-8)};l.onscroll=orlo;requestAnimationFrame(orlo)
 parent.append(s);return s
}
export function griglia(parent,voci,forma='quadra'){const g=document.createElement('div');g.className='muro '+forma;for(const v of voci)g.append(tessera(v));parent.append(g);return g}
export function testata(parent,{img,tinta,piena}){
 const d=document.createElement('div'),[c1,c2]=TINTE[tinta]||TINTE.atlante;d.className='testata';d.style.setProperty('--c1',c1);d.style.setProperty('--c2',c2)
 const i=new Image;i.alt='';i.onerror=()=>d.remove();i.src=piena?img:file(img);d.append(i)
 const n=parent.querySelector('#areaNav');n?n.after(d):parent.prepend(d);parent.classList.add('conTestata')
}
export function barra(voci){
 const n=document.createElement('nav');n.id='barra';n.setAttribute('aria-label','Sezioni')
 for(const [k,ic,t,fn] of voci){const b=document.createElement('button');b.type='button';b.dataset.k=k;b.innerHTML=icona(ic)+'<span></span>';b.querySelector('span').textContent=t;b.onclick=fn;n.append(b)}
 document.body.append(n)
 const segna=()=>{const b=document.body,a=b.dataset.area,h=document.querySelector('#sheet h2')?.textContent,k=b.classList.contains('landing')?'home':h==='Cerca'&&a!==undefined?'cerca':!a?'atlante':['pathologies'].includes(a)?'patologie':['exercises','nursing','pratica'].includes(a)?'esercizi':'';for(const x of n.children){const on=x.dataset.k===k;x.classList.toggle('vivo',on);on?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current')}}
 new MutationObserver(segna).observe(document.body,{attributes:true,attributeFilter:['class','data-area']});new MutationObserver(segna).observe(document.querySelector('#sheet'),{childList:true});segna()
}
const T='var(--safe-area-inset-top,env(safe-area-inset-top,0px))',B='var(--safe-area-inset-bottom,env(safe-area-inset-bottom,0px))'
export function stileVetrina(){
 const s=document.createElement('style');s.textContent=`
 :root{--fondo:#070b11;--lato:max(18px,calc((100vw - 1240px)/2));--barraH:66px}
 #campus,body[data-area] #sheet:not([hidden]){background:var(--fondo)!important}
 .tessera{all:unset;box-sizing:border-box;cursor:pointer;display:block;min-width:0;-webkit-tap-highlight-color:transparent}
 #sheet .tessera:not(.icon){border:0;min-height:0;background:none;color:inherit}
 .tessera .cop{position:relative;display:grid;place-items:center;overflow:hidden;border-radius:14px;aspect-ratio:1;background:radial-gradient(120% 90% at 50% 12%,var(--c1),var(--c2) 88%);transition:transform .22s ease,filter .22s ease}
 .fila.poster .cop,.muro.poster .cop{aspect-ratio:3/4}.fila.larga .cop,.muro.larga .cop{aspect-ratio:16/10}
 .tessera .cop img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}.larga .cop.intera img{object-fit:contain}.tessera .cop:after{content:'';position:absolute;inset:0;border-radius:inherit;box-shadow:inset 0 0 0 1px #ffffff14}
 .tessera .cop svg{width:38%;height:38%;max-width:64px;color:#fff;opacity:.88;stroke-width:1.3}
 .tessera em{position:absolute;left:8px;top:8px;padding:3px 8px;border-radius:7px;background:#05090ecc;color:#fff;font:600 11px/1.4 system-ui,sans-serif}
 .tessera b{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:9px;font-size:15px;line-height:1.25;font-weight:600;color:#f2f6fa}
 .tessera small{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:2px;font-size:13px;line-height:1.3;letter-spacing:0;font-weight:400;color:#9aa9b8}
 .tessera:active .cop{transform:scale(.97)}@media(hover:hover){.tessera:hover .cop{transform:scale(1.03);filter:brightness(1.12)}}
 .tessera:focus-visible .cop{outline:3px solid var(--a);outline-offset:3px}
 .fila{margin:0 calc(-1*var(--orlo,0px)) 30px}.fila .capo{display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:0 var(--lato);margin-bottom:12px}
 .fila h3{margin:0;font-size:21px;line-height:1.2;letter-spacing:-.015em;font-weight:700;color:#fff}
 .fila .tutto,#sheet .fila .tutto{all:unset;cursor:pointer;flex:none;padding:6px 0;font-size:15px;color:var(--a);min-height:0}.fila .tutto:focus-visible{outline:2px solid var(--a);outline-offset:3px;border-radius:4px}
 .binario{position:relative}.lista{display:flex;align-items:flex-start;gap:14px;overflow-x:auto;overscroll-behavior-x:contain;scroll-snap-type:x proximity;scroll-padding-inline:var(--lato);padding:3px var(--lato) 4px;scrollbar-width:none}.lista::-webkit-scrollbar{display:none}
 .lista>.tessera{flex:0 0 var(--w);scroll-snap-align:start}.fila.quadra{--w:clamp(132px,36vw,172px)}.fila.poster{--w:clamp(136px,37vw,184px)}.fila.larga{--w:clamp(232px,66vw,316px)}
 .freccia,#sheet .freccia:not(.icon){all:unset;display:none;position:absolute;top:0;height:calc(100% - 50px);width:52px;place-items:center;cursor:pointer;z-index:2;color:#fff;background:linear-gradient(90deg,#070b11,#070b1100)}.freccia svg{width:30px;height:30px}.freccia.prima{left:0}.freccia.dopo{right:0;transform:scaleX(-1)}.freccia.dopo svg{transform:scaleX(-1)}
 @media(hover:hover) and (pointer:fine){.fila:not(.inizio) .freccia.prima,.fila:not(.fine) .freccia.dopo{display:grid;opacity:0;transition:opacity .2s}.binario:hover .freccia{opacity:1!important}}
 .muro{display:grid;align-items:start;gap:20px 14px;grid-template-columns:repeat(auto-fill,minmax(min(150px,44%),1fr));margin:8px 0 26px}.muro.larga{grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr))}
 @media(max-width:420px){.muro.larga{grid-template-columns:1fr 1fr}.muro.larga small{display:none}}
 /* pagine */
 body[data-area] #sheet:not([hidden]){--orlo:max(18px,calc((100vw - 1240px)/2));--lato:var(--orlo);padding:calc(20px + ${T}) var(--orlo) calc(var(--barraH) + 40px + ${B})!important;overflow-x:hidden!important}
 body[data-area] #sheet #areaNav{position:relative;z-index:3;border:0;margin:0 0 10px;padding:0}
 body[data-area] #sheet h2{font-size:clamp(30px,6vw,44px);font-weight:750;letter-spacing:-.03em;line-height:1.06;margin-bottom:14px;text-wrap:balance}
 body[data-area] #sheet>:is(p,small,.wide,details,.wrap,textarea,input,select,.course,.source-note,a){max-width:760px}
 body[data-area] #sheet>.wide,body[data-area] #sheet details.course,body[data-area] #sheet .exerciseGroup{border-radius:12px;border-color:#ffffff14;background:#ffffff08}
 body[data-area] #sheet>.wide.accent{justify-content:center;background:var(--a);min-height:50px;font-size:16px}
 .testata{display:none}body[data-area] #sheet .testata{display:block;position:relative;height:min(46vh,430px);margin:calc(-74px - ${T}) calc(-1*var(--orlo)) -46px;background:radial-gradient(80% 95% at 50% 26%,var(--c1),var(--c2) 72%);overflow:hidden}
 .testata img{position:absolute;inset:${T} 0 0;width:100%;height:calc(100% - ${T});object-fit:contain;object-position:50% 40%}.testata:after{content:'';position:absolute;inset:40% 0 0;background:linear-gradient(#070b1100,var(--fondo) 88%)}
 body[data-area] #sheet.conTestata>.spread{position:relative;z-index:2}
 .cercaBox{position:relative;margin:4px 0 12px;max-width:760px}.cercaBox svg{position:absolute;left:14px;top:50%;margin-top:-10px;width:20px;height:20px;color:#8fa0b0;pointer-events:none}#sheet .cercaBox input{padding-left:44px!important;border:0!important;background:#ffffff14!important;min-height:48px;border:0;border-radius:12px;background:#ffffff14}
 #sheet .chip-row{margin:0 calc(-1*var(--orlo,0px)) 20px;padding:2px var(--orlo,0px);gap:8px}#sheet .chip-row button{min-height:40px;padding:8px 15px;font-size:14px;border-color:#ffffff1f;border-radius:20px}#sheet .chip-row button.on{background:#f2f6fa;color:#0a1016;border-color:#f2f6fa}
 body[data-area] #sheet .hub-grid{grid-template-columns:repeat(auto-fill,minmax(min(250px,100%),1fr))}body[data-area] #sheet .hub-card{min-height:132px;border:0;border-radius:14px;background:#111922}
 body[data-area] #sheet .section-kicker{display:none}body[data-area] #sheet .hub-intro{margin:0 0 18px;font-size:16px;color:#a9b7c4}body[data-area] #sheet>.fila{margin-top:28px}#sheet .attacco{font-size:18px;line-height:1.5;color:#e6edf3}
 .graficaPersa{position:fixed;z-index:900;left:50%;top:40%;transform:translate(-50%,-50%);width:min(300px,86vw);padding:20px;border-radius:16px;background:#111922;color:#f2f6fa;text-align:center;box-shadow:0 16px 50px #000b}.graficaPersa p{margin:0 0 14px;font-size:17px}.graficaPersa button{all:unset;box-sizing:border-box;cursor:pointer;width:100%;min-height:48px;border-radius:12px;background:var(--a);color:#062126;font-weight:650;font-size:16px}
 .etichettaIA{display:block;margin:0 0 12px;font-size:13px;color:#9aa9b8}
 /* barra */
 #barra{position:fixed;z-index:600;left:0;right:0;bottom:0;height:calc(var(--barraH) + ${B});padding:6px 6px calc(4px + ${B});display:grid;grid-template-columns:repeat(5,1fr);background:#0a0f16e8;backdrop-filter:blur(22px) saturate(1.5);-webkit-backdrop-filter:blur(22px) saturate(1.5);border-top:1px solid #ffffff14}
 #barra button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;min-height:48px;border-radius:12px;font-size:11px;font-weight:550;color:#8b99a8}#barra span{display:block!important;line-height:1.2}#barra svg{width:24px;height:24px;stroke-width:1.8}#barra .vivo{color:var(--a)}#barra button:focus-visible{outline:2px solid var(--a);outline-offset:-3px}
 @media(max-width:820px){#appHeader #primaryNav{display:none!important}}
 @media(min-width:821px){body:not(.landing):not([data-area]) #barra{display:none}#barra{left:50%;right:auto;bottom:calc(18px + ${B});transform:translateX(-50%);width:500px;height:64px;padding:6px;border:1px solid #ffffff1c;border-radius:20px;box-shadow:0 14px 44px #000a}}
 /* pagina iniziale */
 #campus{position:fixed;inset:0;z-index:500;overflow:hidden auto;overscroll-behavior-y:contain}#campus[hidden]{display:none!important}
 #campus .cima{position:sticky;top:0;z-index:5;height:0}#campus .cima>div{display:flex;align-items:center;gap:6px;padding:calc(8px + ${T}) var(--lato) 8px;transition:background .25s}#campus.sceso .cima>div{background:#070b11e6;backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px)}
 #campus .cima b{display:flex;align-items:center;gap:10px;margin-right:auto;font-size:18px;letter-spacing:.16em;color:#fff}#campus .cima b svg{width:27px;height:27px;color:var(--a)}
 #campus .cima button{all:unset;cursor:pointer;display:grid;place-items:center;width:46px;height:46px;border-radius:50%;color:#fff}#campus .cima button:focus-visible{outline:2px solid var(--a)}#campus .cima button svg{width:23px;height:23px}
 #campus .hero{position:relative;height:clamp(430px,72vh,720px);overflow:hidden;background:radial-gradient(70% 60% at 50% 36%,#2f6272,#10242f 62%,var(--fondo) 100%)}
 #campus #anatomySlot{position:absolute;inset:0;pointer-events:none}#campus #anatomySlot main{position:absolute;inset:0;height:100%!important;width:100%;background:none!important}
 #campus .hero:after{content:'';position:absolute;inset:42% 0 0;background:linear-gradient(#070b1100,#070b11c9 46%,var(--fondo) 92%);pointer-events:none}
 #campus .copy{position:absolute;z-index:2;left:0;right:0;bottom:26px;padding:0 var(--lato);display:grid;justify-items:center;text-align:center}
 #campus h1{margin:0 0 6px;font-size:clamp(34px,8.4vw,64px);line-height:1.02;letter-spacing:-.035em;font-weight:780;color:#fff;text-wrap:balance}#campus .copy p{margin:0 0 18px;font-size:16px;color:#c9d6df}
 #campus .azioni{display:flex;gap:10px;width:100%;max-width:420px}#campus .azioni button{all:unset;box-sizing:border-box;flex:1;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:9px;min-height:50px;border-radius:12px;font-size:16px;font-weight:650;color:#fff;background:#ffffff26;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px)}#campus .azioni .launch{background:#fff;color:#0a1016}#campus .azioni svg{width:20px;height:20px}#campus .azioni button:active{filter:brightness(.85)}#campus .azioni button:focus-visible{outline:3px solid var(--a);outline-offset:3px}
 #campus .file{position:relative;z-index:2;padding:14px 0 calc(var(--barraH) + 34px + ${B})}#campus .nota{padding:0 var(--lato);margin:6px 0 0;font-size:13px;color:#8595a4}
 @media(min-width:821px){#campus .copy{justify-items:start;text-align:left;bottom:9%}#campus #anatomySlot{left:34%}#campus h1{max-width:8.6em}#campus .hero{background:radial-gradient(46% 78% at 68% 42%,#2f6272,#10242f 58%,var(--fondo) 100%)}#campus .hero:after{inset:70% 0 0}.fila{margin-bottom:38px}.fila h3{font-size:23px}}
 .landing #appHeader,.landing main>:not(canvas){display:none!important}#appHeader strong{cursor:pointer;display:flex!important}
 body[data-tone=iris]{--a:#c4b5fd}
 @media(prefers-reduced-motion:reduce){.tessera .cop{transition:none}}
 `;document.head.append(s)
}
