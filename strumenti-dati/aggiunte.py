#!/usr/bin/env python3
"""Strutture che mancano nel modello di origine: geometria originale agganciata a ossa e organi presenti.
Rigenera i file di risorse/ a partire da una copia senza aggiunte (quella del commit v30.2): aggiunte.py CARTELLA_ORIGINE
Coordinate in metri: z in alto, y negativo avanti, x positivo a sinistra della persona."""
import sys,json,gzip,re,shutil
import numpy as np
ORIG=sys.argv[1].rstrip('/')+'/'; R=__file__.rsplit('/',2)[0]+'/risorse/'
data={s:json.load(open(ORIG+f'data{s}.json')) for s in 'MF'}
def nomefile(g,s): return g+(s if g in('Cuore','Digerente') else '2' if g=='Nervoso' else 'F' if s=='F' and g in('Cute','Visceri') else '')+'.bin'
FILE={}
for s in 'MF':
    for g,parts in data[s].items():
        f=nomefile(g,s)
        if f in FILE: continue
        try: b=open(ORIG+f,'rb').read()
        except FileNotFoundError: continue
        if b[:2]==b'\x1f\x8b': b=gzip.decompress(b)
        k=0;L=[]
        for x in parts:
            n,t=x[3],x[4]
            v=np.frombuffer(b,'<i2',n*3,k).reshape(-1,3)/16000;k+=6*n
            i=np.frombuffer(b,'<u2',t,k).reshape(-1,3);k+=2*t
            L.append([x[0],v,i.astype(int),x])
        FILE[f]=L
TUTTI={}
for f,L in FILE.items():
    for e in L: TUTTI.setdefault(e[0],e)
def V(n): return TUTTI[n][1]
def A(*p): return np.array(p,float)
def S(n,q):
    "vertice della struttura n più vicino al punto q"
    v=V(n);return v[np.argmin(((v-q)**2).sum(1))].copy()
def C(n): v=V(n);return (v.min(0)+v.max(0))/2
def B(n,fx,fy,fz):
    "vertice più vicino a un punto dato in frazioni del riquadro della struttura"
    v=V(n);lo,hi=v.min(0),v.max(0);return S(n,lo+(hi-lo)*A(fx,fy,fz))
def M(p): return p*A(-1,1,1)
def lerp(a,b,t): return a+(b-a)*t

# ---------- primitive ----------
def spline(P,m):
    P=[np.asarray(p,float) for p in P]
    Q=[2*P[0]-P[1]]+P+[2*P[-1]-P[-2]];out=[];N=len(P)-1
    for k in range(m+1):
        u=k/m*N;j=min(int(u),N-1);t=u-j;p0,p1,p2,p3=Q[j:j+4]
        out.append(.5*((2*p1)+(-p0+p2)*t+(2*p0-5*p1+4*p2-p3)*t*t+(-p0+3*p1-3*p2+p3)*t**3))
    return np.array(out)
def unit(a): n=np.linalg.norm(a);return a/n if n>1e-12 else a
def orienta(v,i):
    a,b,c=v[i[:,0]],v[i[:,1]],v[i[:,2]]
    return i[:,[0,2,1]] if (a*np.cross(b,c)).sum()<0 else i
def tubo(P,r,piatto=1.0,lato=None,m=28,n=10,fuso=True):
    "tubo lungo i punti P; r raggio massimo; piatto = spessore/larghezza; lato = direzione della larghezza"
    Q=spline(P,m);vv=[];prev=None
    for k,q in enumerate(Q):
        t=unit(Q[min(k+1,m)]-Q[max(k-1,0)]);u=k/m
        if lato is not None: a=unit(np.asarray(lato,float)-t*np.dot(lato,t))
        else:
            a=prev if prev is not None else unit(np.cross(t,A(0,0,1) if abs(t[2])<.9 else A(1,0,0)))
            a=unit(a-t*np.dot(a,t))
        prev=a;b=np.cross(t,a)
        rr=r(u) if callable(r) else r*(.3+.7*np.sin(np.pi*(.06+.88*u))**.7 if fuso else 1)
        for j in range(n):
            g=2*np.pi*j/n;vv.append(q+a*np.cos(g)*rr+b*np.sin(g)*rr*piatto)
    vv+= [Q[0],Q[-1]];ii=[];c0=len(vv)-2
    for k in range(m):
        for j in range(n):
            p=k*n+j;q=k*n+(j+1)%n;ii+=[(p,q,p+n),(q,q+n,p+n)]
    for j in range(n):
        ii+=[(c0,(j+1)%n,j),(c0+1,m*n+j,m*n+(j+1)%n)]
    v=np.array(vv);return v,orienta(v,np.array(ii))
