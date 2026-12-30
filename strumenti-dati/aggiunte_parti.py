# Definizione delle strutture aggiunte. Eseguito dentro aggiunte.py.
rep=json.load(open(R+'reperi.json'))
def RP(la,osso,s=1):
    for x in rep:
        if x[1]==la and x[2].split('.')[0]==osso:
            p=A(x[3],-x[5],x[4]); p[0]=abs(p[0])*s; return p
    raise KeyError(la+' '+osso)
CAPO='Parte craniale del sistema muscolare';TESTA='Muscoli della testa';COLLO='Muscoli del collo'
TOR='Parte toracica del sistema muscolare';ADD='Parte pelvica del sistema muscolare';SUP="Sistema muscolare dell'arto superiore";INF="Sistema muscolare dell'arto inferiore"
def mus(id,it,la,fn,rm,sessi='MF'): coppia('Muscoli',id,it,la,fn,rm,sessi)

# ---------- lingua ----------
ling=V('Tongue')
def lz(x,y,f):
    "quota dentro la lingua: f=0 faccia inferiore, 1 dorso"
    d=(ling[:,0]-x)**2+(ling[:,1]-y)**2;z=ling[np.argsort(d)[:24],2];return z.min()+(z.max()-z.min())*f
def lp(x,y,f): return A(x,y,lz(x,y,f))
RL=(CAPO,TESTA,'Muscoli della lingua')
mus('Superior longitudinal muscle of tongue','Muscolo longitudinale superiore della lingua','Musculus longitudinalis superior linguae',
    lambda s:lamina([[lp(s*x*.7,-.030,.72),lp(s*x,-.045,.82),lp(s*x,-.060,.82),lp(s*x*.5,-.072,.72)] for x in (.0015,.006,.010)],.0016),RL)
mus('Inferior longitudinal muscle of tongue','Muscolo longitudinale inferiore della lingua','Musculus longitudinalis inferior linguae',
    lambda s:tubo([lp(s*.007,-.030,.28),lp(s*.0085,-.045,.3),lp(s*.0075,-.060,.35),lp(s*.003,-.072,.5)],.0022,.7),RL)
mus('Transverse muscle of tongue','Muscolo trasverso della lingua','Musculus transversus linguae',
    lambda s:unisci(*[tubo([lp(s*.0006,y,.55),lp(s*.006,y,.57),lp(s*.0115,y,.55)],.0014,.55,m=10,n=8) for y in np.linspace(-.066,-.036,7)]),RL)
mus('Vertical muscle of tongue','Muscolo verticale della lingua','Musculus verticalis linguae',
    lambda s:unisci(*[tubo([lp(s*x,y,.2),lp(s*x,y,.5),lp(s*x*1.1,y,.82)],.0011,.6,m=8,n=8) for y in np.linspace(-.064,-.040,4) for x in (.004,.0095)]),RL)
def stylo(s): return RP('Processus styloideus ossis temporalis','Temporal bone',s)
mus('Styloglossus muscle','Muscolo stiloglosso','Musculus styloglossus',
    lambda s:tubo([stylo(s),lerp(stylo(s),A(s*.017,-.030,1.522),.55),A(s*.0165,-.035,1.522),lp(s*.0125,-.048,.5),lp(s*.008,-.062,.45)],.0028,.6),RL)
palato=A(0,-.022,1.549)
mus('Palatoglossus muscle','Muscolo palatoglosso','Musculus palatoglossus',
    lambda s:tubo([palato+A(s*.003,-.004,0),A(s*.013,-.028,1.546),A(s*.016,-.031,1.532),lp(s*.012,-.033,.65)],.0022,.55),(CAPO,TESTA,'Muscoli del palato molle'))
# ---------- palato e faringe ----------
RPM=(CAPO,TESTA,'Muscoli del palato molle')
def petr(s): return S(L(s,'Temporal bone'),A(s*.020,-.008,1.556))
mus('Levator veli palatini','Muscolo elevatore del velo palatino','Musculus levator veli palatini',
    lambda s:tubo([petr(s),lerp(petr(s),palato,.5)+A(s*.004,0,-.001),palato+A(s*.008,-.001,.001),palato+A(s*.001,0,0)],.0032,.7),RPM)
