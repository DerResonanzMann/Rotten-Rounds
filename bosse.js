// Fuenf Zombie-Bosse, jeder mit eigenem Kampf. Wann welcher Angriff kommt, bestimmt der Gastgeber. Was er am eigenen Spieler anrichtet, rechnet jeder selbst.
// Brecher     rennt los und schleudert Zombies. Rennt er gegen die Wand, ist er benommen
// Springer    verschwindet nach oben, sein Schatten jagt dich, dann schlaegt er ein. Mehrere Spruenge hintereinander
// Brueterin   legt Eier und ist geschuetzt, solange eins davon steht. Dornen brechen in einer Reihe aus dem Boden
// Speier      schwenkt einen Saeurestrahl durch den Raum: hinlegen, rutschen oder hinter Deckung. Danach hustet er
// Giftbauch   saugt alles an und frisst es. Granaten frisst er auch
import{E,verletzt,spreng,spawn,schaden,FELD}from'./logik.js?v=5d2289ab';import*as Wa from'./waffen.js?v=5d2289ab';import*as K from'./karte.js?v=5d2289ab';
const hyp=Math.hypot,TAU=Math.PI*2,S=Math.sin,C=Math.cos,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),dif=(a,b)=>Math.atan2(S(a-b),C(a-b));
/* Der zweite Eintrag kommt zuerst: gleich das, was den Boss ausmacht */export const PLAN={brecher:['schlag','sturm','zuend','sturm'],springer:['spring','zielt','spring','spring'],mutter:['pump','ruf','salve','pump'],speier:['ziel','zielt','ziel','zielt'],giftbauch:['schlag','pump','bass','pump']};
export const EIER=3,STRAHL=9.5,SOG=7.5;
const gast=s=>s.koop?.rolle==='gast',gef=(s,x,z,r,t,o={})=>{x=cl(x,-FELD.x,FELD.x);z=cl(z,-FELD.z,FELD.z);if(K.raumVon(x,z)>=0)s.gefahr.push({x,z,r,t,d:t,...o})};
export const lache=(s,x,z,g=1,t=8)=>{const l=s.saeu??=[];if(l.length>30)l.shift();l.push({x,z,g,t,t0:t})};
/* Ein Angriff beginnt. Rueckgabe true = hier erledigt */
export function start(s,e,h,a,wut,fern){const b=s.bossArt,d=hyp(h.x-e.x,h.z-e.z)||1,ux=(h.x-e.x)/d,uz=(h.z-e.z)/d;
 if(b==='brecher'&&a==='zuend'){e.t=2.3-.2*wut;e.n=0;E(s,'ausholen',{x:e.x,z:e.z});return true}
 if(b==='springer'&&a==='zielt'){e.t=4.4;e.n=0;E(s,'abheben',{x:e.x,z:e.z});return true}
 if(b==='mutter'&&a==='ruf'){e.t=2.4;if(!fern){const da=s.g.filter(o=>o.art==='zei').length;for(let i=0;i<EIER+Math.min(2,wut)-da;i++){let x=e.x,z=e.z;for(let v=0;v<14;v++){const w=s.rnd()*TAU,r=3+s.rnd()*4.5;x=e.x+S(w)*r;z=e.z+C(w)*r;if(K.raumVon(x,z)>=0&&Wa.sicht(s,e,{x,z}))break}if(K.raumVon(x,z)<0)[x,z]=[e.x,e.z];const p=K.nahe(s,x,z),o=spawn(s,'zei',p[0],p[1]);o.hp=o.max=Math.round(Wa.zHPn(s)*1.5);o.zust='komm';o.t=9+i*1.2;o.blick=s.rnd()*TAU}}E(s,'bruell',{x:e.x,z:e.z});return true}
 if(b==='mutter'&&a==='pump'){e.t=2.2+.75*wut;e.n=0;E(s,'ausholen',{x:e.x,z:e.z});return true}
 if(b==='speier'&&a==='zielt'){e.t=3.7;const w=Math.atan2(ux,uz);e.ws=Math.floor(e.t*10+e.id)%2?1:-1;e.w1=w-e.ws*1.25;e.blick=e.w1;E(s,'gurgel',{x:e.x,z:e.z});return true}
 if(b==='speier'&&a==='ziel'){e.t=2;const n=4+wut*2;for(let i=0;i<n;i++){const w=s.rnd()*TAU,r=i?1.2+s.rnd()*3.2:0;gef(s,h.x+(h.vx||0)*.5+S(w)*r,h.z+(h.vz||0)*.5+C(w)*r,1.25,1.05+i*.14,{sl:1})}E(s,'moerser',{x:e.x,z:e.z,n});return true}
 if(b==='giftbauch'&&a==='pump'){e.t=3.6;e.fr=0;E(s,'saugt',{x:e.x,z:e.z});return true}
 return false}
