// Zombiehund als Begleiter. Im Zwinger (s.hz, der Gastgeber sucht den Platz) wartet ein Zombiehund. Wer drei Knochen bringt, zaehmt ihn.
// Jeder Spieler hat seinen eigenen Hund (s.hu) und rechnet ihn selbst; die anderen bekommen nur Ort und Zustand (netz.js: hd, hz).
// Er folgt dir, beisst Zombies, holt Power-ups und Knochen und bellt, wenn hinter dir etwas kommt. Weitere Knochen machen ihn staerker.
import{E,schaden}from'./logik.js?v=0a330d88';import*as Wa from'./waffen.js?v=0a330d88';import*as K from'./karte.js?v=0a330d88';import*as Kr from'./krake.js?v=0a330d88';
const hyp=Math.hypot,S=Math.sin,C=Math.cos,dreh=(a,b)=>Math.atan2(S(a-b),C(a-b));
export const PREIS=3,MAXST=5,NAECHST=[0,3,3,4,5],ZL=['folgt','sitz','biss','holt','bringt','bellt','bei','wartet'];
export const NAMEN=['Rufus','Bello','Brutus','Hasso','Waldi','Knochi','Fiffi','Rex','Morti','Schnuffel','Zerberus','Hektor','Bruno','Moder','Rocky','Krümel','Lumpi','Attila','Strolch','Keks'];
export const an=s=>s.art==='zombie'&&!s.pv&&!s.arena&&!s.lern;
const gast=s=>s.koop?.rolle==='gast';
/* Zwinger: an einer Wand, mit Luft davor, nicht im ersten Raum und weg von Tueren, Fenstern und Automaten */
function zwinger(s){let b=null,g=-1e9;const nah0=new Set(K.TUER.flatMap(t=>t.a===0?[t.b]:t.b===0?[t.a]:[]));K.RAUM.forEach((r,i)=>{if(!i||r.treppe||r.x1-r.x0<5||r.z1-r.z0<5)return;for(let v=0;v<26;v++){const q=Math.floor(s.rnd()*4),u=s.rnd(),a=1.02,x=q<2?r.x0+1.8+u*(r.x1-r.x0-3.6):q===2?r.x0+a:r.x1-a,z=q<2?q?r.z1-a:r.z0+a:r.z0+1.8+u*(r.z1-r.z0-3.6),w=[0,Math.PI,Math.PI/2,-Math.PI/2][q];let ok=1;for(const[l,e]of[[0,0],[.7,0],[-.7,0],[.9,1.1],[-.9,1.1],[0,1.3],[0,2.2]])if(ok&&(K.raumVon(x+C(w)*l+S(w)*e,z-S(w)*l+C(w)*e)!==i||!K.frei(s,x+C(w)*l+S(w)*e,z-S(w)*l+C(w)*e,.25)))ok=0;if(!ok)continue;
  const f=(l,m)=>Math.min(m,...l.map(o=>hyp(o.x-x,o.z-z))),t=f(K.TUER,4),st=f(K.STATION,4),ei=f(K.EIN,4),ki=f(K.KISTENORT.map(o=>Array.isArray(o)?{x:o[0],z:o[1]}:o),3);if(t<2.4||st<2.3||ei<2||ki<2)continue;const n=t+st+ei+(nah0.has(i)?3:0)+[5,0,4,1][q]+s.rnd()*3;if(n>g){g=n;b=[+x.toFixed(2),+z.toFixed(2),+w.toFixed(2)]}}});return b}
export const braucht=s=>s.hu?.st?s.hu.st>=MAXST?0:NAECHST[s.hu.st]:PREIS;
/* Was kann man hier tun? */
export function nah(s){const h=s.h,z=s.hz,u=s.hu;if(!an(s)||!u)return null;if(z&&!u.st&&hyp(z[0]+S(z[2])*.9-h.x,z[1]+C(z[2])*.9-h.z)<1.7)return{art:'hund',id:'hund',tu:u.kn>=PREIS?'zahm':'leer',x:z[0]+S(z[2])*1.0,z:z[1]+C(z[2])*1.0};
 if(u.st&&(u.steh||0)>1.4&&!(u.bei>s.zeit)&&hyp(u.x-h.x,u.z-h.z)<1.9&&!s.g.some(e=>e.hp>0&&hyp(e.x-h.x,e.z-h.z)<11))return{art:'hund',id:'hund',tu:'bei',x:u.x,z:u.z};return null}
