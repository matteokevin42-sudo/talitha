// Registro unico delle sezioni. Per aprire o bloccare una sezione cambia solo "stato".
// stato: 'pronta' | 'prossimamente'. "moduli" sono le schede 3D bloccate insieme alla sezione.
export const ambienti={
 studio:{titolo:'Studio',icona:'book-open',sotto:'Patologie, radiologia, microscopia e teoria'},
 pratica:{titolo:'Pratica',icona:'clipboard-check',sotto:'Procedure, casi clinici ed esercizi 3D'}
}
export const sezioni={
 pathologies:{ambiente:'studio',titolo:'Patologie',icona:'activity',sotto:'Sintomi, diagnosi, trattamento e assistenza',stato:'pronta'},
 imaging:{ambiente:'studio',titolo:'Radiologia',icona:'scan',sotto:'Volumi TC e RM, radiografie del torace',stato:'pronta'},
 micro:{ambiente:'studio',titolo:'Microscopia',icona:'microscope',sotto:'Preparati, riconoscimento e tessuti in 3D',stato:'pronta'},
 theory:{ambiente:'studio',titolo:'Teoria',icona:'book-open',sotto:'Anatomia interna, domande e note personali',stato:'pronta'},
 physiology:{ambiente:'studio',titolo:'Fisiologia',icona:'heart-pulse',sotto:'Funzioni di organi e apparati in movimento',stato:'pronta'},
 drugs:{ambiente:'studio',titolo:'Farmacologia',icona:'pill',sotto:'Farmaci, bersagli e meccanismi',stato:'prossimamente',moduli:['drug','vedo','apix','cipro','timolol']},
 general:{ambiente:'studio',titolo:'Patologia generale',icona:'network',sotto:'Danno cellulare, infiammazione e riparazione',stato:'pronta'},
 nursing:{ambiente:'pratica',titolo:'Procedure',icona:'stethoscope',sotto:'Scenari guidati, pratica ed esame',stato:'pronta'},
 exercises:{ambiente:'pratica',titolo:'Esercizi',icona:'clipboard-check',sotto:'Casi clinici, riconoscimento e ripasso',stato:'pronta'}
}
export const pronta=id=>sezioni[id]?.stato==='pronta'
export const ETICHETTA='Coming Soon'
// Toglie dal catalogo e dalle domande tutto ciò che appartiene a una sezione bloccata.
export function applicaBlocchi(catalog,cases){
 for(const [id,s] of Object.entries(sezioni))if(!pronta(id))for(const k of s.moduli||[])delete catalog[k]
 const ok=cases.filter(c=>catalog[c[0]])
 cases.splice(0,cases.length,...ok)
}
