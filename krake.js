// Der Krake: Boss der Sturmfeste. Er lebt im Meer und kommt nie an Land.
// Abgetaucht (spring): nur sein Schatten ist zu sehen. Er schickt Fangarme (Gegner 'ztent') an die Kaimauern, die auf den Boden schlagen oder darueber wischen.
// Aufgetaucht (komm, salve, pump, bass): jetzt ist der Kopf verwundbar. Er spuckt Tinte, zieht Boote in einen Strudel und bruellt Wellen. Wer im Boot sitzt, trifft das Auge und macht mehr Schaden.
// Zustaende wechselt nur der Gastgeber. Was ein Zustand anrichtet, rechnet jedes Geraet fuer die eigene Figur (ein, dann denkt/arm).
import{E,verletzt,spawn,schaden}from'./logik.js?v=5ffc2894';import*as Wa from'./waffen.js?v=5ffc2894';import*as K from'./karte.js?v=5ffc2894';
const hyp=Math.hypot,TAU=Math.PI*2,S=Math.sin,C=Math.cos,cl=(v,a,b)=>Math.max(a,Math.min(b,v));
export const RUHE=1.3,LANG=7.4,WISCH=6.2,AUF=17,SOG=15,BOOTPLUS=1.6;
/* Wo ein Bot stehen soll: aufgetaucht an der Kante vor dem Kopf, sonst schraeg neben einem Fangarm */
export function platz(s,m,i){const e=s.boss;if(!e||s.warte>0)return null;const q=j=>{for(const a of[0,1.6,-1.6,3.2,-3.2]){const p=j(a+(i-1)*1.7);if(K.raumVon(p[0],p[1])>=0&&K.frei(s,p[0],p[1],.4))return p}return null};if(e.zust!=='spring'){const[x,z,d]=ufer(e.x,e.z),w=Math.atan2(x-e.x,z-e.z);return d>14?null:q(a=>[x+S(w)*1.5+C(w)*a,z+C(w)*1.5-S(w)*a])}
 let b=null,g=34;for(const o of s.g)if(o.art==='ztent'&&o.hp>0&&o.zust!=='faellt'){const d=hyp(o.x-m.x,o.z-m.z)+(o.id%3===i?-6:0);if(d<g){g=d;b=o}}if(!b)return null;const w=b.w0??b.blick;return q(a=>[b.x+S(w)*3.4+C(w)*(a||2)*1.4,b.z+C(w)*3.4-S(w)*(a||2)*1.4])}
export const ist=s=>s.bossArt==='krake'&&!!s.boss;
/* unter Wasser: nicht anvisieren, nicht treffen */
export const zu=(s,e)=>e.art==='boss'&&s.bossArt==='krake'&&(e.zust==='spring'||s.warte>0)||e.art==='ztent'&&e.zust==='steigt';
const gast=s=>s.koop?.rolle==='gast',oben=()=>K.RAUM.filter(r=>r.e===K.SEE.e&&!r.treppe);
/* naechster Punkt an Land */
export function ufer(x,z){let b=1e9,g=[x,z];for(const r of oben()){const a=cl(x,r.x0,r.x1),c=cl(z,r.z0,r.z1),d=hyp(a-x,c-z);if(d<b){b=d;g=[a,c]}}return[g[0],g[1],b]}
const wohin=(e)=>{const[x,z]=ufer(e.x,e.z);return Math.atan2(x-e.x,z-e.z)};
/* Stelle an einer Kante nahe bei p, an der ein Arm ins Freie schlagen kann */
function kante(s,p,andere){const l=[];for(const r of oben()){if(!r.aussen||p.x<r.x0-9||p.x>r.x1+9||p.z<r.z0-9||p.z>r.z1+9)continue;const n=1.15;for(let i=0;i<4;i++){const v=i<2,len=v?r.z1-r.z0:r.x1-r.x0;for(let a=1.6;a<len-1.5;a+=1.5){const x=v?(i?r.x1+n:r.x0-n):r.x0+a,z=v?r.z0+a:(i===3?r.z1+n:r.z0-n),w=v?(i?-Math.PI/2:Math.PI/2):(i===3?Math.PI:0);if(ufer(x,z)[2]<n-.2||K.raumVon(x+S(w)*(n+.8),z+C(w)*(n+.8))<0)continue;if(andere.some(e=>hyp(e.x-x,e.z-z)<3.4))continue;const f=Wa.frei_(s,x,z,w,4.4,null,null,-1,-1,1)[0];if(f<4.2)continue;const vx=p.x-x,vz=p.z-z,vor=vx*S(w)+vz*C(w),quer=Math.abs(vx*C(w)-vz*S(w));l.push([Math.abs(vor-4)*.8+quer+s.rnd()*2.2,x,z,w])}}}
 l.sort((a,b)=>a[0]-b[0]);return l[0]}
