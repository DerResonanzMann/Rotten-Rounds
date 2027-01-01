// Duell: Schaden, Deckung nehmen, Sicht (Fog of War, Taschenlampe), Bots mit Wegfindung. Wer zuletzt steht, holt den Punkt.
import{E,FELD,SAEULEN,SR}from'./logik.js?v=e07f95d6';
import*as K from'./karte.js?v=e07f95d6';
import{lokal,welt,amRand,drin}from'./form.js?v=e07f95d6';
import*as Wa from'./waffen.js?v=e07f95d6';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,dreh=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// Schaden je Kugel bei 100 Leben. Jede Waffe braucht rund eine Sekunde Treffer, niemand faellt durch einen einzigen Schuss.
export const PV={pistole:16,magnum:36,wueste:26,smg:8,uzi:6.5,pdw:7,schrot:9,kurz:7,auto:6,sturm:11,ak:12.5,stakk:11,dmr:28,sniper:72,mg:8,rotor:5.5,tesla:30,rohr:60,flamme:4,reihe:7,kanone:50,keller:9.5,vektor:6,hebel:34,brecher:8,fal:19,bull:9,riegel:10,donner:75,schiene:60,werfer:45},HOECHST={kurz:58,schrot:62,auto:34,brecher:50};
export const treffer=(id,n)=>Math.min(HOECHST[id]||75,(PV[id]||8)*n);
// ---------- Deckung: niedrige Stuecke lassen sich nehmen. Geduckt faengt das Stueck alles von der anderen Seite ab, beim Zielen schaut man drueber und ist zu treffen.
// An hohen Stuecken und Waenden steht man im Schutz der Kante und lehnt sich beim Zielen um die Ecke. Dabei bewegt sich die Figur wirklich hinaus.
const niedrig=k=>!k.wand&&!k.hoch;let DL=[];
export function deckNah(s,p,m=.66){DL=s.deckung||[];let b=m,q=null;DL.forEach((k,i)=>{const h=niedrig(k)?0:.06,[x,z]=amRand(k,p.x,p.z),d=hyp(p.x-x,p.z-z);if(d+h<b){b=d+h;q={i,x,z,d}}});return q}
export const lehnt=(s,p)=>p.dk>=0&&!!s.deckung?.[p.dk]&&!niedrig(s.deckung[p.dk]);
// Stelle an der Ecke, von der aus man in Richtung w schiessen kann
function ecke(s,k,p,w,weit=2){const[X,Z]=lokal(k,p.x,p.z),lang=Math.abs(X)<k.w/2+.1&&Math.abs(Z)>=k.d/2-.05,o=[];for(const v of[-1,1])o.push(lang?welt(k,v*(k.w/2+.52),Z):welt(k,X,v*(k.d/2+.52)));let b=null,g=Wa.frei_(s,p.x,p.z,w,12,false,false)[0]+1;for(const[x,z]of o){const d=hyp(x-p.x,z-p.z);if(d>weit||Math.abs(x)>10.9||Math.abs(z)>14.9||!K.KANTE.every(([a,c,e])=>x*a+z*c<e)||DL.some(q=>q!==k&&drin(q,x,z,.38)))continue;const v=Wa.frei_(s,x,z,w,12,false,false)[0]-d*.4;if(v>g){g=v;b=[x,z]}}return b}
export function decke(s){const h=s.h;if(s.unten||s.d.pause>0)return false;if(h.dk>=0){h.dk=-1;h.auf=0;h.ek=null;E(s,'deckRaus',{x:h.x,z:h.z});return true}const q=deckNah(s,h);if(!q)return false;h.dk=q.i;h.auf=0;h.ek=null;E(s,'deckRein',{x:h.x,z:h.z});return true}
const zieh=(h,x,z,v)=>{const dx=x-h.x,dz=z-h.z,d=hyp(dx,dz);if(d<=v){h.x=x;h.z=z;return true}h.x+=dx/d*v;h.z+=dz/d*v;return false};
export function deckSchritt(s,dt){const h=s.h;s.deckDa=!!deckNah(s,h);if(!(h.dk>=0))return;const zielt=s.ziel.x||s.ziel.z;
 if(lehnt(s,h)&&!s.unten&&!s.sprung){const k=s.deckung[h.dk];if(!h.ek&&zielt){const p=ecke(s,k,h,Math.atan2(s.ziel.x,s.ziel.z));if(p)h.ek={rx:h.x,rz:h.z,px:p[0],pz:p[1]}}
  if(h.ek){if(zielt)h.auf=.2;else h.auf=Math.max(0,h.auf-dt);h.vx=h.vz=0;if(h.auf>0)zieh(h,h.ek.px,h.ek.pz,dt*7.5);else if(zieh(h,h.ek.rx,h.ek.rz,dt*7.5))h.ek=null;return}
  h.auf=0;const q=amRand(k,h.x,h.z);if(hyp(q[0]-h.x,q[1]-h.z)>.8)h.dk=-1;return}
 h.ek=null;if(s.unten||s.sprung||!s.deckDa||deckNah(s,h).i!==h.dk){h.dk=-1;h.auf=0;return}if(zielt)h.auf=.28;else h.auf=Math.max(0,h.auf-dt)}
