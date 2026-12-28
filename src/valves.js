import * as T from 'three'

export const valveSources = [
  ['Pozzoli et al. · Comparative Anatomy of Mitral and Tricuspid Valve · Frontiers in Cardiovascular Medicine, 2018','https://pmc.ncbi.nlm.nih.gov/articles/PMC6033960/'],
  ['De Paulis et al. · Surgical anatomy of the aortic valve and root · Annals of Cardiothoracic Surgery, 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6562095/'],
  ['Shen et al. · A geometric model for the human pulmonary valve in its fully open case · 2018','https://pmc.ncbi.nlm.nih.gov/articles/PMC6016897/'],
  ['Jelenc et al. · Comparison of pulmonary and aortic root and cusp dimensions in normal adults using computed tomography · 2024','https://pubmed.ncbi.nlm.nih.gov/39657909/'],
  ['OpenStax · Anatomy and Physiology 2e, § 19.3 Cardiac Cycle · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle'],
  ['NHLBI · How Blood Flows through the Heart · 25 giugno 2025','https://www.nhlbi.nih.gov/health/heart/blood-flow']
]

export const valveInfo = [
  ['Come leggere il movimento','Le valvole si aprono e si chiudono in risposta alle differenze di pressione. Durante il riempimento ventricolare si aprono mitrale e tricuspide. Durante l’eiezione si aprono aortica e polmonare. Nelle fasi isovolumetriche tutte sono chiuse.'],
  ['Mitrale · atrio sinistro → ventricolo sinistro','Il lembo anteriore e quello posteriore si incontrano lungo la linea di coaptazione. Sul posteriore cerca le tre porzioni P1, P2 e P3. Entrambi i gruppi papillari, anterolaterale e posteromediale, inviano corde ai due lembi. Le corde marginali raggiungono il bordo libero, quelle secondarie la faccia ventricolare.'],
  ['Tricuspide · atrio destro → ventricolo destro','Nel modello a tre lembi riconosci anteriore, posteriore e settale. Rispetto alla mitrale l’apparato sottovalvolare è più variabile. Alcune corde possono collegare il lembo settale direttamente al setto.'],
  ['Aortica e polmonare','Dal ventricolo sinistro il sangue passa nell’aorta, dal destro nel tronco polmonare. Qui ogni valvola semilunare ha tre cuspidi a tasca. Tra ciascuna cuspide e la parete arteriosa si trova un seno. Guarda lungo l’asse del vaso per osservare la chiusura centrale. In questo esempio la radice polmonare si restringe maggiormente verso la giunzione sinotubulare, come nella serie TC di Jelenc e colleghi.'],
  ['Limiti della ricostruzione','Sezioni locali orientate lungo il flusso. Il bordo tagliato lascia visibili le inserzioni dei lembi. Le forme e il numero delle corde sono esemplificativi. Sono esclusi gli osti coronarici e i tratti cardiaci adiacenti. Dimensioni, durata e traccianti sono fuori scala. Il rosso indica sangue più ossigenato, il blu meno ossigenato. Il movimento è qualitativo e non misura portate o pressioni.']
]

