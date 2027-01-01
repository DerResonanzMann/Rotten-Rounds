// Fahrbare Wagen in der offenen Stadt: offene Jeeps, damit man die Leute darin sieht und jeder hinausschiessen kann. Reine Rechnung, das Bild macht wagenbild.js
// s.wg = [{n,typ,x,z,w,v,hp,ben,tot}] steht auf jedem Geraet gleich. Wer lenkt, rechnet seinen Wagen selbst: fa = {art:'wagen',n,x,z,w,v}. Mitfahrer: fa = {...,mit:<wer lenkt>,platz}
// Der Gastgeber schickt ab und zu alle Plaetze (stand), nach dem Aussteigen meldet der Fahrer seinen letzten Ort (wx)
import{E,schaden}from'./logik.js?v=0a330d88';import*as K from'./karte.js?v=0a330d88';import*as Wa from'./waffen.js?v=0a330d88';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dr=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b)),weich=u=>u*u*(3-2*u),EIN=.4;
/* vm Hoechsttempo, be Beschleunigung, hp Haltbarkeit, st Steuern, ra Wucht */
export const TYP=[{id:'wjeep',de:'Jeep',en:'Jeep',vm:13,be:1.5,hp:100,st:2.5,ra:1},{id:'wpick',de:'Panzerwagen',en:'Armored truck',vm:10.5,be:1.1,hp:200,st:2,ra:1.7},{id:'wbuggy',de:'Buggy',en:'Buggy',vm:16,be:2,hp:65,st:3,ra:.75}];
export const SITZ=[[-.42,.12],[.42,.12],[-.42,-.95],[.42,-.95]];
/* Wo sie stehen: Typ, ungefaehrer Ort, Richtung in Vierteln */
const ORT=[[0,-6,24,1],[2,-29,10,0],[0,10,-29,1],[1,40,-29,1],[0,-45,1,1],[2,14,1,1],[1,27,-10,0],[0,48,31,1],[0,-10,31,1],[2,-29,-46,0],[1,8,-40,0],[0,27,46,0]];
const L2=1.35,R2=.93;
export const an=s=>!!s.wg;
export const ich=s=>s.ichId||'host';const istBot=k=>k.startsWith('bot');
const alle=s=>[[ich(s),s.h,s.fa],...Object.entries(s.koop?.mit||{}).map(([k,m])=>[k,m,m.fa])],faehrt=f=>f?.art==='wagen'&&!f.mit,drin=f=>f?.art==='wagen';
/* ---------- Platz pruefen: drei Kreise hintereinander. Niedriges (Kisten, Saecke) faehrt man einfach um */
const fest=s=>{const D=s.deckung;if(s.wgD!==D||s.wgN!==D.length){s.wgD=D;s.wgN=D.length;s.wgF=D.filter(k=>k.wand||!k.nied)}return s.wgF};
const raus_=(k,x,z,r)=>{const sch=k.s!==undefined,dx=x-k.x,dz=z-k.z,m=k.w/2+k.d/2+r;if(dx>m||dx<-m||dz>m||dz<-m)return null;const X=sch?dx*k.c-dz*k.s:dx,Z=sch?dx*k.s+dz*k.c:dz,ox=k.w/2+r-Math.abs(X),oz=k.d/2+r-Math.abs(Z);if(ox<=0||oz<=0)return null;let a=0,b=0;if(ox<oz)a=ox*(X<0?-1:1);else b=oz*(Z<0?-1:1);return sch?[a*k.c+b*k.s,b*k.c-a*k.s]:[a,b]};
const passt=(s,x,z,w,r=R2)=>{for(const o of[-L2,0,L2]){const a=x+Math.sin(w)*o,b=z+Math.cos(w)*o,i=K.raumVon(a,b);if(i<0||!K.RAUM[i].aussen&&!K.RAUM[i].str)return false;for(const k of s.deckung)if(raus_(k,a,b,r))return false}return true};
export function neu(s){s.wg=null;if(s.art!=='zombie'||s.pv||!K.ZK[s.karte]?.hor)return;s.wg=[];
 for(const[typ,x0,z0,q]of ORT){let b=null,g=1e9;for(let a=-11;a<=11;a+=.5)for(let c=-11;c<=11;c+=.5)for(const w of[q*Math.PI/2,(q+1)*Math.PI/2]){const d=hyp(a,c)+(w===q*Math.PI/2?0:2.5),x=x0+a,z=z0+c;if(d>=g)continue;{const c=Math.abs(Math.cos(w))>.7?1:2.3,e=c>1?1:2.3,r=K.RAUM[K.raumVon(x,z)];if(!r||K.SPUR.some(([k,m])=>k==='x'?r.x0<m&&r.x1>m&&Math.abs(x-m)<2.35+c:r.z0<m&&r.z1>m&&Math.abs(z-m)<2.35+e))continue}if(!passt(s,x,z,w,1.02))continue;if(s.wg.some(o=>hyp(o.x-x,o.z-z)<6)||s.stat?.some(o=>hyp(o.x-x,o.z-z)<3.4)||K.TUER.some(t=>!t.str&&hyp(t.x-x,t.z-z)<4))continue;g=d;b=[x,z,w]}
  if(b)s.wg.push({n:s.wg.length,typ,x:b[0],z:b[1],w:b[2],v:0,hp:TYP[typ].hp,ben:100,tot:0,x0:b[0],z0:b[1],w0:b[2]})}}
