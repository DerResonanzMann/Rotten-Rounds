// Effekte der anderen Spieler. Gehoert zu spiel.js: Gemeinsames kommt von dort, veraenderliche Werte stehen in zustand.js
import*as Kz from'./spezkos.js?v=0a330d88';
import*as L from'./logik.js?v=0a330d88';
import*as Mo from'./mods.js?v=0a330d88';
import*as Ki from'./kits.js?v=0a330d88';
import*as Hu from'./hund.js?v=0a330d88';
import*as See from'./see.js?v=0a330d88';
import*as Azb from'./aufsatz.js?v=0a330d88';
import*as Wa from'./waffen.js?v=0a330d88';import*as Da_ from'./damm.js?v=0a330d88';
import*as Netz from'./netz.js?v=0a330d88';
import*as Bots_ from'./bots.js?v=0a330d88';
import*as Bl from'./blase.js?v=0a330d88';
import*as Pv from'./pvp.js?v=0a330d88';
import*as Bit from'./bitte.js?v=0a330d88';
import*as Ton from'./ton.js?v=0a330d88';
import*as K_ from'./karte.js?v=0a330d88';
import*as Auf from'./auftrag.js?v=0a330d88';
import*as Sp from'./sprache.js?v=0a330d88';
import*as Bm from'./moment.js?v=0a330d88';
import{$,CY,FXI,GE,GR,IY,K,MA,RO,TAU,TP,TW,W,WE,ZB_,bmS,held,koop,lerp,leucht,lichter,mess_,modus,profil,ring,ringe,s,sag,setz_bmS,setz_s,test_,zuf}from'./spiel.js?v=0a330d88';
import{blitz,feuer,flach,funken,rauch,stern}from'./effekte.js?v=0a330d88';
import{ISO,fleck,imBild}from'./koerper.js?v=0a330d88';
import{LIL,strich}from'./steuerung.js?v=0a330d88';
import{hoer}from'./wunder.js?v=0a330d88';
import{fern,kumpel}from'./garderobe.js?v=0a330d88';
import{leichen,skinVon}from'./lichtregie.js?v=0a330d88';
import{bannerN,name0,pkZ,schuesse,tb_,zp}from'./anzeige.js?v=0a330d88';
import{botTausch,erbe,wahlGast}from'./lobby.js?v=0a330d88';
import{tast}from'./uebung.js?v=0a330d88';
let bmZ=null;
// ---------- Effekte fuer die anderen: Alles, was man bei sich selbst sieht (Dash, Laser, Einschlaege, Platten ...), geht mit laufender Nummer mit.
// Jede Sendung enthaelt die letzten 0,7 Sekunden, darum schadet eine verlorene Nachricht nicht. Bots schickt der Gastgeber unter seinem Namen mit.
const FXK=['sprung','laser','einschlag','schock','echo','messer','platteAn','platteWeg','dorn','schildW','kitHeil','rettung','tausch','zweite','auf','geist','aua','stufe','blitz','basswelle','einschlagR','blendung','perfekt','gekauft','kippe','husten','eisSp','laden','spur','unten','zurueck'];
let fxA=[],fxN=0,fxS=null;
function fxMerk(e){if(!s.koop||s.koop.lokal||e.fern||modus==='start')return;if(fxS!==s){fxS=s;fxA=[]}let a=e.art,d;if(a==='botAuf')a='auf';if(a==='botUnten')a='unten';if(a==='botKippe')a='kippe';if(a==='botStufe'||a==='evo'||a==='gewaehlt')a='stufe';if(a==='botKauft')a='gekauft';if(a==='botGeist')a='geist';if(FXI[a]===undefined||a==='sprung'&&e.leer||a==='blitz'&&e.q!==undefined&&!e.te)return;
 if(e.x0!==undefined)d=[e.x0,e.z0,e.x1,e.z1];else{const x=e.x??s.h.x,z=e.z??s.h.z;d=[x,z,a==='messer'?e.w:a==='schock'?e.r:a==='basswelle'?e.gross?1:0:a==='tausch'?e.x1:0,a==='tausch'?e.z1:0]}
 if(!d.every(Number.isFinite))return;fxN++;fxA.push({t:performance.now(),q:[FXI[a],...d.map(v=>+v.toFixed(1))]});if(fxA.length>24)fxA.shift()}
