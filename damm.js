// Horde "Dammbruch": Regeln. Der Gastgeber fuehrt Fluten, Tuer, Druck, Rueckzug und Ende (s.db). Verbesserungen, Blutrausch und Fallen rechnet jeder fuer sich (s.hv, s.hr).
// Bild, Anzeige und Filmszenen stehen in dammbild.js, Texte in dammtext.js
import{E,schaden,verletzt,spieler}from'./logik.js?v=b0c9f8e0';
import*as K from'./karte.js?v=b0c9f8e0';
import*as Wa from'./waffen.js?v=b0c9f8e0';
import*as Auf from'./auftrag.js?v=b0c9f8e0';import*as We from'./welt.js?v=b0c9f8e0';import*as Wg from'./wagen.js?v=b0c9f8e0';
import{FLUT,KARTE,KNR,WERT,KAPITEL,RAUSCH}from'./dammtext.js?v=b0c9f8e0';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),gast=s=>s.koop?.rolle==='gast';
const leute=s=>[...(s.unten||s.geist?[]:[s.h]),...(s.koop?Object.values(s.koop.mit).filter(m=>!m.unten&&!m.geist):[])];
export const ERST=26,BAU=30,RUECK=14,ZIELFLUT=10,HELI=60;
const HP=s=>Wa.zHP(Math.max(1,s.z.runde))*Wa.HORDE_HP;
/* Wie viel vom Leben eines normalen Zombies: am Anfang fast alles, spaeter weniger, weil es immer mehr werden. Verbesserungen rechnen mit HP, treffen also hart, toeten aber nicht mehr alles auf einmal */
const ZAEH=r=>Math.max(.72,1-.03*(r-1));
export const chef=n=>n%3===0||n>ZIELFLUT&&n%3===1;
export function neu(s){s.db={ph:'bau',t:ERST,fl:0,R:-1,N:-1,N2:-1,tu:-1,tu2:-1,z:-1,dr:0,be:0,fallen:[],nr:0,mul:1,hx:0,hz:0,da:[]};s.hv={};s.hr={n:0,t:0,st:0};s.hvk={n:0,tr:0};s.dbI=[0];s.z.pause=ERST;s.wahl_=null;Wa.stromAn(s)}
/* Neujahrs-Moment laeuft: Pause, damit ihn jeder sieht */
export const schau=s=>{if(typeof s.nj==='number'&&s.nj<4){s.njL=s.zeit;return s.nj>-61}return s.njL!==undefined&&s.zeit-s.njL<3};
export const flut=s=>FLUT[s.db?.fl||0];
/* ---------- Karte: Raum, Tueren, Rueckzug */
const andere=(t,r)=>t.a===r?t.b:t.a,tuerenVon=r=>K.TUER.map((t,i)=>[t,i]).filter(([t])=>(t.a===r||t.b===r)&&(!t.tor||t.str));
const raumVon=m=>{const r=K.raumVon(m.x,m.z);return r>=0?r:-1};
function raumWahl(s){const z={};for(const m of leute(s)){const r=raumVon(m);if(r>=0)z[r]=(z[r]||0)+(m===s.h?1.5:m.bot?.4:1)}let b=-1,g=0;for(const r in z)if(z[r]>g&&!K.RAUM[r].treppe){g=z[r];b=+r}
 if(b<0){const r=raumVon(s.h),n=r>=0&&tuerenVon(r).map(([t])=>andere(t,r)).find(q=>!K.RAUM[q]?.treppe&&s.z.da.has(q));b=n??[...s.z.da].find(q=>!K.RAUM[q]?.treppe)??0}return b}
function plane(s,still){const D=s.db,n=s.z.runde+1,R=D.R=raumWahl(s),l=tuerenVon(R).map(([t,i])=>{const q=andere(t,R),r=K.RAUM[q];return r?[i,q,(r.treppe?-6:0)+(K.offen(s,i)?0:2.4)+(q===D.N?-1.5:0)+s.rnd()*2]:null}).filter(Boolean).sort((a,b)=>b[2]-a[2]);
 const p=FLUT.map((f,i)=>i).filter(i=>FLUT[i].ab<=n&&!D.da.includes(i)&&(!FLUT[i].doppel||l.length>1)&&(n===1?i===0:FLUT[i].ab>=Math.min(5,n-4)));if(!p.length){D.da.length=0;p.push(1+Math.floor(s.rnd()*48))}
 const st=n===ZIELFLUT?49:p[Math.floor(s.rnd()*p.length)];D.fl=st===49&&l.length<2?30:st;D.da.push(D.fl);
 [D.tu,D.N]=l[0]||[-1,R];[D.tu2,D.N2]=flut(s).doppel&&l[1]?l[1]:[-1,-1];
 /* Rueckzug: ein anderer offener Raum, sonst hinter einer weiteren Tuer, die beim Bruch aufgeht */
 const w=l.filter(q=>q[1]!==D.N&&q[1]!==D.N2).sort((a,b)=>(K.offen(s,b[0])?5:0)-(K.offen(s,a[0])?5:0));D.z=w[0]?w[0][1]:-1;D.zt=w[0]?w[0][0]:-1;
 D.dr=0;D.be=0;D.fallen=fallenOrte(s,R,D.tu);D.ch=chef(n)?1:0;D.auf=0;
 if(!still)E(s,'damm',{k:'plan',n})}
