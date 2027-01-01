// Bester Moment: Das Spiel schreibt die letzten Sekunden mit (20 Bilder je Sekunde: wer steht wo, was knallt). Aus jeder Runde bleibt die beste Szene uebrig.
// Nach der Runde wird sie aus einem nachgestellten Spielstand noch einmal gezeichnet, in Zeitlupe und mit eigener Kamera (spiel.js).
const HZ=20,LANG=6.5,FEN=1.7,F_=9,lerp=(a,b,t)=>a+(b-a)*t,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),wl=(a,b,t)=>a+Math.atan2(Math.sin(b-a),Math.cos(b-a))*t;
/* Nur was man sieht und hoert. Geld, Erfolge und Meldungen gehoeren nicht in die Wiederholung */
const NUR=new Set(['abzug','kugel','treffer','tod','explosionG','explosion','modKnall','grosseBombe','knall','schuss','sprung','messer','schlag','wurfG','laser','einschlag','schock','echo','splitter','krake','arm','greifHolt','gepackt','losgelassen','schrei','turmSchuss','kurzschluss','spawn','wunder','eisSp','funke','bossTot','teilFrei','stampf','feldS','drohneS','botWurf','platteWeg','hund']);
const B={r:[],e:[],t:0,best:null,k:[],z:0};
export const leer=()=>{B.r.length=B.e.length=B.k.length=0;B.best=null;B.z=0};
const wo=m=>[m.x,m.z,m.blick,m.vx||0,m.vz||0];
/* Jeden Rechenschritt rufen */
export function schreib(s,dt){if(s.art!=='zombie'||s.pv){return}B.t=s.zeit;if((B.z-=dt)>0)return;B.z=1/HZ;const g=s.g,D=new Float32Array(g.length*F_),R=new Array(g.length),Z=new Array(g.length);for(let i=0,o=0;i<g.length;i++,o+=F_){const e=g[i];R[i]=e;Z[i]=e.zust;D[o]=e.x;D[o+1]=e.z;D[o+2]=e.blick;D[o+3]=e.t;D[o+4]=e.hp;D[o+5]=e.treff||0;D[o+6]=e.vx||0;D[o+7]=e.vz||0;D[o+8]=e.alter}
 const w=s.w.l[s.w.i],mit={};for(const k in s.koop?.mit||{}){const m=s.koop.mit[k];mit[k]={m,p:wo(m),un:m.unten,ge:m.geist,sp:m.sprung,hd:m.hd,li:m.li,lw:m.lw,lie:m.lieg,wi:m.wi,zi:m.zielt_,fa:m.fa?{...m.fa}:null}}const u=s.hu;
 B.r.push({t:s.zeit,R,Z,D,h:{p:wo(s.h),hp:s.h.hp,max:s.h.max,pz:s.h.pz},w,wi:s.w.wi,zi:s.w.zielt,la:s.w.lad,sp:s.sprung?{...s.sprung}:null,un:s.unten,li:s.lieg,rue:s.rueck,lw:s.lw,hue:s.huerde?{...s.huerde}:null,ren:s.renn,fa:s.fa?{...s.fa}:null,mit,hu:u?.st?{...u,trag:null}:u,wu:s.wurf.map(q=>({...q})),sc:s.schuss.map(q=>({...q})),ge:s.gefahr.map(q=>({...q})),ri:s.ringe.map(q=>({...q})),boss:s.boss,wa:s.warte});
 while(B.r.length&&B.r[0].t<s.zeit-LANG)B.r.shift();while(B.e.length&&B.e[0].t<s.zeit-LANG)B.e.shift();const b=B.best;if(b&&!b.r&&s.zeit>=b.t1+.95)halte(b)}
const halte=b=>{const a=b.t0-1.05,z=b.t1+1;b.r=B.r.filter(q=>q.t>=a&&q.t<=z);b.e=B.e.filter(q=>q.t>=a&&q.t<=z);if(b.r.length<14){if(B.best===b)B.best=null}};
const GEW={boss:16,zfett:6,zpanzer:3,zschrei:3,zgreif:3,ztent:4};
export function ereignis(s,e){if(s.art!=='zombie'||s.pv||!NUR.has(e.art))return;B.e.push({t:s.zeit,e:{...e}});if(e.art!=='tod'||!e.ich)return;
 const d=Math.hypot(e.x-s.h.x,e.z-s.h.z),n=(GEW[e.g]||1)+(d>15?1.2:0)+(e.q==='messer'?1:0)+(s.h.hp<=1&&s.h.max>2?.8:0);B.k.push({t:s.zeit,n,g:e.g,d,q:e.q,hp:s.h.hp,x:e.x,z:e.z});while(B.k.length&&B.k[0].t<s.zeit-FEN)B.k.shift();
 const p=B.k.reduce((a,q)=>a+q.n,0)+B.k.length*.35;if(!B.best||p>B.best.p){B.best={p,n:B.k.length,t0:B.k[0].t,t1:s.zeit,k:[...B.k],boss:B.k.some(q=>q.g==='boss'),weit:Math.max(...B.k.map(q=>q.d)),eng:s.h.hp<=1&&s.h.max>2,messer:B.k.every(q=>q.q==='messer'),arm:s.w.l[s.w.i]?.id,ba:s.bossArt}}}
