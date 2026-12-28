import * as T from 'three'
const {abs,exp,sin,cos}=Math
export function surface(parts){
 let vertices=[],indices=[]
 for(const m of parts){
  const pos=m.geometry.attributes.position,offset=vertices.length/3
  for(let i=0;i<pos.count;i++)vertices.push(pos.getX(i)+m.position.x,pos.getY(i)+m.position.y,pos.getZ(i)+m.position.z)
  for(const i of m.geometry.index.array)indices.push(i+offset)
 }
 if(!vertices.length)throw Error('Superficie non caricata')
 let g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals()
 return g
}
export function reshape(g,base,n,intensity,deep){
 let p=g.attributes.position
 for(let i=0;i<p.count;i++){
  const x=base[3*i],y=base[3*i+1],z=base[3*i+2]
  const abdomen=exp(-(((y-1.025)/.17)**2)),hip=exp(-(((y-.82)/.186)**2))
  const trunk=1/(1+exp((abs(x)-.187)*88)),front=1/(1+exp(-z*55))
  const sub=n===1?intensity:n===2?intensity*.15:0,vis=n===2?intensity:n===1?intensity*.08:0
  const dx=trunk*(sub*(.32*abdomen+.23*hip)+vis*.23*abdomen)
  const dz=trunk*(sub*(.38*abdomen+.23*hip)+vis*abdomen*(.14+.52*front))
  const scale=deep?9.6:2.86
  p.setXYZ(i,scale*x*(1+dx),scale*(y-(deep?1.048:.855)),scale*z*(1+dz))
 }
 p.needsUpdate=true;g.computeVertexNormals();g.computeBoundingSphere()
}
export function adiposity({n,mesh,actions,button,el},body,state,redraw,dirty){
 const {skin,gut,sex}=body,deep=state.deep
 let g=surface(skin),base=g.attributes.position.array.slice()
 if(!deep||!state.bare){let outer=mesh(g,0x6797a9,'Profilo corporeo',0,0,0,deep?.105:1);outer.material.roughness=.85}
 const row=el(actions,'div')
 button(row,deep?'Corpo intero':'Esplora addome',()=>{state.deep=!deep;redraw()})
 button(row,'Vista laterale',()=>state.side())
 el(actions,'small',(sex==='F'?'Donna':'Uomo')+' · Cambia modello nell’atlante. La superficie azzurra mostra il profilo. Le proporzioni sono illustrative.')
 let coat,visceral,clearance=0
 if(deep){
  button(row,state.bare?'Mostra depositi':'Solo organi',()=>{state.bare=!state.bare;redraw()})
  let front=-Infinity
  for(const m of gut){
   let a=surface([m]);a.translate(0,-1.048,0);a.scale(9.6,9.6,9.6)
   a.computeBoundingBox()
   if(!['Liver','Stomach'].includes(m.name))front=Math.max(front,a.boundingBox.max.z)
   mesh(a,m.userData.baseColor,m.userData.it)
  }
  if(!state.bare){
  // Anterior patch follows the surface. The cut edge is schematic, not a CT segmentation.
  let triangles=[],vertices=[],ix=g.index.array
  const planes=[[0,-.006,-1],[0,-.18,1],[1,.83,1],[1,1.225,-1],[2,-.035,1]]
  for(let i=0;i<ix.length;i+=3){
   if([0,1,2].every(j=>base[ix[i+j]*3+1]<.83||base[ix[i+j]*3+1]>1.225))continue
   let poly=[0,1,2].map(j=>{let k=ix[i+j]*3;return [base[k],base[k+1],base[k+2]]})
   for(let [axis,edge,side] of planes){
    if(!poly.length)break
    let clipped=[],prev=poly.at(-1),inside=side*(prev[axis]-edge)>=0
    for(let pt of poly){
     let keep=side*(pt[axis]-edge)>=0
     if(keep!==inside){
      let t=(edge-prev[axis])/(pt[axis]-prev[axis])
      clipped.push(prev.map((r,j)=>r+t*(pt[j]-r)))
     }
     if(keep)clipped.push(pt)
     prev=pt;inside=keep
    }
    poly=clipped
   }
   if(poly.length<3)continue
   let start=vertices.length/3
   for(let v of poly)vertices.push(...v)
   for(let j=2;j<poly.length;j++)triangles.push(start,start+j-1,start+j)
  }
  let shell=new T.BufferGeometry()
  shell.setAttribute('position',new T.Float32BufferAttribute(vertices,3));shell.setIndex(triangles)
  coat=mesh(shell,0xfac46c,'Sottocute · finestra schematica')
  coat.userData.rest=shell.attributes.position.array.slice()
  clearance=front+.055
  let pad=new T.PlaneGeometry(.184,.164,72,56),p=pad.attributes.position
  for(let i=0;i<p.count;i++){
   let x=p.getX(i),y=p.getY(i),rug=.0028*sin(340*x+sin(y*184))*cos(y*212+sin(62*x))+.002*cos(326*y+x*24)+.0018*sin(560*x+200*y)*sin(320*y)
   p.setXYZ(i,x*(1-.22*(y/.082)**2)+.003*sin(y*173),y-.009*cos(x*28)+rug,.089-.009*(x/.092)**2+rug)
  }
  pad.computeVertexNormals()
  visceral=mesh(pad,0xd99035,'Adipe viscerale · sede omentale schematica',0,-.21,0,.78)
  el(actions,'p','Giallo chiaro sul lato destro del soggetto, campione di sottocute. Arancio davanti alle anse, deposito omentale illustrativo. Isola un deposito per studiarne la posizione. Lo spessore non è misurato.')
 }
 }
 function deform(){
  if(deep&&state.bare){g.dispose();return}
  reshape(g,base,n,state.amount,deep)
  if(coat){
   reshape(coat.geometry,coat.userData.rest,n,state.amount,true);coat.scale.set(.97,1,.97)
   let factor=n===2?state.amount:.04
   visceral.scale.set(8.7+factor,7.4+factor*2,9.6+factor*.8)
   visceral.position.z=clearance-.071*9.6
  }
  dirty()
 }
 if(n&&!(deep&&state.bare)){
  let label=el(actions,'label','Variazione del profilo'),range=el(label,'input')
  range.type='range';range.min=0;range.max=100;range.value=state.amount*100;range.style.width='100%'
  range.oninput=()=>{state.amount=+range.value/100;deform()}
 }
 deform()
}