/* Wo der Kopf auftaucht: im Wasser, vier bis acht Meter vor der Kante, moeglichst nahe an den Leuten */
function stelle(s){const l=Wa.leute(s),p=l[Math.floor(s.rnd()*l.length)]||s.h,q=K.SEE;let b=1e9,g=null;for(let i=0;i<120;i++){const w=s.rnd()*TAU,r=5+s.rnd()*22,x=p.x+S(w)*r,z=p.z+C(w)*r;if(x<q.x0+2||x>q.x1-2||z<q.z0+2||z>q.z1-2)continue;const u=ufer(x,z);if(u[2]<3.6||u[2]>8)continue;const f=Wa.frei_(s,u[0]-S(Math.atan2(x-u[0],z-u[1]))*2,u[1]-C(Math.atan2(x-u[0],z-u[1]))*2,Math.atan2(x-u[0],z-u[1]),3,null,null,-1,-1,1)[0],v=r+Math.abs(u[2]-4.6)*1.5+(f<2.8?14:0)+(z>p.z+1?3:0);if(v<b){b=v;g=[x,z]}}return g||[p.x,q.z1-3]}
export function rein(s,e){const[x,z]=stelle(s);e.x=x;e.z=z;e.zust='spring';e.t=3;e.blick=wohin(e);e.arme=0}
/* Arme rufen */
function rufe(s,e,n){const da=s.g.filter(o=>o.art==='ztent'&&o.hp>0),l=Wa.leute(s);for(let i=0;i<n&&da.length<7;i++){const p=l[i%Math.max(1,l.length)];if(!p)break;const k=kante(s,p.fa?{x:ufer(p.x,p.z)[0],z:ufer(p.x,p.z)[1]}:p,da);if(!k)continue;const o=spawn(s,'ztent',k[1],k[2]);o.hp=o.max=Math.round(Wa.zHPn(s)*5.5);o.zust='steigt';o.t=1.2+i*.35;o.blick=k[3];o.frei=1;da.push(o)}return da.length}
const wut=e=>e.hp/e.max<.34?2:e.hp/e.max<.67?1:0;
const gef=(s,x,z,r,t,o={})=>s.gefahr.push({x,z,r,t,d:t,...o});
const leben=s=>s.unten||s.geist?0:1;
/* Der Zustand hat gerade gewechselt: laeuft auf jedem Geraet einmal */
function ein(s,e){const h=s.h,z=e.zust;e.n=0;
 if(z==='steigt'){E(s,'krake',{k:'auf',x:e.x,z:e.z});if(e.ab)s.ringe.push({x:e.x,z:e.z,r:2.4,max:11,v:6});e.ab=1}
 if(z==='salve'){E(s,'krake',{k:'tinte',x:e.x,z:e.z});for(const m of Wa.leuteB(s,e)){if(hyp(m.x-e.x,m.z-e.z)>30)continue;const n=5+wut(e)*2;for(let i=0;i<n;i++){const w=s.rnd()*TAU,r=i?1+s.rnd()*4:0,x=m.x+(m.vx||0)*.5+S(w)*r,q=m.z+(m.vz||0)*.5+C(w)*r;if(K.raumVon(x,q)>=0||m.fa)gef(s,x,q,1.25,1.15+i*.13,{sl:K.raumVon(x,q)>=0?1:0,ti:1})}}}
 if(z==='pump')E(s,'krake',{k:'sog',x:e.x,z:e.z});
 if(z==='bass')E(s,'krake',{k:'holt',x:e.x,z:e.z});
 if(z==='benommen')E(s,'benommen',{x:e.x,z:e.z});
 if(z==='spring'&&e.alter>1)E(s,'krake',{k:'ab',x:e.x,z:e.z})}
