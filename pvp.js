// PVP auf den grossen Karten: Team Deathmatch, Jeder gegen jeden und Schwarzmarkt (Waffen, Perks und Munitions-Mods kaufen, ohne Stufen).
// Laeuft auf dem Unterbau der Zombie-Karten (s.art='zombie', s.pv gesetzt), nur ohne Zombies. Jeder rechnet sich selbst, der Gastgeber fuehrt Teams, Punkte und Bots.
import{E}from'./logik.js?v=eb74ceba';
import*as K from'./karte.js?v=eb74ceba';import*as Wa from'./waffen.js?v=eb74ceba';import*as Du from'./duell.js?v=eb74ceba';import*as Mo from'./mods.js?v=eb74ceba';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,dreh=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export const MODI=['tdm','ffa','markt'],GROESSE=[2,4,8,12,16,24],MENSCHEN=8,ZEIT=600,TOTT=3.5;
export const zielVon=(m,g)=>m==='ffa'?clamp(10+g,12,30):clamp(Math.round((g*3.6+8)/5)*5,15,100);
// Fertige Ausruestung. Im Schwarzmarkt gibt es sie nicht, dort kauft man
export const KLASSEN=[['sturm','ak'],['mp','pdw'],['schrot','schrot'],['scharf','dmr'],['mg','mg']];
const MPERK=new Set(['tonic','mate','doppel','wind','tasche','echo','dorn','kasse']);
export const darfStation=(s,q)=>s.pv.m==='markt'&&(q.art==='waffe'||q.art==='verst'||q.art==='perk'&&MPERK.has(q.id));
export const teams=s=>s.pv.m!=='ffa';
export const feind=(s,a,b)=>a!==b&&(!teams(s)||s.d.tm[a]===undefined||s.d.tm[a]!==s.d.tm[b]);
export const ichK=s=>s.ichId||'host';
const alle=s=>[[ichK(s),s.h,!!s.unten],...Object.entries(s.koop?.mit||{}).map(([k,m])=>[k,m,!!m.unten])];
export const gegner=s=>{const i=ichK(s);return Object.entries(s.koop?.mit||{}).filter(([k,m])=>!m.unten&&feind(s,i,k))};
export const preis=p=>Math.max(100,Math.round(p*.35/50)*50),MODP=1000;
export function start(s,o){s.pv={m:MODI.includes(o.m)?o.m:'tdm',g:o.g,kl:clamp(o.kl|0,0,4),wahl:o.kl|0};s.d={nr:1,pause:4,st:{},tm:{},pt:[0,0],zeit:0,ziel:zielVon(s.pv.m,o.g),aus:0,tot:{}};s.bl={};s.pd={};s.truhe=0;s.autos=[];s.kippT=1e9;s.h.max=s.h.hp=100;s.h.pz=0;s.z.runde=1;s.z.pause=0;s.z.rest=0;s.z.misT=1e9;s.verd=0;s.geld=s.pv.m==='markt'?1000:0;
 // So viele Raeume oeffnen, wie die Spielerzahl fuellt. Kleine Runden bekommen einen kleinen Teil der Karte
 const d=Array(K.RAUM.length).fill(99),v=[],F=i=>(K.RAUM[i].x1-K.RAUM[i].x0)*(K.RAUM[i].z1-K.RAUM[i].z0);d[0]=0;for(let n=0;n<K.RAUM.length;n++)for(const t of K.TUER){d[t.b]=Math.min(d[t.b],d[t.a]+1);d[t.a]=Math.min(d[t.a],d[t.b]+1)}
 const soll=Math.max(330,o.g*78),da=new Set();let f=0;for(const i of[...K.RAUM.keys()].sort((a,b)=>d[a]-d[b]||a-b)){if(f>=soll&&da.size>1)break;da.add(i);f+=F(i)}
 s.z.tuer=0;K.TUER.forEach((t,i)=>{if(da.has(t.a)&&da.has(t.b))s.z.tuer|=1<<i});s.z.strom=1;K.boxen(s);
 // Zwei Lager fuer den Anfang: die beiden Raeume, die am weitesten auseinanderliegen
 const l=[...s.z.da],m=i=>[(K.RAUM[i].x0+K.RAUM[i].x1)/2,(K.RAUM[i].z0+K.RAUM[i].z1)/2];let b=-1;s.pv.lager=[m(l[0]),m(l[0])];for(const x of l)for(const y of l){const p=m(x),q=m(y),e=hyp(p[0]-q[0],p[1]-q[1]);if(e>b){b=e;s.pv.lager=[p,q]}}}
