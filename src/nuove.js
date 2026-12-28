// Registro delle ricostruzioni dettagliate: chiave -> funzione che costruisce la scena.
import {orecchio,otite,orecchioCatalogo} from './orecchio.js'
import {occhio} from './occhio.js'
import {rene} from './rene.js'
import {neurone,encefalo,encefaloCatalogo} from './nervoso.js'
import {pancreas,pancreasCatalogo,fegato,muscolo,muscoloCatalogo} from './ghiandole.js'
import {cuore,mammella,laringe,tiroide} from './torace.js'
import {femmina,maschio,vescica,surrene,linfoidi,ginocchio,connettivo} from './bacino.js'
import {schede2} from './schede2.js'
import {generale,generaleCatalogo} from './generale.js'
export const nuoveScene={general:generale,heart:cuore,breast:mammella,larynx:laringe,thyroid:tiroide,female:femmina,male:maschio,bladder:vescica,adrenal:surrene,lymph:linfoidi,knee:ginocchio,connective:connettivo,ear:orecchio,otitis:otite,eye:occhio,timolol:occhio,renal:rene,neuron:neurone,brain:encefalo,pancreas,liver:fegato,muscle:muscolo}
export const nuoveSchede={ear:orecchioCatalogo,brain:encefaloCatalogo,pancreas:pancreasCatalogo,muscle:muscoloCatalogo,general:generaleCatalogo,...schede2}
