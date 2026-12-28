import pickle,json,re,csv,io
from collections import defaultdict,Counter
O=pickle.load(open('tutto.pkl','rb'));inv={x[0]:x for x in json.load(open('inv.json'))}
d=json.load(open('/home/claude/talitha/risorse/dataM.json'));h={x[0]:(g,x) for g in d for x in d[g]}
TA={}
for r in open('m/TA2.csv',encoding='utf-8'):
  c=r.strip().strip('"').split(';')
  if len(c)>=7:TA.setdefault(c[1].strip().lower(),(c[6].strip(),c[2].strip()))
def base(n):return re.sub(r'\.(l|r)$','',n)
def ta(b):
  q=b.strip('()').lower();q=re.sub(r'\*','',q)
  for k in [q,q+' muscle',q+' muscles',q.replace(' muscle',''),q+'s',q.rstrip('s'),re.sub(r' of (hand|foot)$',r' \1',q)]:
    if k in TA and TA[k][0]:return TA[k]
SALTA=re.compile(r'leaflet|Zonular|eyeball|^Lens|Cornea|Vitreous|Sclera$|^Iris|^Retina$|retinal artery|taenia|Mucosa of stomach|Triradiate|coccygeal symph|Frenula|Appendix|^Skin|Ciliary|Lat_Fis|Central canal|artery$|White matter of telen',re.I)
def classe(n):
  o=O[n];b=base(n);mats=Counter(o['mat'][m] if m<len(o['mat']) else '' for m in o['m'].tolist());m=mats.most_common(1)[0][0] if mats else '';ms=set(o['mat'])
  c=inv[n][3]
  if SALTA.search(b) or not len(o['i']):return None
  if re.match(r'Nerve to',b):return 'Nervoso'
  if 'papillary muscle' in b:return 'Muscoli'
  if b in('Pleura','Greater omentum','Lesser omentum','Mesocolon','Meso-appendix'):return 'Pleura e peritoneo'
  if re.search('Falx|Tentorium|dura',b):return 'Meningi'
  if re.search('Suprarenal|parathyroid|thymus',b):return 'Endocrine'
  if re.search(r'Nail|Perionyx',b):return 'Unghie'
  if re.search(r'tarsus$|acrimal (gland|sac|canal)|lacrimal can|Nasolacrimal|palpebral lig',b):return 'Palpebre e vie lacrimali'
  if re.search(r'nasal|alar cart|ethmoid bone',b,re.I) and m!='Mucosa' and 'muscle' not in b:return 'Scheletro' if m in('Cartilage','','Bone-1') or 'cells' in b else None
  if re.search(r'bronchus',b):return 'Respiratorio'
  if re.search(r'segment of liver',b):return 'Segmenti epatici'
  if re.search(r'gyrus|ulcus|Insula|Hypothal|fissure|sulcus',b) :return 'Encefalo'
  if re.search(r'corpus|glans|deferens|Ejac|Epidid|Seminal|^Urethra',b,re.I):return 'Genitali'
  if b=='Renal pelvis':return 'Visceri'
  if b=='Accessory pancreatic duct':return None
  if m in('White matter','Brain-Inner') or 'nucle' in b.lower() or re.search('Sensory root',b) or 'ucleus (' in m:return 'Midollo e nuclei'
  if re.search(r'arotid|ubmandib|ublingual|Tongue|palate|pharynx|Gingiva|nasal cavity|Epiglottis|ytenoid cart|Cricoid|Thyroid cart|Corniculate|Auditory tube|thyrohyoid lig|cricothyroid lig|Cricopharyngeal|Uvula|Vocal|Vestibular lig|hyo-epi|Thyro-epiglottic lig',b) and 'muscle' not in b and 'constrictor' not in b:return 'Collo e gola'
  if m=='Bursa' or re.search(r'sheath|\bbursa',b):return 'Borse e guaine'
  if m=='Fascia' or re.search(r'retinaculum|poneurosis|ascia\b|septum|iliopectineal arch|Linea alba',b) and not re.search('atell|Epicranial|tensor',b,re.I):return 'Fasce'
  if m in('Ligament','Articular capsule','Fat') or m=='Cartilage':return 'Articolazioni'
  if '4: Muscular system' in c or 'Tendon' in ms or n in h or m in('Flexion','Extension','Biarticular'):return 'Muscoli'
  return '?'+m
G=defaultdict(list)
for n,o in O.items():
  if o['tipo']!='M' or re.search(r'\.(i|[oe]\d?[lr])$',n):continue
  g=classe(n)
  if g:G[g].append(n)
if __name__=='__main__':
  for g,v in G.items():
    b=sorted({base(x) for x in v});print('##',g,len(v),sum(len(O[x]['i']) for x in v));print('   ','|'.join(b) if g not in('Muscoli',) else '|'.join(x for x in b if x+'.l' not in h and x not in h))
  un=sorted({base(x) for g in G for x in G[g] if x not in h and not ta(base(x))});print('SENZA IT',len(un),'|'.join(un))
