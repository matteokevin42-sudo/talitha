import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Original procedural training mannequin. Coordinates are illustrative, not clinical measurements.
// The two half passes depict only the first part of §4.3, Checklist 33, point 17, Doyle & McCutcheon.
// https://opentextbc.ca/clinicalskills/chapter/4-2-simple-dressing-change/
// https://www.nice.org.uk/guidance/ng125/chapter/recommendations#postoperative-phase
export function dressing({mesh,ball,motions,step,wide=false}){
 const {sin,cos,abs,min,max,sqrt,exp,PI}=Math, tau=2*PI
 const sat=t=>max(0,min(1,t)),ease=t=>sat(t)**2*(3-2*sat(t)),gauss=x=>exp(-x*x)
 const scale=wide?.159:1,offset=wide?-.273:0
 const locate=(o,x=0,y=0,z=0)=>{o.position.set(offset+x*scale,y*scale,z*scale);return o}
 function part(name,col,g,x,y,z){
  if(!g.index)g.setIndex(Array.from({length:g.attributes.position.count},(_,i)=>i))
  const m=mesh(g,col,name);m.scale.setScalar(scale)
  return locate(m,x,y,z)
 }
 function oval(n,c,x,y,z,a,b=a,d=a){
  return locate(ball(n,c,0,0,0,a*scale,b*scale,d*scale),x,y,z)
 }
 function block(n,c,x,y,z,a,b,h,r=.04){
  return part(n,c,new RoundedBoxGeometry(a,b,h,1,r),x,y,z)
 }
 function strand(n,c,p,w,segments=12,sides=6){
  const line=new T.CatmullRomCurve3(p.map(v=>new T.Vector3(...v)))
  return part(n,c,new T.TubeGeometry(line,segments,w,sides,false))
 }
 // Indexed patches allow a dressing to curl and settle without reallocating its mesh.
 function patch(n,c,nu,nv,fn){
  const g=new T.BufferGeometry(),count=(nu+1)*(nv+1),idx=[]
  const p=new T.BufferAttribute(new Float32Array(count*3),3),rgb=new T.BufferAttribute(new Float32Array(count*3),3)
  const uv=new T.BufferAttribute(new Float32Array(count*2),2)
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){
   const a=j*(nu+1)+i,b=a+nu+1
   uv.setXY(a,i/nu,j/nv)
   if(i<nu&&j<nv)idx.push(a,a+1,b,b,a+1,b+1)
  }
  g.setIndex(idx);g.setAttribute('position',p);g.setAttribute('color',rgb);g.setAttribute('uv',uv)
  function update(t){
   for(let i=0;i<count;i++){
    const [x,y,z,r=1,h=r,b=h]=fn(uv.getX(i),uv.getY(i),t)
    p.setXYZ(i,x,y,z);if(!t)rgb.setXYZ(i,r,h,b)
   }
   p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
  }
  update(0)
  const m=part(n,c,g)
  m.material.vertexColors=true;m.material.roughness=.81
  return {m,update}
 }
 // Small repeatable fabric/skin microrelief for WebGL. Each texture shares the owner's lifetime.
 function relief(m,thread,rx,ry){
  if(wide)return
  const size=64,buf=new Uint8Array(size*size*4)
  for(let i=0;i<size*size;i++){
   const x=i%size,y=Math.floor(i/size),u=sin(x*PI*.5),v=sin(y*PI*.5)
   const q=126+(thread?31*u+33*v+22*sin((x+y)*PI*.25):25*sin(124*i+2*cos(218*i)))+12*sin(i*38.37)
   buf.set([q,q,q,255],i*4)
  }
  const tex=new T.DataTexture(buf,size,size)
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.repeat.set(rx,ry)
  tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipmapLinearFilter;tex.generateMipmaps=true;tex.needsUpdate=true
  m.material.bumpMap=tex;m.material.bumpScale=thread?.024:.008
  m.material.addEventListener('dispose',()=>tex.dispose())
 }
 const patient='Paziente simulato',bed='Letto',drape='Telo fenestrato',skin='Cute addominale'
 const cut='Incisione suturata',thread='Punti di sutura',old='Medicazione in sede',fresh='Medicazione nuova'
 const flesh=0xd49372
 const crest=(x,y)=>-.024*x*x-.095*y*y+.007*sin(x*5+.6)*cos(y*4)
 const mid=x=>.014*sin(3.2*x)+.005*sin(15*x)-.012*x
 const sutures=[-.861,-.617,-.374,-.129,.113,.352,.604,.845]

 if(wide){
  // Rounded bed, mattress, pillow, side rails and covered lower limbs.
  block(bed,0x38647b,1.72,0,-4.76,29.88,11.38,.69,.32)
  block(bed,0xe3edee,1.72,0,-3.96,29.64,11.16,1.15,.56)
  for(const s of [-1,1]){
   for(const x of [-10.65,11.04]){
    const edge=x===11.04?15.06:-6.01
    strand(bed,0x91acb9,[[x,s*5.45,-4.51],[x,s*5.45,-2.36],[x+.48,s*5.45,-1.96],[edge-.48,s*5.45,-1.96],[edge,s*5.45,-2.36],[edge,s*5.45,-4.51]],.109,24)
   }
   block(bed,0xaac7d3,1.72+14.69*s,0,-3.66,.35,11.21,2.38,.17)
  }
  block('Cuscino',0xc6d8df,-9.66,0,-2.74,5.51,7.44,1.34,.66)
  oval('Cuscino',0xe8f1f1,-9.71,0,-2.44,2.73,3.54,.75)
  // Skin at the neckline and a softly modelled face, in the same orientation as the field.
  oval(patient,flesh,-8.13,0,-1.32,1.64,.81,.76)
  const hx=-9.92,hz=-.66
  function face(x,y){
   const socket=gauss((x+.005)/.24)*gauss((abs(y)-.45)/.27)
   return hz+1.25*sqrt(max(0,1-(x/1.65)**2-(y/1.17)**2))-.129*socket+
     .084*gauss((x+.27)/.15)*gauss((abs(y)-.45)/.37)+
     .091*gauss((x-.4)/.31)*gauss((abs(y)-.58)/.32)+
     .163*gauss((x-1.11)/.34)*gauss(y/.51)+.253*gauss((x-.22)/.46)*gauss(y/.157)
  }
  patch(patient,0xdf9c79,44,40,(u,v)=>{
   let a=-tau*v,x=(2*u-1)*1.65,r=sqrt(max(0,1-(x/1.65)**2)),y=1.17*r*cos(a)
   let z=sin(a)>0?face(x,y):hz+1.25*sin(a)*r
   let q=.92+.07*cos(y*1.35)-.11*gauss(x/.33)*gauss((abs(y)-.46)/.34)
   return [hx+x,y,z,q,q-.09*gauss((x-.56)/.29),q]
  })
  oval(patient,0x54382f,hx-.52,0,hz-.28,1.33,1.24,1.24)
  oval(patient,0x5d4034,hx-1.22,0,hz+.28,.62,.97,.74)
  for(const s of [-1,1]){
   oval(patient,0xcd8766,hx+.17,s*1.14,hz-.04,.32,.178,.14)
   oval(patient,0xad6d53,hx+.13,s*1.16,hz+.043,.17,.087,.07)
   for(const brow of [false,true]){
    let ps=[]
    for(let i=0;i<=9;i++){
     const f=i/9,y=s*(.21+f*.46),x=brow?-.251-.072*sin(PI*f):.01+.045*sin(PI*f)
     ps.push([hx+x,y,face(x,y)+.014])
    }
    strand(patient,brow?0x62463c:0x603329,ps,brow?.04:.024)
   }
   oval(patient,0xcb8668,hx+.417,s*.109,face(.41,.109)-.006,.095,.102,.069)
  }
  strand(patient,0xa3514b,[-.29,-.16,0,.16,.29].map(y=>[hx+.79+.025*cos(12*y),y,face(.79,y)+.027]),.048)
  // Covered torso. The abdominal opening remains clear throughout the exercise.
  function limb(n,c,sections,wrinkle=.029){
   const path=new T.CatmullRomCurve3(sections.map(([x,y,z])=>new T.Vector3(x,y,z)))
   patch(n,c,36,26,(u,v)=>{
    const w=u*(sections.length-1),k=min(sections.length-2,Math.floor(w)),f=w-k
    const q=path.getPoint(u),a=-v*tau,b=1+wrinkle*(sin(u*38+sin(4*a))+sin(u*52+cos(3*a)))
    const rad=i=>(sections[k][i]*(1-f)+sections[k+1][i]*f)*b
    return [q.x,q.y+rad(3)*cos(a),q.z+rad(4)*sin(a),.92+.08*b]
   })
  }
  limb('Camice',0x5c9db1,[[-8.26,0,-1.51,.18,.18],[-7.62,0,-1.45,1.91,1.03],[-6.74,0,-1.51,3.08,1.48],[-4.3,0,-1.57,2.69,1.73],[-2.65,0,-1.7,2.35,1.56],[-1.88,0,-1.82,2.27,1.51]])
  for(const s of [-1,1]){
   limb('Camice',0x548ca2,[[-7.68,s*2.03,-1.54,.35,.34],[-6.86,s*2.79,-1.56,.86,.92],[-4.84,s*3.16,-1.86,.79,.78],[-3.70,s*3.36,-1.98,.67,.67],[-1.94,s*3.65,-2.14,.694,.675],[.84,s*3.85,-2.38,.44,.42]])
   oval(patient,flesh,1.46,s*3.826,-2.46,1.01,.538,.411)
   for(let f=0;f<4;f++)oval(patient,0xd18d67,2.504,s*(3.52+.19*f),-2.52,[.61,.71,.67,.51][f],.119,.17)
   oval(patient,flesh,1.88,s*3.34,-2.314,.49,.153,.136).rotation.z=-s*.49
   if(s<0)block('Braccialetto identificativo',0xf3f3e7,.759,s*3.84,-2.363,.301,.961,.97,.148)
  }
  block('Coperta',0xabc8ce,8.48,0,-2.6,14.67,7.45,1.69,.8)
  patch('Coperta',0xb7d8db,54,56,(u,v)=>{
   const x=1.82+13.95*u,y=8.36*(v-.5),f=1-ease((abs(y)-2.11)/2.07)
   const z=-2.86+f*(1.75+.76*gauss(u/.28)+.53*gauss((abs(y)-1.51)/.88)+.83*gauss((u-.86)/.082))
   const w=.085*sin(38*u+2.6*cos(y))+.059*sin(3*y+4*sin(8*u))+.037*sin(8*y+5*cos(16*u))
   const tuck=ease((x-3.42)/.92)
   return [x+.09*sin(y*2+9*u),y,(z+w-1.48*ease((u-.91)/.09))*tuck+(crest(x,y)-.195)*(1-tuck),.973+w*.25]
  })
 }

 // A curved support beneath a fenestrated, double-hemmed drape.
 const level=wide?36:116
 const field=patch(skin,0xe5a181,level,wide?24:78,(u,v)=>{
  const x=(u-.5)*4.2,y=(v-.5)*2.66,d=y-mid(x),l=1-ease((abs(x)-.94)/.12)
  const ridge=l*gauss((abs(d)-.05)/.048),halo=l*gauss(d/.161)
  const noise=sin(x*19+y*3)*cos(y*24+x*5)*.018+.009*sin(x*93+y*176)+.007*sin(72*x-97*y)
  const edge=ease((max(abs(x)/1.72,abs(y)/1.049)-.87)/.22)
  let pit=0
  for(const sx of sutures)pit+=gauss((sx-x)/.047)*gauss((abs(d)-.143)/.046)
  const z=crest(x,y)+.045*ridge-.016*pit+noise*.027
  const q=1+noise+.031*cos(y*8+x*5)-.27*edge-.14*pit
  return [x,y,z,q-.04*halo,q-.39*halo-.1*ridge,q-.277*halo]
 }).m
 field.material.roughness=.71;relief(field,false,4,3)
 function edge(a,ax,ay,p=5){
  const c=cos(a),s=sin(a),r=(abs(c)**p+abs(s)**p)**(-1/p)
  return [ax*c*r,ay*s*r]
 }
 function cloth(u,a){
  const [x0,y0]=edge(a,1.71,1.039),[x1,y1]=edge(a,wide?3.23:2.41,wide?3.176:1.923,8)
  const x=x0+(x1-x0)*u,y=y0+(y1-y0)*u
  const fold=(.029+.065*u)*(sin(a*13+2*u)+.56*sin(24*a-4*u)+.39*sin(46*a+5*u))
  return [x,y,crest(x,y)+.084+Math.max(-.052,fold*ease(u*4))+.04*gauss((u-.1)/.037)+.17*ease((-x-2.15)/.97),.88+.12*cos(3*u)+fold*.92]
 }
 // Closed sides and underside allow inspection from oblique and posterior viewpoints.
 patch(drape,0x30798b,wide?64:112,12,(u,v)=>{
  const [x,y,z]=cloth(1,tau*u),f=ease(v),fall=v<.74?1-.061*f:1-.061*f-.939*ease((v-.74)/.26)
  return [x*fall,y*fall,z+((wide?-3.19:-.885)-z)*ease(v/.74),1-.26*v]
 })
 const fabric=patch(drape,0x368a9a,wide?12:31,wide?64:148,(u,v)=>cloth(u,tau*v)).m
 relief(fabric,true,4,36)
 for(let [u,hue] of [[.008,0x68b6bd],[.09,0x63acb6],[.98,0x266c7a]]){
  strand(drape,hue,Array.from({length:105},(_,i)=>{let [x,y,z]=cloth(u,tau*i/104);return [x,y,z+.006]}),u===.008?.025:.014,156)
 }
 if(step>0&&step<5){
  // Raised irregular incision edges, a shallow central seam and individually tied sutures.
  patch(cut,0x8e3832,wide?37:94,10,(u,v)=>{
   const x=1.982*(u-.5),k=sin(PI*u)**.38,a=(v-.5)*2
   const y=mid(x)+k*a*(.041+.005*sin(35*x))
   const h=.024+.037*abs(a)**1.4+.004*sin(62*x)
   const q=.59+.84*abs(a)+.11*sin(x*54+2*a)
   return [x,y,crest(x,y)+h*k+.006,q,q*.87,q*.89]
  })
  for(const [j,x] of sutures.entries()){
   const y=mid(x),s=j%3===0?1:-1,z=crest(x,y),w=.156+.008*cos(j*3),tilt=.023*sin(j+2)
   const points=[[-tilt,-w,-.017],[-.5*tilt,-.093,.052],[0,0,.076],[.5*tilt,.096,.053],[tilt,w,-.017]]
   strand(thread,0x2d233a,points.map(([a,b,c])=>[x+a,y+s*b,z+c]),wide?.016:.011)
   oval(thread,0x302a40,x+.63*tilt,y+s*.112,z+.047,.028,.017,.024)
   if(!wide){
    for(const dir of [-1,1])strand(thread,0x392b45,[[x+.63*tilt,y+s*.112,z+.05],[x+dir*.035,y+s*.141,z+.082],[x+dir*(.07+.013*sin(j)),y+s*(.197+.02*dir*cos(j)),z+.089+.026*dir]],.008,7,5)
   }
  }
 }

 // Bordered dressing. The upper and lower surfaces follow the same moving fold.
 if([0,1,4,5].includes(step)){
  const before=step<=1,removing=step===1,applying=step===4
  const cover=before?old:fresh,pieces=[]
  for(const top of [true,false]){
   const m=patch(cover,top?(before?0xe8ddcc:0xf4f9f8):0xecefe9,wide?20:52,wide?20:44,(u,v,t)=>{
    const y=1.212*(v-.5),a=max(0,abs(y)-.496)
    const x=(u-.5)*2*(1.324+sqrt(max(0,.11*.11-a*a)))
    const f=max(abs(x)/1.148,abs(y)/.388),pad=1-ease((f-.93)*5)
    const edge=max(abs(x)/1.429,abs(y)/.606),taper=1-ease((edge-.924)/.075)
    const z=.01+taper*(top?.024+.101*pad:.001+.085*pad)
    const stitch=gauss((f-1.16)/.025),grain=.021*sin(193*u)*cos(98*v)+.012*sin(28*u+3*v)
    const shade=.91+.105*pad-.154*stitch+grain
    let yy=y,zz=z+crest(x,y)+.014*sin(23*u+5*v)*abs(y)
    if(removing){
     const crease=-.609+1.248*ease((t-.05)/2.966),ds=max(0,crease-y)
     if(ds){
      const r=.203,ang=min(2.46,ds/r),free=ds-r*ang
      yy=crease-(r-z)*sin(ang)-cos(ang)*free
      zz=crest(x,crease)+r-(r-z)*cos(ang)+sin(ang)*free
     }
     const lift=ease((t-2.92)/.87)
     yy+=.49*lift;zz+=.52*lift
    }
    if(applying){
     const up=1-ease(t/3.3),angle=up*.424
     yy=.858*up+y*cos(angle)-z*sin(angle)
     zz+=.819*up+y*sin(angle)+.288*abs(y)*(1-ease((t-2.7)/1.08))
    }
    return [x,yy,zz,shade,shade+.013*pad,shade+.02*pad]
   })
   if(top)relief(m.m,true,8,4)
   pieces.push(m)
  }
  let end=false
  if(removing||applying)motions.push(t=>{
   if(end&&t>=4)return
   end=t>=4
   const q=min(4,t)
   for(const item of pieces){
    item.update(q)
    if(removing){
     const alpha=1-ease((q-3.54)/.45)
     item.m.material.transparent=alpha<1;item.m.material.opacity=alpha
     item.m.visible=alpha>.001
    }
   }
  })
 }
 if(step===3){
  for(const s of [-1,1]){
   const title=s<0?'Garza sterile · 1':'Garza sterile · 2'
   const pieces=[]
   const add=(m,x,y,z)=>pieces.push({m,x,y,z})
   for(let i=0;i<3;i++){
    const face=block(title,[0xfffdf4,0xe2e5df,0xf7fbf9][i],0,0,0,.315-i*.035,.287,.086,.038)
    face.rotation.z=.13*i;relief(face,true,1,1);add(face,0,0,.069+.058*i)
   }
   for(let sign of [-1,1]){
    const shaft=strand('Pinza',0xc7d7e3,[[.031*sign,0,.17],[.038*sign,.14,.278],[.07*sign,.371,.431],[.099*sign,.77,.709],[0,1.265,1.08]],.025,20,8)
    shaft.material.metalness=.32;shaft.material.roughness=.26;add(shaft,0,0,0)
    const grip=block('Pinza',0x859eaf,0,0,0,.074,.524,.071,.032)
    grip.rotation.x=.61;add(grip,.081*sign,.737,.686)
   }
   function move(t){
    const f=(t-(s<0?0:2))*.5,p=ease((f-.201)/.575),up=1-ease(f/.196)+ease((f-.779)/.194)
    const x=1.032*s*p,y=mid(x)+.42*up,z=crest(x,y)+.082+.387*up
    const show=f>.005&&f<.995
    for(const {m,x:a,y:b,z:c} of pieces){
     m.visible=show
     if(show)locate(m,x+a,y+b,z+c)
    }
   }
   move(0);motions.push(move)
  }
 }
 // Preparation and charting are separate from the wound site.
 if(step===0||step===5){
  const prep=step===0,title=prep?'Materiale preparato':'Scheda assistenziale'
  const k=wide?2.36:1,x=wide?.52:0,y=wide?-7.10:-1.52,z=wide?-1.9:.088
  const plate=(c,a,b,w,h,d,r)=>block(title,c,x+k*a,y+k*b,z+d*k,w*k,h*k,r*k,.019*k)
  plate(0x466778,0,0,2.88,.79,.035,.092)
  plate(prep?0xb7dadd:0xf6f5ea,0,0,2.78,.709,.092,.032)
  if(prep){
   for(let i=0;i<3;i++)plate(0xf5f8ee,-.992+i*.021,-.021*i,.534,.514,.137+i*.044,.04)
   plate(0x86b9c9,-.185,0,.883,.546,.131,.037)
   plate(0xf1fbfd,-.185,0,.807,.473,.155,.037)
   plate(0x299393,-.185,.151,.664,.068,.181,.019)
   plate(0x598898,-.296,-.032,.361,.026,.186,.018)
   for(const s of [-1,1])strand(title,0x608396,[[x+.39*k,y+s*.124*k,z+.18*k],[x+.83*k,y+s*.075*k,z+.18*k],[x+1.197*k,y,z+.18*k]],.027*k)
  }else{
   plate(0x677c8e,-1.277,0,.12,.43,.144,.043)
   for(let row=0;row<3;row++){
    const yy=.166-row*.182
    plate(0x208882,-1.005,yy,.078,.078,.127,.012)
    plate(0x558290,-.192,yy,1.303-row*.16,.024,.127,.015)
   }
   const pen=plate(0x316582,.919,.008,.718,.068,.163,.067);pen.rotation.z=.646
  }
 }
}

