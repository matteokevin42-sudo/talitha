// Il sistema può togliere la grafica 3D all'app, per esempio se manca memoria. Qui si evita l'errore, si ridisegna al ritorno
// e, se non torna, si propone di ricaricare.
export function proteggi(r,canvas,ridisegna){
 if(!r.isWebGLRenderer)return r
 const gl=r.getContext(),disegna=r.render.bind(r);let timer=0,avviso=null
 r.render=(s,c)=>{if(gl.isContextLost())return;try{disegna(s,c)}catch(e){if(!gl.isContextLost())throw e}}
 const togli=()=>{clearTimeout(timer);avviso?.remove();avviso=null}
 canvas.addEventListener('webglcontextlost',e=>{
  e.preventDefault();togli()
  timer=setTimeout(()=>{
   if(!canvas.isConnected||!gl.isContextLost())return
   avviso=document.createElement('div');avviso.className='graficaPersa';avviso.setAttribute('role','alert');avviso.innerHTML='<p>La grafica 3D si è interrotta.</p><button type="button">Ricarica</button>'
   avviso.querySelector('button').onclick=()=>location.reload();(canvas.closest('dialog')||document.body).append(avviso)
  },5000)
 })
 canvas.addEventListener('webglcontextrestored',()=>{togli();requestAnimationFrame(()=>ridisegna())})
 return r
}