export function denkt(s,e,dt){const G=gast(s),h=s.h,W=wut(e);e.t-=dt;if(e.zA!==e.zust){e.zA=e.zust;ein(s,e)}const d=hyp(h.x-e.x,h.z-e.z)||1;
 if(W>(e.wut||0)){e.wut=W;E(s,'bruell',{x:e.x,z:e.z});if(!G)for(let i=0;i<3+W*2;i++)Wa.zNeu(s,'zombie')}
 /* Blick folgt den Leuten */if(e.zust!=='spring'){const Z=Wa.leuteB(s,e)[0]||h,w=Math.atan2(Z.x-e.x,Z.z-e.z);e.blick+=cl(Math.atan2(S(w-e.blick),C(w-e.blick)),-1.5*dt,1.5*dt)}
 /* Strudel zieht Boote und alle, die nah an der Kante stehen */if(e.zust==='pump'&&e.t<3.6&&e.t>.3&&leben(s)&&d<SOG){const k=(1-d/SOG);if(s.fa?.art==='boot'){const f=s.fa;f.x+=(e.x-f.x)/d*(3.2+W)*k*dt*1.6;f.z+=(e.z-f.z)/d*(3.2+W)*k*dt*1.6;f.w+=dt*1.5*k;if(d<3.1){f.x-=(e.x-f.x)/d*.9;f.z-=(e.z-f.z)/d*.9;f.v=-7;verletzt(s,h.x,h.z);E(s,'krake',{k:'biss',x:h.x,z:h.z})}}}
 /* Ruf: drei Wellen ueber das Deck, drueberspringen */if(e.zust==='bass'&&e.n<1+W&&e.t<1.7-e.n*.62){e.n++;s.ringe.push({x:e.x,z:e.z,r:2.2,max:15,v:7.4});E(s,'krake',{k:'ruf',x:e.x,z:e.z})}
 /* im Boot gerammt */if(e.zust!=='spring'&&s.fa?.art==='boot'&&d<2.6){const f=s.fa;f.x+=(f.x-e.x)/d*(2.6-d);f.z+=(f.z-e.z)/d*(2.6-d);f.v*=.5}
 if(G)return;
 if(e.zust==='spring'){/* schwimmt als Schatten umher und wartet auf seine Arme */
  if(e.t<=0&&!e.arme){e.arme=1;e.t=24;const n=rufe(s,e,Math.min(6,2+Wa.leute(s).length+W));if(!n)e.t=1;[e.wx,e.wz]=stelle(s)}
  else if(e.arme){const da=s.g.some(o=>o.art==='ztent'&&o.hp>0);if(e.wx!==undefined){const x=e.wx-e.x,z=e.wz-e.z,l=hyp(x,z);if(l>.3&&!da||l>.3&&e.t<6){const v=Math.min(l,dt*9);e.x+=x/l*v;e.z+=z/l*v}}if(!da&&e.t>2.2)e.t=2.2;if(e.t<=0){for(const o of s.g)if(o.art==='ztent'&&o.hp>0&&o.zust!=='faellt'){o.zust='faellt';o.t=.9}if(e.wx!==undefined){e.x=e.wx;e.z=e.wz}e.blick=wohin(e);e.zust='steigt';e.t=1.7;e.hp0=e.hp}}return}
 if(e.zust==='steigt'){if(e.t<=0){e.zust='komm';e.t=1;e.zeit=AUF+W*2;e.nr=Math.floor(s.rnd()*3)}return}
 e.zeit-=dt;if(e.zust!=='benommen'&&e.hp0-e.hp>e.max*.17&&!e.bn){e.bn=1;e.zust='benommen';e.t=3.4;return}
 if(e.t>0)return;
 if(e.zust!=='komm'){e.zust='komm';e.t=e.bn&&e.zeit<6?.1:.9;return}
 if(e.zeit<=0||e.bn&&e.zeit<6){e.zust='spring';e.t=2.4;e.arme=0;e.bn=0;return}
 const imB=Wa.leute(s).some(m=>m.fa?.art==='boot'&&hyp(m.x-e.x,m.z-e.z)<SOG),P=['salve','bass',imB?'pump':'salve'];e.nr++;e.zust=P[e.nr%3];e.t={salve:2.4,bass:2.6+W*.6,pump:4.2}[e.zust]}