/* ---------- Wer sitzt wo */
export const fahrer=(s,n)=>alle(s).find(([,,f])=>faehrt(f)&&f.n===n);
export const leute=(s,n)=>alle(s).filter(([,,f])=>drin(f)&&f.n===n);
const freiP=(s,n,ohne)=>{const b=new Set(leute(s,n).filter(q=>q[0]!==ohne).map(([,,f])=>f.mit?f.platz:0));return[1,2,3].find(p=>!b.has(p))||0};
export const voll=q=>TYP[q.typ].hp;
export const platzOrt=(x,z,w,p)=>{const[a,b]=SITZ[p]||SITZ[0],c=Math.cos(w),n=Math.sin(w);return[x+a*c+b*n,z-a*n+b*c]};
const mitteVon=(x,z,w)=>{const[a,b]=SITZ[0],c=Math.cos(w),n=Math.sin(w);return[x-a*c-b*n,z+a*n-b*c]};
export const wer=(s,k)=>k===ich(s)?s.h:s.koop?.mit?.[k];
/* Abstand vom Rand des Wagens */
const rand=(q,x,z)=>{const c=Math.cos(q.w),n=Math.sin(q.w),dx=x-q.x,dz=z-q.z,X=Math.abs(dx*c-dz*n)-1.02,Z=Math.abs(dx*n+dz*c)-2.2;return X>0&&Z>0?hyp(X,Z):Math.max(X,Z)};
export function nah(s){if(!s.wg||s.sprung)return null;let b=1.5,g=null;for(const q of s.wg)if(!(q.tot>0)&&hyp(q.x-s.h.x,q.z-s.h.z)<5){const d=rand(q,s.h.x,s.h.z);if(d<b&&Math.abs(q.v)<5){const F=fahrer(s,q.n);if(F&&!istBot(F[0])&&!freiP(s,q.n))continue;b=d;g=q}}return g?{art:'ding',id:'wagen',n:g.n,x:g.x,z:g.z,r:0,preis:0}:null}
function setz(s,m,P,q,k){const F=fahrer(s,q.n);const f={art:'wagen',n:q.n,x:q.x,z:q.z,w:q.w,v:F?0:q.v,an:0,ax:P.x,az:P.z};if(F){if(istBot(F[0])&&!istBot(k)){/* Mensch ans Steuer, der Bot rutscht */const p=freiP(s,q.n);if(p){F[1].fa.mit=k;F[1].fa.platz=p}else F[1].fa=null}else{const p=freiP(s,q.n,k);if(!p)return false;f.mit=F[0];f.platz=p}}m.fa=f;P.fa=f;return true}
export function ein(s,n){const q=s.wg?.[n];if(!q||s.fa||s.unten||q.tot>0||!setz(s,s,s.h,q,ich(s)))return false;s.lieg=0;s.huerde=null;s.nah=null;s.wx=null;E(s,'wagen',{k:'ein',x:q.x,z:q.z,mit:s.fa.mit?1:0,typ:q.typ});return true}
/* Aussteigen: links, rechts, hinten, wo eben Platz ist */
function absetzen(s,m,q,p=0){const sd=p%2?1:-1;let o=null;for(const[a,b]of[[sd*1.75,0],[-sd*1.75,0],[sd*1.75,-1.4],[-sd*1.75,-1.4],[sd*1.75,1.4],[0,-3.1],[0,3.1],[sd*2.6,0],[-sd*2.6,0]]){const c=Math.cos(q.w),n=Math.sin(q.w),x=q.x+a*c+b*n,z=q.z-a*n+b*c;if(K.raumVon(x,z)>=0&&K.frei(s,x,z,-.08)){o=[x,z];break}}[m.x,m.z]=o||K.nahe(s,q.x,q.z,q);m.gx=m.gz=undefined;m.vx=m.vz=0;m.fa=null;m.feld=null;m.wp=null;m.fT=0}
export function aus(s,still){const f=s.fa,q=s.wg?.[f?.n];if(!q)return false;if(!f.mit){q.v=0;s.wx=[q.n,+q.x.toFixed(2),+q.z.toFixed(2),+q.w.toFixed(2),Math.round(q.hp),Math.round(q.ben)];s.wxT=s.zeit+2;q.mein=s.zeit+2}s.fa=null;absetzen(s,s.h,q,f.platz);s.h.schutz=Math.max(s.h.schutz,.8);if(!still)E(s,'wagen',{k:'aus',x:q.x,z:q.z});return true}
/* Ausweichhilfe: Steht in Fahrtrichtung etwas, lenkt er zu der freien Seite, die am naechsten am Wunsch liegt */
const blick=(s,q,w,L)=>{for(let o=1.6;o<=L;o+=.8){const x=q.x+Math.sin(w)*o,z=q.z+Math.cos(w)*o;if(K.raumVon(x,z)<0)return o;for(const k of fest(s))if(raus_(k,x,z,1.05))return o;for(const u of s.wg)if(u!==q&&!(u.tot>0)&&hyp(u.x-x,u.z-z)<2.6)return o}return L+1};
function hilf(s,q,a){if(Math.abs(a)>1.2)return a;const L=3.2+Math.abs(q.v)*.45,w=q.w+a;if(blick(s,q,w,L)>L)return a;let b=null,g=0;for(const o of[.25,-.25,.5,-.5,.8,-.8,1.1,-1.1]){const d=blick(s,q,w+o,L)-Math.abs(o)*1.2;if(d>g+.3){g=d;b=o}if(d>L)break}return b===null?a:a+b}
/* ---------- Fahren: Man zieht dorthin, wo man hin will. Zieht man nach hinten, setzt er zurueck */
export function fahre(s,q,dt,gx,gz,leer){const T=TYP[q.typ],l=Math.min(1,hyp(gx,gz)),vm=leer?3.6:T.vm;
 /* Haengt er fest, setzt er von selbst kurz zurueck und dreht sich dabei */if(q.los>0){q.los-=dt;q.w+=q.ld*1.5*dt*Math.min(1,Math.abs(q.v)/2);q.v+=(-4.6-q.v)*Math.min(1,dt*3.2)}else if(l>.12){let a=dr(Math.atan2(gx,gz),q.w);const zur=q.rw?Math.abs(a)>1.25:Math.abs(a)>2.25&&q.v<4;q.rw=zur;if(zur){const b=dr(a,Math.PI);q.w+=clamp(-b,-1.6*dt,1.6*dt)*-1*Math.min(1,Math.abs(q.v)/2.5);q.v+=(-5*l-q.v)*Math.min(1,dt*2.2)}
  else{a=hilf(s,q,a);q.w+=clamp(a,-T.st*dt,T.st*dt)*(.3+.7*Math.min(1,Math.abs(q.v)/4))*(Math.abs(q.v)<.3?.25:1);const zi=vm*l*Math.max(.28,Math.cos(a));q.v+=(zi-q.v)*Math.min(1,dt*(zi<q.v?2.6:T.be));q.dri=Math.abs(a)>.9&&q.v>7?1:0}}
 else{q.rw=false;q.fe=0;q.v*=Math.exp(-dt*1.7);if(Math.abs(q.v)<.12)q.v=0;q.dri=0}
 const F=fest(s),n=Math.max(1,Math.ceil(Math.abs(q.v)*dt/.22));let stoss=0;
 for(let i=0;i<n;i++){const ox=q.x,oz=q.z,ow=q.w;q.x+=Math.sin(q.w)*q.v*dt/n;q.z+=Math.cos(q.w)*q.v*dt/n;let px=0,pz=0;
  for(let r=0;r<2;r++)for(const o of[L2,-L2,0]){const a=q.x+Math.sin(q.w)*o,b=q.z+Math.cos(q.w)*o;for(const k of F){const p=raus_(k,a,b,R2);if(!p)continue;q.x+=p[0];q.z+=p[1];px+=p[0];pz+=p[1];if(o){const t=(p[0]*Math.cos(q.w)-p[1]*Math.sin(q.w))*Math.sign(o);q.w+=clamp(t*.35,-.05,.05)}break}
   for(const u of s.wg)if(u!==q&&!(u.tot>0)&&hyp(u.x-a,u.z-b)<3.4)for(const o2 of[-L2,0,L2]){const x=a-u.x-Math.sin(u.w)*o2,z=b-u.z-Math.cos(u.w)*o2,d=hyp(x,z);if(d<1.85&&d>.01){let m=1.85-d;if(!fahrer(s,u.n)&&Math.abs(q.v)>.5){/* leere Wagen schiebt man zur Seite */const X=u.x-x/d*m*.6,Z_=u.z-z/d*m*.6;if(passt(s,X,Z_,u.w,.9)){u.x=X;u.z=Z_;u.mein=s.zeit+1;m*=.4}}q.x+=x/d*m;q.z+=z/d*m;px+=x/d*m;pz+=z/d*m}}}
  for(const o of[-L2,0,L2])if(K.raumVon(q.x+Math.sin(q.w)*o,q.z+Math.cos(q.w)*o)<0){q.x=ox;q.z=oz;q.w=ow;px=-Math.sin(q.w)*q.v;pz=-Math.cos(q.w)*q.v;break}
  const d=hyp(px,pz);if(d>1e-3){const g=Math.max(0,-(px*Math.sin(q.w)+pz*Math.cos(q.w))*Math.sign(q.v)/d);if(g>.15){stoss=Math.max(stoss,g*Math.abs(q.v));q.v*=1-.85*g}}}
 if(l>.4&&!(q.los>0)&&!q.rw&&Math.abs(q.v)<.9){if((q.fe=(q.fe||0)+dt)>.75){q.fe=0;q.los=.75;const a=dr(Math.atan2(gx,gz),q.w);q.ld=Math.abs(a)>.12?Math.sign(a):q.ld===1?-1:1}}else if(!(q.los>0))q.fe=Math.max(0,(q.fe||0)-dt*2);
 if(stoss>4.5&&!(q.stT>s.zeit)){q.stT=s.zeit+.4;q.hp-=stoss*.55/T.ra;E(s,'wagen',{k:'wand',x:q.x,z:q.z,n:stoss})}
 /* Niedriges unter den Raedern: kleiner Huepfer */if(Math.abs(q.v)>2)for(const k of s.deckung)if(k.nied&&!k.wand&&Math.abs(k.x-q.x)<3&&Math.abs(k.z-q.z)<3&&raus_(k,q.x+Math.sin(q.w)*L2,q.z+Math.cos(q.w)*L2,.7)){if(!(q.huT>s.zeit)){q.huT=s.zeit+.5;q.hu=.25;q.v*=.86;E(s,'wagen',{k:'huepf',x:q.x,z:q.z})}break}
 if(q.hu>0)q.hu=Math.max(0,q.hu-dt)}
