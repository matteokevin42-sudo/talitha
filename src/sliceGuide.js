// Pick a point actually inside each annotated component. A centroid can fall
// outside a hollow structure, so use the centre of its longest visible run.
export function planeLabels(mask,size,axis,level){
 const u=axis===0?1:0,v=axis===2?1:2,stride=[1,size[0],size[0]*size[1]],rows=new Map()
 for(let y=0;y<size[v];y++){
  let last=0,length=0,base=y*stride[v]+level*stride[axis]
  for(let x=0;x<size[u];x++){
   let code=mask[base+x*stride[u]]
   length=code===last?length+1:1;last=code
   if(!code)continue
   let row=rows.get(code)
   if(!row){row={code,count:0,run:0,p:[0,0,0]};rows.set(code,row)}
   row.count++
   if(length>row.run){row.run=length;row.p[axis]=level;row.p[u]=x-Math.floor(length/2);row.p[v]=y}
  }
 }
 return [...rows.values()].sort((a,b)=>b.count-a.count)
}

