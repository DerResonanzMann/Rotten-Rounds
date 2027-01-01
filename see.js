// Meer, Boote und Seilrutschen. Reine Rechnung, das Bild macht spiel.js.
// Boot: frei steuerbar mit der Laufrichtung, stoesst an Inseln ab, anlegen geht an jedem Steg. Seil: rauscht von allein zum anderen Ende.
// s.fa bzw. m.fa = {art:'boot',x,z,w,v,von} oder {art:'seil',x0,z0,x1,z1,t,d}. Beides reist als kurze Zahl mit (netz.js: fa)
import{E}from'./logik.js?v=e07f95d6';import*as K from'./karte.js?v=e07f95d6';import*as Wg from'./wagen.js?v=e07f95d6';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dr=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export const VB=9.5,VS=12;
export const stege=()=>K.STATION.filter(q=>q.id==='boot'),seile=()=>K.STATION.filter(q=>q.id==='seil');
/* Vor welcher Stelle liegt das Boot? q.q = Richtung zum Wasser in Vierteln */
export const vor=(q,d=3)=>[q.x+Math.sin(q.q*Math.PI/2)*d,q.z+Math.cos(q.q*Math.PI/2)*d];
const land=(x,z,m)=>{for(const r of K.RAUM)if(r.e===K.SEE.e&&x>r.x0-m&&x<r.x1+m&&z>r.z0-m&&z<r.z1+m)return r;return null};
/* So liegt das leere Boot am Steg: laengs davor */export const LIEG=3.8,liegW=q=>q.q*Math.PI/2+Math.PI/2;
/* Griff packen: die ersten Augenblicke vom Standort zum Seil */const griff=f=>f.t<.3?1-f.t/.3:0;
// ---------- Bis zu vier Leute in einem Boot. Platz 0 lenkt, 1 bis 3 fahren mit: fa = {art:'boot',mit:<wer lenkt>,platz,x,z,w}
export const SITZ=[[0,-1.02],[-.40,.02],[.40,.02],[0,.92]];
const weich=u=>u*u*(3-2*u),EIN=.42;
export const platzOrt=(x,z,w,p)=>{const[a,b]=SITZ[p]||SITZ[0],c=Math.cos(w),n=Math.sin(w);return[x+a*c+b*n,z-a*n+b*c]};
/* Mitte des Bootes aus dem Platz am Steuer. Beim Einsteigen zaehlt der gemeldete Abstand */
export const mitte=(m,f)=>f.dx!==undefined?[m.x+f.dx,m.z+f.dz]:f.an<1?[f.x,f.z]:[m.x-SITZ[0][1]*Math.sin(f.w),m.z-SITZ[0][1]*Math.cos(f.w)];
export const ichB=s=>s.ichId||'host',istBot=k=>k.startsWith('bot');
const alleB=s=>[[ichB(s),s.h,s.fa],...Object.entries(s.koop?.mit||{}).map(([k,m])=>[k,m,m.fa])],lenkt=f=>f?.art==='boot'&&!f.mit;
const wer=(s,k)=>k===ichB(s)?{m:s.h,f:s.fa,da:1}:s.koop?.mit?.[k]?{m:s.koop.mit[k],f:s.koop.mit[k].fa,da:1}:{da:0};
/* Kleinster freier Platz bei dem, der lenkt. 0 = voll */
export const freiB=(s,k,ohne)=>{const b=new Set();for(const[i,,f]of alleB(s))if(i!==ohne&&f?.art==='boot'&&f.mit===k)b.add(f.platz);return[1,2,3].find(p=>!b.has(p))||0};
export const anBord=(s,k)=>1+alleB(s).filter(([,,f])=>f?.art==='boot'&&f.mit===k).length;
/* Liegt an diesem Steg schon ein besetztes Boot? */
export function bootAm(s,q,ohne,r=5.2){const[x,z]=vor(q);let b=r,g=null;for(const[k,m,f]of alleB(s))if(k!==ohne&&lenkt(f)){const[u,v]=mitte(m,f),d=hyp(u-x,v-z);if(d<b){b=d;g=k}}return g}
/* Plaetze fuer das Schild am Steg, 0 = eigenes Boot */
export const schild=(s,q)=>{const k=bootAm(s,q,ichB(s));return k&&(istBot(k)||freiB(s,k))?anBord(s,k):0};
function mitfahren(s,m,k,p,P=m){const D=wer(s,k),[x,z]=mitte(D.m,D.f);m.fa={art:'boot',mit:k,platz:p,x,z,w:D.f.w,v:0,von:naechster({x,z}),an:0,ax:P.x,az:P.z}}
/* Alle Mitfahrer sitzen dort, wo ihr Boot gerade ist. Laeuft auf jedem Geraet, damit nichts hinterherhinkt */
export function sitze(s){if(!K.SEE)return;const M=s.koop?.mit||{};for(const k in M){const m=M[k],f=m.fa;if(lenkt(f)&&!s.bots?.[k]){[f.x,f.z]=mitte(m,f);f.v=hyp(m.vx||0,m.vz||0)}}for(const k in M){const m=M[k],f=m.fa;if(!f?.mit||s.bots?.[k])continue;const D=wer(s,f.mit);if(!lenkt(D.f))continue;f.x=D.f.x;f.z=D.f.z;f.w=D.f.w;const[x,z]=platzOrt(f.x,f.z,f.w,f.platz),d=hyp(x-m.x,z-m.z);if(d<1.2||d>9){m.x=x;m.z=z}}}
/* Vom Steg auf den Platz: ein kurzer Satz statt eines Sprungs im Bild */
function setzen(P,f,dt){const[x,z]=platzOrt(f.x,f.z,f.w,f.mit?f.platz:0);f.an=Math.min(1,(f.an??1)+dt/EIN);const u=weich(f.an);P.x=u<1?f.ax+(x-f.ax)*u:x;P.z=u<1?f.az+(z-f.az)*u:z}
/* Hoehe ueber dem Boden der Etage, nur fuer das Bild */
export const hoch=f=>!f?0:f.art==='wagen'?Wg.hoch(f):f.art==='boot'?f.an<1?-.50*weich(f.an)+Math.sin(Math.PI*f.an)*.38:-.50:f.art==='seil'?.55-Math.sin(Math.PI*clamp(f.t/f.d,0,1))*.75:0;
export const packe=(f,m,s)=>!f||f.art==='aus'?null:f.art==='wagen'?Wg.packe(f,m,s):f.art==='boot'?f.mit?[1,+f.w.toFixed(2),f.platz,f.mit]:f.an<1&&m?[1,+f.w.toFixed(2),0,+(f.x-m.x).toFixed(2),+(f.z-m.z).toFixed(2)]:[1,+f.w.toFixed(2)]:[2,+(f.t/f.d).toFixed(2)];
export const lies=(a,zahl)=>!Array.isArray(a)?null:a[0]===3?Wg.lies(a,zahl):a[0]===2?{art:'seil',w:zahl(a[1],-9,9),t:zahl(a[1],0,1),d:1}:typeof a[3]==='string'?{art:'boot',w:zahl(a[1],-9,9),mit:a[3].slice(0,40),platz:clamp(zahl(a[2],1,3)|0,1,3)}:{art:'boot',w:zahl(a[1],-9,9),...(typeof a[3]==='number'?{dx:zahl(a[3],-9,9),dz:zahl(a[4],-9,9)}:{})};
export function einsteigen(s,m,q){if(m.fa)return false;const P=m===s?s.h:m;if(q.id==='boot'){const[x,z]=vor(q,LIEG),k=m===s?bootAm(s,q,ichB(s)):null;
  if(k&&!istBot(k)){const p=freiB(s,k);if(p){mitfahren(s,m,k,p,P);return true}}
  /* Sitzt ein Bot am Steuer, uebernimmt der Mensch und der Bot rutscht nach hinten */const D=k&&istBot(k)?wer(s,k):null,o=D?mitte(D.m,D.f):null;m.fa={art:'boot',x:o?o[0]:x,z:o?o[1]:z,w:D?D.f.w:liegW(q),v:0,von:q,an:0,ax:P.x,az:P.z}}else{const o=K.STATION.find(o=>o.id==='seil'&&o!==q&&o.paar===q.paar);if(!o)return false;const d=hyp(o.x-q.x,o.z-q.z)/VS;m.fa={art:'seil',x0:q.x,z0:q.z,x1:o.x,z1:o.z,t:0,d,nach:o,von:q,ex:P.x-q.x,ez:P.z-q.z}}return true}
