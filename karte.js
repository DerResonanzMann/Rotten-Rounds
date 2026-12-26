// Zombie-Karte: laedt eine Karte aus karten.js und rechnet Waende, begehbare Flaeche und Wegfeld. Reine Daten, keine Grafik.
import{zombieKarte,arena,ZK,AK_,TB}from'./karten.js?v=c8051c56';
export{ZK,AK_,TB};
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export let RAUM=[],TUER=[],EIN=[],PROP=[],FASS=[],KISTENORT=[],STATION=[],DECKUNG=[],SAEULE=[],NR='',GRENZE=60;
let WAND=[],X0=0,Z0=0,GX=1,GZ=1,Q=new Int32Array(1);
export function lade(art,nr=0,duell=false){const k=art+nr+(duell?'d':'');if(k===NR)return;NR=k;const K=art==='arena'?arena(nr,duell):zombieKarte(nr);RAUM=K.raum;TUER=K.tuer;EIN=K.ein;PROP=K.prop;FASS=K.fass;KISTENORT=K.kiste;DECKUNG=K.deckung||[];SAEULE=K.saeulen||[];
 for(const p of PROP)p.r=raumVon(p.x,p.z);
 STATION=[...K.stat.map(([art,id,x,z,q])=>({art,id,x,z,q,e:art==='perk'||art==='turm'||art==='verst'?1:0})),...KISTENORT.map(([x,z,q],i)=>({art:'kiste',id:'kiste',x,z,q,nr:i}))].map(q=>({...q,r:raumVon(q.x,q.z)}));
 X0=Math.min(...RAUM.map(r=>r.x0))-1;Z0=Math.min(...RAUM.map(r=>r.z0))-1;GX=Math.max(...RAUM.map(r=>r.x1))+1-X0;GZ=Math.max(...RAUM.map(r=>r.z1))+1-Z0;Q=new Int32Array(GX*GZ);
 // Waende: Kanten aller Raeume in Ein-Meter-Stuecken sammeln, damit gemeinsame Waende nur einmal vorkommen
 const L=new Map(),dazu=(v,c,a,b)=>{const m=L.get(v+'/'+c)||new Set();for(let t=a;t<b;t++)m.add(t);L.set(v+'/'+c,m)};if(art!=='arena')for(const r of RAUM){dazu(1,r.x0,r.z0,r.z1);dazu(1,r.x1,r.z0,r.z1);dazu(0,r.z0,r.x0,r.x1);dazu(0,r.z1,r.x0,r.x1)}
 WAND=[];for(const[k_,m]of L){const[v,c]=k_.split('/').map(Number),t=[...m].sort((a,b)=>a-b);let a=t[0];t.forEach((q,i)=>{if(t[i+1]===q+1)return;linie(v,c,a,q+1);a=t[i+1]})}}
// Wandlinie mit Luecken fuer Tueren; Fenster und Loecher (fen) halten Spieler auf, aber keine Kugeln
function linie(v,c,a,b){const da=t=>Math.abs((v?t.x:t.z)-c)<.1&&(v?t.z:t.x)>a&&(v?t.z:t.x)<b,l=[...TUER.filter(t=>!!t.v===!!v&&da(t)).map(t=>[v?t.z:t.x,TB/2]),...EIN.filter(t=>t.nx!==undefined&&!!t.nx===!!v&&da(t)).map(t=>[v?t.z:t.x,.88,1])].sort((p,q)=>p[0]-q[0]);let s=a;for(const[m,hb,fen]of[...l,[1e9,0]]){const e=Math.min(b,m-hb);if(fen)WAND.push(v?{x:c,z:m,w:.44,d:hb*2,wand:1,fen:1}:{x:m,z:c,w:hb*2,d:.44,wand:1,fen:1});if(e>s)WAND.push(v?{x:c,z:(s+e)/2,w:.44,d:e-s,wand:1}:{x:(s+e)/2,z:c,w:e-s,d:.44,wand:1});s=m+hb}}
export const raumVon=(x,z)=>{for(let i=0;i<RAUM.length;i++){const r=RAUM[i];if(x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1)return i}return -1};
export const tuerBox=t=>t.v?{x:t.x,z:t.z,w:.5,d:TB,wand:1}:{x:t.x,z:t.z,w:TB,d:.5,wand:1};
export const offen=(s,i)=>(s.z.tuer>>i&1)===1;
export function boxen(s){s.deckung=[...WAND,...TUER.filter((_,i)=>!offen(s,i)).map(tuerBox),...PROP.filter(p=>p.w).map(p=>({x:p.x,z:p.z,w:p.w,d:p.d}))];
 // begehbare Bereiche
 const da=new Set([0]);for(let n=0;n<RAUM.length;n++)TUER.forEach((t,i)=>{if(offen(s,i)){if(da.has(t.a))da.add(t.b);if(da.has(t.b))da.add(t.a)}});s.z.da=da;
 // Raster fuer das Wegfeld
 const g=s.z.netz=new Uint8Array(GX*GZ);for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++){const x=i+X0+.5,z=j+Z0+.5;if(raumVon(x,z)<0){g[j*GX+i]=1;continue}for(const k of s.deckung){const m=k.wand?.18:.34;if(Math.abs(x-k.x)<k.w/2+m&&Math.abs(z-k.z)<k.d/2+m){g[j*GX+i]=1;break}}}
 s.z.feld=null;s.z.fassung=(s.z.fassung||0)+1}
