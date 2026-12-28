// Axis-aligned maximum over signed, unwindowed samples. Clip at volume edges.
export function slab(size,p,axis,radius){
 let stride=[1,size[0],size[0]*size[1]][axis],lo=-Math.min(p[axis],radius),hi=Math.min(size[axis]-1-p[axis],radius)
 return {count:hi-lo+1,read(data,index){
  let peak=data[index+lo*stride]
  for(let n=lo+1;n<=hi;n++)peak=Math.max(peak,data[index+n*stride])
  return peak
 }}
}

