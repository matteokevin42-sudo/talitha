// Gruppi estratti da Z-Anatomy (CC BY-SA 4.0): file del gruppo → strato mostrato nell'atlante, colori e trasparenze.
export const STRATO={Legamenti:'Articolazioni',Gola:'Collo e gola',Spinale:'Midollo e radici',Genitali:'Apparato genitale',Borse:'Borse e guaine',Fasciale:'Fasce',Dura:'Meningi',Sierose:'Pleura e peritoneo',Palpebre:'Occhi',Lamine:'Unghie',Segmenti:'Segmenti epatici'}
const SEG=['c98b5c','7fa8d6','8ec7a0','d6b45e','c77f86','9a86c9','6fbfc0','d98f55']
const ROM=['(I)','(II)','(III)','(IV)','(V)','(VI)','(VII)','(VIII)']
export function colore(g,id){
 if(g==='Muscoli')return /papillary/.test(id)?'b95348':'a94237'
 if(g==='Legamenti')return /meniscus$|meniscus\.|labrum|disc|symphysis/.test(id)?'8fc3cf':/Articular capsule|membrane/.test(id)?'d8cfc4':/fat pad/.test(id)?'eccb78':'c3dbd8'
 if(g==='Gola')return /cartilage|Epiglottis|tube/.test(id)?'a9cbd3':/ligament|membrane/.test(id)?'e8dcc0':/gland|duct/.test(id)?'e0ae74':/Gingiva/.test(id)?'d98088':/Tongue/.test(id)?'c96468':'c9786c'
 if(g==='Spinale')return /corticospinal|Rubro|Tecto|reticulospinal|vestibulospinal/.test(id)?'d9756a':/thalamic|cerebellar|Cuneate|Gracile|tectal|Posterolateral/.test(id)?'6fa9d8':/horn|substance|nucleus|nuclei|root/i.test(id)?'b98a86':'f0e2b8'
 if(g==='Genitali')return /Urethra|deferens|Ejac/.test(id)?'f0dcae':/Epidid|Seminal/.test(id)?'dca56a':'c06a66'
 if(g==='Borse')return /sheath/.test(id)?'9fc4dc':'7fb0d8'
 if(g==='Fasciale')return /poneurosis|retinaculum|alba|tract|Inguinal/.test(id)?'eae3d2':'d9d3cb'
 if(g==='Dura')return 'cdd4dc'
 if(g==='Sierose')return /omentum/.test(id)?'e8c878':/Meso/.test(id)?'dfae84':'b9cfe0'
 if(g==='Palpebre')return /gland/.test(id)?'e0ae74':/tarsus/.test(id)?'d9b8a4':'8fc6d6'
 if(g==='Lamine')return 'efcabb'
 if(g==='Segmenti')return SEG[ROM.findIndex(r=>id.endsWith(r))]||'c98b5c'
 if(g==='Visceri'&&/Renal pelvis|Ureter/.test(id))return 'e6c19a'
 if(g==='Endocrine')return /thymus/.test(id)?'dfa0a4':/parathyroid/.test(id)?'d9a03a':'e8b84a'
}
export function velo(g,id){
 if(g==='Legamenti')return /Articular capsule/.test(id)?.5:/^Interosseous membrane|Obturator membrane|intercostal membrane/.test(id)?.8:1
 if(g==='Fasciale')return /poneurosis|retinaculum|alba|tract|Inguinal/.test(id)?.92:.38
 if(g==='Dura')return id==='Spinal dura'?.35:.72
 if(g==='Sierose')return id==='Pleura'?.3:.82
 if(g==='Borse')return .8
 if(g==='Spinale')return id==='White matter of spinal cord'?.42:1
 return 1
}
// vecchi nomi interni → nuovi, per schede, note e viste già salvate
export const ALIAS={Surrene:'Suprarenal gland',Paratiroidi:'Superior parathyroid gland',Timo:'Left lobe of thymus','Cartilagine tiroidea':'Thyroid cartilage','Cartilagine cricoide':'Cricoid cartilage',Epiglottide:'Epiglottis',Faringe:'Oropharynx',Lingua:'Tongue',Parotide:'Parotid gland','Ghiandola sottomandibolare':'Submandibular gland','Ghiandola sottolinguale':'Sublingual gland','Midollo spinale':'White matter of spinal cord','Sacco durale':'Spinal dura','Menisco mediale':'Medial meniscus','Menisco laterale':'Lateral meniscus','Legamento crociato anteriore':'Anterior cruciate ligament','Legamento crociato posteriore':'Posterior cruciate ligament','Legamento collaterale mediale':'Superficial part of tibial collateral ligament','Legamento collaterale laterale':'Fibular collateral ligament',Epididimo:'Epididymis','Dotto deferente':'Ductus deferens','Vescichetta seminale':'Seminal gland','Uretra maschile':'Urethra','Corpi cavernosi':'Corpus cavernosum of penis','Corpo spongioso e glande':'Corpus spongiosum of penis'}
