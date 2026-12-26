// Waffen zum selbst Zielen, Zombie-Modus (Runden, Kaufen, Perks) und Duell mit Deckung
import{E,schaden,spawn,verletzt,platz,frei,spieler,FELD,SAEULEN,SR}from'./logik.js?v=b58b3b22';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,dreh=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// dmg je Kugel, t Sekunden zwischen Schuessen, mag/res Munition, lade Nachladezeit, streu, n Kugeln, w Reichweite, durch = wie viele weitere getroffen werden
export const WAFFE={
 pistole:{name:'Pistole',dmg:4,t:.2,mag:12,res:96,lade:1,streu:.03,n:1,w:11,durch:0,preis:500,form:0},
 smg:{name:'Maschinenpistole',dmg:3.4,t:.075,mag:32,res:192,lade:1.5,streu:.09,n:1,w:9.5,durch:0,preis:1200,form:1},
 schrot:{name:'Schrotflinte',dmg:3.4,t:.72,mag:6,res:42,lade:1.9,streu:.26,n:8,w:7,durch:1,preis:1000,form:2},
 sturm:{name:'Sturmgewehr',dmg:5.6,t:.105,mag:30,res:210,lade:1.8,streu:.04,n:1,w:12.5,durch:1,preis:1800,form:1},
 magnum:{name:'Magnum',dmg:16,t:.4,mag:6,res:54,lade:1.6,streu:.012,n:1,w:12.5,durch:2,preis:1400,form:0},
 sniper:{name:'Scharfschützengewehr',dmg:40,t:.95,mag:5,res:40,lade:2.2,streu:0,n:1,w:16,durch:6,preis:1600,form:2},
 mg:{name:'Schweres MG',dmg:5.2,t:.065,mag:100,res:300,lade:3.6,streu:.1,n:1,w:12,durch:1,preis:0,form:2,lahm:.84},
 tesla:{name:'Tesla-Kanone',dmg:20,t:.42,mag:14,res:70,lade:2,streu:0,n:1,w:10,durch:0,preis:0,form:2,kette:6}};
export const WL=Object.keys(WAFFE);
export const PERK={tonic:{name:'Bass Tonic',text:'Drei Batterien mehr',preis:2500,farbe:'#ff3b52'},mate:{name:'Turbo Mate',text:'Lädt doppelt so schnell nach, läuft schneller',preis:2000,farbe:'#3dff8a'},doppel:{name:'Double Drop',text:'Schießt viel schneller',preis:2000,farbe:'#ffc93f'},wind:{name:'After Hour',text:'Steht einmal von selbst wieder auf',preis:1500,farbe:'#59e6ff'}};
export const DROP={muni:['Volle Munition','#3dff8a'],insta:['Ein Treffer reicht','#ff3b52'],doppelt:['Doppelte Punkte','#ffc93f'],bombe:['Kabumm','#ff7a1f'],herz:['Voll geladen','#59e6ff']};
export const PREIS={kiste:950,verst:5000};
// Wo im Zombie-Modus was steht
export const STATION=[{art:'waffe',id:'schrot',x:-10.7,z:-8.5},{art:'waffe',id:'smg',x:10.7,z:-8.5},{art:'waffe',id:'sturm',x:-10.7,z:8.5},{art:'waffe',id:'magnum',x:10.7,z:8.5},{art:'waffe',id:'sniper',x:-5.5,z:-14.7},{art:'verst',id:'verst',x:5.5,z:-14.7},{art:'perk',id:'tonic',x:-10.7,z:.6},{art:'perk',id:'mate',x:10.7,z:.6},{art:'perk',id:'doppel',x:-5.5,z:14.6},{art:'perk',id:'wind',x:5.5,z:14.6},{art:'kiste',id:'kiste',x:0,z:14.6}];
// Deckung im Duell: x, z, Breite, Tiefe. Punktsymmetrisch, damit niemand einen Vorteil hat.
export const DECKUNG=[[0,0,3,1],[-5.2,-3,1,2.8],[5.2,3,1,2.8],[4.6,-4.6,2.6,1],[-4.6,4.6,2.6,1],[-9.2,1.4,2,1],[9.2,-1.4,2,1],[0,-8.4,3.2,1],[0,8.4,3.2,1],[-7.4,-9.2,1.3,1.3],[7.4,9.2,1.3,1.3],[7.6,-10,1,2.4],[-7.6,10,1,2.4]].map(([x,z,w,d])=>({x,z,w,d}));
const START=[[0,13.2],[0,-13.2],[-9.8,-6.5],[9.8,6.5]];
export const RUNDENWAFFE=['pistole','smg','schrot','sturm','magnum','mg','sniper'];
export const neueWaffe=(id,voll=true)=>({id,mag:WAFFE[id].mag,res:voll?WAFFE[id].res:WAFFE[id].mag,up:0});
export const aktiv=s=>s.w.l[s.w.i];
export const magGr=w=>Math.round(WAFFE[w.id].mag*(1+.4*w.up));
export const ZOMBIE=s=>s.art==='zombie',DUELL=s=>s.art==='duell',NEU=s=>s.art==='zombie'||s.art==='duell';

