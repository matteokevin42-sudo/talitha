"""Rebuild meshes and slice labels from the licensed study volumes documented in FONTI-VOLUMI.md."""
import sys, gzip, hashlib, json, struct
from pathlib import Path
import numpy as np
from scipy import ndimage as ndi
from skimage.measure import marching_cubes
import nibabel as nib

source=Path(sys.argv[1])
root=Path(__file__).resolve().parents[1]
def verified(file,digest):
 p=source/file
 assert hashlib.sha256(p.read_bytes()).hexdigest()==digest
 return nib.load(p)
ct=verified('s0004.nii.gz','e3b79850e0a7d425bce31b51608c934c07bb81db51894dbf1308890a116b258b')
cm=verified('s0004-mask.nii.gz','ed848ade4e630dfbdfc93d312b5cb0615b8728a8c2b9dd9d615cefe6c4c0ef51')
mr=verified('m0507.nii.gz','087e923570520535dce0f30b19acb56ac163380a66d9bf6a85026cc4ada09067')
mm=verified('m0507-mask.nii.gz','617d408e7d798cee2b80dcfb0efb20ffa7ab2c2b2692897e896a619d7f05ac0a')
assert cm.shape==(20,*ct.shape) and mm.shape==mr.shape and np.allclose(mr.affine,mm.affine)
assert np.allclose(ct.affine,cm.affine,atol=.001)
# Channel order in MedOtter train.jsonl, s0004. AMOS labels use the order in train/labelsTr.
ids=[12,11,14,13,5,4,3,2,6,15,16,17,18,19,10,20,1,7,21,22]
names=['','Milza','Rene destro','Rene sinistro','Colecisti','Esofago','Fegato','Stomaco','Aorta','Vena cava inferiore','Pancreas','Surrene destro','Surrene sinistro','Duodeno','Colon','Lobo inferiore sinistro','Lobo inferiore destro','Lobo medio destro','Lobo superiore sinistro','Lobo superiore destro','Intestino tenue','Trachea','Vescica']
d=np.zeros(ct.shape,np.uint8)
channels=cm.dataobj.get_unscaled()
for i,n in enumerate(ids): d[channels[i]>0]=n
del channels
metadata={}
def save(k,data,allowed):
 scan=nib.load(root/'dist'/(k+'.nii.gz'))
 assert scan.shape==data.shape and nib.aff2axcodes(scan.affine)==('R','A','S')
 data=np.where(np.isin(data,allowed),data,0).astype('u1')
 records=[]
 meshes=[]
 for i in allowed:
  mask=data==i
  if mask.sum()<400:
   data[mask]=0
   continue
  center=np.array(np.unravel_index(ndi.distance_transform_edt(mask,sampling=scan.header.get_zooms()).argmax(),mask.shape))
  assert data[tuple(center)]==i
  # The geometry is sampled on a coarser grid, voxel labels stay at full resolution.
  stride=1 if mask.sum()<6000 else 2 if mask.sum()<80000 else 3
  v,f,_,_=marching_cubes(mask.astype('f'),.5,step_size=stride,allow_degenerate=False)
  assert len(v)<65535
  meshes.append((v*2).astype('<u2').tobytes()+f.astype('<u2').tobytes())
  records.append(dict(id=i,title=names[i],point=center.tolist(),v=len(v),f=len(f)))
 meta={r['id']:r['point'] for r in records}
 if 2 in meta:assert meta[2][0]>meta[3][0]
 if 15 in meta:assert meta[16][0]>meta[15][0]
 metadata[k]=records
 with gzip.open(root/'dist'/(k+'.labels.gz'),'wb') as o:o.write(data.tobytes(order='F')+b''.join(meshes))
 print(k,len(records),sum(e['f'] for e in records))
if '--pelvis' in sys.argv:
 metadata=json.loads((root/'segmenti.json').read_text())
 target=np.diag([1.6,1.6,1.6,1])
 target[:3,3]=[-165,9,2]
 shape=(252,179,128)
 matrix=np.linalg.inv(ct.affine)@target
 raw=ndi.affine_transform(np.asanyarray(ct.dataobj),matrix,output_shape=shape,order=1,cval=-1024,output=np.float32,prefilter=False)
 scan=nib.Nifti1Image(np.rint(raw).astype('<i2'),target)
 scan.header.set_xyzt_units('mm')
 nib.save(scan,root/'dist'/'tc-pelvi.nii.gz')
 labels=ndi.affine_transform(d,matrix,output_shape=shape,order=0,prefilter=False)
 save('tc-pelvi',labels,[14,20,22])
else:
 save('rm-addome',np.asanyarray(mm.dataobj),list(range(1,14)))
 for k,zi,allowed in [('tc-addome',130,[1,2,3,4,5,6,7,10,11,12,13,14,20]),('tc-torace',333,[5,15,16,17,18,19,21])]:
  target=np.diag([1.6,1.6,1.6,1])
  target[:3,3]=[-165,9,zi]
  a=ndi.affine_transform(d,np.linalg.inv(ct.affine)@target,output_shape=nib.load(root/'dist'/(k+'.nii.gz')).shape,order=0,prefilter=False)
  save(k,a,allowed)
(root/'segmenti.json').write_text(json.dumps(metadata,ensure_ascii=False,indent=1))