const fxPack=()=>{const j=performance.now();while(fxA.length&&j-fxA[0].t>700)fxA.shift();return[fxN,...fxA.map(q=>q.q)]};
const PJ=['platte','','rakete','bass','schuss'],pjPack=()=>{const l=[],r=v=>+v.toFixed(1);for(const p of s.eigene){if(l.length>13)break;const i=p.art==='platte'&&p.gross?1:PJ.indexOf(p.art);if(i>=0&&p.t>=0)l.push([i,r(p.x),r(p.z),r(p.vx||0),r(p.vz||0),r(p.r||0)])}{const d=Da_.drohn(s);if(d)l.push([6,r(d.x),r(d.z),r(s.h.vx),r(s.h.vz),r(d.w||0)])}for(const d of s.drohnen)l.push([5,r(d.x),r(d.z),r(s.h.vx),r(s.h.vz),r(d.w||0)]);return l};
const klPack=()=>Object.keys(L.KARTEN).map(k=>Math.min(9,L.stufe(s,k))).join('');
// Empfaenger: nur Bild und Ton am Ort. Kein Wackeln, keine Texte, keine Zeitlupe, das gehoert dem, dem es passiert
const fernSp=[];
function fernFx(c,a,b,x1,z1){const k=FXK[c];if(!k)return;if(window.FXL)FXL[k]=(FXL[k]||0)+1;const e={x:a,z:b},l=fern(e),nah=imBild(a,b,4),lau=.8*l;if(l<.12&&!nah)return;hoer(a,b);
 if(k==='sprung'){const v={x0:a,z0:b,x1,z1};K('dash',{laut:.15*l,rate:zuf(.92,1.1)});if(!nah)return;strich(v,CY,.3);for(let i=0;i<9;i++){const t=i/8;TP.neu(lerp(a,x1,t),.7,lerp(b,z1,t),zuf(-.6,.6),zuf(.2,1),zuf(-.6,.6),.35,CY,.24,0,-1.5,-.7)}blitz(a,.8,b,x1,.8,z1,.30,CY,.26,.2);blitz(a,.5,b,x1,.9,z1,.12,WE,.3,.42);ring(a,b,1.5,CY,.3);leucht(x1,1,z1,CY,1.4,.2);funken(a,.6,b,CY,8,3)}
 else if(k==='laser'){K('laser',{laut:.3*l,rate:zuf(.94,1.06),min:.08});blitz(a,1.1,b,x1,.9,z1,.24,[2.2,.25,.15],.18,0);strich({x0:a,z0:b,x1,z1},[1.8,.2,.1],.18);stern(a,1.1,b,RO,.7,.1)}
 else if(k==='echo'){K('dash',{laut:.25*l,rate:1.35});blitz(a,.7,b,x1,.7,z1,.26,MA,.28,.3)}
 else if(k==='blitz'){K('zap'+Math.floor(Math.random()*3),{laut:.2*l,rate:zuf(.9,1.25),min:.05});blitz(a,.75,b,x1,.75,z1,.18,CY,.2,.28);leucht(x1,1,z1,CY,.8,.16)}
 else if(k==='spur')fernSp.push({x0:a,z0:b,x1,z1,t:1.4});
 else if(k==='einschlag'){K('zap0',{laut:.45*l,rate:.6});stern(a,.5,b,[.9,.7,1.8],1.6,.18);funken(a,.2,b,[.9,.7,1.8],8,6);blitz(a+zuf(-1,1),11,b-3,a,.1,b,.24,[.7,.5,1.6],.26,.5);ring(a,b,1.1,[.7,.5,1.6],.3)}
 else if(k==='einschlagR'){K('explosion',{laut:.24*l,rate:1.7,min:.05});feuer(a,b,.8)}
 else if(k==='schock'){K('welle',{laut:.35*l,rate:zuf(.95,1.1)});ring(a,b,x1||2.5,MA,.38)}
 else if(k==='basswelle'){K('welle',{laut:(x1?.6:.35)*l,rate:x1?.55:.7});ring(a,b,x1?6:3.5,LIL,.5)}
 else if(k==='messer'){K('messer',{laut:.5*l,rate:zuf(.93,1.08)});flach(3,a+Math.sin(x1),b+Math.cos(x1),.9,.12,WE,1.2,0,x1)}
 else if(k==='platteAn'){K('g_gewehr',{laut:.5*l,rate:.75});ring(a,b,1.6,[.3,.7,1.6],.35)}else if(k==='platteWeg'){K('glas',{laut:.5*l,rate:.8});funken(a,1.2,b,[.3,.7,1.6],14,4)}
 else if(k==='dorn'){ring(a,b,2.3,[.9,1.7,.4],.3);K('messer',{laut:.6*l,rate:.7});for(let i=0;i<14;i++){const w=i/14*TAU;TP.neu(a,1,b,Math.sin(w)*8,.4,Math.cos(w)*8,.25,[.9,1.7,.4],.10,0,0)}}
 else if(k==='schildW'){K('glas',{laut:.6*l});ring(a,b,2.4,[.6,1.2,1.8],.35)}else if(k==='kitHeil')ring(a,b,1.3,[.3,1.6,.6],.3);else if(k==='rettung')ring(a,b,4,[1.8,.3,.4],.5);
 else if(k==='tausch'){for(const[x,z]of[[a,b],[x1,z1]]){ring(x,z,1.8,CY,.35);leucht(x,1.2,z,CY,2,.3)}K('dash',{laut:.6*l,rate:1.3})}
 else if(k==='zweite'||k==='auf'||k==='zurueck'){K('kurzschluss',{laut:.5*l});ring(a,b,k==='zweite'?7:2.6,GR,.7);leucht(a,1,b,GR,3,.6)}
 else if(k==='unten'){K('tod',{laut:.5*l,rate:.8});ring(a,b,2.4,RO,.5)}else if(k==='geist'){for(let i=0;i<3;i++)fleck(a+zuf(-.5,.5),b+zuf(-.5,.5),1.3)}
 else if(k==='aua'){K('aua',{laut:.35*l,min:.15});ring(a,b,1.8,WE,.35);funken(a,.9,b,WE,10,5)}
 else if(k==='stufe'){ring(a,b,1.9,[.9,.5,1.8],.5);leucht(a,1.4,b,LIL,2.2,.5);K('stufe',{laut:.25*l,rate:1.3})}
 else if(k==='blendung'){K('bereit',{laut:.25*l,rate:1.6});ring(a,b,6.5,WE,.35);leucht(a,3,b,WE,1.6,.25)}else if(k==='perfekt'){stern(a,1,b,GE,2,.25);ring(a,b,3.2,GE,.4)}
 else if(k==='gekauft'){K('kauf',{laut:.35*l});leucht(a,1.5,b,GE,1.2,.3)}else if(k==='kippe'||k==='husten'){if(k==='husten')K('husten',{laut:.5*l,var:2,rate:zuf(.9,1.08)});rauch(a,1.3,b,5,1,[.55,.55,.6],1.4)}
 else if(k==='eisSp'){K('glas',{laut:.3*l,rate:1.2,min:.08});funken(a,1,b,[.7,1.2,1.7],10,5,3,.5)}else if(k==='laden')K('laden',{laut:.3*l,min:.2});void lau}
