# Geometria originale TALITHA che sostituisce le parti con riferimenti non commerciali (reni, pelvi renale, orecchio interno, ossicini). mm, x+ sinistra, y+ dietro, z+ su
import numpy as np
from math import pi,sin,cos,sqrt,exp
A=np.array;nz=lambda a:A(a,float)/np.linalg.norm(a)
def unisci(l):
  o=0;V=[];I=[]
  for v,i in l:V.append(v);I.append(i+o);o+=len(v)
  return np.concatenate(V),np.concatenate(I)
def curva(P,n):
  P=A(P,float);Q=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);r=[]
  for k in np.linspace(0,len(P)-1,n):
    i=min(int(k),len(P)-2);t=k-i;a,b,c,d=Q[i:i+4];r.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
  return A(r)
def tubo(P,R,n=40,m=16,piatto=1,chiudi=True):
  C=curva(P,n);T=np.gradient(C,axis=0);T/=np.linalg.norm(T,axis=1)[:,None];N=np.cross(T[0],[0,0,1] if abs(T[0][2])<.9 else [1,0,0]);N/=np.linalg.norm(N);v=[]
  for i in range(n):
    N=N-T[i]*(N@T[i]);N/=np.linalg.norm(N);B=np.cross(T[i],N);r=R(i/(n-1)) if callable(R) else R
    if chiudi and i in(0,n-1):r*=.45
    for j in range(m):a=2*pi*j/m;v.append(C[i]+N*cos(a)*r+B*sin(a)*r*piatto)
  I=[]
  for i in range(n-1):
    for j in range(m):a,b=i*m+j,i*m+(j+1)%m;I+=[[a,b,a+m],[b,b+m,a+m]]
  v+=[C[0]-T[0]*R_(R,0)*.4,C[-1]+T[-1]*R_(R,1)*.4];k=n*m
  for j in range(m):I+=[[k,(j+1)%m,j],[k+1,(n-1)*m+j,(n-1)*m+(j+1)%m]]
  return A(v),A(I)
R_=lambda R,t:R(t) if callable(R) else R
def sfera(c,r,f=None,n=24,m=32,base=None):
  B=np.eye(3) if base is None else A(base);v=[];I=[]
  for i in range(n+1):
    p=pi*i/n
    for j in range(m):
      a=2*pi*j/m;d=A([sin(p)*cos(a),sin(p)*sin(a),cos(p)]);q=d*A(r)
      if f is not None:q=f(d,q)
      v.append(A(c)+q@B)
  for i in range(n):
    for j in range(m):a,b=i*m+j,i*m+(j+1)%m;I+=[[a,a+m,b],[b,a+m,b+m]]
  return A(v),A(I)
def terna(L,M):
  L=nz(L);M=A(M,float);M=nz(M-L*(M@L));return A([M,np.cross(L,M),L])
def rene(s):
  L=[-s*.13,.15,.97];M=[-s*.88,-.47,.02];c=A([-59.5,9.5,1094]) if s<0 else A([61.5,18,1112]);H,W,T=(52.5,28,16.5) if s<0 else (54,27,17)
  def f(d,q):
    u=d[2];k=max(0,d[0]);x=q[0]*(1+.05*(1-u*u))+.2*W*u*u-.09*W;x-=.52*W*exp(-(u/.27)**2)*k**3
    y=q[1]*(1-.3*exp(-(u/.24)**2)*k**4);g=1+.012*sin(5*u+2*d[1])*sin(4*d[0]+1);return A([x*g,y*g,q[2]*(1+.02*d[0])])
  return sfera(c,(W,T,H),f,46,60,terna(L,M)),c,terna(L,M),W
def pelvi(s,ur):
  _,c,B,W=rene(s);z=ur[:,2];top=ur[z>z.max()-3].mean(0);loc=lambda x,y,u:c+A([x,y,u])@B
  il=loc(W*.62,0,-4);mz=loc(W*.2,0,0);p=[tubo([top+A([0,0,-2]),top+A([0,0,1])+(il-top)*.3,il,mz],lambda t:2.6+7.2*min(1,t*1.35)**1.3-max(0,t-.75)*9,40,20,.6)]
  for u,x in[(22,-2),(2,-9),(-21,-2)]:
    a=loc(W*.28,0,u*.25);b=loc(x*.6,0,u*.75);p.append(tubo([mz*.6+a*.4,a,b],lambda t:4.6-1.4*t,20,16,.8))
    for du,y in[(9,3.5),(-1,-5),(-9,3)]:
      e=loc(x-4.5,y,u+du*.9);p.append(tubo([b*.75+a*.25,b,e],lambda t:2.2+.3*sin(pi*t)+3.2*max(0,t-.72)**1.0*3.2,16,14))
  return unisci(p)
