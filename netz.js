import{W}from'./sprache.js?v=b58b3b22';
// Koop im Browser: direkte Verbindung zwischen den Geraeten (WebRTC ueber PeerJS). Der Gastgeber ist die Mitte des Sterns.
const VOR='kurzschluss-raum-',ABC='ABCDEFGHJKMNPQRSTUVWXYZ23456789',hoerer=[];
export let zustand='bereit',code='',meldung='';let peer=null,saal=null,takt=null,willRein=false,versuch=0;
export const an=f=>hoerer.push(f);const melde=()=>hoerer.forEach(f=>f());
const sag=(z,m='')=>{if(zustand===z&&meldung===m)return;zustand=z;meldung=m;melde()};
let lib=null;const hol=()=>lib??=new Promise((ok,nein)=>{if(window.Peer)return ok();const s=document.createElement('script');s.src='lib/peerjs.min.js';s.onload=()=>ok();s.onerror=()=>{lib=null;nein(Error('lib'))};document.head.append(s)});
export const sauber=c=>String(c||'').toUpperCase().replace(/[^A-Z0-9]/g,'').slice(0,5);
export const linkCode=()=>sauber(new URLSearchParams(location.search).get('r'));
export const link=()=>location.origin+location.pathname.replace(/index\.html$/,'')+'?r='+code;
export async function verbinde(){return true}
export const runden=()=>[];export const leute=()=>saal?1+saal.p.size:1;
let bots={};export const setzBots=b=>{bots=b||{}},ichId=()=>!saal||saal.host?'host':(peer?.id||'').slice(-12);
const zufall=()=>Array.from(crypto.getRandomValues(new Uint8Array(5)),b=>ABC[b%ABC.length]).join('');
function macheSaal(host){const p=new Map();return saal={host,p,leitung:new Map(),mein:{},q:0,
  presence(o){for(const k in o)if(o[k]===null)delete saal.mein[k];else saal.mein[k]=o[k];schicke()}}}
// Jede Nachricht enthaelt den ganzen Stand, darum darf ruhig mal eine verloren gehen
function schicke(){if(!saal)return;saal.zuletzt=performance.now();if(!saal.host){const l=saal.leitung.get('host');if(l?.open)try{l.send({q:++saal.q,d:saal.mein})}catch{}return}
  for(const[id,l]of saal.leitung){if(!l.open)continue;const a={host:saal.mein,...bots};for(const[k,v]of saal.p)if(k!==id){const{d,...rest}=v.presence;a[k]=rest}if((l.dataChannel?.bufferedAmount||0)<60000)try{l.send({q:++saal.q,a,du:id})}catch{}}}