/* Runde vorbei: gibt die beste Szene heraus und faengt neu an */
export function nimm(){const b=B.best;if(b&&!b.r)halte(b);B.best=null;B.k.length=0;return b?.r?.length>=14?b:null}
/* Abspielen: q.t laeuft durch die Szene. Kurz vor dem ersten Treffer wird es langsam */
export function spiele(b){const a=b.r[0].t,z=b.r[b.r.length-1].t,f=b.t1-b.t0;return{b,t:a,a,z,e:0,um:new Map(),n:0,echt:0,lang:cl((f+.35)/2.8,.19,.45)}}
/* Normales Tempo, nur rund um jeden Treffer kurz Zeitlupe */
export function tempo(q){let a=9;for(const k of q.b.k){const v=k.t-q.t;a=Math.min(a,v>0?v/.16:-v/.30)}return lerp(.30,1,cl(a-.35,0,1)**1.5)}
/* Nur wirklich gute Szenen: Boss, mehrere auf einmal, weiter Schuss, Messerserie, knapp ueberlebt */
export const gut=b=>b.boss||b.n>=4||b.weit>16||b.messer&&b.n>=3||b.eng&&b.n>=2;
/* Spielstand zur Stelle q.t nachstellen. Alles Uebrige kommt vom echten Stand */
export function stell(q,s){const r=q.b.r;let i=r.length-2;while(i>0&&r[i].t>q.t)i--;const A=r[i],C=r[i+1],u=cl((q.t-A.t)/(C.t-A.t||1),0,1);
 const o=q.o??=Object.create(s,{});if(!q.da){q.da=1;Object.assign(o,{ereig:[],drops:[],kno:[],perlen:[],herzen:[],kippen:[],nah:null,gh:null,auftrag:null,geist:0,modus:'spiel',er:null,szl:null,nj:null,spot:null,ziel:{x:0,z:0},geh:{x:0,z:0},spuren:[],frage:null,kiste:null,letzterSprung:-9,rauch:0,combo:0,energie:0,gd:null})}
 const ort=(a,b,z)=>{z.x=lerp(a[0],b[0],u);z.z=lerp(a[1],b[1],u);z.blick=wl(a[2],b[2],u);z.vx=lerp(a[3],b[3],u);z.vz=lerp(a[4],b[4],u);return z};
 o.zeit=q.t;o.h=ort(A.h.p,C.h.p,Object.assign(q.h??={},{hp:A.h.hp,max:A.h.max,pz:A.h.pz,schutz:0}));o.w={...s.w,l:[A.w],i:0,wi:wl(A.wi,C.wi,u),zielt:A.zi,lad:A.la};o.sprung=A.sp;if(A.sp&&C.sp&&C.sp.t>A.sp.t)o.sprung={...A.sp,t:lerp(A.sp.t,C.sp.t,u)};o.unten=A.un;o.lieg=A.li;o.rueck=A.rue;o.lw=A.lw;o.huerde=A.hue&&C.hue&&C.hue.t>A.hue.t?{...A.hue,t:lerp(A.hue.t,C.hue.t,u)}:A.hue;o.renn=A.ren;o.fa=A.fa&&C.fa?{...A.fa,x:lerp(A.fa.x,C.fa.x,u),z:lerp(A.fa.z,C.fa.z,u)}:A.fa;o.wurf=A.wu;o.schuss=A.sc.map((p,i)=>C.sc[i]?{...p,x:lerp(p.x,C.sc[i].x,u),z:lerp(p.z,C.sc[i].z,u)}:p);o.gefahr=A.ge;o.ringe=A.ri;o.warte=A.wa;
 const mit={};for(const k in A.mit){const a=A.mit[k],c=C.mit[k]||a,m=q.um.get(k)||Object.create(a.m);q.um.set(k,m);ort(a.p,c.p,m);Object.assign(m,{unten:a.un,geist:a.ge,sprung:a.sp,hd:a.hd,li:a.li,lw:a.lw,lieg:a.lie,wi:a.wi,zielt_:a.zi,fa:a.fa,sb:null,auf:0});mit[k]=m}o.koop=Object.assign(Object.create(s.koop||{}),{mit,lokal:true});o.bots={};if(A.hu?.st&&C.hu?.st){o.hu={...A.hu,x:lerp(A.hu.x,C.hu.x,u),z:lerp(A.hu.z,C.hu.z,u),blick:wl(A.hu.blick,C.hu.blick,u)}}else o.hu=A.hu;
 const g=[];o.boss=null;for(let k=0;k<A.R.length;k++){const e=A.R[k],a=k*F_,D=A.D;if(D[a+4]<=0)continue;let j=C.R[k]===e?k:C.R.indexOf(e);const E=C.D,c=j*F_,m=q.um.get(e)||Object.create(e);q.um.set(e,m);const f=(n)=>j<0?D[a+n]:lerp(D[a+n],E[c+n],u);m.x=f(0);m.z=f(1);m.blick=j<0?D[a+2]:wl(D[a+2],E[c+2],u);m.zust=A.Z[k];m.t=j<0||C.Z[j]!==A.Z[k]?D[a+3]:f(3);m.hp=Math.max(.01,D[a+4]);m.treff=D[a+5];m.vx=f(6);m.vz=f(7);m.alter=D[a+8];g.push(m);if(e===A.boss)o.boss=m}o.g=g;
 /* Ereignisse bis hierher */const E_=q.b.e;while(q.e<E_.length&&E_[q.e].t<=q.t){const e=E_[q.e++].e;if(e.art==='tod'){const k=g.findIndex(m=>m.id===e.id);if(k>=0)g.splice(k,1);if(e.ich&&q.t>=q.b.t0-.01)q.n++}if(e.art!=='hund'||e.k==='biss'||e.k==='bellt')o.ereig.push({...e})}return o}