export function ausruesten(s){s.w={l:[neueWaffe('pistole')],i:0,lad:0,cd:0,n:0,wi:0};s.ziel={x:0,z:0,an:false,hilf:true};s.kisteT=24;s.kisten=[];s.pd={};
 if(ZOMBIE(s)){s.z={runde:0,rest:0,ges:1,pause:4,spT:0};s.geld=500;s.perk={};s.drops=[];s.macht={insta:0,doppelt:0};s.kiste=null;s.nah=null;s.letzt={};s.h.max=s.h.hp=Math.max(3,s.h.max-1);s.truhe=0}
 if(DUELL(s)){s.d={nr:0,pause:0,st:{},ziel:5,aus:0};s.autos=[];s.deckung=DECKUNG;s.h.max=s.h.hp=100;s.truhe=0;s.bl={}}}

// ---------- Strahl gegen Saeulen, Deckung und Autos. Liefert die freie Strecke.
export function frei_(s,x,z,w,L,autos){const vx=Math.sin(w),vz=Math.cos(w);let b=L,a=null;
 const kreis=(cx,cz,r)=>{const dx=cx-x,dz=cz-z,t=dx*vx+dz*vz;if(t<0)return 1e9;const q=dx*dx+dz*dz-t*t;return q>r*r?1e9:Math.max(0,t-Math.sqrt(r*r-q))};
 for(const p of SAEULEN){const t=kreis(p[0],p[1],SR);if(t<b)b=t}
 for(const k of s.deckung||[]){const hx=k.w/2,hz=k.d/2;let t0=0,t1=b;for(const[o,v,h]of[[x-k.x,vx,hx],[z-k.z,vz,hz]]){if(Math.abs(v)<1e-6){if(Math.abs(o)>h){t0=1e9;break}}else{let p=(-h-o)/v,q=(h-o)/v;if(p>q)[p,q]=[q,p];t0=Math.max(t0,p);t1=Math.min(t1,q)}}if(t0<=t1&&t0<b)b=t0}
 if(autos)for(const k of s.autos)if(k.zust===0){const t=kreis(k.x,k.z,.95);if(t<b){b=t;a=k}}
 return[b,a]}
export const sicht=(s,a,b)=>{const d=hyp(b.x-a.x,b.z-a.z);return frei_(s,a.x,a.z,Math.atan2(b.x-a.x,b.z-a.z),d)[0]>=d-.05};
// Schiebt eine Figur aus der Deckung heraus
export function drueck(s,p,r){for(const k of s.deckung||[]){const dx=p.x-k.x,dz=p.z-k.z,ox=k.w/2+r-Math.abs(dx),oz=k.d/2+r-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)p.x+=ox*(dx<0?-1:1);else p.z+=oz*(dz<0?-1:1)}}}

export function nachladen(s){const w=aktiv(s);if(s.w.lad>0||w.mag>=magGr(w)||!(w.res>0||w.ewig))return false;s.w.lad=WAFFE[w.id].lade*(s.perk?.mate?.5:1);s.w.ladG=s.w.lad;E(s,'laden',{});return true}
export function wechsle(s,i){const n=s.w.l.length;if(n<2)return false;s.w.i=i===undefined?(s.w.i+1)%n:Math.min(i,n-1);s.w.lad=0;s.w.cd=.22;E(s,'wechsel',{});return true}
export function nimm(s,id,voll=true){const W=s.w,da=W.l.findIndex(w=>w.id===id);W.lad=0;W.cd=.25;if(da>=0){const w=W.l[da];w.mag=magGr(w);w.res=Math.round(WAFFE[id].res*(1+.4*w.up));W.i=da;return}
 const n=neueWaffe(id,voll);if(W.l.length<2){W.l.push(n);W.i=W.l.length-1}else if(NEU(s))W.l[W.i]=n;else{W.l[1]=n;W.i=1}}

