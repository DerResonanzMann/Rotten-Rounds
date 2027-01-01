// Arbeiter: zieht Figuren nacheinander an und schickt die fertigen Daten ohne Kopie zurueck.
// Die eigene Figur (eil) kommt zuerst dran. Wer schnell weitertippt, bekommt nur das letzte Teil gerechnet, alles dazwischen faellt weg
import*as Look from'./look.js?v=22763473';import{rechne,bereite}from'./lookbau.js?v=22763473';
const S=[];let laeuft=null,an=false;
const nein=(d,f)=>self.postMessage({id:d.id,f});
async function los(){if(an)return;an=true;while(S.length){let i=S.findIndex(d=>d.eil);if(i<0)i=0;const d=S.splice(i,1)[0];let stopp;const alt=new Promise((_,n)=>stopp=()=>n(Error('alt')));alt.catch(()=>{});laeuft={d,stopp};
 try{const e=await rechne(d.ou,d.kl,alt),b=new Set([e.px.buffer]);for(const n of[e.fein,e.grob,{I:e.liegt}])for(const k in n||{})if(ArrayBuffer.isView(n[k]))b.add(n[k].buffer);self.postMessage({id:d.id,e},[...b])}catch(f){nein(d,String(f&&f.message||f))}
 laeuft=null;/* kurz Luft, damit neue Wuensche ankommen */await new Promise(r=>setTimeout(r,0))}an=false}
self.onmessage=({data:d})=>{if(d.j){Look.lade(d.j);return}if(d.warm){bereite(d.warm);return}
 if(d.eil){for(let i=S.length-1;i>=0;i--)if(S[i].eil)nein(S.splice(i,1)[0],'alt');if(laeuft?.d.eil)laeuft.stopp()}S.push(d);los()};
