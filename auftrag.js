// Missionen im Zombie-Modus. Der Gastgeber rechnet, die anderen sehen Punkte, Fortschritt und Ziel.
import{E,spieler}from'./logik.js?v=2972f698';
import*as K from'./karte.js?v=2972f698';
import*as Wa from'./waffen.js?v=2972f698';import*as We from'./welt.js?v=2972f698';import*as Geh from'./geheim.js?v=2972f698';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
// t Zeit, team = erst ab so vielen Leuten, pf = taugt als Pflichtmission
export const MIS={zhalten:{t:70},zschutz:{t:42},zrepa:{t:115,pf:1},zgen:{t:120,pf:1},zsammel:{t:80,pf:1},zjagd:{t:45},zliefer:{t:95,pf:1},zsperr:{t:60,pf:1},zboeller:{t:60},zmesser:{t:55},zbrett:{t:70},zsauber:{t:75},zlauf:{t:55},zkarre:{t:95,pf:1},
 kdoppel:{t:60,team:2,pf:1},kalle:{t:60,team:2,pf:1},kteil:{t:75,team:2},kschwer:{t:95,team:2,pf:1},kkreis:{t:70,team:2},kkette:{t:60,team:2}};
// Diese Missionen bedient man: davorstellen und druecken
export const DRUCK=new Set(['zod','zrepa','kdoppel','zlauf','zgen','zsammel','zhalten']);
// Missionen mit Teilen zum Suchen und Tragen. In A.p stehen erst die Ziele, dann die Teile: k=1 Teil, w = wer es traegt
export const TRAG=new Set(['zrepa','zgen','zod']);
// Der Overdrive wird wie der Generator gebaut: Teile holen, einsetzen, starten, das Hochfahren verteidigen
export const wieGen=a=>a==='zgen'||a==='zod';
export const traegt=(A,id)=>A&&TRAG.has(A.art)?A.p.findIndex(q=>q.k&&q.w===id&&q.f<1):-1;
// Was kann diese Person an Punkt i tun? '' = nichts, 'leer' = ihr fehlt das Teil dafuer
export function verb(A,i,id){const q=A?.p[i];if(!q)return'';const t=traegt(A,id)>=0;
 switch(A.art){case'zrepa':case'zod':case'zgen':if(q.k)return q.f<1&&!q.w&&!t&&q.k!==3?'nimm':'';if(A.art==='zrepa')return q.f>=1?'':t?'einbau':'leer';return A.n<A.z-1?t?'tank':'leer':A.n===A.z-1?'start':'';
 case'zsammel':return q.k||q.f>=1?'':A.p.every(o=>!o.k||o.f>=1)?'einbau':'leer';
 case'zhalten':return A.n<1?'hebel':'';case'zlauf':return i===A.n&&q.f<1?'hebel':'';case'kdoppel':return'hebel'}return''}
// Welche Punkte sind fuer diese Person gerade dran?
export function punkte(A,id){if(TRAG.has(A.art)){if(wieGen(A.art)&&A.n>=A.z-1)return[A.p[0]];const t=traegt(A,id)>=0;return A.p.filter(q=>t?!q.k&&(q.f<1||wieGen(A.art)):q.k&&q.f<1&&!q.w)}
 if(A.art==='zsammel'){const l=A.p.filter(q=>q.k&&q.f<1);return l.length?l:A.p.filter(q=>!q.k&&q.f<1)}return null}
const fest=(s,arten,n,ab,min=0,max=60)=>{const da=K.MISO.filter(o=>arten.includes(o.art)&&s.z.da.has(o.r)),l=da.map(o=>[s.rnd(),o]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]).filter(o=>{const d=hyp(o.sx-s.h.x,o.sz-s.h.z);return d>=min&&d<=max});for(const k of[1,.7,.45]){const p=[];for(const o of l)if(p.length<n&&p.every(q=>hyp(q.x-o.sx,q.z-o.sz)>ab*k))p.push({x:o.sx,z:o.sz,f:0});if(p.length>=n)return p}return null};
export function druecke(s,i,id=s.ichId||'host'){if(i>=We.NR)return We.druecke(s,i,id);if(i>=Geh.NR){Geh.druecke(s,i-Geh.NR);return true}const A=s.auftrag,q=A?.p[i],v=verb(A,i,id);if(!v||v==='leer')return false;
 if(v==='nimm'){q.w=id;q.k=1}else if(v==='einbau'||v==='tank'){const t=A.p[traegt(A,id)];if(t){t.f=1;t.w='';t.x=q.x;t.z=q.z}if(v==='einbau')q.f=1;if(A.art!=='zsammel')A.n++}else if(v==='start'){A.n=A.z;A.t=Math.max(A.t,26)}
 else if(A.art==='kdoppel')q.t=5;else if(A.art==='zhalten'){A.n=1;A.t=Math.max(A.t,30)}else{q.f=1;A.n++}
 A.los=1;E(s,'drueck',{x:q.x,z:q.z,a:A.art,f:q.f,v});if(q.f>=1&&!q.k)E(s,'punkt',{x:q.x,z:q.z});return true}