// Stelle zum Einsteigen: weit weg von Gegnern, moeglichst ausser Sicht, bei den eigenen Leuten
const frei=(s,r=.3)=>{const l=[...s.z.da];for(let v=0;v<40;v++){const R=K.RAUM[l[Math.floor(s.rnd()*l.length)]],x=R.x0+1.3+s.rnd()*(R.x1-R.x0-2.6),z=R.z0+1.3+s.rnd()*(R.z1-R.z0-2.6);if(K.frei(s,x,z,r))return{x,z}}return{x:s.h.x,z:s.h.z}};
export function platz(s,id){const A=alle(s).filter(([k,,u])=>k!==id&&!u),fe=A.filter(([k])=>feind(s,id,k)),fr=A.filter(([k])=>!feind(s,id,k)),anf=s.d.zeit<1,L=teams(s)?s.pv.lager[s.d.tm[id]||0]:null;let b=-1e9,o=null;for(let i=0;i<26;i++){const p=frei(s);let w=0;if(anf&&L)w=-hyp(p.x-L[0],p.z-L[1])*2-Math.max(0,3-Math.min(9,...fr.map(([,m])=>hyp(m.x-p.x,m.z-p.z))))*4;else{const e=Math.min(26,...fe.map(([,m])=>hyp(m.x-p.x,m.z-p.z)));w=e*1.2;if(e<17&&fe.some(([,m])=>hyp(m.x-p.x,m.z-p.z)<17&&Wa.sicht(s,m,p)))w-=16;if(fr.length&&teams(s))w-=Math.min(18,...fr.map(([,m])=>hyp(m.x-p.x,m.z-p.z)))*.35;else if(anf)w+=e}if(w>b){b=w;o=p}}return o}
const kit=(s,i)=>{const w=Wa.neueWaffe(KLASSEN[i][1]);w.res=9999;const p=Wa.neueWaffe('wueste');p.res=9999;return[w,p]};
// Selbst wieder einsteigen
export function rein(s){const h=s.h,p=platz(s,ichK(s));h.x=p.x;h.z=p.z;h.gx=undefined;h.vx=h.vz=0;s.unten=0;s.geist=0;s.hilfe=0;s.blut=undefined;s.durch='';s.pvT=undefined;h.max=100+(s.perk.tonic?50:0);h.hp=h.max;h.schutz=1.8;h.ladung=2;s.sprung=null;s.plT=0;s.pvB=0;s.pvL=0;s.eq.gran=2;if(s.pv.m!=='markt'){s.pv.kl=s.pv.wahl;s.w.l=kit(s,s.pv.kl);s.w.i=0}else for(const w of s.w.l){w.mag=Wa.magGr(w);w.res=Math.max(w.res,Wa.WAFFE[w.id].res)}s.w.lad=0;s.w.cd=.3;s.pvDa=1;E(s,'pvRein',{x:h.x,z:h.z})}
export function waehleKlasse(s,i){if(!s.pv||s.pv.m==='markt'||!KLASSEN[i])return false;s.pv.wahl=i;if(s.d.pause>0&&s.pvDa&&!s.unten){s.pv.kl=i;s.w.l=kit(s,i);s.w.i=0}return true}
// Schaden von a an b. Wer nicht hier gerechnet wird, bekommt ihn mit der naechsten Sendung
export function hau(s,a,b,n,eff){const ich=ichK(s),von=a===ich?null:s.bots?.[a];if(!feind(s,a,b)||s.d.pause>0)return;if(b===ich)return schadenMir(s,n,a,eff);const m=s.koop?.mit[b];if(!m||m.unten)return;if(von)von.scha=(von.scha||0)+n;if(s.bots?.[b])return botTreffer(s,s.bots[b],n,a,eff);const pd=von?von.pd:s.pd;pd[b]=Math.round(((pd[b]||0)+n)*10)/10;(s.pdT??={})[a+b]=s.zeit}
export function schadenMir(s,n,von,eff){const h=s.h;if(s.unten||!s.pvDa||h.schutz>0||s.sprung||s.d.pause>0||s.d.ende)return;h.hp=Math.max(0,Math.round((h.hp-n)*10)/10);s.ruhe=0;if(von&&von!=='brand')s.pvVon=von;E(s,'getroffen',{x:h.x,z:h.z,n,von});if(eff)wirke(s,s,eff);
 if(s.perk.dorn&&von&&s.koop?.mit[von]&&hyp(s.koop.mit[von].x-h.x,s.koop.mit[von].z-h.z)<6&&n>3)hau(s,ichK(s),von,Math.round(n*.35));
 if(h.hp<=0){if(s.zweite>0){s.zweite--;delete s.perk.wind;h.hp=60;h.schutz=1.4;E(s,'zweite',{x:h.x,z:h.z});return}s.unten=1;s.durch=s.pvVon||von;s.pvT=TOTT;if(s.pv.m==='markt'){const p=s.pvP?.pop();if(p&&s.perk[p]){delete s.perk[p];if(p==='tasche'&&s.w.l.length>3){s.w.l.pop();s.w.i=0}E(s,'pvPerkWeg',{id:p})}}E(s,'raus',{x:h.x,z:h.z,von:s.durch})}}
