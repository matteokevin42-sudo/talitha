import bpy,json,re
bpy.ops.wm.read_factory_settings(use_empty=True)
with bpy.data.libraries.load('Z-Anatomy/Startup.blend') as (a,b): b.objects=list(a.objects); b.collections=list(a.collections)
out=[]
for o in bpy.data.objects:
    out.append([o.name,o.type,o.parent.name if o.parent else '',[c.name for c in o.users_collection][:3],[m.name for m in o.data.materials if m] if o.type in('MESH','CURVE') else [], len(o.data.vertices) if o.type=='MESH' else 0])
json.dump(out,open('inv.json','w'))
from collections import Counter
print(Counter(x[1] for x in out)); print(Counter(re.search(r'\.\w+$',x[0]).group(0) if re.search(r'\.\w+$',x[0]) else '' for x in out if x[1] in('MESH','CURVE')).most_common(30))
