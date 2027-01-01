// Arbeiter: zieht Figuren nacheinander an und schickt die fertigen Daten ohne Kopie zurueck.
// Die eigene Figur (eil) kommt zuerst dran und wird in zwei Schritten geschickt: erst das, was man sieht, dann der Rest.
// Wer schnell weitertippt, bekommt nur das letzte Teil gerechnet, alles dazwischen faellt weg. Ist nichts zu tun, werden die sichtbaren Kacheln vorbereitet
import*as Look from'./look.js?v=b0c9f8e0';import{rechne,bereite}from'./lookbau.js?v=b0c9f8e0';
const S=[];let laeuft=null,an=false,V=[];
const nein=(d,f)=>self.postMessage({id:d.id,f}),luft=()=>new Promise(r=>setTimeout(r,0));
async function los(){if(an)return;an=true;while(S.length||V.length){if(!S.length){const ou=V.shift();try{await Look.hole(ou)}catch{}await luft();continue}
 let i=S.findIndex(d=>d.eil);if(i<0)i=0;const d=S.splice(i,1)[0];let stopp,weg=false;const alt=new Promise((_,n)=>stopp=()=>{weg=true;n(Error('alt'))});alt.catch(()=>{});laeuft={d,stopp};
 try{let halb=false;const e=await rechne(d.ou,d.kl,alt,d.eil?async v=>{halb=true;self.postMessage({id:d.id,v});await luft();if(weg)throw Error('alt')}:null),b=new Set();if(halb){delete e.px;delete e.fein}else b.add(e.px.buffer);for(const n of[e.fein,e.grob,{I:e.liegt}])for(const k in n||{})if(ArrayBuffer.isView(n[k]))b.add(n[k].buffer);self.postMessage({id:d.id,e},[...b])}catch(f){nein(d,String(f&&f.message||f))}
 laeuft=null;/* kurz Luft, damit neue Wuensche ankommen */await luft()}an=false}
self.onmessage=({data:d})=>{if(d.j){Look.lade(d.j);return}if(d.warm){bereite(d.warm);return}if(d.vor){V=d.vor;los();return}
 if(d.eil){for(let i=S.length-1;i>=0;i--)if(S[i].eil)nein(S.splice(i,1)[0],'alt');if(laeuft?.d.eil)laeuft.stopp()}S.push(d);los()};
