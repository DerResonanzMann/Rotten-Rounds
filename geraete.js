// Aufstellbare Geraete (Ausruestung): Flammenturm, Blitzspule, Heilstation, Lockpuppe, Kampfdrohne, Saegefalle, Schutzkuppel, Frostmine. Das Geschuetz selbst steht in waffen.js.
// Ein Geraet liegt in s.turm: {x,z,w,mun,a}. mun = Rest in Prozent, a = Platz in Ki.ART. Verbesserungen und Auswahl in kits.js, Bild in geraetebild.js
import{E}from'./logik.js?v=61160334';import*as Wa from'./waffen.js?v=61160334';import*as Ki from'./kits.js?v=61160334';import*as K from'./karte.js?v=61160334';
const hyp=Math.hypot,min=Math.min,max=Math.max,HP=s=>Wa.zHP(max(1,s.z.runde)),host=s=>s.koop?.rolle!=='gast';
export const DAUER=[0,22,26,24,9,26,20,14,0],WEIT=[9.5,4.6,5.5,3.4,3.8,9,1.75,2.7,3.2];
const LADUNG=(s,t)=>Ki.gu(s,t,1)?6:4,nah=(s,x,z,r)=>s.g.filter(e=>e.hp>0&&e.zust!=='steigt'&&hyp(e.x-x,e.z-z)<r+(e.r||.4));
export const weit=(s,t)=>WEIT[t.a]*(Ki.gu(s,t,0)?1.25:1);
/* Treffer mit dem Geraet: Kills bringen ihm XP */
function hau(s,t,e,n){const v=e.hp;Ki.vonQ(s,'a_'+Ki.ART[t.a],()=>Ki.hau(s,e,HP(s)*n*(Ki.gu(s,t,2)?1.3:1),'turm'));if(v>0&&e.hp<=0&&Ki.gu(s,t,3))Wa.geldFuer(s,25)}
function knall(s,t,x,z,r,n){E(s,'modKnall',{x,z,r,id:'feld'});for(const e of nah(s,x,z,r))hau(s,t,e,n)}
const starr=(s,e,d)=>{if(host(s)&&e.art!=='boss')e.starr=max(e.starr||0,d)},weg=(s,e,x,z,k)=>{if(!host(s)||e.art==='boss')return;const d=max(.3,hyp(e.x-x,e.z-z));e.vx=(e.vx||0)+(e.x-x)/d*k;e.vz=(e.vz||0)+(e.z-z)/d*k};
const ziel=(s,t,r)=>{let b=r,q=null;for(const e of s.g)if(e.hp>0&&e.alter>.3&&!(e.hirn>0)){const d=hyp(e.x-t.x,e.z-t.z);if(d<b&&Wa.sicht(s,t,e)){b=d;q=e}}return q};
const locke=(s,x,z,t)=>{if(host(s)){s.z.lock={x,z,t,f:1,obj:1,vx:0,vz:0};s.z.feT=0}};
export function auf(s,t){t.mun=100;t.cd=.4;t.n=0;t.k=0;if(t.a===4)locke(s,t.x,t.z,DAUER[4]*(Ki.gu(s,t,1)?1.4:1))}
/* Ein eigenes Geraet, jeden Schritt */
export function takt(s,t,dt){const a=t.a,u=i=>Ki.gu(s,t,i),r=weit(s,t),h=s.h;t.cd-=dt;t.k-=dt;
 if(a!==8)t.mun-=dt*100/(DAUER[a]*(u(1)?1.4:1)*(1+.1*Ki.vt(s,'geraet')));
 if(a===1){const z=ziel(s,t,r+.6);if(z){const w=Math.atan2(z.x-t.x,z.z-t.z);t.w+=Math.atan2(Math.sin(w-t.w),Math.cos(w-t.w))*min(1,dt*8);if(t.cd<=0){t.cd=.2;for(const e of nah(s,t.x,t.z,r)){const q=Math.atan2(e.x-t.x,e.z-t.z)-t.w;if(!u(7)&&Math.abs(Math.atan2(Math.sin(q),Math.cos(q)))>.6||!Wa.sicht(s,t,e))continue;e.brennt=max(e.brennt||0,.8);hau(s,t,e,u(8)?.10:.062);if(u(4))weg(s,e,t.x,t.z,1.6)}if(u(6)&&t.k<=0){t.k=1.6;s.mw.push({id:'napalm',x:z.x,z:z.z,r:1.4,t:3,n:.1,H:HP(s)*.08,wer:'ich',qu:'a_flamme'})}}}}
 else if(a===2){if(t.cd<=0){const l=nah(s,t.x,t.z,r).filter(e=>Wa.sicht(s,t,e)).sort((p,q)=>hyp(p.x-t.x,p.z-t.z)-hyp(q.x-t.x,q.z-t.z)).slice(0,u(6)?8:4);t.cd=l.length?(u(7)?.95:1.6):.2;if(l.length){t.n++;l.forEach((e,i)=>{E(s,'blitz',{x0:t.x,z0:t.z,x1:e.x,z1:e.z,q:i,te:1});hau(s,t,e,.24);starr(s,e,1)});if(u(4)&&!(s.kc.akt>0))s.kc.lad=min(99.9,s.kc.lad+l.length*.7)}}}
 else if(a===3){heilen(s,t,r);if(u(4)&&t.cd<=0&&hyp(h.x-t.x,h.z-t.z)<r){t.cd=2;const w=Wa.aktiv(s);if(!w.ewig)w.res=min(Wa.resGr(w),w.res+Math.ceil(Wa.magGr(w)*.35))}
  if(hyp(h.x-t.x,h.z-t.z)<r){if(u(8))s.kc.ger=s.zeit+.4;if(u(7)&&t.k<=0&&!s.unten&&h.pz<3){t.k=6;h.pz++;E(s,'platteAn',{x:h.x,z:h.z})}if(u(6)&&s.unten&&!s.geist&&!t.auf){t.auf=1;s.unten=0;s.blut=undefined;s.hilfe=0;h.hp=2;h.schutz=2;E(s,'auf',{x:h.x,z:h.z})}}
  for(const q in s.bots||{}){const m=s.bots[q];if(!m.unten&&m.hp<m.max&&hyp(m.x-t.x,m.z-t.z)<r&&s.zeit>(m.hkT||0)){m.hkT=s.zeit+2.8;m.hp++}}}
 else if(a===4){if(u(7))for(const e of nah(s,t.x,t.z,3))starr(s,e,.17)}
 else if(a===5){const w=s.zeit*1.5,f=min(1,dt*3.4),X=h.x+Math.sin(w)*1.5,Z=h.z+Math.cos(w)*1.5;t.x+=(X-t.x)*f;t.z+=(Z-t.z)*f;if(t.cd<=0){const z=ziel(s,t,r);t.cd=z?(u(6)?.15:.27):.15;if(z){t.w=Math.atan2(z.x-t.x,z.z-t.z);t.n++;E(s,'drohneS',{x:t.x,z:t.z,x1:z.x,z1:z.z});hau(s,t,z,.17);if(u(7)&&t.n%3===0)for(const e of s.g.filter(e=>e!==z&&e.hp>0&&hyp(e.x-z.x,e.z-z.z)<3.4).slice(0,2)){E(s,'blitz',{x0:z.x,z0:z.z,x1:e.x,z1:e.z,q:1});hau(s,t,e,.17)}if(u(8)&&t.k<=0){t.k=4;knall(s,t,z.x,z.z,2.4,.55)}}}
  if(u(4))for(const p of s.drops)if(p.t<20){const d=hyp(h.x-p.x,h.z-p.z)||1;if(d<11&&Wa.sicht(s,p,h)){p.x+=(h.x-p.x)/d*dt*5;p.z+=(h.z-p.z)/d*dt*5}}}
 else if(a===6){t.w+=dt*14;if(u(6)){const z=ziel(s,t,7);if(z){const d=hyp(z.x-t.x,z.z-t.z)||1,X=t.x+(z.x-t.x)/d*dt*1.7,Z=t.z+(z.z-t.z)/d*dt*1.7;if(K.frei(s,X,Z,.2)){t.x=X;t.z=Z}}}if(t.cd<=0){t.cd=.2;for(const e of nah(s,t.x,t.z,r)){hau(s,t,e,u(7)?.19:.115);if(u(4))starr(s,e,.16)}if(u(8))for(const e of nah(s,t.x,t.z,4.4))weg(s,e,t.x,t.z,-1.3)}}
 else if(a===7){if(t.cd<=0){t.cd=.12;for(const e of nah(s,t.x,t.z,r)){weg(s,e,t.x,t.z,6);if(u(6)&&t.n%4===0)hau(s,t,e,.16)}t.n++}if(hyp(h.x-t.x,h.z-t.z)<r){if(u(7))Ki.heile(s);if(u(8))s.kc.ger=s.zeit+.4}}
 else if(a===8&&t.cd<=0&&s.g.some(e=>e.hp>0&&e.zust==='komm'&&hyp(e.x-t.x,e.z-t.z)<1.5)){const R=r*(u(8)?1.45:1);t.cd=1.5;t.mun-=100/LADUNG(s,t);E(s,'eisSp',{x:t.x,z:t.z});E(s,'schallw',{x:t.x,z:t.z});for(const e of nah(s,t.x,t.z,R)){if(e.art!=='boss')e.eis=3.4;starr(s,e,3.4);hau(s,t,e,u(6)?.70:.22)}if(u(7))s.mw.push({id:'sturm',x:t.x,z:t.z,r:2.6,t:3,n:.1,H:HP(s)*.05,wer:'ich',qu:'a_frost'})}
 if(t.mun<=.01&&!t.weg){t.weg=1;E(s,'turmLeer',{x:t.x,z:t.z});if(a===2&&u(8))knall(s,t,t.x,t.z,4,1.1);if(a===4){knall(s,t,t.x,t.z,r*(u(8)?1.5:1),1.7);if(u(4))Wa.geldFuer(s,min(300,20*nah(s,t.x,t.z,r).length));if(u(6))t.zwei=1;if(host(s)&&s.z.lock?.obj)s.z.lock.t=min(s.z.lock.t,.01)}if(a===7&&u(4))for(const e of nah(s,t.x,t.z,r+1.5)){weg(s,e,t.x,t.z,9);starr(s,e,1.4);hau(s,t,e,.3)}
  if(t.zwei)(s.gerN??=[]).push({t:.7,T:{...t,weg:0}})}}
