// Ueberleben: Bild, Anzeige, Funk. Regeln in welt.js, Texte in welttext.js
import*as We from'./welt.js?v=0a330d88';import*as Da from'./damm.js?v=0a330d88';import{BAU,KAP,V}from'./welttext.js?v=0a330d88';
import*as T from'./lib/three.module.min.js';import*as K_ from'./karte.js?v=0a330d88';import*as Pad from'./pad.js?v=0a330d88';
import{$,GE,GR,K,TP,W,leucht,modus,profil,ring,ruf,s,sag,sichern,zeit,zuf}from'./spiel.js?v=0a330d88';
import{schein}from'./raumbild.js?v=0a330d88';import{flach,strahl}from'./effekte.js?v=0a330d88';import{netz,welFilm}from'./dammbild.js?v=0a330d88';import{fern}from'./garderobe.js?v=0a330d88';
const w_=t=>W(...t.split('|')),box=(w,h,d,x,y,z,ry=0)=>new T.BoxGeometry(w,h,d).rotateY(ry).translate(x,y,z),CY=[.3,1.3,1.7],FV=[[1.7,1.1,.4],[1.2,1.3,1.5],[.4,1.6,.8],[1.7,.5,.2],[1.6,1.3,.3]];
const hex=h=>[1,3,5].map(i=>Math.pow(parseInt(h.slice(i,i+2),16)/255,2.2)*1.7);
let kist=null,bank=null,tagL=0,nr='';const M=new T.Matrix4(),Q=new T.Quaternion(),E_=new T.Euler(),P=new T.Vector3(),S1=new T.Vector3(1,1,1),S0=new T.Vector3(1.0,.45,1.0);
function bau(){const h=[.20,.12,.06],d=[.05,.05,.055],g=[.28,.20,.05],b=[.09,.11,.12],r=[.32,.05,.04];
 kist=netz([[box(.92,.52,.62,0,.28,0),h],[box(.98,.09,.68,0,.56,0),h],[box(.09,.56,.66,-.30,.29,0),d],[box(.09,.56,.66,.30,.29,0),d],[box(.16,.14,.04,0,.46,.34),g],[box(.5,.05,.3,.05,.63,0,.3),b]],0,0,180);
 bank=netz([[box(1.5,.09,.72,0,.92,0),h],[box(.1,.9,.1,-.66,.45,.26),d],[box(.1,.9,.1,.66,.45,.26),d],[box(.1,.9,.1,-.66,.45,-.26),d],[box(.1,.9,.1,.66,.45,-.26),d],[box(1.4,.06,.6,0,.30,0),h],[box(.42,.24,.30,-.40,1.08,-.05),r],[box(.30,.16,.24,.15,1.04,.05,.5),b],[box(.05,.05,.5,.50,.99,0,.7),g],[box(1.5,.8,.06,0,1.5,-.34),b],[box(.5,.05,.02,-.3,1.6,-.30),g],[box(.05,.42,.02,.25,1.5,-.30),g]],0,0,6)}