const kraft=s=>ZOMBIE(s)?1/1.15:.4*(1+s.zeit/170);
export function schiesse(s,dt){const W=s.w,h=s.h,z=s.ziel;W.cd-=dt;const w=aktiv(s),A=WAFFE[w.id];
 if(W.lad>0){W.lad-=dt;if(W.lad<=0){const n=Math.min(magGr(w)-w.mag,w.ewig?999:w.res);w.mag+=n;if(!w.ewig)w.res-=n;E(s,'geladen',{})}}
 if(s.unten||!(z.x||z.z)){W.zielt=0;return}
 let wi=Math.atan2(z.x,z.z);
 // Zielhilfe fuer den Daumen: rastet leicht auf den naechsten sichtbaren Gegner ein
 if(z.hilf){let b=DUELL(s)?.13:.24,r=null;const l=DUELL(s)?Object.values(s.koop?.mit||{}).filter(m=>!m.unten):s.g;for(const e of l){if(e.hp<=0)continue;const d=hyp(e.x-h.x,e.z-h.z);if(d>A.w+.5)continue;const k=Math.abs(dreh(Math.atan2(e.x-h.x,e.z-h.z),wi));if(k<Math.min(b,.1+.9/d)&&sicht(s,h,e)){b=k;r=Math.atan2(e.x-h.x,e.z-h.z)}}if(r!==null)wi+=dreh(r,wi)*.85}
 W.wi=wi;W.zielt=.25;h.blick=wi;if(!z.an||s.sprung||W.cd>0||W.lad>0||DUELL(s)&&s.d.pause>0)return;
 if(w.mag<1){if(!nachladen(s)){W.cd=.35;E(s,'leer',{});if(!NEU(s)&&W.l.length>1){W.l.splice(W.i,1);W.i=0}}return}
 w.mag--;W.n++;W.cd=A.t/((s.perk?.doppel?1.45:1)*(s.rauch>0?1.25:1));feuer(s,h.x,h.z,wi,w,true)}
// Ein Schuss, auch fuer Mitspieler und Bot (dann nur Bild und Ton)
export function feuer(s,x,z,wi,w,echt,streu=0){const A=WAFFE[w.id];E(s,'abzug',{x,z,w:w.id,wi,up:w.up,fremd:!echt});const st=s.unten?0:1,treff=[];
 for(let i=0;i<A.n;i++){const a=wi+(s.rnd()+s.rnd()-1)*(A.streu+streu)*(w.up?.7:1),[L,auto]=frei_(s,x,z,a,A.w,echt&&!DUELL(s));let ende=L;const vx=Math.sin(a),vz=Math.cos(a),l=[];
  const ziele=DUELL(s)?(echt?Object.entries(s.koop?.mit||{}).filter(([,m])=>!m.unten).map(([k,m])=>({k,m,x:m.x,z:m.z,r:.42})):[]):s.g;
  for(const e of ziele){if(e.hp<=0||e.alter<.25)continue;const dx=e.x-x,dz=e.z-z,t=dx*vx+dz*vz;if(t<-.1||t>L+e.r)continue;if(Math.abs(dx*vz-dz*vx)<e.r+.12)l.push([t,e])}
  l.sort((p,q)=>p[0]-q[0]);const mx=1+A.durch+(w.up||0);let n=0;for(const[t,e]of l){if(n>=mx)break;n++;if(echt)treff.push([e,n]);if(n>=mx)ende=Math.max(.3,t-.1)}
  E(s,'kugel',{x0:x+vx*.7,z0:z+vz*.7,x1:x+vx*ende,z1:z+vz*ende,w:w.id,up:w.up,wand:ende>=L-.01&&L<A.w-.1,i});if(auto&&ende>=L-.01)s.triffAuto=auto}
 if(!st||!echt)return;const dmg=A.dmg*(1+1.5*(w.up||0));
 for(const[e,n]of treff){if(DUELL(s)){const v=Math.min(92,dmg*3.1);if(e.m.bot&&s.koop.rolle==='host')botTreffer(s,e.m,v);else s.pd[e.k]=Math.round(((s.pd[e.k]||0)+v)*10)/10;E(s,'pvpTreffer',{x:e.x,z:e.z,n:v})}else if(e.hp>0){schaden(s,e,dmg*(n>1?.75:1)*kraft(s)*(s.macht?.insta>0&&e.art!=='zfett'?999:1),'kugelw');if(A.kette){let a=e;const schon=new Set([e.id]);for(let i=0;i<A.kette;i++){let b=3.4,q=null;for(const g of s.g)if(g.hp>0&&!schon.has(g.id)){const d=hyp(g.x-a.x,g.z-a.z);if(d<b){b=d;q=g}}if(!q)break;schon.add(q.id);E(s,'blitz',{x0:a.x,z0:a.z,x1:q.x,z1:q.z,q:i});schaden(s,q,dmg*.7*kraft(s),'kugelw');a=q}}}}}

