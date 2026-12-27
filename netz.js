import{W}from'./sprache.js?v=b8df86e5';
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
// Messwerte: Ping ueber mitgeschickte Zeitstempel, Verlust ueber Luecken in der Nummerierung
const M={ping:[],aus:0,ein:0,mA:0,mE:0,gr:0,weg:0,da:0,t:performance.now(),w:null};
const raus=(l,o)=>{o.z=Math.round(performance.now());if(l.z_)o.e=[l.z_[0],Math.round(performance.now()-l.z_[1])];const n=JSON.stringify(o).length;M.aus+=n;M.mA++;M.gr=Math.max(M.gr,n);l.send(o)};
const rein=(l,m)=>{M.mE++;if(M.mE%8===0)M.ein+=JSON.stringify(m).length*8;if(typeof m.z==='number')l.z_=[m.z,performance.now()];if(Array.isArray(m.e)){const p=performance.now()-m.e[0]-m.e[1];if(p>=0&&p<5000){M.ping.push(p);if(M.ping.length>40)M.ping.shift()}}if(typeof m.q==='number'){const d=m.q-(l.qv||m.q-1);if(d>0&&d<60)M.weg+=d-1;M.da++;l.qv=Math.max(l.qv||0,m.q)}};
export function mess(){const t=performance.now(),s=(t-M.t)/1000;if(s>2.5||!M.w){const p=[...M.ping].sort((a,b)=>a-b),m=p[p.length>>1]||0,j=M.ping.length>1?M.ping.slice(1).reduce((a,v,i)=>a+Math.abs(v-M.ping[i]),0)/(M.ping.length-1):0;M.w={ping:Math.round(m),jitter:Math.round(j),verlust:+(100*M.weg/Math.max(1,M.weg+M.da)).toFixed(1),aus:+(M.aus/1024/s).toFixed(1),ein:+(M.ein/1024/s).toFixed(1),msgA:Math.round(M.mA/s),msgE:Math.round(M.mE/s),gr:+(M.gr/1024).toFixed(1)};M.aus=M.ein=M.mA=M.mE=M.gr=M.weg=M.da=0;M.t=t}return saal&&[...saal.leitung.values()].some(l=>l.open)?M.w:null}
function schicke(){if(!saal)return;saal.zuletzt=performance.now();if(!saal.host){const l=saal.leitung.get('host');if(l?.open)try{l.qa=(l.qa||0)+1;raus(l,{q:l.qa,d:saal.mein})}catch{}return}
  for(const[id,l]of saal.leitung){if(!l.open)continue;const a={host:saal.mein,...bots};for(const[k,v]of saal.p)if(k!==id){const{d,...rest}=v.presence;a[k]=rest}if((l.dataChannel?.bufferedAmount||0)<60000)try{l.qa=(l.qa||0)+1;raus(l,{q:l.qa,a,du:id})}catch{}}}
const setze=(id,d)=>{const alt=saal.p.get(id);saal.p.set(id,{peer:id,sameTab:false,presence:d&&typeof d==='object'?d:{},updatedAt:Date.now()});return!alt};
function puls(){clearInterval(takt);takt=setInterval(()=>{if(!saal)return;if(performance.now()-saal.zuletzt>400)schicke();let weg=false;for(const[k,v]of saal.p)if(Date.now()-v.updatedAt>(k==='host'?25000:9000)){saal.p.delete(k);saal.leitung.get(k)?.close();saal.leitung.delete(k);weg=true}if(weg)melde()},400)}
function neuerPeer(id){return hol().then(()=>new Promise(ok=>{const o={debug:0,...window.__peerOpt};const p=id?new window.Peer(id,o):new window.Peer(o);peer=p;let fertig=false;const ende=r=>{if(!fertig){fertig=true;ok(r)}};p.on('open',()=>ende('ok'));p.on('error',e=>{if(peer!==p)return;if(!fertig)ende(e.type||'fehler');else if(e.type==='peer-unavailable')p.fehlt?.();else if(e.type==='network'||e.type==='server-error')setTimeout(wach,1500)});p.on('disconnected',()=>{if(peer===p&&!p.destroyed)setTimeout(wach,900)});setTimeout(()=>ende('zeit'),12000)}))}
// Nach dem Wechsel zu WhatsApp trennt das Handy die Vermittlung. Zurueck im Spiel wird sie neu aufgebaut.
function wach(){if(!peer||!saal&&!willRein)return;if(peer.destroyed)return;if(peer.disconnected)try{peer.reconnect()}catch{}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden){wach();schicke();if(willRein)rufAn()}});
export async function eroeffne(name,club){await verlasse();sag('verbindet',W('Runde wird eröffnet …','Opening round …'));for(let i=0;i<4;i++){const c=zufall(),r=await neuerPeer(VOR+c);if(r==='ok'){code=c;break}peer?.destroy();peer=null;if(r!=='unavailable-id'&&i>1)break}
  if(!code){sag('geht nicht',W('Die Vermittlung antwortet nicht. Prüf dein Internet und versuch es nochmal.','The matchmaking server is not answering. Check your internet and try again.'));throw Error('zu')}
  macheSaal(true);peer.on('connection',l=>{l.on('open',()=>{if(!saal)return l.close();if(saal.p.size>=3-Object.keys(bots).length){l.send({voll:1});setTimeout(()=>l.close(),400);return}const id=l.peer.slice(-12);saal.leitung.set(id,l);l.on('data',m=>{if(!saal||!m||typeof m!=='object'||typeof m.q!=='number')return;rein(l,m);if(m.q<=(l.q_||0))return;l.q_=m.q;const d=m.d&&typeof m.d==='object'?m.d:{};delete d.host;delete d.w;delete d.start;if(setze(id,d))schicke();melde()});const weg=()=>{if(saal?.leitung.get(id)===l){saal.leitung.delete(id);saal.p.delete(id);melde()}};l.on('close',weg);l.on('error',weg);schicke()})});
  saal.presence({name,host:true,t:Date.now()});puls();sag('bereit');return code}