const paket_=(m,w,n,wi,pd)=>({...(m===s&&s.hu?.st&&!s.geist?{hd:Hu.packe(s.hu)}:{}),...(m===s&&s.hz&&koop.rolle!=='gast'?{hz:s.hz}:{}),...(m===s?{fx:fxPack(),pj:s.spl||s.art!=='zombie'?pjPack():[],kl:s.spl||s.art!=='zombie'&&s.art!=='duell'?klPack():''}:{}),ou:m===s?profil.ou:m.ou,tb:tb_(m),...(b=>b?{bk:b}:{})(bannerN('',m===s?{ich:1}:m)),...(m.ulN?{ul:m.ulN}:{}),...(m===s&&s.karten?{wl:1}:{}),...((m===s?s.lieg||s.sprung?.hecht:m.lieg||m.li)?{li:(m===s?s.rueck:m.li===2)?2:1,...(typeof m.lw==='number'?{lw:Math.round(m.lw/6.28319*64)&63}:{})}:{}),...(m===s&&s.huerde&&!s.huerde.bo||m!==s&&m.hu?{hu:(m===s?s.huerde.hp:m.hu===2)?2:1}:{}),...(m!==s&&m.em?{em:m.em}:{}),...(m.fa&&m.fa.art!=='aus'?{fa:See.packe(m.fa,m===s?s.h:m,s)}:{}),...(m===s&&typeof s.nj==='number'&&koop.rolle!=='gast'?{nj:+s.nj.toFixed(1)}:{}),...(m===s&&s.z?.fl!=null&&koop.rolle!=='gast'?{fl:+s.z.fl.toFixed(1)}:{}),...(m===s&&s.wx?{wx:s.wx}:{}),...(m===s&&s.sb?{sb:s.sb}:{}),...(m===s&&Kz.an(profil).length?{kx:Kz.an(profil)}:m!==s&&m.kx?{kx:m.kx}:{}),...(m===s&&s.fu?{fu:[...s.fu.slice(0,5),s.art==='zombie'?Ki.helf(s):1]}:m!==s&&m.fu?{fu:[...m.fu.slice(0,5),1]}:{}),...(s.d&&m.unten&&m.durch?{kf:m.durch}:{}),...(m===s&&s.pm?{pm:s.pm}:{}),f:[n,Wa.WL.indexOf(w.id),+Math.atan2(Math.sin(wi),Math.cos(wi)).toFixed(2),w.up||0,m===s?skinVon(w.id):m.skin||0,Mo.code(w),m===s?+(s.w.bo||0).toFixed(1):0,...(m===s?s.w.l:m.l||[]).filter(q=>q!==w).slice(0,2).map(q=>Wa.WL.indexOf(q.id)+1).concat([0,0]).slice(0,2),Azb.maske(w.auf),m===s?(s.w.lad>0?+s.w.ladG.toFixed(1):0):m.lad>0?+m.lad.toFixed(1):0,...(m===s?s.w.l:m.l||[]).filter(q=>q!==w).slice(0,2).flatMap(q=>[m===s?skinVon(q.id):q.sk??0,q.up||0]).concat([0,0,0,0]).slice(0,4)],pd:{s:koop.start,...pd}});
// PVP: Bots reisen klein, und vom Schaden nur, was sich gerade geaendert hat. Der Gast merkt sich den Rest
const pvPaket=(m,k)=>({name:m.name,lv:m.lv,pr:m.pr,h:[+m.x.toFixed(2),+m.z.toFixed(2),+m.vx.toFixed(1),+m.vz.toFixed(1),+Math.atan2(Math.sin(m.blick),Math.cos(m.blick)).toFixed(2),Math.max(0,Math.round(m.hp)),m.max,m.unten?1:0,m.sprung?1:0,0,0,0,0,0,0,Netz.uhr_()],f:[m.n,Wa.WL.indexOf(m.w.id),+Math.atan2(Math.sin(m.wi||0),Math.cos(m.wi||0)).toFixed(2),0,m.skin||0,Mo.code(m.w)],...(m.gLetzt?{gr:m.gLetzt}:{}),...(m.unten&&m.durch?{kf:m.durch}:{}),...(m.sb?{sb:m.sb}:{}),tb:[m.kills||0,Math.round(m.scha||0),0,m.tode||0,0],pd:{s:koop.start,...Object.fromEntries(Object.entries(m.pd).filter(([b])=>s.zeit-(s.pdT?.[k+b]??-9)<4))}});
function koopSchritt(dt){if(koop.rolle!=='gast'&&modus==='spiel')Bl.takt(s,dt,name0());if(modus==='spiel'&&!s.lern)Bl.selbst(s,dt,name0());if(s.koop.lokal){s.koop.mit={...s.bots};Bit.schritt(s);return}koopNetz(dt);if(s.bots&&s.art==='zombie'&&!s.pv){/* Das Netz kennt nur die Menschen. Fuer Bitten an der Tuer muessen die eigenen Bots mit in die Liste, sonst hoert keiner ihre Antwort */const nur=s.koop.mit;s.koop.mit={...nur,...s.bots};Bit.schritt(s);s.koop.mit=nur}else Bit.schritt(s);
 for(const k in s.koop.mit){const m=s.koop.mit[k];if(!m.bot)schuesse(m,k);if(!m.bot&&m.fx){const q=kumpel[k]??={ph:0,dr:m.blick,lauf:0},n=m.fx[0],l=m.fx.length-1;if(q.fx===undefined||n<q.fx)q.fx=n;if(n>q.fx){for(let i=Math.max(0,l-(n-q.fx));i<l;i++)try{fernFx(...m.fx[i+1])}catch{}q.fx=n;Ton.ort()}}if(!m.bot&&m.ul!==undefined){const q=kumpel[k]??={ph:0,dr:m.blick,lauf:0};q.ul??=m.ul;if(m.ul>q.ul){q.ul=m.ul;s.ereig.push({art:'kurzschluss',x:m.x,z:m.z,fremd:1})}}if(s.art==='zombie'&&!m.bot&&m.zw){const q=kumpel[k]??={ph:0,dr:m.blick,lauf:0};q.mo??=m.zw[4];if(m.zw[4]>q.mo){q.mo=m.zw[4];Mo.wirk(s,Mo.MK[m.zw[5]],m.zw[6],m.zw[7],'fern')}}if(s.art==='zombie'&&(!m.bot||s.koop.rolle==='gast')&&m.fu){const q=kumpel[k]??={ph:0,dr:m.blick,lauf:0};q.fu??=m.fu[0];if(m.fu[0]>q.fu){q.fu=m.fu[0];Ki.fern(s,m.fu,k)}}if(s.art==='zombie'&&!m.bot&&m.pu){const q=kumpel[k]??={ph:0,dr:m.blick,lauf:0};q.pu??=m.pu[0];if(m.pu[0]>q.pu){const n=Math.min(3,m.pu[0]-q.pu);q.pu=m.pu[0];for(let i=n;i>0;i--){const a=Wa.PU[m.pu[i]];if(a)Wa.wirkung(s,a,s.h.x,s.h.z,1)}}}if(s.art==='zombie'&&koop.rolle==='host'&&!m.bot){const q=kumpel[k]??={ph:0,dr:m.blick,lauf:0};if(m.zw){for(let i=0;i<K_.TUER.length;i++)if(m.zw[0]>>i&1)Wa.oeffne(s,i);if(m.zw[1])Wa.stromAn(s);if(m.mp){q.mpn??=0;if(m.mp[0]>q.mpn){q.mpn=m.mp[0];Auf.druecke(s,m.mp[1],k)}}q.kz??=m.zw[8]||0;while((m.zw[8]||0)>q.kz){q.kz++;Wa.kisteBenutzt(s)}q.dn??=m.zw[2];if(m.zw[2]>q.dn){q.dn=m.zw[2];Wa.dingFern(s,m.zw[3])}}if(m.rp){q.rp??={};for(const e in m.rp){const n=+m.rp[e]||0,v=q.rp[e]||0;if(n>v&&s.z.bretter[e]!==undefined){q.rp[e]=n;s.z.bretter[e]=Math.min(5,s.z.bretter[e]+Math.min(5,n-v))}}}}if(s.pv&&!m.bot&&m.pm){const q=kumpel[k]??={ph:0,dr:m.blick,lauf:0};q.pm??=m.pm[0];if(m.pm[0]>q.pm){q.pm=m.pm[0];const w=Mo.MK[m.pm[2]];if(w){if(m.pm[1]===s.ichId)Pv.schadenMir(s,1,k,w);else if(s.bots?.[m.pm[1]])Pv.botTreffer(s,s.bots[m.pm[1]],1,k,w)}}}if(s.d&&m.pd){const v=+m.pd[s.ichId]||0,a=s.bl[k]??0;if(v>a){s.bl[k]=v;Wa.pvpSchaden(s,Math.min(100,v-a),k)}for(const b in s.bots||{}){const w=+m.pd[b]||0,q=s.bl[k+b]??0;if(w>q){s.bl[k+b]=w;Wa.botTreffer(s,s.bots[b],Math.min(100,w-q),k)}}}}
 if(s.bots){const o={};for(const k in s.bots){const m=s.bots[k];s.koop.mit[k]=m;if(s.pv){o[k]=pvPaket(m,k);continue}o[k]={name:m.name,held:m.held,lv:m.lv,pr:m.pr,pk:pkZ(m.perk),ge:m.geld||0,...(s.spl?{sl:Bots_.stPack(m)}:{}),mz:m.mz,gr:m.gLetzt||null,...(m.sb?{sb:m.sb}:{}),...(m.hk?{hk:1}:{}),...(m.tj?{tj:m.tj}:{}),tb:tb_(m),h:[+m.x.toFixed(2),+m.z.toFixed(2),+m.vx.toFixed(1),+m.vz.toFixed(1),+Math.atan2(Math.sin(m.blick),Math.cos(m.blick)).toFixed(2),Math.max(0,Math.round(m.hp)),m.max,m.geist?2:m.unten?1:0,m.sprung?1:0,+(m.hilfe||0).toFixed(2),0,Math.ceil(m.blut||0),m.pz||0,0,0,Netz.uhr_()],...paket_(m,m.w,m.n,m.wi,m.pd)}}Netz.setzBots(o)}}
