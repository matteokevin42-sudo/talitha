export function scanZoom(c,box,select,scroll,link){
 let zoom=1,x=0,y=0,points=new Map(),start
 c.style.touchAction='none'
 function draw(local=false){
  let dx=Math.max(0,(c.clientWidth*zoom-box.clientWidth)/2),dy=Math.max(0,(c.clientHeight*zoom-box.clientHeight)/2)
  x=Math.min(dx,Math.max(-dx,x));y=Math.min(dy,Math.max(-dy,y))
  c.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')'
  if(!local)link?.(zoom,x,y)
  c.style.cursor=zoom>1?'grab':'crosshair'
 }
 function center(){
  let [a,b=a]=points.values(),rect=box.getBoundingClientRect()
  return {x:(a.clientX+b.clientX-rect.left-rect.right)/2,y:(a.clientY+b.clientY-rect.top-rect.bottom)/2,d:Math.max(1,Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY))}
 }
 function begin(tap){start=points.size?{...center(),tap,zoom,x0:x,y0:y}:null}
 c.onpointerdown=e=>{if(e.button)return;points.set(e.pointerId,e);c.setPointerCapture(e.pointerId);begin(points.size===1)}
 c.onpointermove=e=>{
  if(!points.has(e.pointerId))return
  points.set(e.pointerId,e)
  let m=center()
  if(start.tap&&Math.hypot(m.x-start.x,m.y-start.y)<5)return
  start.tap=false
  zoom=Math.min(6,Math.max(1,start.zoom*m.d/start.d))
  x=m.x-(start.x-start.x0)*zoom/start.zoom;y=m.y-(start.y-start.y0)*zoom/start.zoom;draw()
 }
 c.onpointercancel=c.onlostpointercapture=c.onpointerup=e=>{
  if(!points.delete(e.pointerId))return
  if(e.type==='pointerup'&&start.tap)select(e)
  begin(false)
 }
 c.onwheel=e=>{e.preventDefault();if(e.ctrlKey)scale(e.deltaY<0?1.2:1/1.2);else scroll(Math.sign(e.deltaY))}
 function scale(f){let z=zoom;zoom=Math.min(6,Math.max(1,zoom*f));x*=zoom/z;y*=zoom/z;draw()}
 return {scale,draw,sync(z,a,b){zoom=z;x=a;y=b;draw(true)},reset(){zoom=1;x=y=0;draw()}}
}

