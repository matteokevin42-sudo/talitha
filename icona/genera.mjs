// Genera tutte le icone e le schermate di avvio da icona.svg. Richiede playwright: node icona/genera.mjs
import {createRequire} from 'node:module';import fs from 'node:fs'
const {chromium}=createRequire(process.env.PLAYWRIGHT||import.meta.url)('playwright')
const svg=fs.readFileSync('icona/icona.svg','utf8'),segno=svg.replace(/<rect[^>]*\/>/,''),R='android/app/src/main/res/',X='ios/App/App/Assets.xcassets/'
const b=await chromium.launch(),p=await b.newPage()
async function fai(f,w,h,html,trasp){await p.setViewportSize({width:w,height:h});await p.setContent('<style>*{margin:0}body{width:100vw;height:100vh;display:grid;place-items:center;overflow:hidden}svg{display:block}</style>'+html);await p.screenshot({path:f,omitBackground:!!trasp})}
const q=(s,n)=>s.replace('<svg ',`<svg width="${n}" height="${n}" `)
for(const n of [180,192,512])await fai('risorse/'+n+'.png',n,n,q(svg,n))
await fai('icona/icona-1024.png',1024,1024,q(svg,1024));fs.copyFileSync('icona/icona-1024.png',X+'AppIcon.appiconset/AppIcon-512@2x.png')
for(const [d,k] of [['mdpi',1],['hdpi',1.5],['xhdpi',2],['xxhdpi',3],['xxxhdpi',4]]){const n=48*k,g=108*k
 await fai(R+`mipmap-${d}/ic_launcher.png`,n,n,`<div style="border-radius:22%;overflow:hidden">${q(svg,n)}</div>`,1)
 await fai(R+`mipmap-${d}/ic_launcher_round.png`,n,n,`<div style="border-radius:50%;overflow:hidden">${q(svg,n)}</div>`,1)
 await fai(R+`mipmap-${d}/ic_launcher_foreground.png`,g,g,q(segno,Math.round(g*.78)),1)}
await fai(X+'Splash.imageset/splash-2732x2732.png',2732,2732,`<style>body{background:#080e17}</style>${q(segno,760)}`)
for(const i of [1,2])fs.copyFileSync(X+'Splash.imageset/splash-2732x2732.png',X+`Splash.imageset/splash-2732x2732-${i}.png`)
await b.close()