/* Ueberfahren */
function ramme(s,q){const V=Math.abs(q.v);if(V<2.6)return;const T=TYP[q.typ],c=Math.cos(q.w),n=Math.sin(q.w),S=Math.sign(q.v);for(const e of[...s.g]){if(e.hp<=0||e.zust==='steigt'&&e.t>.5)continue;const dx=e.x-q.x,dz=e.z-q.z;if(Math.abs(dx)>3.6||Math.abs(dz)>3.6)continue;const X=dx*c-dz*n,Z=dx*n+dz*c;if(Math.abs(X)>1.05+e.r||Math.abs(Z)>2.35+e.r||e.waT>s.zeit)continue;e.waT=s.zeit+.45;const gr=e.art==='boss'||e.art==='zfett'||e.art==='brocken';schaden(s,e,Wa.zHP(Math.max(1,s.z.runde))*(s.horde?Wa.HORDE_HP:1)*(.25+V*.13)*T.ra,'wagen');if(e.hp>0&&!gr){e.vx+=n*S*V*.9+c*Math.sign(X)*3;e.vz+=c*S*V*.9-n*Math.sign(X)*3;e.starr=Math.max(e.starr||0,.35)}q.v*=gr?.35:1-.035/T.ra;q.hp-=gr?7:.45;E(s,'wagen',{k:'treff',x:e.x,z:e.z,n:V,gr:gr?1:0})}}
function platzt(s,q){q.hp=0;q.tot=40;q.v=0;E(s,'explosionG',{x:q.x,z:q.z,r:4.5});for(const e of[...s.g])if(e.hp>0&&hyp(e.x-q.x,e.z-q.z)<4.5+e.r)schaden(s,e,Wa.zHP(Math.max(1,s.z.runde))*3,'wagen')}
/* Ein Zombie schlaegt zu: Der Wagen faengt es ab, solange er haelt. true = dem Spieler passiert nichts */
export function faengt(s){const f=s.fa,q=s.wg?.[f?.n];if(f?.art!=='wagen'||!q||q.hp<=0)return false;if(f.mit)return true;if(q.auT>s.zeit)return true;q.auT=s.zeit+.3;q.hp-=3.5*(s.we?Math.max(.55,1-.15*(s.we.b?.[3]||0)):1);E(s,'wagen',{k:'kratz',x:q.x,z:q.z});return true}
function sitzAuf(P,f,dt){const[x,z]=platzOrt(f.x,f.z,f.w,f.mit?f.platz:0);f.an=Math.min(1,(f.an??1)+dt/EIN);const u=weich(f.an);P.x=u<1?f.ax+(x-f.ax)*u:x;P.z=u<1?f.az+(z-f.az)*u:z}
const folge=(f,q)=>{f.x=q.x;f.z=q.z;f.w=q.w;f.v=q.v};
/* Mitfahrer: 'aus' = Wagen weg, 'steuer' = jetzt selbst lenken */
function mitfahrt(s,k,f,dt){const q=s.wg[f.n];if(!q||q.tot>0)return'aus';const F=fahrer(s,f.n);if(F){f.mit=F[0];f.leer=0;for(const[i,,o]of leute(s,f.n))if(i<k&&o.mit&&o.platz===f.platz){const p=freiP(s,f.n,k);if(!p)return'aus';f.platz=p;break}return''}f.leer=(f.leer||0)+dt;if(f.leer<.5)return'';const l=leute(s,f.n).sort((a,b)=>istBot(a[0])-istBot(b[0])||a[2].platz-b[2].platz);return l[0]?.[0]===k?istBot(k)?'aus':'steuer':f.leer>2.5?'aus':''}
/* Der eigene Spieler im Wagen. true = normales Laufen entfaellt */
export function schritt(s,dt){const f=s.fa,h=s.h,q=s.wg?.[f.n];if(!q){s.fa=null;return false}s.renn=s.eilK=0;h.fa=f;if(s.unten||s.geist){aus(s,1);return false}
 if(f.mit){const r=mitfahrt(s,ich(s),f,dt);if(r==='aus'){aus(s);return true}if(r){f.mit=undefined;f.platz=0;f.an=0;f.ax=h.x;f.az=h.z}}
 if(!f.mit){/* Zwei am Steuer: der mit der kleineren Kennung bleibt */const o=alle(s).find(([i,,g])=>i!==ich(s)&&faehrt(g)&&g.n===f.n);if(o&&!istBot(o[0])&&o[0]<ich(s)){const p=freiP(s,f.n,ich(s));if(!p){aus(s);return true}f.mit=o[0];f.platz=p}
  else{let leer=0;if(s.we){q.ben=Math.max(0,q.ben-Math.abs(q.v)*dt*.11);leer=q.ben<=0}fahre(s,q,dt,s.geh.x,s.geh.z,leer);ramme(s,q);if(q.hp<=0){const b=s.fa;aus(s,1);s.wx[4]=0;platzt(s,q);h.schutz=Math.max(h.schutz,1.2);void b;return true}}}
 folge(f,q);sitzAuf(h,f,dt);h.vx=Math.sin(f.w)*f.v;h.vz=Math.cos(f.w)*f.v;h.gx=h.gz=undefined;s.nah={art:'ding',id:'wraus',n:f.n,x:f.x,z:f.z,r:0,preis:0};return true}