function koopNetz(dt){botTausch(dt);erbe();wahlGast();const w=Netz.lies(s,koop.summen,dt),gast=s.koop.rolle==='gast';Netz.takt_(s);if(gast){/* Korrekturen vom Gastgeber weich ueber mehrere Bilder verteilen */const q=1-Math.exp(-dt*9);for(const e of s.g)if(e.kx||e.kz){const a=e.kx*q,b=e.kz*q;e.x+=a;e.z+=b;e.kx-=a;e.kz-=b}}if(gast){if(w&&w!==koop.alt){koop.alt=w;koop.still=0;try{L.entpacke(s,w)}catch(e){/* kaputte oder boese Daten vom Gastgeber halten das Spiel nicht an */if(!koop.kap_){koop.kap_=1;console.warn(e)}}}else if(Netz.geworfen&&s.modus!=='tot'){s.raus_=1;s.modus='tot';s.warte=.5;s.ereig.push({art:'ende',x:s.h.x,z:s.h.z});sag('weg',W('Der Gastgeber hat dich rausgeworfen.','The host removed you.'),4)}else if((koop.still+=dt)>7&&s.modus!=='tot'&&(sag('wart',W('Verbindung hakt. Warte auf den Gastgeber …','Connection is lagging. Waiting for the host …'),4),koop.still>25)){s.modus='tot';s.warte=.5;s.ereig.push({art:'ende',x:s.h.x,z:s.h.z});sag('weg',W('Der Gastgeber ist weg.','The host has left.'),4)}
  const d={};let n=0;for(const e of s.g){const v=s.dmgOut[e.id];if(v&&n++<70)d[e.id]=Math.round(v*10)/10}Netz.sende(s,{d,...paket_(s,Wa.aktiv(s),s.w.n,s.w.wi,s.pd),...zp()})}
 else{for(const[e,n]of Netz.yieldSchaden.splice(0))if(e.hp>0){s.roh=1;L.schaden(s,e,n,'koop');s.roh=0}Netz.sende(s,{...paket_(s,Wa.aktiv(s),s.w.n,s.w.wi,s.pd),...zp()},()=>L.packe(s))}}