function fallenOrte(s,R,tu){const r=K.RAUM[R],t=K.TUER[tu]||{x:(r.x0+r.x1)/2,z:r.z0},l=[],mx=(r.x0+r.x1)/2,mz=(r.z0+r.z1)/2;for(let i=0;i<3;i++){let b=null,g=-1e9;for(let v=0;v<26;v++){const x=r.x0+1.8+s.rnd()*(r.x1-r.x0-3.6),z=r.z0+1.8+s.rnd()*(r.z1-r.z0-3.6);if(K.raumVon(x,z)!==R||!K.frei(s,x,z,.7))continue;const d=hyp(x-t.x,z-t.z),q=-Math.abs(d-(3.4+i*2.2))-Math.min(0,Math.min(9,...l.map(o=>hyp(o[0]-x,o[1]-z)))-3.6)*-3-hyp(x-mx,z-mz)*.1;if(q>g){g=q;b=[+x.toFixed(1),+z.toFixed(1)]}}if(b)l.push(b)}return l}
/* ---------- Ablauf, nur beim Gastgeber */
export function menge(s){const n=spieler(s),f=flut(s);return Math.round(Math.min(1500,(42+s.z.runde*27)*(1+.35*(n-1))*f.z))}
export const LEBT=s=>Math.min(s.hMax||150,44+s.z.runde*11+12*(spieler(s)-1));
export function takt(s,dt){const D=s.db,Z=s.z;if(!D)return;if(s.unten&&!s.koop||s.modus==='tot')return;if(s.we)We.takt(s,dt);if(D.R<0){plane(s);if(KAPITEL[0]&&!s.we)E(s,'damm',{k:'film',f:'start'})}
 D.nr=Z.runde;Z.pause=D.ph==='bau'?Math.max(.05,D.t):0;
 if(D.ph==='bau'){if(schau(s)&&D.t<14)D.t=14;if((D.t-=dt)<=0){Z.runde++;D.ph='flut';D.t=0;Z.wild=0;Z.ges=Z.rest=Math.round(menge(s)*(s.we?.75:1));Z.pause=0;D.dr=0;D.hT=1.2;D.boss=D.ch;hinten(s);for(const i of[D.tu,D.tu2])if(i>=0){const t=K.TUER[i];Wa.oeffne(s,i);E(s,'damm',{k:'bruch',x:t.x,z:t.z})}E(s,'runde',{n:Z.runde,boss:D.ch})}
  else if(D.t<4&&!D.w4){D.w4=1;E(s,'damm',{k:'gleich'})}return}
 D.w4=0;wege(s,dt);
 /* Finale: Hubschrauber. Erst durchhalten, dann einsteigen oder bleiben */
 if(D.ph==='heli'){D.t-=dt;if(D.t<=0){D.ph='steig';D.t=18;E(s,'damm',{k:'steig'})}}
 else if(D.ph==='steig'){D.t-=dt;const l=leute(s).filter(m=>!m.bot),da=l.filter(m=>hyp(m.x-D.hx,m.z-D.hz)<3.2);if(l.length&&da.length===l.length){D.sieg=1;D.ph='ende';D.t=3.2;E(s,'damm',{k:'film',f:'weg'})}else if(D.t<=0){D.mul*=2;D.ph='flut';Z.rest=0;E(s,'damm',{k:'bleiben'})}}
 else if(D.ph==='ende'){D.t-=dt;if(D.t<=0&&s.modus!=='tot'){s.modus='tot';s.warte=.4;E(s,'ende',{x:s.h.x,z:s.h.z})}return}
 const r=Z.runde,f=flut(s),fin=D.ph==='heli'||D.ph==='steig',mx=LEBT(s);
 if(fin&&Z.rest<30)Z.rest=30;
 if(Z.feld&&Z.rest>0&&s.g.length<mx&&(D.hT=(D.hT||0)-dt)<=0){D.hT=.16;rein(s,Math.min(3+Math.floor(r/3),mx-s.g.length,Z.rest))}
 if(D.boss&&!s.boss&&Z.rest<Z.ges*.6&&Z.feld){D.boss=0;fuehrer(s)}
 /* Druck: Wie viele stehen schon im Raum? Der Leichenberg an der Tuer hilft ihnen herein */
 if((D.dT=(D.dT||0)-dt)<=0){D.dT=.25;let n=0;for(const e of s.g)if(e.hp>0&&K.raumVon(e.x,e.z)===D.R)n+=e.art==='boss'?6:e.art==='zombie'||e.art==='zkrabb'?1:2.5;D.last=n;const halt=(12+7*spieler(s)+r*1.6)*We.druck(s),q=n/halt+D.be*.25;if(D.ph==='flut'||fin)D.dr=clamp(D.dr+(q>.75?(q-.75)*.030:-.022),0,1)}
 if(D.ph==='flut'&&D.dr>=1)brich(s);
 if(D.ph==='rueck'){D.t-=dt;const alle=leute(s),da=alle.filter(m=>K.raumVon(m.x,m.z)===D.z);if(D.t<=0||alle.length&&da.filter(m=>!m.bot).length===alle.filter(m=>!m.bot).length){const alt=D.R;D.R=D.z;D.ph='flut';D.dr=.35;D.be=0;D.fallen=fallenOrte(s,D.R,D.zt);D.tu=D.zt;D.N=alt;D.tu2=-1;const w=tuerenVon(D.R).map(([t,i])=>[i,andere(t,D.R)]).filter(q=>q[1]!==alt&&K.RAUM[q[1]]).sort((a,b)=>(K.RAUM[a[1]].treppe?1:0)-(K.RAUM[b[1]].treppe?1:0));D.z=w[0]?w[0][1]:-1;D.zt=w[0]?w[0][0]:-1;E(s,'damm',{k:'gehalten'})}}
 if(D.ph==='flut'&&Z.rest<1&&!s.g.length&&!D.boss&&!s.boss)vorbei(s)}