/* Jeder Schritt auf jedem Geraet: Wagen der anderen nachfuehren, Leute hineinsetzen, Wracks erneuern */
export function takt(s,dt){if(!s.wg)return;if(s.wx&&s.zeit>s.wxT)s.wx=null;const gast=s.koop?.rolle==='gast',M=s.koop?.mit||{};
 for(const k in M){const m=M[k],f=m.fa;if(s.bots?.[k])continue;if(m.wx&&!faehrt(f)){const q=s.wg[m.wx[0]];if(q&&!fahrer(s,q.n)){q.x=m.wx[1];q.z=m.wx[2];q.w=m.wx[3];q.v=0;q.hp=m.wx[4];q.ben=m.wx[5];q.mein=s.zeit+1.2;if(q.hp<=0&&!(q.tot>0)){q.tot=40;E(s,'explosionG',{x:q.x,z:q.z,r:4.5})}}}
  if(!faehrt(f)||!s.wg[f.n])continue;const q=s.wg[f.n],[x,z]=f.dx!==undefined?[m.x+f.dx,m.z+f.dz]:mitteVon(m.x,m.z,f.w),d=hyp(x-q.x,z-q.z),u=d>5?1:Math.min(1,dt*16);q.x+=(x-q.x)*u;q.z+=(z-q.z)*u;q.w+=dr(f.w,q.w)*Math.min(1,dt*14);q.v=hyp(m.vx||0,m.vz||0)*(Math.cos(dr(Math.atan2(m.vx||0,m.vz||1e-6),q.w))<-.2?-1:1);if(f.hp!==undefined)q.hp=f.hp;if(f.ben!==undefined)q.ben=f.ben;q.tot=0;folge(f,q)}
 for(const k in M){const m=M[k],f=m.fa;if(!drin(f)||s.bots?.[k]||!s.wg[f.n])continue;folge(f,s.wg[f.n]);const[x,z]=platzOrt(f.x,f.z,f.w,f.mit?f.platz:0);m.x=x;m.z=z}
 for(const q of s.wg){if(q.tot>0){if((q.tot-=dt)<=0){q.tot=0;q.hp=voll(q);q.ben=Math.max(q.ben,40);q.x=q.x0;q.z=q.z0;q.w=q.w0;q.v=0;q.mein=0}}else if(q.v&&!fahrer(s,q.n)){/* rollt aus */q.v=0}
  if(gast&&q.zi&&!fahrer(s,q.n)&&!(q.mein>s.zeit)){const[x,z,w,hp,ben,tot]=q.zi,u=Math.min(1,dt*6);q.x+=(x-q.x)*u;q.z+=(z-q.z)*u;q.w+=dr(w,q.w)*u;if(!(q.tot>0)||!tot){q.hp=hp;if(tot&&!q.tot)q.tot=tot;if(!tot)q.tot=0}q.ben=ben}}}