/* Wohin zeigt ein Stueck an der Wand? Zur Raummitte */const dreh=q=>{const r=K_.RAUM[q.r],l=q.x-r.x0,R=r.x1-q.x,o=q.z-r.z0,u=r.z1-q.z,m=Math.min(l,R,o,u);return m===o?0:m===u?Math.PI:m===l?Math.PI/2:-Math.PI/2};
export const himmel=()=>tagL;
export function weltBild(dt){const an=!!s?.we&&modus!=='start';if(!an){if(kist)kist.visible=bank.visible=false;tagL=0;const e=$('dwelt');if(e&&!e.hidden)e.hidden=true;return}
 if(!kist)bau();const we=s.we,D=s.db,h=s.h,bauT=D.ph==='bau',ziel=!bauT?0:Math.min(1,Math.max(0,(D.t-12)/26))*(we.tag>1||we.weiter?1:1);tagL+=(ziel-tagL)*Math.min(1,dt*(nr===K_.NR+we.tag?1.2:.5));nr=K_.NR+we.tag;
 let n=0;we.o.beute.forEach((q,i)=>{const d=Math.hypot(q.x-h.x,q.z-h.z);if(d>24)return;const auf=we.auf.includes(i);E_.set(0,dreh(q),0);M.compose(P.set(q.x,0,q.z),Q.setFromEuler(E_),auf?S0:S1);kist.setMatrixAt(n++,M);if(!auf&&d<13){schein(q.x,q.z,1.7,GE,.28+.12*Math.sin(zeit*3+i));if(d<8&&Math.random()<dt*2)TP.neu(q.x+zuf(-.3,.3),.7,q.z+zuf(-.2,.2),0,zuf(.3,.7),0,.9,[1.6,1.2,.4],.06,1,-.1)}});kist.count=n;kist.visible=n>0;kist.instanceMatrix.needsUpdate=true;
 let m=0;we.o.mod.forEach((q,i)=>{const d=Math.hypot(q.x-h.x,q.z-h.z);if(d>26)return;E_.set(0,dreh(q),0);M.compose(P.set(q.x,0,q.z),Q.setFromEuler(E_),i===5?S0:S1);bank.setMatrixAt(m++,M);const f=i<5?hex(BAU[i].f):[.5,.7,1.6],k=i<5&&we.b[i]<3&&We.kannBau(we,i);schein(q.x,q.z,2.4,f,k?.75+.2*Math.sin(zeit*4):.35);if(k)strahl(q.x,3.4,q.z,q.x,1.7,q.z,.06,.3,f,.7)});bank.count=m;bank.visible=m>0;bank.instanceMatrix.needsUpdate=true;
 /* Ziel: Saeule aus Licht, weithin sichtbar */const S=We.schritt_(s);for(const q of We.ziele(s))if(q!==s.boss&&S[0]!=='ein'){const d=Math.hypot(q.x-h.x,q.z-h.z);if(d>26)continue;strahl(q.x,S[0]==='such'?4:9,q.z,q.x,0,q.z,.10,.55,GE,.6);schein(q.x,q.z,S[0]==='such'?2.2:4,GE,.5+.2*Math.sin(zeit*4));if(S[0]==='such')flach(7,q.x,q.z,.9,.9,GE,.8)}
 if(S?.[0]==='ein')for(const q of We.ziele(s))if(Math.hypot(q.x-h.x,q.z-h.z)<26)strahl(q.x,9,q.z,q.x,1.5,q.z,.10,.5,CY,.7);
 if(S?.[0]==='halt'){const r=K_.RAUM[We.raumNr(S[1])];if(r&&K_.raumVon(h.x,h.z)>=0)for(const[x,z]of[[r.x0+.5,r.z0+.5],[r.x1-.5,r.z0+.5],[r.x0+.5,r.z1-.5],[r.x1-.5,r.z1-.5]])strahl(x,5,z,x,0,z,.06,.4,GE,.5)}
 anzeige()}
let sig='';
const schrittText=()=>{const S=We.schritt_(s),we=s.we;if(!S)return W('Freies Überleben: Bau aus, such, halte durch','Free survival: build, search, hold on');const[a,,n]=S,t=w_(S[3]);return a==='such'?t+` ${we.p.filter(q=>q.f>=1).length}/${we.p.length||n}`:a==='halt'?t+` ${Math.max(0,Math.ceil(we.t))} s`:a==='jagd'?t+` ${Math.min(n,we.n)}/${n}`:t};
function anzeige(){const we=s.we;let e=$('dwelt');if(!e){e=document.createElement('div');e.id='dwelt';$('damm').append(e)}if(e.hidden)e.hidden=false;const z=We.ziele(s),S=We.schritt_(s),d=z.length&&S?.[0]!=='bau'?Math.round(Math.min(...z.map(q=>Math.hypot(q.x-s.h.x,q.z-s.h.z)))):0,v=[we.kap,we.st,schrittText(),d>3?d:0,we.v,we.hung,W(0,1)].join('|');if(v===sig)return;sig=v;
 e.innerHTML=`<p><em>${we.kap<KAP.length?W('Kapitel ','Chapter ')+(we.kap+1)+': '+w_(KAP[we.kap].n):W('Nach dem Ende','After the End')}</em></p><b>${schrittText()}${d>3?` <i>${d} m</i>`:''}</b><small>${V.map((t,i)=>`<span class="v${i}${i===0&&we.hung?' leer':''}">${w_(t)} <u>${we.v[i]}</u></span>`).join('')}</small>`}
