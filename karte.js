// Zombie-Karte: laedt eine Karte aus karten.js und rechnet Waende, begehbare Flaeche und Wegfeld. Reine Daten, keine Grafik.
import*as St from'./raumstil.js?v=b0c9f8e0';import*as Pr from'./prof.js?v=b0c9f8e0';
import{lokal,welt,drin,weg,umriss,waende}from'./form.js?v=b0c9f8e0';
import{nahtK,TSCHALT,zombieKarte,arena,clubDeck,ZK,AK_,TB,grundriss}from'./karten.js?v=b0c9f8e0';
// Etagen: Gerechnet wird alles flach. Nur das Bild hebt jede Stelle um hoehe(x,z) an. Je Meterfeld eine kleine Ebene: Hoehe in der Mitte, Steigung nach x und z
export let HODAT=null;const hoR=(r,z)=>(r.h||0)+(r.st?r.st*(r.z1-z)/(r.z1-r.z0):0);
export function hoehe(x,z){const q=HODAT;if(!q)return 0;const i=Math.floor(x-q.x0),j=Math.floor(z-q.z0);if(i<0||j<0||i>=q.w||j>=q.h)return 0;const k=(j*q.w+i)*4,d=q.d;return d[k]+d[k+2]*(z-q.z0-j-.5)}
// Stockwerke, die uebereinander liegen: Etage aus x ablesen, Tore auf den Treppen verbinden sie
export let ET=null,TORE=[],SEE=null;let LF=null;export const band=x=>!ET||x<ET.b[0]?0:ET.b.length<2||x<ET.b[1]?1:2;
/* Wer auf der Treppe die Mitte ueberschreitet, rechnet ab da auf der anderen Etage weiter. Im Bild merkt man davon nichts */
export function tor(e,f){if(!TORE.length||e.tor_===1)return 0;for(const t of TORE){const dx=t.dx;if(e.x>t.x0&&e.x<t.x1&&e.z>t.z0&&e.z<t.z-.35)return versetze(e,dx,f);if(e.x>t.x0+dx&&e.x<t.x1+dx&&e.z<t.z1&&e.z>t.z+.35)return versetze(e,-dx,f)}return 0}
function versetze(e,dx,f){e.x+=dx;e.wp=null;e.kx=e.kz=0;if(e.gx!==undefined)e.gx+=dx;if(e.wpT!==undefined)e.wpT=0;if(e.ax!==undefined)e.ax=undefined;f?.(dx);return dx}
function hoehen(){if(!RAUM.some(r=>r.h||r.st)){HODAT=null;return}const w=GX,h=GZ,d=new Float32Array(w*h*4);for(let j=0;j<h;j++)for(let i=0;i<w;i++){const x=X0+i+.5,z=Z0+j+.5,k=(j*w+i)*4;let r=RAUM.find(r=>x>r.x0&&x<r.x1&&z>r.z0&&z<r.z1);if(r){d[k]=hoR(r,z);d[k+2]=r.st?-r.st/(r.z1-r.z0):0;d[k+3]=1}else{r=RAUM.find(r=>x>r.x0-1&&x<r.x1+1&&z>r.z0-1&&z<r.z1+1);d[k]=r?hoR(r,Math.max(r.z0,Math.min(r.z1,z))):0;d[k+3]=r?1:0;if(!r&&SEE&&band(x)===SEE.e){d[k]=ET.h[SEE.e];d[k+3]=1}}}HODAT={x0:X0,z0:Z0,w,h,d,nr:NR}}
export{nahtK,TSCHALT,ZK,AK_,TB,grundriss,drin as drin_};
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
export let RAUM=[],TUER=[],EIN=[],PROP=[],FASS=[],KISTENORT=[],STATION=[],DECKUNG=[],SAEULE=[],CLUBDECK=null,NR='',GRENZE=60;
let LK=null,WAND=[],X0=0,Z0=0,GX=1,GZ=1,Q=new Int32Array(1);
/* Fahrzeuge in echter Groesse: Breite und Laenge. Passt es nicht, ruecken sie ein Stueck, sonst eine Nummer kleiner. Nichts versperrt danach Tueren, Fenster oder Automaten */
const GROSS={auto:[2.08,4.75],autowrack:[2.15,4.7],krankenwagen:[2.5,6.3],laster:[2.8,6.9],bagger:[2.6,5]};
function groesser(K){if(PROP.gr_)return;PROP.gr_=1;const S_=(K.stat||[]).map(q=>[q[2],q[3],1.25]).concat((K.kiste||[]).map(q=>[q[0],q[1],1.2]),(K.fass||[]).map(q=>[q[0],q[1],1.1]),(K.fahrt||[]).map(q=>[q.x,q.z,1.5]),K.tuer.map(t=>[t.x,t.z,2.1]),K.ein.map(e=>[e.x,e.z,1.6])),hw=(w,d,ry)=>{const c=Math.abs(Math.cos(ry)),s=Math.abs(Math.sin(ry));return[(w*c+d*s)/2,(w*s+d*c)/2]};
 for(const p of PROP){const G=GROSS[p.o],r=RAUM[p.r];if(!G||!r||!p.w)continue;const l0=p.lw??p.w,d0=p.ld??p.d,ry=p.ry||0,quer=Math.abs(Math.cos(ry))<.7,alt=hw(l0,d0,ry);let gut=null;
  for(const f of[1,.94,.88]){const w=Math.max(l0,G[0]*f),d=Math.max(d0,G[1]*f),[a,b]=hw(w,d,ry);for(const[dx,dz]of[[0,0],[.35,0],[-.35,0],[0,.35],[0,-.35],[.7,0],[-.7,0],[0,.7],[0,-.7],[.7,.7],[-.7,.7],[.7,-.7],[-.7,-.7]]){const x=p.x+dx,z=p.z+dz;
    if([[-1,-1],[1,-1],[-1,1],[1,1],[0,1],[0,-1],[1,0],[-1,0]].some(([i,j])=>raumVon(x+i*(a+.24),z+j*(b+.24))!==p.r))continue;
    if(S_.some(([u,v,m])=>Math.max(Math.abs(u-x)-a,Math.abs(v-z)-b)<m-.45&&hyp(Math.max(0,Math.abs(u-x)-a),Math.max(0,Math.abs(v-z)-b))<m-.45))continue;
    /* zu Nachbarn: entweder ein Durchgang von gut einem Meter oder schon vorher eng */if(PROP.some(o=>{if(o===p||!o.w)return false;const[c,e]=o.dr?[o.w/2,o.d/2]:[o.w/2,o.d/2],g=Math.max(Math.abs(o.x-x)-a-c,Math.abs(o.z-z)-b-e),g0=Math.max(Math.abs(o.x-p.x)-alt[0]-c,Math.abs(o.z-p.z)-alt[1]-e);return g<.05||g<1.05&&g0>1.05}))continue;
    /* zur Wand: durchlaufen koennen oder ganz dran */const wa=[x-a-r.x0,r.x1-x-a,z-b-r.z0,r.z1-z-b],w0=[p.x-alt[0]-r.x0,r.x1-p.x-alt[0],p.z-alt[1]-r.z0,r.z1-p.z-alt[1]];if(wa.some((g,i)=>g<1.1&&w0[i]>1.1&&g>.5))continue;gut={x,z,w,d,a,b};break}if(gut)break}
  if(!gut)continue;p.x=gut.x;p.z=gut.z;p.lw=gut.w;p.ld=gut.d;if(p.dr){p.w=gut.a*2;p.d=gut.b*2}else if(ry&&Math.abs(Math.sin(2*ry))>.02){p.w=gut.w;p.d=gut.d}else{p.w=quer?gut.d:gut.w;p.d=quer?gut.w:gut.d}}}