def coclea(s):
  c=A([s*39.6,.2,1580]);D=nz([s*.42,-.86,-.28]);B=terna(D,[0,.2,1]);P=[]
  for i in range(60):
    t=i/59;a=2*pi*2.6*t;r=3.35*(1-t)**.85+.55;P.append(c+A([r*cos(a)*s,r*sin(a),-2.1+4.4*t**1.1])@B)
  return unisci([tubo(P,lambda t:1.15-.62*t,170,16),tubo([c+A([0,0,-2.6])@B,c+A([0,0,1.9])@B],lambda t:2.1-1.5*t,10,18)])
def vestibolo(s):
  c=A([s*38.4,6.6,1582.2]);p=[sfera(c,(2.1,2.7,2.3),lambda d,q:q*(1+.12*sin(3*d[1]+1)*d[2]),24,30)];q=c+A([s*1.2,3,1.2])
  for u,w,r,o in[(nz([s*.7,-.7,0]),A([0,0,1.]),3.3,A([s*.6,-1.2,2.0])),(nz([s*.7,.7,0]),A([0,0,1.]),3.3,A([s*.4,1.6,.2])),(nz([s*.86,.5,0]),nz([-.5*s,.8,-.28]),2.9,A([s*.9,.9,-1.0]))]:
    P=[q+o+r*(cos(a)*u+sin(a)*w) for a in np.linspace(-.85,pi+.85,14)];P=[c+(P[0]-c)*.35]+P+[c+(P[-1]-c)*.35]
    p.append(tubo(P,lambda t:.55+.42*exp(-((t-.12)/.05)**2),70,12))
  return unisci(p)
def martello(s):
  X=lambda x,y,z:A([s*x,y,z]);return unisci([sfera(X(47.2,3.9,1584.7),(1.25,1.2,1.5),None,18,24),tubo([X(47.3,3.9,1584),X(47.8,3.8,1582.3),X(48.6,3.6,1580.8),X(48.4,3.9,1578.6)],lambda t:.72-.32*t+.18*exp(-((t-.45)/.1)**2),30,12),tubo([X(48,3.7,1582),X(48.7,2.9,1581.6)],lambda t:.36-.15*t,8,10)])
def incudine(s):
  X=lambda x,y,z:A([s*x,y,z]);return unisci([sfera(X(47.1,6.1,1584.3),(1.15,1.5,1.35),None,18,24),tubo([X(47.1,6.4,1584.2),X(47.4,7.9,1584),X(47.6,9.3,1583.6)],lambda t:.95-.65*t,18,12),tubo([X(47,6.2,1583.8),X(46.7,6.5,1582),X(46.2,6.1,1580.4),X(45.3,5.2,1580.2)],lambda t:.75-.4*t,26,12),sfera(X(45.1,5,1580.3),(.42,.42,.42),None,10,12)])
def staffa(s):
  X=lambda x,y,z:A([s*x,y,z]);return unisci([sfera(X(44.5,4.7,1580.5),(.5,.5,.5),None,12,14),tubo([X(44.3,4.7,1580.6),X(43.2,3.4,1580.8),X(41.7,3.3,1581.3)],.24,18,10),tubo([X(44.3,4.7,1580.6),X(43.1,5.6,1580.8),X(41.7,5.7,1581.3)],.27,18,10),sfera(X(41.4,4.5,1581.4),(.24,1.55,.75),None,12,24)])
def tutti(ureteri):
  o={}
  for s,k in((-1,'.r'),(1,'.l')):
    o['Kidney'+k]=rene(s)[0];o['Renal pelvis'+k]=pelvi(s,ureteri['Ureter'+k])
    for n,f in(('Cochlea',coclea),('Vestibule',vestibolo),('Malleus',martello),('Incus',incudine),('Stapes',staffa)):o[n+k]=f(s)
  return o
def orienta(v,i): # normali verso l'esterno
  a,b,c=v[i[:,0]],v[i[:,1]],v[i[:,2]];return i if (np.einsum('ij,ij->i',a,np.cross(b,c))).sum()>0 else i[:,::-1]