const setze=(id,d)=>{const alt=saal.p.get(id);saal.p.set(id,{peer:id,sameTab:false,presence:d&&typeof d==='object'?d:{},updatedAt:Date.now()});return!alt};
function puls(){clearInterval(takt);takt=setInterval(()=>{if(!saal)return;if(performance.now()-saal.zuletzt>400)schicke();let weg=false;for(const[k,v]of saal.p)if(Date.now()-v.updatedAt>(k==='host'?25000:9000)){saal.p.delete(k);saal.leitung.get(k)?.close();saal.leitung.delete(k);weg=true}if(weg)melde()},400)}
function neuerPeer(id){return hol().then(()=>new Promise(ok=>{const o={debug:0,...window.__peerOpt};const p=id?new window.Peer(id,o):new window.Peer(o);peer=p;let fertig=false;const ende=r=>{if(!fertig){fertig=true;ok(r)}};p.on('open',()=>ende('ok'));p.on('error',e=>{if(peer!==p)return;if(!fertig)ende(e.type||'fehler');else if(e.type==='peer-unavailable')p.fehlt?.();else if(e.type==='network'||e.type==='server-error')setTimeout(wach,1500)});p.on('disconnected',()=>{if(peer===p&&!p.destroyed)setTimeout(wach,900)});setTimeout(()=>ende('zeit'),12000)}))}
// Nach dem Wechsel zu WhatsApp trennt das Handy die Vermittlung. Zurueck im Spiel wird sie neu aufgebaut.
function wach(){if(!peer||!saal&&!willRein)return;if(peer.destroyed)return;if(peer.disconnected)try{peer.reconnect()}catch{}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){wach();schicke();if(willRein)rufAn()}});
export async function eroeffne(name,club){await verlasse();sag('verbindet',W('Runde wird eröffnet …','Opening round …'));for(let i=0;i<4;i++){const c=zufall(),r=await neuerPeer(VOR+c);if(r==='ok'){code=c;break}peer?.destroy();peer=null;if(r!=='unavailable-id'&&i>1)break}
  if(!code){sag('geht nicht',W('Die Vermittlung antwortet nicht. Prüf dein Internet und versuch es nochmal.','The matchmaking server is not answering. Check your internet and try again.'));throw Error('zu')}
  macheSaal(true);peer.on('connection',l=>{l.on('open',()=>{if(!saal)return l.close();if(saal.p.size>=3-Object.keys(bots).length){l.send({voll:1});setTimeout(()=>l.close(),400);return}const id=l.peer.slice(-12);saal.leitung.set(id,l);l.on('data',m=>{if(!saal||!m||typeof m!=='object'||typeof m.q!=='number'||m.q<=(l.q_||0))return;l.q_=m.q;const d=m.d&&typeof m.d==='object'?m.d:{};delete d.host;delete d.w;delete d.start;if(setze(id,d))schicke();melde()});const weg=()=>{if(saal?.leitung.get(id)===l){saal.leitung.delete(id);saal.p.delete(id);melde()}};l.on('close',weg);l.on('error',weg);schicke()})});
  saal.presence({name,host:true,t:Date.now()});puls();sag('bereit');return code}
let ziel='',mein='',frist=0;
function rufAn(){if(!willRein||!peer||peer.destroyed)return;if(peer.disconnected){wach();return setTimeout(rufAn,1500)}versuch++;const l=peer.connect(VOR+ziel,{reliable:false,serialization:'json'});if(!l)return setTimeout(rufAn,2000);let auf=false;
  const nochmal=t=>{if(auf||!willRein||l.tot)return;l.tot=1;try{l.close()}catch{}if(Date.now()>frist){willRein=false;sag('geht nicht',W('Runde '+ziel+' ist nicht erreichbar. Der Gastgeber muss das Spiel offen haben.','Round '+ziel+' cannot be reached. The host needs to have the game open.'));return}sag('verbindet',W('Warte auf Runde '+ziel+' …','Waiting for round '+ziel+' …'));setTimeout(rufAn,t)};peer.fehlt=()=>nochmal(2200);setTimeout(()=>nochmal(300),11000);
  l.on('open',()=>{if(l.tot)return l.close();auf=true;willRein=false;if(!saal||saal.host)macheSaal(false);saal.leitung.set('host',l);saal.presence({name:mein,t:Date.now()});puls();sag('bereit')});
  l.on('data',m=>{if(!saal||!m||typeof m!=='object')return;if(m.voll){saal=null;sag('geht nicht',W('Die Runde ist schon voll.','This round is already full.'));return}if(typeof m.q!=='number'||m.q<=(l.q_||0)||!m.a||typeof m.a!=='object')return;l.q_=m.q;const da=new Set(Object.keys(m.a).slice(0,4));for(const k of da){const d={...m.a[k]};d.host=k==='host';setze(k,d)}for(const k of[...saal.p.keys()])if(!da.has(k))saal.p.delete(k);melde()});
  const weg=()=>{if(saal&&!saal.host&&saal.leitung.get('host')===l){saal.leitung.delete('host');willRein=true;frist=Date.now()+25000;setTimeout(rufAn,600)}};l.on('close',weg);l.on('error',weg)}