def scaf(s): return RP('Fossa scaphoidea','Sphenoid bone',s)
def amulo(s): return RP('Hamulus pterygoideus','Sphenoid bone',s)
mus('Tensor veli palatini','Muscolo tensore del velo palatino','Musculus tensor veli palatini',
    lambda s:(tubo([scaf(s),lerp(scaf(s),amulo(s),.55)+A(s*.002,.001,0),amulo(s)+A(s*.0012,0,.002)],.0032,.45),
              tubo([amulo(s)+A(s*.0012,0,.002),amulo(s)+A(-s*.002,.001,-.001),palato+A(s*.008,-.008,.001),palato+A(s*.001,-.006,0)],.0008,1,fuso=False)),RPM)
nuova('Muscoli','Musculus uvulae','Muscolo dell’ugola','Musculus uvulae',
    tubo([A(0,-.040,1.5535),A(0,-.028,1.5555),A(0,-.019,1.5515),A(0,-.0155,1.5435)],.0016),ramo=RPM)
mus('Salpingopharyngeus muscle','Muscolo salpingofaringeo','Musculus salpingopharyngeus',
    lambda s:tubo([A(s*.012,-.022,1.563),A(s*.0145,-.014,1.542),A(s*.014,-.012,1.520),A(s*.0125,-.014,1.502)],.0015,.6),(CAPO,TESTA,'Muscoli della faringe'))
# ---------- laringe e orecchio ----------
mus('Vocalis muscle','Muscolo vocale','Musculus vocalis',
    lambda s:tubo([A(s*.0045,-.010,1.4745),A(s*.0035,-.017,1.4752),A(s*.0012,-.0248,1.4762)],.0016,.8),(CAPO,COLLO,'Muscoli laringei'))
RO=(CAPO,TESTA,'Muscoli dell’orecchio medio')
mus('Stapedius muscle','Muscolo stapedio','Musculus stapedius',
    lambda s:(tubo([A(s*.0435,.0105,1.5795),A(s*.0432,.0085,1.5805)],.0011),tubo([A(s*.0432,.0085,1.5805),C(L(s,'Stapes'))+A(s*.0008,.001,0)],.00028,1,fuso=False)),RO)
mus('Tensor tympani muscle','Muscolo tensore del timpano','Musculus tensor tympani',
    lambda s:(tubo([A(s*.031,-.012,1.5785),A(s*.038,-.005,1.5805),A(s*.0435,.000,1.5820)],.0015),
              tubo([A(s*.0435,.000,1.5820),S(L(s,'Malleus'),A(s*.047,.003,1.582))],.0004,1,fuso=False)),RO)
ord_=C('Concha of auricle.l') if 'Concha of auricle.l' in TUTTI else None
def orec(s,dx,dy,dz): 
    c=ord_.copy();c[0]=abs(c[0])*s;return c+A(s*dx,dy,dz)
def temp(s,q): p=S(L(s,'Temporal bone'),A(s*q[0],q[1],q[2]));return p+A(s*.003,0,0)
RA=(CAPO,TESTA,'Muscoli auricolari')
def volta(s,y,z):
    v=np.vstack([V(L(s,'Temporal bone')),V(L(s,'Parietal bone'))]);d=(v[:,1]-y)**2+(v[:,2]-z)**2;q=v[np.argsort(d)[:25]]
    p=q[np.argmax(q[:,0]*s)].copy();p[1]=y;p[2]=z;return p+A(s*.0035,0,0)
mus('Auricularis superior muscle','Muscolo auricolare superiore','Musculus auricularis superior',
    lambda s:lamina([[volta(s,.006+k,1.652-abs(k)*.4),volta(s,.007+k*.6,1.630),volta(s,.008+k*.25,1.606)+A(s*.004,0,0)] for k in (-.022,0,.022)],.0012),RA)
mus('Auricularis anterior muscle','Muscolo auricolare anteriore','Musculus auricularis anterior',
    lambda s:lamina([[volta(s,-.026,1.596+k),volta(s,-.014,1.590+k*.7),A(s*.072,-.001,1.586+k*.4)] for k in (-.006,0,.007)],.001),RA)
mus('Auricularis posterior muscle','Muscolo auricolare posteriore','Musculus auricularis posterior',
    lambda s:tubo([temp(s,(.08,.040,1.578)),temp(s,(.08,.026,1.578)),orec(s,-.010,.010,.000)],.003,.35),RA)
# ---------- torace e addome ----------
def costa(n,s,x,y):
    nome={6:'Sixth',7:'Seventh',8:'Eighth',9:'Ninth',10:'Tenth',11:'Eleventh'}[n]+' rib'
    v=V(L(s,nome));d=(v[:,0]-s*x)**2+(v[:,1]-y)**2*.6
    p=v[np.argsort(d)[:14]].mean(0);return p+A(-s*.004,-.005,0)
