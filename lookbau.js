// Eine Figur anziehen: Stoffbild, feines und grobes Netz in einem Rutsch. Das dauert je Figur mehrere hundert Millisekunden,
// darum laeuft es in einem eigenen Arbeiter (lookarbeit.js) und nicht dort, wo das Spiel laeuft. Kann der Browser das nicht, rechnet es hier.
import*as Look from'./look.js?v=22763473';
let MS=null,msP=null;const vereinfacher=()=>msP??=import('./lib/meshopt_simplifier.js').then(async m=>{await m.MeshoptSimplifier.ready;if(m.MeshoptSimplifier.supported)MS=m.MeshoptSimplifier}).catch(()=>{});
const duenn=(n,I0,teil,fehler)=>{if(!MS)return I0;try{const I=new Uint32Array(I0),[q]=MS.simplify(I,n.P,3,Math.floor(I.length*teil/3)*3,fehler,[]);if(q.length>=I.length*.92)return I0;return n.P.length/3<65536?new Uint16Array(q):new Uint32Array(q)}catch{return I0}};
/* kl: 0 = alles, 1 = kleine Figur fuers Menue, 2 = Handy, dort ist das Netz fuer die Ansicht von oben noch schlanker */
/* alt: bricht das Warten auf Dateien ab, wenn inzwischen etwas Neueres gewuenscht ist */
export const bereite=ou=>Promise.all([Look.hole(ou),Look.holeBau(),vereinfacher()]).catch(()=>{});
export async function rechne(ou,art,alt){const kl=art===1,w=Promise.all([Look.hole(ou),vereinfacher()]);await(alt?Promise.race([w,alt]):w);if(!Look.bereit(ou))throw Error('Look');
 let px=Look.bild(ou),gr=1024;if(kl){/* halbe Groesse: je vier Punkte ein Mittel */const o=new Uint8Array(512*512*4);for(let y=0;y<512;y++)for(let x=0;x<512;x++){const i=(y*2048+x*2)*4,j=(y*512+x)*4;for(let k=0;k<4;k++)o[j+k]=(px[i+k]+px[i+4+k]+px[i+4096+k]+px[i+4100+k]+2)>>2}px=o;gr=512}else px=new Uint8Array(px.buffer);
 /* Neue Kleidung (Text beginnt mit 2 oder 3) kann aus vielen Einzelteilen bestehen: feste Obergrenze an Dreiecken */const neu_=/^[23]/.test(ou),hoch=(n,t,z)=>neu_?Math.min(t,z*3/n.I.length):t;const fein=Look.netz(ou,true);if(!fein)throw Error('Netz');if(hoch(fein,1,42000)<1)fein.I=duenn(fein,fein.I,hoch(fein,1,42000),.006);if(kl){fein.I=duenn(fein,fein.I,hoch(fein,.40,13000),.008);return{ou,px,gr,fein}}
 const grob=Look.netz(ou,false);grob.I=duenn(grob,grob.I,hoch(grob,.42,9000),neu_?.018:.012);return{ou,px,gr,fein,grob,liegt:art===2?duenn(fein,fein.I,hoch(fein,.15,5000),.018):duenn(fein,fein.I,hoch(fein,.26,9000),neu_?.018:.012)}}
// ---------- Auf der Seite des Spiels
/* Der Arbeiter haelt Stoffe und Netze fest, zusammen ein paar hundert MB. Hat er auf dem Handy nichts mehr zu tun, darf er gehen. Beim naechsten Anziehen kommt ein frischer */
const KLEIN=typeof matchMedia==='function'&&matchMedia('(pointer:coarse)').matches;let ruT=0;
const ruhe=()=>{if(!KLEIN)return;clearTimeout(ruT);ruT=setTimeout(()=>{/* Solange jemand im Look-Menue ist, bleibt er da: Neu anwerfen dauert auf dem Handy Sekunden */if(typeof document!=='undefined'&&document.getElementById('look')?.hidden===false)return ruhe();if(A&&!offen.size){try{A.terminate()}catch{}A=null}},5000)};
let A=null,aus=0,nr=0;const offen=new Map(),da=new Map();
export function starte(){if(A||aus)return;try{A=new Worker(new URL('./lookarbeit.js'+new URL(import.meta.url).search,import.meta.url),{type:'module'});A.onmessage=({data:d})=>{const q=offen.get(d.id);if(!q)return;offen.delete(d.id);ruhe();d.e?q.ok(d.e):q.nein(Error(d.f||'Look'))};A.onerror=()=>{/* Kein Arbeiter moeglich: alles Offene hier rechnen */aus=1;try{A.terminate()}catch{}A=null;for(const q of offen.values())rechne(q.ou,q.kl).then(q.ok,q.nein);offen.clear()};A.postMessage({j:Look.daten()})}catch{aus=1;A=null}}
/* Die letzten fertigen Figuren bleiben liegen: Dieselbe Person braucht man fuer Spiel, Bild in der Lobby und Rangliste */
/* Beim Oeffnen des Look-Menues schon alles bereitlegen */
export const warm=ou=>{starte();A?.postMessage({warm:ou});ruhe()};
export function hol(ou,kl=0,eil=0){const k=ou+'|'+kl;let p=da.get(k);if(p){da.delete(k);da.set(k,p);return p}clearTimeout(ruT);starte();p=A?new Promise((ok,nein)=>{const id=++nr;offen.set(id,{ok,nein,ou,kl});A.postMessage({id,ou,kl,eil})}):rechne(ou,kl);if(kl!==1){da.set(k,p);if(da.size>(KLEIN?2:4))da.delete(da.keys().next().value)}p.catch(()=>da.delete(k));return p}