// Nahkampf im Zombie-Modus: geht von selbst, wenn einer direkt vor dir steht
export function messer(s){const h=s.h;let b=1.35,z=null;for(const e of s.g)if(e.hp>0&&e.alter>.4){const d=hyp(e.x-h.x,e.z-h.z)-e.r;if(d<b&&(s.w.zielt<=0||Math.abs(dreh(Math.atan2(e.x-h.x,e.z-h.z),h.blick))<1.2)){b=d;z=e}}if(!z)return false;E(s,'messer',{x:h.x,z:h.z,w:Math.atan2(z.x-h.x,z.z-h.z)});schaden(s,z,(s.macht.insta>0?999:9+s.z.runde),'messer');return true}
// ---------- Zombies
export const zTempo=(id,r)=>{const k=((id*7919)%100)/100,q=Math.min(1,(r-1)/11);return k<q*.85?(k<q*.45-.12?3.55:2.65)+Math.min(.5,r*.02):1.25+k*.5};
const zHP=r=>r<10?12+(r-1)*7:68*1.11**(r-9);
export const anzahl=(r,n)=>Math.min(110,Math.round((5+r*3+r*r*.12)*(1+.55*(n-1))));
function rand_(s){for(let i=0;i<30;i++){const w=s.rnd()*4|0,x=w<2?(w?1:-1)*(FELD.x-.2):(s.rnd()*2-1)*(FELD.x-.5),z=w<2?(s.rnd()*2-1)*(FELD.z-.5):(w-2?1:-1)*(FELD.z-.2);let d=hyp(x-s.h.x,z-s.h.z);if(s.koop)for(const m of Object.values(s.koop.mit))d=Math.min(d,hyp(x-m.x,z-m.z));if(d>5.5&&(d<15||i>20)&&frei(x,z))return[x,z]}return[s.h.x>0?-10:10,s.h.z>0?-14:14]}
export function geldFuer(s,n){s.geld+=n*(s.macht.doppelt>0?2:1);s.punkte+=n}
export function zTod(s,e){geldFuer(s,e.art==='zfett'?500:50);if(s.drops.length<2&&s.rnd()<.032){const l=Object.keys(DROP);s.drops.push({art:l[Math.floor(s.rnd()*l.length)],x:e.x,z:e.z,t:0})}}
export function zombie(s,dt){if(s.z.runde!==s.z.alt){s.z.alt=s.z.runde;const p=s.w.l.find(w=>w.id==='pistole');if(p)p.res=Math.max(p.res,WAFFE.pistole.res)}const h=s.h,Z=s.z,gast=s.koop?.rolle==='gast';s.ruhe+=dt;
 // Erholung: kurz nicht getroffen, dann laedt eine Batterie nach der anderen auf
 if(s.ruhe>4.5&&h.hp<h.max&&!s.unten){s.reg=(s.reg||0)+dt;if(s.reg>1.3){s.reg=0;h.hp++}}
 for(const k in s.macht)if(s.macht[k]>0)s.macht[k]-=dt;
 if(!gast){if(Z.pause>0){Z.pause-=dt;if(Z.pause<=0){Z.runde++;Z.ges=Z.rest=anzahl(Z.runde,spieler(s));Z.fett=Z.runde%5===0?Math.ceil(Z.runde/5):0;Z.spT=.5;E(s,'runde',{n:Z.runde})}}
  else{const mx=Math.min(38,16+Z.runde+4*(spieler(s)-1));if(Z.rest>0&&s.g.length<mx&&(Z.spT-=dt)<=0){Z.spT=Math.max(.12,1.25-Z.runde*.09);const[x,z]=rand_(s),fett=Z.fett>0&&Z.rest<Z.ges*.7;const e=spawn(s,fett?'zfett':'zombie',x,z);if(fett)Z.fett--;e.hp=e.max=Math.round(zHP(Z.runde)*(fett?9:1));Z.rest--}
   for(const e of s.g)if(e.hp>0){const l=[h,...(s.koop?Object.values(s.koop.mit):[])];if(l.every(m=>hyp(m.x-e.x,m.z-e.z)>17)){[e.x,e.z]=rand_(s);e.alter=0}}
   if(Z.rest<1&&!s.g.length){Z.pause=9;E(s,'rundeEnde',{n:Z.runde})}}}
 // Fallengelassenes
 for(const p of s.drops){p.t+=dt;if(!s.unten&&hyp(p.x-h.x,p.z-h.z)<1.1){p.t=99;E(s,'drop',{art_:p.art,x:p.x,z:p.z});if(p.art==='muni')for(const w of s.w.l){w.mag=magGr(w);w.res=Math.round(WAFFE[w.id].res*(1+.4*w.up))}if(p.art==='insta')s.macht.insta=18;if(p.art==='doppelt')s.macht.doppelt=22;if(p.art==='herz')h.hp=h.max;if(p.art==='bombe'){for(const e of [...s.g])if(e.hp>0)schaden(s,e,e.art==='zfett'?60:9999,'bombe');geldFuer(s,400)}}}s.drops=s.drops.filter(p=>p.t<20);
 // Kaufen: welche Station ist in Reichweite?
 s.nah=null;if(!s.unten){let b=1.75;for(const q of STATION){const d=hyp(q.x-h.x,q.z-h.z);if(d<b){b=d;s.nah=q}}}
 if(s.kiste){s.kiste.t+=dt;if(s.kiste.t>12)s.kiste=null}}
