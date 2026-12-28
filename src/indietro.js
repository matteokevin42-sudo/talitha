// Tasto "indietro" di Android e del browser: ogni livello aperto ha una voce nella cronologia.
export function indietro({livello,sali}){
 const h=window.history
 let voci=0,attesa=false,inSalita=false
 h.replaceState({t:0},'')
 function allinea(){
  if(attesa||inSalita)return
  const l=livello()
  while(voci<l)h.pushState({t:++voci},'')
  if(voci>l){attesa=true;h.go(l-voci);voci=l}
 }
 addEventListener('popstate',e=>{
  if(attesa){attesa=false;return allinea()}
  const meta=Math.min(e.state?.t||0,voci)
  voci=meta;inSalita=true
  try{for(let n=0,prima;n<8&&(prima=livello())>meta;n++){sali();if(livello()>=prima)break}}
  finally{inSalita=false}
  allinea()
 })
 new MutationObserver(allinea).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden','class','data-area']})
 allinea()
}