function brich(s){const D=s.db;if(D.z<0){D.dr=.45;s.z.wild=1;E(s,'damm',{k:'eng'});return}D.ph='rueck';D.t=RUECK;Wa.oeffne(s,D.zt);E(s,'damm',{k:'film',f:'raum'})}
/* Landeplatz: am liebsten draussen, in einem schon offenen Raum in der Naehe */
function lande(s){const D=s.db,R=K.RAUM[D.R],mx=(R.x0+R.x1)/2,mz=(R.z0+R.z1)/2,l=[...s.z.da].map(i=>K.RAUM[i]).filter(r=>r?.aussen&&!r.treppe&&r.e===R.e).sort((a,b)=>hyp((a.x0+a.x1)/2-mx,(a.z0+a.z1)/2-mz)-hyp((b.x0+b.x1)/2-mx,(b.z0+b.z1)/2-mz)),r=l[0]||R,p=K.nahe(s,(r.x0+r.x1)/2,(r.z0+r.z1)/2);D.hx=+p[0].toFixed(1);D.hz=+p[1].toFixed(1)}
function vorbei(s){const D=s.db,Z=s.z,n=Z.runde;if(n===ZIELFLUT&&!D.heli&&!s.we){D.heli=1;D.ph='heli';D.t=HELI;lande(s);Z.rest=60;E(s,'damm',{k:'film',f:'heli'});return}
 if(n>ZIELFLUT&&n%5===0&&!D['h'+n]&&!s.we){D['h'+n]=1;D.ph='steig';D.t=18;lande(s);Z.rest=30;E(s,'damm',{k:'steig'});return}
 D.ph='bau';D.t=BAU;Z.pause=BAU;Z.wild=0;if(s.we)We.morgen(s);for(const b in s.bots||{}){const m=s.bots[b];Wa.botRein(m,n);botWahl(s,m)}E(s,'rundeEnde',{n});Wa.rundeLohn(s,n);plane(s);
 /* Auftrag der Geschichte: laeuft in der Pause an und in der Flut weiter */
 const k=KAPITEL[n],a=k?k[2]:n%2?['zsammel','zrepa','zliefer','zmesser','zboeller','zhalten','zgen'][Math.floor(s.rnd()*7)]:'';if(a&&!s.auftrag&&!s.we){Auf.starte(s,a);if(s.auftrag)s.auftrag.t=s.auftrag.d=Math.max(s.auftrag.t,130)}
 if(D.ch&&!s.we)E(s,'damm',{k:'film',f:'chef'})}
/* Offene Welt: Raum und Tuer neu bestimmen, ohne Ansage */
We.setzPlan(s=>{const D=s.db,f=D.fl,ph=D.ph,da=[...D.da],hx=D.hx,hz=D.hz,dr=D.dr;plane(s,1);if(ph!=='bau'){D.fl=f;D.da=da;D.dr=dr}D.hx=hx;D.hz=hz});
/* Woher sie kommen: aus einer, bei Zangenfluten aus zwei Richtungen. Dort aber aus mehreren Raeumen, und dahinter geht auf Dauer jede Tuer auf */
function hinten(s){const D=s.db,l=[];for(const[N]of[[D.N],[D.N2]]){if(!(N>=0))continue;const t=tuerenVon(N).filter(([t,i])=>{const q=andere(t,N);return q!==D.R&&K.RAUM[q]&&!K.RAUM[q].treppe&&!K.offen(s,i)});if(t.length&&s.z.runde>1)l.push(t[Math.floor(s.rnd()*t.length)])}for(const[t,i]of l){Wa.oeffne(s,i);E(s,'damm',{k:'bruch',x:t.x,z:t.z,leise:1})}D.sp=null}
function quellen(s,N){const D=s.db,da=new Set([D.R,N]),l=[[N,0]];for(let k=0;k<l.length&&l.length<5;k++){const[r,t]=l[k];if(t>1)continue;for(const[tu,i]of tuerenVon(r)){const q=andere(tu,r);if(da.has(q)||!K.RAUM[q]||!K.offen(s,i))continue;da.add(q);l.push([q,t+1])}}return l.map(q=>q[0]).filter((r,i)=>!i||!K.RAUM[r].treppe)}
/* Wege: Ein Teil nimmt den kuerzesten, die anderen suchen sich einen anderen Eingang oder biegen schon unterwegs ab. Dafuer wird der Durchgang des kuerzesten Weges gedacht zugesperrt */
const sperre=(s,l)=>{const g=s.z.netz.slice();for(const[x,z]of l)for(let a=-2;a<=2;a+=.5)for(let b=-2;b<=2;b+=.5)if(hyp(a,b)<=2)g[K.zelle(x+a,z+b)]=1;const q=Object.create(s);q.z=Object.create(s.z);q.z.netz=g;return q};
export function wege(s,dt){const D=s.db,Z=s.z;if(!D||gast(s)||D.ph==='bau'||!Z.feld||(D.weT=(D.weT||0)-dt)>0)return;D.weT=.55;const l=leute(s),W=D.we??=[null,null],t=K.TUER[D.tu],r=K.RAUM[D.N];D.weN=(D.weN||0)^1;if(!l.length||!t||!r){D.we=[null,null];return}
 let p=K.nahe(s,(r.x0+r.x1)/2,(r.z0+r.z1)/2),raum=K.raumVon(p[0],p[1]);let[x,z]=p;const ue=[];for(let i=0;i<150;i++){const q=K.richtung(s,Z.feld,x,z);if(!q)break;x+=q[0]*.7;z+=q[1]*.7;const n=K.raumVon(x,z);if(n>=0&&n!==raum){ue.push([x,z]);raum=n}}
 if(!ue.length){W[0]=W[1]=null;return}const i=D.weN;if(i&&ue.length<2){W[1]=null;return}W[i]=K.feld(sperre(s,i?ue:[ue[ue.length-1]]),l,W[i])}
