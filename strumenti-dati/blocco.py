import bpy,json,re,numpy as np,pickle,sys
k=int(sys.argv[1]);N=150
A,F=json.load(open('sel.json'));names=(A+F)[k*N:k*N+N]
bpy.ops.wm.read_factory_settings(use_empty=True)
with bpy.data.libraries.load('Z-Anatomy/Startup.blend') as (a,b): b.objects=names
s=bpy.context.scene;out={}
for o in b.objects:
  if not o:continue
  s.collection.objects.link(o);o.hide_viewport=False
  for m in o.modifiers:
    if m.type in('SUBSURF','MULTIRES'):m.levels=1 if o.type=='MESH' and len(o.data.vertices)<3000 else 0
    if m.type=='BOOLEAN':m.show_viewport=False
d=bpy.context.evaluated_depsgraph_get()
for o in b.objects:
  if not o:continue
  ob=o.evaluated_get(d);M=np.array(ob.matrix_world);par=o.parent.name if o.parent else ''
  if o.type=='FONT':out[o.name]=dict(tipo='F',par=par,loc=M[:3,3].tolist());continue
  me=ob.to_mesh()
  if me is None:continue
  n=len(me.vertices);t=len(me.loop_triangles);a=np.empty(3*n,'f');me.vertices.foreach_get('co',a);v=a.reshape(-1,3)@M[:3,:3].T+M[:3,3]
  ix=np.empty(3*t,'i');mi=np.empty(t,'i')
  if t:me.loop_triangles.foreach_get('vertices',ix);me.loop_triangles.foreach_get('material_index',mi)
  ix=ix.reshape(-1,3)
  if np.linalg.det(M[:3,:3])<0:ix=ix[:,::-1]
  out[o.name]=dict(tipo='M',par=par,v=v.astype('f'),i=ix,m=mi,mat=[m.name if m else '' for m in me.materials]);ob.to_mesh_clear()
pickle.dump(out,open('geo/%d.pkl'%k,'wb'));print(k,len(out),flush=True)