export async function beitritt(id,name){const c=sauber(id);if(c.length!==5){sag('geht nicht',W('Der Code hat fünf Zeichen.','The code has five characters.'));throw Error('code')}await verlasse();ziel=code=c;mein=name;versuch=0;frist=Date.now()+90000;willRein=true;sag('verbindet',W('Verbinde mit Runde '+c+' …','Connecting to round '+c+' …'));const r=await neuerPeer();if(r!=='ok'){willRein=false;sag('geht nicht',W('Die Vermittlung antwortet nicht. Prüf dein Internet und versuch es nochmal.','The matchmaking server is not answering. Check your internet and try again.'));throw Error('zu')}rufAn();return true}
export async function verlasse(){willRein=false;clearInterval(takt);for(const l of saal?.leitung.values()||[])try{l.close()}catch{}saal=null;code='';const p=peer;peer=null;p?.destroy();zustand='bereit';meldung=''}
export const imSaal=()=>!!saal;export const wartet=()=>willRein&&!saal;
const zahl=(v,a,b)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):0},wort=(v,l=14)=>typeof v==='string'?v.replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,l):'';
export const kollegen=()=>saal?[...saal.p.values()].slice(0,3).map(p=>({peer:p.peer,name:wort(p.presence.name)||'Raver',host:p.presence.host===true,da:p.updatedAt,p:p.presence})):[];
export const lobbyStand=()=>{};export const schliesse=()=>{};export const meldeStart=o=>saal?.presence({start:o,w:null});
let zuletzt=0;
// Eigene Figur, Schaden an Gegnern und (nur Gastgeber) der Schnappschuss, rund zehnmal je Sekunde
export function sende(s,extra,schnapp){const t=performance.now();if(!saal||t-zuletzt<(schnapp?95:70))return false;zuletzt=t;const h=s.h,o={h:[+h.x.toFixed(2),+h.z.toFixed(2),+h.vx.toFixed(1),+h.vz.toFixed(1),+h.blick.toFixed(2),Math.max(0,h.hp),h.max,s.unten?1:0,s.sprung?1:0,+(s.hilfe||0).toFixed(2),s.rauch>0?1:0],held:s.held,...extra};if(schnapp)o.w=schnapp();saal.presence(o);return true}
// Schaden wird fortlaufend gezaehlt (Summe je Gegner), damit nichts verloren geht, wenn eine Nachricht ausfaellt
export function lies(s,summen){const mit={};let welt=null;for(const k of kollegen()){const a=Array.isArray(k.p.h)?k.p.h:null;if(a){const alt=s.koop.mit[k.peer],x=zahl(a[0],-12,12),z=zahl(a[1],-16,16);mit[k.peer]={x:alt?alt.x+(x-alt.x)*.45:x,z:alt?alt.z+(z-alt.z)*.45:z,vx:zahl(a[2],-9,9),vz:zahl(a[3],-9,9),blick:zahl(a[4],-7,7),hp:zahl(a[5],0,100),max:zahl(a[6],1,100),unten:a[7]===1,sprung:a[8]===1,hilfe:zahl(a[9],0,1),rauch:a[10]===1,held:wort(k.p.held,8),name:k.name,f:Array.isArray(k.p.f)?[zahl(k.p.f[0],0,1e6),zahl(k.p.f[1],0,20)|0,zahl(k.p.f[2],-7,7),zahl(k.p.f[3],0,3)|0]:null,pd:k.p.pd&&typeof k.p.pd==='object'&&+k.p.pd.s===summen.start?k.p.pd:null}}
  if(k.host&&k.p.w)welt=k.p.w;
  if(s.koop.rolle==='host'&&k.p.d&&typeof k.p.d==='object'){const v=summen[k.peer]??={};for(const id in k.p.d){const n=zahl(k.p.d[id],0,1e6),d=n-(v[id]||0);if(d>0){v[id]=n;const e=s.g.find(q=>q.id%46656===+id);if(e)yieldSchaden.push([e,Math.min(d,400)])}}}}
  s.koop.mit=mit;return welt}
export const yieldSchaden=[];