export function preis(s,q){if(!q)return 0;if(q.art==='waffe'){const w=s.w.l.find(w=>w.id===q.id);return w?Math.round(WAFFE[q.id].preis*(w.up?1.5:.5)/50)*50:WAFFE[q.id].preis}if(q.art==='perk')return s.perk[q.id]?0:PERK[q.id].preis;if(q.art==='verst'){const w=aktiv(s);return w.up>2?0:PREIS.verst*(w.up+1)}return s.kiste?0:PREIS.kiste}
export function kaufe(s){const q=s.nah;if(!q||s.unten)return false;const p=preis(s,q),h=s.h;if(q.art==='perk'&&s.perk[q.id]||q.art==='verst'&&aktiv(s).up>2)return false;
 if(q.art==='kiste'&&s.kiste){if(s.kiste.t<2.4)return false;nimm(s,s.kiste.id);s.kiste=null;E(s,'gekauft',{x:q.x,z:q.z,art_:'nimm'});return true}
 if(s.geld<p){E(s,'zuTeuer',{});return false}s.geld-=p;
 if(q.art==='waffe')nimm(s,q.id);
 if(q.art==='perk'){s.perk[q.id]=1;if(q.id==='tonic'){h.max+=3;h.hp=h.max}if(q.id==='wind')s.zweite++}
 if(q.art==='verst'){const w=aktiv(s);w.up++;w.mag=magGr(w);w.res=Math.round(WAFFE[w.id].res*(1+.4*w.up));s.w.lad=0}
 if(q.art==='kiste'){const l=WL.filter(k=>k!=='pistole'&&!s.w.l.some(w=>w.id===k)),g=l.flatMap(k=>k==='tesla'?[k]:[k,k]);s.kiste={t:0,id:g[Math.floor(s.rnd()*g.length)]}}
 E(s,'gekauft',{x:q.x,z:q.z,art_:q.art,id:q.id});return true}