/* Welches Wegfeld nimmt dieser Zombie? null: das normale */
export function umweg(s,e){const D=s.db,W=D.we;if(!W||e.art==='boss')return null;const k=e.id%9,f=k<3?W[0]:k<5?W[1]||W[0]:null;if(!f)return null;const c=K.zelle(e.x,e.z),a=s.z.feld[c],v=f[c];return v<9000&&a>4&&v<a*2.6+18?f:null}
function ort(s,N,tu){{const D=s.db;if((D.spT??-9)<s.zeit){D.spT=s.zeit+2;D.sp={}}const l=D.sp?.[N]||((D.sp??={})[N]=quellen(s,N));if(l.length>1&&s.rnd()<.62){const n=l[1+Math.floor(s.rnd()*(l.length-1))],p=weiter(s,n);if(p)return p}}
 return ortTuer(s,N,tu)}
const weiter=(s,n)=>{const r=K.RAUM[n],l=leute(s);for(let v=0;v<6;v++){const x=r.x0+.8+s.rnd()*(r.x1-r.x0-1.6),z=r.z0+.8+s.rnd()*(r.z1-r.z0-1.6),d=Math.min(99,...l.map(m=>hyp(m.x-x,m.z-z)));if(K.raumVon(x,z)!==n||!K.frei(s,x,z)||d<8||s.z.feld?.[K.zelle(x,z)]>85||d<17&&l.some(m=>Wa.sicht(s,m,{x,z})))continue;return[x,z,d]}return null};
function ortTuer(s,N,tu){const r=K.RAUM[N],t=K.TUER[tu],l=leute(s);if(!r||!t)return null;let b=null,g=-1e9;for(let v=0;v<8;v++){const x=r.x0+.8+s.rnd()*(r.x1-r.x0-1.6),z=r.z0+.8+s.rnd()*(r.z1-r.z0-1.6);if(K.raumVon(x,z)!==N||!K.frei(s,x,z))continue;const d=Math.min(99,...l.map(m=>hyp(m.x-x,m.z-z))),q=-hyp(x-t.x,z-t.z)*.35-(d<7?20:0)-(d<16&&l.some(m=>Wa.sicht(s,m,{x,z}))?4:0)+s.rnd()*3;if(q>g){g=q;b=[x,z,d]}}return b}
export function rein(s,n){const D=s.db,f=flut(s);for(let i=0;i<n&&s.z.rest>0;i++){let q=s.rnd(),art='zombie';for(const[a,v]of f.a){if(q<v){art=a;break}q-=v}if(art==='zombie'&&s.z.runde>2&&s.rnd()<.05)art=s.rnd()<.7?'zkrabb':'zknall';
  const zwei=D.tu2>=0&&s.rnd()<.5,p=ort(s,zwei?D.N2:D.N,zwei?D.tu2:D.tu),e=Wa.zNeu(s,art);e.hp=e.max=Math.max(1,Math.round(e.hp*ZAEH(s.z.runde)*f.h));if(p){[e.x,e.z]=p;e.ein=undefined;e.frei=0;const t=K.TUER[zwei?D.tu2:D.tu];
   /* Ueber den Leichenberg: Sie fallen gleich hinter der Tuer herein */
   if(!zwei&&D.be>.35&&s.rnd()<D.be*.4){const r=K.RAUM[D.R],l=hyp((r.x0+r.x1)/2-t.x,(r.z0+r.z1)/2-t.z)||1,x=t.x+((r.x0+r.x1)/2-t.x)/l*1.6+(s.rnd()-.5)*1.4,z=t.z+((r.z0+r.z1)/2-t.z)/l*1.6+(s.rnd()-.5)*1.4;if(K.frei(s,x,z)&&K.raumVon(x,z)===D.R){e.x=x;e.z=z;e.zust='faellt';e.t=.75;s.z.rest--;continue}}
   if(p[2]>15){e.zust='komm';e.t=0;e.alter=.3}else{e.zust='steigt';e.t=.5+s.rnd()*.7}}s.z.rest--}}
function fuehrer(s){const D=s.db,r=s.z.runde,p=ort(s,D.N,D.tu)||[s.h.x+6,s.h.z],n=spieler(s);const l=['brecher','springer','mutter','speier','giftbauch'];s.bossArt=l[(Math.floor(r/3)-1+(s.saat||0))%l.length];const b=Wa.hordChef(s,p[0],p[1],s.bossArt,Wa.zHP(r)*(8+r*.55)*(1+.5*(n-1)));E(s,'boss',{x:b.x,z:b.z});E(s,'damm',{k:'chef',x:b.x,z:b.z})}
/* ---------- Ein Zombie ist gefallen (ueberall gerufen) */
export function tot(s,e){const D=s.db;if(!D||gast(s))return;if(s.we)We.tot(s,e);const t=K.TUER[D.tu];if(t&&D.ph==='flut'&&hyp(e.x-t.x,e.z-t.z)<3.8)D.be=Math.min(1,D.be+.011);if(e.art==='boss'){D.dr=Math.max(0,D.dr-.5);E(s,'damm',{k:'chefTot',x:e.x,z:e.z})}
 if(flut(s).brand&&D.ph!=='bau'&&(D.brN=(D.brN||0)+1)%9===0&&s.mw.length<14)s.mw.push({id:'napalm',x:e.x,z:e.z,r:1.7,t:3.5,n:.1,H:HP(s)*.5,wer:'fern',qu:'m_napalm'})}