/* Offene Stadt: In der Mitte jeder Strasse bleibt eine Fahrspur frei. Was dort steht, rueckt an den Rand oder die Strasse entlang, sonst faellt es weg */
export const SPUR=[['z',-29],['z',1],['z',31],['x',-29],['x',27]];
function spur(K){PROP.sp_=1;const H=2.3,S_=(K.stat||[]).map(q=>[q[2],q[3],1.5]).concat((K.kiste||[]).map(q=>[q[0],q[1],1.5]),(K.fass||[]).map(q=>[q[0],q[1],1.1]),K.tuer.filter(t=>!t.str).map(t=>[t.x,t.z,2.2]),K.ein.map(e=>[e.x,e.z,1.5])),inS=(x,z,a,b,r)=>SPUR.some(([k,m])=>(k==='x'?Math.abs(x-m)<H+a:Math.abs(z-m)<H+b)&&(k==='x'?r.x0<m&&r.x1>m:r.z0<m&&r.z1>m)),
 gut=(p,x,z,a,b)=>{const r=RAUM[p.r];return x-a>r.x0+.2&&x+a<r.x1-.2&&z-b>r.z0+.2&&z+b<r.z1-.2&&!inS(x,z,a,b,r)&&!S_.some(([u,v,m])=>hyp(Math.max(0,Math.abs(u-x)-a),Math.max(0,Math.abs(v-z)-b))<m-.5)&&!PROP.some(o=>o!==p&&o.w&&!o.weg_&&Math.abs(o.x-x)<a+o.w/2+.25&&Math.abs(o.z-z)<b+o.d/2+.25)};
 for(const p of PROP){const r=RAUM[p.r];if(!p.w||!r?.str)continue;let a=p.w/2,b=(p.d||p.w)/2;if(!inS(p.x,p.z,a,b,r))continue;let g=null,bd=1e9;const X=p.x,Z=p.z;for(let x=r.x0+a+.3;x<=r.x1-a-.3;x+=.5)for(let z=r.z0+b+.3;z<=r.z1-b-.3;z+=.5){const d=hyp(x-X,z-Z);if(d<bd&&gut(p,x,z,a,b)){bd=d;g=[x,z]}}if(g){p.x=g[0];p.z=g[1]}else p.weg_=1}
 for(let i=PROP.length;i--;)if(PROP[i].weg_)PROP.splice(i,1)}
