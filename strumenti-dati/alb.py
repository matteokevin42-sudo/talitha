from classi import *
def cat(n):
  p=inv[n][2];r=[];s=set()
  while p and p in inv and p not in s:
    s.add(p)
    if inv[p][1]=='FONT':r.append(re.sub(r'\.\w+$','',p))
    p=inv[p][2]
  return r[::-1]
if __name__=='__main__':
  ids=[n for g in d for n in [x[0] for x in d[g]] if n in inv]+[n for g in G for n in G[g]]
  ch={n:cat(n) for n in dict.fromkeys(ids)}
  print(len(ids),sum(1 for v in ch.values() if not v))
  c=Counter(tuple(v[:2]) for v in ch.values());print(c.most_common(80))
  nn=sorted({x for v in ch.values() for x in v});print(len(nn),'senza it',[x for x in nn if not ta(x)])
  for n in ['Long head of biceps brachii.l','Humerus.l','Femoral artery.l','Median nerve.l','Anterior cruciate ligament.l','Parotid gland.l','Central sulcus.l','Pleura','Antebrachial fascia.l']:print(n,ch.get(n))
  F=[n for n in O if O[n]['tipo']=='F'];print(len(F),Counter(O[n]['par'] for n in F).most_common(80))
  print('no it reperi',[n for n in F if not ta(re.sub(r'\.s$','',n))])