export function knall(s,x,z,r){const D=s.db;if(!D||D.ph==='bau')return;const t=K.TUER[D.tu];if(!t||hyp(x-t.x,z-t.z)>r+2.6||D.be<.08)return;if(gast(s))s.dbI[0]++;else{D.be=Math.max(0,D.be-.45);D.dr=Math.max(0,D.dr-.06)}E(s,'damm',{k:'berg',x:t.x,z:t.z})}
export const lauf=(s,e)=>(s.db?flut(s).t:1)*(e.art==='boss'?1:1.04+.035*Math.min(9,s.z.runde));
/* ---------- Netz */
export const packe=s=>{const D=s.db;return[D.ph,+D.t.toFixed(1),D.fl,D.R,D.tu,D.tu2,D.z,+D.dr.toFixed(2),+D.be.toFixed(2),D.fallen,D.mul,D.hx,D.hz,D.zt,D.ch||0,D.sieg||0]};
const PH=['bau','flut','rueck','heli','steig','ende'];
export function entpacke(s,o){const D=s.db;if(!D||!Array.isArray(o)||!PH.includes(o[0]))return;const z=(v,a,b)=>clamp(+v||0,a,b),alt=D.ph,R=D.R,n=K.RAUM.length-1,m=K.TUER.length-1;D.t=z(o[1],0,999);D.fl=z(o[2],0,49)|0;D.R=z(o[3],-1,n)|0;D.tu=z(o[4],-1,m)|0;D.tu2=z(o[5],-1,m)|0;D.z=z(o[6],-1,n)|0;D.dr=z(o[7],0,1);D.be=z(o[8],0,1);if(Array.isArray(o[9]))D.fallen=o[9].slice(0,3).filter(Array.isArray).map(q=>[z(q[0],-60,60),z(q[1],-60,60)]);D.mul=z(o[10],1,1e6);D.hx=z(o[11],-60,60);D.hz=z(o[12],-60,60);D.zt=z(o[13],-1,m)|0;D.ch=o[14]?1:0;D.sieg=o[15]?1:0;D.nr=s.z.runde;D.ph=o[0];
 if(R<0){E(s,'damm',{k:'plan',n:s.z.runde+1});if(s.z.runde<1)E(s,'damm',{k:'film',f:'start'});return}
 if(alt!==D.ph){const T_=[D.tu,D.tu2].filter(i=>i>=0).map(i=>K.TUER[i]);if(D.ph==='bau'){E(s,'damm',{k:'plan',n:s.z.runde+1});if(D.ch)E(s,'damm',{k:'film',f:'chef'})}if(D.ph==='flut'&&alt==='bau')for(const t of T_)E(s,'damm',{k:'bruch',x:t.x,z:t.z});if(D.ph==='rueck')E(s,'damm',{k:'film',f:'raum'});if(D.ph==='flut'&&alt==='rueck')E(s,'damm',{k:'gehalten'});if(D.ph==='heli')E(s,'damm',{k:'film',f:'heli'});if(D.ph==='steig')E(s,'damm',{k:'steig'});if(D.ph==='flut'&&alt==='steig')E(s,'damm',{k:'bleiben'});if(D.ph==='ende')E(s,'damm',{k:'film',f:'weg'})}}