export function lade(art,nr=0,duell=false,saat=0){const k=art+nr+(duell?'d'+(saat||''):'');if(k===NR)return;NR=k;const K=art==='arena'?arena(nr,duell,saat):zombieKarte(nr);ET=K.et||null;TORE=K.tore||[];SEE=K.see||null;RAUM=K.raum;/* eigenes Aussehen je Raum */if(art!=='arena')RAUM.forEach((r,i)=>{r.sti??=St.stil(ZK[nr]?.id,r.id,i)});TUER=K.tuer;/* Niemand faellt mehr mitten im Raum aus der Luft: Diese Stellen sind jetzt Schaechte im Boden */EIN=K.ein.map(e=>e.art==='decke'?{...e,art:'gully'}:e);PROP=K.prop;FASS=K.fass;KISTENORT=K.kiste;DECKUNG=K.deckung||[];SAEULE=K.saeulen||[];
 for(const p of PROP)p.r=raumVon(p.x,p.z);
 groesser(K);
 /* Schmale Gaenge: Was im Weg steht, rueckt an die naechste Wand */for(const p of PROP){const r=RAUM[p.r];if(!p.w||!r||Math.min(r.x1-r.x0,r.z1-r.z0)>5.5||Math.abs(Math.sin(2*(p.ry||0)))>.2)continue;const v=r.x1-r.x0<r.z1-r.z0,q=Math.abs(Math.cos(p.ry||0))>.7,h=(v===q?p.w:p.d||p.w)/2,k=v?'x':'z',m=(r[k+0]??r[k+'0']);const lo=r[k+'0']+h+.26,hi=r[k+'1']-h-.26;if(hi>lo)p[k]=p[k]<(lo+hi)/2?Math.max(lo,p[k]-.7):Math.min(hi,p[k]+.7);void m}
 if(ZK[nr]?.hor&&art!=='arena'&&!PROP.sp_)spur(K);
 STATION=[...K.stat.map(([art,id,x,z,q])=>({art,id,x,z,q,e:art==='perk'||art==='bar'||art==='turm'||art==='verst'||art==='ding'&&id!=='melder'?1:0})),...KISTENORT.map(([x,z,q],i)=>({art:'kiste',id:'kiste',x,z,q,nr:i}))].concat(K.fahrt||[]).map(q=>({...q,r:raumVon(q.x,q.z),...(q.id==='schranke'?{tn:TUER.map((t,i)=>[hyp(t.x-q.x,t.z-q.z),i]).sort((a,b)=>a[0]-b[0])[0]?.[1]}:{})}));
 X0=Math.min(...RAUM.map(r=>r.x0))-1;Z0=Math.min(...RAUM.map(r=>r.z0))-1;GX=Math.max(...RAUM.map(r=>r.x1))+1-X0;GZ=Math.max(...RAUM.map(r=>r.z1))+1-Z0;if(SEE){const a=X0+GX,b=Z0+GZ;X0=Math.floor(Math.min(X0,SEE.x0-1));Z0=Math.floor(Math.min(Z0,SEE.z0-1));GX=Math.ceil(Math.max(a,SEE.x1+1))-X0;GZ=Math.ceil(Math.max(b,SEE.z1+1))-Z0}Q=new Int32Array(GX*GZ*(K.fahrt?3:1));
 // Waende: Kanten aller Raeume in Ein-Meter-Stuecken sammeln, damit gemeinsame Waende nur einmal vorkommen
 const L=new Map(),dazu=(v,c,a,b)=>{const m=L.get(v+'/'+c)||new Set();for(let t=a;t<b;t++)m.add(t);L.set(v+'/'+c,m)};if(art!=='arena')for(const r of RAUM){dazu(1,r.x0,r.z0,r.z1);dazu(1,r.x1,r.z0,r.z1);dazu(0,r.z0,r.x0,r.x1);dazu(0,r.z1,r.x0,r.x1)}if(RAUM.some(r=>r.str))for(const[k_,m]of L){const[v,c]=k_.split('/').map(Number);for(const t of[...m])if(nahtK(RAUM,v,c,t+.5))m.delete(t)}
 /* Boote und Seile: Wegfeld springt hinueber, aber teuer. So laufen Zombies nicht zum Steg, sondern steigen drueben neu ein */LF=null;if(K.fahrt)for(const a of K.fahrt)for(const b of K.fahrt)if(a!==b&&a.id===b.id&&(a.id==='boot'||a.paar===b.paar)){const c=zelle(a.x,a.z);(LF??=new Map()).set(c,[...(LF.get(c)||[]),[zelle(b.x,b.z),a.id==='boot'?70:55]])}
 LK=TORE.length?new Map():null;for(const t of TORE)for(let x=t.x0+.5;x<t.x1;x++)for(let z=Math.floor(t.z)-2.5;z<t.z+3;z++){const a=zelle(x,z),b=zelle(x+t.dx,z);LK.set(a,b);LK.set(b,a)}
 WAND=[];for(const[k_,m]of L){const[v,c]=k_.split('/').map(Number),t=[...m].sort((a,b)=>a-b);let a=t[0];t.forEach((q,i)=>{if(t[i+1]===q+1)return;linie(v,c,a,q+1);a=t[i+1]})}if(art!=='arena')for(const r of RAUM)if(r.eigen)WAND.push(...r.eigen);KANTE=K.kante||[];MISO=K.miso||[];hoehen();/* ueber Gelaender kann man schiessen */if(ET)for(const w of WAND){const l=w.w>w.d,n=Math.max(1,Math.round(Math.max(w.w,w.d)));let luft=0;for(let i=0;i<n;i++){const t=(i+.5)/n-.5,x=w.x+(l?t*w.w:0),z=w.z+(l?0:t*w.d);for(const g of[-.7,.7]){const a=RAUM.find(r=>r.gel&&(l?x:x-g)>r.x0&&(l?x:x-g)<r.x1&&(l?z-g:z)>r.z0&&(l?z-g:z)<r.z1);if(a&&raumVon(l?x:x+g,l?z+g:z)<0){luft++;break}}}if(luft>=n*.9)w.nied=1}}