export function botTreffer(s,m,n,von,eff){if(m.unten||m.schutz>0||s.d.pause>0||s.d.ende)return;m.hp-=n;m.sauer=1.4;m.ruhe=0;if(von!=='brand')m.pvVon=von;const g=von===ichK(s)?s.h:s.koop?.mit[von];if(g&&!m.siehtK)m.letzt={x:g.x,z:g.z,t:0};if(eff)wirke(s,m,eff);if(m.hp<=0){m.hp=0;m.unten=true;m.vx=m.vz=0;m.durch=m.pvVon||von;m.pvT=TOTT+s.rnd()*1.5;m.pvB=0;E(s,'raus',{x:m.x,z:m.z,bot:Object.keys(s.bots).find(k=>s.bots[k]===m),name:m.name,von:m.durch})}}
// ---------- Munitions-Mods gegen Menschen und Bots: [Schaden sofort, Brand gesamt, Bremse s, Rundum-Radius]
const MW={eis:[6,0,2.4,2.2],feuer:[4,24,0,0],napalm:[4,28,0,2.4],blitz:[14,0,.4,4],hirn:[10,0,1.6,0],chemie:[4,18,1.6,2.4],schall:[12,0,1,2.6],loch:[10,0,1.8,3],blut:[16,0,0,0],streu:[24,0,0,2.4],gold:[8,0,0,0],saege:[6,20,0,1.8]};
const wert=m=>{const F=Mo.MODS[m]?.aus||[m],o=[0,0,0,0];for(const k of F){const q=MW[k]||[10,0,0,0];for(let i=0;i<4;i++)o[i]=i<2?o[i]+q[i]*(F.length>1?.7:1):Math.max(o[i],q[i])}return o};
function wirke(s,wer,m){const[,b,l]=wert(m);if(b)wer.pvB=Math.max(wer.pvB||0,b);if(l)wer.pvL=s.zeit+l}
export function mod(s,w,k,x,z,von){if(!w.mods?.length||(w.mz_||0)>s.zeit)return;for(const m of w.mods)if((w.mc?.[m]||0)<=s.zeit){(w.mc??={})[m]=s.zeit+Mo.MODS[m].cd*.8;w.mz_=s.zeit+1;const ich=von===ichK(s),[n,,,r]=wert(m);if(ich){const q=s.wunsch;q[2]??=0;q[3]??=0;q[4]=(q[4]||0)+1;q[5]=Mo.MK.indexOf(m);q[6]=+x.toFixed(1);q[7]=+z.toFixed(1)}Mo.wirk(s,m,x,z,'fern');s.mw=s.mw.filter(q=>q.t<2.5||q.wer!=='fern');for(const q of s.mw)q.t=Math.min(q.t,2.4);
  for(const[i,p,u]of alle(s))if(!u&&feind(s,von,i)&&(i===k||r&&hyp(p.x-x,p.z-z)<r)){hau(s,von,i,i===k?n:n*.6,m);if(ich&&!s.bots?.[i]&&i!==ichK(s))s.pm=[(s.pm?.[0]||0)+1,i,Mo.MK.indexOf(m)]}
  if(ich&&/blut/.test((Mo.MODS[m].aus||[m]).join()))s.h.hp=Math.min(s.h.max,s.h.hp+25);if(ich&&/gold/.test((Mo.MODS[m].aus||[m]).join()))s.geld+=250;return}}