/* Jeder Schritt. Rueckgabe true = der uebliche Ablauf fuer diesen Zustand entfaellt */
export function denkt(s,e,dt,wut){const b=s.bossArt,h=s.h,z=e.zust,d=hyp(h.x-e.x,h.z-e.z)||1,G=gast(s);
 if(b==='brecher'&&z==='zuend'){const soll=1+(wut>0?1:0)+(wut>1?1:0),k=[1.45,1.05,.65][e.n];if(e.n<soll&&e.t<k){e.n++;const l=Wa.leuteB(s,e),p=l[0];if(p){const w=Math.atan2(p.x-e.x,p.z-e.z);e.blick=w;const x=p.x+(p.vx||0)*.45,q=p.z+(p.vz||0)*.45;gef(s,x,q,1.7,.85,{zw:1});E(s,'zwurf',{x0:e.x+S(w)*.8,z0:e.z+C(w)*.8,x1:x,z1:q,t:.85})}}if(e.t<=0){e.zust='komm';e.t=.8}return true}
 if(b==='springer'&&z==='zielt'){const Z=Wa.leuteB(s,e)[0]||h;if(e.t<3.7&&e.t>1.05){const x=Z.x-e.x,q=Z.z-e.z,l=hyp(x,q)||1,v=Math.min(l/dt,5.1+wut*.35);e.x+=x/l*v*dt;e.z+=q/l*v*dt}if(e.t<=1.05&&!e.n){e.n=1;gef(s,e.x,e.z,2.9,1.02,{von:e.id})}if(e.t<=0){e.zust='benommen';e.t=2.4;s.ringe.push({x:e.x,z:e.z,r:1.6,max:7.5,v:6.5});E(s,'einschlagB',{x:e.x,z:e.z})}return true}
 if(b==='mutter'&&z==='pump'){const k=1.75+.75*wut-e.n*.75;if(e.n<=wut&&e.t<k){e.n++;const Z=Wa.leuteB(s,e)[0]||h,w=Math.atan2(Z.x+(Z.vx||0)*.35-e.x,Z.z+(Z.vz||0)*.35-e.z);e.blick=w;for(let i=0;i<9;i++)gef(s,e.x+S(w)*(1.9+i*1.15),e.z+C(w)*(1.9+i*1.15),.85,.42+i*.085,{st:1})}if(e.t<=0){e.zust='komm';e.t=.9}return true}
 if(b==='speier'&&z==='zielt'){const u=cl((2.8-e.t)/2.6,0,1);e.strahl=0;if(e.t<2.8&&e.t>.2){const w=e.w1+e.ws*2.5*u;e.blick=w;const L=Wa.frei_(s,e.x,e.z,w,STRAHL)[0];e.strahl=L;if(!s.unten&&!(h.schutz>0)&&!spreng(s)&&d<L+.2&&d>e.r*.6&&Math.abs(dif(Math.atan2(h.x-e.x,h.z-e.z),w))<Math.atan2(.42,d)&&!s.sprung&&!((s.liegK||0)>.6))verletzt(s);if((e.lT=(e.lT||0)-dt)<0){e.lT=.32;lache(s,e.x+S(w)*(L-.4),e.z+C(w)*(L-.4),.8+Math.random()*.4,6)}}if(e.t<=0){e.strahl=0;e.zust='benommen';e.t=2.3;E(s,'hustet',{x:e.x,z:e.z})}return true}
 if(b==='giftbauch'&&z==='pump'){const an=e.t<2.9&&e.t>.25;e.blick+=cl(dif(Math.atan2(h.x-e.x,h.z-e.z),e.blick),-1.6*dt,1.6*dt);if(an){if(d<SOG&&!s.unten&&!s.sprung&&Wa.sicht(s,e,h)){const k=(3.35+wut*.3)*(s.lieg?.55:1)*Math.min(1,.35+(1-d/SOG));h.x-=(h.x-e.x)/d*k*dt;h.z-=(h.z-e.z)/d*k*dt;Wa.drueck(s,h,.4);if(d<e.r+.62&&!(h.schutz>0)){verletzt(s);const q=Math.atan2(h.x-e.x,h.z-e.z);h.vx=S(q)*11;h.vz=C(q)*11;h.x+=S(q)*.9;h.z+=C(q)*.9;Wa.drueck(s,h,.4);E(s,'gebissen',{x:h.x,z:h.z})}}
   for(const w of s.wurf||[]){const x=w.lx??(w.x0+(w.x-w.x0)*Math.min(1,w.t/.6)),q=w.lz??(w.z0+(w.z-w.z0)*Math.min(1,w.t/.6)),l=hyp(x-e.x,q-e.z);if(l<4.6&&!w.fr){w.fr=1;w.weg=1;schaden(s,e,Math.max(1,e.max*.05),'granate');E(s,'gefressen',{x:e.x,z:e.z,g:1})}}if(s.wurf?.some(w=>w.fr))s.wurf=s.wurf.filter(w=>!w.fr);
   if(!G)for(const o of s.g)if(o!==e&&o.hp>0&&o.art!=='zei'){const l=hyp(o.x-e.x,o.z-e.z);if(l<6){o.x-=(o.x-e.x)/l*3.4*dt;o.z-=(o.z-e.z)/l*3.4*dt;if(l<e.r+.55&&e.fr<4){e.fr++;schaden(s,o,9e8,'tod');e.hp=Math.min(e.max,e.hp+e.max*.012);E(s,'gefressen',{x:e.x,z:e.z})}}}}if(e.t<=0){e.zust='benommen';e.t=1.7;for(let i=0;i<5;i++){const w=e.blick+(i-2)*.5;lache(s,e.x+S(w)*2.1,e.z+C(w)*2.1,1.15,7)}E(s,'ruelpst',{x:e.x,z:e.z})}return true}
 return false}