mus('Subcostal muscles','Muscoli sottocostali','Musculi subcostales',
    lambda s:unisci(*[lamina([[costa(a+2,s,x+.012,.075),costa(a,s,x,.07)] for x in (.040,.050,.060)],.0014,m=8,n=8) for a in (6,7,8,9)]),
    (TOR,'Muscoli del torace'))
def vert(n,s,dx=.0,fy=.15):
    v=V(f'Vertebra {n}');c=(v.min(0)+v.max(0))/2;q=S(f'Vertebra {n}',A(s*(.02+dx),v[:,1].min()+.014,c[2]));return q+A(s*.002,-.002,0)
emin=lambda s:RP('Eminentia iliopubica','Hip bone',s)
mus('Psoas minor muscle','Muscolo piccolo psoas','Musculus psoas minor',
    lambda s:(tubo([vert('T12',s),vert('L1',s)+A(s*.006,-.006,0),S(L(s,'Psoas major'),A(s*.045,-.06,1.06))+A(0,-.004,0)],.006,.45),
              tubo([S(L(s,'Psoas major'),A(s*.045,-.06,1.06))+A(0,-.004,0),S(L(s,'Psoas major'),A(s*.058,-.06,.97))+A(0,-.004,0),emin(s)+A(0,-.004,.004),emin(s)],.0022,.4,fuso=False)),
    (INF,"Muscoli dell'arto inferiore",'Muscolo ileopsoas'))
anello=lambda s:A(s*.036,-.046,.872)
def testic(s): return C(L(s,'Testis'))
mus('Cremaster muscle','Muscolo cremastere','Musculus cremaster',
    lambda s:unisci(*[tubo([anello(s)+A(s*.006*np.cos(a),0,.006*np.sin(a)),A(s*(.024+.006*np.cos(a+1.3)),-.064+.006*np.sin(a+1.3),.838),
        A(s*(.019+.009*np.cos(a+2.6)),-.063+.008*np.sin(a+2.6),.792),testic(s)+A(s*.012*np.cos(a+4),.012*np.sin(a+4),.012),testic(s)+A(s*.010*np.cos(a+5),.010*np.sin(a+5),-.014)],.0009,.6,fuso=False) for a in (0,2.1,4.2)]),
    ('Parte addominale del sistema muscolare','Muscoli addominali'),'M')
# ---------- perineo ----------
def isch(s): return RP('Tuber ischiadicum','Hip bone',s)+A(-s*.006,0,.004)
def ramoi(s): return RP('Ramus ischiopubicus','Hip bone',s)+A(-s*.004,0,0)
RPE=(ADD,'Muscoli del bacino','Perineo')
# maschile
cperM=A(0,.034,.800)
def bulbo_m(s):
    y=[.030,.012,-.006,-.024]
    righe=[[A(0,a,.792-.004*(a<0)),A(s*.010,a-.003,.798),A(s*.011,a-.008,.810),A(s*.004,a-.012,.817)] for a in y]
    return lamina(righe,.002)
mus('Bulbospongiosus muscle (male)','Muscolo bulbospongioso','Musculus bulbospongiosus',bulbo_m,RPE,'M')
mus('Ischiocavernosus muscle (male)','Muscolo ischiocavernoso','Musculus ischiocavernosus',
    lambda s:tubo([isch(s)+A(0,-.006,0),lerp(isch(s),ramoi(s),.5)+A(-s*.006,-.004,-.004),A(s*.022,-.008,.802),A(s*.012,-.032,.807)],.0058,.6),RPE,'M')
mus('Superficial transverse perineal muscle (male)','Muscolo trasverso superficiale del perineo','Musculus transversus perinei superficialis',
    lambda s:tubo([isch(s),lerp(isch(s),cperM,.5)+A(0,0,-.004),cperM+A(s*.001,0,0)],.003,.45),RPE,'M')
mus('Deep transverse perineal muscle (male)','Muscolo trasverso profondo del perineo','Musculus transversus perinei profundus',
    lambda s:lamina([[ramoi(s)+A(0,d,0),lerp(ramoi(s),A(s*.008,.014+d,.806),.5),A(s*.002,.016+d,.806)] for d in (-.010,0,.012)],.0022),RPE,'M')
