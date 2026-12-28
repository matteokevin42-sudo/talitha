import sys,gzip,os,numpy as np,fast_simplification as fs
from scipy.spatial import cKDTree
from alb import *
R='/home/claude/talitha/risorse/'
IT={"Posterior transverse collateral sulcus":"Solco collaterale trasverso posteriore","(Accessory parotid gland)":"Ghiandola parotide accessoria","(Adductor minimus)":"Muscolo adduttore minimo","(Iliopectineal bursa)":"Borsa ileopettinea","Anterior occipital sulcus*":"Solco occipitale anteriore","Coracobrachial bursa":"Borsa coracobrachiale","Cruciform part of fibrous sheath of digit of hand":"Parte crociata delle guaine fibrose delle dita della mano","Nail plate (foot)":"Lamina ungueale del piede","Perionyx (foot)":"Perionichio del piede","Subcutaneous acromial bursa":"Borsa acromiale sottocutanea","Subfacial prepatellar bursa":"Borsa prepatellare sottofasciale","Sulcus interm_prim-Jensen":"Solco intermedio primo","Tendon sheath of extensor digiti minimi manus":"Guaina tendinea dell’estensore del mignolo","Tendon sheath of extensors carpi radialis":"Guaina tendinea degli estensori radiali del carpo","Cingulate gyrus (Posteroventral part*)":"Giro del cingolo · parte posteroventrale","Cingulate gyrus and sulcus (Middle anterior part)":"Giro e solco del cingolo · parte medio-anteriore","Cingulate gyrus and sulcus (Middle posterior part)":"Giro e solco del cingolo · parte medio-posteriore","Cingulate gyrus and sulcus (Posterior dorsal part)":"Giro del cingolo · parte posterodorsale","Cingulate sulcus (Marginal part*)":"Solco del cingolo · parte marginale","Insula (Subcentral gyrus and ant. and post. sulci*)":"Insula · giro subcentrale","Posterior segment of liver (I)":"Segmento epatico I · lobo caudato","Left posterior lateral segment of liver (II)":"Segmento epatico II","Left anterior lateral segment of liver (III)":"Segmento epatico III","Left medial segment of liver (IV)":"Segmento epatico IV","Anterior medial segment of liver (V)":"Segmento epatico V","Anterior lateral segment of liver (VI)":"Segmento epatico VI","Posterior lateral segment of liver (VII)":"Segmento epatico VII","Posterior medial segment of liver (VIII)":"Segmento epatico VIII",
"Sense organs":"Organi di senso","Grey matter of medulla oblongata.":"Sostanza grigia del midollo allungato","Superior deep lateral nodes":"Linfonodi laterali profondi superiori","(Posterior obturator tubercle)":"Tubercolo otturatorio posteriore","(Third trochanter)":"Terzo trocantere"}
for a,q in [('Anterior','anteriore'),('Posterior','posteriore')]:
  for b_,w in [('Lateral','laterale'),('Medial','mediale')]:IT[f'{a} meniscotibial ligament ({b_} meniscus)']=f'Legamento meniscotibiale {q} del menisco {w}'
for k,w in {'Anterior basal':'basale anteriore','Anterior':'anteriore','Apical':'apicale','Apicoposterior':'apicoposteriore','Inferior lingular':'lingulare inferiore','Lateral basal':'basale laterale','Lateral':'laterale','Medial basal':'basale mediale','Medial':'mediale','Posterior basal':'basale posteriore','Posterior':'posteriore','Superior lingular':'lingulare superiore','Superior':'superiore'}.items():
  for s_,z in [('left','sinistro'),('right','destro')]:IT[f'{k} segmental bronchus of {s_} lung']=f'Bronco segmentale {w} · polmone {z}'
FIX={'Bucinator':('Muscolo buccinatore','Musculus buccinator'),'Tongue':('Lingua','Lingua'),'Uvula of palate':('Ugola','Uvula palatina'),'Pleura':('Pleura','Pleura'),'Rotatores':('Muscoli rotatori','Musculi rotatores')}
def nome(b):
  if b in FIX:return FIX[b]
  if b in IT:return IT[b],(ta(b) or ('',''))[1]
  m=re.sub(r' \((B[IVX+B]+)\)$','',b)
  if m in IT:return IT[m]+' '+re.search(r'\((.*)\)',b)[1],''
  t=ta(b);x=t[0] if t else b;return x[0].upper()+x[1:],(t[1] if t else '')