// Hebel, Sicherungskaesten und Druckplatten der Karte. sx/sz = wo man davor steht
export let MISO=[];
// Schraege Raender einer Arena: [nx,nz,d], alles mit x*nx+z*nz>d liegt draussen
export let KANTE=[];export const klemm=(p,m=0)=>{for(const[a,b,d]of KANTE){const q=p.x*a+p.z*b-d+m;if(q>0){p.x-=a*q;p.z-=b*q}}return p}
// Duell: jede Runde andere Deckung, auf allen Geraeten gleich (Saat vom Start der Party und Rundennummer)
export function wuerfle(s,nr){const n=((s.saat||1)+nr*7919)%1e6+1;if(s.arena){lade('arena',s.karte,true,n);s.deckung=DECKUNG}else{CLUBDECK=clubDeck(n);s.deckung=CLUBDECK}}
// Wandlinie mit Luecken fuer Tueren; Fenster und Loecher (fen) halten Spieler auf, aber keine Kugeln
function linie(v,c,a,b){const da=t=>Math.abs((v?t.x:t.z)-c)<.1&&(v?t.z:t.x)>a&&(v?t.z:t.x)<b,l=[...TUER.filter(t=>!!t.v===!!v&&da(t)).map(t=>[v?t.z:t.x,TB/2]),...EIN.filter(t=>t.nx!==undefined&&!!t.nx===!!v&&da(t)).map(t=>[v?t.z:t.x,.88,1,t])].sort((p,q)=>p[0]-q[0]);let s=a;for(const[m,hb,fen,ein]of[...l,[1e9,0]]){const e=Math.min(b,m-hb);if(fen)WAND.push(v?{x:c,z:m,w:.44,d:hb*2,wand:1,fen:1,ein}:{x:m,z:c,w:hb*2,d:.44,wand:1,fen:1,ein});if(e>s)WAND.push(v?{x:c,z:(s+e)/2,w:.44,d:e-s,wand:1}:{x:(s+e)/2,z:c,w:e-s,d:.44,wand:1});s=m+hb}}
export const raumVon=(x,z)=>{for(let i=0;i<RAUM.length;i++){const r=RAUM[i];if(x>=r.x0&&x<=r.x1&&z>=r.z0&&z<=r.z1&&!weg(r,x,z))return i}return -1};
export const tuerBox=t=>t.v?{x:t.x,z:t.z,w:.5,d:TB,wand:1}:{x:t.x,z:t.z,w:TB,d:.5,wand:1};
export const offen=(s,i)=>TUER[i]?.tor===1||(s.z.tuer>>i&1)===1;
// Was niedriger ist als eine Waffe im Anschlag: Drueber schauen und schiessen geht, durchlaufen nicht
const NIEDRIG=new Set(('schaukel korb bank podest stuhldoppel stuhlreihe hantel brunnen bett boller tisch sandsack ltisch schmink obst mkiste fassp wkorb kasse trage sofa feuer karte sperre kuehlt becken pflanze labor wagen werkbank optisch drehkreuz hecke bude theke wtisch tresen htresen reifen klima palette geraet schreibtisch schrank2 schrank3 ausgabe tonne case case2 kisten pult laterne mast hbett koffer kommode pool liege herd luester piano rtisch kofferwagen stroh billard waschm altar boot rollstuhl tropf karton hocker2 muell').split(' '));
export const niedrigP=p=>NIEDRIG.has(p.o);
export const kasten=p=>{const k=kasten_(p);if(NIEDRIG.has(p.o))k.nied=1;return k},kasten_=p=>p.dr?{x:p.x,z:p.z,w:p.lw,d:p.ld,c:Math.cos(p.ry),s:Math.sin(p.ry)}:{x:p.x,z:p.z,w:p.w,d:p.d};
// Loecher zwischen zwei Raeumen: Sind beide offen, kommt dort kein Zombie mehr herein, und jeder kann hindurchgehen
export const durch=(s,i)=>!!s.z.durch?.has(i);
let leer=null,leerN='';
export function boxen(s){const da=new Set([0]);for(let n=0;n<RAUM.length;n++)TUER.forEach((t,i)=>{if(offen(s,i)){if(da.has(t.a))da.add(t.b);if(da.has(t.b))da.add(t.a)}});s.z.da=da;const du=s.z.durch=new Set(),duE=new Set();EIN.forEach((e,i)=>{if(e.art!=='loch')return;const h=raumVon(e.x-e.nx*1.2,e.z-e.nz*1.2);if(h>=0&&da.has(h)&&da.has(e.r)){du.add(i);duE.add(e);if(s.z.bretter)s.z.bretter[i]=0}});
 s.deckung=[...WAND.filter(w=>!w.ein||!duE.has(w.ein)),...TUER.filter((_,i)=>!offen(s,i)).map(tuerBox),...PROP.filter(p=>p.w).map(kasten)];
 // Raster fuer das Wegfeld
 // Jede Kiste und Wand traegt nur bei den Zellen ein, die sie beruehrt. Das haelt den Moment kurz, in dem eine Tuer aufgeht
 if(leerN!==NR){leerN=NR;leer=new Uint8Array(GX*GZ);for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++)leer[j*GX+i]=raumVon(i+X0+.5,j+Z0+.5)<0?1:0}
 const g=s.z.netz=leer.slice(),u=s.z.sperr=new Uint8Array(GX*GZ),um=(k,m,f)=>{const r=k.s!==undefined?hyp(k.w,k.d)/2+m:0,rx=r||k.w/2+m,rz=r||k.d/2+m;for(let j=Math.max(0,Math.floor(k.z-rz-Z0-.5));j<=Math.min(GZ-1,Math.ceil(k.z+rz-Z0));j++)for(let i=Math.max(0,Math.floor(k.x-rx-X0-.5));i<=Math.min(GX-1,Math.ceil(k.x+rx-X0));i++)f(j*GX+i,i+X0+.5,j+Z0+.5)};
 for(const k of s.deckung){const m=k.wand?.18:.34;um(k,m,(c,x,z)=>{if(!g[c]&&drin(k,x,z,m))g[c]=1})}
 // Waende liegen genau zwischen zwei Zellen: Uebergaenge nach rechts (1) und unten (2) einzeln sperren
 const zu=(k,x,z,ax,az)=>k.s===undefined?Math.abs(x-k.x)<k.w/2+ax&&Math.abs(z-k.z)<k.d/2+az:drin(k,x,z,.06);for(const k of s.deckung)if(k.wand)um(k,.7,(c,x,z)=>{u[c]|=(zu(k,x+.5,z,.02,.12)?1:0)|(zu(k,x,z+.5,.12,.02)?2:0)});
 begeh(s,g,u);
 s.z.feld=null;s.z.fassung=(s.z.fassung||0)+1}
