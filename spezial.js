// Zwoelf besondere Zombies. Der Gastgeber fuehrt sie, ihre Wirkung auf den eigenen Spieler rechnet jeder selbst.
// zspiegl Spiegler   Kugeln von vorn prallen ab und kommen zurueck, von hinten ist er weich
// zstrom  Stromer    zwischen zweien steht ein Blitz, der Spieler trifft. Stirbt einer, laehmt der Knall alle Zombies ringsum
// zkleb   Kleber     zieht eine Schleimspur, in der man nur langsam vorankommt und nicht rutschen kann
// zdieb   Dieb       klaut Punkte und rennt weg. Wer ihn erwischt, bekommt mehr zurueck
// zpuppe  Puppenspieler haelt Abstand und fuehrt die naechsten Zombies an Faeden: schneller und zaeher. Stirbt er, fallen sie um
// zdeck   Deckenkriecher laeuft kopfueber an der Decke und laesst sich fallen
// zspalt  Spalter    stirbt nicht einfach, sondern zerfaellt in zwei Kriecher
// zschat  Schatten   fast unsichtbar, bis er dicht dran ist oder getroffen wird
// zheil   Heiler     heilt alle paar Sekunden alle Zombies ringsum
// zramm   Rammbock   stuermt geradeaus. Rennt er ins Leere oder gegen eine Wand, ist er benommen
// zmagn   Magnet     zieht Kugeln auf sich, die fuer Zombies neben ihm gedacht sind
// zweck   Wecker     tickt. Wer ihn nicht rechtzeitig erledigt, erlebt eine grosse Explosion
import{E,verletzt,spreng,schaden}from'./logik.js?v=a46f581a';import*as Wa from'./waffen.js?v=a46f581a';import*as K from'./karte.js?v=a46f581a';
const hyp=Math.hypot;
export const ALLE=['zspiegl','zstrom','zkleb','zdieb','zpuppe','zdeck','zspalt','zschat','zheil','zramm','zmagn','zweck'],IST=new Set(ALLE);
export const HP={zspiegl:1.7,zstrom:1.15,zkleb:1.9,zdieb:1.0,zpuppe:2.4,zdeck:1.2,zspalt:1.4,zschat:.85,zheil:1.6,zramm:2.6,zmagn:3.2,zweck:1.7},TEMPO={zspiegl:2,zstrom:2.3,zkleb:1.55,zdieb:3.7,zpuppe:2,zdeck:2.9,zspalt:2.1,zschat:2.7,zheil:2,zramm:2,zmagn:1.6,zweck:2.5};
export const REIF=7.2,LEIMR=.95,FADEN=8,FADN=5;
/* Welcher kommt? Mit der Runde kommen neue Arten dazu */const AB={zkleb:3,zdieb:4,zspiegl:5,zstrom:6,zdeck:7,zpuppe:8,zspalt:4,zschat:5,zheil:6,zramm:7,zmagn:8,zweck:9};
export function wahl(s){const r=s.z.runde,l=ALLE.filter(a=>r>=AB[a]&&s.g.filter(e=>e.art===a).length<(a==='zstrom'?3:a==='zpuppe'||a==='zdieb'?1:2));if(!l.length||s.g.filter(e=>IST.has(e.art)).length>=2+Math.floor(r/6)+(Wa.anzahlSp?.(s)||0))return null;return l[Math.floor(s.rnd()*l.length)]}
export const TICK=14,MAGR=3.4,HEILR=6;
const gast=s=>s.koop?.rolle==='gast',drin=(s,e)=>{const r=K.RAUM[K.raumVon(e.x,e.z)];return!!r&&!r.aussen&&!r.treppe};
/* Eigene Zuege. Rueckgabe: Laufrichtung, oder undefined = wie jeder Zombie */
export function zug(s,e,Z,d,ux,uz,dt){
 if(e.art==='zdieb'&&e.zust==='sturm'){if(!gast(s)){if(e.t<=0){e.hp=0;e.weg_=1;E(s,'diebWeg',{x:e.x,z:e.z});return[0,0]}if((e.fT=(e.fT||0)-dt)<=0){e.fT=1.2;let b=null,g=-1;for(const q of K.EIN){if(!s.z.da.has(q.r))continue;const w=hyp(q.x-Z.x,q.z-Z.z)-hyp(q.x-e.x,q.z-e.z)*.35;if(w>g){g=w;b=q}}if(b)e.ff=K.feld(s,[{x:b.x+(b.nx||0)*1.3,z:b.z+(b.nz||0)*1.3}],e.ff)}}
  const q=e.ff&&K.richtung(s,e.ff,e.x,e.z),r=q||[-ux,-uz],w=Math.atan2(r[0],r[1]);e.blick+=Math.atan2(Math.sin(w-e.blick),Math.cos(w-e.blick))*Math.min(1,dt*9);return[r[0]*1.12,r[1]*1.12]}
 if(e.art==='zramm'){if(e.zust==='komm'&&!gast(s)&&e.t<=0&&e.sieht&&d>3&&d<11){e.zust='sturm';e.t=1.75}
  if(e.zust==='sturm'){if(!e.wx&&!e.wz||e.t>1.05){e.wx=ux;e.wz=uz;e.blick=Math.atan2(ux,uz)}if(!e.an_){e.an_=1;E(s,'rammAn',{x:e.x,z:e.z})}if(e.t>.98)return[0,0];const h=s.h;if(!e.tr&&!s.unten&&hyp(h.x-e.x,h.z-e.z)<e.r+.55&&!(h.schutz>0)&&!s.sprung){e.tr=1;verletzt(s);h.vx+=e.wx*15;h.vz+=e.wz*15;E(s,'ramm',{x:h.x,z:h.z})}
   if(!gast(s)){const w=hyp(e.x-(e.lx_??e.x-9),e.z-(e.lz_??e.z));e.st_=w<dt*3?(e.st_||0)+dt:0;e.lx_=e.x;e.lz_=e.z;if(e.t<=0||e.st_>.10){e.zust='benommen';e.t=e.st_>.10?2.6:1.5;if(e.st_>.10)E(s,'rammWand',{x:e.x,z:e.z});e.st_=0}}return[e.wx*5,e.wz*5]}
  if(e.zust==='benommen'){e.an_=e.tr=0;e.wx=e.wz=0;e.lx_=e.lz_=undefined;if(!gast(s)&&e.t<=0){e.zust='komm';e.t=4+s.rnd()*2}return[0,0]}return}
 if(e.art==='zheil'){if(e.zust==='komm'&&!gast(s)&&e.t<=0&&e.alter>1&&s.g.some(o=>o!==e&&o.hp>0&&o.hp<o.max*.98&&hyp(o.x-e.x,o.z-e.z)<HEILR)){e.zust='pump';e.t=.8}if(e.zust==='pump'){e.blick=Math.atan2(ux,uz);if(!e.he_){e.he_=1;E(s,'heilAn',{x:e.x,z:e.z})}if(e.t<=0){e.he_=0;E(s,'heilt',{x:e.x,z:e.z,r:HEILR});if(!gast(s))for(const o of s.g)if(o.hp>0&&o!==e&&hyp(o.x-e.x,o.z-e.z)<HEILR)o.hp=Math.min(o.max,o.hp+o.max*(o.art==='boss'?.012:.35));e.zust='komm';e.t=4.5+s.rnd()}return[0,0]}if(e.sieht&&d<5)return[-ux*.85,-uz*.85];return}
 if(e.art==='zpuppe'&&e.zust==='komm'&&e.sieht){e.blick=Math.atan2(ux,uz);if(!gast(s)&&e.t<=0&&s.g.length<36){e.t=9+s.rnd()*3;for(let i=0;i<2;i++)Wa.zNeu(s,'zombie');E(s,'puppeRuf',{x:e.x,z:e.z})}e.skT=(e.skT||0)-1;if(e.skT<0){e.skT=8;e.sieht=d<13&&Wa.sicht(s,e,Z)}if(d<5.5)return[-ux*.9,-uz*.9];if(d<9)return[uz*.35*(e.id%2?1:-1),-ux*.35*(e.id%2?1:-1)]}
 if(e.art==='zdeck'){if(e.zust==='komm'&&!e.unt&&!gast(s)&&e.alter>.4){if(drin(s,e)){e.zust='spring';e.t=30}else return}
  if(e.zust==='spring'){const w=Math.atan2(ux,uz);e.blick=w;if(!gast(s)){if(!drin(s,e)&&(e.dr_=(e.dr_||0)+dt)>.4||e.t<=0){e.zust='komm';e.unt=1;return}if(d<1.1||e.hp<e.max*.55){e.zust='benommen';e.t=.62}}const q=Wa.weg(s,e,Z,ux,uz,d);return d<.4?[0,0]:q}
  if(e.zust==='benommen'){if(!e.bn_){e.bn_=1;s.gefahr.push({x:e.x,z:e.z,r:1.35,t:Math.max(.1,e.t),d:Math.max(.1,e.t),von:e.id})}if(!gast(s)&&e.t<=0){e.zust='komm';e.unt=1;e.pause=.7}return[0,0]}}}