/* Wo die Figur gerade an Land gehoert: dorthin schauen die Zombies, waehrend man auf dem Wasser ist */
export const anker=m=>m.fa?.von?{x:m.fa.von.x,z:m.fa.von.z}:m.fa===undefined||!m.fa?m:naechster(m)||m;
export const naechster=(m,r=1e9)=>{let b=r,g=null;for(const q of stege()){const[x,z]=vor(q),d=hyp(x-m.x,z-m.z);if(d<b){b=d;g=q}}return g};
export function boot(f,dt,gx,gz){const l=Math.min(1,hyp(gx,gz));if(l>.12){const ziel=Math.atan2(gx,gz),a=dr(ziel,f.w);f.w+=clamp(a,-2.3*dt,2.3*dt)*(.35+.65*Math.min(1,Math.abs(f.v)/3+.3));f.v+=(VB*l*Math.max(.18,Math.cos(a))-f.v)*Math.min(1,dt*1.5)}else f.v*=Math.exp(-dt*.9);
 const S=K.SEE,n=Math.max(1,Math.ceil(Math.abs(f.v)*dt/.25));for(let i=0;i<n;i++){f.x+=Math.sin(f.w)*f.v*dt/n;f.z+=Math.cos(f.w)*f.v*dt/n;const r=land(f.x,f.z,1.35);if(r){const a=[f.x-(r.x0-1.35),r.x1+1.35-f.x,f.z-(r.z0-1.35),r.z1+1.35-f.z],k=a.indexOf(Math.min(...a));if(k===0)f.x=r.x0-1.36;else if(k===1)f.x=r.x1+1.36;else if(k===2)f.z=r.z0-1.36;else f.z=r.z1+1.36;f.v*=.86;f.rum=(f.rum||0)+1}f.x=clamp(f.x,S.x0,S.x1);f.z=clamp(f.z,S.z0,S.z1)}}