// ---------- Duell: wer zuletzt steht, holt den Punkt. Der Gastgeber zaehlt.
export function neueRunde(s,nr,platz_){const h=s.h,D=s.d,p=START[platz_%4];D.nr=nr;D.pause=2.2;D.aus=0;h.x=p[0];h.z=p[1];h.vx=h.vz=0;h.hp=h.max=100;h.schutz=2.2;h.ladung=2;h.blick=p[1]>0?Math.PI:0;s.unten=0;s.sprung=null;s.rauch=s.husten=0;const id=RUNDENWAFFE[(nr-1)%RUNDENWAFFE.length];s.w.l=id==='pistole'?[neueWaffe('pistole')]:[neueWaffe(id),neueWaffe('pistole')];s.w.i=0;s.w.lad=0;s.w.cd=.3;E(s,'duellRunde',{n:nr,w:id,x:h.x,z:h.z})}
export function pvpSchaden(s,n,von){const h=s.h;if(s.unten||h.schutz>0||s.sprung||s.d.pause>0)return;h.hp=Math.max(0,Math.round((h.hp-n)*10)/10);s.ruhe=0;E(s,'getroffen',{x:h.x,z:h.z,n});if(h.hp<=0){s.unten=1;s.durch=von;E(s,'raus',{x:h.x,z:h.z})}}
// Bei zweien immer gegenueber, sonst reihum
export const platzNr=(ids,id,nr)=>{const l=[...ids].sort(),i=Math.max(0,l.indexOf(id));return l.length===2?(i+nr)%2:(i+nr)%4};
export function duell(s,dt){const D=s.d,h=s.h,K=s.koop;if(D.pause>0)D.pause-=dt;s.ruhe+=dt;
 if(s.ruhe>6&&h.hp<h.max&&!s.unten)h.hp=Math.min(h.max,h.hp+dt*7);if(!K||K.rolle==='gast'||D.ende)return;
 const l=[[s.ichId,{unten:s.unten}],...Object.entries(K.mit)],ids=l.map(q=>q[0]),neu=nr=>{neueRunde(s,nr,platzNr(ids,s.ichId,nr));for(const k in s.bots||{})botRunde(s,s.bots[k],platzNr(ids,k,nr))};
 for(const[k]of l)D.st[k]??=0;for(const k in D.st)if(!ids.includes(k))delete D.st[k];
 if(D.nr===0){if((D.wart=(D.wart||0)+dt)>1.2||s.bots&&!s.netz)neu(1);return}
 if(D.pause>0)return;
 if(D.aus>0){if((D.aus-=dt)<=0){const best=Object.entries(D.st).sort((a,b)=>b[1]-a[1])[0];if(best[1]>=D.ziel){D.ende=best[0];return}neu(D.nr+1)}return}
 const lebt=l.filter(([,m])=>!m.unten);if(l.length>1&&lebt.length<2){if(lebt[0])D.st[lebt[0][0]]++;D.aus=2.4;E(s,'punkt_',{k:lebt[0]?.[0]||''})}}