/* Der Dieb hat zugeschlagen */
export function klau(s,e){const n=Math.min(1500,Math.round(s.geld*.18/10)*10);e.zust='sturm';e.t=13;e.fT=0;if(n<=0)return;s.geld-=n;(s.raub??={})[e.id]={n,t:13};E(s,'dieb',{x:e.x,z:e.z,n})}
/* Wer haengt an welchem Puppenspieler? Aus den Stellen gerechnet, darum bei allen gleich */
export const puppen=(s,e)=>s.g.filter(o=>o!==e&&o.hp>0&&o.art!=='boss'&&o.art!=='zpuppe'&&hyp(o.x-e.x,o.z-e.z)<FADEN).sort((a,b)=>hyp(a.x-e.x,a.z-e.z)-hyp(b.x-e.x,b.z-e.z)).slice(0,FADN);
export const paare=s=>{const l=s.g.filter(e=>e.art==='zstrom'&&e.hp>0&&e.alter>.6),o=[];for(let i=0;i<l.length;i++)for(let j=i+1;j<l.length&&o.length<4;j++)if(hyp(l[i].x-l[j].x,l[i].z-l[j].z)<REIF)o.push([l[i],l[j]]);return o};
export function takt(s,dt){const h=s.h;if(s.horde&&!s.unten)for(const e of s.g)if(e.hp>0&&e.art!=='boss'&&e.zust!=='steigt'){const x=e.x-h.x,z=e.z-h.z,d=hyp(x,z);if(d<.78){const q=(.78-d)/(d||1);e.x+=(d?x:.1)*q;e.z+=z*q}}s.leimT=Math.max(0,(s.leimT||0)-dt);let sp=0;for(const e of s.g)if(IST.has(e.art)){sp=1;break}/* Wecker: laeuft bei jedem gleich ab, gezaehlt ab dem Erscheinen */if(sp)for(const e of s.g){if(e.art==='zmagn'&&e.hp>0)for(const o of s.g)if(o!==e&&o.hp>0&&o.art!=='boss'&&hyp(o.x-e.x,o.z-e.z)<MAGR){o.magT=s.zeit+.12;o.magV=e}if(e.art==='zweck'&&e.hp>0&&e.alter>TICK&&!e.bum){e.bum=1;E(s,'explosion',{x:e.x,z:e.z,r:4});s.gefahr.push({x:e.x,z:e.z,r:3.9,t:.02,d:.02,nur:0,we:1});if(!gast(s)){for(const o of s.g)if(o!==e&&o.hp>0&&o.art!=='boss'&&hyp(o.x-e.x,o.z-e.z)<3.6)o.starr=Math.max(o.starr||0,1.5);e.hp=0;e.weg_=1}}}if(!sp&&!s.leim?.length&&!s.raub)return;
 /* Strom zwischen zwei Stromern */for(const[a,b]of s.strP=paare(s)){const vx=b.x-a.x,vz=b.z-a.z,l=vx*vx+vz*vz||1,t=Math.max(0,Math.min(1,((h.x-a.x)*vx+(h.z-a.z)*vz)/l));if(!s.unten&&!(h.schutz>0)&&hyp(h.x-a.x-vx*t,h.z-a.z-vz*t)<.38){const v=h.hp;verletzt(s);if(h.hp<v){h.ladung=Math.max(0,h.ladung-1);E(s,'stromschlag',{x:h.x,z:h.z})}}}
 /* Schleimspur */const L=s.leim??=[];for(const e of s.g)if(e.art==='zkleb'&&e.hp>0&&e.alter>.5&&(e.zust==='komm'||e.zust==='hol')&&(!e.lx||hyp(e.x-e.lx,e.z-e.lz)>.85)){e.lx=e.x;e.lz=e.z;if(L.length>44)L.shift();L.push({x:e.x,z:e.z,t:7.5,g:.8+((e.id*7+L.length*13)%10)*.045})}
 for(let i=L.length;i--;){const p=L[i];if((p.t-=dt)<=0){L.splice(i,1);continue}if(!s.unten&&!spreng(s)&&p.t<7.2&&hyp(p.x-h.x,p.z-h.z)<LEIMR*p.g){if(!s.leimT)E(s,'klebt',{x:h.x,z:h.z});s.leimT=.12}}
 for(const e of s.g)if(e.art==='zpuppe'&&e.hp>0)for(const o of e.pu_=puppen(s,e))o.pupT=s.zeit+.15;
 /* Beute zurueck, wenn der Dieb faellt */if(s.raub){let n=0;for(const id in s.raub){const e=s.g.find(e=>e.id==id&&e.hp>0),q=s.raub[id];if(e){q.x=e.x;q.z=e.z;q.t=e.t;n++;continue}if(q.t>.35){const m=Math.round(q.n*1.5/10)*10;s.geld+=m;E(s,'beute',{x:q.x??h.x,z:q.z??h.z,n:m})}delete s.raub[id]}if(!n&&!Object.keys(s.raub).length)s.raub=null}}