/* Wohin auf dem Steg: jeder Platz etwas versetzt, damit nicht alle ineinander stehen */
function steg(s,q,p){const w=q.q*Math.PI/2,c=Math.cos(w),n=Math.sin(w),[a,b]=[[0,0],[-.75,.45],[.75,.45],[0,1.05]][p||0],x=q.x+a*c-b*n,z=q.z-a*n-b*c;return q.id==='boot'&&p&&K.frei(s,x,z,.3)?[x,z]:[q.x,q.z]}
function raus(s,m,q,satz){const f=m.fa,ich=m===s.h,[x,z]=steg(s,q,f?.platz),w=f?.w;m.fa=null;if(ich)s.fa=null;m.vx=m.vz=0;m.gx=m.gz=undefined;m.feld=null;m.fT=0;m.wp=null;const d=hyp(x-m.x,z-m.z);if(satz&&d<7.5&&!m.unten){const o={x0:m.x,z0:m.z,x1:x,z1:z,t:0,d:.34+d*.03,L:d,w:Math.atan2(x-m.x,z-m.z),bo:1};if(ich)s.huerde=o;else m.fa={...o,art:'aus',von:q}}else{m.x=x;m.z=z}void w}
export function anlegen(s){const h=s.h,f=s.fa;if(!f||f.art!=='boot')return false;const q=naechster(f,4.8);if(!q)return false;raus(s,h,q,1);h.schutz=Math.max(h.schutz,1);E(s,'anlegen',{x:q.x,z:q.z});return true}
/* Mitfahrer: folgt dem Boot. Rueckgabe: null = sitzt, 'steuer' = lenkt jetzt selbst, Steg = aussteigen */
/* Platz oder Boot gewechselt: wieder ein Satz statt eines Sprungs im Bild */const um=(f,P)=>{f.an=0;f.ax=P.x;f.az=P.z};
function mitfahrt(s,k,f,dt,P){const D=wer(s,f.mit),me=k;if(lenkt(D.f)){f.leer=0;[f.x,f.z]=D.f.x!==undefined&&(D.m===s.h||s.bots?.[f.mit])?[D.f.x,D.f.z]:mitte(D.m,D.f);f.w=D.f.w;f.v=D.m===s.h||s.bots?.[f.mit]?D.f.v:hyp(D.m.vx||0,D.m.vz||0);
  /* Zwei wollten denselben Platz: der mit der kleineren Kennung behaelt ihn */for(const[i,,o]of alleB(s))if(i<me&&o?.art==='boot'&&o.mit===f.mit&&o.platz===f.platz){const p=freiB(s,f.mit,me);if(!p)return'steuer';f.platz=p;um(f,P);break}return null}
 f.leer=(f.leer||0)+dt;if(D.da&&(!D.f||D.f.art==='aus'))return naechster(f)||'steuer';if(D.f?.mit===me)return'steuer';if(D.f?.mit&&f.leer>.12){const p=freiB(s,D.f.mit,me);if(!p)return'steuer';f.mit=D.f.mit;f.platz=p;f.leer=0;um(f,P);return null}
 if(!D.da&&f.leer>.4){/* Wer lenkte, ist weg: der vorderste Platz uebernimmt */const l=alleB(s).filter(([,,o])=>o?.art==='boot'&&o.mit===f.mit).sort((a,b)=>a[2].platz-b[2].platz);if(!l.length||l[0][0]===me||f.leer>1.5)return'steuer';if(f.leer>.8){f.mit=l[0][0];um(f,P)}}return null}