let ziel='',mein='',frist=0;
function rufAn(){if(!willRein||!peer||peer.destroyed)return;if(peer.disconnected){wach();return setTimeout(rufAn,1500)}versuch++;const l=peer.connect(VOR+ziel,{reliable:false,serialization:'json'});if(!l)return setTimeout(rufAn,2000);let auf=false;
  const nochmal=t=>{if(auf||!willRein||l.tot)return;l.tot=1;try{l.close()}catch{}if(Date.now()>frist){willRein=false;sag('geht nicht',W('Runde '+ziel+' ist nicht erreichbar. Der Gastgeber muss das Spiel offen haben.','Round '+ziel+' cannot be reached. The host needs to have the game open.'));return}sag('verbindet',W('Warte auf Runde '+ziel+' …','Waiting for round '+ziel+' …'));setTimeout(rufAn,t)};peer.fehlt=()=>nochmal(2200);setTimeout(()=>nochmal(300),11000);
  l.on('open',()=>{if(l.tot)return l.close();auf=true;willRein=false;if(!saal||saal.host)macheSaal(false);saal.leitung.set('host',l);saal.presence({name:mein,t:Date.now()});puls();sag('bereit')});
  l.on('data',m=>{if(!saal||!m||typeof m!=='object')return;if(m.voll){saal=null;sag('geht nicht',W('Die Runde ist schon voll.','This round is already full.'));return}if(typeof m.q==='number')rein(l,m);if(typeof m.q!=='number'||m.q<=(l.q_||0)||!m.a||typeof m.a!=='object')return;l.q_=m.q;const da=new Set(Object.keys(m.a).slice(0,4));for(const k of da){const d={...m.a[k]};d.host=k==='host';setze(k,d)}for(const k of[...saal.p.keys()])if(!da.has(k))saal.p.delete(k);melde()});
  const weg=()=>{if(saal&&!saal.host&&saal.leitung.get('host')===l){saal.leitung.delete('host');willRein=true;frist=Date.now()+25000;setTimeout(rufAn,600)}};l.on('close',weg);l.on('error',weg)}
