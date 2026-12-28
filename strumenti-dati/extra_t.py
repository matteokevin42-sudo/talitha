import json,re
inv=json.load(open('inv.json'));P={x[0]:x for x in inv}
F=[n for n,t,p,c,m,v in inv if t=='FONT' and n.endswith('.t') and '1: Skeletal system' in c and not p.endswith('.r')]
A=[n[:-1]+'j' for n in F if n[:-1]+'j' in P]
print(len(F),len(A));json.dump([A,F],open('sel.json','w'))
