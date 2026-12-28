# Riduce le copertine trasparenti in WebP e scrive src/copertine.js. Uso: python3 copertine.py CARTELLA_PNG
import sys,glob,os,json
from PIL import Image
S=sys.argv[1];R='/home/claude/talitha/';O=R+'risorse/copertine/';os.makedirs(O,exist_ok=True);tot=0;piene=[]
for f in glob.glob(O+'*'):os.remove(f)
for f in sorted(glob.glob(S+'/*.png')):
    n=os.path.basename(f)[:-4];m=Image.open(f)
    if n[0]=='r':piene.append(n);m=m.convert('RGB');q=min(m.size);x=(m.width-q)//2;y=(m.height-q)//2;m=m.crop((x,y,x+q,y+q)).resize((360,360))
    else:
        m=m.convert('RGBA');b=m.getchannel('A').point(lambda v:255 if v>8 else 0).getbbox()
        if not b:print('vuota',n);continue
        A=m.getchannel('A').resize((100,100));
        if sum(A.tobytes())/2550000<.012:print('vuota',n,end=' ');continue
        if n[0]=='l' and os.path.basename(f) and any(open(g,'rb').read()==open(f,'rb').read() for g in glob.glob(S+'/'+n.rsplit('-',1)[0]+'-*.png') if g<f):continue
        if n in ('v-muscolatura-disponibile','v-albero-arterioso-disponibile','v-rete-venosa-disponibile','v-nervi-cranici'):
            c=m.crop(b);q=int(c.width*1.12);t=Image.new('RGBA',(q,q));t.paste(c.crop((0,0,c.width,q-int(q*.05))),((q-c.width)//2,int(q*.05)));m=t.resize((420,420))
        elif n[0]=='p':
            c=m.crop(b);w,h=c.size;mx=min(1.35,.9*m.width/w,.86*m.height/h) if b[0]>4 and b[1]>4 and b[2]<m.width-4 and b[3]<m.height-4 else 0
            if mx>1.02:
                c=c.resize((int(w*mx),int(h*mx)));t=Image.new('RGBA',m.size);t.paste(c,((m.width-c.width)//2,(m.height-c.height)//2));m=t
            m=m.resize((420,560))
        else:
            tocca=b[0]<4 or b[2]>m.width-4
            if tocca or b[1]<4 or b[3]>m.height-4:piene.append(n)
            if tocca:q=min(m.size);x=(m.width-q)//2;y=(m.height-q)//2;m=m.crop((x,y,x+q,y+q))
            else:
                c=m.crop(b);q=int(max(c.size)*1.12);t=Image.new('RGBA',(q,q));t.paste(c,((q-c.width)//2,(q-c.height)//2));m=t
            m=m.resize((420,420))
    m.save(O+n+'.webp',quality=78,alpha_quality=80,method=6);tot+=os.path.getsize(O+n+'.webp')
l=sorted(os.path.basename(x)[:-5] for x in glob.glob(O+'*.webp'))
open(R+'src/copertine.js','w').write('// Generato da icona/copertine.py\nexport const COPERTINE=new Set('+json.dumps(l)+')\nexport const PIENE=new Set('+json.dumps(piene)+')\n');print(len(l),round(tot/1e6,2),'MB')
