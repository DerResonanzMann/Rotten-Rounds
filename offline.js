// Laedt das ganze Spiel auf das Geraet, damit es ohne Internet startet. Jede Datei liegt unter ihrem Inhalt ab:
// Nach einem Update wird nur geholt, was sich geaendert hat. Erst wenn alles da ist, gilt die neue Fassung.
const C='sr-daten';export const L_={art:'aus',n:0,mb:0};let laeuft=false,meld=()=>{};
export const kann=()=>'serviceWorker'in navigator&&'caches'in window&&isSecureContext;
export const app=()=>navigator.standalone===true||matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches;
export const bei=f=>{meld=f};const sag=(art,n=0,mb=L_.mb)=>{Object.assign(L_,{art,n,mb});meld()};
const hex=async b=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-1',b)),q=>q.toString(16).padStart(2,'0')).join('').slice(0,16);
export async function start(){if(!kann())return sag('nie');try{const c=await caches.open(C),s=await c.match('sr-stand').then(r=>r?.json());if(s)sag('da');if(s||app()&&!navigator.connection?.saveData)return laden()}catch{sag('aus')}}
export async function laden(){if(laeuft||!kann())return;laeuft=true;let c,alt=null;try{
 await navigator.serviceWorker.register('sw.js');navigator.storage?.persist?.().catch?.(()=>{});c=await caches.open(C);alt=await c.match('sr-stand').then(r=>r?.json());
 const l=await fetch('liste.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw 0;return r.json()});if(alt?.v===l.v){sag('da');return}
 const da=new Set((await c.keys()).map(r=>r.url.split('/').pop())),fehlt=l.d.filter(q=>!da.has(q[1])),ges=fehlt.reduce((a,q)=>a+q[2],0);let n=0;if(!alt)sag('laedt',0,ges/1e6);
 const hol=async()=>{for(let q;q=fehlt.shift();){let ok=0;for(let v=0;v<3&&!ok;v++){try{const r=await fetch(q[0]+'?h='+q[1],{cache:v?'reload':'default'});if(!r.ok)throw 0;const b=await r.arrayBuffer();if(await hex(b)!==q[1])throw 0;await c.put('sr-datei/'+q[1],new Response(b,{headers:{'Content-Type':r.headers.get('Content-Type')||'application/octet-stream'}}));ok=1}catch(e){if(e?.name==='QuotaExceededError')throw e;await new Promise(r=>setTimeout(r,800*(v+1)))}}if(!ok)throw Error(q[0]);n+=q[2];if(!alt)sag('laedt',n/ges)}};
 await Promise.all([hol(),hol(),hol()]);
 await c.put('sr-stand',new Response(JSON.stringify(l),{headers:{'Content-Type':'application/json'}}));(await navigator.serviceWorker.ready).active?.postMessage('neu');
 const br=new Set(l.d.map(q=>q[1]));for(const r of await c.keys()){const h=r.url.split('/').pop();if(h!=='sr-stand'&&!br.has(h))await c.delete(r)}sag('da')
}catch(e){sag(alt?'da':e?.name==='QuotaExceededError'?'voll':'fehlt')}finally{laeuft=false}}