export async function beitritt(id,name){const c=sauber(id);if(c.length!==5){sag('geht nicht',W('Der Code hat fünf Zeichen.','The code has five characters.'));throw Error('code')}await verlasse();ziel=code=c;mein=name;versuch=0;frist=Date.now()+90000;willRein=true;sag('verbindet',W('Verbinde mit Runde '+c+' …','Connecting to round '+c+' …'));const r=await neuerPeer();if(r!=='ok'){willRein=false;sag('geht nicht',W('Die Vermittlung antwortet nicht. Prüf dein Internet und versuch es nochmal.','The matchmaking server is not answering. Check your internet and try again.'));throw Error('zu')}rufAn();return true}
export async function verlasse(){if(info)zeigAn(null);willRein=false;clearInterval(takt);for(const l of saal?.leitung.values()||[])try{l.close()}catch{}saal=null;code='';const p=peer;peer=null;p?.destroy();zustand='bereit';meldung=''}
export const imSaal=()=>!!saal;export const wartet=()=>willRein&&!saal;
const zahl=(v,a,b)=>{v=+v;return Number.isFinite(v)?Math.max(a,Math.min(b,v)):0},wort=(v,l=14)=>typeof v==='string'?v.replace(/[^\p{L}\p{N} _-]/gu,'').slice(0,l):'';
export const kollegen=()=>saal?[...saal.p.values()].slice(0,3).map(p=>({peer:p.peer,name:wort(p.presence.name)||'Raver',host:p.presence.host===true,da:p.updatedAt,p:p.presence})):[];
export const lobbyStand=o=>saal?.presence(o);export const schliesse=()=>{};export const meldeStart=o=>saal?.presence({start:o,w:null});
let zuletzt=0;
// Eigene Figur, Schaden an Gegnern und (nur Gastgeber) der Schnappschuss, rund zehnmal je Sekunde
export function sende(s,extra,schnapp){const t=performance.now();if(!saal||t-zuletzt<(schnapp?95:70))return false;zuletzt=t;const h=s.h,o={h:[+h.x.toFixed(2),+h.z.toFixed(2),+h.vx.toFixed(1),+h.vz.toFixed(1),+h.blick.toFixed(2),Math.max(0,h.hp),h.max,s.geist?2:s.unten?1:0,s.sprung?1:0,+(s.hilfe||0).toFixed(2),s.rauch>0?1:0,Math.ceil(s.blut??0),h.pz||0],held:s.held,...extra};if(schnapp)o.w=schnapp();saal.presence(o);return true}
// Schaden wird fortlaufend gezaehlt (Summe je Gegner), damit nichts verloren geht, wenn eine Nachricht ausfaellt
export function lies(s,summen){const mit={};let welt=null;for(const k of kollegen()){const a=Array.isArray(k.p.h)?k.p.h:null;if(a){const alt=s.koop.mit[k.peer],x=zahl(a[0],-60,60),z=zahl(a[1],-60,60),kurz_=(l,n,m)=>Array.isArray(l)?l.slice(0,n).filter(Array.isArray).map(q=>q.slice(0,m).map(v=>zahl(v,-1e6,1e6))):[];mit[k.peer]={x:alt?alt.x+(x-alt.x)*.45:x,z:alt?alt.z+(z-alt.z)*.45:z,vx:zahl(a[2],-9,9),vz:zahl(a[3],-9,9),blick:zahl(a[4],-7,7),hp:zahl(a[5],0,100),max:zahl(a[6],1,100),unten:a[7]>0,geist:a[7]===2,blut:zahl(a[11],0,99),pz:zahl(a[12],0,3)|0,sprung:a[8]===1,hilfe:zahl(a[9],0,1),rauch:a[10]===1,held:wort(k.p.held,8),ou:typeof k.p.ou==='string'?k.p.ou.replace(/[^0-9a-z]/g,'').slice(0,20):'',geld:zahl(k.p.ge,0,1e7)|0,mz:Array.isArray(k.p.mz)?k.p.mz.slice(0,4).map(v=>zahl(v,0,1e6)):null,name:k.name,f:Array.isArray(k.p.f)?[zahl(k.p.f[0],0,1e6),zahl(k.p.f[1],0,40)|0,zahl(k.p.f[2],-7,7),zahl(k.p.f[3],0,5)|0,zahl(k.p.f[4],0,9)|0,zahl(k.p.f[5],0,77)|0]:null,pd:k.p.pd&&typeof k.p.pd==='object'&&+k.p.pd.s===summen.start?k.p.pd:null,zw:Array.isArray(k.p.zw)?[zahl(k.p.zw[0],0,65535)|0,k.p.zw[1]?1:0,zahl(k.p.zw[2],0,1e5)|0,zahl(k.p.zw[3],0,99)|0,zahl(k.p.zw[4],0,1e6)|0,zahl(k.p.zw[5],0,5)|0,zahl(k.p.zw[6],-60,60),zahl(k.p.zw[7],-60,60)]:null,rp:k.p.rp&&typeof k.p.rp==='object'?k.p.rp:null,tu:kurz_(k.p.tu,2,4),mi:kurz_(k.p.mi,8,2),gr:Array.isArray(k.p.gr)?k.p.gr.slice(0,3).map(v=>zahl(v,-60,1e6)):null}}
  if(k.host&&k.p.w)welt=k.p.w;
  if(s.koop.rolle==='host'&&k.p.d&&typeof k.p.d==='object'){const v=summen[k.peer]??={};for(const id in k.p.d){const n=zahl(k.p.d[id],0,1e6),d=n-(v[id]||0);if(d>0){v[id]=n;const e=s.g.find(q=>q.id%46656===+id);if(e)yieldSchaden.push([e,Math.min(d,400)])}}}}
  s.koop.mit=mit;return welt}