/* Wagen schiebt Figuren weg, damit niemand hindurchlaeuft */
export function stoss(s,p,r){for(const q of s.wg){const dx=p.x-q.x,dz=p.z-q.z;if(dx>4||dx<-4||dz>4||dz<-4||q.tot>0)continue;const c=Math.cos(q.w),n=Math.sin(q.w),X=dx*c-dz*n,Z=dx*n+dz*c,ox=1+r-Math.abs(X),oz=2.15+r-Math.abs(Z);if(ox<=0||oz<=0)continue;let a=0,b=0;if(ox<oz)a=ox*(X<0?-1:1);else b=oz*(Z<0?-1:1);p.x+=a*c+b*n;p.z+=b*c-a*n}}
/* ---------- Bots fahren mit, lenken aber nie selbst */
export function botSchritt(s,m,dt,k){if(!s.wg)return false;const f=m.fa;if(drin(f)){if(m.unten){absetzen(s,m,s.wg[f.n]||{x:m.x,z:m.z,w:0},f.platz);return false}const r=f.mit?mitfahrt(s,k,f,dt):'aus';if(r){absetzen(s,m,s.wg[f.n],f.platz);return false}folge(f,s.wg[f.n]);sitzAuf(m,f,dt);m.vx=Math.sin(f.w)*f.v;m.vz=Math.cos(f.w)*f.v;m.schutz=Math.max(m.schutz||0,.2);return true}
 if(f||m.unten||(m.waT=(m.waT||0)-dt)>0)return false;m.waT=.25;let weit=0;for(const[i,p,g]of alle(s)){if(istBot(i)||!faehrt(g)||p.unten)continue;const q=s.wg[g.n];if(!q||!freiP(s,g.n))continue;const d=rand(q,m.x,m.z);/* steht daneben, oder der Wagen ist ihm laengst davongefahren */if(d<2.2&&Math.abs(q.v)<7||d>22&&(m.waW=(m.waW||0)+.25)>3.5){m.waW=0;return setz(s,m,m,q,k)}if(d>22)weit=1}if(!weit)m.waW=0;return false}
