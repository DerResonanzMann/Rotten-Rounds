// Baut die gerechneten Kleidungsteile: Netz und Stoffbild aus dem Rezept. Laeuft im Arbeiter, geladen erst beim ersten solchen Teil
import{Netz,MAT,HAUTI,MATA,MI,holMotive,zufall}from'./kleidform.js?v=cbbb0165';import{REZ}from'./kleidrez.js?v=cbbb0165';import*as Kopf from'./kleidkopf.js?v=cbbb0165';import*as Leib from'./kleidleib.js?v=cbbb0165';import*as Rest from'./kleidrest.js?v=cbbb0165';
export{MAT,HAUTI};export const bereite=holMotive;
const BAU={haar:Kopf.haar,hut:Kopf.hut,brille:Kopf.brille,ohr:Kopf.ohr,top:Leib.top,hose:Leib.hose,schuh:Leib.schuh,hand:Leib.hand,ruecken:Rest.ruecken,anbau:Rest.anbau};
/* Hauptfarbe eines Teils: erster Eintrag im Rezept ist der Werkstoff, der die gewaehlte Farbe annimmt */
export async function netz(k,g,s,J,bin){const r=REZ[k];if(!r)throw Error('Rezept '+k);const n=new Netz(),x={k,g,w:g==='w',J,bin,info:J.info[g],R:zufall(k),n};if(typeof r[0]==='string'&&r[0].length===1&&MI[r[0]]!==undefined){x.h=MI[r[0]];MATA[0]=MATA[1]=MATA[x.h]}else{x.h=0;MATA[0]=MATA[1]=[60,0,0,0]}const e=await BAU[s](n,r,x);const q=e?.dv?e:n.fertig(e?.maske);const o={f:q.f,g:q.g,h:x.h,...(e?.extra||{})};if(q.w!==undefined)o.w=q.w;return{dv:q.dv,e:o}}
export async function stoff(k,g,s,J,bin,bild){const r=REZ[k],x={k,g,w:g==='w',J,bin,bild,info:J.info[g],R:zufall(k)};return(s==='haar'?Kopf.haarbild:s==='brille'||s==='hut'?Kopf.maskenbild:Leib.stoffbild)(r,x,s)}
export const ketteInfo=k=>Rest.ketteInfo(REZ[k]),kette=(k,x)=>Rest.kette(REZ[k],x,k),guertelInfo=k=>Rest.guertelInfo(REZ[k]),guertel=(k,w)=>Rest.guertel(REZ[k],w,k),attr=k=>Rest.attr(REZ[k]);