// Probelauf: Neben Kisten, Regalen und Tonnen wird jeder Schritt von Zelle zu Zelle wirklich mit Koerperbreite gelaufen.
// Nur was dabei klappt, gilt als Weg. Sonst rennt jemand ewig gegen eine Ecke, die auf dem Raster frei aussieht.
export const FASSR=1.3;const LR=.42;
function schub(p,l,au){for(const k of l){if(k.s!==undefined){const[X,Z]=lokal(k,p[0],p[1]),ox=k.w/2+LR-Math.abs(X),oz=k.d/2+LR-Math.abs(Z);if(ox>0&&oz>0){const X1=ox<oz?X+ox*(X<0?-1:1):X,Z1=ox<oz?Z:Z+oz*(Z<0?-1:1);[p[0],p[1]]=welt(k,X1,Z1)}continue}const dx=p[0]-k.x,dz=p[1]-k.z,ox=k.w/2+LR-Math.abs(dx),oz=k.d/2+LR-Math.abs(dz);if(ox>0&&oz>0){if(ox<oz)p[0]+=ox*(dx<0?-1:1);else p[1]+=oz*(dz<0?-1:1)}}
 for(const a of au){const x=p[0]-a.x,z=p[1]-a.z,q=hyp(x,z);if(q<FASSR&&q>1e-3){p[0]=a.x+x/q*FASSR;p[1]=a.z+z/q*FASSR}}}