const RAD={zod:3.6,zgen:3.4,zhalten:2.8,kteil:2.8,zsperr:3.6,kkreis:3.2,zkarre:2.3,kschwer:2.3};
export const radius=a=>RAD[a]||1.4;
// Zonen sehen jedes Mal anders aus: [Form k Kreis / r Rechteck, halbe Breite, halbe Tiefe, Art '' fest / 'w' wandert / 's' zieht sich zusammen, Ausgangsmass]
const ZONE_=new Set(['zhalten','zsperr','zgen','zod','kteil','zschutz','kkreis']);
export const inZone=(A,m,q=A.p[0],plus=0)=>{const z=A.zo,dx=Math.abs(m.x-q.x),dz=Math.abs(m.z-q.z);if(!z)return hyp(dx,dz)<radius(A.art)+plus;return z[0]==='r'?dx<z[1]+plus&&dz<z[2]+plus:hyp(dx,dz)<z[1]+plus};
function zone(s,A){if(!ZONE_.has(A.art)||!A.p[0])return;const q=A.p[0],R=K.RAUM[K.raumVon(q.x,q.z)],n=leute(s).length,frei=A.art==='zsperr',W=R?R.x1-R.x0:10,D=R?R.z1-R.z0:10,x=s.rnd();let f='k',a=2.3+s.rnd()*2.1+Math.min(.6,(n-1)*.2),b=a,m='';
 if(A.art==='kkreis'){a=b=2.7+s.rnd()*1.3}else if(A.art==='kteil'){a=b=2.2+s.rnd()*1.3}else if(x<.5&&R){f='r';const gr=frei||s.rnd()<.35;a=Math.min(W/2-.7,gr?3.2+s.rnd()*2.4:1.8+s.rnd()*2.2);b=Math.min(D/2-.7,gr?2.4+s.rnd()*2:1.6+s.rnd()*2);if(a*b<3.6){a=Math.max(a,2);b=Math.max(b,1.8)}q.zx=q.x;if(frei){q.x=clamp(q.x,R.x0+a+.6,R.x1-a-.6);q.z=clamp(q.z,R.z0+b+.6,R.z1-b-.6)}}
 if(frei){const y=s.rnd();m=y<.33?'w':y<.62?'s':'';if(m==='s'){a*=1.25;b*=1.25}if(m==='w'&&f==='r'){f='k';a=b=3.1}}else if((A.art==='zhalten'||wieGen(A.art))&&s.rnd()<.35){m='s';a*=1.15;b*=1.15}
 A.zo=[f,+a.toFixed(2),+b.toFixed(2),m];A.z0=[a,b]}