export const yieldSchaden=[];

// ---------- Server-Browser. Einen eigenen Server gibt es nicht: Einer der oeffentlichen Gastgeber fuehrt die Liste unter einem festen Namen.
// Faellt er weg, uebernimmt ein anderer. Zwei Listen, damit ein eingeschlafenes Handy nicht alles lahmlegt.
const LISTE=['strobe-riot-liste-1','strobe-riot-liste-2'],MOD=['endlos','zombie','duell'],CL=['techno','dnb','electro','rap'];
const putz=e=>e&&typeof e==='object'&&sauber(e.c).length===5?{c:sauber(e.c),name:wort(e.name)||'Raver',m:MOD.includes(e.m)?e.m:'endlos',k:CL.includes(e.k)?e.k:'techno',n:zahl(e.n,1,4)|0}:null;
let info=null,plaetze=[];
function platz(nr){const o={debug:0,...window.__peerOpt},P={weg:false,l:new Map(),srv:null,cl:null,verb:null,t:0};const zu=()=>{P.verb=null;P.cl?.destroy();P.cl=null};
 P.liste=()=>{const j=Date.now();for(const[k,e]of P.l)if(j-e.t>22000)P.l.delete(k);return[...P.l.values()].slice(0,40).map(({t,...e})=>{void t;return e})};
 const werde=()=>{if(P.weg)return;const p=new window.Peer(LISTE[nr],o);p.on('open',()=>{if(P.weg)return p.destroy();P.srv=p});p.on('connection',l=>{l.on('data',m=>{if(!m||typeof m!=='object')return;const e=putz(m.e);if(e&&P.l.size<60)P.l.set(e.c,{...e,t:Date.now()});if(m.f)try{l.send({l:P.liste()})}catch{}if(m.x)P.l.delete(sauber(m.x))})});p.on('error',()=>{if(P.srv!==p){p.destroy()}else{P.srv=null;p.destroy()}});p.on('disconnected',()=>{if(P.srv===p){P.srv=null;p.destroy()}})};
 const rufe=()=>{const p=P.cl=new window.Peer(o);p.on('open',()=>{const l=p.connect(LISTE[nr],{serialization:'json'});l?.on('open',()=>{P.verb=l;melde_()});l?.on('close',zu)});p.on('error',()=>{zu();if(!P.weg)setTimeout(werde,300+Math.random()*2500)});p.on('disconnected',()=>{if(!P.verb)zu()})};
 const melde_=()=>{if(P.verb?.open&&info)try{P.verb.send({e:info})}catch{}};
 P.tick=()=>{if(P.weg)return;if(P.srv){if(info)P.l.set(info.c,{...info,t:Date.now()});return}if(P.verb?.open)return melde_();if(!P.cl||Date.now()-P.t>16000){zu();P.t=Date.now();rufe()}};
 P.ende=()=>{P.weg=true;try{P.verb?.send({x:info?.c})}catch{}setTimeout(()=>{zu();P.srv?.destroy()},150)};P.tick();return P}
setInterval(()=>{for(const p of plaetze)p.tick()},5000);
export const oeffentlich=()=>!!info;
export function zeigAn(e){if(!e){for(const p of plaetze)p.ende();plaetze=[];info=null;return}info={...e,c:code};if(!plaetze.length)hol().then(()=>{if(info&&!plaetze.length)plaetze=[platz(0),platz(1)]}).catch(()=>{})}
export async function suche(){await hol();const o={debug:0,...window.__peerOpt},alle=new Map();await Promise.all(LISTE.map(id=>new Promise(ok=>{const p=new window.Peer(o);let f=0;const zu=()=>{if(f++)return;p.destroy();ok()};setTimeout(zu,8000);p.on('error',zu);p.on('open',()=>{const l=p.connect(id,{serialization:'json'});l?.on('open',()=>l.send({f:1}));l?.on('data',m=>{if(Array.isArray(m?.l))for(const x of m.l.slice(0,40)){const e=putz(x);if(e)alle.set(e.c,e)}zu()})})})));return[...alle.values()]}