/* ---------- Verbesserungen: jeder fuer sich. Bots haben dieselbe Liste in m.hv */
const n_=(s,id)=>s.hv?.[id]||0,w_=(s,id)=>s.hv?.[id]?WERT[id](s.hv[id]):0;
export function angebot(s){const n=3+n_(s,'auswahl'),l=KARTE.filter(k=>n_(s,k.id)<k.mx&&(k.id!=='risiko'||s.h.max>3)&&(k.id!=='turm'||1)),o=[];while(o.length<n&&l.length)o.push(l.splice(Math.floor(Math.random()*l.length),1)[0].id);return o}
/* Kampfdrohne: kreist um die Figur, in der Ego-Ansicht schwebt sie gut sichtbar links vor dem Blick */
export function drohnOrt(s){const h=s.h;if(s.ziel?.ego){const b=h.blick+.42+.10*Math.sin(s.zeit*1.1);return{x:h.x+Math.sin(b)*2.1,z:h.z+Math.cos(b)*2.1}}return{x:h.x-Math.cos(s.zeit*1.6)*.95,z:h.z+Math.sin(s.zeit*1.6)*.95}}
export const drohn=s=>s.hv?.drohne&&!s.unten&&!s.geist?{...drohnOrt(s),w:s.hvk.drW>-9&&s.zeit-s.hvk.drZ<1.2?s.hvk.drW:s.h.blick,y:s.ziel?.ego?1.95:1.9}:null;
export function nimm(s,id,auto=0){const k=KARTE[KNR[id]];if(!k||!s.wahl_?.includes(id))return false;const m=s.dopp>0&&id!=='doppelt'?2:1;if(m>1)s.dopp--;for(let i=0;i<m&&n_(s,id)<k.mx;i++){s.hv[id]=n_(s,id)+1;if(id==='herz'){s.h.max++;s.h.hp=s.h.max}if(id==='risiko'){s.h.max=Math.max(2,s.h.max-1);s.h.hp=Math.min(s.h.hp,s.h.max)}}if(id==='doppelt')s.dopp=2;s.wahl_=null;E(s,'damm',{k:'karte',id,auto});return true}
export function zuteil(s){/* zu Beginn jeder Bauphase */s.wahl_=angebot(s);const e=s.eq;if(n_(s,'platte'))e.pl=Math.min(5,e.pl+w_(s,'platte'));if(n_(s,'turm'))e.turm=Math.min(3,e.turm+w_(s,'turm'));if(n_(s,'minen'))e.mine=Math.min(9,(e.mine||0)+w_(s,'minen'));if(n_(s,'granat'))e.gran=Math.min(9,e.gran+w_(s,'granat'))}
function botWahl(s,m){m.hv??={};const l=['kraft','takt','kraft','platz','splitter','krit','takt'],id=l[Math.floor(s.rnd()*l.length)];m.hv[id]=Math.min(KARTE[KNR[id]].mx,(m.hv[id]||0)+1)}
/* Blutrausch */
export const schwelle=(s,i)=>Math.round(RAUSCH[i][0]*(1-w_(s,'rausch')/100));
const rs=s=>s.hr?.st||0;
/* Werte fuer Waffen und Figur */
export const wTakt=s=>s.hv?(1+w_(s,'takt')/100+[0,.12,.25,.4,.4][rs(s)]+((s.hvk?.ras||0)>s.zeit?w_(s,'raserei')/100:0)):1;
export const wDurch=s=>w_(s,'durch'),wKrit=s=>w_(s,'krit')/100,wFrei=s=>!!s.hv?.frei&&Math.random()*100<w_(s,'frei'),wTempo=s=>w_(s,'tempo')/100,wGold=s=>w_(s,'gold'),wMesser=s=>1+w_(s,'vampir')/100;
export function wKraft(s,e){if(!s.hv)return 1;let v=1+(w_(s,'kraft')+w_(s,'risiko'))/100;if(e&&s.h){const d=hyp(e.x-s.h.x,e.z-s.h.z);if(d>8)v+=w_(s,'weit')/100;if(d<4)v+=w_(s,'nah')/100;if(e.hp>=e.max)v+=w_(s,'erst')/100;const a=s.hv.letzt&&Wa.aktiv(s);if(a&&a.mag<w_(s,'letzt'))v*=3}return v}
const nah=(s,x,z,r,aus)=>s.g.filter(e=>e.hp>0&&e!==aus&&e.zust!=='steigt'&&hyp(e.x-x,e.z-z)<r+e.r).sort((a,b)=>hyp(a.x-x,a.z-z)-hyp(b.x-x,b.z-z));
function hau(s,e,n){if(e.hp<=0)return;if(e.art==='boss')n*=.25;s.stumm=s.helf=1;try{schaden(s,e,n,'mod')}finally{s.stumm=s.helf=0}}
function peng(s,x,z,r,n){E(s,'modKnall',{x,z,r,id:'feld'});for(const e of nah(s,x,z,r))hau(s,e,n);knall(s,x,z,r)}
function kugeln(s,l,v,q=0){for(const[a,b]of l){E(s,'blitz',{x0:a.x,z0:a.z,x1:b.x,z1:b.z,q,...(q<0?{gelb:1}:{})});hau(s,b,v)}}
let tief=0;
/* Eine eigene Kugel hat getroffen */
export function treff(s,e,v){if(!s.hv||tief)return;tief=1;try{const k=s.hvk;k.tr++;if(s.hv.zwilling&&Math.random()*100<w_(s,'zwilling'))hau(s,e,v);if(s.hv.rest&&e.art!=='boss'&&e.hp>0&&e.hp<e.max*w_(s,'rest')/100)hau(s,e,e.hp*4+9);
 if(s.hv.abprall&&k.abT!==s.w.n){k.abT=s.w.n;let a={x:e.x,z:e.z};const l=[],da=new Set([e]);for(let i=0;i<w_(s,'abprall');i++){const b=nah(s,a.x,a.z,5).find(q=>!da.has(q));if(!b)break;da.add(b);l.push([a,b]);a={x:b.x,z:b.z}}kugeln(s,l,v*.6,1)}
 if(s.hv.kette&&k.tr%5===0){let a={x:e.x,z:e.z};const l=[],da=new Set([e]);for(let i=0;i<w_(s,'kette');i++){const b=nah(s,a.x,a.z,4.6).find(q=>!da.has(q));if(!b)break;da.add(b);l.push([a,b]);a={x:b.x,z:b.z}}kugeln(s,l,HP(s)*1.1)}
 if(s.hv.spreng&&k.tr%10===0)peng(s,e.x,e.z,w_(s,'spreng'),HP(s)*1.6);if(s.hv.brand&&k.tr%14===0)lege(s,'napalm',e.x,e.z,2,w_(s,'brand'),.5);if(s.hv.magnet&&k.tr%30===0)lege(s,'loch',e.x,e.z,w_(s,'magnet'),1.7,0,1.2)}finally{tief=0}}
