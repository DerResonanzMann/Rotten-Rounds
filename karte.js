// Zombie-Karte: acht Bereiche, dazu Tueren, Einstiege, Moebel und ein Wegfeld. Reine Daten und Rechnung, keine Grafik.
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export const RAUM=[
 {id:'floor',name:'Floor',x0:-10,x1:10,z0:-8,z1:8,tex:'techno',lampe:'#ffd2a0'},
 {id:'bar',name:'Bar',x0:-26,x1:-10,z0:-8,z1:8,tex:'rap',lampe:'#ffb060'},
 {id:'wc',name:'Toiletten',x0:-26,x1:-12,z0:-20,z1:-8,tex:'electro',lampe:'#bfe8d8'},
 {id:'maschine',name:'Maschinenraum',x0:-12,x1:8,z0:-22,z1:-8,tex:'dnb',lampe:'#ffe0b0'},
 {id:'lager',name:'Lager',x0:10,x1:26,z0:-8,z1:8,tex:'rap',lampe:'#d8e6ff'},
 {id:'backstage',name:'Backstage',x0:8,x1:26,z0:-22,z1:-8,tex:'techno',lampe:'#ff9ad0'},
 {id:'hof',name:'Hinterhof',x0:-6,x1:26,z0:8,z1:26,tex:'rap',aussen:1,lampe:'#9db8ff'},
 {id:'gasse',name:'Gasse',x0:-26,x1:-6,z0:8,z1:26,tex:'dnb',aussen:1,lampe:'#9db8ff'}];
export const TB=2.6; // Tuerbreite
export const TUER=[{a:0,b:1,x:-10,z:1,v:1,preis:750},{a:0,b:4,x:10,z:-1,v:1,preis:750},{a:0,b:6,x:2,z:8,preis:1000},{a:0,b:3,x:-3,z:-8,preis:1000},{a:1,b:2,x:-19,z:-8,preis:1000},{a:2,b:3,x:-12,z:-14,v:1,preis:1250},{a:3,b:5,x:8,z:-15,v:1,preis:1250},{a:4,b:5,x:18,z:-8,preis:1250},{a:4,b:6,x:17,z:8,preis:1250},{a:1,b:7,x:-18,z:8,preis:1000},{a:6,b:7,x:-6,z:17,v:1,preis:1000}];
// Einstiege. n zeigt in den Raum hinein. Fenster und Loecher haben fuenf Bretter.
export const EIN=[
 {r:0,art:'loch',x:-8,z:8,nx:0,nz:-1},{r:0,art:'loch',x:10,z:5,nx:-1,nz:0},{r:0,art:'loch',x:-10,z:-5,nx:1,nz:0},{r:0,art:'decke',x:4.5,z:-3},{r:0,art:'decke',x:-4,z:4},
 {r:1,art:'fenster',x:-26,z:-3.5,nx:1,nz:0},{r:1,art:'fenster',x:-26,z:4,nx:1,nz:0},{r:1,art:'decke',x:-16,z:1},
 {r:2,art:'fenster',x:-20,z:-20,nx:0,nz:1},{r:2,art:'loch',x:-26,z:-13.5,nx:1,nz:0},{r:2,art:'gully',x:-16.5,z:-12.5},
 {r:3,art:'fenster',x:-6.5,z:-22,nx:0,nz:1},{r:3,art:'loch',x:3.5,z:-22,nx:0,nz:1},{r:3,art:'decke',x:-1.5,z:-13.5},
 {r:4,art:'fenster',x:26,z:-4,nx:-1,nz:0},{r:4,art:'fenster',x:26,z:4,nx:-1,nz:0},{r:4,art:'decke',x:17,z:2.5},
 {r:5,art:'fenster',x:20,z:-22,nx:0,nz:1},{r:5,art:'loch',x:26,z:-12,nx:-1,nz:0},{r:5,art:'decke',x:14,z:-13},
 {r:6,art:'gully',x:6,z:16},{r:6,art:'gully',x:18.5,z:13},{r:6,art:'gully',x:10,z:23},{r:6,art:'loch',x:26,z:19,nx:-1,nz:0},{r:6,art:'loch',x:14,z:26,nx:0,nz:-1},
 {r:7,art:'gully',x:-16,z:14},{r:7,art:'gully',x:-11.5,z:22},{r:7,art:'loch',x:-26,z:18,nx:1,nz:0},{r:7,art:'loch',x:-19,z:26,nx:0,nz:-1}];
