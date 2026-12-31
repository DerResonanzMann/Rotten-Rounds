// Meer, Boote und Seilrutschen. Reine Rechnung, das Bild macht spiel.js.
// Boot: frei steuerbar mit der Laufrichtung, stoesst an Inseln ab, anlegen geht an jedem Steg. Seil: rauscht von allein zum anderen Ende.
// s.fa bzw. m.fa = {art:'boot',x,z,w,v,von} oder {art:'seil',x0,z0,x1,z1,t,d}. Beides reist als kurze Zahl mit (netz.js: fa)
import{E}from'./logik.js?v=a83d47a3';import*as K from'./karte.js?v=a83d47a3';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),dr=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export const VB=9.5,VS=12;
export const stege=()=>K.STATION.filter(q=>q.id==='boot'),seile=()=>K.STATION.filter(q=>q.id==='seil');
/* Vor welcher Stelle liegt das Boot? q.q = Richtung zum Wasser in Vierteln */
export const vor=(q,d=3)=>[q.x+Math.sin(q.q*Math.PI/2)*d,q.z+Math.cos(q.q*Math.PI/2)*d];
const land=(x,z,m)=>{for(const r of K.RAUM)if(r.e===K.SEE.e&&x>r.x0-m&&x<r.x1+m&&z>r.z0-m&&z<r.z1+m)return r;return null};
/* Hoehe ueber dem Boden der Etage, nur fuer das Bild */
export const hoch=f=>!f?0:f.art==='boot'?-.50:.55-Math.sin(Math.PI*clamp(f.t/f.d,0,1))*.75;
export const packe=f=>f?f.art==='boot'?[1,+f.w.toFixed(2)]:[2,+(f.t/f.d).toFixed(2)]:null;
export function einsteigen(s,m,q){if(m.fa)return false;if(q.id==='boot'){const[x,z]=vor(q);m.fa={art:'boot',x,z,w:q.q*Math.PI/2,v:0,von:q}}else{const o=K.STATION.find(o=>o.id==='seil'&&o!==q&&o.paar===q.paar);if(!o)return false;const d=hyp(o.x-q.x,o.z-q.z)/VS;m.fa={art:'seil',x0:q.x,z0:q.z,x1:o.x,z1:o.z,t:0,d,nach:o,von:q}}return true}
/* Wo die Figur gerade an Land gehoert: dorthin schauen die Zombies, waehrend man auf dem Wasser ist */
export const anker=m=>m.fa?.von?{x:m.fa.von.x,z:m.fa.von.z}:m.fa===undefined||!m.fa?m:naechster(m)||m;
export const naechster=(m,r=1e9)=>{let b=r,g=null;for(const q of stege()){const[x,z]=vor(q),d=hyp(x-m.x,z-m.z);if(d<b){b=d;g=q}}return g};
export function boot(f,dt,gx,gz){const l=Math.min(1,hyp(gx,gz));if(l>.12){const ziel=Math.atan2(gx,gz),a=dr(ziel,f.w);f.w+=clamp(a,-2.3*dt,2.3*dt)*(.35+.65*Math.min(1,Math.abs(f.v)/3+.3));f.v+=(VB*l*Math.max(.18,Math.cos(a))-f.v)*Math.min(1,dt*1.5)}else f.v*=Math.exp(-dt*.9);
 const S=K.SEE,n=Math.max(1,Math.ceil(Math.abs(f.v)*dt/.25));for(let i=0;i<n;i++){f.x+=Math.sin(f.w)*f.v*dt/n;f.z+=Math.cos(f.w)*f.v*dt/n;const r=land(f.x,f.z,1.35);if(r){const a=[f.x-(r.x0-1.35),r.x1+1.35-f.x,f.z-(r.z0-1.35),r.z1+1.35-f.z],k=a.indexOf(Math.min(...a));if(k===0)f.x=r.x0-1.36;else if(k===1)f.x=r.x1+1.36;else if(k===2)f.z=r.z0-1.36;else f.z=r.z1+1.36;f.v*=.86;f.rum=(f.rum||0)+1}f.x=clamp(f.x,S.x0,S.x1);f.z=clamp(f.z,S.z0,S.z1)}}