export const geduckt=h=>h.dk>=0&&!(h.auf>0)&&!!DL[h.dk]&&niedrig(DL[h.dk]);
const frei2=p=>p.auf>0&&p.dk>=0&&DL[p.dk]&&niedrig(DL[p.dk])?p.dk:-1;
export const sichtD=(s,a,b)=>{DL=s.deckung||[];const d=hyp(b.x-a.x,b.z-a.z);return Wa.frei_(s,a.x,a.z,Math.atan2(b.x-a.x,b.z-a.z),d,false,false,frei2(a),frei2(b))[0]>=d-.05};
// ---------- Sicht. s.fow: 0 alles, 1 Fog of War (was hinter Waenden liegt, bleibt dunkel), 2 Taschenlampe
export const KEGEL=.56;const hoch=(s,x,z,w,L)=>Wa.frei_(s,x,z,w,L,false,false,-1,-1,1)[0];
export const augen=(s,x,z,w,L=34)=>hoch(s,x,z,w,L);
export function sieht(s,a,wi,m,modus=s.fow){const d=hyp(m.x-a.x,m.z-a.z),w=Math.atan2(m.x-a.x,m.z-a.z);if(hoch(s,a.x,a.z,w,d)<d-.35)return false;if(geduckt(m)&&!sichtD(s,a,m)&&d>1.6)return false;return modus<2||d<2.3||Math.abs(dreh(w,wi))<KEGEL||m.laut>0}
// ---------- Wegfindung fuer Bots: halbe Meter grosses Raster
const N=.5,BX=46,BZ=62,ux=-11.5,uz=-15.5;let raster=null,von=null;
function netz(s){if(von===s.deckung&&raster)return raster;von=s.deckung;raster=new Uint8Array(BX*BZ);for(let j=0;j<BZ;j++)for(let i=0;i<BX;i++){const x=ux+(i+.5)*N,z=uz+(j+.5)*N;if(Math.abs(x)>10.75||Math.abs(z)>14.75){raster[j*BX+i]=1;continue}if(s.arena&&K.KANTE.some(([a,b,d])=>x*a+z*b>d-.2)){raster[j*BX+i]=1;continue}for(const k of s.deckung||[])if(drin(k,x,z,.40)){raster[j*BX+i]=1;break}for(const p of SAEULEN)if(hyp(p[0]-x,p[1]-z)<SR+.45)raster[j*BX+i]=1}return raster}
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
 const mensch=Math.max(0,...Object.entries(D.st).filter(([k])=>!k.startsWith('bot')).map(q=>q[1])),k=clamp(.18+.11*(mensch-(D.st[ich]||0))+.02*D.nr,.05,.8),A=Wa.WAFFE[m.w.id];
 let h=null,hk='',best=1e9;for(const[i,q]of alle){if(!sieht(s,m,m.blick,q,s.fow>1?2:1))continue;const v=hyp(q.x-m.x,q.z-m.z)+(sichtD(s,m,q)?0:4)+(i===m.gegner?-1.5:0)+(q.hp||0)*.03;if(v<best){best=v;h=q;hk=i}}
 if(h){m.gegner=hk;m.letzt={x:h.x,z:h.z,t:0,b:h.blick}}else{if(m.letzt&&(m.letzt.t+=dt)>5)m.letzt=null;
  // Schuesse hoert man: ungefaehre Richtung merken
  if(!m.letzt)for(const[,q]of alle)if(q.laut>0&&hyp(q.x-m.x,q.z-m.z)<16){m.letzt={x:q.x+(s.rnd()-.5)*3,z:q.z+(s.rnd()-.5)*3,t:1.6};m.denk=0;break}}
 const d=h?hyp(h.x-m.x,h.z-m.z):99,los=!!h&&sichtD(s,m,h);m.sieht=los?m.sieht+dt:Math.max(0,m.sieht-dt*2);
 // Wer den Menschen nur ausserhalb von dessen Bildschirm sieht, darf nicht schiessen und muss naeher heran
 const weitWeg=los&&!imBild(s,m,h),schwach=m.hp<38,wunsch=weitWeg?3.6:clamp(A.w*.55,3,h&&!h.bot?5.5:7.5);
 // In Deckung: im Wechsel sichern und schiessen. An hohen Stuecken tritt der Bot dafuer um die Ecke.
 if(m.dk>=0){const e=m.ek,n=e?1:deckNah(s,m,.8);if(!e&&(!n||n.i!==m.dk))m.dk=-1;else{m.dT-=dt;m.dkT=(m.dkT||0)+dt;const muss=m.lad>0||schwach&&m.sauer>0;
   if(muss){m.auf=0;m.dT=Math.max(m.dT,.3)}else if(m.dT<=0){m.auf=m.auf>0?0:9;m.dT=m.auf>0?.8+s.rnd()*.9:.4+s.rnd()*(1.1-.5*k);if(!m.auf)m.dN++;if(!m.auf&&m.dN>(m.sahDk?3:1)+s.rnd()*2||!h&&!m.letzt||D.zeit>40||m.dkT>(m.sahDk?7:2.6)||weitWeg){m.dk=-1;m.ek=null;m.auf=0;m.flanke=2+s.rnd()*2.5;m.denk=0}}
   if(los)m.sahDk=1;
   if(m.dk>=0&&e){const x=(m.auf>0?e.px:e.rx)-m.x,z=(m.auf>0?e.pz:e.rz)-m.z,l=hyp(x,z),v=Math.min(5.2,l*14);if(l>2.6){m.dk=-1;m.ek=null}else{m.vx=l>.02?x/l*v:0;m.vz=l>.02?z/l*v:0}}else m.vx=m.vz=0;
   // Der Gegner kommt von der Seite: Diese Deckung taugt nichts mehr
   if(m.dk>=0&&los&&!(m.auf>0)&&d<A.w){m.dk=-1;m.ek=null;m.denk=0;m.flanke=0}}}
 if(!(m.dk>=0)){m.auf=0;m.ek=null;m.flanke=(m.flanke||0)-dt;const l0=hyp(m.vx,m.vz);m.steh=l0<.5?(m.steh||0)+dt:0;if(m.steh>.7){m.denk=0;m.steh=0;m.unruhe=1}
  if((m.denk-=dt)<=0||!m.ziel){m.denk=.7+s.rnd()*.7;let z=null;const f=h||m.letzt,W_=netz(s),zu=(x,z_)=>Math.abs(x)>10.7||Math.abs(z_)>14.7||!!W_[zelle(x,z_)]&&nahe(W_,zelle(x,z_))===zelle(x,z_);
   const druck=h&&!schwach&&m.lad<=0&&(weitWeg||(h.hp||99)<m.hp-25||h.lad>0);
   if(f&&!druck&&!(m.flanke>0)&&D.zeit<40&&(m.lad>0||schwach||m.unruhe||s.rnd()<.45+.3*k)){let b=8.5;const ziel_={x:f.x,z:f.z,dk:-1},fb=f.b??f.blick??0,wert=(rx,rz,px,pz)=>{const e=hyp(rx-m.x,rz-m.z),r=hyp(rx-f.x,rz-f.z);if(r<2.6||e>11)return 99;const seit=Math.abs(dreh(Math.atan2(rx-f.x,rz-f.z),fb));return e*(schwach?1.1:.75)+Math.abs(r-wunsch)*.4-(seit>1.2?1.4*k:0)+(r>A.w?3:0)+s.rnd()*1.6};
     (s.deckung||[]).forEach((q,i)=>{if(niedrig(q)){const w=Math.atan2(q.x-f.x,q.z-f.z),lx=lokal({...q,x:0,z:0},Math.sin(w),Math.cos(w)),qx=q.w/2+.46,qz=q.d/2+.46,t=Math.min(qx/Math.max(.01,Math.abs(lx[0])),qz/Math.max(.01,Math.abs(lx[1]))),[x,y]=welt(q,clamp(lx[0]*t,-qx,qx),clamp(lx[1]*t,-qz,qz));if(zu(x,y))return;const v=wert(x,y);if(v<b){b=v;z={x,z:y,i}}return}
      // Hohe Stuecke: acht Stellen neben den Ecken. Gut ist, wo man verdeckt steht und nach einem Schritt freie Sicht hat
      const hx=q.w/2,hz=q.d/2;for(const a of[-1,1])for(const c of[-1,1])for(const u of[0,1]){const R_=u?[a*Math.max(0,hx-.35),c*(hz+.47)]:[a*(hx+.47),c*Math.max(0,hz-.35)],P_=u?[a*(hx+.52),c*(hz+.47)]:[a*(hx+.47),c*(hz+.52)],[rx,rz]=welt(q,...R_),[px,pz]=welt(q,...P_);if(zu(rx,rz)||zu(px,pz))continue;const v=wert(rx,rz)-.6;if(v>=b||sichtD(s,{x:rx,z:rz,dk:-1},ziel_)||!sichtD(s,{x:px,z:pz,dk:-1},ziel_))continue;b=v;z={x:rx,z:rz,i,px,pz}}})}
   m.unruhe=0;
   if(!z){if(f){let b=-9;const a0=Math.atan2(m.x-f.x,m.z-f.z),nah_=druck?2.6:3.4;for(let i=0;i<14;i++){const w=a0+(s.rnd()-.5)*(druck?1.6:4.8),q=nah_+s.rnd()*Math.min(4.5,A.w*.55),p={x:clamp(f.x+Math.sin(w)*q,-10.4,10.4),z:clamp(f.z+Math.cos(w)*q,-14.4,14.4),dk:-1};if(W_[zelle(p.x,p.z)])continue;const seit=Math.abs(dreh(Math.atan2(p.x-f.x,p.z-f.z),f.b??f.blick??0)),v=(sichtD(s,p,{x:f.x,z:f.z,dk:-1})?schwach?-3:3:0)-hyp(p.x-m.x,p.z-m.z)*.14-Math.abs(q-wunsch)*.2+(seit>1.3?1.5*k:0)+s.rnd();if(v>b){b=v;z=p}}z??={x:f.x,z:f.z}}
    else{// Niemand zu sehen: der Reihe nach die Ecken des Platzes absuchen, naeher am Gegner als Zufall
     const q=alle[Math.floor(s.rnd()*alle.length)][1],u=s.fow>1?8:5.5;for(let i=0;i<8;i++){z={x:clamp(q.x+(s.rnd()-.5)*u*2,-10.4,10.4),z:clamp(q.z+(s.rnd()-.5)*u*2,-14.4,14.4)};if(!W_[zelle(z.x,z.z)]&&hyp(z.x-m.x,z.z-m.z)>3)break}m.denk+=1.2}}
   m.ziel=z;m.F=feld(s,z.x,z.z)}
  const z=m.ziel,e=hyp(z.x-m.x,z.z-m.z);if(z.i>=0&&e<.5&&(z.px!==undefined||deckNah(s,m,.8)?.i===z.i)){m.dk=z.i;m.ek=z.px!==undefined?{rx:z.x,rz:z.z,px:z.px,pz:z.pz}:null;m.dT=.25+s.rnd()*.4;m.dN=0;m.dkT=0;m.sahDk=0;m.auf=0;m.vx=m.vz=0;m.steh=0}
  else{let gx=0,gz=0;const r=e<.7?[z.x,z.z]:richtung(s,m);if(!r||e<.3){if(!los)m.denk=Math.min(m.denk,.12)}else{const x=r[0]-m.x,q=r[1]-m.z,l=hyp(x,q)||1;gx=x/l;gz=q/l}
   // Im offenen Feuergefecht nie stehen bleiben: seitlich pendeln
   if(los&&!(z.i>=0)){if((m.strT=(m.strT||0)-dt)<=0){m.strT=.45+s.rnd()*.8;m.str=s.rnd()<.5?-1:1}const w=Math.atan2(h.x-m.x,h.z-m.z),sx=Math.cos(w)*m.str,sz=-Math.sin(w)*m.str,fern_=d>wunsch+1.5?.6:d<2.4?-.8:0;gx=gx*.45+sx*.9+Math.sin(w)*fern_;gz=gz*.45+sz*.9+Math.cos(w)*fern_;const l=hyp(gx,gz)||1;gx/=l;gz/=l;if(Wa.frei_(s,m.x,m.z,Math.atan2(gx,gz),.9)[0]<.85||Math.abs(m.x+gx)>10.8||Math.abs(m.z+gz)>14.8){m.str=-m.str;gx=-sx;gz=-sz}}
   const v=los&&!(z.i>=0)?3.5:h?4.4:5.5;m.vx+=(gx*v-m.vx)*Math.min(1,dt*10);m.vz+=(gz*v-m.vz)*Math.min(1,dt*10)}}
 if(m.sauer>0){m.sauer-=dt;if(!(m.dk>=0)&&m.dash<=0&&s.rnd()<k*.12){m.dash=4.5-k*1.5;const w=Math.atan2(m.vz,-m.vx);m.spr=.56;m.vx=Math.sin(w)*6.2;m.vz=Math.cos(w)*6.2;m.schutz=.2}}if(m.spr>0){m.spr-=dt;if(m.spr<=0){m.vx*=.15;m.vz*=.15}}m.sprung=m.spr>0;
 Wa.koerper(s,m,dt);
 const f=h||m.letzt,soll=f&&(h||m.letzt.t<1.5)?Math.atan2(f.x+(f.vx||0)*.05-m.x,f.z+(f.vz||0)*.05-m.z):hyp(m.vx,m.vz)>.8?Math.atan2(m.vx,m.vz)+Math.sin(s.zeit*1.7+m.x)*.5:m.blick;m.blick+=dreh(soll,m.blick)*Math.min(1,dt*(3.6+k*4.4));
 if(los&&!geduckt(m)&&m.sieht>(h.bot?.72:.85)-.3*k&&d<A.w&&imBild(s,m,h)&&m.cd<=0&&m.lad<=0&&m.mag>0&&Math.abs(dreh(soll,m.blick))<.25){m.cd=A.t*(1.45-.35*k)+(A.t<.15&&m.mag%5===0?.38:0);m.laut=.7;const w=m.blick+(s.rnd()+s.rnd()-1)*(.31-.17*k+Math.max(0,d-5)*.014+(h.bot?0:.17+Math.min(.12,hyp(h.vx||0,h.vz||0)*.026)));m.mag--;m.n++;m.wi=w;Wa.feuer(s,m.x,m.z,w,m.w,false,0,0,frei2(m));let n=0;for(let i=0;i<A.n;i++){const a=w+(s.rnd()+s.rnd()-1)*A.streu,vx=Math.sin(a),vz=Math.cos(a),dx=h.x-m.x,dz=h.z-m.z;if(dx*vx+dz*vz>0&&Math.abs(dx*vz-dz*vx)<.45)n++}
  if(n){const v=Math.round(treffer(m.w.id,n)*(h.bot?1:.8));(m.lt??={})[hk]=s.zeit;m.scha=(m.scha||0)+Math.min(v,Math.max(0,h.hp));if(hk===s.ichId)Wa.pvpSchaden(s,v,ich);else if(h.bot)Wa.botTreffer(s,h,v,ich);else m.pd[hk]=Math.round(((m.pd[hk]||0)+v)*10)/10}}}