function ansSteuer(f,P){f.mit=undefined;f.platz=0;f.leer=0;f.an=0;f.ax=P.x;f.az=P.z;f.v=f.v||0}
/* Der eigene Spieler. true = normales Laufen entfaellt */
export function schritt(s,dt){const f=s.fa,h=s.h;if(!f)return false;s.renn=s.eilK=0;if(s.unten&&f.art==='boot'){/* wer am Boden liegt, treibt zum naechsten Steg, sonst kann niemand helfen */const q=naechster(f);if(q)raus(s,h,q);return false}
 if(f.art==='boot'){let vx,vz;if(f.mit){const r=mitfahrt(s,ichB(s),f,dt,h);if(r==='steuer')ansSteuer(f,h);else if(r){raus(s,h,r,1);h.schutz=Math.max(h.schutz,1);E(s,'anlegen',{x:h.x,z:h.z});return true}}
  if(!f.mit)boot(f,dt,s.geh.x,s.geh.z);setzen(h,f,dt);h.vx=Math.sin(f.w)*f.v;h.vz=Math.cos(f.w)*f.v;s.nah=null;const q=naechster(f,4.8);if(q&&f.an>=1&&Math.abs(f.v)<7)s.nah={art:'ding',id:'anlegen',x:q.x,z:q.z,r:q.r,preis:0}}
 else{f.t+=dt;const u=clamp(f.t/f.d,0,1);h.x=f.x0+(f.x1-f.x0)*u+(f.ex||0)*griff(f);h.z=f.z0+(f.z1-f.z0)*u+(f.ez||0)*griff(f);h.vx=(f.x1-f.x0)/f.d*.4;h.vz=(f.z1-f.z0)/f.d*.4;h.schutz=Math.max(h.schutz,.3);s.nah=null;if(u>=1){s.fa=h.fa=null;raus(s,h,f.nach);E(s,'seilEnde',{x:h.x,z:h.z})}}
 h.gx=h.gz=undefined;return true}
// ---------- Bots fahren selbst: Weg ueber das Wasser als grobes Raster
const WEG=new Map();function wegBoot(a,b){const k=K.NR+a.x+'/'+a.z+'>'+b.x+'/'+b.z;let w=WEG.get(k);if(w)return w;const S=K.SEE,G=2,nx=Math.ceil((S.x1-S.x0)/G)+1,nz=Math.ceil((S.z1-S.z0)/G)+1,zu=(i,j)=>!!land(S.x0+i*G,S.z0+j*G,1.5),[ax,az]=vor(a,3.4),[bx,bz]=vor(b,3.4),I=(x,z)=>[clamp(Math.round((x-S.x0)/G),0,nx-1),clamp(Math.round((z-S.z0)/G),0,nz-1)],[si,sj]=I(ax,az),[ei,ej]=I(bx,bz),her=new Int32Array(nx*nz).fill(-1),q=[ei+ej*nx];her[q[0]]=q[0];for(let n=0;n<q.length;n++){const c=q[n],i=c%nx,j=(c-i)/nx;if(i===si&&j===sj)break;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const x=i+u,y=j+v;if(x<0||y<0||x>=nx||y>=nz)continue;const d=y*nx+x;if(her[d]>=0||zu(x,y)&&!(x===si&&y===sj))continue;her[d]=c;q.push(d)}}
 w=[];let c=si+sj*nx;for(let n=0;n<400&&her[c]>=0&&her[c]!==c;n++){c=her[c];w.push([S.x0+(c%nx)*G,S.z0+Math.floor(c/nx)*G])}w.push([bx,bz]);if(WEG.size>60)WEG.clear();WEG.set(k,w);return w}