// Beim Verteidigen kommen zusaetzliche Zombies. Sie gehoeren zur Mission, tragen ihre Farbe und zaehlen nicht zur Runde
const kampfZeit=A=>A.art==='zhalten'?A.n>0:wieGen(A.art)?A.n>=A.z:A.art==='zsperr'||A.art==='zschutz'||A.art==='kteil'&&A.p.some(q=>q.f>0)||A.art==='kkreis'&&A.n>0||(A.art==='zkarre'||A.art==='kschwer')&&A.p[0].f>=1;
function zusatz(s,A,dt){if(!kampfZeit(A))return;const n=leute(s).length,r=s.z.runde;if((A.xT=(A.xT??1.2)-dt)>0)return;A.xT=Math.max(.9,3.1-r*.07-n*.2)*(.7+s.rnd()*.6);if(s.g.length>=30||s.g.filter(e=>e.mi).length>=3+n*2+Math.min(4,r>>2))return;const e=Wa.zNeu(s,r>3&&s.rnd()<.18?'zkrabb':'zombie');e.mi=1;if(s.rnd()<.4)e.eil=s.zeit+8}
export const pflichtRunde=r=>r>=4&&r%5===4;
const leute=s=>[...(s.unten?[]:[s.h]),...(s.koop?Object.values(s.koop.mit).filter(m=>!m.unten):[])];
const orte=(s,n,ab,min=4,max=30)=>{const p=[];for(let i=0;i<n;i++){let q,b=null,g=-1;for(let v=0;v<14;v++){q=K.ort(s,min,max,.7);const d=p.length?Math.min(...p.map(o=>hyp(o.x-q[0],o.z-q[1]))):99;if(d>ab){b=q;break}if(d>g){g=d;b=q}}p.push({x:b[0],z:b[1],f:0})}return p};
// Teile liegen nicht mitten im Raum: Sie stecken in Werkzeugkisten an der Wand (k=2) oder ein Zombie schleppt sie mit sich herum (k=3). k=1 = liegt frei, weil jemand es verloren hat
export const wandDr=(s,x,z)=>{let b=9,w=0;for(let i=0;i<4;i++){const a=i*Math.PI/2,L=Wa.frei_(s,x,z,a,4)[0]+(i<2?.5:0);/* lieber an die hinteren Waende: vorn verdeckt die Mauer die Kiste */if(L<b){b=L;w=a}}return[w,b]};
function kisten(s,n,ab,min,max){const l=[],p=[],h=s.h;/* Alle freien Stellen an den hinteren Waenden der offenen Raeume sammeln. Erst mit viel Abstand zu Tueren, Fenstern und Automaten, wenn das nicht reicht mit weniger */
 for(const k of[1,.72,.55]){l.length=0;const gut=(x,z)=>K.TUER.every(t=>hyp(t.x-x,t.z-z)>2.5*k)&&K.STATION.every(q=>hyp(q.x-x,q.z-z)>2.2*k)&&K.EIN.every(e=>hyp(e.x-x,e.z-z)>2*k)&&(K.MISO||[]).every(o=>hyp(o.x-x,o.z-z)>1.6*k);
  for(const i of s.z.da){const r=K.RAUM[i];if(!r||r.treppe)continue;for(const v of[0,1])for(let a=1.1;a<(v?r.z1-r.z0:r.x1-r.x0)-1;a+=.5){const x0=v?r.x0+1.3:r.x0+a,z0=v?r.z0+a:r.z0+1.3,[w,L]=wandDr(s,x0,z0);if(L>3)continue;const x=x0+Math.sin(w)*(L-.95),z=z0+Math.cos(w)*(L-.95);if(K.raumVon(x,z)!==i||!K.frei(s,x,z)||!gut(x+Math.sin(w)*.6,z+Math.cos(w)*.6))continue;const d=hyp(x-h.x,z-h.z);if(d<=max)l.push([x,z,s.rnd()*3+(d<min?4:0)])}}
  if(l.length>=n*3)break}
 for(let i=0;i<n;i++){let b=null,g=-1e9;for(const q of l){const d=p.length?Math.min(...p.map(o=>hyp(o.x-q[0],o.z-q[1]))):ab;if(d<2.6)continue;const v=Math.min(d,ab)-q[2];if(v>g){g=v;b=q}}p.push(b?{x:b[0],z:b[1],f:0,k:2,w:''}:{...orte(s,1,0,min,max)[0],k:1,w:''})}return p}