const heilen=(s,t,r)=>{if(hyp(s.h.x-t.x,s.h.z-t.z)<r)Ki.heile(s)};
/* Geraete der Mitspieler: heilen tut sich jeder selbst, Zombies aufhalten und locken macht der Gastgeber fuer alle */
export function fremd(s,dt){for(const q of s.gerN||[]){q.t-=dt;if(q.t<=0)knall(s,q.T,q.T.x,q.T.z,weit(s,q.T)*(Ki.gu(s,q.T,8)?1.5:1),1.2)}if(s.gerN)s.gerN=s.gerN.filter(q=>q.t>0);
 if((s.gerT=(s.gerT||0)-dt)>0)return;s.gerT=.12;for(const k in s.koop?.mit||{}){if(s.bots?.[k])continue;const m=s.koop.mit[k];(m.tu||[]).forEach((q,i)=>{const a=q[4]|0,[x,z]=q,v=(m.tuV??=[])[i];m.tuV[i]=q[3];if(a===3&&hyp(s.h.x-x,s.h.z-z)<WEIT[3])Ki.heile(s);if(!host(s))return;
  if(a===2&&(m.spT=(m.spT||0)-.12)<=0){m.spT=1.6;for(const e of nah(s,x,z,WEIT[2]).slice(0,4))starr(s,e,1)}if(a===4&&!(s.z.lock?.t>0))locke(s,x,z,1);if(a===7)for(const e of nah(s,x,z,WEIT[7]))weg(s,e,x,z,6);if(a===8&&v>q[3])for(const e of nah(s,x,z,WEIT[8])){if(e.art!=='boss')e.eis=3.4;starr(s,e,3.4)}})}}