function geht(l,au,x,z,X,Z){const p=[x,z];schub(p,l,au);for(let i=0;i<20;i++){const dx=X-p[0],dz=Z-p[1],d=hyp(dx,dz);if(d<.36)return true;const v=Math.min(.12,d);p[0]+=dx/d*v;p[1]+=dz/d*v;schub(p,l,au)}return hyp(X-p[0],Z-p[1])<.4}
function begeh(s,g,u){const nah=new Uint8Array(GX*GZ),au=s.autos||[],um=(x,z,r)=>{for(let j=Math.max(0,Math.floor(z-r-Z0));j<=Math.min(GZ-1,Math.floor(z+r-Z0));j++)for(let i=Math.max(0,Math.floor(x-r-X0));i<=Math.min(GX-1,Math.floor(x+r-X0));i++)nah[j*GX+i]=1};
 for(const k of s.deckung)if(!k.wand)um(k.x,k.z,(k.s!==undefined?hyp(k.w,k.d):Math.max(k.w,k.d))/2+1);else if(k.s!==undefined)um(k.x,k.z,hyp(k.w,k.d)/2+.6);for(const a of au)um(a.x,a.z,2.4);TUER.forEach((q,i)=>{if(offen(s,i))um(q.x,q.z,TB/2+1)});for(const i of s.z.durch)um(EIN[i].x,EIN[i].z,2);
 for(let j=0;j<GZ;j++)for(let i=0;i<GX;i++){const c=j*GX+i;if(!nah[c]||g[c])continue;const x=i+X0+.5,z=j+Z0+.5,l=s.deckung.filter(k=>{const r=(k.s!==undefined?hyp(k.w,k.d)/2:0)+2;return Math.abs(k.x-x)<(k.s!==undefined?r:k.w/2+2)&&Math.abs(k.z-z)<(k.s!==undefined?r:k.d/2+2)}),b=au.filter(a=>hyp(a.x-x,a.z-z)<3.4);
  const p=[x,z];for(let n=0;n<3;n++)schub(p,l,b);if(hyp(p[0]-x,p[1]-z)>.4){g[c]=1;continue}
  if(i<GX-1&&!(u[c]&1)&&!(geht(l,b,x,z,x+1,z)&&geht(l,b,x+1,z,x,z)))u[c]|=1;if(j<GZ-1&&!(u[c]&2)&&!(geht(l,b,x,z,x,z+1)&&geht(l,b,x,z+1,x,z)))u[c]|=2}}