lato=lambda n:' · sx' if n.endswith('.l') else ' · dx' if n.endswith('.r') else ''
G['Muscoli'].append if 0 else None
def sposta(b,da,a):
  for s in('','.l','.r'):
    if b+s in G[da]:G[da].remove(b+s);G[a].append(b+s)
for b,x,y in [('Quadrangular membrane','Articolazioni','Collo e gola'),('Intermediate tendon of digastric muscle','Articolazioni','Muscoli'),('Iliopectineal arch','Articolazioni','Fasce'),('Iliotibial tract','Muscoli','Fasce'),('Inguinal ligament','Articolazioni','Fasce')]:sposta(b,x,y)
for s in('.l','.r'):
  if 'Tympanic membrane'+s in G['Articolazioni']:G['Articolazioni'].remove('Tympanic membrane'+s)
def riduci(v,i,lim,q):
  t=len(i)
  if t<=lim:return v,i
  T=max(lim,int(t*q));T=min(T,20000)
  a,b=fs.simplify(v.astype('f'),i.astype('i4'),target_count=T,agg=4);return a,b
QUOTA={'Muscoli':(3500,.5),'Pleura e peritoneo':(4000,.55),'Midollo e nuclei':(2500,.35),'Meningi':(4000,.4),'Respiratorio':(2200,.5),'Articolazioni':(1500,.55),'Borse e guaine':(900,.5),'ins':(400,.3)}
def pezzo(n,g,tend=False):
  o=O[n];v,i=o['v'],o['i'];usati,inv_=np.unique(i,return_inverse=True);v0=v[usati];i0=inv_.reshape(-1,3)
  mt=np.array(['Tendon' in o['mat'][m] if m<len(o['mat']) else False for m in o['m'].tolist()]) if tend else None
  # vertici coincidenti uniti
  key=np.round(v0*20000).astype('i8');_,pr,iv=np.unique(key,axis=0,return_index=True,return_inverse=True);iv=iv.reshape(-1);i1=iv[i0];v1=v0[pr]
  ok=(i1[:,0]!=i1[:,1])&(i1[:,1]!=i1[:,2])&(i1[:,0]!=i1[:,2]);i1=i1[ok]
  if tend:mt=mt[ok]
  a,b=riduci(v1,i1,*QUOTA.get(g,(3500,.5)))
  if tend:
    if mt.all() or not mt.any():f=np.full(len(a),bool(mt.all()))
    else:
      c0=v1[i1].mean(1);c1=a[b].mean(1);fm=mt[cKDTree(c0).query(c1)[1]];f=np.zeros(len(a),bool);f[b[fm].reshape(-1)]=True
    ord_=np.argsort(f,kind='stable');inv2=np.empty(len(a),int);inv2[ord_]=np.arange(len(a));a=a[ord_];b=inv2[b];nt=int((~f).sum())
  else:nt=None
  assert len(a)<65536,(n,len(a))
  assert np.abs(a).max()*16000<32767
  return a,b,nt
def bin_(a,b):return np.round(a*16000).astype('<i2').tobytes()+b.astype('<u2').tobytes()
def riga(n,a,b,nt=None):
  it,la=nome(base(n))
  if n in h:it,la=re.sub(r' · (sx|dx)$','',h[n][1][1]),h[n][1][2]
  r=[n,it+lato(n),la,len(a),b.size];return r+[nt] if nt is not None else r