def lamina(righe,sp,m=20,n=16):
    "foglio con spessore teso tra più linee di guida (ognuna una lista di punti, dall'origine all'inserzione)"
    col=[spline(r,m) for r in righe]
    G=np.array([spline([c[k] for c in col],n) for k in range(m+1)])   # (m+1, n+1, 3)
    N=np.zeros_like(G)
    for k in range(m+1):
        for j in range(n+1):
            a=G[min(k+1,m),j]-G[max(k-1,0),j];b=G[k,min(j+1,n)]-G[k,max(j-1,0)];N[k,j]=unit(np.cross(a,b))
    W=n+1;top=[];bot=[]
    for k in range(m+1):
        for j in range(n+1):
            e=min(1,4*min(j,n-j)/n+.25);h=sp*e/2
            top.append(G[k,j]+N[k,j]*h);bot.append(G[k,j]-N[k,j]*h)
    v=np.array(top+bot);o=len(top);ii=[]
    for k in range(m):
        for j in range(n):
            a=k*W+j;b=a+1;c=a+W;d=c+1;ii+=[(a,c,b),(b,c,d),(o+a,o+b,o+c),(o+b,o+d,o+c)]
    bordo=[(0,j) for j in range(n+1)]+[(k,n) for k in range(1,m+1)]+[(m,j) for j in range(n-1,-1,-1)]+[(k,0) for k in range(m-1,0,-1)]
    for q in range(len(bordo)):
        a=bordo[q][0]*W+bordo[q][1];b=bordo[(q+1)%len(bordo)][0]*W+bordo[(q+1)%len(bordo)][1];ii+=[(a,b,o+a),(b,o+b,o+a)]
    return v,orienta(v,np.array(ii))
def ovale(c,r,m=16,n=20,f=None):
    vv=[];ii=[]
    for k in range(m+1):
        a=np.pi*k/m
        for j in range(n):
            g=2*np.pi*j/n;d=A(np.sin(a)*np.cos(g),np.sin(a)*np.sin(g),np.cos(a));vv.append(c+d*r*(f(d) if f else 1))
    for k in range(m):
        for j in range(n):
            p=k*n+j;q=k*n+(j+1)%n;ii+=[(p,p+n,q),(q,p+n,q+n)]
    v=np.array(vv);return v,orienta(v,np.array(ii))
def unisci(*g):
    o=0;vv=[];ii=[]
    for v,i in g: vv.append(v);ii.append(i+o);o+=len(v)
    return np.vstack(vv),np.vstack(ii)

# ---------- registro ----------
NUOVE={}   # id -> (gruppo, it, la, geometria, geometria_tendine|None, rami, sessi)
def nuova(g,id,it,la,geo,tendine=None,ramo=(),sessi='MF'):
    NUOVE[id]=(g,it,la,geo,tendine,list(ramo),sessi)
def coppia(g,id,it,la,fn,ramo=(),sessi='MF'):
    "fn(s) con s=+1 (sinistra) o -1 (destra); restituisce geometria o (ventre, tendine)"
    for s,suf,d in ((1,'.l','sx'),(-1,'.r','dx')):
        r=fn(s);ven,ten=(r if isinstance(r[0],tuple) else (r,None))
        nuova(g,id+suf,f'{it} · {d}',la,ven,ten,ramo,sessi)
def m_(p,s): return p if s>0 else M(p)
def L(s,n): return n+('.l' if s>0 else '.r')

exec(open(__file__.rsplit('/',1)[0]+'/aggiunte_parti.py').read())

# ---------- scrittura ----------
albero=json.load(open(ORIG+'albero.json'))
def ramo(nomi):
    out=[]
    for x in nomi:
        if x not in albero['nomi']: albero['nomi'].append(x)
        out.append(albero['nomi'].index(x))
    return out
def voce(id,g,it,la,geo,ten):
    v,i=geo;nt=len(v)
    if ten is not None: v,i=unisci((v,i),ten)
    assert len(v)<65536 and np.abs(v).max()<2.04,(id,len(v))
    x=[id,it,la,len(v),i.size]+([nt] if g=='Muscoli' else [])
    return [id,v,i,x]
ELENCO=[]
for id,(g,it,la,geo,ten,rm,sessi) in NUOVE.items():
    files={nomefile(g,s) for s in sessi}
    e=voce(id,g,it,la,geo,ten)
    for f in files:
        FILE.setdefault(f,[])
        if any(x[0]==id for x in FILE[f]): raise SystemExit('doppio '+id)
        FILE[f].append(e)
    if rm: albero['id'][id]=ramo(rm)
    ELENCO.append(id)
for id,geo in SOSTITUITE.items():
    for f,Lf in FILE.items():
        for e in Lf:
            if e[0]==id:
                v,i=geo;e[1],e[2]=v,i;e[3]=e[3][:3]+[len(v),i.size]+e[3][5:]
for f,Lf in FILE.items():
    b=b''.join(np.round(v*16000).astype('<i2').tobytes()+i.astype('<u2').tobytes() for _,v,i,_x in Lf)
    open(R+f,'wb').write(gzip.compress(b,9,mtime=0))
for s in 'MF':
    d=data[s]
    for g in d:
        f=nomefile(g,s)
        if f in FILE:
            # le liste dei file condivisi devono coincidere tra i due sessi
            if g=='Genitali' and s=='F': continue
            d[g]=[e[3] for e in FILE[f]]
    json.dump(d,open(R+f'data{s}.json','w'),ensure_ascii=False,separators=(',',':'))
json.dump(albero,open(R+'albero.json','w'),ensure_ascii=False,separators=(',',':'))
print('aggiunte',len(ELENCO),'sostituite',len(SOSTITUITE))