export const zelle=(x,z)=>clamp(Math.floor(z-Z0),0,GZ-1)*GX+clamp(Math.floor(x-X0),0,GX-1);
// Entfernung jeder Zelle zum naechsten Ziel (Breitensuche)
export function feld(s,ziele){const f=new Int16Array(GX*GZ).fill(9999),g=s.z.netz;let a=0,e=0;for(const p of ziele){let c=zelle(p.x,p.z);if(g[c]){let b=9,q=-1;for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const k=c+j*GX+i;if(k>=0&&k<g.length&&!g[k]){const d=hyp(i,j);if(d<b){b=d;q=k}}}if(q<0)continue;c=q}f[c]=0;Q[e++]=c}
 while(a<e){const c=Q[a++],d=f[c]+1,i=c%GX;for(const k of[i>0?c-1:-1,i<GX-1?c+1:-1,c-GX,c+GX])if(k>=0&&k<g.length&&!g[k]&&f[k]>d){f[k]=d;Q[e++]=k}}return f}
// Richtung zum Ziel entlang des Wegfelds
export function richtung(s,f,x,z){const c=zelle(x,z),i=c%GX,j=(c-i)/GX,g=s.z.netz;let b=g[c]?9998:f[c],q=-1;for(let a=-1;a<2;a++)for(let o=-1;o<2;o++){if(!a&&!o)continue;const I=i+o,J=j+a;if(I<0||J<0||I>=GX||J>=GZ)continue;const k=J*GX+I;if(g[k])continue;if(a&&o&&(g[c+o]||g[c+a*GX]))continue;const v=f[k]+(a&&o?.4:0);if(v<b){b=v;q=k}}
 if(q<0)return null;const dx=q%GX+X0+.5-x,dz=Math.floor(q/GX)+Z0+.5-z,l=hyp(dx,dz)||1;return[dx/l,dz/l]}
export const frei=(s,x,z,m=0)=>{if(raumVon(x,z)<0)return false;for(const k of s.deckung)if(Math.abs(x-k.x)<k.w/2+.45+m&&Math.abs(z-k.z)<k.d/2+.45+m)return false;for(const a of s.autos)if(hyp(x-a.x,z-a.z)<1.6)return false;return true};
// Freier Platz in einem offenen Bereich, a bis b Meter entfernt
export function ort(s,a=3,b=9,rand=.2,nur){const h=s.h,l=[...s.z.da];for(let i=0;i<60;i++){const r=RAUM[nur??l[Math.floor(s.rnd()*l.length)]],x=r.x0+1.2+s.rnd()*(r.x1-r.x0-2.4),z=r.z0+1.2+s.rnd()*(r.z1-r.z0-2.4),d=hyp(x-h.x,z-h.z);if((i>45||d>a&&d<b)&&frei(s,x,z,rand)&&(!s.stat||s.stat.every(q=>hyp(q.x-x,q.z-z)>1.6)))return[x,z]}return[h.x+1,h.z]}

// Naechste freie Stelle im selben Raum wie der Bezugspunkt
export function nahe(s,x,z,bei){const r=RAUM[bei?raumVon(bei.x,bei.z):0]||RAUM[0];let b=1e9,o=bei?[bei.x,bei.z]:[x,z];for(let a=r.x0+1;a<=r.x1-1;a+=.5)for(let c=r.z0+1;c<=r.z1-1;c+=.5){const d=hyp(a-x,c-z);if(d<b&&frei(s,a,c,.1)&&(!bei||hyp(a-bei.x,c-bei.z)>.9)){b=d;o=[a,c]}}return o}
