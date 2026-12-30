// Strutture mancanti inserite nel corpo dell'atlante. Geometria originale, coordinate in millimetri
// ricavate dai punti di riferimento dei modelli già presenti (x+ = sinistra della persona, z+ = davanti).
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {officina,V,sin,cos,PI,exp,max,min,abs,pow,liscia,caso} from './modella.js'
const TOT=2*PI
function pezzo(fn){ // esegue le istruzioni di modellazione e restituisce una sola geometria
 const g=[];const mesh=(geo,col,nome)=>{const a=geo.index?geo:geo;for(const k of Object.keys(a.attributes))if(!['position','normal'].includes(k))a.deleteAttribute(k);if(!a.index)a.setIndex(Array.from({length:a.attributes.position.count},(_,i)=>i));g.push(a);return new T.Mesh(a,new T.MeshStandardMaterial())}
 fn(officina({mesh}));return g.length>1?mergeGeometries(g):g[0]
}
export const strati={
 Mammelle:{icona:'circle-dot',colore:'e79a9a',scheda:'breast',pulsante:'Mammella in sezione · 3D',testo:'Ghiandola mammaria con lobuli, dotti galattofori, capezzolo e tessuto adiposo. Attiva la cute e regolane l’opacità per vederne la posizione.'},
 'Collo e gola':{icona:'mic',colore:'a9cbd3',scheda:'larynx',pulsante:'Laringe e gola · 3D',testo:'Laringe, faringe, lingua, tonsille e ghiandole salivari maggiori.'},
 'Apparato genitale':{icona:'users',colore:'d9908a',scheda:'',pulsante:'Apparato genitale in sezione · 3D',testo:'Strutture genitali che completano gli organi pelvici già presenti nel modello.'},
 'Midollo e radici':{icona:'activity',colore:'f2dc9a',scheda:'neuron',pulsante:'Neurone · 3D',testo:'Sostanza bianca e grigia, vie ascendenti in azzurro, vie discendenti in rosso e nuclei dei nervi cranici. Il midollo termina di norma tra L1 e L2 nell’adulto.'},
 Articolazioni:{icona:'bone',colore:'b7dbe4',scheda:'knee',pulsante:'Ginocchio · 3D',testo:'Legamenti, capsule, menischi, dischi e labbri articolari di tutte le articolazioni principali. Le capsule sono semitrasparenti.'},
 'Borse e guaine':{icona:'droplet',colore:'7fb0d8',scheda:'connective',pulsante:'Tessuto connettivo · 3D',testo:'Le borse sinoviali riducono l’attrito tra tendini, muscoli e osso. Le guaine avvolgono i tendini lunghi di mano e piede.'},
 Fasce:{icona:'layers',colore:'d9d3cb',scheda:'connective',pulsante:'Tessuto connettivo · 3D',testo:'Fasce, setti intermuscolari, retinacoli e aponeurosi. Dividono i muscoli in logge.'},
 Meningi:{icona:'shield',colore:'cdd4dc',scheda:'brain',pulsante:'Encefalo · 3D',testo:'Falce cerebrale, tentorio del cervelletto e dura madre spinale.'},
 'Pleura e peritoneo':{icona:'wind',colore:'b9cfe0',scheda:'copd',pulsante:'Polmone · 3D',testo:'Pleura, grande e piccolo omento e mesocolon trasverso.'},
 'Segmenti epatici':{icona:'pie-chart',colore:'d6b45e',scheda:'liver',pulsante:'Fegato in sezione · 3D',testo:'Gli otto segmenti di Couinaud. Ogni segmento ha un proprio peduncolo vascolare e biliare, base delle resezioni epatiche.'},
 Unghie:{icona:'hand',colore:'efcabb',scheda:'skin',pulsante:'Cute in sezione · 3D',testo:'Lamine ungueali e perionichio di mani e piedi.'},
 'Linfatico centrale':{icona:'waypoints',colore:'7fd39a',scheda:'lymph',pulsante:'Milza e linfonodo · 3D',testo:'La cisterna del chilo raccoglie la linfa degli arti inferiori e dell’addome. Il dotto toracico la porta all’angolo venoso sinistro. Il dotto linfatico destro drena il quadrante superiore destro.'},
 'Sacco pericardico':{icona:'shield',colore:'f0c9a8',scheda:'heart',pulsante:'Cuore in sezione · 3D',testo:'Sacco fibrosieroso che avvolge il cuore e l’origine dei grandi vasi.'}
}
export const testi={
 'Grandi labbra':'Pieghe cutanee che delimitano la vulva e proteggono il vestibolo, l’uretra e l’orifizio vaginale.','Piccole labbra':'Pieghe sottili e senza peli ai lati del vestibolo; in alto avvolgono il clitoride.','Ghiandola vestibolare maggiore':'Ghiandola di Bartolini. Secerne muco nel vestibolo vaginale. Se il dotto si ostruisce può formarsi una cisti.',
 'Funicolo spermatico':'Insieme di dotto deferente, arteria testicolare, plesso venoso pampiniforme, nervi e linfatici, avvolto da fasce e dal muscolo cremastere.','Scroto':'Sacca di cute e muscolo liscio che contiene i testicoli e li mantiene a una temperatura inferiore a quella del corpo.','Ghiandola bulbouretrale':'Ghiandola di Cowper. Piccola ghiandola sotto la prostata che secerne muco nell’uretra prima dell’eiaculazione.',
 'Ghiandola mammaria':'Insieme di lobi e lobuli che producono il latte. Si trova davanti al muscolo grande pettorale, immersa nel tessuto adiposo.','Dotti galattofori':'Raccolgono il latte dai lobi e si aprono sul capezzolo.','Areola e capezzolo':'Area pigmentata con ghiandole areolari. Sul capezzolo sboccano i dotti galattofori.','Tessuto adiposo mammario':'Circonda i lobi e determina gran parte del volume della mammella.',
 Vagina:'Canale fibromuscolare tra cervice uterina e vestibolo. Si trova dietro vescica e uretra e davanti al retto.','Uretra femminile':'Breve canale che collega la vescica al vestibolo. La brevità favorisce le infezioni ascendenti delle vie urinarie.',Clitoride:'Organo erettile. La maggior parte del corpo e delle radici è interna.',
 Epididimo:'Condotto molto convoluto, dietro al testicolo, in cui gli spermatozoi maturano e si accumulano.','Dotto deferente':'Trasporta gli spermatozoi dall’epididimo al dotto eiaculatore, passando nel canale inguinale.','Vescichetta seminale':'Produce una parte rilevante del liquido seminale.','Uretra maschile':'Attraversa prostata, pavimento pelvico e corpo spongioso. Trasporta urina e liquido seminale.','Corpi cavernosi':'Due colonne di tessuto erettile nella parte dorsale del pene.','Corpo spongioso e glande':'Tessuto erettile che circonda l’uretra e termina nel glande.',
 Surrene:'Ghiandola sopra il rene. La corticale produce aldosterone, cortisolo e androgeni, la midollare adrenalina e noradrenalina.',Paratiroidi:'Di solito quattro piccole ghiandole dietro la tiroide. Il paratormone aumenta la calcemia.',Timo:'Organo linfoide dietro lo sterno, dove maturano i linfociti T. Si riduce con l’età ed è sostituito in parte da tessuto adiposo.',
 'Cartilagine tiroidea':'La più grande cartilagine della laringe. Forma la prominenza anteriore del collo.','Cartilagine cricoide':'Anello completo sotto la tiroidea, più alto posteriormente.',Epiglottide:'Cartilagine elastica che contribuisce a proteggere le vie aeree durante la deglutizione.','Corde vocali':'Pieghe della laringe che vibrano al passaggio dell’aria e delimitano la glottide.',Faringe:'Condotto muscolare dietro naso, bocca e laringe, percorso da aria e cibo.',Lingua:'Organo muscolare per masticazione, deglutizione, gusto e parola.','Tonsilla palatina':'Tessuto linfoide tra i due archi del palato.','Tonsilla faringea':'Tessuto linfoide della rinofaringe. Se ingrossata viene chiamata comunemente adenoidi.',Parotide:'La maggiore delle ghiandole salivari, davanti e sotto l’orecchio. È attraversata dal nervo facciale.','Ghiandola sottomandibolare':'Ghiandola salivare sotto la mandibola.','Ghiandola sottolinguale':'Ghiandola salivare sotto la mucosa del pavimento orale.',
 'Midollo spinale':'Collega encefalo e periferia. Nell’adulto termina di norma tra L1 e L2.','Sacco durale':'Guaina di dura madre che contiene midollo, radici e liquor. Termina a livello sacrale.',
 'Menisco mediale':'Fibrocartilagine a forma di C, meno mobile del laterale.','Menisco laterale':'Fibrocartilagine quasi circolare, più mobile del mediale.','Legamento crociato anteriore':'Limita lo scivolamento in avanti della tibia rispetto al femore.','Legamento crociato posteriore':'Limita lo scivolamento all’indietro della tibia.','Legamento collaterale mediale':'Limita la deviazione in valgo del ginocchio.','Legamento collaterale laterale':'Limita la deviazione in varo del ginocchio.','Cartilagine articolare del ginocchio':'Cartilagine ialina che riveste le superfici ossee e riduce l’attrito.',
 'Dotto toracico':'Principale vaso linfatico. Sbocca vicino all’unione tra vena succlavia e giugulare interna sinistre.','Cisterna del chilo':'Dilatazione iniziale del dotto toracico, davanti alle prime vertebre lombari.','Dotto linfatico destro':'Drena la parte destra di capo, collo, torace e l’arto superiore destro.','Pericardio':'Sacco che avvolge il cuore. Lo spazio pericardico contiene poco liquido lubrificante.'
}
export function integra(part,donna){
 const M=(strato,nome,col,fn,op=1)=>part(strato,nome,col,()=>pezzo(fn),op,0)
 const L=(strato,nome,col,fn,op=1)=>{for(const s of [-1,1])part(strato,nome,col,()=>pezzo(o=>fn(o,s)),op,s)}
 const G='Ghiandole',C='Collo e gola',A='Apparato genitale'
 // collo e gola
 M(C,'Corde vocali',0xfdf3e4,o=>{for(const s of [-1,1])o.tubo('',0,[[s*.5,1478,28],[s*1.8,1478.5,18],[s*3.4,1479,9]],1.5)})
 L(C,'Tonsilla palatina',0xd58aa0,(o,s)=>o.massa('',0,[s*14,1533,23],[4,9,6],{forma:v=>1+.08*sin(11*v.y+7*v.z)}));M(C,'Tonsilla faringea',0xc98aa0,o=>o.massa('',0,[0,1569,9],[8,4,4],{forma:v=>1+.08*sin(12*v.x)}))
 // linfatico, pericardio
 const F='Linfatico centrale';M(F,'Cisterna del chilo',0x9fe0b4,o=>o.massa('',0,[-3,1122,-12],[4,17,3.6]));M(F,'Dotto toracico',0x7fd39a,o=>o.tubo('',0,[[-3,1135,-12],[-3,1165,-18],[-3,1200,-30],[-2,1250,-44],[-1,1300,-50],[4,1345,-46],[11,1385,-34],[17,1418,-14],[26,1424,2],[33,1413,10]],(t,a)=>1.7+.3*sin(t*70),{seg:140,lati:9}));M(F,'Dotto linfatico destro',0x7fd39a,o=>o.tubo('',0,[[-18,1432,-8],[-26,1427,2],[-33,1413,10]],1.5))
 M('Sacco pericardico','Pericardio',0xf0c9a8,o=>{const c=donna?[25,1291,37]:[20,1293,39];o.massa('',0,c,donna?[78,60,56]:[68,60,57],{rot:[0,0,-.45],n:44,n2:56,forma:v=>1+.1*max(0,v.y)-.05*max(0,v.x)})},.24)
 if(donna){
  const N='Mammelle',cx=101,cy=1249,dome=(x,y,k=1)=>{const r=min(1,Math.hypot(x/50,y/50));return 119+43*k*Math.sqrt(1-r*r)-9*max(0,abs(x)/50)},cap=s=>[s*102,1228,161]
  L(N,'Tessuto adiposo mammario',0xf2cc74,(o,s)=>o.massa('',0,[s*cx,cy,113],[50,50,45],{rot:[0,s*.2,0],n:34,n2:50,forma:v=>v.z<0?.35:1-.02*sin(11*v.x)*cos(9*v.y)}),.24)
  L(N,'Ghiandola mammaria',0xe08088,(o,s)=>{for(let i=0;i<24;i++){const a=i*2.4,r=7+34*Math.sqrt((i+.4)/24),x=r*cos(a),y=r*sin(a)*.95,z=dome(x,y,.7)-3;for(let k=0;k<17;k++){const b=Math.acos(1-2*(k+.5)/17),e=k*2.4;o.goccia('',0,[s*(cx+x+5.6*sin(b)*cos(e)),cy+y+5.6*cos(b),z+4.8*sin(b)*sin(e)],3,{n:6,n2:8})}}o.massa('',0,[s*(cx+37),cy+33,101],[15,11,8],{rot:[0,0,s*.6],forma:v=>1+.12*sin(9*v.x+6*v.y)})})
  L(N,'Dotti galattofori',0xf6e2c4,(o,s)=>{const q=cap(s);for(let i=0;i<24;i+=2){const a=i*2.4,r=7+34*Math.sqrt((i+.4)/24),x=r*cos(a),y=r*sin(a)*.95,z=dome(x,y,.7)-1;o.tubo('',0,[[s*(cx+x),cy+y,z],[s*(cx+x*.45),cy+y*.4-10,z+(q[2]-z)*.4],[q[0]+s*3*cos(a),q[1]+3*sin(a),q[2]-9],[q[0]+s*1.6*cos(a),q[1]+1.6*sin(a),q[2]+4]],t=>.9+1.1*exp(-(((t-.74)/.1)**2)),{seg:26,lati:8})}})
  L(N,'Areola e capezzolo',0xa8604c,(o,s)=>{const q=cap(s);o.massa('',0,[q[0],q[1],q[2]+2],[17,17,2.4],{forma:v=>1+.012*sin(40*v.x)});o.massa('',0,[q[0],q[1],q[2]+6],[5.5,5.5,6])})
  M(A,'Vagina',0xd8857c,o=>o.tubo('',0,[[1.5,846,-22],[1,828,-20],[0,800,-9],[0,776,0],[0,758,6]],(t,a)=>11.5*(1-.62*abs(cos(a)))*(1+.02*sin(t*110)),{rif:V(0,0,1),seg:90,lati:30}))
  M(A,'Uretra femminile',0xeac283,o=>o.tubo('',0,[[0,810,4],[0,788,11],[0,762,17]],3));M(A,'Clitoride',0xd96f78,o=>{o.tubo('',0,[[0,790,34],[0,786,38],[0,777,36]],3);for(const s of [-1,1])o.tubo('',0,[[0,790,34],[s*9,784,26],[s*17,776,12]],t=>2.6*(1-.5*t))})
  L(A,'Grandi labbra',0xd9a291,(o,s)=>o.tubo('',0,[[s*4,798,38],[s*13,778,31],[s*16,758,15],[s*11,749,0],[s*3,748,-9]],t=>1.5+5.2*sin(PI*t)))
  L(A,'Piccole labbra',0xd3787c,(o,s)=>o.tubo('',0,[[s*1.5,789,36],[s*6,773,25],[s*7.5,759,11],[s*4,753,1],[s*1.5,752,-4]],t=>.7+2.2*sin(PI*t)))
  L(A,'Ghiandola vestibolare maggiore',0xe2b36c,(o,s)=>{o.massa('',0,[s*12,759,-3],[4,5.5,4]);o.tubo('',0,[[s*11,759,-1],[s*6,758,4]],.8)})
 }else{
  L(A,'Funicolo spermatico',0xc9907f,(o,s)=>o.tubo('',0,[[s*38,874,44],[s*26,850,60],[s*21,815,62],[s*21,780,62],[s*21,757,58]],t=>6.2-1.6*abs(t-.5),{lati:20,seg:60}),.3)
  M(A,'Scroto',0xd7a08c,o=>o.massa('',0,[0,740,57],[37,27,24],{n:44,n2:56,forma:v=>1-.07*Math.exp(-((v.x/.12)**2))+.015*sin(23*v.y)*sin(19*v.x)}),.28)
  L(A,'Ghiandola bulbouretrale',0xe2b36c,(o,s)=>{o.massa('',0,[s*7,804,-12],[3.6,3.6,3.6]);o.tubo('',0,[[s*6,803,-10],[s*1.5,797,-2]],.7)})
 }
}