// Einer der Zombies hat sich ein Teil geschnappt
const schlepper=(s,A,ab=1)=>{const l=A.p.filter(q=>q.k===2);if(l.length>1&&s.z.runde>=ab){const q=l[l.length-1];q.k=3;q.e=0}};
function traegerZ(s,A){for(const q of A.p)if(q.k===3&&!q.w&&q.f<1){let e=q.e&&s.g.find(e=>e.id===q.e&&e.hp>0);if(!e&&!q.e){e=Wa.zNeu(s,'zombie');if(!e){q.k=1;continue}e.mi=1;e.hp=e.max=Math.round(e.hp*2.4);q.e=e.id}if(!e){/* gefallen: Das Teil liegt da, wo er lag */q.k=1;const[x,z]=K.frei(s,q.x,q.z)&&K.raumVon(q.x,q.z)>=0?[q.x,q.z]:K.nahe(s,q.x,q.z,s.h);q.x=x;q.z=z;E(s,'teilFrei',{x,z})}else{q.x=e.x;q.z=e.z}}}
// Eigene Zaehler (Messer, Sprengstoff, Bretter, Treffer): jeder meldet seine Summe, der Gastgeber addiert
const summe=(s,i)=>(s.mz?.[i]||0)+Object.values(s.koop?.mit||{}).reduce((a,m)=>a+(m.mz?.[i]||0),0);
export function starte(s,art,pf=0){const M=MIS[art]||{t:99},n=leute(s).length,A={art,t:M.t,d:M.t,p:[],id:0,n:0,z:0,pf:pf?1:0};
 if(art==='zod'){const q=K.STATION.find(q=>q.art==='verst'),R=K.RAUM[q.r],dx=(R.x0+R.x1)/2-q.x,dz=(R.z0+R.z1)/2-q.z,a=Math.abs(dx)/(R.x1-R.x0)>Math.abs(dz)/(R.z1-R.z0)?[Math.sign(dx)*1.45,0]:[0,Math.sign(dz)*1.45],[x,z]=K.frei(s,q.x+a[0],q.z+a[1])?[q.x+a[0],q.z+a[1]]:K.nahe(s,q.x+a[0],q.z+a[1],q);A.z=4;A.t=A.d=99;A.p=[{x,z,f:0},...kisten(s,3,9,6,60)];schlepper(s,A)}
 if(art==='zhalten'){const p=fest(s,['hebel'],1,0,4,40)||fest(s,['hebel'],1,0);A.p=p||orte(s,1,0);if(!p)A.n=1}if(art==='zsperr'||art==='kkreis')A.p=orte(s,1,0);if(art==='zschutz'){A.p=orte(s,1,0);A.p[0].f=1}
 if(art==='zsammel'){A.p=kisten(s,3,6,4,30);const b=fest(s,['sicher'],1,0);if(b)A.p.push(b[0])}
 if(art==='zgen'){const g=orte(s,1,0,3,20)[0],m=n>1?3:2;A.z=m+1;A.p=[g,...kisten(s,m,7,6,60)];schlepper(s,A,3)}
 if(art==='zrepa'){const p=fest(s,['sicher'],n>1?3:2,4)||fest(s,['sicher'],1,0);if(!p)return starte(s,'zgen',pf);A.z=p.length;A.p=[...p,...kisten(s,p.length,7,6,60)];schlepper(s,A,3)}
 if(art==='zlauf'){const L=0,p=L?null:fest(s,['hebel','sicher'],6,4)||fest(s,['hebel','sicher'],4,3.4);if(!p)return starte(s,'zsammel',pf);A.p=p;A.z=p.length}
 if(art==='zliefer'||art==='zkarre'||art==='kschwer'){// Der Weg soll sich lohnen: aus vielen Plaetzen den nehmen, der am besten passt
  let z=null;if(art==='kschwer'){const l=K.EIN.map((e,i)=>[e,i]).filter(([e,i])=>(e.art==='fenster'||e.art==='loch')&&!K.durch(s,i)&&s.z.da.has(e.r)&&!Wa.zuF(s,i));const alle=K.EIN.filter((e,i)=>s.z.da.has(e.r)&&!Wa.zuF(s,i)).length;if(l.length<2||alle<4)return starte(s,'zkarre',pf);const[e,i]=l[Math.floor(s.rnd()*l.length)];z={x:e.x+e.nx*1.1,z:e.z+e.nz*1.1,f:0};A.ein=i}else z=orte(s,1,0,6,60)[0];
  const F=K.feld(s,[z]),want=art==='zliefer'?34:art==='zkarre'?26:24;let l=null,g=1e9;for(let v=0;v<40;v++){const q=orte(s,1,0,2,60)[0],f=F[K.zelle(q.x,q.z)];if(f<900&&Math.abs(f-want)<g){g=Math.abs(f-want);l=q}}A.p=[l||orte(s,1,0,4,18)[0],z];if(art==='zliefer')A.z=clamp(Math.round(48/Math.max(8,F[K.zelle(A.p[0].x,A.p[0].z)])),1,4)}
 if(art==='zsperr')A.z=8+3*n;if(art==='zboeller'){A.z=5+2*n;s.eq.gran=Math.min(6,s.eq.gran+3);for(const k in s.bots||{})s.bots[k].gran=3}if(art==='zmesser')A.z=4+2*n;if(art==='zbrett')A.z=6+4*n;if(art==='zsauber')A.z=20;if(art==='kkreis')A.z=24;
 if(art==='kdoppel'){const p=fest(s,['hebel'],2,6,0,22)||fest(s,['hebel'],2,5);if(!p)return starte(s,pf?'zsammel':'zhalten',pf);A.p=p}if(art==='kteil')A.p=orte(s,2,7,3,17);if(art==='kalle'){const p=fest(s,['druck'],Math.max(2,n),3,0,20)||fest(s,['druck'],Math.max(2,n),3);if(!p)return starte(s,pf?'zsammel':'zhalten',pf);A.p=p}
 if(art==='kkette'){let ok=false;for(let v=0;v<60&&!ok;v++){const l=K.MISO.filter(o=>o.art!=='druck'&&s.z.da.has(o.r)),w1=l[Math.floor(s.rnd()*l.length)],w2=l[Math.floor(s.rnd()*l.length)];if(!w1||w1===w2)continue;const p=[w1,w2].map(o=>({x:o.sx,z:o.sz,f:0})),d=hyp(p[0].x-p[1].x,p[0].z-p[1].z),w=3.2*(n+1);if(d<w-.4&&d>w*.55&&Wa.sicht(s,p[0],p[1])){A.p=p;ok=true}}if(!ok)return starte(s,'kdoppel',pf)}
 zone(s,A);A.b=[0,1,2,3].map(i=>summe(s,i));s.auftrag=A;s.z.misAlt=art;if(art==='zjagd'){const e=Wa.zNeu(s,'zfett');e.elite=1;e.hp=e.max=Math.round(e.hp*1.6);A.id=e.id}E(s,'auftrag',{name:art,pf:A.pf});return A}
