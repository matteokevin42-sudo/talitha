# Scrive le schermate, ridotte, nel registro della prova.
import base64,glob,io,sys
from PIL import Image
for f in sorted(glob.glob('prove/uscita/*.png')):
    m=Image.open(f).convert('RGB');w=int(sys.argv[1]);m=m.resize((w,m.height*w//m.width));b=io.BytesIO();m.save(b,'JPEG',quality=62)
    t=base64.b64encode(b.getvalue()).decode();print('IMMAGINE',f.split('/')[-1].replace(' ','_'))
    for i in range(0,len(t),3000):print('B64:'+t[i:i+3000])