// ---------- Bots. Sie liegen wie echte Mitspieler in s.koop.mit und werden vom Gastgeber gerechnet.
const BN=['Bot Bassti','Bot Rita','Bot Keule'],BH=['klinge','nova','blitz'];
export function botsNeu(s,n,netz){s.netz=!!netz;s.bots={};for(let i=0;i<n;i++){const w=i/n*TAU,e=DUELL(s);s.bots['bot'+(i+1)]={bot:1,name:BN[i],held:BH[i],x:s.h.x+Math.sin(w)*1.6,z:s.h.z+Math.cos(w)*1.6,vx:0,vz:0,blick:0,hp:e?100:5,max:e?100:5,unten:false,sprung:false,hilfe:0,rauch:false,ziel:null,denk:0,cd:.8,sieht:0,schutz:1,dash:3,w:neueWaffe('pistole'),mag:12,lad:0,n:0,wi:0,pd:{},gehJ:0}}}
function botRunde(s,m,i){const p=START[i%4],id=RUNDENWAFFE[(s.d.nr-1)%RUNDENWAFFE.length];Object.assign(m,{x:p[0],z:p[1],vx:0,vz:0,hp:100,max:100,unten:false,sprung:false,blick:p[1]>0?Math.PI:0,ziel:null,denk:0,cd:2.8,sieht:0,schutz:2.2,dash:4,w:neueWaffe(id),mag:WAFFE[id].mag,lad:0})}
export function botTreffer(s,m,n){if(m.unten||m.schutz>0||s.d.pause>0)return;m.hp-=n;m.sauer=1.2;if(m.hp<=0){m.hp=0;m.unten=true;m.vx=m.vz=0;E(s,'raus',{x:m.x,z:m.z,bot:1,name:m.name})}}
export function botAua(s,m){if(m.unten||m.schutz>0)return;m.hp--;m.schutz=1.5;m.ruhe=0;if(m.hp<=0){m.hp=0;m.unten=true;m.hilfe=0;m.vx=m.vz=0;E(s,'botUnten',{x:m.x,z:m.z,name:m.name})}}
function gehe(s,m,x,z,v,dt){const dx=x-m.x,dz=z-m.z,q=hyp(dx,dz)||1,k=Math.min(1,q/.6);m.vx+=(dx/q*v*k-m.vx)*Math.min(1,dt*9);m.vz+=(dz/q*v*k-m.vz)*Math.min(1,dt*9)}
function koerper(s,m,dt){m.x=clamp(m.x+m.vx*dt,-FELD.x,FELD.x);m.z=clamp(m.z+m.vz*dt,-FELD.z,FELD.z);drueck(s,m,.42);for(const p of SAEULEN){const x=m.x-p[0],z=m.z-p[1],q=hyp(x,z),r=SR+.4;if(q<r&&q>1e-3){m.x=p[0]+x/q*r+z/q*.03;m.z=p[1]+z/q*r-x/q*.03}}for(const a of s.autos){const x=m.x-a.x,z=m.z-a.z,q=hyp(x,z);if(q<1.3&&q>1e-3){m.x=a.x+x/q*1.3+z/q*.03;m.z=a.z+z/q*1.3-x/q*.03}}}
function botFeuer(s,m,w,streu){m.mag--;m.n++;m.wi=w;feuer(s,m.x,m.z,w,m.w,false,streu)}
export function botsSchritt(s,dt){for(const k in s.bots){const m=s.bots[k];m.cd-=dt;m.dash-=dt;m.schutz=Math.max(0,m.schutz-dt);const A=WAFFE[m.w.id];if(m.lad>0&&(m.lad-=dt)<=0)m.mag=A.mag;if(m.mag<1&&m.lad<=0)m.lad=A.lade;if(DUELL(s))bot(s,m,dt,k);else helfer(s,m,dt)}}
// Mitspieler-Bot: bleibt in deiner Naehe, haelt Abstand zu Gegnern, schiesst und hilft auf
function helfer(s,m,dt){const alle=[{x:s.h.x,z:s.h.z,unten:s.unten,ich:1},...Object.values(s.koop.mit)];
 if(m.unten){const nah=alle.some(q=>q!==m&&!q.unten&&!q.bot&&hyp(q.x-m.x,q.z-m.z)<1.7)||alle.some(q=>q.bot&&q!==m&&!q.unten&&hyp(q.x-m.x,q.z-m.z)<1.3);m.hilfe=clamp(m.hilfe+(nah?dt/2.6:-dt*.15),0,1);m.vx=m.vz=0;if(m.hilfe>=1){m.unten=false;m.hilfe=0;m.hp=3;m.schutz=2;E(s,'botAuf',{x:m.x,z:m.z,name:m.name})}return}
 m.ruhe=(m.ruhe||0)+dt;if(m.ruhe>6&&m.hp<m.max){m.hp++;m.ruhe=3}
 if(ZOMBIE(s)){const id=['pistole','smg','smg','sturm','sturm','schrot','mg'][Math.min(6,Math.floor(s.z.runde/2))];if(m.w.id!==id){m.w=neueWaffe(id);m.mag=WAFFE[id].mag}m.w.up=s.z.runde>13?2:s.z.runde>8?1:0}
 const A=WAFFE[m.w.id];let b=1e9,z=null,fx=0,fz=0;for(const e of s.g){if(e.hp<=0||e.alter<.4)continue;const dx=e.x-m.x,dz=e.z-m.z,d=hyp(dx,dz)||1;if(d<b){b=d;z=e}if(d<3){fx-=dx/d*(3-d);fz-=dz/d*(3-d)}}
 const hilf=alle.find(q=>q.unten&&q!==m);if((m.gehJ-=dt)<=0){m.gehJ=1.2+s.rnd();const w=s.rnd()*TAU;m.ox=Math.sin(w)*2.6;m.oz=Math.cos(w)*2.6}
 const zx=hilf?hilf.x+.7:s.h.x+(m.ox||0),zz=hilf?hilf.z:s.h.z+(m.oz||0),q=hyp(zx-m.x,zz-m.z);let gx=(zx-m.x)/(q||1)*(q>.5?1:0),gz=(zz-m.z)/(q||1)*(q>.5?1:0);if(!hilf||b<1.3){gx+=fx*.9;gz+=fz*.9}const l=hyp(gx,gz);if(l>1){gx/=l;gz/=l}
 m.vx+=(gx*4.5-m.vx)*Math.min(1,dt*9);m.vz+=(gz*4.5-m.vz)*Math.min(1,dt*9);koerper(s,m,dt);
 const soll=z&&b<A.w?Math.atan2(z.x-m.x,z.z-m.z):hyp(m.vx,m.vz)>.4?Math.atan2(m.vx,m.vz):m.blick;m.blick+=dreh(soll,m.blick)*Math.min(1,dt*9);
 if(z&&b<A.w&&m.cd<=0&&m.lad<=0&&m.mag>0&&Math.abs(dreh(soll,m.blick))<.25&&sicht(s,m,z)){m.cd=A.t*1.7;botFeuer(s,m,m.blick,.06);s.vonBot=1;const l=s.koop.rolle;const g=s.geld,pu=s.punkte;schaden(s,z,A.dmg*(A.n>1?A.n*.6:1)*(1+1.5*(m.w.up||0))*kraft(s)*.7,'koop');if(ZOMBIE(s)){s.geld=g;s.punkte=pu}s.vonBot=0;void l}}
