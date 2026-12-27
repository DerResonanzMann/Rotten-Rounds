// Offline spielen: liefert die gespeicherten Dateien, wenn es kein Internet gibt. Was gespeichert ist, bestimmt offline.js.
const C='sr-daten';let st=null;
const stand=async()=>st||(st=await caches.open(C).then(c=>c.match('sr-stand')).then(r=>r?r.json():null).catch(()=>null));
const datei=async p=>{const s=await stand(),h=s?.d.find(q=>q[0]===p)?.[1];return h?(await caches.open(C)).match('sr-datei/'+h):undefined};
const netz=(r,ms,o)=>new Promise((ok,nein)=>{const t=setTimeout(()=>nein(Error('langsam')),ms);fetch(r,o).then(ok,nein).finally(()=>clearTimeout(t))});
addEventListener('install',()=>skipWaiting());
addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('message',e=>{if(e.data==='neu')st=null});
addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),w=new URL(registration.scope);if(r.method!=='GET'||u.origin!==w.origin||!u.pathname.startsWith(w.pathname))return;
 const p=u.pathname.slice(w.pathname.length)||'index.html';if(p==='liste.json'||p==='sw.js'||u.searchParams.has('h'))return;
 e.respondWith((async()=>{const s=await stand();if(!s)return fetch(r);const v=u.searchParams.get('v');
  if(v&&v===s.v){const a=await datei(p);if(a)return a}
  try{const a=r.mode==='navigate'?await netz(r.url,5000,{cache:'no-cache'}):await netz(r,9000);if(a.ok||a.type==='opaqueredirect')return a;return await datei(p)||a}catch(x){const a=await datei(p);if(a)return a;return fetch(r)}})())});
