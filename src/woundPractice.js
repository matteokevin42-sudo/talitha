export const steps=[
 [1,'Rimozione','Solleva la vecchia medicazione verso l’alto.',0,4,0,-1,'Medicazione in sede'],
 [3,'Detersione · prima garza','Trascina la pinza dal centro verso sinistra.',.32,1.94,-1,0,'Garza sterile · 1'],
 [3,'Detersione · seconda garza','Con la nuova garza procedi dal centro verso destra.',2.32,3.94,1,0,'Garza sterile · 2'],
 [4,'Copertura','Abbassa la medicazione nuova sulla sede preparata.',0,4,0,1,'Medicazione nuova']
]
export function gestureProgress(i,dx,dy,distance){
 let [,,,,end,x,y]=steps[i],along=(x*dx+y*dy)/distance,off=Math.abs(x*dy-y*dx)/distance
 let error=along<-.15?'Verso opposto al gesto richiesto.':off>.62?'Movimento fuori dal percorso guidato.':''
 let fraction=Math.max(0,Math.min(1,along))
 return {error,fraction,time:steps[i][3]+(end-steps[i][3])*fraction}
}