// Moebel: Art, x, z, Grundflaeche w*d (0 = nur Deko), Drehung
export const PROP=[
 ['pult',0,-6.7,4.2,1.3,0],['turm',-5.6,-7,2.1,1.1,0],['turm',5.6,-7,2.1,1.1,0],['podest',-6,2.4,2.2,2.2,0],['podest',6,1.6,2.2,2.2,0],['case',8.7,-5,1,1.5,1.57],['kisten',-8.6,-2.4,1.3,1.3,.2],['tisch',2.4,4.4,1.1,1.1,0],['hocker',3.6,4.9,0,0,0],['hocker',1.5,5.2,0,0,0],
 ['theke',-18,-2.6,8,1.1,0],['regal',-23.6,-7.5,4,.7,0],['sofa',-23.4,7.1,3,1.1,3.14],['tisch',-23.2,5,1.1,1.1,0],['tisch',-13.4,4.6,1.1,1.1,0],['hocker',-21,-1.4,0,0,0],['hocker',-19,-1.3,0,0,0],['hocker',-16.4,-1.5,0,0,0],['hocker',-12.3,5.4,0,0,0],['sofa',-13.2,-7,2.6,1.1,0],
 ['kabine',-25,-18.4,1.8,2.6,0],['kabine',-22.9,-18.4,1.8,2.6,0],['kabine',-16.6,-18.4,1.8,2.6,0],['kabine',-14.5,-18.4,1.8,2.6,0],['becken',-23.6,-8.7,3.6,.8,3.14],['becken',-14.6,-8.7,2.6,.8,3.14],
 ['generator',-9.2,-18.6,2.8,1.9,0],['generator',5.2,-11,2.8,1.9,0],['rohre',-10.9,-10.6,.9,3,0],['generator',-1,-17.4,2.8,1.9,0],['case2',6.9,-18.8,1,1.5,1.57],['kisten',-6.6,-9.4,1.4,1.4,.4],
 ['hregal',14.5,-3.8,5.5,1.2,0],['hregal',14.5,3.6,5.5,1.2,0],['hregal',21.6,0,1.2,6,0],['kisten',24.6,7,1.5,1.5,.1],['kisten',11.4,-6.8,1.5,1.5,.5],['case2',24.7,-7.1,1.5,1,0],['kisten',22.6,-6.9,1.5,1.5,1.1],
 ['sofa',11,-20.9,3,1.1,0],['sofa',14.7,-20.9,2.6,1.1,0],['tisch',12.6,-18.8,1.3,1.1,0],['case',22.6,-9.1,1.5,1,0],['case2',12,-9.2,1.5,1,0],['schmink',25.2,-17.6,1,3.4,0],['case',18.3,-16,1.6,1.1,.3],['box',9.6,-10.6,1.3,1.3,0],
 ['container',19.5,23.4,6.2,2.6,0],['tonne',10,9.3,2.4,1.3,0],['tonne',23.6,9.4,2.4,1.3,0],['auto',2.4,21.4,2,4.2,.25],['laterne',12.5,15,.4,.4,0],['laterne',-2,11.4,.4,.4,0],['kisten',24.6,14.6,1.5,1.5,.3],['feuer',9.6,18.8,.8,.8,0],['bank',21.5,17.2,2.4,.7,0],
 ['auto',-22.6,12.8,2,4.2,-.12],['tonne',-10,9.3,2.4,1.3,0],['container',-22.4,23.6,6.2,2.6,0],['laterne',-13,18.4,.4,.4,0],['feuer',-19.6,17.4,.8,.8,0],['kisten',-7.6,24.6,1.5,1.5,.7],['auto',-9.2,14,2,4.2,.05]].map(([o,x,z,w,d,ry])=>({o,x,z,w,d,ry,r:0}));
