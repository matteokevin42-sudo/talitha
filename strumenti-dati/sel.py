import json,re
d=json.load(open('/home/claude/talitha/risorse/dataM.json'));h={x[0]:g for g in d for x in d[g]}
inv=json.load(open('inv.json'))
no=re.compile(r"hair|Eyelash|line$|axis|planes?$|^Cross Sec|Bezier|profile|picture|-path|-curve|ucleus pulposus|vertebral disc|segment of eyeball",re.I)
A=[];F=[]
for n,t,p,c,m,v in inv:
  if t in('MESH','CURVE'):
    if n in h and h[n]!='Muscoli':continue
    if any('Skin' in x for x in m) or (m and m[0] in('Directions','Movement','Planes','Lines','Black')):continue
    if re.search(r'\.(l|r|[oe]\d?[lr]|i)$',n) or '.' not in n:
      if not no.search(re.sub(r'\.\w+$','',n)):A.append(n)
  elif t=='FONT' and re.search(r'\.s$',n) and '1: Skeletal system' in c:F.append(n)
bones={p for n,t,p,c,m,v in inv if n in F}
json.dump([A,F],open('sel.json','w'));print(len(A),len(F),len([a for a in A if a.endswith('.i')]),F[:8])