/* Wohin ein Bot laufen soll, wenn ein Mensch gerade eingestiegen ist und wartet */
export function ruf(s,m){if(!s.wg||m.fa||m.unten)return null;let b=11,g=null;for(const[i,,f]of alle(s))if(!istBot(i)&&faehrt(f)){const q=s.wg[f.n];if(!q||Math.abs(q.v)>2||!freiP(s,f.n))continue;const d=hyp(q.x-m.x,q.z-m.z);if(d<b&&d>2.6){b=d;g=q}}return g}
/* ---------- Netz */
export const packe=(f,m,s)=>{const q=s?.wg?.[f.n];return f.mit?[3,+f.w.toFixed(2),f.n,f.platz,f.mit]:f.an<1&&m?[3,+f.w.toFixed(2),f.n,0,0,Math.round(q?.hp??99),Math.round(q?.ben??99),+(f.x-m.x).toFixed(2),+(f.z-m.z).toFixed(2)]:[3,+f.w.toFixed(2),f.n,0,0,Math.round(q?.hp??99),Math.round(q?.ben??99)]};
export const lies=(a,zahl)=>({art:'wagen',w:zahl(a[1],-99,99),n:zahl(a[2],0,31)|0,...(typeof a[4]==='string'?{mit:a[4].slice(0,40),platz:clamp(zahl(a[3],1,3)|0,1,3)}:{hp:zahl(a[5],0,999),ben:zahl(a[6],0,100),...(typeof a[7]==='number'?{dx:zahl(a[7],-9,9),dz:zahl(a[8],-9,9)}:{})})});
export const liesX=(a,zahl)=>Array.isArray(a)?[zahl(a[0],0,31)|0,zahl(a[1],-90,90),zahl(a[2],-90,90),zahl(a[3],-99,99),zahl(a[4],0,999),zahl(a[5],0,100)]:null;
export const stand=s=>s.wg.map(q=>[+q.x.toFixed(1),+q.z.toFixed(1),+dr(q.w,0).toFixed(2),Math.round(q.hp),Math.round(q.ben),Math.ceil(q.tot)]);
export function standRein(s,l){if(!s.wg||!Array.isArray(l))return;l.forEach((a,i)=>{const q=s.wg[i];if(q&&Array.isArray(a)&&a.length>5&&a.every(v=>typeof v==='number'&&v===v))q.zi=[clamp(a[0],-90,90),clamp(a[1],-90,90),a[2],clamp(a[3],0,999),clamp(a[4],0,100),clamp(a[5],0,60)]})}
export const hoch=f=>f.an<1?-.14*weich(f.an)+Math.sin(Math.PI*f.an)*.5:-.14;
