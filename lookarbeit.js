// Arbeiter: zieht Figuren nacheinander an und schickt die fertigen Daten ohne Kopie zurueck
import*as Look from'./look.js?v=2d22e617';import{rechne}from'./lookbau.js?v=2d22e617';
let kette=Promise.resolve();
self.onmessage=({data:d})=>{if(d.j){Look.lade(d.j);return}kette=kette.then(async()=>{try{const e=await rechne(d.ou,d.kl),b=new Set([e.px.buffer]);for(const n of[e.fein,e.grob,{I:e.liegt}])for(const k in n||{})if(ArrayBuffer.isView(n[k]))b.add(n[k].buffer);self.postMessage({id:d.id,e},[...b])}catch(f){self.postMessage({id:d.id,f:String(f&&f.message||f)})}})};