def anel(c,rx,ry,r,asse=(0,0,1),m=44):
    return tubo([c+A(rx*np.cos(a),ry*np.sin(a),0) for a in np.linspace(0,2*np.pi,m//3)],r,.9,fuso=False,m=m)
nuova('Muscoli','External urethral sphincter (male)','Sfintere esterno dell’uretra','Musculus sphincter urethrae externus',
    unisci(*[anel(A(0,.008-.002*k,.806-.0035*k),.0065,.0065,.0018) for k in range(3)]),ramo=RPE,sessi='M')
# femminile (intorno a vagina e uretra del modello femminile)
cperF=A(0,.022,.766)
mus('Bulbospongiosus muscle (female)','Muscolo bulbospongioso','Musculus bulbospongiosus',
    lambda s:tubo([cperF+A(s*.002,-.002,0),A(s*.014,.006,.760),A(s*.015,-.012,.764),A(s*.008,-.026,.777),A(s*.003,-.032,.789)],.0042,.55),RPE,'F')
mus('Ischiocavernosus muscle (female)','Muscolo ischiocavernoso','Musculus ischiocavernosus',
    lambda s:tubo([isch(s)+A(0,-.006,0),lerp(isch(s),ramoi(s),.6)+A(-s*.008,-.004,-.002),A(s*.022,-.016,.778),A(s*.008,-.030,.788)],.0045,.6),RPE,'F')
mus('Superficial transverse perineal muscle (female)','Muscolo trasverso superficiale del perineo','Musculus transversus perinei superficialis',
    lambda s:tubo([isch(s),lerp(isch(s),cperF,.5)+A(0,0,-.003),cperF+A(s*.001,0,0)],.0026,.45),RPE,'F')
mus('Deep transverse perineal muscle (female)','Muscolo trasverso profondo del perineo','Musculus transversus perinei profundus',
    lambda s:lamina([[ramoi(s)+A(0,d,0),lerp(ramoi(s),A(s*.016,.006+d,.780),.55),A(s*.013,.008+d,.778)] for d in (-.008,0,.009)],.0018),RPE,'F')
nuova('Muscoli','External urethral sphincter (female)','Sfintere esterno dell’uretra','Musculus sphincter urethrae externus',
    unisci(*[anel(A(0,-.009-.0024*k,.793-.008*k),.005,.005,.0017) for k in range(3)]),ramo=RPE,sessi='F')
# ---------- arti ----------
pis=lambda s:C(L(s,'Pisiform bone'))
mus('Palmaris brevis muscle','Muscolo palmare breve','Musculus palmaris brevis',
    lambda s:unisci(*[tubo([pis(s)+A(s*.010,-.010,-.006-k),pis(s)+A(s*.001,-.019,-.010-k),pis(s)+A(-s*.014,-.022,-.012-k)],.0017,.45,m=12,n=8) for k in (0,.006,.012,.018)]),
    (SUP,"Muscoli dell'arto superiore",'Muscoli della mano'))
def fem(s,fx,fz,d=.004): 
    v=V(L(s,'Femur'));z=v[:,2].min()+(v[:,2].max()-v[:,2].min())*fz;q=v[np.abs(v[:,2]-z)<.008];x0=(q[:,0].min()+q[:,0].max())/2
    q2=q[np.abs(q[:,0]-(x0+s*fx))<.006];p=q2[np.argmin(q2[:,1])];return p+A(0,-d,0)
mus('Articularis genus muscle','Muscolo articolare del ginocchio','Musculus articularis genus',
    lambda s:unisci(*[tubo([fem(s,k,.22,.002),fem(s,k*1.2,.16,.006),fem(s,k*1.4,.11,.008)],.0028,.35) for k in (-.008,.002,.012)]),
    (INF,"Muscoli dell'arto inferiore",'Muscoli della coscia'))

# ---------- cartilagini e seni ----------
coppia('Gola','Cuneiform cartilage','Cartilagine cuneiforme','Cartilago cuneiformis',
    lambda s:ovale(A(s*.0062,-.0115,1.4835),A(.0014,.0014,.0034)),('Apparato respiratorio','Laringe'))
def corno(s): return RP('Cornu majus ossis hyoidei','Hyoid bone',s)
def csup(s):
    v=V('Thyroid cartilage');q=v[v[:,0]*s>.008];return q[q[:,2].argmax()]
coppia('Gola','Triticeal cartilage','Cartilagine triticea','Cartilago triticea',
    lambda s:ovale(lerp(corno(s),csup(s),.5),A(.0014,.0014,.003)),('Apparato respiratorio','Laringe'))
def al_(s): return C(L(s,'Major alar cartilage'))
coppia('Scheletro','Minor alar cartilages','Cartilagini alari minori','Cartilagines alares minores',
    lambda s:unisci(*[ovale(al_(s)+A(s*(.006+.001*k),.004+.0028*k,.001+.0012*k),A(.0012,.0022,.0018),8,10) for k in range(3)]),('Apparato scheletrico','Cartilagini del naso'))
def seno(s):
    c=A(s*.022,-.060,1.566)
    return ovale(c,A(.010,.0145,.013),20,26,lambda d:1-.18*max(0,d[2])-.1*abs(d[0]*d[1])+.03*np.sin(7*d[0]+5*d[2]))
coppia('Scheletro','Maxillary sinus','Seno mascellare','Sinus maxillaris',seno,('Apparato scheletrico','Seni paranasali'))

# ---------- tiroide e paratiroidi ----------
SOSTITUITE={}
aria=np.vstack([V('Trachea'),V('Thyroid cartilage'),V('Cricoid cartilage')])
def _campione(n):
    v,i=TUTTI[n][1],TUTTI[n][2];rng=np.random.default_rng(1);t=v[i[rng.integers(0,len(i),9000)]];a=rng.random((9000,2));f=a.sum(1)>1;a[f]=1-a[f]
    return t[:,0]+(t[:,1]-t[:,0])*a[:,:1]+(t[:,2]-t[:,0])*a[:,1:]
aria=np.vstack([aria,_campione('Trachea'),_campione('Thyroid cartilage'),_campione('Cricoid cartilage')])
TH=np.linspace(-2.45,2.45,120);ZT=np.linspace(1.428,1.488,70)
asse=lambda z:np.interp(z,[1.42,1.455,1.47,1.49],[-.0005,-.0075,-.0105,-.014])
def raggio():
    Rg=np.zeros((len(ZT),len(TH)))
    for k,z in enumerate(ZT):
        q=aria[np.abs(aria[:,2]-z)<.0028];y0=asse(z)
        th=np.arctan2(q[:,0],-(q[:,1]-y0));r=np.hypot(q[:,0],q[:,1]-y0)
        for j,t in enumerate(TH):
            m=np.abs(th-t)<.14
            Rg[k,j]=r[m].max() if m.any() else .009
    for _ in range(14):
        S_=Rg.copy();S_[1:-1]+=Rg[:-2]+Rg[2:];S_[1:-1]/=3;S_[:,1:-1]=(S_[:,:-2]+S_[:,1:-1]+S_[:,2:])/3;Rg=np.maximum(S_,Rg*.985)
    return Rg
RG=raggio()
def raggio_in(t,z):
    k=np.clip((z-ZT[0])/(ZT[1]-ZT[0]),0,len(ZT)-1.001);j=np.clip((t-TH[0])/(TH[1]-TH[0]),0,len(TH)-1.001);a,b=int(k),int(j);fk,fj=k-a,j-b
    return (RG[a,b]*(1-fj)+RG[a,b+1]*fj)*(1-fk)+(RG[a+1,b]*(1-fj)+RG[a+1,b+1]*fj)*fk
# contorno a farfalla in funzione dell'angolo (0 = davanti, in gradi)
GR=[0,20,34,48,62,78,92,108,122,134]
ALTO=spline([A(x,y,0) for x,y in zip(GR,[1.4540,1.4535,1.4560,1.4670,1.4765,1.4835,1.4820,1.4750,1.4665,1.4570])],270)
BASSO=spline([A(x,y,0) for x,y in zip(GR,[1.4395,1.4390,1.4365,1.4330,1.4305,1.4295,1.4320,1.4370,1.4430,1.4500])],270)
MASSIMO=[0,20,34,48,62,78,92,108,122,134];SPES=[.0040,.0042,.0056,.0082,.0104,.0115,.0112,.0092,.0064,.0016]
def bordi(d): return np.interp(d,BASSO[:,0],BASSO[:,1]),np.interp(d,ALTO[:,0],ALTO[:,1])
def spessore(t,z):
    d=abs(np.degrees(t));lo,hi=bordi(d)
    if d>134 or not lo<z<hi: return 0
    u=(z-lo)/(hi-lo);return np.interp(d,MASSIMO,SPES)*np.sin(np.pi*u)**.45
def tiroide():
    nt,nz=121,36;D=np.linspace(-134,134,nt);top=[];bot=[]
    for k in range(nz):
        u=(1-np.cos(np.pi*k/(nz-1)))/2
        for d in D:
            t=np.radians(d);lo,hi=bordi(abs(d));z=lo+(hi-lo)*u;y0=asse(z);dr=A(np.sin(t),-np.cos(t),0)
            sp=np.interp(abs(d),MASSIMO,SPES)*max(0,np.sin(np.pi*u))**.45*min(1,(134-abs(d))/9+.02)
            ri=raggio_in(t,z)+.0009;gr=1+.018*np.sin(23*t+800*z)*np.sin(620*z-11*t)
            bot.append(A(0,y0,z)+dr*ri);top.append(A(0,y0,z)+dr*(ri+sp*gr+.0001))
    o=nz*nt;ii=[]
    for k in range(nz-1):
        for j in range(nt-1):
            a=k*nt+j;b=a+1;c=a+nt;d=c+1;ii+=[(o+a,o+b,o+c),(o+b,o+d,o+c),(a,c,b),(b,c,d)]
    bordo=[j for j in range(nt)]+[k*nt+nt-1 for k in range(1,nz)]+[(nz-1)*nt+j for j in range(nt-2,-1,-1)]+[k*nt for k in range(nz-2,0,-1)]
    for q in range(len(bordo)):
        a=bordo[q];b=bordo[(q+1)%len(bordo)];ii+=[(a,b,o+a),(b,o+b,o+a)]
    v=np.array(bot+top);return v,orienta(v,np.array(ii))
SOSTITUITE['Thyroid gland']=tiroide()
def dietro(s,z,fuori=.0042):
    t=s*np.radians(112);r=raggio_in(t,z)+.0009+max(spessore(t,z),.004)*.6+.0012
    return A(np.sin(t)*r,asse(z)-np.cos(t)*r+.0012,z)
for s,suf in ((1,'.l'),(-1,'.r')):
    for nome,z in (('Superior parathyroid gland',1.466),('Inferior parathyroid gland',1.443)):
        SOSTITUITE[nome+suf]=ovale(dietro(s,z),A(.0022,.0017,.0034),10,12)

# ---------- vie biliari, canale anale ----------
DIG=('Apparato digerente','Vie biliari extraepatiche')
def tt(P_,r,n=10): return tubo(P_,r,1,fuso=False,m=20,n=n)
giun=S('Bile duct',A(-.022,-.038,1.146))
porta=A(-.024,-.036,1.172)
nuova('Digerente','Common hepatic duct','Dotto epatico comune','Ductus hepaticus communis',tt([porta,lerp(porta,giun,.5)+A(.002,-.001,0),giun],.0021),ramo=DIG)
nuova('Digerente','Right hepatic duct','Dotto epatico destro','Ductus hepaticus dexter',tt([porta,A(-.033,-.035,1.180),A(-.046,-.032,1.184)],.0017),ramo=DIG)
nuova('Digerente','Left hepatic duct','Dotto epatico sinistro','Ductus hepaticus sinister',tt([porta,A(-.013,-.040,1.180),A(.002,-.044,1.183)],.0017),ramo=DIG)
rv,ri_=TUTTI['Rectum'][1],TUTTI['Rectum'][2]
basso=rv[ri_].mean(1)[:,2]<.836
def parte(v,i): u,inv_=np.unique(i,return_inverse=True);return v[u],inv_.reshape(-1,3)
nuova('Digerente','Anal canal','Canale anale','Canalis analis',parte(rv,ri_[basso]),ramo=('Apparato digerente','Intestino crasso'))
SOSTITUITE['Rectum']=parte(rv,ri_[~basso])

# ---------- mesentere e meso-appendice ----------
def posteriore(x,z):
    v=np.vstack([V('Jejunum'),V('Ileum')]);d=(v[:,0]-x)**2+(v[:,2]-z)**2;q=v[np.argsort(d)[:30]];return q[q[:,1].argmax()]+A(0,-.002,0)
radice=[A(.016,-.022,1.090),A(.004,-.028,1.055),A(-.012,-.030,1.015),A(-.034,-.024,.978),A(-.050,-.020,.962)]
bordo=[A(.052,0,1.082),A(.064,0,1.030),A(.040,0,.985),A(-.010,0,.952),A(-.045,0,.968)]
def mesentere():
    righe=[]
    for r,b in zip(radice,bordo):
        e=posteriore(b[0],b[2]);m1=lerp(r,e,.45)+A(0,-.012,0);righe.append([r,m1,lerp(r,e,.75)+A(0,-.008,0),e])
    v,i=lamina(righe,.0012,m=48,n=18)
    on=np.sin(v[:,0]*330)*np.sin(v[:,2]*290);w=np.clip((v[:,1]+.02)/-.05,0,1);v[:,1]+=on*.006*w;return v,i
nuova('Sierose','Mesentery','Mesentere','Mesenterium',mesentere(),ramo=('Apparato digerente','Peritoneo'))
app=V('Vermiform appendix')
pa=[app[np.argmin(((app-q)**2).sum(1))] for q in (A(-.016,-.012,.930),A(-.040,-.014,.920),A(-.065,-.014,.918))]
base_=S('Terminal ileum',A(-.038,-.016,.950))
nuova('Sierose','Meso-appendix','Mesoappendice','Mesoappendix',lamina([[base_+A(.012,0,0),lerp(base_,pa[0],.5),pa[0]],[base_,lerp(base_,pa[1],.55),pa[1]],[base_+A(-.006,0,0),lerp(base_,pa[2],.6),pa[2]]],.0009,m=16,n=10),ramo=('Apparato digerente','Peritoneo'))

# ---------- vasi femminili ----------
aorta=V('Abdominal aorta')
def sull_aorta(z,s):
    q=aorta[np.abs(aorta[:,2]-z)<.006];return A(q[:,0].mean()+s*.007,q[:,1].mean()-.006,z)
ovaio={1:A(.0575,-.010,.894),-1:A(-.0575,-.010,.894)}
coppia('Arterie','Ovarian artery (female)','Arteria ovarica','Arteria ovarica',
    lambda s:tubo([sull_aorta(1.083,s),A(s*.026,-.030,1.040),A(s*.040,-.034,.970),A(s*.050,-.028,.925),ovaio[s]],.0018,1,fuso=False,m=48),
    ('Apparato circolatorio','Arterie del bacino'),'F')
def iliaca(s): return C(L(s,'Anterior division of internal iliac artery'))
coppia('Arterie','Uterine artery (female)','Arteria uterina','Arteria uterina',
    lambda s:tubo([iliaca(s),A(s*.032,.012,.885),A(s*.022,.012,.852),A(s*.017,.006,.855),A(s*.023,-.003,.862),A(s*.019,-.008,.869),A(s*.026,-.012,.872)],.0019,1,fuso=False,m=60),
    ('Apparato circolatorio','Arterie del bacino'),'F')

# ---------- plessi e nervi ----------
NR=('Sistema nervoso','Plessi nervosi')
def nervo(P_,r=.0016,m=24): return tubo(P_,r,1,fuso=False,m=m,n=8)
def forame(n,s):
    v=V(n);c=(v.min(0)+v.max(0))/2
    q=v[(v[:,0]*s>.008)];q=q[np.abs(q[:,2]-c[2])<.012]
    return A(s*(np.percentile(np.abs(q[:,0]),55)),v[:,1].min()+.022,v[:,2].min()+.001)
VC=['Atlas (C1)','Axis (C2)','Vertebra C3','Vertebra C4']
def cervicale(s):
    rad=[forame(n,s) if n!='Atlas (C1)' else A(s*.022,.022,1.546) for n in VC]
    est=[p+A(s*.012,-.006,-.010) for p in rad];g=[nervo([p,lerp(p,e,.5),e]) for p,e in zip(rad,est)]
    g+=[nervo([est[k],lerp(est[k],est[k+1],.5)+A(s*.007,0,0),est[k+1]],.0012) for k in range(3)]
    g.append(nervo([est[0],A(s*.020,-.022,1.520),A(s*.024,-.030,1.480),A(s*.019,-.034,1.440),A(s*.023,-.022,1.475),est[2]],.0009,48))
    for k,f in ((1,A(s*.052,-.004,1.548)),(1,A(s*.040,-.052,1.488)),(2,A(s*.060,.004,1.474)),(3,A(s*.075,-.030,1.425))):
        g.append(nervo([est[k],A(s*.046,.012,1.490),lerp(A(s*.046,.012,1.490),f,.55),f],.001,28))
    return unisci(*g)
coppia('Nervoso','Cervical plexus','Plesso cervicale','Plexus cervicalis',cervicale,NR)
def alto(n,s):
    v=V(L(s,n));q=v[v[:,2]>v[:,2].max()-.006];return q.mean(0)
def lombare(s):
    rad=[forame(f'Vertebra L{k}',s) for k in (1,2,3,4)];fe=alto('Femoral nerve',s);ot=alto('Obturator nerve',s)
    g=[]
    for k,p in enumerate(rad):
        q=lerp(p,fe,.55)+A(s*.012,0,0)
        if k: g.append(nervo([p,p+A(s*.012,-.006,-.012),q,fe],.0019,36))
    g.append(nervo([rad[0],rad[0]+A(s*.022,-.008,-.022),A(s*.066,.020,1.035),A(s*.105,-.012,.985)],.0012,32))
    g.append(nervo([rad[0]+A(s*.008,-.004,-.008),lerp(rad[1],rad[1]+A(s*.012,-.006,-.012),.8)],.0012))
    for k in (1,2,3): g.append(nervo([rad[k]+A(s*.010,-.005,-.010),lerp(rad[k],ot,.6),ot],.0012,30))
    return unisci(*g)
coppia('Nervoso','Lumbar plexus','Plesso lombare','Plexus lumbalis',lombare,NR)
def sacr(k,s):
    return A(s*(.028-.004*k),[.032,.040,.052,.064][k],[.955,.928,.903,.883][k])
def sciatico(s): return alto('Sciatic nerve',s)
def sacrale(s):
    sc=sciatico(s);g=[]
    tronco=forame('Vertebra L4',s);l5=forame('Vertebra L5',s)
    g.append(nervo([tronco,l5+A(s*.010,-.006,-.012),A(s*.036,.022,.955),lerp(A(s*.036,.022,.955),sc,.6),sc],.0022,44))
    g.append(nervo([l5,l5+A(s*.010,-.006,-.012)],.0018))
    pu=alto('Pudendal nerve',s)
    for k in range(4):
        p=sacr(k,s)
        if k<3: g.append(nervo([p,p+A(s*.012,-.004,-.008),lerp(p,sc,.65)+A(s*.002,-.004,0),sc],.0022-.0003*k,32))
        if k>0: g.append(nervo([p,p+A(s*.008,-.004,-.008),lerp(p,pu,.6),pu],.0011,28))
    return unisci(*g)
coppia('Nervoso','Sacral plexus','Plesso sacrale','Plexus sacralis',sacrale,NR)
coppia('Nervoso','Inferior gluteal nerve','Nervo gluteo inferiore','Nervus gluteus inferior',
    lambda s:unisci(nervo([sciatico(s)+A(-s*.004,0,.004),A(s*.052,.062,.915),A(s*.066,.080,.890),A(s*.078,.090,.862)],.0016,30),
                    nervo([A(s*.066,.080,.890),A(s*.055,.093,.868),A(s*.050,.095,.846)],.001),nervo([A(s*.066,.080,.890),A(s*.092,.084,.884),A(s*.105,.074,.868)],.001)),
    ('Sistema nervoso','Nervi del bacino e dell’arto inferiore'))
def vago(s,z):
    v=V(L(s,'Vagus nerve (X)'));q=v[np.abs(v[:,2]-z)<.008];return q.mean(0)
def lar(s):
    fine=[A(s*.0125,.002,1.452),A(s*.0095,-.004,1.470)]
    if s>0:
        sotto=[vago(s,1.385),A(.026,.000,1.362),A(.012,.006,1.347),A(.009,.013,1.362)]
        return nervo(sotto+[A(.0118,.006,1.400),A(.0125,.004,1.430)]+fine,.0014,90)
    return nervo([vago(s,1.432),A(-.028,-.008,1.404),A(-.022,.004,1.399),A(-.015,.008,1.412),A(-.0125,.005,1.432)]+fine,.0014,70)
coppia('Nervoso','Recurrent laryngeal nerve','Nervo laringeo ricorrente','Nervus laryngeus recurrens',lar,('Sistema nervoso','Nervi cranici'))
def celiaco():
    c=C('Coeliac trunk')+A(0,.004,-.004);g=[]
    for s in (1,-1):
        gg=c+A(s*.014,.002,-.002);g.append(ovale(gg,A(.0058,.003,.0085),10,14,lambda d:1+.18*np.sin(6*d[0]+5*d[2])))
        for d in (A(.004,-.014,.012),A(.024,-.004,.004),A(.022,.006,-.018),A(.006,-.014,-.024),A(.014,.018,.026)):
            e=gg+d*A(s,1,1);g.append(nervo([gg,lerp(gg,e,.5)+A(s*.003,-.003,.002),e],.00075,16))
    for dz in (-.007,0,.007): g.append(nervo([c+A(-.012,0,dz),c+A(0,-.012,dz*1.4),c+A(.012,0,dz)],.0009))
    return unisci(*g)
nuova('Nervoso','Coeliac plexus','Plesso celiaco','Plexus coeliacus',celiaco(),ramo=NR)
