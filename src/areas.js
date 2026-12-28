export function areaStyle(){
 const style=document.createElement('style')
 style.textContent=`
 body[data-area] #appHeader,body[data-area] #sheet #fold,body[data-area] #sheet #closeS{display:none!important}
 body[data-area] main{height:100dvh!important;width:100%!important}
 body[data-area] main>:is(canvas,#layers,#labels,#tools,#dock,#tip,button){visibility:hidden!important;pointer-events:none!important}
 body[data-area] #sheet:not([hidden]){
 position:fixed!important;inset:0!important;transform:none!important;width:100%!important;max-width:none!important;height:100dvh!important;max-height:none!important;
 border:none!important;border-radius:0!important;box-shadow:none;background:radial-gradient(ellipse at 86% 0,#153142,transparent 58%),#090f19;
 padding:max(20px,env(safe-area-inset-top)) max(5vw,calc((100vw - 1000px)/2)) 80px!important;overflow:auto;touch-action:pan-y}
 #areaNav{display:flex;align-items:center;gap:12px;padding:0 0 16px;border-bottom:1px solid #ffffff20;margin-bottom:24px}
 #sheet #areaNav button{color:var(--a);font-weight:550;padding:9px 0;background:none;border:none;width:auto}
 @media(max-width:820px){#appHeader #primaryNav{justify-self:stretch;width:100%}}
 #areaNav button+button{margin-left:auto}
 body[data-area] #sheet h2{font-size:clamp(26px,4vw,36px);letter-spacing:-.03em}
 body[data-area] #sheet .hub-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(260px,100%),1fr));gap:14px;margin-top:24px}
 body[data-area] #sheet .hub-card{min-height:162px;padding:20px;align-content:start;margin:0}
 body[data-area]:not(.landing) #tip:not([hidden]){visibility:visible!important;position:fixed;z-index:600}
 body[data-area] #sheet .hub-intro{max-width:65ch}
 body[data-area] #sheet>.wide{padding:14px 18px}
 `
 document.head.append(style)
}