export function nutze(s,q){const u=s.hu;if(q.tu==='leer'){E(s,'hund',{k:'knurrt',x:q.x,z:q.z,n:u.kn});return false}
 if(q.tu==='zahm'){u.kn-=PREIS;u.st=1;u.x=s.hz[0]+S(s.hz[2])*.3;u.z=s.hz[1]+C(s.hz[2])*.3;u.blick=s.hz[2];u.name=NAMEN[Math.floor(s.rnd()*NAMEN.length)];u.zust='folgt';u.bei=s.zeit+3;u.v=0;u.auf=s.zeit;E(s,'hund',{k:'zahm',x:u.x,z:u.z,n:u.name});E(s,'erf',{k:'hund'});return true}
 u.zust='bei';u.t=2.6;u.bei=s.zeit+22;u.froh=s.zeit+25;E(s,'hund',{k:'bei',x:u.x,z:u.z,n:u.name});return true}
/* Zombie von dir erledigt: manchmal bleibt ein Knochen liegen. Je laenger keiner kam, desto eher */
export function tot(s,e){const u=s.hu;if(!an(s)||!u||!(e.x===e.x)||e.art==='boss'||e.art==='ztent'||e.art==='zei')return;if(braucht(s)<1||s.kno.length>4||s.z.runde<2)return;u.pech=(u.pech||0)+1;if(u.pech<5||s.rnd()>(u.st?.022:.055)+u.pech*.0022)return;u.pech=0;if(K.raumVon(e.x,e.z)>=0)s.kno.push({x:e.x,z:e.z,t:0,id:s.zeit})}
function gibK(s,p){const u=s.hu;p.t=99;u.kn++;E(s,'hund',{k:'knochen',x:p.x,z:p.z,n:u.kn,z_:braucht(s),st:u.st});if(u.st&&u.st<MAXST&&u.kn>=NAECHST[u.st]){u.kn-=NAECHST[u.st];u.st++;E(s,'hund',{k:'stufe',x:u.x,z:u.z,n:u.st,name:u.name});if(u.st>=MAXST)E(s,'erf',{k:'hund5'})}}