// Der Bot sucht Deckung, wenn er nachlaedt oder schwach ist, sonst eine Stelle mit Schusslinie. Fuehrst du, wird er besser.
function bot(s,m,dt,ich){if(m.unten)return;const D=s.d;if(D.pause>0||D.nr===0){m.vx=m.vz=0;return}
 let h=null,hk='',best=1e9;for(const[k,q]of[[s.ichId,{x:s.h.x,z:s.h.z,vx:s.h.vx,vz:s.h.vz,unten:s.unten}],...Object.entries(s.koop.mit)]){if(k===ich||q.unten)continue;const v=hyp(q.x-m.x,q.z-m.z)+(sicht(s,m,q)?0:5)+(k===m.gegner?-1.5:0);if(v<best){best=v;h=q;hk=k}}m.gegner=hk;if(!h){m.vx=m.vz=0;return}
 const mensch=Math.max(0,...Object.entries(D.st).filter(([k])=>!k.startsWith('bot')).map(q=>q[1])),k=clamp(.35+.13*(mensch-(D.st[ich]||0))+.04*D.nr,.1,1),A=WAFFE[m.w.id],d=hyp(h.x-m.x,h.z-m.z),los=sicht(s,m,h);
 m.sieht=los?m.sieht+dt:Math.max(0,m.sieht-dt*2);m.such=los?0:(m.such||0)+dt;const jagd=m.such>2.5;
 if((m.denk-=dt)<=0||!m.ziel||hyp(m.ziel.x-m.x,m.ziel.z-m.z)<.4){m.denk=.7+s.rnd()*.7;const weg=(m.lad>0||m.hp<35)&&!jagd;let b=-1e9;for(let i=0;i<18;i++){const w=s.rnd()*TAU,r=1.5+s.rnd()*4,p={x:clamp(m.x+Math.sin(w)*r,-FELD.x+.4,FELD.x-.4),z:clamp(m.z+Math.cos(w)*r,-FELD.z+.4,FELD.z-.4)},v0={...p};drueck(s,p,.45);if(p.x!==v0.x||p.z!==v0.z||!frei(p.x,p.z))continue;const q=hyp(p.x-h.x,p.z-h.z),si=sicht(s,p,h);let v=s.rnd()*1.5-(jagd?q*1.2:0)-Math.abs(q-Math.min(A.w*.6,6.5))*(weg?-.1:.5)+(si?1:-1)*(weg?-4:2.2);if(!sicht(s,m,p))v-=2;if(v>b){b=v;m.ziel=p}}}
 if(m.ziel){const dx=m.ziel.x-m.x,dz=m.ziel.z-m.z,q=hyp(dx,dz)||1,v=4.3;m.vx+=(dx/q*v-m.vx)*Math.min(1,dt*9);m.vz+=(dz/q*v-m.vz)*Math.min(1,dt*9)}
 if(m.sauer>0){m.sauer-=dt;if(m.dash<=0&&s.rnd()<k*.12){m.dash=4.5-k*1.5;const w=Math.atan2(m.vz,-m.vx);m.spr=.13;m.vx=Math.sin(w)*22;m.vz=Math.cos(w)*22;m.schutz=.2}}if(m.spr>0){m.spr-=dt;if(m.spr<=0){m.vx*=.15;m.vz*=.15}}m.sprung=m.spr>0;
 koerper(s,m,dt);
 const soll=los?Math.atan2(h.x+h.vx*.06-m.x,h.z+h.vz*.06-m.z):Math.atan2(m.vx,m.vz);m.blick+=dreh(soll,m.blick)*Math.min(1,dt*(6+k*7));
 if(los&&m.sieht>.5-.32*k&&d<A.w&&m.cd<=0&&m.lad<=0&&m.mag>0&&Math.abs(dreh(soll,m.blick))<.3){m.cd=A.t*(1.5-.4*k)+(A.t<.15&&m.mag%6===0?.35:0);const w=m.blick+(s.rnd()+s.rnd()-1)*(.25-.17*k);botFeuer(s,m,w,0);let n=0;for(let i=0;i<A.n;i++){const a=w+(s.rnd()+s.rnd()-1)*A.streu,vx=Math.sin(a),vz=Math.cos(a),dx=h.x-m.x,dz=h.z-m.z;if(dx*vx+dz*vz>0&&Math.abs(dx*vz-dz*vx)<.45)n++}
  if(n){const v=Math.min(80,A.dmg*2.6*n);if(hk===s.ichId)pvpSchaden(s,v,ich);else if(h.bot)botTreffer(s,h,v);else m.pd[hk]=Math.round(((m.pd[hk]||0)+v)*10)/10}}}
