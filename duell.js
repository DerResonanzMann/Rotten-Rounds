// Duell: Schaden, Deckung nehmen, Sicht (Fog of War, Taschenlampe), Bots mit Wegfindung. Wer zuletzt steht, holt den Punkt.
import{E,FELD,SAEULEN,SR}from'./logik.js?v=d2f3fd3d';
import*as K from'./karte.js?v=d2f3fd3d';
import*as Wa from'./waffen.js?v=d2f3fd3d';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,dreh=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// Schaden je Kugel bei 100 Leben. Jede Waffe braucht rund eine Sekunde Treffer, niemand faellt durch einen einzigen Schuss.
export const PV={pistole:16,magnum:36,wueste:26,smg:8,uzi:6.5,pdw:7,schrot:9,kurz:7,auto:6,sturm:11,ak:12.5,stakk:11,dmr:28,sniper:72,mg:8,rotor:5.5,tesla:30,rohr:60,flamme:4},HOECHST={kurz:58,schrot:62,auto:34};
export const treffer=(id,n)=>Math.min(HOECHST[id]||75,(PV[id]||8)*n);
// ---------- Deckung: niedrige Stuecke lassen sich nehmen. Geduckt faengt das Stueck alles von der anderen Seite ab, beim Zielen schaut man drueber und ist zu treffen.
const niedrig=k=>!k.wand&&!k.hoch;
export function deckNah(s,p,m=.66){let b=m,q=null;(s.deckung||[]).forEach((k,i)=>{if(!niedrig(k))return;const x=clamp(p.x,k.x-k.w/2,k.x+k.w/2),z=clamp(p.z,k.z-k.d/2,k.z+k.d/2),d=hyp(p.x-x,p.z-z);if(d<b){b=d;q={i,x,z,d}}});return q}
export function decke(s){const h=s.h;if(s.unten||s.d.pause>0)return false;if(h.dk>=0){h.dk=-1;h.auf=0;E(s,'deckRaus',{x:h.x,z:h.z});return true}const q=deckNah(s,h);if(!q)return false;h.dk=q.i;h.auf=0;E(s,'deckRein',{x:h.x,z:h.z});return true}
export function deckSchritt(s,dt){const h=s.h;s.deckDa=!!deckNah(s,h);if(!(h.dk>=0))return;if(s.unten||s.sprung||!s.deckDa||deckNah(s,h).i!==h.dk){h.dk=-1;h.auf=0;return}if(s.ziel.x||s.ziel.z)h.auf=.28;else h.auf=Math.max(0,h.auf-dt)}
export const geduckt=h=>h.dk>=0&&!(h.auf>0);
const frei2=p=>p.auf>0&&p.dk>=0?p.dk:-1;
export const sichtD=(s,a,b)=>{const d=hyp(b.x-a.x,b.z-a.z);return Wa.frei_(s,a.x,a.z,Math.atan2(b.x-a.x,b.z-a.z),d,false,false,frei2(a),frei2(b))[0]>=d-.05};
// ---------- Sicht. s.fow: 0 alles, 1 Fog of War (was hinter Waenden liegt, bleibt dunkel), 2 Taschenlampe
export const KEGEL=.56;const hoch=(s,x,z,w,L)=>Wa.frei_(s,x,z,w,L,false,false,-1,-1,1)[0];
export const augen=(s,x,z,w,L=34)=>hoch(s,x,z,w,L);
export function sieht(s,a,wi,m,modus=s.fow){const d=hyp(m.x-a.x,m.z-a.z),w=Math.atan2(m.x-a.x,m.z-a.z);if(hoch(s,a.x,a.z,w,d)<d-.35)return false;if(geduckt(m)&&!sichtD(s,a,m)&&d>1.6)return false;return modus<2||d<2.3||Math.abs(dreh(w,wi))<KEGEL||m.laut>0}
// ---------- Wegfindung fuer Bots: halbe Meter grosses Raster
const N=.5,BX=46,BZ=62,ux=-11.5,uz=-15.5;let raster=null,von=null;
function netz(s){if(von===s.deckung&&raster)return raster;von=s.deckung;raster=new Uint8Array(BX*BZ);for(let j=0;j<BZ;j++)for(let i=0;i<BX;i++){const x=ux+(i+.5)*N,z=uz+(j+.5)*N;if(Math.abs(x)>10.75||Math.abs(z)>14.75){raster[j*BX+i]=1;continue}for(const k of s.deckung||[])if(Math.abs(x-k.x)<k.w/2+.40&&Math.abs(z-k.z)<k.d/2+.40){raster[j*BX+i]=1;break}for(const p of SAEULEN)if(hyp(p[0]-x,p[1]-z)<SR+.45)raster[j*BX+i]=1}return raster}
const zelle=(x,z)=>clamp(Math.floor((z-uz)/N),0,BZ-1)*BX+clamp(Math.floor((x-ux)/N),0,BX-1),ort=c=>[ux+(c%BX+.5)*N,uz+(Math.floor(c/BX)+.5)*N];
const nahe=(g,c)=>{if(!g[c])return c;let b=99,q=c;const i=c%BX,j=Math.floor(c/BX);for(let a=-4;a<5;a++)for(let e=-4;e<5;e++){const x=i+a,z=j+e;if(x<0||z<0||x>=BX||z>=BZ||g[z*BX+x])continue;const d=a*a+e*e;if(d<b){b=d;q=z*BX+x}}return q};
const Q=new Int32Array(BX*BZ);export function feld(s,x,z){const g=netz(s),F=new Int16Array(BX*BZ).fill(-1),st=nahe(g,zelle(x,z));let a=0,e=1;Q[0]=st;F[st]=0;while(a<e){const c=Q[a++],i=c%BX;for(const n of[i?c-1:-1,i<BX-1?c+1:-1,c-BX,c+BX])if(n>=0&&n<F.length&&!g[n]&&F[n]<0){F[n]=F[c]+1;Q[e++]=n}}return F}
const gerade=(s,a,x,z)=>{const d=hyp(x-a.x,z-a.z);if(d<.05)return true;const w=Math.atan2(x-a.x,z-a.z),c=Math.cos(w)*.36,i=Math.sin(w)*.36;return Wa.frei_(s,a.x+c,a.z-i,w,d)[0]>=d-.03&&Wa.frei_(s,a.x-c,a.z+i,w,d)[0]>=d-.03};
function richtung(s,m){let c=nahe(netz(s),zelle(m.x,m.z)),b=c;const F=m.F;if(!F||F[c]<0)return null;for(let n=0;n<14&&F[c]>0;n++){let q=c;const i=c%BX;for(const o of[i?c-1:-1,i<BX-1?c+1:-1,c-BX,c+BX])if(o>=0&&o<F.length&&F[o]>=0&&F[o]<F[q])q=o;if(q===c)break;c=q;const[x,z]=ort(c);if(gerade(s,m,x,z))b=c;else if(n>2)break}return ort(b)}
// Kein Beschuss von ausserhalb: Bots feuern nur, wenn der Mensch sie auf einem Handybildschirm auch sehen koennte
const imBild=(s,m,h)=>{if(h.bot)return true;const b=h===s.h&&s.bild?s.bild:[4.6,7.6];return Math.abs(h.x-m.x)<b[0]&&Math.abs(h.z-m.z)<b[1]};
// ---------- Bots
export function bot(s,m,dt,ich){if(m.unten)return;const D=s.d;m.laut=Math.max(0,(m.laut||0)-dt);if(D.pause>0||D.nr===0){m.vx=m.vz=0;return}
 const alle=[[s.ichId,Object.assign(s.h,{unten:s.unten})],...Object.entries(s.koop.mit)].filter(([k,q])=>k!==ich&&!q.unten);if(!alle.length){m.vx=m.vz=0;return}
 const mensch=Math.max(0,...Object.entries(D.st).filter(([k])=>!k.startsWith('bot')).map(q=>q[1])),k=clamp(.35+.12*(mensch-(D.st[ich]||0))+.03*D.nr,.15,1),A=Wa.WAFFE[m.w.id];
 let h=null,hk='',best=1e9;for(const[i,q]of alle){if(!sieht(s,m,m.blick,q,s.fow>1?2:1))continue;const v=hyp(q.x-m.x,q.z-m.z)+(sichtD(s,m,q)?0:4)+(i===m.gegner?-1.5:0);if(v<best){best=v;h=q;hk=i}}
 if(h){m.gegner=hk;m.letzt={x:h.x,z:h.z,t:0}}else if(m.letzt&&(m.letzt.t+=dt)>5)m.letzt=null;
 const d=h?hyp(h.x-m.x,h.z-m.z):99,los=!!h&&sichtD(s,m,h);m.sieht=los?m.sieht+dt:Math.max(0,m.sieht-dt*2);
 // Deckung: ducken und auftauchen im Wechsel
 if(m.dk>=0){const n=deckNah(s,m,.8);if(!n||n.i!==m.dk)m.dk=-1;else{m.vx=m.vz=0;m.dT-=dt;const muss=m.lad>0||m.hp<30&&m.sauer>0;if(muss){m.auf=0;m.dT=Math.max(m.dT,.3)}else if(m.dT<=0){m.auf=m.auf>0?0:9;m.dT=m.auf>0?.9+s.rnd()*.9:.5+s.rnd()*(1.3-.6*k);if(!m.auf&&(++m.dN>(los?3:1)+s.rnd()*2)||!h&&!m.letzt||D.zeit>40){m.dk=-1;m.auf=0;m.flanke=3.5+s.rnd()*3;m.denk=0}}}}
 if(!(m.dk>=0)){m.auf=0;m.flanke=(m.flanke||0)-dt;if((m.denk-=dt)<=0||!m.ziel){m.denk=.8+s.rnd()*.8;let z=null;const f=h||m.letzt;
   if(f&&!(m.flanke>0)&&D.zeit<40&&(m.lad>0||m.hp<60||s.rnd()<.6)){let b=9;(s.deckung||[]).forEach((q,i)=>{if(!niedrig(q))return;const w=Math.atan2(q.x-f.x,q.z-f.z),sx=Math.sin(w),sz=Math.cos(w),qx=q.w/2+.46,qz=q.d/2+.46,t=Math.min(qx/Math.max(.01,Math.abs(sx)),qz/Math.max(.01,Math.abs(sz))),p={x:clamp(q.x+sx*t,q.x-qx,q.x+qx),z:clamp(q.z+sz*t,q.z-qz,q.z+qz),i};if(Math.abs(p.x)>10.6||Math.abs(p.z)>14.6||netz(s)[zelle(p.x,p.z)]&&nahe(netz(s),zelle(p.x,p.z))===zelle(p.x,p.z))return;const e=hyp(p.x-m.x,p.z-m.z),r=hyp(p.x-f.x,p.z-f.z);if(r<2.5||r>A.w)return;const v=e+Math.abs(r-6)*.35+s.rnd()*2;if(v<b){b=v;z=p}})}
   if(!z){if(f){let b=-9;const a0=Math.atan2(m.x-f.x,m.z-f.z);for(let i=0;i<10;i++){const w=a0+(s.rnd()-.5)*4.4,q=3+s.rnd()*Math.min(5,A.w*.6),p={x:clamp(f.x+Math.sin(w)*q,-10.4,10.4),z:clamp(f.z+Math.cos(w)*q,-14.4,14.4),dk:-1};if(netz(s)[zelle(p.x,p.z)])continue;const v=(sichtD(s,p,{...f,auf:0})?3:0)-hyp(p.x-m.x,p.z-m.z)*.12+s.rnd();if(v>b){b=v;z=p}}z??={x:f.x,z:f.z}}else{const q=alle[Math.floor(s.rnd()*alle.length)][1],u=s.fow>1?9:6;z={x:clamp(q.x+(s.rnd()-.5)*u,-10.4,10.4),z:clamp(q.z+(s.rnd()-.5)*u,-14.4,14.4)};m.denk+=1.4}}
   m.ziel=z;m.F=feld(s,z.x,z.z)}
  const z=m.ziel,e=hyp(z.x-m.x,z.z-m.z);if(z.i>=0&&e<.55&&deckNah(s,m,.8)?.i===z.i){m.dk=z.i;m.dT=.35+s.rnd()*.5;m.dN=0;m.auf=0;m.vx=m.vz=0}else{const r=e<.7?[z.x,z.z]:richtung(s,m);if(!r||e<.35){m.vx*=.8;m.vz*=.8;if(!(z.i>=0))m.denk=Math.min(m.denk,.2)}else{const x=r[0]-m.x,q=r[1]-m.z,l=hyp(x,q)||1,v=los&&!(z.i>=0)?3.4:4.3;m.vx+=(x/l*v-m.vx)*Math.min(1,dt*10);m.vz+=(q/l*v-m.vz)*Math.min(1,dt*10)}}}
 if(m.sauer>0){m.sauer-=dt;if(!(m.dk>=0)&&m.dash<=0&&s.rnd()<k*.12){m.dash=4.5-k*1.5;const w=Math.atan2(m.vz,-m.vx);m.spr=.13;m.vx=Math.sin(w)*22;m.vz=Math.cos(w)*22;m.schutz=.2}}if(m.spr>0){m.spr-=dt;if(m.spr<=0){m.vx*=.15;m.vz*=.15}}m.sprung=m.spr>0;
 Wa.koerper(s,m,dt);
 const f=h||m.letzt,soll=f&&(h||m.letzt.t<1.5)?Math.atan2(f.x+(f.vx||0)*.05-m.x,f.z+(f.vz||0)*.05-m.z):hyp(m.vx,m.vz)>.8?Math.atan2(m.vx,m.vz)+Math.sin(s.zeit*1.7+m.x)*.5:m.blick;m.blick+=dreh(soll,m.blick)*Math.min(1,dt*(3.6+k*4.4));
 if(los&&!geduckt(m)&&m.sieht>.72-.3*k&&d<A.w&&imBild(s,m,h)&&m.cd<=0&&m.lad<=0&&m.mag>0&&Math.abs(dreh(soll,m.blick))<.25){m.cd=A.t*(1.45-.35*k)+(A.t<.15&&m.mag%5===0?.38:0);m.laut=.7;const w=m.blick+(s.rnd()+s.rnd()-1)*(.31-.17*k+Math.max(0,d-5)*.012);m.mag--;m.n++;m.wi=w;Wa.feuer(s,m.x,m.z,w,m.w,false,0,0,frei2(m));let n=0;for(let i=0;i<A.n;i++){const a=w+(s.rnd()+s.rnd()-1)*A.streu,vx=Math.sin(a),vz=Math.cos(a),dx=h.x-m.x,dz=h.z-m.z;if(dx*vx+dz*vz>0&&Math.abs(dx*vz-dz*vx)<.45)n++}
  if(n){const v=treffer(m.w.id,n);if(hk===s.ichId)Wa.pvpSchaden(s,v,ich);else if(h.bot)Wa.botTreffer(s,h,v,ich);else m.pd[hk]=Math.round(((m.pd[hk]||0)+v)*10)/10}}}
