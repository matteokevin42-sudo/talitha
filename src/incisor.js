import * as T from 'three'
export const toothCard=['Incisivo e carie','Arcata superiore','dente denti smalto dentina polpa radice cemento carie parodonto cavità dentale',['Incisivo in sezione','Demineralizzazione','Cavità nella dentina'],[
 ['Orientamento','Incisivo superiore, radice in alto e margine incisale in basso. È una ricostruzione didattica generica. Le dimensioni di cemento, legamento e vasi sono accentuate.'],
 ['Tessuti','Lo smalto riveste la corona. Il cemento riveste la radice e il legamento parodontale la collega all’osso alveolare. La dentina circonda la polpa, che contiene nervi e vasi.'],
 ['Carie','Gli acidi prodotti dai batteri della placca a partire dagli zuccheri possono causare perdita di minerali. Una macchia bianca iniziale può arrestarsi o regredire. Una cavità indica una perdita strutturale. Qui si vede un esempio di estensione nella dentina, senza esposizione pulpare.'],
 ['Prevenzione','Fluoro, igiene orale e riduzione delle esposizioni frequenti agli zuccheri favoriscono la prevenzione. Il modello non misura la profondità di una lesione clinica.']
],[['NIH · NIDCR · Tooth Decay','https://www.nidcr.nih.gov/health-info/tooth-decay'],['StatPearls · Histology, Tooth','https://www.ncbi.nlm.nih.gov/books/NBK572055/'],['StatPearls · Anatomy, Head and Neck, Teeth','https://www.ncbi.nlm.nih.gov/books/NBK557543/']]]
export function incisor({mesh,n}){
 const {sin,cos,PI,exp}=Math
 // apex to incisal edge, y, half width, buccolingual depth, pulp, surface
 const rows=[[1.66,.067,.07,.032,.018],[1.55,.14,.15,.036,.03],[1.19,.25,.25,.055,.034],[.64,.35,.34,.087,.032],[.08,.42,.4,.136,.026],[-.26,.46,.39,.18,.018],[-.47,.548,.398,.212,.08],[-.82,.601,.34,.22,.11],[-1.04,.62,.268,.169,.125],[-1.12,.625,.24,.02,.13],[-1.15,.627,.23,0,.137],[-1.42,.64,.16,0,.16],[-1.58,.63,.096,0,.17],[-1.62,.59,.056,0,.18]]
 function section(label,tint,first,last,get){
  let p=[],rgb=[],idx=[],N=48,M=12*(last-first),w=N+1
  const square=(a,b,c,d)=>idx.push(a,b,d,b,c,d)
  for(let i=0;i<=M;i++){
   let f=first+i/12,j=Math.min(rows.length-2,Math.floor(f)),[y,x,z,u,s]=rows[j].map((v,k)=>v+(rows[j+1][k]-v)*(f-j))
   for(let b=0;b<2;b++)for(let q=0;q<=N;q++){
    let a=PI*q/N,[r,d]=get(x,z,u,s,y,b)
    let fleck=exp(-(((y+.74)/.156)**2)-(a/.34)**2)
    let caries=n===2&&f>=5?fleck*(1+.035*sin(y*90+sin(a*25))):0
    let edge=x-caries*.282
    let depth=label==='Smalto'||label==='Dentina'
    let R=depth?Math.min(r,edge):r
    let power=y<-.26?.68:1
    let X=R*Math.sign(cos(a))*Math.pow(Math.abs(cos(a)),power)
    let surface=label==='Dentina'&&f>10?-.002:0
    p.push(X+.084*Math.max(0,y-.45)**2,y,surface-d*Math.pow(sin(a),power))
    let color=new T.Color(tint)
    if(depth&&n&&r>=edge-.007)color.lerp(new T.Color(n===2?0x783c21:0xffffff),Math.min(1,fleck*3))
    color.multiplyScalar(.975+.025*sin(99*y+5*cos(16*a)))
    rgb.push(color.r,color.g,color.b)
    let t=p.length/3-1
    if(i&&q)b?square(t,t-1,t-1-2*w,t-2*w):square(t,t-2*w,t-1-2*w,t-1)
    if(b&&i&&(q===0||q===N))q?square(t,t-2*w,t-3*w,t-w):square(t,t-w,t-3*w,t-2*w)
    if(b&&q&&(i===0||i===M))square(t,t-w,t-w-1,t-1)
   }
  }
  let g=new T.BufferGeometry()
  g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(rgb,3));g.computeVertexNormals()
  let m=mesh(g,0xffffff,label);m.material.vertexColors=true;m.material.roughness=label==='Smalto'?.28:.65
 }
 const hard=(x,z,u,s,y,b)=>b?[x,z]:[x-s,Math.max(0,z-s)]
 section('Smalto',0xeee0bf,5,13,hard)
 section('Cemento',0xd3b490,0,5,hard)
 section('Dentina',0xe8b669,0,12,(x,z,u,s,y,b)=>b?[x-s,Math.max(0,z-s)]:[u,u*.67])
 section('Polpa',0xb73441,0,10,(x,z,u,s,y,b)=>b?[u,u*.67]:[0,0])
 section('Legamento parodontale',0xb46056,0,4,(x,z,u,s,y,b)=>[x+b*.055,z+b*.055])
 section('Osso alveolare',0xe9ccac,0,4,(x,z,u,s,y,b)=>[b?.95:x+.055,b?.74:z+.055])
 section('Gengiva',0xd67a79,4,6,(x,z,u,s,y,b)=>[b?.99-.35*((.08-y)/.55)**2:x,b?.78-.29*((.08-y)/.55)**2:z])
 for(let i of [-1,0,1]){
  let path=Array.from({length:36},(_,j)=>new T.Vector3(.084*Math.max(0,1.4-j*.081)**2+i*(.016+.0012*j)+.004*sin(j),1.85-j*.081,.008))
  mesh(new T.TubeGeometry(new T.CatmullRomCurve3(path),54,.008,8),[0xad1622,0xffd24f,0x554080][i+1],i?'Vasi pulpari':'Fibre nervose')
 }
}