function raus(s,m,q){m.fa=null;m.x=q.x;m.z=q.z;m.vx=m.vz=0;m.gx=m.gz=undefined;m.feld=null;m.fT=0;m.wp=null}
export function anlegen(s){const h=s.h,f=s.fa;if(!f||f.art!=='boot')return false;const q=naechster(f,4.8);if(!q)return false;s.fa=h.fa=null;raus(s,h,q);h.schutz=Math.max(h.schutz,1);E(s,'anlegen',{x:q.x,z:q.z});return true}
/* Der eigene Spieler. true = normales Laufen entfaellt */
export function schritt(s,dt){const f=s.fa,h=s.h;if(!f)return false;if(s.unten&&f.art==='boot'){/* wer am Boden liegt, treibt zum naechsten Steg, sonst kann niemand helfen */const q=naechster(f);if(q){s.fa=h.fa=null;raus(s,h,q)}return false}
 if(f.art==='boot'){boot(f,dt,s.geh.x,s.geh.z);h.x=f.x;h.z=f.z;h.vx=Math.sin(f.w)*f.v;h.vz=Math.cos(f.w)*f.v;s.nah=null;const q=naechster(f,4.8);if(q&&Math.abs(f.v)<7)s.nah={art:'ding',id:'anlegen',x:q.x,z:q.z,r:q.r,preis:0}}
 else{f.t+=dt;const u=clamp(f.t/f.d,0,1);h.x=f.x0+(f.x1-f.x0)*u;h.z=f.z0+(f.z1-f.z0)*u;h.vx=(f.x1-f.x0)/f.d*.4;h.vz=(f.z1-f.z0)/f.d*.4;h.schutz=Math.max(h.schutz,.3);s.nah=null;if(u>=1){s.fa=h.fa=null;raus(s,h,f.nach);E(s,'seilEnde',{x:h.x,z:h.z})}}
 h.gx=h.gz=undefined;return true}
// ---------- Bots fahren selbst: Weg ueber das Wasser als grobes Raster
const WEG=new Map();function wegBoot(a,b){const k=K.NR+a.x+'/'+a.z+'>'+b.x+'/'+b.z;let w=WEG.get(k);if(w)return w;const S=K.SEE,G=2,nx=Math.ceil((S.x1-S.x0)/G)+1,nz=Math.ceil((S.z1-S.z0)/G)+1,zu=(i,j)=>!!land(S.x0+i*G,S.z0+j*G,1.5),[ax,az]=vor(a,3.4),[bx,bz]=vor(b,3.4),I=(x,z)=>[clamp(Math.round((x-S.x0)/G),0,nx-1),clamp(Math.round((z-S.z0)/G),0,nz-1)],[si,sj]=I(ax,az),[ei,ej]=I(bx,bz),her=new Int32Array(nx*nz).fill(-1),q=[ei+ej*nx];her[q[0]]=q[0];for(let n=0;n<q.length;n++){const c=q[n],i=c%nx,j=(c-i)/nx;if(i===si&&j===sj)break;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const x=i+u,y=j+v;if(x<0||y<0||x>=nx||y>=nz)continue;const d=y*nx+x;if(her[d]>=0||zu(x,y)&&!(x===si&&y===sj))continue;her[d]=c;q.push(d)}}
 w=[];let c=si+sj*nx;for(let n=0;n<400&&her[c]>=0&&her[c]!==c;n++){c=her[c];w.push([S.x0+(c%nx)*G,S.z0+Math.floor(c/nx)*G])}w.push([bx,bz]);if(WEG.size>60)WEG.clear();WEG.set(k,w);return w}
/* Steht der Bot an einem Steg oder Seil und geht es drueben weiter, faehrt er */
export function botWill(s,m){if(!m.feld||m.fa)return;const c=m.feld[K.zelle(m.x,m.z)];for(const q of K.STATION){if(q.id!=='boot'&&q.id!=='seil'||hyp(q.x-m.x,q.z-m.z)>1.9)continue;let b=c-25,z=null;for(const o of K.STATION)if(o!==q&&o.id===q.id&&(q.id==='boot'||o.paar===q.paar)){const f=m.feld[K.zelle(o.x,o.z)];if(f<b){b=f;z=o}}if(z){einsteigen(s,m,q);if(q.id==='boot'){m.fa.weg=wegBoot(q,z).slice();m.fa.nach=z}return}}}
export function botSchritt(s,m,dt){const f=m.fa;if(!f)return false;if(m.unten){raus(s,m,f.nach||f.von);return false}
 if(f.art==='seil'){f.t+=dt;const u=clamp(f.t/f.d,0,1);m.x=f.x0+(f.x1-f.x0)*u;m.z=f.z0+(f.z1-f.z0)*u;m.blick=Math.atan2(f.x1-f.x0,f.z1-f.z0);m.vx=m.vz=0;m.schutz=Math.max(m.schutz||0,.3);if(u>=1)raus(s,m,f.nach);return true}
 const p=f.weg[0];f.zeit=(f.zeit||0)+dt;if(!p||f.zeit>40){raus(s,m,f.nach);return true}const dx=p[0]-f.x,dz=p[1]-f.z,d=hyp(dx,dz)||1;if(d<(f.weg.length>1?2.2:1.4))f.weg.shift();boot(f,dt,dx/d*.9,dz/d*.9);m.x=f.x;m.z=f.z;m.vx=Math.sin(f.w)*f.v;m.vz=Math.cos(f.w)*f.v;m.blick=f.w;m.schutz=Math.max(m.schutz||0,.2);return true}
