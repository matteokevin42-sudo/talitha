import {build} from 'esbuild'
import fs from 'node:fs'
import path from 'node:path'
const V='29',out='dist'
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out)
await build({entryPoints:['src/main.js'],bundle:true,minify:true,format:'esm',outfile:out+'/app.js'})
fs.cpSync('risorse',out,{recursive:true})
fs.copyFileSync('index.html',out+'/index.html')
const bom=s=>'\ufeff'+s.replace(/^\ufeff/,'') // accenti corretti quando il file si apre nel browser
for(const f of fs.readdirSync('legale'))if(f.endsWith('.html'))fs.copyFileSync('legale/'+f,out+'/'+f);else fs.writeFileSync(out+'/'+f,bom(fs.readFileSync('legale/'+f,'utf8')))
const tutti=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?tutti(d+'/'+e.name):[d+'/'+e.name])
let src='TALITHA – Medical Education · codice sorgente CC BY-SA 4.0 · v'+V+'\nDipendenze three 0.187.0 e fflate. Build con "npm install" e "npm run build".\nLe schede cliniche richiedono fonti accreditate e una revisione indipendente. Per i dataset consultare FONTI-VOLUMI.md e FONTI-RX.md.\n\n'
for(const f of [...tutti('src'),'index.html','build.mjs','package.json'])src+='// FILE '+f.replace('src/','')+'\n'+fs.readFileSync(f,'utf8').replace(/\n?$/,'\n')
fs.writeFileSync(out+'/sorgente.txt',bom(src))
fs.writeFileSync(out+'/app.webmanifest',JSON.stringify({name:'TALITHA – Medical Education',short_name:'TALITHA',lang:'it',display:'standalone',scope:'./',start_url:'./',background_color:'#080e17',theme_color:'#080e17',icons:[192,512].map(n=>({src:n+'.png',sizes:n+'x'+n,type:'image/png'}))}))
fs.copyFileSync('sw.js',out+'/sw.js')
const elenco=tutti(out).map(f=>path.posix.relative(out,f)).filter(f=>f!=='sw.js').sort()
fs.writeFileSync(out+'/assets.json',JSON.stringify(elenco))
console.log(elenco.length+' file, '+(tutti(out).reduce((a,f)=>a+fs.statSync(f).size,0)/1e6).toFixed(1)+' MB')