export const zelle=(x,z)=>clamp(Math.floor(z-Z0),0,GZ-1)*GX+clamp(Math.floor(x-X0),0,GX-1);
const darf=(s,a,b)=>{const u=s.z.sperr,d=b-a;return d===1?!(u[a]&1):d===-1?!(u[b]&1):d===GX?!(u[a]&2):!(u[b]&2)};
// diagonal nur, wenn beide Ecken frei sind
const schraeg=(s,c,o,a)=>{const g=s.z.netz,x=c+o,z=c+a*GX,q=c+o+a*GX;return!g[x]&&!g[z]&&darf(s,c,x)&&darf(s,c,z)&&darf(s,x,q)&&darf(s,z,q)};
// Entfernung jeder Zelle zum naechsten Ziel (Breitensuche)
// alt: ein Feld, das nicht mehr gebraucht wird, wird wiederverwendet statt weggeworfen
export function feld(s,ziele,alt){Pr.auf('nav');const f=feld_(s,ziele,alt);Pr.zu('nav');return f}
function feld_(s,ziele,alt){const f=(alt?.length===GX*GZ?alt:new Int16Array(GX*GZ)).fill(9999),g=s.z.netz;let a=0,e=0;for(const p of ziele){let c=zelle(p.x,p.z);if(g[c]){let b=9,q=-1;for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const k=c+j*GX+i;if(k>=0&&k<g.length&&!g[k]){/* Die Wand macht es nur weiter: Erst nachsehen, wenn die Zelle ueberhaupt gewinnen kann */let d=hyp(i,j);if(d<b&&(d+=wandDazwischen(s,p.x,p.z,k)?5:0)<b){b=d;q=k}}}if(q<0)continue;c=q}f[c]=0;Q[e++]=c}
 while(a<e){const c=Q[a++],d=f[c]+1,i=c%GX;for(let r=0;r<4;r++){const k=r===0?i>0?c-1:-1:r===1?i<GX-1?c+1:-1:r===2?c-GX:c+GX;if(k>=0&&k<g.length&&!g[k]&&f[k]>d&&darf(s,c,k)){f[k]=d;Q[e++]=k}}if(LK){const k=LK.get(c);if(k!==undefined&&!g[k]&&f[k]>d){f[k]=d;Q[e++]=k}}if(LF&&e<Q.length-8){const l=LF.get(c);if(l)for(const[k,w]of l)if(!g[k]&&f[k]>d+w){f[k]=d+w;Q[e++]=k}}}return f}
const wandDazwischen=(s,px,pz,c)=>{const x=c%GX+X0+.5,z=Math.floor(c/GX)+Z0+.5,W_=waende(s.deckung);for(let i=1;i<6;i++){const a=px+(x-px)*i/6,b=pz+(z-pz)*i/6;for(let n=0;n<W_.length;n++)if(drin(W_[n],a,b,0))return true}return false};
// Wegpunkt ein paar Schritte voraus, der mit Schulterbreite frei erreichbar ist. passt(x,z) prueft die gerade Linie.
export function wegpunkt(s,f,x,z,passt){const g=s.z.netz;let c=zelle(x,z);if(g[c]){let b=1e9,q=-1;for(let j=-2;j<3;j++)for(let i=-2;i<3;i++){const k=c+j*GX+i;if(k>=0&&k<g.length&&!g[k]&&f[k]<9999){let d=hyp(k%GX+X0+.5-x,Math.floor(k/GX)+Z0+.5-z);if(d<b&&(d+=wandDazwischen(s,x,z,k)?6:0)<b){b=d;q=k}}}if(q<0)return null;return[q%GX+X0+.5,Math.floor(q/GX)+Z0+.5]}
 let best=null;for(let n=0;n<9;n++){const i=c%GX,j=(c-i)/GX;let b=f[c],q=-1;for(let a=-1;a<2;a++)for(let o=-1;o<2;o++){if(!a&&!o)continue;const I=i+o,J=j+a;if(I<0||J<0||I>=GX||J>=GZ)continue;const k=J*GX+I;if(g[k]||(a&&o?!schraeg(s,c,o,a):!darf(s,c,k)))continue;const v=f[k]+(a&&o?.4:0);if(v<b){b=v;q=k}}if(q<0)break;const p=[q%GX+X0+.5,Math.floor(q/GX)+Z0+.5];if(n&&!passt(p[0],p[1]))break;best=p;c=q}return best}