// Ein Gegner ist gefallen: zaehlt in der Sperrzone
export function tot(s,e){const A=s.auftrag;if(A?.art==='zsperr'&&inZone(A,e,A.p[0],.6))A.n++}
function fahre(s,A,dt,wer,mind){const q=A.p[0],z=A.p[1],nah=wer.filter(m=>hyp(m.x-q.x,m.z-q.z)<radius(A.art)+.3).length;q.f=nah>=mind?1:nah/mind*.99;if(nah<mind)return false;if((A.fT=(A.fT||0)-dt)<=0){A.fT=.6;A.feld=K.feld(s,[z],A.feld)}const r=K.richtung(s,A.feld,q.x,q.z),d=hyp(z.x-q.x,z.z-q.z),v=(mind>1?1.2:1.05)*(1+.25*Math.min(2,nah-mind));if(d<1.2)return true;const g=r||[(z.x-q.x)/d,(z.z-q.z)/d];q.x+=g[0]*v*dt;q.z+=g[1]*v*dt;z.f=clamp(1-d/20,0,.99);return false}
export function schritt(s,dt){const A=s.auftrag,Z=s.z,alle=leute(s);
 if(!A&&Z.strom&&!Z.od&&!s.db&&!s.boss&&!s.lern&&s.g){if(!K.STATION.some(q=>q.art==='verst'))Z.od=1;else{starte(s,'zod');return}}
 if(!A){if(s.db||Z.pause>0||Z.runde<2||!Z.strom)return;const n=spieler(s);
  // Je Runde wird einmal gewuerfelt: nie zwei Runden hintereinander, im Schnitt etwa jede dritte, spaetestens nach vier ohne
  if(Z.miR!==Z.runde){Z.miR=Z.runde;const seit=Z.runde-(Z.miL??Z.runde-2);Z.miOk=seit>=2&&(seit>=4||s.rnd()<.42)&&!pflichtRunde(Z.runde);Z.misT=12+s.rnd()*25}
  if(pflichtRunde(Z.runde)&&Z.pfR!==Z.runde&&Z.rest<Z.ges*.4){Z.pfR=Z.miL=Z.runde;const l=Object.keys(MIS).filter(k=>MIS[k].pf&&k!==Z.misAlt&&(MIS[k].team||1)<=alle.length);const t=l.filter(k=>MIS[k].team),w=t.length&&s.rnd()<.7?t:l;starte(s,w[Math.floor(s.rnd()*w.length)],1);return}
  if(!Z.miOk||(Z.misT-=dt)>0)return;Z.miOk=0;Z.miL=Z.runde;const l=Object.keys(MIS).filter(k=>k!==Z.misAlt&&(MIS[k].team||1)<=alle.length&&(k!=='zbrett'||Z.bretter.reduce((a,b)=>a+b,0)<Z.bretter.length*3)),t=l.filter(k=>MIS[k].team),w=t.length&&s.rnd()<.55?t:l;void n;starte(s,w[Math.floor(s.rnd()*w.length)]);return}
 if(!A.pf&&A.art!=='zod')A.t-=dt;let ok=false,aus=!A.pf&&A.t<=0;zusatz(s,A,dt);if(A.zo?.[3]==='s'&&A.z0&&kampfZeit(A)){A.sT=(A.sT||0)+dt;const k=.80+.20*Math.cos(A.sT*.42);A.zo[1]=+(A.z0[0]*k).toFixed(2);A.zo[2]=+(A.z0[1]*k).toFixed(2)}// Bots helfen erst, wenn ein Mensch angefangen hat oder die Zeit knapp wird. Vorher zaehlen sie nicht mit
 A.seit=(A.seit||0)+dt;if(!A.los&&(!A.p.length||alle.every(m=>m.bot)||alle.some(m=>!m.bot&&A.p.some(q=>inZone(A,m,q,.4)))||(A.pf||A.art==='zod'?A.seit>30:A.t<A.d*.4)))A.los=1;
 const da=(q,r)=>alle.filter(m=>(A.los||!m.bot)&&hyp(m.x-q.x,m.z-q.z)<r),zn=q=>alle.filter(m=>(A.los||!m.bot)&&inZone(A,m,q,.15)),fuell=(q,b,dauer,weg=0)=>{const v=q.f;q.f=clamp(q.f+(b?dt/dauer:-dt*weg),0,1);if(v<1&&q.f>=1)E(s,'punkt',{x:q.x,z:q.z})};
 if(TRAG.has(A.art))traegerZ(s,A);if(TRAG.has(A.art))for(const q of A.p)if(q.k&&q.w){const m=q.w===(s.ichId||'host')?(s.unten?null:s.h):s.koop?.mit[q.w];if(!m||m.unten){const[x,z]=K.frei(s,q.x,q.z)?[q.x,q.z]:K.nahe(s,q.x,q.z,q);q.x=x;q.z=z;q.w=''}else{q.x=m.x;q.z=m.z}}
 switch(A.art){
 case'zjagd':ok=!s.g.some(e=>e.id===A.id);break;
 case'zschutz':ok=aus&&A.p[0].f>0;if(A.p[0].f<=0){aus=true;ok=false}break;
 case'zhalten':if(A.n>0)fuell(A.p[0],zn(A.p[0]).length,14,A.p[0].f<1?.04:0);ok=A.p[0].f>=1;break;
 case'zrepa':ok=A.p.every(q=>q.k||q.f>=1);break;
 case'zod':case'zgen':if(A.n>=A.z)fuell(A.p[0],zn(A.p[0]).length,A.art==='zod'?20:15,.03);ok=A.p[0].f>=1;break;
 case'zsammel':for(const q of A.p)if(q.k)fuell(q,da(q,1.4).length,.15);ok=A.p.every(q=>q.f>=1);break;
 case'zlauf':ok=A.n>=A.z;break;
 case'zliefer':{const q=A.p[0],z=A.p[1],m=da(q,1.25)[0];if(m){q.x+=(m.x-q.x)*Math.min(1,dt*14);q.z+=(m.z-q.z)*Math.min(1,dt*14);q.f=1}else q.f=0;if(hyp(q.x-z.x,q.z-z.z)<1.7){A.n++;ok=A.n>=A.z;if(!ok){// naechste Kiste, moeglichst weit weg
    E(s,'punkt',{x:z.x,z:z.z});const l=orte(s,8,2,5,60).sort((a,b)=>hyp(b.x-z.x,b.z-z.z)-hyp(a.x-z.x,a.z-z.z))[0];q.x=l.x;q.z=l.z;q.f=0}}break}
 case'zkarre':ok=fahre(s,A,dt,A.los?alle:alle.filter(m=>!m.bot),1);break;
 case'kschwer':ok=fahre(s,A,dt,alle,2);break;
 case'zsperr':if(A.zo?.[3]==='w'){const q=A.p[0];if((A.wT=(A.wT||0)-dt)<=0||!A.feld){A.wT=8;const[x,z]=K.ort(s,4,16,.6);A.feld=K.feld(s,[{x,z}],A.feld)}const r=K.richtung(s,A.feld,q.x,q.z);if(r){q.x+=r[0]*.8*dt;q.z+=r[1]*.8*dt}}A.p[0].f=clamp(A.n/A.z,0,1);ok=A.n>=A.z;break;
 case'zmesser':case'zboeller':case'zbrett':A.n=summe(s,{zmesser:0,zboeller:1,zbrett:2}[A.art])-A.b[{zmesser:0,zboeller:1,zbrett:2}[A.art]];ok=A.n>=A.z;break;
 case'zsauber':{const h=summe(s,3);if(h!==A.b[3]){A.b[3]=h;A.q=0}A.q=(A.q||0)+dt;A.n=Math.floor(A.q);ok=A.n>=A.z;break}
 case'kdoppel':{for(const q of A.p){q.t=Math.max(0,(q.t||0)-dt);q.f=q.t>0?.1+.85*q.t/5:0}ok=A.p.every(q=>q.t>0);break}
 case'kalle':{/* kurzer Nachlauf: Wer gerade erst runter ist, zaehlt noch */const l=A.p.map(q=>{if(da(q,1.25).length)q.n=1.1;else q.n=Math.max(0,(q.n||0)-dt);return q.n>0}),n=Math.min(A.p.length,alle.length),b=l.filter(Boolean).length>=n;A.p.forEach((q,i)=>{q.f=b?clamp(q.f+dt/1.6,0,1):l[i]?.25:0});ok=b&&A.p.every(q=>q.f>=1);break}
 case'kteil':for(const q of A.p)if(q.f<1)fuell(q,zn(q).length,11,.05);ok=A.p.every(q=>q.f>=1);break;
 case'kkreis':{const q=A.p[0];if((A.wT=(A.wT||0)-dt)<=0||!A.feld){A.wT=7;const[x,z]=K.ort(s,4,16,.6);A.feld=K.feld(s,[{x,z}],A.feld)}const r=K.richtung(s,A.feld,q.x,q.z);if(r){q.x+=r[0]*1.35*dt;q.z+=r[1]*1.35*dt}const b=zn(q).length>=Math.max(1,Math.ceil(alle.length*.75));A.q=(A.q||0)+(b?dt:-dt*.3);A.q=Math.max(0,A.q);A.n=Math.floor(A.q);q.f=clamp(A.q/A.z,0,1);ok=A.q>=A.z;break}
 case'kkette':{const[a,z]=A.p,l=[a],r=[...alle];let o=a,g=false;for(;;){if(hyp(z.x-o.x,z.z-o.z)<=4.3&&l.length>1){g=true;break}const w=r.filter(m=>hyp(m.x-o.x,m.z-o.z)<=4.3).sort((p,q)=>hyp(p.x-z.x,p.z-z.z)-hyp(q.x-z.x,q.z-z.z))[0];if(!w)break;r.splice(r.indexOf(w),1);l.push(w);o=w}A.kette=g?[...l,z].map(m=>[m.x,m.z]):null;for(const q of A.p)q.f=clamp(q.f+(g?dt/5:-dt*.15),0,1);ok=a.f>=1;break}}
 // Pflicht: Es kommen Zombies nach, bis es geschafft ist
 if(A.pf){A.dauer=(A.dauer||0)+dt;if(!ok)Z.rest=Math.max(Z.rest,1);if(!ok&&A.dauer>100){const l=Object.keys(MIS).filter(k=>MIS[k].pf&&k!==A.art&&(MIS[k].team||1)<=alle.length);starte(s,l[Math.floor(s.rnd()*l.length)],1);return}}
 if(ok){if(A.art==='zod'){Z.od=1;E(s,'odFertig',{x:A.p[0].x,z:A.p[0].z})}if(A.art==='kschwer'&&A.ein!==undefined)Wa.verrammle(s,A.ein);if(A.art==='zliefer')Wa.sammle(s,{art:'muni',x:A.p[1].x,z:A.p[1].z,t:0});s.auftrag=null;Z.misT=26+s.rnd()*22;if(A.pf)Z.rest=Math.min(Z.rest,4);s.lohnNr=(s.lohnNr||0)+1;s.lohnGut=A.pf||MIS[A.art]?.team?1:0;Wa.zLohn(s,s.lohnGut)}
 else if(aus){if(A.art==='zjagd'){const e=s.g.find(e=>e.id===A.id);if(e)e.elite=0}s.auftrag=null;Z.misT=26+s.rnd()*22;Z.wild=1;E(s,'wild',{})}}
