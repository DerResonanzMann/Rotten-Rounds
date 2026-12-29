// Formen: Raeume muessen nicht viereckig sein. Ecken werden abgeschraegt, rund oder als L ausgeschnitten, dazu Trennwaende
// und schraege Mauern. Alles besteht aus gedrehten Kaesten {x,z,w,d,c,s}: c und s sind Kosinus und Sinus der Drehung.
export const wandK=(x0,z0,x1,z1,d=.44)=>{const l=Math.hypot(x1-x0,z1-z0),c=(x1-x0)/l,s=-(z1-z0)/l;return{x:(x0+x1)/2,z:(z0+z1)/2,w:l,d,wand:1,...(Math.abs(s)<1e-6?{}:Math.abs(c)<1e-6?{w:d,d:l}:{c,s}),ry:Math.atan2(s,c),l}};
// Abstand eines Punktes zum Kasten in dessen eigenen Achsen
export const lokal=(k,x,z)=>{const X=x-k.x,Z=z-k.z;return k.s===undefined?[X,Z]:[X*k.c-Z*k.s,X*k.s+Z*k.c]};
export const welt=(k,X,Z)=>k.s===undefined?[k.x+X,k.z+Z]:[k.x+X*k.c+Z*k.s,k.z+Z*k.c-X*k.s];
export const drin=(k,x,z,ax,az=ax)=>{const u=x-k.x,v=z-k.z,s=k.s,X=s===undefined?u:u*k.c-v*s,Z=s===undefined?v:u*s+v*k.c;return Math.abs(X)<k.w/2+ax&&Math.abs(Z)<k.d/2+az};
// Nur die Waende aus der Deckung, einmal herausgesucht
export const waende=D=>{if(D.wn_===D.length)return D.w_;D.wn_=D.length;return D.w_=D.filter(k=>k.wand)};
// Naechster Punkt am Kasten
export const amRand=(k,x,z)=>{const[X,Z]=lokal(k,x,z);return welt(k,Math.max(-k.w/2,Math.min(k.w/2,X)),Math.max(-k.d/2,Math.min(k.d/2,Z)))};
const seite=(a,b,p)=>(b[0]-a[0])*(p[1]-a[1])-(b[1]-a[1])*(p[0]-a[0]);
const dreieck=(t,p,e=1e-6)=>{const a=seite(t[0],t[1],p),b=seite(t[1],t[2],p),c=seite(t[2],t[0],p);return a>=-e&&b>=-e&&c>=-e||a<=e&&b<=e&&c<=e};
// Liegt ein Punkt im weggeschnittenen Teil?
export const weg=(r,x,z)=>!!r.weg&&r.weg.some(t=>dreieck(t,[x,z]));
// Ecken: 0 oben links, 1 oben rechts, 2 unten rechts, 3 unten links. a entlang x, b entlang z
export const ECKE=r=>[[r.x0,r.z0,1,1],[r.x1,r.z0,-1,1],[r.x1,r.z1,-1,-1],[r.x0,r.z1,1,-1]];
export function schneide(r,i,art,a,b){const[x,z,sx,sz]=ECKE(r)[i],p=[];if(art==='l')p.push([x,z+sz*b],[x+sx*a,z+sz*b],[x+sx*a,z]);else if(art==='r')for(let k=0;k<=4;k++){const w=k/4*Math.PI/2;p.push([x+sx*a*(1-Math.cos(w)),z+sz*b*(1-Math.sin(w))])}else p.push([x,z+sz*b],[x+sx*a,z]);
 r.ecken??=[0,0,0,0];r.ecken[i]={p,a,b};r.kant??=[];r.weg??=[];for(let k=1;k<p.length;k++){{const q=[...p[k-1],...p[k]];q.e=i;r.kant.push(q)}r.weg.push([[x,z],p[k-1],p[k]])}}
// Umriss gegen den Uhrzeigersinn von oben links nach unten links
export function umriss(r){const e=r.ecken||[],E=ECKE(r),o=[];[0,3,2,1].forEach((i,k)=>{const q=e[i];if(!q){o.push([E[i][0],E[i][1]]);return}o.push(...(k%2?[...q.p]:[...q.p].reverse()))});return o}
// Wie weit eine gerade Wand vorn und hinten gekuerzt ist: Seite 0 links, 1 rechts (entlang z), 2 oben, 3 unten (entlang x)
export const kurz=(r,s)=>{const e=r.ecken;if(!e)return[0,0];const n=(i,k)=>e[i]?e[i][k]:0;return s===0?[n(0,'b'),n(3,'b')]:s===1?[n(1,'b'),n(2,'b')]:s===2?[n(0,'a'),n(1,'a')]:[n(3,'a'),n(2,'a')]};