/* ---------- Bester Moment (Aufzeichnung in moment.js). bmQ = Wiederholung laeuft, bmZ = gerade wird der nachgestellte Stand gezeichnet */
let bmQ=null,bmW=0;
const bmText=b=>b.boss?W('Boss erledigt: ','Boss down: ')+(BO_NAME(b.ba)||''):b.n>=3?W(`${b.n} Zombies in ${Math.max(1,Math.round((b.t1-b.t0)*10)/10).toString().replace('.',Sp.lang==='de'?',':'.')} s`,`${b.n} zombies in ${Math.max(1,Math.round((b.t1-b.t0)*10)/10)} s`):b.eng?W('Knapp überlebt','Close call'):b.messer?W('Mit dem Messer','Knife work'):b.weit>13?W(`Weitschuss: ${Math.round(b.weit)} m`,`Long shot: ${Math.round(b.weit)} m`):b.n===2?W('Doppelschlag','Double kill'):W('Sauber getroffen','Clean kill');
const BO_NAME=k=>ZB_[k]?.n?W(...ZB_[k].n):'';
/* Kurz warten: Der letzte Treffer beendet oft die Runde, und sein Nachspiel gehoert in die Szene */
function bmStart(){if(s.lern||mess_||test_)return;bmW=1.4;setz_bmS(1)}
function bmLos(b){bmQ=Bm.spiele(b);bmQ.iy0=ISO()?IY:Math.PI/4;bmQ.dr=Math.random()<.5?-1:1;bmQ.lei=leichen.splice(0);bmQ.hdr=held.dr;bmWeg();const alt=s.zeit-b.r[0].t,L0=bmQ.lei.filter(l=>l.t>alt-.2);leichen.push(...L0);const e=$('bm');if(e.parentNode!==document.body)document.body.append(e);e.className='';e.hidden=false;$('bm').querySelector('small').textContent=W('Bester Moment','Best moment');e.querySelector('b').textContent=bmText(b);e.querySelector('em').textContent=document.body.classList.contains('steu')?W('A: überspringen','A: skip'):tast()?W('Leertaste: überspringen','Space to skip'):W('Tippen: überspringen','Tap to skip');e.querySelector('strong').textContent='';document.body.classList.add('bm');s.geh={x:0,z:0};void e.offsetWidth;requestAnimationFrame(()=>e.classList.add('an'));e.classList.add('an');K('dash',{laut:.5,rate:.5})}
function bmEnde(){if(!bmQ)return;leichen.length=0;leichen.push(...bmQ.lei);if(!bmQ.ende)held.dr=bmQ.hdr;bmQ=null;const e=$('bm');e.classList.remove('an','zu');document.body.classList.remove('bm');Ton.lupe(1);setTimeout(()=>{if(!bmQ)e.hidden=true},460);bmWeg()}
const bmWeg=()=>{TP.weg();TW.weg();lichter.length=0;ringe.length=0};
const bmAuf=()=>{bmZ=bmQ;bmZ.echtS=s;setz_s(bmQ.o)},bmZu=()=>{setz_s(bmZ.echtS);bmZ=null};
/* Fuer andere Dateien: Werte setzen, die hier wohnen */
const setz_bmW=v=>bmW=v;
export{FXK,PJ,bmAuf,bmEnde,bmLos,bmQ,bmStart,bmW,bmZ,bmZu,fernSp,fxMerk,koopSchritt,paket_,setz_bmW};