// Granaten und Raketen
export function bumm(s,x,z,r,von,n=92){for(const[k,p,u]of alle(s)){if(u||!feind(s,von,k))continue;const d=hyp(p.x-x,p.z-z);if(d<r+.4&&Wa.sicht(s,{x,z},p))hau(s,von,k,Math.round(n*(1-.6*d/(r+.4))))}}
export const treffer=(id,n)=>Math.min({kurz:70,schrot:72,auto:40,brecher:60,vierling:78,tuersteher:62}[id]||80,Du.treffer(id,n)*1.12);
// ---------- Jeden Moment, auf jedem Geraet
export function schritt(s,dt){const D=s.d,h=s.h,ich=ichK(s),gast=s.koop?.rolle==='gast';s.ruhe+=dt;s.geist=0;s.nah=null;
 if(!s.pvDa){if(!teams(s)||D.tm[ich]!==undefined)rein(s);else{h.vx=h.vz=0;if(!gast)verteile(s);return}}
 if(D.pause>0){D.pause-=dt;if(D.pause<=0){h.schutz=1;E(s,'pvLos',{})}}else if(!D.ende)D.zeit+=dt;
 Wa.bauten(s,dt);Mo.schritt(s,dt);
 if(s.unten){if(!D.ende&&(s.pvT=(s.pvT??TOTT)-dt)<=0)rein(s)}else{if(s.ruhe>4.5&&h.hp<h.max)h.hp=Math.min(h.max,h.hp+dt*(s.perk.wind?22:14));if(s.pvB>0){s.pvBt=(s.pvBt||0)-dt;if(s.pvBt<=0){s.pvBt=.5;const n=Math.min(4,s.pvB);s.pvB-=n;h.brennt=.6;schadenMir(s,n,s.pvVon)}}
  if(s.pv.m==='markt'){let b=2;for(const q of Wa.STATION){if(!Wa.da_(s,q)||!s.z.da.has(q.r))continue;const d=hyp(q.x-h.x,q.z-h.z);if(d<b){b=d;s.nah=q}}}}
 // Eigene Kills erkennt man am Punktestand des Gastgebers. Im Schwarzmarkt gibt es dafuer Geld
 {const n=D.st[ich]||0;if(s.pvK===undefined)s.pvK=n;else if(n>s.pvK){const k=n-s.pvK;s.pvK=n;s.ek=(s.ek||0)+k;s.kills=n;if(s.pv.m==='markt')geld(s,500*k)}else s.pvK=n}
 if(s.pv.m==='markt'&&!s.unten&&D.pause<=0&&(s.pvG=(s.pvG||0)+dt)>5){s.pvG=0;geld(s,50)}
 if(gast||!s.koop){return}verteile(s);
 // Punkte: Wer faellt, nennt den, der ihn erwischt hat
 for(const[k,m,u]of alle(s)){D.st[k]??=0;const v=D.tot[k];if(u&&!v){D.tot[k]=1;const w=k===ich?s.durch:m.durch;if(w&&w!==k&&D.st[w]!==undefined&&feind(s,w,k)&&!D.ende){D.st[w]++;if(teams(s))D.pt[D.tm[w]]++;const b=s.bots?.[w];if(b){b.kills=(b.kills||0)+1;b.geld=(b.geld||0)+500}}}else if(!u)D.tot[k]=0}
 for(const k in D.st)if(k!==ich&&!s.koop.mit[k]){delete D.st[k];delete D.tm[k];delete D.tot[k]}
 if(!D.ende&&D.pause<=0){const l=Object.entries(D.st).sort((a,b)=>b[1]-a[1]);if(teams(s)){const i=D.pt[0]>=D.ziel?0:D.pt[1]>=D.ziel?1:D.zeit>ZEIT?D.pt[0]===D.pt[1]?-1:D.pt[0]>D.pt[1]?0:1:-1;if(i>=0)D.ende='T'+i}else if(l[0]&&(l[0][1]>=D.ziel||D.zeit>ZEIT&&l[0][1]>(l[1]?.[1]??-1)))D.ende=l[0][0]}}
