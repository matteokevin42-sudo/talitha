// Avviso iniziale, privacy, informazioni e adattamenti per le app installate.
import {Capacitor} from '@capacitor/core'
import {App} from '@capacitor/app'
import {Filesystem,Directory} from '@capacitor/filesystem'
import {Share} from '@capacitor/share'
export const VERSIONE='29'
export const SEGNALA='https://github.com/matteokevin42-sudo/talitha/issues'
export const nativo=()=>Capacitor.isNativePlatform()
export const NOTA='Scheda di studio scritta con l’aiuto dell’intelligenza artificiale e non revisionata da un professionista sanitario. Può contenere errori: verifica sempre sulla fonte collegata.'
export function avvisoIniziale(){
 try{if(localStorage.talithaAvviso==='1')return}catch{}
 const d=document.createElement('dialog');d.id='avviso';d.innerHTML='<h2>Prima di iniziare</h2><p>TALITHA serve a <b>studiare</b> anatomia e medicina. Non è un dispositivo medico e non serve a diagnosticare, curare o prevenire malattie.</p><p>I testi sono scritti con l’aiuto dell’intelligenza artificiale e <b>non sono stati revisionati da un professionista sanitario</b>. Verificali sulle fonti collegate e segui sempre docenti, protocolli e linee guida.</p><p>Per un problema di salute rivolgiti a un medico. In emergenza chiama il <b>112</b>.</p><button type="button">Ho capito</button>'
 const via=()=>{try{localStorage.talithaAvviso='1'}catch{}d.close();d.remove()};d.querySelector('button').onclick=via;d.oncancel=e=>e.preventDefault();document.body.append(d);d.showModal()
}
export function informazioni({panel,put,add,fonti}){
 panel('Informazioni e privacy')
 put('<small>TALITHA – Medical Education · versione '+VERSIONE+'</small><h3>Uso dell’app</h3><p>Strumento di studio. Non è un dispositivo medico e non diagnostica, tratta, cura o previene alcuna condizione. Non sostituisce un professionista sanitario, i protocolli o le linee guida. In emergenza chiama il 112.</p><p>Testi scritti con l’aiuto dell’intelligenza artificiale, senza revisione di un professionista sanitario. I modelli 3D sono semplificati e uniscono soggetti diversi. Le alterazioni patologiche sono ricostruzioni didattiche.</p><h3>Privacy</h3><p>L’app non chiede registrazione, non contiene pubblicità e non usa strumenti di tracciamento. Appunti, preferiti, percorsi, viste e risultati restano sul dispositivo e si cancellano eliminando l’app o i suoi dati.</p><p>I collegamenti alle fonti aprono siti esterni, che hanno regole proprie.</p>')
 const l=(t,u)=>{const p=document.createElement('p'),a=document.createElement('a');a.textContent=t;a.href=u;if(/^http/.test(u)){a.target='_blank';a.rel='noopener'};p.append(a);document.querySelector('#sheet').append(p)}
 l('Informativa privacy completa','privacy.html');l('Segnala un errore',SEGNALA);l('Codice e modelli 3D, CC BY-SA 4.0','https://github.com/matteokevin42-sudo/talitha')
 add('Fonti e licenze',fonti,'wide')
}
export async function salvaFile(z,n){
 if(nativo()){const b=await new Promise((s,e)=>{const r=new FileReader;r.onload=()=>s(String(r.result).split(',')[1]);r.onerror=e;r.readAsDataURL(z)});const f=await Filesystem.writeFile({path:n,data:b,directory:Directory.Cache});try{await Share.share({title:n,files:[f.uri]})}catch{}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(z);a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),4000)
}
export function avviaNativo(){
 if(!nativo())return;document.documentElement.classList.add('nativo')
 App.addListener('backButton',()=>{const d=[...document.querySelectorAll('dialog[open]')].pop();if(d?.id==='avviso')return;history.state?.t>0?history.back():App.exitApp()})
}