const lege=(s,id,x,z,r,t,H,E_)=>{if(s.mw.length>18)return;s.mw.push({id,x,z,r,t,n:.1,H:HP(s)*H,...(E_?{E:HP(s)*E_}:{}),wer:'ich',qu:id==='sturm'?'':'m_'+id})};
/* Ein eigener Kill */
export function kill(s,e,q){if(!s.hv)return;const k=s.hvk,h=s.h,R=s.hr;k.n++;if(!gast(s)||1){R.n++;R.t=4.2;let st=R.st;for(let i=1;i<=3;i++)if(R.n>=schwelle(s,i))st=Math.max(st,i);if(st>R.st){R.st=st;E(s,'damm',{k:'rausch',n:st,x:h.x,z:h.z})}if(R.n>=schwelle(s,4)&&!(R.lT>s.zeit)){R.n=0;R.st=1;R.lT=s.zeit+12;luft(s)}}
 if(s.hv.muni&&k.n%6===0){const w=Wa.aktiv(s);w.mag=Math.min(Wa.magGr(w),w.mag+w_(s,'muni'))}
 if(s.hv.seele&&++k.se>=w_(s,'seele')){k.se=0;heil(s)}k.se??=0;
 if(q==='messer'&&s.hv.vampir&&Math.random()<.2*s.hv.vampir)heil(s);
 if(tief>2)return;tief+=2;try{const jede=(id,f)=>{if(!s.hv[id])return;const c='k_'+id;if((k[c]=(k[c]||0)+1)>=w_(s,id)){k[c]=0;f()}};
 if(s.hv.splitter){const l=nah(s,e.x,e.z,3.4,e).slice(0,w_(s,'splitter'));for(const b of l)hau(s,b,HP(s)*.45)}
 if(s.hv.platz&&Math.random()*100<w_(s,'platz')||R.st>2&&Math.random()<.10)peng(s,e.x,e.z,2.1,HP(s)*.9);
 if(s.hv.himmel&&(k.hi=(k.hi||0)+1)>=30){k.hi=0;blitze(s,w_(s,'himmel'))}
 jede('nova',()=>{E(s,'schallw',{x:h.x,z:h.z});lege(s,'sturm',h.x,h.z,4.4,3,.5)});jede('saege',()=>{lege(s,'saege',h.x,h.z,2.7,6,.9);const m=s.mw[s.mw.length-1];if(m)m.mit=1});jede('spur',()=>lege(s,'napalm',e.x,e.z,2.6,5,.6));jede('loch',()=>lege(s,'loch',e.x,e.z,4.8,2.6,0,2.4));jede('gift',()=>lege(s,'chemie',e.x,e.z,3,6,.5));jede('panik',()=>welle(s))}finally{tief-=2}}
