// Solo per le prove automatiche: percorre l'app nel telefono simulato. Non entra nelle versioni per i negozi.
(()=>{
 const err=[];addEventListener('error',e=>err.push(String(e.message||e.target?.src||e)));addEventListener('unhandledrejection',e=>err.push('promessa '+(e.reason?.message||e.reason)))
 const K=/Apple/.test(navigator.vendor)?3:1;let giri=1;try{giri=+(sessionStorage.giri||0)+1;sessionStorage.giri=giri}catch{}
 document.addEventListener('webglcontextlost',()=>err.push('webgl perso'),true)
 const vai=t=>{const q=[...document.querySelectorAll('button')].filter(b=>b.offsetParent!==null&&(b.textContent.trim().startsWith(t)||b.querySelector('b')?.textContent===t)),b=q[0];if(!b)err.push('manca '+t);b?.click()}
 const id=i=>document.getElementById(i).click()
 const passi=[[35,()=>vai('Ho capito')],[45,()=>document.querySelector('#campus .launch').click()],[85,()=>id('exercises')],[95,()=>vai('Esercizi sul corpo in 3D')],[100,()=>vai('Aree sull’osso')],[145,()=>{id('imaging')}],[150,()=>vai('TC torace')],[175,()=>{document.querySelector('dialog[open]')?.close();id('more');setTimeout(()=>vai('Informazioni e privacy'),1500)}],
 [190,()=>{const c=document.querySelector('canvas'),g=getComputedStyle(document.documentElement),n=document.querySelector('#primaryNav').getBoundingClientRect(),d=document.createElement('pre');d.style='position:fixed;z-index:99999;left:4%;right:4%;top:20%;padding:14px;background:#fff;color:#000;font:13px monospace;white-space:pre-wrap;border-radius:10px';d.textContent=['PROVA · avvii '+giri,'schermo '+innerWidth+'x'+innerHeight+' @'+devicePixelRatio,'nativo '+document.documentElement.classList.contains('nativo'),'bordi '+g.getPropertyValue('--safe-area-inset-top')+' / '+g.getPropertyValue('--safe-area-inset-bottom'),'barra '+Math.round(n.top)+'-'+Math.round(n.bottom),'webgl '+(c.getContext('webgl2')?'sì':'no'),'errori '+err.length,...err.slice(0,8)].join('\n');document.body.append(d);console.log(d.textContent)}]]
 const t0=Date.now();const giro=()=>{while(passi.length&&(Date.now()-t0)/1000/K>=passi[0][0]){const f=passi.shift()[1];try{f()}catch(e){err.push(e.message)}}if(passi.length)setTimeout(giro,500)};giro()
})()