// Richtung zum Ziel entlang des Wegfelds
export function richtung(s,f,x,z){const c=zelle(x,z),i=c%GX,j=(c-i)/GX,g=s.z.netz;let b=g[c]?9998:f[c],q=-1;for(let a=-1;a<2;a++)for(let o=-1;o<2;o++){if(!a&&!o)continue;const I=i+o,J=j+a;if(I<0||J<0||I>=GX||J>=GZ)continue;const k=J*GX+I;if(g[k])continue;if(a&&o?!schraeg(s,c,o,a):!darf(s,c,k))continue;const v=f[k]+(a&&o?.4:0);if(v<b){b=v;q=k}}
 if(q<0)return null;const dx=q%GX+X0+.5-x,dz=Math.floor(q/GX)+Z0+.5-z,l=hyp(dx,dz)||1;return[dx/l,dz/l]}
export const frei=(s,x,z,m=0)=>{if(raumVon(x,z)<0)return false;for(const k of s.deckung)if(drin(k,x,z,.45+m))return false;for(const a of s.autos)if(hyp(x-a.x,z-a.z)<1.6)return false;return true};
/* Laeuft man genau auf etwas Niedriges zu? */export const niedVor=(s,x,z,ux,uz)=>s.deckung.some(k=>k.nied&&!k.wand&&drin(k,x+ux*.62,z+uz*.62,.06));
// Niedriges Hindernis direkt voraus? Liefert die Stelle dahinter, wenn dort Platz ist und nichts Hohes dazwischen steht
export function drueber(s,x,z,ux,uz,weit=0){let da=null,war=0;for(const k of s.deckung)if(k.nied&&!k.wand&&(drin(k,x+ux*.55,z+uz*.55,.30)||drin(k,x+ux*.8,z+uz*.8,.12)||weit&&(drin(k,x+ux*1.05,z+uz*1.05,.12)||drin(k,x+ux*1.25,z+uz*1.25,.08)))){da=k;break}if(!da)return null;for(let t=.5;t<3.6;t+=.12){const a=x+ux*t,b=z+uz*t;let nied=0;for(const k of s.deckung)if(drin(k,a,b,k.nied&&!k.wand?.36:.31)){if(!k.nied||k.wand)return null;nied=war=1}if(raumVon(a,b)<0)return null;for(const q of s.autos)if(hyp(a-q.x,b-q.z)<1.35)return null;if(!nied&&t>.7&&(war||!weit))return[a+ux*.08,b+uz*.08,t]}return null}
// Freier Platz in einem offenen Bereich, a bis b Meter entfernt
export function ort(s,a=3,b=9,rand=.2,nur){const h=s.h,l=[...s.z.da];for(let i=0;i<60;i++){const r=RAUM[nur??l[Math.floor(s.rnd()*l.length)]],x=r.x0+1.2+s.rnd()*(r.x1-r.x0-2.4),z=r.z0+1.2+s.rnd()*(r.z1-r.z0-2.4),d=hyp(x-h.x,z-h.z);if((i>45||d>a&&d<b)&&frei(s,x,z,rand)&&(!s.stat||s.stat.every(q=>hyp(q.x-x,q.z-z)>1.6)))return[x,z]}return[h.x+1,h.z]}

// Naechste freie Stelle im selben Raum wie der Bezugspunkt
export function nahe(s,x,z,bei){const r=RAUM[bei?raumVon(bei.x,bei.z):0]||RAUM[0];let b=1e9,o=bei?[bei.x,bei.z]:[x,z];for(let a=r.x0+1;a<=r.x1-1;a+=.5)for(let c=r.z0+1;c<=r.z1-1;c+=.5){const d=hyp(a-x,c-z);if(d<b&&frei(s,a,c,.1)&&(!bei||hyp(a-bei.x,c-bei.z)>.9)){b=d;o=[a,c]}}return o}

// Aufsicht einer Arena fuer das Kartenbild in der Lobby, ohne die laufende Karte anzufassen
export const aufsicht=i=>{if(!i)return{k:clubDeck(5),s:[[-5.6,-7.6],[5.6,-7.6],[-5.6,.4],[5.6,.4],[-5.6,8.4],[5.6,8.4]]};const a=arena(i,true,5);return{k:a.deckung||[],s:a.saeulen||[],u:umriss(a.raum[0]).map(([x,z])=>[x*.89,z*.91])}};