export function schritt(s,dt){if(!an(s)){s.hu=null;return}const h=s.h;s.hu??={st:0,kn:0,x:0,z:0,blick:0,zust:'folgt',t:0};s.kno??=[];
 if(gast(s))s.hz=s.koop.mit?.host?.hz||s.hz;else if(!s.hz&&s.zeit>.5&&!s.hzNo){s.hz=zwinger(s);if(!s.hz)s.hzNo=1}
 const u=s.hu,z=s.hz;
 /* Der Zwinger ist fest: niemand laeuft durch */if(z&&!s.fa){const stoss=(p,r)=>{const x=p.x-z[0],q=p.z-z[1],d=hyp(x,q);if(d<r&&d>1e-3){p.x=z[0]+x/d*r;p.z=z[1]+q/d*r}};stoss(h,.98);if(!gast(s))for(const e of s.g)if(e.zust==='komm'&&e.art!=='boss')stoss(e,1)}
 for(const p of s.kno){p.t+=dt;if(p.t<90&&!s.unten&&!s.geist&&hyp(p.x-h.x,p.z-h.z)<1.1)gibK(s,p)}s.kno=s.kno.filter(p=>p.t<45);
 u.steh=hyp(h.vx||0,h.vz||0)<.4?(u.steh||0)+dt:0;if(!u.st)return;
 const L=u.st,froh=u.froh>s.zeit?1.2:1,alt=u.zust,V=(6.6+L*.28);
 /* Du faehrst Boot oder Seilbahn: er wartet und kommt nach */if(s.fa||s.geist){u.weg_=1;u.zust='wartet';u.v=u.vx=u.vz=0;return}
 let D=hyp(h.x-u.x,h.z-u.z);if(u.weg_&&!s.fa||D>24&&(u.fern=(u.fern||0)+dt)>2.5||D>55&&K.band(h.x)===K.band(u.x)){const[x,q]=K.nahe(s,h.x-S(h.blick)*1.6,h.z-C(h.blick)*1.6,h);u.x=x;u.z=q;u.gx=undefined;u.F=null;u.wp=null;u.weg_=0;u.fern=0;u.trag=null;u.zust='folgt';E(s,'hund',{k:'da',x,z:q});D=hyp(h.x-x,h.z-q)}if(D<18)u.fern=0;
 u.cd=(u.cd||0)-dt;u.t-=dt;
 /* Wache: kommt etwas von hinten? */if((u.wT=(u.wT||0)-dt)<0){u.wT=.22;const w=s.w.zielt>0?s.w.wi:h.blick;u.gew??=new Map();if(s.zeit>(u.wuff||0)){let b=null,g=8.2;for(const e of s.g){if(e.hp<=0||e.hirn>0||e.zust!=='komm'&&e.zust!=='sturm'||e.art==='ztent')continue;const d=hyp(e.x-h.x,e.z-h.z);if(d>g||d<1||s.zeit-(u.gew.get(e.id)??-99)<9||Math.abs(dreh(Math.atan2(e.x-h.x,e.z-h.z),w))<1.85||!Wa.sicht(s,h,e))continue;g=d;b=e}if(b&&!s.unten){u.wuff=s.zeit+3.6-L*.2;u.gew.set(b.id,s.zeit);if(u.gew.size>60)u.gew.clear();if(u.zust!=='biss'&&!u.trag){u.zust='bellt';u.t=.75}u.bw=Math.atan2(b.x-u.x,b.z-u.z);E(s,'hund',{k:'bellt',x:u.x,z:u.z,x1:b.x,z1:b.z,w:Math.atan2(b.x-h.x,b.z-h.z)})}}}
 let ziel=null,st=0,vm=V;
 /* Beissen */if(u.zust==='biss'){const e=s.g.find(o=>o.id===u.opfer&&o.hp>0),n=.42-u.t;if(e){const x=e.x-u.x,q=e.z-u.z,d=hyp(x,q)||1;u.blick=Math.atan2(x,q);if(n<.24){const v=Math.min(9.5,Math.max(0,d-e.r-.25)/.10);u.x+=x/d*v*dt;u.z+=q/d*v*dt}if(!u.hat&&n>=.20){u.hat=1;if(d<e.r+1.15){schaden(s,e,Wa.zHPn(s)*(.62+.2*L)*froh/(s.dmg*1.15||1),'hund');if(e.hp>0&&e.art!=='boss')e.pause=Math.max(e.pause||0,.35);E(s,'hund',{k:'biss',x:e.x,z:e.z});u.bi=(u.bi||0)+1}}}if(u.t<=0){u.zust='folgt';u.cd=Math.max(.34,1.05-L*.13)/froh}}
 else if(u.zust==='bellt'&&u.t>0){u.v=0;u.blick+=dreh(u.bw,u.blick)*Math.min(1,dt*16)}
 else if(u.zust==='bei'&&u.t>0){u.v=0;u.blick+=dreh(Math.atan2(h.x-u.x,h.z-u.z),u.blick)*Math.min(1,dt*9)}
 else{/* Gegner suchen: nah bei dir zuerst */if((u.sT=(u.sT||0)-dt)<0){u.sT=.14;let b=null,g=s.unten?6:7.5+L*.5;for(const e of s.g){if(e.hp<=0||e.hirn>0||e.alter<.4||Kr.zu(s,e)||e.art==='ztent'||e.art==='boss'&&!K.frei(s,e.x,e.z,.2)||e.zust==='reiss'||e.zust==='klett'||K.raumVon(e.x,e.z)<0)continue;const d=hyp(e.x-h.x,e.z-h.z)+hyp(e.x-u.x,e.z-u.z)*.35-(e.zust==='greif'?6:0);if(d<g&&Wa.gerade(s,u,e)){g=d;b=e}}u.feind=b?b.id:0}
  const e=u.feind?s.g.find(o=>o.id===u.feind&&o.hp>0):null;
  if(u.trag&&(u.trag.t>90||!s.drops.includes(u.trag)&&!s.kno.includes(u.trag)))u.trag=null;
  if(e&&!u.trag){const d=hyp(e.x-u.x,e.z-u.z);ziel=e;st=e.r+.6;u.zust='folgt';if(d<e.r+1.9&&u.cd<=0){u.zust='biss';u.t=.42;u.hat=0;u.opfer=e.id;E(s,'hund',{k:'los',x:u.x,z:u.z})}}
  else if(u.trag){ziel=h;st=.5;u.zust='bringt'}
  else{/* Power-ups und Knochen holen */if((u.hT=(u.hT||0)-dt)<0){u.hT=.5;let b=null,g=13+L*2;for(const p of[...s.drops,...s.kno]){if(p.t>(p.id?38:15)||hyp(p.x-h.x,p.z-h.z)<2.6||K.band(p.x)!==K.band(u.x))continue;const d=hyp(p.x-u.x,p.z-u.z);if(d<g){g=d;b=p}}u.hol=b}
   if(u.hol&&u.hol.t<90&&!s.unten){ziel=u.hol;st=.3;u.zust='holt';if(hyp(ziel.x-u.x,ziel.z-u.z)<.75){u.trag=u.hol;u.hol=null;u.zust='bringt';E(s,'hund',{k:'nimmt',x:u.x,z:u.z})}}
   else{/* schraeg hinter dir laufen, hinsetzen wenn du stehst */const w=h.blick+(u.sei||(u.sei=s.rnd()<.5?2.5:-2.5));ziel={x:h.x+S(w)*1.5,z:h.z+C(w)*1.5};if(s.unten||!K.frei(s,ziel.x,ziel.z,.3)||K.raumVon(ziel.x,ziel.z)!==K.raumVon(h.x,h.z))ziel=h;st=ziel===h?1.35:.35;const d=hyp(ziel.x-u.x,ziel.z-u.z);if(u.steh>.6&&D<2.6&&!(z&&hyp(u.x-z[0],u.z-z[1])<1.35)&&(u.zust==='sitz'||d<st+.5)){u.zust='sitz';ziel=null}else{u.zust='folgt';if(d<4)vm=Math.max(2.2,Math.min(V,hyp(h.vx,h.vz)*1.08+d*1.2))}}}}
 /* Laufen: gerade, wenn frei, sonst ueber das Wegfeld */let gx=0,gz=0;if(ziel){const x=ziel.x-u.x,q=ziel.z-u.z,d=hyp(x,q);if(d>st){if((u.fT=(u.fT||0)-dt)<0){u.fT=.3;u.ger=d<9&&Wa.gerade(s,u,ziel);if(!u.ger)u.F=K.feld(s,[ziel],u.FB);if(u.F)u.FB=u.F;u.wpT=0}if(u.ger){gx=x/d;gz=q/d}else if(u.F){if((u.wpT=(u.wpT||0)-dt)<=0||u.wp&&hyp(u.wp[0]-u.x,u.wp[1]-u.z)<.5){u.wpT=.2;u.wp=Wa.wegBreit(s,u,u.F)}if(u.wp){const l=hyp(u.wp[0]-u.x,u.wp[1]-u.z)||1;gx=(u.wp[0]-u.x)/l;gz=(u.wp[1]-u.z)/l}else if(d<3){gx=x/d;gz=q/d}}}}
 if(u.zust!=='biss'){const k=Math.min(1,dt*9);u.vx=(u.vx||0)+(gx*vm-(u.vx||0))*k;u.vz=(u.vz||0)+(gz*vm-(u.vz||0))*k;u.x+=u.vx*dt;u.z+=u.vz*dt;const v=hyp(u.vx,u.vz);if(v>.5)u.blick+=dreh(Math.atan2(u.vx,u.vz),u.blick)*Math.min(1,dt*11);else if(u.zust==='sitz')u.blick+=dreh(Math.atan2(h.x-u.x,h.z-u.z),u.blick)*Math.min(1,dt*3);u.v=v;
  /* haengt er fest, kommt er nach */if(ziel&&(gx||gz)){if((u.kT=(u.kT||0)+dt)>1.6){u.kT=0;if(hyp(u.x-(u.kx??1e3),u.z-(u.kz??1e3))<.5){u.hol=null;u.feind=0;u.sT=1.5;u.hT=3;if((u.kl=(u.kl||0)+1)>1&&D>5){u.kl=0;u.weg_=1}}else u.kl=0;u.kx=u.x;u.kz=u.z}}}else u.v=6;
 Wa.drueck(s,u,.3);Wa.haltDrin(s,u);if(K.tor(u)){u.F=null;u.wp=null;u.fT=0;u.gx=undefined}
 if(u.trag){u.trag.x=u.x+S(u.blick)*.85;u.trag.z=u.z+C(u.blick)*.85;u.trag.t=Math.min(u.trag.t,u.trag.id?30:14);u.trag.mund=1}
 if(alt!==u.zust)u.zT=s.zeit}
export const packe=u=>[+u.x.toFixed(2),+u.z.toFixed(2),+Math.atan2(S(u.blick),C(u.blick)).toFixed(2),Math.max(0,ZL.indexOf(u.zust)),u.st,+(u.v||0).toFixed(1),u.trag?1:0];
export const lies=(a,z)=>Array.isArray(a)?{x:z(a[0],-60,60),z:z(a[1],-60,60),blick:z(a[2],-7,7),zust:ZL[z(a[3],0,ZL.length-1)|0],st:z(a[4],1,MAXST)|0,v:z(a[5],0,12),trag:a[6]?1:0}:null;