/* Ein Fangarm */
export function arm(s,e,dt){const G=gast(s),h=s.h;e.t-=dt;e.vx=e.vz=0;/* nichts verschiebt einen Arm, auch kein schwarzes Loch */if(!G&&e.px!==undefined&&e.zA===e.zust){e.x=e.px;e.z=e.pz}if(e.zA!==e.zust){e.zA=e.zust;e.n=0;if(e.w0===undefined||e.zust==='steigt'){e.w0=wohin(e);e.blick=e.w0;e.px=e.x;e.pz=e.z}
   if(e.zust==='steigt')E(s,'arm',{k:'auf',x:e.x,z:e.z,id:e.id});
   if(e.zust==='ziel'){for(let i=0;i<5;i++)gef(s,e.x+S(e.w0)*(1.9+i*1.3),e.z+C(e.w0)*(1.9+i*1.3),.95,1.12+i*.012,{nur:1,arm:e.id,von:e.id})}
   if(e.zust==='zielt'){for(let i=0;i<5;i++){const w=e.w0-1.0+i*.5;gef(s,e.x+S(w)*4,e.z+C(w)*4,1.45,.95+i*.12,{nur:1,von:e.id})}}
   if(e.zust==='schlag')E(s,'arm',{k:'schlag',x:e.x+S(e.w0)*4,z:e.z+C(e.w0)*4,w:e.w0});
   if(e.zust==='sturm')E(s,'arm',{k:'wisch',x:e.x+S(e.w0)*3,z:e.z+C(e.w0)*3})}
 const x=h.x-e.x,z=h.z-e.z;
 /* Schlag: alles unter dem Arm */if(e.zust==='schlag'&&e.t>1.75&&!e.n&&leben(s)){const l=x*S(e.w0)+z*C(e.w0),q=Math.abs(x*C(e.w0)-z*S(e.w0));if(l>0&&l<LANG&&q<.95&&!(s.sprung&&s.sprung.t<.5)){e.n=1;verletzt(s,h.x,h.z);h.vx+=(x*C(e.w0)-z*S(e.w0)>0?1:-1)*C(e.w0)*6;h.vz-=(x*C(e.w0)-z*S(e.w0)>0?1:-1)*S(e.w0)*6}}
 /* Wischen: von links nach rechts, drueber springen */if(e.zust==='sturm'&&!e.n&&leben(s)){const w=e.w0-1.15+2.3*cl((1.15-e.t)/.95,0,1),l=hyp(x,z),q=Math.atan2(x,z)-w,a=Math.abs(Math.atan2(S(q),C(q)));if(l<WISCH&&l>.6&&a*l<.8&&!s.sprung&&!s.huerde){e.n=1;verletzt(s,h.x,h.z);h.vx+=C(w)*7;h.vz-=S(w)*7}}
 if(G)return;
 if(e.t>0)return;const Z=Wa.leuteB(s,e)[0]||h,d=hyp(Z.x-e.x,Z.z-e.z);
 if(e.zust==='steigt'){e.zust='hol';e.t=.5+s.rnd()*.9}
 else if(e.zust==='hol'){e.nr=(e.nr||Math.floor(s.rnd()*3))+1;if(d<9.5){e.zust=e.nr%3===0?'zielt':'ziel';e.t=e.zust==='ziel'?1.12:1.3}else{/* niemand da: woanders auftauchen */e.leer=(e.leer||0)+1;e.t=.8;if(e.leer>3){e.leer=0;const k=kante(s,Z.fa?{x:ufer(Z.x,Z.z)[0],z:ufer(Z.x,Z.z)[1]}:Z,s.g.filter(o=>o!==e&&o.art==='ztent'));if(k){e.zust='faellt';e.t=.9;e.neu=k}}}}
 else if(e.zust==='ziel'){e.zust='schlag';e.t=2.15}
 else if(e.zust==='zielt'){e.zust='sturm';e.t=1.15}
 else if(e.zust==='schlag'||e.zust==='sturm'){e.zust='hol';e.t=RUHE*(.7+s.rnd()*.6)}
 else if(e.zust==='faellt'){if(e.neu){e.x=e.neu[1];e.z=e.neu[2];e.w0=e.blick=e.neu[3];e.neu=null;e.zust='steigt';e.t=1.2}else{e.hp=0;e.weg_=1}}}
/* 0 = nichts geht durch. Liegt der Arm nach dem Schlag am Boden, trifft man ihn doppelt */
export function schwach(s,e,w){if(e.art==='ztent')return e.zust==='steigt'?0:e.zust==='schlag'?2:1;if(e.zust==='spring')return 0;const f=(e.zust==='benommen'?2:e.zust==='steigt'?.5:1);return f*(w?.fa?.art==='boot'||s.wer===undefined&&s.fa?.art==='boot'?BOOTPLUS:1)}
/* Ein Arm ist ab: das tut auch dem Kopf weh. Ist der Kopf tot, sinken alle Arme */
export function tod(s,e){if(e.art==='ztent'&&s.boss&&s.bossArt==='krake'&&!gast(s)){const b=s.boss;b.hp=Math.max(1,b.hp-b.max*.025)}if(e.art==='boss')for(const o of s.g)if(o.art==='ztent'&&o.hp>0){o.zust='faellt';o.t=.9;o.neu=null}}