function heil(s){const h=s.h;if(s.unten||h.hp>=h.max)return;h.hp++;E(s,'kitHeil',{x:h.x,z:h.z})}
function welle(s){const h=s.h;s.mw.push({id:'zuend',x:h.x,z:h.z,r:0,t:.02,n:9,H:0,W:HP(s)*.7,wer:'ich',qu:''})}
function blitze(s,n){const l=s.g.filter(e=>e.hp>0&&hyp(e.x-s.h.x,e.z-s.h.z)<14).sort(()=>Math.random()-.5).slice(0,n);for(const e of l){E(s,'damm',{k:'blitz',x:e.x,z:e.z});hau(s,e,HP(s)*2.4)}}
/* Luftschlag: zehn Bomben dorthin, wo die meisten stehen */
export function luft(s,x0,z0,n=10){E(s,'damm',{k:'luft',x:s.h.x,z:s.h.z});const l=s.g.filter(e=>e.hp>0);for(let i=0;i<n;i++){const e=x0===undefined?l[Math.floor(Math.random()*l.length)]:null,x=e?e.x:(x0??s.h.x)+(Math.random()-.5)*5,z=e?e.z:(z0??s.h.z)+(Math.random()-.5)*5;s.mw.push({id:'zuend',kom:1,x,z,r:2.8,t:.7+i*.17,n:9,H:0,E:HP(s)*3.2,wer:'ich',qu:''})}while(s.mw.length>26)s.mw.shift()}
export function abwehr(s){/* true = der Treffer prallt ab */if(!s.hv)return false;const k=s.hvk;if(s.hv.schild&&s.zeit>(k.scT||0)){k.scT=s.zeit+w_(s,'schild');s.h.schutz=Math.max(s.h.schutz,.8);E(s,'damm',{k:'schild',x:s.h.x,z:s.h.z});return true}if(s.hv.dorn)peng(s,s.h.x,s.h.z,w_(s,'dorn'),HP(s)*1.6);return false}
export function geladen(s){if(s.hv?.raserei)s.hvk.ras=s.zeit+4}
/* ---------- Eigener Takt: Rausch laeuft ab, Dauerwirkungen, Fallen */
export const FALLE=[['Häcksler','Shredder',26],['Stromboden','Electric Floor',22],['Ölspur','Oil Slick',24]];
export function eigen(s,dt){const D=s.db;if(!D)return;if(s.we)We.eigen(s,dt);const h=s.h,k=s.hvk,R=s.hr;
 if((R.t-=dt)<=0&&R.n>0){R.n=Math.max(0,R.n-dt*22);if(R.n<schwelle(s,R.st)*.5&&R.st>0){R.st--;R.t=.6}}
 if(D.ph==='bau'){if(k.zu!==s.z.runde){k.zu=s.z.runde;zuteil(s)}k.gr=0}else{if(!k.gr){k.gr=1;s.wahl_&&nimm(s,s.wahl_[0],1);if(s.hv.gruss){const t=K.TUER[D.tu];if(t)luft(s,t.x,t.z,w_(s,'gruss'))}}}
 if(k.ladV&&!(s.w.lad>0))geladen(s);k.ladV=s.w.lad>0;
 if(s.unten||s.geist)return;
 const alleT=(id,f,p)=>{if(!s.hv[id])return;const c='t_'+id;if((k[c]=(k[c]??p??w_(s,id))-dt)<=0){k[c]=p??w_(s,id);f()}};
 alleT('haut',()=>heil(s));if(s.g.length){alleT('glut',()=>{for(const e of nah(s,h.x,h.z,w_(s,'glut'))){e.brennt=.6;hau(s,e,HP(s)*.22)}},.5);
  alleT('wirbel',()=>{const l=nah(s,h.x,h.z,2.1);if(l.length){E(s,'messer',{x:h.x,z:h.z,w:h.blick});for(const e of l)hau(s,e,HP(s)*.9)}});alleT('stoss',()=>{if(nah(s,h.x,h.z,3).length)welle(s);else k.t_stoss=.5});
  if(s.hv.drohne&&(k.drT=(k.drT||0)-dt)<=0){k.drT=1/w_(s,'drohne');const e=nah(s,h.x,h.z,9).find(q=>Wa.sicht(s,h,q));if(e){const o=drohnOrt(s);k.drW=Math.atan2(e.x-o.x,e.z-o.z);k.drZ=s.zeit;E(s,'drohneS',{x:o.x,z:o.z,x1:e.x,z1:e.z,kampf:1});hau(s,e,HP(s)*.7)}}
  alleT('moerser',()=>{let b=0,q=null;for(let i=0;i<8;i++){const e=s.g[Math.floor(Math.random()*s.g.length)];if(!e||e.hp<=0||hyp(e.x-h.x,e.z-h.z)>16)continue;const n=nah(s,e.x,e.z,3).length;if(n>b){b=n;q=e}}if(q)s.mw.push({id:'zuend',kom:1,x:q.x,z:q.z,r:2.8,t:.7,n:9,H:0,E:HP(s)*1.8,wer:'ich',qu:''})});alleT('gewitter',()=>blitze(s,w_(s,'gewitter')),3)}
 /* Schaden im verlorenen Raum */
 if(D.ph==='rueck'&&D.t<4&&K.raumVon(h.x,h.z)===D.R&&(k.feT=(k.feT||0)-dt)<=0){k.feT=2;const p=h.schutz;h.schutz=0;verletzt(s,h.x,h.z);h.schutz=Math.max(p,h.schutz)}
 /* Fallen: hingehen und druecken */
 s.fnah=-1;if(!s.fa&&D.ph!=='bau')D.fallen.forEach((f,i)=>{if(hyp(f[0]-h.x,f[1]-h.z)<1.8&&!(k['f'+i]>s.zeit))s.fnah=i})}
export const falleZu=(s,i)=>Math.max(0,(s.hvk?.['f'+i]||0)-s.zeit);
export function falle(s,i=s.fnah){const D=s.db,f=D?.fallen[i];if(!f||falleZu(s,i)>0||s.unten)return false;s.hvk['f'+i]=s.zeit+FALLE[i][2];const[x,z]=f;if(i===0)lege(s,'saege',x,z,2.9,7,1.6);else if(i===1){lege(s,'sturm',x,z,3.3,6,.6);const m={id:'plasma',x,z,r:3.3,t:6,n:.1,H:0,B:HP(s)*1.5,wer:'ich',qu:''};s.mw.push(m)}else lege(s,'napalm',x,z,3.4,8,.8);E(s,'damm',{k:'falle',n:i,x,z});return true}
/* Ausruestung in der Bauphase. Bezahlt mit den Punkten aus den Kills */
export const LADEN=[['turm','Geschütz','Turret',1500],['mine','3 Minen','3 mines',700],['gran','3 Granaten','3 grenades',500],['muni','Munition voll','Full ammo',400],['pl','Panzerplatte','Armor plate',600],['heil','Volle Heilung','Full heal',500]];
export function kaufe(s,i){const q=LADEN[i];if(!q||!s.db||s.db.ph!=='bau')return false;const e=s.eq,k=q[0];if(s.geld<q[3])return false;if(k==='turm'){if(e.turm>2)return false;e.turm++}else if(k==='mine'){if(e.mine>8)return false;e.mine=Math.min(9,(e.mine||0)+3)}else if(k==='gran'){if(e.gran>8)return false;e.gran=Math.min(9,e.gran+3)}else if(k==='muni')s.w.l.forEach(Wa.vorrat);else if(k==='pl'){if(e.pl>4)return false;e.pl++}else{if(s.h.hp>=s.h.max)return false;s.h.hp=s.h.max}s.geld-=q[3];return true}
export const summe=s=>(s.kills||0)+Object.values(s.koop?.mit||{}).reduce((a,m)=>a+(m.bot&&!gast(s)?m.kills||0:m.tb?.[0]||0),0);

/* Wer weit weg festhaengt, kommt wieder hinter der Fluttuer herein */
export function neuOrt(s,e){const D=s.db;if(D.ph==='bau')return false;const p=ort(s,D.N,D.tu);if(!p)return false;Object.assign(e,{x:p[0],z:p[1],alter:0,klemm:0,zust:'steigt',t:.7,skT:0,wp:null,ein:undefined});return true}