/* Kaufknopf */
export const name=q=>{const i=q.i-100;return i>=40?W('Kiste','Crate'):i===30?W('Feldbett','Camp bed'):i>=20?w_(BAU[i-20].n)+W(', Stufe ',', level ')+(s.we.b[i-20]+1):w_(We.schritt_(s)?.[4]||'Fundstück|Item')};
export const text=q=>{const i=q.i-120;return i>=0&&i<5?w_(BAU[i].t):q.i===130?W('Die Nacht kommt sofort','Night falls right away'):''};
export const knopf=q=>{const i=q.i-120;if(i>=0&&i<5){const k=BAU[i].k[s.we.b[i]]||[];return k.map((n,j)=>n?`${w_(V[j])} ${Math.min(n,s.we.v[j])}/${n}`:'').filter(Boolean).join(' · ')}return q.i===130?W('Schlafen','Sleep'):q.i>=140?W('Durchsuchen','Search'):W('Nehmen','Take')};
export const zeichen=()=>s.we.b.join('')+s.we.v.join('.');
/* ---------- Ereignisse */
let filmN=-1;const merken=o=>{try{profil.wes=o;(profil.wtz??={}).we=Date.now();sichern()}catch{}};
export const stand=()=>{try{const o=JSON.parse(profil.wes||'null');return o?.v===1?o:null}catch{return null}};
export function weltEreignis(e){const k=e.k,h=s.h,we=s.we;if(!we)return;
 if(k==='sichern'){if(s.koop?.rolle!=='gast'&&!s.unten){merken(We.speicher(s));sag('wes'+we.tag+we.kap+we.st,W('Spielstand gesichert','Progress saved'),1.6)}return}
 if(k==='schritt'){if(e.neu&&we.kap<KAP.length&&filmN!==s.saat*100+we.kap){filmN=s.saat*100+we.kap;const q=KAP[we.kap],ti=W('Kapitel ','Chapter ')+(we.kap+1)+': '+w_(q.n);setTimeout(()=>modus==='spiel'&&s.we&&welFilm(q.x,ti),we.neu&&!we.kap?300:1700)}else{const S=We.schritt_(s);if(S)setTimeout(()=>modus==='spiel'&&s.we&&ruf(W('Neues Ziel','New objective'),h.x,h.z-3,'g',w_(S[3])),900);else if(we.weiter!==2){we.weiter=2;ruf(W('Freies Überleben','Free survival'),h.x,h.z-3,'g')}}}
 if(k==='geschafft'){K('bereit',{laut:.8});ring(h.x,h.z,2.4,GR,.5);leucht(h.x,1.4,h.z,GR,2,.5);Pad.rumms(.3,120)}
 if(k==='kapitel'){K('sieg',{laut:.7});ruf(W('Kapitel geschafft','Chapter complete'),h.x,h.z-3,'g',W('Vorräte für die Basis: 2 Essen, 4 Teile, 1 Medizin','Supplies for the base: 2 food, 4 parts, 1 medicine'))}
 if(k==='abend'){K('alarm',{laut:.5,rate:.8});ruf(W('Es wird dunkel','Night is falling'),h.x,h.z-3,'g',W('Sucht euch einen Platz, den ihr halten könnt','Find a place you can hold'))}
 if(k==='morgen'){K('sieg',{laut:.5,rate:1.1});ruf(W('Tag ','Day ')+we.tag,h.x,h.z-3,'g',we.hung?W('Kein Essen mehr: Ihr heilt nicht von selbst','Out of food: you do not heal on your own'):W('Ihr habt die Nacht überlebt','You survived the night'))}
 if(k==='schlaf'){K('klick',{laut:.6,rate:.6});ruf(W('Du machst die Augen zu','You close your eyes'),h.x,h.z-3,'g')}
 if(k==='tanken'){K('kauf',{laut:.5});ruf(W('Nachgetankt','Refueled'),h.x,h.z-2,'g',W('1 Benzin aus dem Vorrat','1 fuel from your supplies'))}
 if(k==='gebaut'){K('evo',{laut:.9});ring(e.x,e.z,3,GE,.6);leucht(e.x,1.5,e.z,GE,2.4,.6);ruf(w_(BAU[e.n].n)+W(' verbessert',' upgraded'),h.x,h.z-3,'g',w_(BAU[e.n].t))}
 if(k==='fund'){const f=fern(e);K('tuer',{laut:.5*f,rate:1.5});K('kauf',{laut:.5*f});ring(e.x,e.z,1.3,FV[e.v],.4);if(f>.25)ruf(e.v===4?W('Munition und Ausrüstung','Ammo and gear'):'+'+e.n+' '+w_(V[e.v]),e.x,e.z-1,'g')}}
