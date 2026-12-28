// Patologia generale: cellula, danno, morte cellulare, infiammazione, riparazione, neoplasia. Geometria originale.
import * as T from 'three'
import {officina,V,sin,cos,PI,exp,max,min,abs,pow,liscia,caso} from './modella.js'
const TOT=2*PI
function cellula(o,c,r,stato='sana',seme=0){
 const [x,y,z]=c,gonfia=stato==='reversibile',necr=stato==='necrosi',apo=stato==='apoptosi',k=gonfia?1.14:apo?.72:1
 const col=necr?0xe0a08c:gonfia?0xf0c4b0:apo?0xc9705f:0xeba58f,A=[.75,TOT-.75]
 o.massa('Membrana cellulare',necr?0xb9705f:0xd98a72,c,r*k,{arco:A,n:36,n2:48,forma:v=>1+(necr?.09*sin(9*v.x+7*v.y)*cos(6*v.z):.02*sin(6*v.x+4*v.y)),op:necr?.7:1,tex:'grana',ru:4,rv:4})
 o.massa('Citoplasma',col,c,r*k*.95,{arco:A,n:30,n2:40,forma:v=>1+(necr?.09*sin(9*v.x+7*v.y)*cos(6*v.z):0)})
 const N=[x-.12*r,y+.05*r,z+.1*r]
 if(necr){for(let i=0;i<9;i++)o.goccia('Nucleo in dissoluzione',0x9d87a8,[N[0]+.26*r*cos(i*2.4)*Math.sqrt(i/9),N[1]+.26*r*sin(i*2.4)*Math.sqrt(i/9),N[2]+.1*r],.06*r,{op:.6})}
 else if(apo)for(let i=0;i<5;i++)o.goccia('Nucleo frammentato',0x3d1f5c,[N[0]+.2*r*cos(i*2.4),N[1]+.2*r*sin(i*2.4),N[2]+.15*r],(.09+.05*caso(i))*r)
 else{o.massa('Nucleo',0x7b559c,N,.3*r,{n:22,n2:28,tex:'grana'});o.goccia('Nucleolo',0x35204f,[N[0]-.05*r,N[1]+.08*r,N[2]+.27*r],.075*r)}
 for(let i=0;i<9;i++){const a=i*2.4+seme,q=r*k*(.55+.2*caso(i+seme)),g=gonfia||necr;o.massa(g?'Mitocondri rigonfi':'Mitocondri',necr?0xb99a86:0xe2683f,[x+q*cos(a),y+q*sin(a),z+.12*r],[(g?.13:.12)*r,(g?.1:.052)*r,.05*r],{rot:[0,0,a+1],n:12,n2:16,op:necr?.6:1});if(!g)for(let j=-1;j<2;j++)o.tubo('Creste mitocondriali',0xffc0a0,[[x+q*cos(a)+.04*j*r,y+q*sin(a)-.025*r,z+.17*r],[x+q*cos(a)+.04*j*r,y+q*sin(a)+.025*r,z+.17*r]],.007*r,{seg:3,lati:5})}
 if(!necr&&!apo)for(let i=0;i<4;i++)o.tubo('Reticolo endoplasmatico',gonfia?0x9fc0e0:0x6f8fc7,Array.from({length:14},(_,j)=>{const a=.6+j*.17+seme;return [N[0]+(.4+.07*i)*r*cos(a),N[1]+(.4+.07*i)*r*sin(a),N[2]+.03*r]}),(gonfia?.034:.016)*r,{seg:30,lati:7})
 if(gonfia)for(let i=0;i<9;i++)o.goccia('Vacuoli',0xdff1fa,[x+r*.72*cos(i*1.7+.4),y+r*.72*sin(i*1.7+.4),z+.22*r],(.05+.05*caso(i))*r,{op:.8});
 if(gonfia||apo)for(let i=0;i<(apo?11:7);i++){const a=i*TOT/(apo?11:7)+.3;o.goccia(apo?'Corpi apoptotici':'Bolle di membrana',apo?0xc9705f:0xf0c4b0,[x+r*k*(apo?1.12+.28*caso(i):1.02)*cos(a),y+r*k*(apo?1.12+.28*caso(i):1.02)*sin(a),z],(apo?.12+.08*caso(i+4):.1)*r);if(apo&&i%2)o.goccia('Nucleo frammentato',0x3d1f5c,[x+r*k*(1.12+.28*caso(i))*cos(a),y+r*k*(1.12+.28*caso(i))*sin(a),z+.13*r],.055*r)}
 if(necr)for(let i=0;i<34;i++){const a=i*2.4,q=r*(1.05+.75*caso(i));o.goccia('Contenuto cellulare rilasciato',i%2?0xe0a08c:0xb99a86,[x+q*cos(a),y+q*sin(a),z+.3*(caso(i+50)-.5)],.028+.03*caso(i+20),{n:5,n2:7})}
}
const neutro=(o,x,y,z,r=.15)=>{o.massa('Neutrofili',0xe9d5ef,[x,y,z],r,{n:12,n2:16,forma:v=>1+.05*sin(9*v.x+6*v.y)});for(let i=0;i<3;i++)o.goccia('Neutrofili',0x5a2f86,[x+(i-1)*.055,y+.035*sin(i*2),z+r*.72],.048)}
export function generale(ctx){
 const o=officina(ctx),{n,motions}=ctx
 o.inquadra([0,0,0],1.12)
 if(n<4){cellula(o,[0,0,0],1.55,['sana','reversibile','necrosi','apoptosi'][n]);if(n===2)for(const [x,y] of [[-2.1,1.0],[2.05,.6],[1.7,-1.4]])neutro(o,x,y,.1,.2);if(n===3){o.massa('Macrofago',0x8fb8dd,[2.25,-1.35,-.1],[.6,.5,.4],{forma:v=>1+.13*sin(9*v.x+5*v.y),n:26,n2:34});o.massa('Macrofago',0x3f3a80,[2.35,-1.45,.25],[.2,.15,.1]);o.goccia('Corpi apoptotici',0xc9705f,[2.0,-1.15,.27],.12)}return}
 if(n===4||n===5){
  const E=n===4;o.tubo('Endotelio',0xe39a8e,[[-2.4,-.75,0],[0,-.7,0],[2.4,-.75,0]],E?.72:.55,{arco:[.9,TOT-.9],lati:34,tex:'grana'});for(let i=0;i<13;i++)o.massa('Endotelio',0xc77a70,[-2.2+.37*i,-.7+(E?.72:.55)*.98,.02],[E?.13:.17,.035,.1])
  for(let i=0;i<26;i++){const p=[-2.3+4.6*caso(i),-.75+.4*(caso(i+30)-.5),.05*sin(i)];const m=o.massa('Eritrociti',0xd8322c,p,[.1,.1,.04],{rot:[caso(i),.6,i],n:9,n2:14});const b=m.position.x;motions.push(t=>{const u=((p[0]+2.3)/4.6+t*(E?.05:.09))%1;m.position.x=b+(u*4.6-2.3-p[0])*o.g})}
  o.estruso('Tessuto interstiziale',0xe9c0ae,o.sagoma([[-2.4,.0],[2.4,.0],[2.4,2.0],[-2.4,2.0]],0,false),-.75,.25,{tex:'grana',ru:1,rv:1})
  if(E){for(const [x,y] of [[-1.7,-.18],[-1.0,-.12]])neutro(o,x,y,.25);neutro(o,-.35,.0,.2);for(const [x,y] of [[.15,.45],[.6,.85],[1.05,.65],[1.3,1.2],[.75,1.35]])neutro(o,x,y,.1);for(let i=0;i<16;i++)o.massa('Batteri',0x4f9f5a,[1.5+.6*(caso(i)-.3),1.35+.7*(caso(i+9)-.5),.05],[.075,.028,.028],{rot:[0,0,i],n:8,n2:10});o.massa('Macrofago',0x8fb8dd,[-.9,1.15,0],[.36,.3,.22],{forma:v=>1+.13*sin(9*v.x+5*v.y)});o.massa('Mastocita',0xb07ac8,[-1.75,.7,0],[.27,.23,.18]);for(let i=0;i<20;i++)o.goccia('Istamina',0xf5e27a,[-1.75+.5*cos(i*2.4)*Math.sqrt(i/20),.55-.3*caso(i),.15],.026,{n:5,n2:6})
   for(let i=0;i<14;i++)o.goccia('Edema',0x9fd8f0,[-1.9+3.8*caso(i+70),.25+1.5*caso(i+90),.0],.05+.05*caso(i),{op:.6});o.flusso(motions,'Percorso del neutrofilo',0xffffff,[[-2.1,-.35,.42],[-1.2,-.2,.42],[-.4,.05,.4],[.3,.5,.3],[1.2,1.1,.3]],.03,4,.09)}
  else{for(let i=0;i<12;i++)o.tubo('Collagene neoformato',0xf3d9bd,Array.from({length:8},(_,j)=>[-2.3+.66*j,.35+.13*i+.05*sin(j*1.8+i),.05+.08*caso(i)]),.035,{seg:40,lati:7});for(let i=0;i<9;i++){const x=-1.9+.48*i,y=.5+1.2*caso(i);o.massa('Fibroblasti',0xe8a06a,[x,y,.17],[.22,.065,.05],{rot:[0,0,caso(i)*2]});o.goccia('Nuclei',0x5a3478,[x,y,.215],[.07,.035,.03])}for(const x of [-1.4,-.2,1.1])o.tubo('Nuovi capillari',0xe0453c,[[x,-.2,.15],[x-.12,.4,.2],[x+.05,1.05,.22],[x+.32,1.15,.22],[x+.42,.6,.2],[x+.35,-.2,.15]],.055,{lati:12});for(let i=0;i<15;i++)o.massa('Epitelio in rigenerazione',0xf0a898,[-2.25+.32*i,2.05-.1*exp(-(((i-7)/2)**2)),.02],[.16,.1,.14])}
  return}
 // neoplasia: da epitelio normale a carcinoma invasivo, da sinistra a destra
 o.inquadra([0,.0,0],1.05,[.12,-.12,0]);o.estruso('Stroma',0xe9c0ae,o.sagoma([[-2.6,-1.9],[2.6,-1.9],[2.6,-.55],[-2.6,-.55]],0,false),-.6,.95,{tex:'fibre',ru:1,rv:1});for(let i=0;i<30;i++){const x=-2.55+.173*i;if(x>1.35&&x<2.35)continue;o.massa('Membrana basale',0x4fa3b5,[x,-.52,.05],[.1,.03,.38],{n:6,n2:8})}
 for(let i=0;i<20;i++)for(let j=0;j<4;j++){const x=-2.45+.258*i,z=(i+2.45)/22,q=liscia(x,-1.3,1.2),d=.11*q;if(j>2&&q<.1)continue;const px=x+d*(caso(i*4+j)-.5)*2,py=-.36+.27*j+d*(caso(i*7+j)-.5)*2+(q>.8?.12*caso(i+j):0),r=.125*(1+.35*q*(caso(i+j*9)-.3)),nome=x<-1.1?'Epitelio normale':x<.7?'Displasia':'Carcinoma';o.massa(nome,q<.15?0xf0b09c:q<.75?0xd9908f:0xb96a8a,[px,py,.1],[r,r*(q>.3?1:1.15),r],{n:9,n2:12});o.goccia('Nuclei',q>.5?0x3a1450:0x6a4488,[px,py,.1+r*.62],r*(.42+.35*q),{n:7,n2:9})}
 for(let i=0;i<30;i++){const y=-.7-1.0*caso(i),x=1.85+(caso(i+40)-.5)*(.75+.9*(-.7-y));o.massa('Carcinoma',0xb96a8a,[x,y,.42],.115+.04*caso(i+3),{n:9,n2:12});o.goccia('Nuclei',0x3a1450,[x,y,.51],.075,{n:7,n2:9})}
 o.tubo('Vaso sanguigno',0xd8322c,[[-2.6,-1.55,.4],[0,-1.45,.42],[1.5,-1.5,.42],[2.6,-1.35,.4]],.15,{lati:18,op:.7});for(const x of [1.7,2.1])o.goccia('Cellule tumorali nel vaso',0xb96a8a,[x,-1.46,.47],.1);for(const [x,s] of [[.9,1],[1.4,-1]])o.tubo('Angiogenesi',0xe0453c,[[x,-1.42,.42],[x+.15*s,-1.1,.45],[x+.3,-.8,.45]],t=>.05*(1-.5*t))
}
const os=(t,p)=>['OpenStax · Anatomy and Physiology 2e · §'+t+' · 2022','https://openstax.org/books/anatomy-and-physiology-2e/pages/'+p]
export const generaleCatalogo=['Patologia generale','','danno cellulare necrosi apoptosi infiammazione acuta riparazione cicatrice displasia neoplasia tumore metastasi ischemia edema',['Cellula sana','Danno reversibile','Necrosi','Apoptosi','Infiammazione acuta','Riparazione','Dalla displasia al carcinoma'],[
 ['Danno cellulare','Ipossia, tossine, agenti infettivi e traumi alterano la produzione di energia e le membrane. Se lo stimolo cessa presto il danno è reversibile: la cellula si gonfia, ma il nucleo resta integro.'],
 ['Necrosi','Morte cellulare accidentale. Le membrane si rompono, il contenuto esce e richiama cellule infiammatorie. Esempi: necrosi coagulativa nell’infarto, colliquativa nell’encefalo, caseosa nella tubercolosi.'],
 ['Apoptosi','Morte programmata. La cellula si riduce, il nucleo si frammenta e i corpi apoptotici vengono fagocitati, di norma senza infiammazione.'],
 ['Infiammazione acuta','I mediatori dilatano i vasi e ne aumentano la permeabilità. Compaiono rossore, calore, gonfiore, dolore e perdita di funzione. I neutrofili rotolano, aderiscono e attraversano l’endotelio.'],
 ['Riparazione','I tessuti con buona capacità proliferativa rigenerano. Negli altri il tessuto di granulazione, ricco di capillari e fibroblasti, matura in cicatrice.'],
 ['Neoplasia','Mutazioni successive rendono la crescita autonoma. La displasia resta sopra la membrana basale, il carcinoma invasivo la supera e può raggiungere vasi e linfonodi.'],
 ['Limiti','Scene schematiche e fuori scala. Gli stadi sono accostati per confronto e non indicano una progressione inevitabile.']
],[os('4.6 Tissue Injury and Aging','4-6-tissue-injury-and-aging'),os('21.2 Barrier Defenses and the Innate Immune Response','21-2-barrier-defenses-and-the-innate-immune-response'),os('3.5 Cell Growth and Division','3-5-cell-growth-and-division')]]