const geld=(s,n)=>{s.geld+=Math.round(n*(s.perk.kasse?1.25:1)/10)*10};export const trefferGeld=(s,n)=>{if(s.pv.m==='markt')geld(s,Math.min(60,10+n))};
// Teams gleich gross halten. Menschen werden zuerst verteilt, Bots fuellen auf
function verteile(s){if(!teams(s))return;const D=s.d,l=alle(s).map(q=>q[0]).sort((a,b)=>a.startsWith('bot')-b.startsWith('bot')),z=[0,0];for(const k of l)if(D.tm[k]!==undefined)z[D.tm[k]]++;for(const k of l)if(D.tm[k]===undefined){const t=z[0]<=z[1]?0:1;D.tm[k]=t;z[t]++}}
export const gewonnen=s=>{const e=s.d.ende,i=ichK(s);return teams(s)?e==='T'+s.d.tm[i]:e===i};
export const sende=s=>[1,s.d.st,s.d.ende||0,s.d.tm,s.d.pt,+s.d.zeit.toFixed(1),+Math.max(0,s.d.pause).toFixed(1)];
export function lies(s,o){const D=s.d,st={},tm={},Z=(v,a,b)=>{v=+v;return Number.isFinite(v)?clamp(v,a,b):0};for(const k of Object.keys(o[1]||{}).slice(0,30))st[k.slice(0,12)]=Z(o[1][k],0,999)|0;if(o[3]&&typeof o[3]==='object')for(const k of Object.keys(o[3]).slice(0,30))tm[k.slice(0,12)]=o[3][k]?1:0;D.st=st;D.tm=tm;if(Array.isArray(o[4]))D.pt=[Z(o[4][0],0,999)|0,Z(o[4][1],0,999)|0];const t=Z(o[5],0,1e4);if(Math.abs(t-D.zeit)>1.5)D.zeit=t;const p=Z(o[6],0,9);if(Math.abs(p-D.pause)>.8)D.pause=p;if(o[2])D.ende=String(o[2]).slice(0,12)}
// ---------- Bots
const BW=['ak','pdw','schrot','dmr','mg','sturm','smg','fal','alpin','vektor','bull','hebel'];
export function botNeu(s,m){m.max=100;m.hp=100;m.perk={};m.geld=1000;m.pd={};m.unten=false;m.F=null;m.denk=0;m.st0=s.rnd();m.mut=s.rnd();m.rein=0;m.takt=s.rnd()*.2;m.kills=0;m.tode=0;m.scha=0}
function botRein(s,m,k){const p=platz(s,k);Object.assign(m,{x:p.x,z:p.z,gx:undefined,vx:0,vz:0,unten:false,hp:m.max=100+(m.perk.tonic?50:0),schutz:1.6,durch:'',pvVon:'',pvT:undefined,pvB:0,pvL:0,letzt:null,zielK:'',ziel:null,denk:0,lad:0,sieht:0,siehtK:'',gran:1,rein:1,wp:null,feld:null,blick:s.rnd()*TAU-Math.PI});if(s.pv.m!=='markt'||!m.w||m.w.id==='pistole'&&s.rnd()<.4){const w=Wa.neueWaffe(s.pv.m==='markt'?'wueste':BW[Math.floor(s.rnd()*BW.length)]);w.sk=Wa.tarnung(s.rnd);m.w=w;m.l=[w];m.skin=w.sk}m.w.res=9999;m.mag=m.w.mag=Wa.magGr(m.w)}
// Schwarzmarkt: Bots geben ihr Geld beim Einsteigen aus, statt mitten im Gefecht am Automaten zu stehen
function botKauf(s,m){for(let v=0;v<3&&m.geld>700;v++){const u=s.rnd();if(u<.45&&(m.w.id==='pistole'||m.w.id==='wueste'||s.rnd()<.2)){const l=BW.filter(i=>preis(Wa.WAFFE[i].preis||4000)<=m.geld);if(l.length){const w=Wa.neueWaffe(l[Math.floor(s.rnd()*l.length)]);m.geld-=preis(Wa.WAFFE[w.id].preis||4000);w.sk=Wa.tarnung(s.rnd);w.mods=m.w.mods;m.w=w;m.l=[w];m.skin=w.sk}}else if(u<.8){const l=['tonic','mate','doppel'].filter(p=>!m.perk[p]&&preis(Wa.PERK[p].preis)<=m.geld);if(l.length){const p=l[Math.floor(s.rnd()*l.length)];m.geld-=preis(Wa.PERK[p].preis);m.perk[p]=1}}else if(m.w.mods.length<1&&m.geld>=MODP){m.geld-=MODP;m.w.mods=[Mo.BASIS[Math.floor(s.rnd()*Mo.BASIS.length)]]}}}
const imBild=(s,m,h,mensch)=>{if(!mensch)return true;const b=h===s.h&&s.bild?s.bild:[6.5,8.5];return Math.abs(h.x-m.x)<b[0]&&Math.abs(h.z-m.z)<b[1]};
export function bot(s,m,dt,ich){const D=s.d;if(!teams(s)||D.tm[ich]!==undefined){if(!m.rein){botRein(s,m,ich)}}else return;
 if(m.unten){m.vx=m.vz=0;if(!D.ende&&(m.pvT=(m.pvT??TOTT)-dt)<=0){if(s.pv.m==='markt'){const p=Object.keys(m.perk);if(p.length&&s.rnd()<.6)delete m.perk[p[p.length-1]];botKauf(s,m)}botRein(s,m,ich)}return}
 if(D.pause>0||D.ende){m.vx=m.vz=0;return}
 m.laut=Math.max(0,(m.laut||0)-dt);m.ruhe=(m.ruhe||0)+dt;if(m.ruhe>4.5&&m.hp<m.max)m.hp=Math.min(m.max,m.hp+dt*12);if(m.pvB>0&&(m.pvBt=(m.pvBt||0)-dt)<=0){m.pvBt=.5;const n=Math.min(4,m.pvB);m.pvB-=n;botTreffer(s,m,n,m.pvVon);if(m.unten)return}if(m.sauer>0)m.sauer-=dt;
 // Koennen: freundlich am Anfang, etwas schaerfer, wenn die Menschen vorn liegen
 const kh=Object.keys(D.st).filter(k=>!k.startsWith('bot')),vor=teams(s)&&kh.length?(D.pt[D.tm[kh[0]]]-D.pt[1-D.tm[kh[0]]])*(D.tm[ich]===D.tm[kh[0]]?-1:1)/Math.max(8,D.ziel)*1.2:kh.length?((D.st[kh[0]]||0)-(D.st[ich]||0))/Math.max(8,D.ziel):0,k=clamp(.26+.22*m.mut+.5*vor,.12,.8),A=Wa.WAFFE[m.w.id];
 if((m.takt-=dt)<=0){m.takt=.17+s.rnd()*.07;const l=[];for(const[i,p,u]of alle(s)){if(u||!feind(s,ich,i))continue;const d=hyp(p.x-m.x,p.z-m.z);if(d<16)l.push([d-(i===m.siehtK?2:0)-(p.laut>0?1:0),i,p,d])}l.sort((a,b)=>a[0]-b[0]);let z=null;for(const[,i,p,d]of l.slice(0,4)){const w=Math.abs(dreh(Math.atan2(p.x-m.x,p.z-m.z),m.blick));if(w>1.75&&d>4&&!(p.laut>0)&&!(m.sauer>0))continue;if(!Wa.sicht(s,m,p))continue;z=[i,p,d];break}m.zZ=z;if(z){if(m.siehtK!==z[0])m.sieht=0;m.siehtK=z[0];m.letzt={x:z[1].x,z:z[1].z,t:0}}else m.siehtK=''}
 let z=m.zZ;if(z&&(z[0]===ichK(s)?s.unten:s.koop.mit[z[0]]?.unten||!s.koop.mit[z[0]])){z=m.zZ=null;m.siehtK=''}const h=z?z[0]===ichK(s)?s.h:s.koop.mit[z[0]]:null,mensch=z&&!z[0].startsWith('bot'),d=h?hyp(h.x-m.x,h.z-m.z):99,ok=h&&imBild(s,m,h,mensch);if(h)m.sieht+=dt;else if(m.letzt&&(m.letzt.t+=dt)>6)m.letzt=null;
 // Wohin? Im Gefecht seitlich ausweichen und den richtigen Abstand halten, sonst suchen
 const schwach=m.hp<m.max*.35,wunsch=ok?clamp(A.w*.5,3,7):4;let gx=0,gz=0;
 if(h&&d<A.w+3&&!schwach){if((m.strT=(m.strT||0)-dt)<=0){m.strT=.5+s.rnd()*.9;m.str=s.rnd()<.5?-1:1}const w=Math.atan2(h.x-m.x,h.z-m.z),f=d>wunsch+1.2?.8:d<wunsch-1.6?-.7:0;gx=Math.cos(w)*m.str*.8+Math.sin(w)*f;gz=-Math.sin(w)*m.str*.8+Math.cos(w)*f;const l=hyp(gx,gz)||1;gx/=l;gz/=l;if(Wa.frei_(s,m.x,m.z,Math.atan2(gx,gz),1)[0]<.95){m.str=-m.str;gx=-gx*.4+Math.sin(w)*.6;gz=-gz*.4+Math.cos(w)*.6}m.ziel=null}
 else{if((m.denk-=dt)<=0||!m.ziel||hyp(m.ziel.x-m.x,m.ziel.z-m.z)<1.1){m.denk=2.5+s.rnd()*3;if(schwach&&h){let b=-9,o=null;for(let i=0;i<7;i++){const p=frei(s),e=hyp(p.x-h.x,p.z-h.z)-hyp(p.x-m.x,p.z-m.z)*.7-(Wa.sicht(s,h,p)?6:0);if(e>b){b=e;o=p}}m.ziel=o}else if(m.letzt&&!schwach)m.ziel={x:m.letzt.x,z:m.letzt.z};else{const l=alle(s).filter(([i,,u])=>!u&&feind(s,ich,i)).sort((a,b)=>hyp(a[1].x-m.x,a[1].z-m.z)-hyp(b[1].x-m.x,b[1].z-m.z)),q=l[Math.floor(s.rnd()*Math.min(3,l.length))]?.[1];let o=frei(s);if(q)for(let i=0;i<5;i++){const p=frei(s);if(hyp(p.x-q.x,p.z-q.z)<hyp(o.x-q.x,o.z-q.z))o=p}m.ziel=o}m.feld=null;m.wp=null;m.fT=s.rnd()*.15}
  const q=m.ziel;if(!m.feld&&(m.fT-=dt)<=0)m.feld=m.fB=K.feld(s,[q],m.fB);if(m.feld){if((m.wpT=(m.wpT||0)-dt)<=0||m.wp&&hyp(m.wp[0]-m.x,m.wp[1]-m.z)<.5){m.wpT=.25;m.wp=Wa.wegBreit(s,m,m.feld)}const w=m.wp||(hyp(q.x-m.x,q.z-m.z)<3?[q.x,q.z]:null);if(w){const l=hyp(w[0]-m.x,w[1]-m.z)||1;gx=(w[0]-m.x)/l;gz=(w[1]-m.z)/l}else m.denk=Math.min(m.denk,.2)}}
 // Haengt er fest, neu planen
 if(hyp(m.x-(m.ax??1e3),m.z-(m.az??1e3))<.3){if((m.hT=(m.hT||0)+dt)>1.1){m.hT=0;m.ziel=null;m.denk=0;m.seitT=.4;const w=s.rnd()*TAU;m.sX=Math.sin(w);m.sZ=Math.cos(w)}}else{m.hT=0;m.ax=m.x;m.az=m.z}if(m.seitT>0){m.seitT-=dt;gx=m.sX;gz=m.sZ}
 const v=(h?3.7:4.4)*(m.perk.mate?1.1:1)*(A.lahm||1)*(m.pvL>s.zeit?.45:1);if(m.spr>0){if((m.spr-=dt)<=0){m.vx*=.15;m.vz*=.15}}else{m.vx+=(gx*v-m.vx)*Math.min(1,dt*9);m.vz+=(gz*v-m.vz)*Math.min(1,dt*9);if(m.sauer>1.2&&m.dash<=0&&s.rnd()<k*.2){m.dash=5-k*2;const w=Math.atan2(m.vx,m.vz);m.spr=.13;m.vx=Math.sin(w)*21;m.vz=Math.cos(w)*21;m.schutz=Math.max(m.schutz,.18)}}m.sprung=m.spr>0;
 {const n=Math.max(1,Math.ceil(hyp(m.vx,m.vz)*dt/.2));for(let i=0;i<n;i++)Wa.koerper(s,m,dt/n)}Wa.haltDrin(s,m);
 const f=h||(m.letzt&&m.letzt.t<2?m.letzt:null),soll=f?Math.atan2(f.x+(f.vx||0)*.06-m.x,f.z+(f.vz||0)*.06-m.z):hyp(m.vx,m.vz)>.8?Math.atan2(m.vx,m.vz)+Math.sin(s.zeit*1.4+m.st0*9)*.6:m.blick;m.blick+=dreh(soll,m.blick)*Math.min(1,dt*(3.4+k*4.5));
 if(m.mag<1&&m.lad<=0)m.lad=A.lade*(m.perk.mate?.5:1);else if(!h&&m.mag<Wa.magGr(m.w)*.5&&m.lad<=0&&!m.letzt)m.lad=A.lade*(m.perk.mate?.5:1);if(m.lad>0||!h||!ok)return;
 // Granate, wenn mehrere beisammenstehen oder einer weiter weg ist
 if(m.gran>0&&d>4.5&&d<9.5&&m.sieht>1&&s.rnd()<dt*.12){m.gran--;m.gn=(m.gn||0)+1;s.wurf.push({x0:m.x,z0:m.z,x:h.x,z:h.z,t:0,von:m});m.gLetzt=[m.gn,+h.x.toFixed(1),+h.z.toFixed(1)];E(s,'botWurf',{x:m.x,z:m.z})}
 if(m.sieht>(mensch?.75:.5)-.35*k&&d<A.w&&m.cd<=0&&m.mag>0&&Math.abs(dreh(soll,m.blick))<.28){m.cd=A.t*(1.5-.4*k)/(m.perk.doppel?1.35:1)+(A.t<.15&&m.mag%5===0?.32:0);m.laut=.7;const w=m.blick+(s.rnd()+s.rnd()-1)*(.30-.18*k+Math.max(0,d-5)*.013+(mensch?.13+Math.min(.10,hyp(h.vx||0,h.vz||0)*.024):0));m.mag--;m.n++;m.wi=w;Wa.feuer(s,m.x,m.z,w,m.w,false);let n=0;for(let i=0;i<A.n;i++){const a=w+(s.rnd()+s.rnd()-1)*A.streu,vx=Math.sin(a),vz=Math.cos(a),dx=h.x-m.x,dz=h.z-m.z;if(dx*vx+dz*vz>0&&Math.abs(dx*vz-dz*vx)<.45)n++}
  if(n){(m.lt??={})[z[0]]=s.zeit;hau(s,ich,z[0],Math.round(treffer(m.w.id,n)*(mensch?.62:.9)));if(s.pv.m==='markt'&&m.w.mods.length)mod(s,m.w,z[0],h.x,h.z,ich)}}}
