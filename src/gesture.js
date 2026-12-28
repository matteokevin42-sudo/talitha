import {Raycaster,Plane,Vector3} from 'three'
export function pinch(ctrl,hit){
 const canvas=ctrl.domElement,cam=ctrl.object,points=new Map(),ray=new Raycaster()
 let start
 ctrl.zoomToCursor=true
 ctrl.touches.TWO=null
 function pair(){
  const [a,b]=points.values(),rect=canvas.getBoundingClientRect()
  return {x:(a.x+b.x-2*rect.left)/rect.width-1,y:1-(a.y+b.y-2*rect.top)/rect.height,d:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
 }
 function begin(){
  start=null
  if(points.size!==2||!ctrl.enabled||!ctrl.enableZoom)return
  let mid=pair()
  cam.updateMatrixWorld()
  ray.setFromCamera(mid,cam)
  let plane=new Plane().setFromNormalAndCoplanarPoint(cam.getWorldDirection(new Vector3()),hit(ray)||ctrl.target)
  let point=ray.ray.intersectPlane(plane,new Vector3())
  if(point)start={plane,point,mid,d:ctrl.getDistance(),pos:cam.position.clone(),target:ctrl.target.clone()}
 }
 function gesture(e){
  if(e.pointerType!=='touch')return
  if(e.type==='pointerdown'){points.set(e.pointerId,{x:e.clientX,y:e.clientY});begin();return}
  if(!points.has(e.pointerId))return
  if(e.type!=='pointermove'){points.delete(e.pointerId);begin();return}
  points.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(!start||!ctrl.enabled)return
  let mid=pair(),s=start,scale=Math.max(ctrl.minDistance,Math.min(ctrl.maxDistance,s.d*s.mid.d/mid.d))/s.d
  cam.position.copy(s.pos).sub(s.point).multiplyScalar(scale).add(s.point)
  ctrl.target.copy(s.target).sub(s.point).multiplyScalar(scale).add(s.point)
  cam.updateMatrixWorld();ray.setFromCamera(mid,cam)
  let next=ray.ray.intersectPlane(s.plane,new Vector3())
  if(next){let delta=s.point.clone().sub(next);cam.position.add(delta);ctrl.target.add(delta)}
  ctrl.update()
 }
 let events=['pointerdown','pointermove','pointerup','pointercancel','lostpointercapture']
 for(let type of events)canvas.addEventListener(type,gesture,true)
 let dispose=ctrl.dispose.bind(ctrl)
 ctrl.dispose=()=>{for(let type of events)canvas.removeEventListener(type,gesture,true);dispose()}
}
export function blankPair(){
 let last
 return e=>{
  let time=performance.now(),ok=e&&last&&time-last.time<410&&Math.hypot(last.x-e.clientX,last.y-e.clientY)<22
  last=e&&!ok?{time,x:e.clientX,y:e.clientY}:null
  return !!ok
 }
}