/* Lachen am Boden und Eier. Laeuft bei jedem */
export function takt(s,dt){const h=s.h,l=s.saeu;if(l?.length){let dr=0;for(let i=l.length;i--;){const p=l[i];if((p.t-=dt)<=0){l.splice(i,1);continue}if(p.t<p.t0-.35&&hyp(p.x-h.x,p.z-h.z)<.95*p.g)dr=1}if(dr&&!s.unten&&!s.sprung&&!spreng(s)){s.saT=(s.saT||0)+dt;if(s.saT>.55){s.saT=0;verletzt(s)}}else s.saT=Math.max(0,(s.saT||0)-dt)}
 for(const e of s.g)if(e.art==='zei'&&e.hp>0&&!gast(s)&&e.t<=0){e.hp=0;e.weg_=1;E(s,'eiAuf',{x:e.x,z:e.z});for(let i=0;i<2;i++){const o=Wa.zNeu(s,'zkrabb');o.x=e.x+(i?.35:-.35);o.z=e.z;o.zust='komm';o.t=0;o.frei=0}}}
/* Ein Warnkreis ist abgelaufen: Saeure bleibt liegen */
export const nachher=(s,k)=>{if(k.sl)lache(s,k.x,k.z,1.05,7)};
/* Schwachstellen: vorn 1 = von vorn getroffen */
export function schwach(s,e,vorn){const b=s.bossArt,z=e.zust,w=z==='benommen';if(b==='brecher')return w?2.5:vorn>.35?.55:1.15;if(b==='springer')return z==='zielt'&&e.t<3.9&&e.t>.12?0:w?2.3:1;if(b==='mutter')return s.g.some(o=>o.art==='zei'&&o.hp>0)?.22:z==='pump'?1.6:1;if(b==='speier')return w?2.5:z==='zielt'?1.5:.85;if(b==='giftbauch')return z==='pump'?vorn>.3?2.5:1:vorn<-.2?2:vorn>.4?.6:1;return 1}