// Local long-axis sections. Sample both end states from the same material
// coordinates so chordal insertions stay on their leaflet during animation.
export function valves({mesh,ball,motions,n,actions,el,button,cam,ctrl}) {
  const {sin,cos,PI,exp,pow,abs,max,min}=Math, tau=2*PI
  const vec=(...a)=>new T.Vector3(...a), mix=(a,b,t)=>a+(b-a)*t
  const av=n<2, right=!!(n%2), tri=n===1, animated=[]
  const smooth=x=>{x=min(1,max(0,x));return x*x*(3-2*x)}
  const tone=(u,v)=>.98+.028*sin(23*u+11*v)+.021*sin(137*u+59*v)+.012*cos(241*v-503*u)
  const wallName=av?'Parete del ventricolo '+(tri?'destro':'sinistro'):right?'Tronco polmonare':'Radice aortica'
  const ringName=av?'Anello '+(tri?'tricuspidale':'mitralico'):'Inserzione delle cuspidi'
  const st=el(actions,'div')
  const phase=el(st,'small')
  phase.style.cssText='display:block;margin:10px 0 4px;font-weight:600'
  const stream=el(st,'div',['Atrio sinistro → ventricolo sinistro','Atrio destro → ventricolo destro','Ventricolo sinistro → aorta','Ventricolo destro → tronco polmonare'][n])
  stream.style.cssText='font-size:.87em;margin-bottom:8px;color:'+(right?'#97c3ff':'#ffb8ae')
  if(cam&&ctrl){
    const look=(p)=>{cam.position.copy(p.normalize().multiplyScalar(ctrl.getDistance()));ctrl.target.set(0,0,0);ctrl.update()}
    button(st,'Sezione',()=>look(vec(0,.12,1)))
    button(st,av?'Dall’atrio':'Dal vaso',()=>look(vec(0,1,.001)))
  }
  // An indexed grid, including normal interpolation for the software renderer.
  function sheet(name,col,U,V,point,lit=tone,moving=false,alpha=1){
    let idx=[],colors=[],coords=[[],[]]
    for(let i=0;i<=U;i++)for(let j=0;j<=V;j++){
      const u=i/U,v=j/V,k=i*(V+1)+j
      point(u,v,0).toArray(coords[0],3*k)
      if(moving)point(u,v,1).toArray(coords[1],3*k)
      const light=lit(u,v)
      colors.push(light,light,light)
      if(i<U&&j<V)idx.push(k,k+1,k+V+1,k+V+1,k+1,k+V+2)
    }
    let geo=new T.BufferGeometry()
    geo.setIndex(idx)
    geo.setAttribute('color',new T.Float32BufferAttribute(colors,3))
    geo.setAttribute('position',new T.Float32BufferAttribute(coords[0],3))
    geo.computeVertexNormals()
    if(moving){
      let a=geo.attributes.position,b=geo.attributes.normal
      const pa=a.array.slice(),na=b.array.slice()
      a.array.set(coords[1]);geo.computeVertexNormals()
      const pb=a.array.slice(),nb=b.array.slice()
      a.setUsage(T.DynamicDrawUsage);b.setUsage(T.DynamicDrawUsage)
      geo.boundingSphere=new T.Sphere(vec(),3)
      animated.push(k=>{
        for(let i=0;i<pa.length;i++){
          a.array[i]=mix(pa[i],pb[i],k)
          b.array[i]=mix(na[i],nb[i],k)
        }
        a.needsUpdate=b.needsUpdate=true
      })
    }
    const m=mesh(geo,col,name,0,0,0,alpha)
    m.material.vertexColors=true
    m.material.roughness=av?.5:.43
    return m
  }
  // Swept profile with an explicit reference vector so both states share
  // the same radial frame (particularly important on very thin chordae).
  function sweep(name,col,curve,r,U=10,V=6,moving=false,axis=vec(0,1,0),lit=tone){
    const frames=[new Map(),new Map()]
    function point(u,v,k){
      let f=frames[k].get(u)
      if(!f){
        const p=curve(u,k)
        const tan=curve(min(1,u+.0003),k).sub(curve(max(0,u-.0003),k)).normalize()
        const a=tan.clone().cross(axis).normalize()
        if(a.lengthSq()<.5)a.crossVectors(tan,vec(1,0,0)).normalize()
        const b=tan.clone().cross(a).normalize()
        f={p,a,b};frames[k].set(u,f)
      }
      const radius=typeof r==='function'?r(u,v):r
      return f.p.clone().addScaledVector(f.a,radius*cos(tau*v)).addScaledVector(f.b,radius*sin(tau*v))
    }
    return sheet(name,col,U,V,point,lit,moving)
  }
  const width=av?(tri?.165:.31):.134
  const gap=av?1.12:1.04
  // Graded endocardial shading and a separate cut surface on each margin.
  function wall(p,steps=48){
    const angle=u=>PI/2+gap+u*(tau-2*gap)
    sheet(wallName,av?0xcc6259:0xda8274,80,steps,(u,v)=>p(angle(u),v,0),(u,v)=>tone(u,v)*(.77+.08*cos(tau*u)+.2*v+.042*sin(210*u+3*cos(v*9))))
    sheet(wallName,av?0x9e4037:0xb7584d,80,steps,(u,v)=>p(angle(u),v,1))
    for(let side of [0,1]){
      sheet(wallName,av?0xe48a72:0xf2a78d,11,steps,(u,v)=>p(angle(side),v,u),(u,v)=>tone(u,v)*(.95+.044*sin(48*u+6*sin(8*v))+.062*cos(120*v+11*u)))
      sheet(wallName,0xe89c7b,80,7,(u,v)=>p(angle(u),side,v))
    }
  }
  // A pair of shared commissures bound each contiguous leaflet. In closure
  // the entire free edge follows the same seam as its neighbour.
  const angles=av?(tri?[.17,2.77,4.52,.17+tau]:[.30,PI-.30,tau+.30]):[PI/6,5*PI/6,3*PI/2,PI/6+tau]
  function ann(a){
    let x=1.1*cos(a),z=.9*sin(a)
    if(!av){
      const y=.44-.97*(1+cos(3*(a-PI/2)))/2
      return root(a,(y+1.41)/2.86,0)
    }
    if(!tri&&z>0)z*=1-.23*sin(a)**2
    if(tri){x*=1.02;z*=1.10}
    return vec(x,.86-(tri?.066:.136)*cos(2*a)+.026*sin(3*a),z)
  }
  function ventricular(a,v,s=0){
    const rim=ann(a)
    const f=smooth((v-.66)/.34)
    const r=(.24*smooth(v/.17)+1.20*pow(max(0,sin(v*2.33)),.475))*(1-f)+f
    const w=width*(.72+.28*sin(v*PI))*smooth(v/.04)
    const ridges=.035*sin(24*a+4*v)*sin(PI*v)**2+.014*cos(38*a-9*v)*sin(PI*v)
    let x=r*rim.x+(w*s+ridges)*cos(a)+.21*(1-v)**2
    let y=mix(-1.75,rim.y,v)-s*.075*(1-v)
    let z=r*rim.z+(w*s+ridges)*sin(a)
    return vec(x,y,z)
  }
  function root(a,v,s=0){
    const y=mix(-1.41,1.45,v)
    const lobes=.5+.5*cos(3*(a-PI/2))
    const taper=right?.11-.19*smooth(y+.47):-.045+.09*smooth(y+.47)
    const rad=1+taper+.32*exp(-((y-.08)**2)/.26)*lobes+.08*exp(-((y+1.4)**2)/.19)+width*s
    return vec(rad*cos(a),y,rad*sin(a))
  }
  if(av){
    wall(ventricular)
    const atrium=tri?'Parete dell’atrio destro':'Parete dell’atrio sinistro'
    function atrial(a,v,s){
      const p=ann(a),r=.44*sin(v*1.61)+s*.115
      return p.add(vec(cos(a)*r,.73*v,sin(a)*r))
    }
    const angle=u=>PI/2+gap+u*(tau-2*gap)
    for(let side of [0,1]){
      sheet(atrium,side?0xa64b40:0xcd7164,70,17,(u,v)=>atrial(angle(u),v,side))
      sheet(atrium,0xf2a387,5,17,(u,v)=>atrial(angle(side),v,u))
    }
    sheet(atrium,0xf7a48a,70,4,(u,v)=>atrial(angle(u),1,v))
    // Trabeculations sampled on the endocardium instead of unconnected beads.
    for(let j=0;j<20;j++){
      const a=angle(.06+.88*j/19),b=.048+.20*(.5+.5*sin(j*4.8))
      sweep('Trabecole carnee',j%3===0?0xad5149:0xba5d51,u=>{
        let q=a+.13*sin(PI*u+j*2.4)+.04*u
        let p=ventricular(q,b+u*(.29+.17*cos(j*2.61)),0)
        return p.addScaledVector(vec(cos(q),0,sin(q)),-.042*sin(PI*u))
      },u=>(.034+.012*sin(9*j)+.01*(tri?1:0))*pow(max(0,sin(PI*u)),.37),15,7,false,vec(0,0,1))
    }
  }else{
    wall(root)
    // The thin anterior sinus is translucent to retain the anterior cusp's hinge.
    sheet('Parete anteriore del seno',0xe8a588,48,20,(u,v)=>root(PI/2-gap+2*gap*u,.29+.39*v),tone,false,.14).raycast=()=>{}
  }
  sweep(ringName,av?0xe3ac7f:0xf1ba8c,u=>ann(u*tau),av?.038:.021,120,8)
  const labels=[
    ['Lembo anteriore','Lembo posteriore'],
    ['Lembo anteriore','Lembo posteriore','Lembo settale'],
    ['Cuspide coronarica destra','Cuspide non coronarica','Cuspide coronarica sinistra'],
    ['Cuspide anteriore','Cuspide destra','Cuspide sinistra']
  ][n]
  const leaves=[]
  for(let i=0;i<labels.length;i++){
    const a=angles[i],b=angles[i+1],start=ann(a),end=ann(b)
    function surface(u,v,k){
      const angle=mix(a,b,u),edge=ann(angle),arc=sin(PI*u)
      const scallop=n===0?.14*(exp(-(((u-.34)/.029)**2))+exp(-(((u-.66)/.029)**2))):0
      let contact
      if(!tri&&av){
        contact=start.clone().lerp(end,(1-cos(PI*u))/2)
        contact.z-=.399*arc**2+.42*scallop
        contact.y-=.15*arc+.036*sin(PI*u*3)**2
      }else{
        const centre=vec(0,av?.50:right?.028:.23,av?-.04:0)
        contact=(u<.5?start:end).clone().lerp(centre,1-abs(2*u-1))
      }
      const open=edge.clone()
      if(av){
        open.x*=1-.28*arc
        open.z*=1-.34*arc+(i===1?scallop:0)
        open.y-=(tri?.88:i===0?.955:.78)*pow(arc,.75)
      }else{
        const r=(right?.92:1.045)-.12*arc
        open.set(r*cos(angle),.44+.09*arc,r*sin(angle))
      }
      let p=edge.clone().lerp(contact.lerp(open,k),v)
      const belly=sin(v*PI)*arc
      const fold=.017*sin(45*u+1.4*sin(17*u))*arc*sin(PI*v*.8)
      p.y+=(av?.095:-.149)*belly+scallop*(i===0?0:k)*pow(v,3)+fold*(1-v)
      const bump=(av?.037:.142)*belly+fold*v
      p.x+=bump*cos(angle)
      p.z+=bump*sin(angle)
      return p
    }
    leaves.push(surface)
    sheet(labels[i],[0xffe6c1,0xeec29c,0xf9dfba][i],48,19,surface,(u,v)=>tone(u,v)*(.99+.031*cos(94*u+3*sin(v*3))+.033*sin(30*v+u*7)),true)
    sweep(labels[i],0xffe6bd,(u,k)=>surface(u,1,k),u=>av?.014:.016+.024*exp(-((u-.5)**2)/.0012),64,7,true)
  }
  if(av){
    const pmTitles=tri?['Papillare settale','Papillare anteriore','Papillare posteriore']:['Papillare anterolaterale','Papillare posteromediale']
    const tips=[]
    const limits=tri?[.05,3.04,4.52]:[.12,3.03]
    for(let j=0;j<limits.length;j++){
      const a=limits[j],name=pmTitles[j]
      const base=ventricular(a,.206),tip=vec(.88*cos(a),tri&&j===0?-.75:-.59+.049*j,.55*sin(a))
      const girth=tri?(j===1?.184:.139):.188
      // The broad root merges into the wall. The narrower top meets the cords.
      sweep(name,0xcf6759,u=>{
        const arc=.045*sin(PI*u)
        return base.clone().lerp(tip,u).add(vec(-cos(a)*arc,0,-sin(a)*arc))
      },(u,v)=>girth*(1.15-.53*u+.062*cos(6*PI*v+u*6)+.14*sin(PI*u)),20,18,false,vec(0,0,1))
      ball(name,0xd97564,...tip.toArray(),girth*.64,girth*.66,girth*.64)
      tips.push(tip)
    }
    for(let i=0;i<leaves.length;i++){
      const S=leaves[i]
      for(let j=0;j<8;j++){
        const u=(j+.5)/8
        const h=tri&&i===2&&(j===2||j===3)
        const p=h?ventricular(5.56+.12*j,.455):tips[(i+(j>=4?1:0))%tips.length].clone()
        p.x+=.056*cos(j*3.97);p.z+=.044*sin(j*2.81)
        const name=h?'Corde settali dirette':'Corde tendinee marginali'
        if(tri){
          sweep(name,0xf3daaa,(t,k)=>p.clone().lerp(S(u,1,k),t),.009,3,6,true,vec(0,0,1))
        }else{
          const fork=k=>p.clone().lerp(S(u,1,k),.62)
          sweep(name,0xeacf9d,(t,k)=>p.clone().lerp(fork(k),t),.013,3,6,true,vec(0,0,1))
          for(let offset of [-.034,.034])sweep(name,0xffe5b3,(t,k)=>fork(k).lerp(S(u+offset,1,k),t),.008,3,5,true,vec(0,0,1))
          if(j%4===2)sweep('Corde tendinee secondarie',0xf3c99e,(t,k)=>p.clone().lerp(S(u,.71,k),t),.016,4,7,true,vec(0,0,1))
        }
      }
    }
  }
  // Blood markers traverse the opening only during the selected valve's
  // forward flow window. They disappear at each end of the local section.
  const markers=[]
  for(let i=0;i<15;i++){
    const cell=mesh(new T.SphereGeometry(1,10,7),right?0x519fed:0xf33636,'sangue in movimento')
    cell.raycast=()=>{}
    cell.material.emissive.setHex(right?0x0b284a:0x5a0b0b)
    markers.push(cell)
  }
  let prev=-1,previousTitle='',trace=true
  const traces=el(st,'label')
  traces.style.cssText='display:flex;align-items:center;gap:8px;margin:6px 0 9px;color:#c9dce6;font-size:.86em'
  const show=el(traces,'input')
  show.type='checkbox';show.checked=true
  show.style.cssText='width:17px;margin:0;accent-color:#51d5c3'
  el(traces,'span','Mostra il flusso')
  let time=0
  const tick=t=>{
    time=t
    const q=(t/3.3+(av?.62:.18))%1
    const u=av?(q-.45)/.55:(q-.075)/.30
    const opening=smooth(u/.15)*smooth((1-u)/.15)
    if(opening!==prev){for(let f of animated)f(opening);prev=opening}
    const label=q<.075?'Contrazione isovolumetrica':q<.375?'Sistole · eiezione':q<.45?'Rilasciamento isovolumetrico':'Diastole · riempimento'
    if(previousTitle!==label){phase.textContent=label;previousTitle=label}
    markers.forEach((m,i)=>{
      const f=(u-.078-.36*i/14)/.48
      const s=trace?.068*smooth(f/.12)*smooth((1-f)/.12):0
      m.scale.set(s,.59*s,s)
      if(!s)return
      const phi=2.4*i+f*.42,r=(.12+.043*(i%5))*(1+.45*abs(2*f-1))
      m.position.set(r*cos(phi),av?1.52-2.94*f:-1.38+2.78*f,r*sin(phi)*(av?.77:1))
      m.rotation.set(i*.3+f,phi,.32-i*.2)
    })
  }
  show.onchange=()=>{trace=show.checked;tick(time);ctrl?.dispatchEvent({type:'change'})}
  motions.push(tick);tick(0)
}