// Wohin sollte ein Bot laufen? Menschen gehen vor: Er nimmt den Platz, der noch frei ist.
// Tueren auf dem kuerzesten Weg zum Overdrive-Raum. Leer, wenn er schon offen ist
export function wegOD(s){const q=K.STATION.find(q=>q.art==='verst');if(!q||s.z.da.has(q.r))return[];const k=s.z.da.size+'/'+s.z.strom+K.NR;if(s.z.odW?.k===k)return s.z.odW.l;const v=new Map([...s.z.da].map(r=>[r,null])),l=[...s.z.da];for(let i=0;i<l.length;i++)for(let t=0;t<K.TUER.length;t++){const T_=K.TUER[t];for(const[a,b]of[[T_.a,T_.b],[T_.b,T_.a]])if(a===l[i]&&!v.has(b)&&!(T_.e&&!s.z.strom)){v.set(b,[a,t]);l.push(b)}}const w=[];for(let r=q.r;v.get(r);r=v.get(r)[0])w.unshift(v.get(r)[1]);s.z.odW={k,l:w};return w}
export function platzFuer(s,ich,mitBots){const A=s.auftrag;if(!A||ich.unten||!A.los)return null;if(A.art==='zod'&&!s.z.da.has(K.raumVon(A.p[0].x,A.p[0].z)))return null;const men=[...(s.unten?[]:[s.h]),...Object.values(s.koop.mit).filter(m=>!m.unten&&!m.bot)],d=(a,b)=>hyp(a.x-b.x,a.z-b.z),bots=mitBots.filter(m=>!m.unten),nr=bots.indexOf(ich);
 const verteil=(p,r)=>{const frei=p.filter(q=>q.f<1||A.art==='kalle'||A.art==='kdoppel').filter(q=>!men.some(m=>d(m,q)<r+.6));if(!frei.length)return null;
  // Einen Platz bekommt der naechste Mensch, wenn die Bots allein nicht reichen
  let l=[...frei];if(l.length>bots.length&&men.length){const nah=l.slice().sort((a,b)=>Math.min(...men.map(m=>d(m,a)))-Math.min(...men.map(m=>d(m,b))))[0];l=l.filter(q=>q!==nah)}
  const vergeben=new Map();for(const b of bots){const q=l.filter(q=>!vergeben.has(q)).sort((a,c)=>d(b,a)-d(b,c))[0];if(q)vergeben.set(q,b)}for(const[q,b]of vergeben)if(b===ich)return q;return null};
 const id=Object.keys(s.bots||{}).find(k=>s.bots[k]===ich)||'',erster=q=>nr===0&&!men.some(m=>d(m,q)<2.2)?q:null;switch(A.art){case'zod':case'zgen':if(A.n>=A.z)return{...A.p[0],nah:1.9,platz:nr};if(A.n===A.z-1)return erster(A.p[0]);if(traegt(A,id)>=0)return A.p[0];return verteil(A.p.filter(q=>q.k&&q.k<3&&!q.w),1.6);
 case'zrepa':if(traegt(A,id)>=0)return A.p.filter(q=>!q.k&&q.f<1).sort((a,b)=>d(ich,a)-d(ich,b))[0]||null;return verteil(A.p.filter(q=>q.k&&q.k<3&&!q.w),1.6);
 case'zsammel':{const l=A.p.filter(q=>q.k&&q.f<1);return l.length?verteil(l,1.4):A.p[3]?erster(A.p[3]):null}
 case'kdoppel':case'kalle':{/* Wer eine Platte hat, behaelt sie. Er macht nur Platz, wenn ein Mensch genau auf seiner steht und noch eine andere frei ist */const lebt=b=>s.bots?.[b]&&!s.bots[b].unten&&!s.bots[b].geist,mensch=q=>men.some(m=>d(m,q)<1.25);for(const q of A.p)if(q.b&&!lebt(q.b))q.b='';const leer=()=>A.p.filter(q=>!q.b&&!mensch(q));for(const q of A.p)if(q.b&&mensch(q)&&leer().length)q.b='';const m_=A.p.find(q=>q.b===id);if(m_)return m_;let l=leer();const ohne=bots.filter(b=>!A.p.some(q=>q.b&&s.bots[q.b]===b)),fuss=men.filter(m=>!A.p.some(q=>d(m,q)<1.25));if(l.length>ohne.length&&fuss.length){const n=l.slice().sort((a,b)=>Math.min(...fuss.map(m=>d(m,a)))-Math.min(...fuss.map(m=>d(m,b))))[0];l=l.filter(q=>q!==n)}if(!l.length)return null;const q=l.sort((a,b)=>d(ich,a)-d(ich,b))[0];q.b=id;return q}case'kteil':return verteil(A.p,2.8);
 case'zhalten':if(A.n<1)return erster(A.p[0]);case'zsperr':case'zschutz':case'kkreis':return{...A.p[0],nah:1.9,platz:nr};
 case'zlauf':return nr===0?A.p[A.n]:null;case'zliefer':return men.some(m=>d(m,A.p[0])<1.6)?nr===0?{...A.p[0],nah:2.4,platz:nr}:null:nr===0?(d(ich,A.p[0])<1?A.p[1]:A.p[0]):null;
 case'zkarre':return nr===0||men.every(m=>d(m,A.p[0])>5)?{...A.p[0],nah:1.3,platz:nr}:null;case'kschwer':return{...A.p[0],nah:1.3,platz:nr};
 case'kkette':{const[a,z]=A.p,n=bots.length+men.length,plaetze=Array.from({length:n},(_,i)=>{const t=(i+1)/(n+1);return{x:a.x+(z.x-a.x)*t,z:a.z+(z.z-a.z)*t,f:0}}),frei=plaetze.slice();for(const m of men){const q=frei.sort((p,q)=>d(m,p)-d(m,q))[0];if(q)frei.splice(frei.indexOf(q),1)}return frei[nr]||null}
 case'zbrett':{let b=null,g=1e9;K.EIN.forEach((e,i)=>{if((e.art==='fenster'||e.art==='loch')&&!K.durch(s,i)&&s.z.bretter[i]<5&&s.z.da.has(e.r)){const q={x:e.x+e.nx*.9,z:e.z+e.nz*.9},w=d(ich,q)+nr*3;if(w<g){g=w;b=q}}});return b}}
 return null}