export const FASS=[[8.2,-12.2],[13.6,6.6],[1,24.2],[-24.6,16.6],[-8.6,-12.4],[12.4,-14.6]];
// Zufallskiste: alle drei Runden woanders
export const KISTENORT=[[-8.7,5.6],[24.3,2.4],[-13.4,-15.6],[22.5,20],[-15,21.6]];
export const raumVon=(x,z)=>{for(let i=0;i<8;i++){const r=RAUM[i];if(x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1)return i}return -1};
for(const p of PROP)p.r=raumVon(p.x,p.z);
// Waende: Linien mit Tuerluecken. v = senkrecht (x fest)
const LINIE=[[1,-26,-20,26],[1,-12,-22,-8],[1,-10,-8,8],[1,-6,8,26],[1,8,-22,-8],[1,10,-8,8],[1,26,-22,26],[0,-22,-12,26],[0,-20,-26,-12],[0,-8,-26,26],[0,8,-26,26],[0,26,-26,26]];
// Fenster und Loecher (fen) halten Spieler auf, aber keine Kugeln
const WAND=[];for(const[v,c,a,b]of LINIE){const da=t=>Math.abs((v?t.x:t.z)-c)<.1&&(v?t.z:t.x)>a&&(v?t.z:t.x)<b,l=[...TUER.filter(t=>!!t.v===!!v&&da(t)).map(t=>[v?t.z:t.x,TB/2]),...EIN.filter(t=>t.nx!==undefined&&!!t.nx===!!v&&da(t)).map(t=>[v?t.z:t.x,.88,1])].sort((p,q)=>p[0]-q[0]);let s=a;for(const[m,hb,fen]of[...l,[1e9,0]]){const e=Math.min(b,m-hb);if(fen)WAND.push(v?{x:c,z:m,w:.44,d:hb*2,wand:1,fen:1}:{x:m,z:c,w:hb*2,d:.44,wand:1,fen:1});if(e>s)WAND.push(v?{x:c,z:(s+e)/2,w:.44,d:e-s,wand:1}:{x:(s+e)/2,z:c,w:e-s,d:.44,wand:1});s=m+hb}}
export const tuerBox=t=>t.v?{x:t.x,z:t.z,w:.5,d:TB,wand:1}:{x:t.x,z:t.z,w:TB,d:.5,wand:1};
export const offen=(s,i)=>(s.z.tuer>>i&1)===1;
export function boxen(s){s.deckung=[...WAND,...TUER.filter((_,i)=>!offen(s,i)).map(tuerBox),...PROP.filter(p=>p.w).map(p=>({x:p.x,z:p.z,w:p.w,d:p.d}))];
 // begehbare Bereiche
 const da=new Set([0]);for(let n=0;n<8;n++)TUER.forEach((t,i)=>{if(offen(s,i)){if(da.has(t.a))da.add(t.b);if(da.has(t.b))da.add(t.a)}});s.z.da=da;
 // Raster fuer das Wegfeld
 const g=s.z.netz=new Uint8Array(GX*GZ);for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++){const x=i+X0+.5,z=j+Z0+.5;if(raumVon(x,z)<0){g[j*GX+i]=1;continue}for(const k of s.deckung){const m=k.wand?.18:.34;if(Math.abs(x-k.x)<k.w/2+m&&Math.abs(z-k.z)<k.d/2+m){g[j*GX+i]=1;break}}}
 s.z.feld=null;s.z.fassung=(s.z.fassung||0)+1}
const X0=-27,Z0=-23,GX=54,GZ=50,Q=new Int16Array(GX*GZ);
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