/* Welche Boote mit Menschen am Steuer liegen gerade am Steg? Nur frisch bestiegene oder wartende nehmen Bots mit */
function abfahrt(s,m){const B=s.boAb??={};let g=null,b=9;for(const[k,p,f]of alleB(s)){if(istBot(k))continue;if(!lenkt(f)||p.unten){delete B[k];continue}const r=B[k]??={t:s.zeit,q:naechster({x:p.x,z:p.z},6.5)};if(!r.q||s.zeit-r.t>14||!freiB(s,k))continue;const[x,z]=mitte(p,f),[u,v]=vor(r.q);if(hyp(x-u,z-v)>4.6){r.q=null;continue}const d=hyp(r.q.x-m.x,r.q.z-m.z);if(d<b){b=d;g={k,q:r.q,d}}}return g}
/* Ein Mensch steigt ein: Bots in der Naehe laufen zum Steg */
export function ruf(s,m){if(!K.SEE||m.fa||m.unten)return null;const g=abfahrt(s,m);return g&&g.d>1.2?g.q:null}
/* Steht der Bot an einem Steg oder Seil und geht es drueben weiter, faehrt er */
const nameB=(s,m)=>Object.keys(s.bots).find(k=>s.bots[k]===m);
export function botWill(s,m){if(m.fa)return;const g=abfahrt(s,m);if(g&&g.d<2.4){const p=freiB(s,g.k);if(p){mitfahren(s,m,g.k,p);return}}if(!m.feld)return;const c=m.feld[K.zelle(m.x,m.z)];for(const q of K.STATION){if(q.id!=='boot'&&q.id!=='seil'||hyp(q.x-m.x,q.z-m.z)>1.9)continue;let b=c-25,z=null;for(const o of K.STATION)if(o!==q&&o.id===q.id&&(q.id==='boot'||o.paar===q.paar)){const f=m.feld[K.zelle(o.x,o.z)];if(f<b){b=f;z=o}}if(z){
  if(q.id==='boot')/* faehrt schon ein Bot dorthin, steigt er zu */for(const k in s.bots){const o=s.bots[k],f=o.fa;if(o!==m&&lenkt(f)&&f.nach===z&&f.von===q&&hyp(f.x-vor(q)[0],f.z-vor(q)[1])<3){const p=freiB(s,k);if(p){mitfahren(s,m,k,p);return}}}
  einsteigen(s,m,q);if(q.id==='boot'){m.fa.weg=wegBoot(q,z).slice();m.fa.nach=z;m.fa.warte=Object.values(s.bots).some(o=>o!==m&&!o.fa&&!o.unten&&hyp(o.x-m.x,o.z-m.z)<6)?1.6:.5}return}}}
export function botSchritt(s,m,dt){const f=m.fa;if(!f)return false;if(m.unten){raus(s,m,f.nach||f.von||naechster(f));return false}
 if(f.art==='aus'){f.t=Math.min(1,f.t+dt/f.d);m.x=f.x0+(f.x1-f.x0)*f.t;m.z=f.z0+(f.z1-f.z0)*f.t;m.vx=(f.x1-f.x0)/f.d;m.vz=(f.z1-f.z0)/f.d;if(f.t>=1){m.fa=null;m.vx=m.vz=0}return true}
 if(f.art==='seil'){f.t+=dt;const u=clamp(f.t/f.d,0,1);m.x=f.x0+(f.x1-f.x0)*u+(f.ex||0)*griff(f);m.z=f.z0+(f.z1-f.z0)*u+(f.ez||0)*griff(f);m.blick=Math.atan2(f.x1-f.x0,f.z1-f.z0);m.vx=m.vz=0;m.schutz=Math.max(m.schutz||0,.3);if(u>=1)raus(s,m,f.nach);return true}
 m.schutz=Math.max(m.schutz||0,.2);const nm=nameB(s,m);
 if(f.mit){const r=mitfahrt(s,nm,f,dt,m);if(r==='steuer'){ansSteuer(f,m);const q=naechster(f);f.nach=q;f.weg=q?[vor(q)]:[];f.zeit=0}else if(r){raus(s,m,r,1);return true}else{setzen(m,f,dt);m.vx=Math.sin(f.w)*f.v;m.vz=Math.cos(f.w)*f.v;return true}}
 /* Ein Mensch hat das Steuer uebernommen */for(const[k,p,o]of alleB(s))if(!istBot(k)&&lenkt(o)&&!p.unten){const[x,z]=mitte(p,o);if(hyp(x-f.x,z-f.z)<1.3){const i=freiB(s,k);if(i){mitfahren(s,m,k,i);return true}}}
 if(f.warte>0){f.warte-=dt;setzen(m,f,dt);m.vx=m.vz=0;return true}
 const p=f.weg[0];f.zeit=(f.zeit||0)+dt;if(!p||f.zeit>40){raus(s,m,f.nach||naechster(f),1);return true}const dx=p[0]-f.x,dz=p[1]-f.z,d=hyp(dx,dz)||1;if(d<(f.weg.length>1?2.2:1.4))f.weg.shift();boot(f,dt,dx/d*.9,dz/d*.9);setzen(m,f,dt);m.vx=Math.sin(f.w)*f.v;m.vz=Math.cos(f.w)*f.v;return true}