/* Schaden nach Art. w = Winkel, v = wie weit von vorn geschossen (1 vorn, -1 hinten) */
export function panzer(s,e,vorn,q){if(e.art==='zspiegl'&&q==='kugelw')return vorn>.25?.10:vorn<-.2?1.7:.8;if(e.art==='zdeck'&&e.zust==='spring')return 1.25;if(e.art==='zramm')return e.zust==='benommen'?2.4:vorn>.3?.45:1.3;return 1}
/* Kugeln fuer einen Zombie neben dem Magneten: der groesste Teil geht an den Magneten */
export function magnet(s,e,n){const m=e.magV;if(!m||m.hp<=0||m===e)return n;E(s,'magnet',{x:e.x,z:e.z,x1:m.x,z1:m.z});m.magK=1;schaden(s,m,n*.6,'magnet');m.magK=0;return n*.35}
export function zurueck(s,e){const h=s.h,t=s.zeit;if(t<(e.zuT||0))return;e.zuT=t+.42;const x=h.x-e.x,z=h.z-e.z,d=hyp(x,z)||1;if(d>1.6)s.schuss.push({x:e.x+x/d*.6,z:e.z+z/d*.6,vx:x/d*6.4,vz:z/d*6.4,t:0,gl:1});E(s,'spiegel',{x:e.x+x/d*.45,z:e.z+z/d*.45})}
/* Nach dem Tod: nur beim Gastgeber */
export function tod(s,e){if(e.art==='zspalt')for(let i=0;i<2;i++){const o=Wa.zNeu(s,'zkrabb');o.x=e.x+(i?.4:-.4);o.z=e.z+(i?.2:-.2);o.hp=o.max=Math.max(1,Math.round(e.max*.35));o.zust='komm';o.t=0;o.frei=0;o.starr=.45}if(e.art==='zstrom'){for(const o of s.g)if(o.hp>0&&o.art!=='boss'&&hyp(o.x-e.x,o.z-e.z)<3.4)o.starr=Math.max(o.starr||0,2.6)}if(e.art==='zpuppe')for(const o of puppen(s,e))o.starr=Math.max(o.starr||0,3.8)}