FILE={'Articolazioni':'Legamenti','Collo e gola':'Gola','Midollo e nuclei':'Spinale','Genitali':'Genitali','Borse e guaine':'Borse','Fasce':'Fasciale','Meningi':'Dura','Pleura e peritoneo':'Sierose','Palpebre e vie lacrimali':'Palpebre','Unghie':'Lamine','Segmenti epatici':'Segmenti','Endocrine':'Endocrine','Muscoli':'Muscoli'}
if __name__=='__main__':
  dati={s:json.loads(os.popen('cd /home/claude/talitha && git show HEAD:risorse/data'+s+'.json').read()) for s in 'MF'}
  tot=0
  for g,f in FILE.items():
    righe=[];buf=b''
    for n in G[g]:
      a,b,nt=pezzo(n,g,g=='Muscoli');righe.append(riga(n,a,b,nt));buf+=bin_(a,b)
    z=gzip.compress(buf,9);p=R+f+'.bin'
    if os.path.exists(p):os.chmod(p,0o644)
    open(p,'wb').write(z);tot+=len(z);print(f,len(righe),sum(r[4] for r in righe)//3,len(z))
    for s in 'MF':
      if f=='Genitali' and s=='F':continue
      dati[s][f]=righe
  import propri
  def scomponi(raw,righe):
    k=0;o={}
    for r in righe:o[r[0]]=raw[k:k+6*r[3]+2*r[4]];k+=6*r[3]+2*r[4]
    assert k==len(raw);return o
  orig={s:json.loads(json.dumps(dati[s])) for s in 'MF'}
  P=None
  for g,files in {'Scheletro':[('Scheletro.bin','MF')],'Encefalo':[('Encefalo.bin','MF')],'Respiratorio':[('Respiratorio.bin','MF')],'Nervoso':[('Nervoso2.bin','MF')],'Visceri':[('Visceri.bin','M'),('VisceriF.bin','F')]}.items():
    nuovi={}
    for n in G[g]:
      a,b,_=pezzo(n,g);nuovi[n]=(riga(n,a,b),bin_(a,b))
    for f,ss in files:
      raw=os.popen('cd /home/claude/talitha && git cat-file blob HEAD:risorse/'+f).buffer.read()
      if raw[:2]==b'\x1f\x8b':raw=gzip.decompress(raw)
      c=scomponi(raw,orig[ss[0]][g]);righe=[list(r) for r in orig[ss[0]][g]]+[v[0] for v in nuovi.values()];c.update({k:v[1] for k,v in nuovi.items()})
      if g in('Visceri','Scheletro'):
        ur={r[0]:np.frombuffer(c[r[0]],'<i2',3*r[3]).reshape(-1,3)/16 for r in righe if r[0].startswith('Ureter')}
        if g=='Scheletro':
          rv=os.popen('cd /home/claude/talitha && git cat-file blob HEAD:risorse/Visceri.bin').buffer.read();rv=gzip.decompress(rv) if rv[:2]==b'\x1f\x8b' else rv
          cv=scomponi(rv,orig['M']['Visceri']);ur={r[0]:np.frombuffer(cv[r[0]],'<i2',3*r[3]).reshape(-1,3)/16 for r in orig['M']['Visceri'] if r[0].startswith('Ureter')}
        mio=propri.tutti(ur)
        for r in righe:
          if r[0] in mio:
            v,i=mio[r[0]];q=v-v.mean(0);i=propri.orienta(q,i);r[3]=len(v);r[4]=int(i.size);c[r[0]]=bin_(v/1000,i);print('originale TALITHA:',f,r[0],len(v))
      z=gzip.compress(b''.join(c[r[0]] for r in righe),9);os.chmod(R+f,0o644);open(R+f,'wb').write(z)
      for s in ss:dati[s][g]=righe
  # albero
  nomi=[];ix={};alb={}
  for n in dict.fromkeys(x[0] for s in 'MF' for g in dati[s] for x in dati[s][g]):
    if n not in inv:continue
    r=[]
    for x in cat(n):
      if x not in ix:ix[x]=len(nomi);nomi.append(nome(x)[0])
      r.append(ix[x])
    alb[n]=r
  json.dump({'nomi':nomi,'id':alb},open(R+'albero.json','w'),ensure_ascii=False,separators=(',',':'))
  # origini e inserzioni
  mus=defaultdict(list)
  for g in('Muscoli','Fasce'):
    for n in G[g]:
      for k in {base(n),*cat(n)[1:]}:mus[k.lower()].append(n)
  MAN={'Common extensor tendon':['Extensor digitorum','Extensor carpi radialis brevis','Extensor digiti minimi','Humeral head of extensor carpi ulnaris'],'Common flexor tendon':['Flexor carpi radialis','Superficial head of pronator teres','Palmaris longus muscle','Humero-ulnar head of flexor digitorum superficialis','Humeral head of flexor carpi ulnaris'],'Quadriceps femoris muscle':['Rectus femoris muscle','Vastus medialis muscle','Vastus lateralis muscle','Vastus intermedius muscle'],'Patellar ligament':['Rectus femoris muscle','Vastus medialis muscle','Vastus lateralis muscle','Vastus intermedius muscle'],'Triceps surae muscle':['Soleus muscle','Medial head of gastrocnemius','Lateral head of gastrocnemius'],'Masseter':['Superficial part of masseter','Deep part of masseter'],'Pronator teres':['Superficial head of pronator teres','Deep head of pronator teres'],'Adductor pollicis':['Oblique head of adductor pollicis','Transverse head of adductor pollicis'],'Flexor carpi ulnaris':['Humeral head of flexor carpi ulnaris','Ulnar head of flexor carpi ulnaris'],'Extensor carpi ulnaris':['Humeral head of extensor carpi ulnaris','Ulnar head of extensor carpi ulnaris'],'Flexor digitorum superficialis':['Humero-ulnar head of flexor digitorum superficialis','Radial head of flexor digitorum superficialis'],'Lateral pterygoid muscle':['Superior head of lateral pterygoid muscle','Inferior head of lateral pterygoid muscle'],'Biceps femoris muscle':['Long head of biceps femoris','Short head of biceps femoris']}
  T=set(G['Muscoli'])|set(G['Fasce']);pz=defaultdict(list);osso=defaultdict(set)
  for n in O:
    m=re.search(r'^(.*)\.([oe])\d?([lr])$',n)
    if not m or O[n]['tipo']!='M' or not len(O[n]['i']):continue
    b0,q,s=m.groups();k=(b0,q,s);a,b,_=pezzo(n,'ins');pz[k].append((a,b))
    if O[n]['par']:osso[k].add(O[n]['par'])
  righe=[];buf=b'';senza=[]
  for (b0,q,s),v in pz.items():
    to=[x+'.'+s for x in MAN.get(b0,[]) if x+'.'+s in T]
    if not to:
      for c in [b0,b0+' muscle',b0.replace(' muscle',''),b0+' muscles']:
        to=[x for x in mus.get(c.lower(),[]) if x.endswith('.'+s) or x[-2:] not in('.l','.r')]
        if to:break
    if not to:senza.append(b0+q);continue
    a=np.concatenate([x[0] for x in v]);o_=0;bb=[]
    for x in v:bb.append(x[1]+o_);o_+=len(x[0])
    b=np.concatenate(bb);righe.append([q,to,sorted(osso[(b0,q,s)]),len(a),int(b.size)]);buf+=bin_(a,b)
  z=gzip.compress(buf,9);open(R+'inserzioni.bin','wb').write(z);json.dump(righe,open(R+'inserzioni.json','w'),separators=(',',':'));print('inserzioni',len(righe),len(z),'senza',set(senza))
  con={x for r in righe for x in r[1]};print('muscoli senza inserzioni',sorted({base(n) for n in G['Muscoli'] if n not in con})[:80])
  # reperi ossei
  rep=[]
  for n,o in O.items():
    if o['tipo']!='F' or not re.search(r'\.[st]$',n):continue
    l=O.get(n[:-1]+('i' if n.endswith('.s') else 'j'))
    p=o['par']
    if not p or not l or not len(l['v']):continue
    f=np.array(o['loc']);e=l['v'][np.argmax(((l['v']-f)**2).sum(1))]
    it,la=nome(re.sub(r'\.[st]$','',n));rep.append([it,la,p,*[round(float(x),4) for x in(e[0],e[2],-e[1])]])
  json.dump(rep,open(R+'reperi.json','w'),ensure_ascii=False,separators=(',',':'));print('reperi',len(rep),Counter(r[2] for r in rep).most_common(5))
  for s in 'MF':
    p=R+'data'+s+'.json';os.chmod(p,0o644);json.dump(dati[s],open(p,'w'),ensure_ascii=False,separators=(',',':'))
  print('nuovi',tot/1e6,{g:len(v) for g,v in dati['F'].items()})
