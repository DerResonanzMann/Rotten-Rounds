// Genaues Treffen in der Ego-Ansicht: Der Strahl durch die Mitte des Fadenkreuzes wird gegen den sichtbaren Koerper geprueft.
// Grundlage sind die Knochen, mit denen die Figur im letzten Bild wirklich gezeichnet wurde: Kopf, Rumpf, Arme, Beine. Luft zwischen den Beinen ist Luft.
import{EU,cam,knochenM,FJ}from'./spiel.js?v=b0c9f8e0';
import{sichten}from'./lichtregie.js?v=b0c9f8e0';
import{gestell}from'./ragdoll.js?v=b0c9f8e0';
import*as K from'./karte.js?v=b0c9f8e0';
/* Punkte wie in ragdoll.js, dazu die Dicke in Metern bei Groesse 1 */
const KN=g=>[0,0,3,3,5,g.al,g.al+1,g.ar,g.ar+1,14,15,17,18,4,2];
const TEIL=[[4,13,.118],[2,3,.115],[13,14,.165],[14,0,.135],[14,1,.135],[2,5,.072],[5,6,.058],[3,7,.072],[7,8,.058],[0,9,.098],[9,10,.072],[1,11,.098],[11,12,.072]];
const E_=new Float32Array(16);
function punkte(v,F){const[lz,mi]=v.lz;if(v.tpL===lz)return v.tp;const alt=F.lz,g=gestell(Math.round(F.z/FJ.zeilen)),p=v.tp??=new Float32Array(45),kn=KN(g),misch=mi>.01&&lz[7]&&FJ.anim[lz[7]]&&!(lz.re>=0);let l2=null;if(misch){/* Zwei Bewegungen gemischt, genau wie im Bild */l2=lz.slice();l2[5]=lz[7];l2[6]=lz[8];l2[12]=null;l2.re=-1}let bl=-1;const M=E_;try{for(let j=0;j<15;j++){const P=j===4?[g.P[4][0],g.P[4][1]-.085,g.P[4][2]]:g.P[j];if(kn[j]!==bl){bl=kn[j];F.lz=lz;M.set(knochenM(F,bl).elements);if(misch){F.lz=l2;const B=knochenM(F,bl).elements;for(let i=0;i<16;i++)M[i]+=(B[i]-M[i])*mi}}p[j*3]=M[0]*P[0]+M[4]*P[1]+M[8]*P[2]+M[12];p[j*3+1]=M[1]*P[0]+M[5]*P[1]+M[9]*P[2]+M[13];p[j*3+2]=M[2]*P[0]+M[6]*P[1]+M[10]*P[2]+M[14]}}finally{F.lz=alt}v.tpL=lz;return p}
/* Strahl o + t*d (d hat Laenge 1) gegen eine Kapsel a-b mit Dicke r: Abstand vorn oder -1 */
function kapsel(o,d,ax,ay,az,bx,by,bz,r){const ux=bx-ax,uy=by-ay,uz=bz-az,wx=o[0]-ax,wy=o[1]-ay,wz=o[2]-az,b=d[0]*ux+d[1]*uy+d[2]*uz,c=ux*ux+uy*uy+uz*uz||1e-6,e=d[0]*wx+d[1]*wy+d[2]*wz,f=ux*wx+uy*wy+uz*wz,D=c-b*b;let s=D>1e-7?(f-b*e)/D:0;s=Math.max(0,Math.min(1,s));const t=Math.max(0,b*s-e),x=wx+d[0]*t-ux*s,y=wy+d[1]*t-uy*s,z=wz+d[2]*t-uz*s,q=x*x+y*y+z*z;return q<=r*r?Math.max(0,t-Math.sqrt(r*r-q)):-1}
/* Liefert die waagerechte Entfernung bis zum Treffer, -1 fuer daneben, null wenn die Figur gerade nicht gezeichnet ist.
   hx,hz Fuss der Figur, y0 Hoehe des Strahls dort, a Richtung, st Steigung */
export function strahl(e,hx,y0,hz,a,st,HO=null){const v=sichten.get(e.id);if(!v?.lz||!v.lzF)return null;const lz=v.lz[0],mx=e.x-lz[0],mz=e.z-lz[2];if(Math.abs(mx)+Math.abs(mz)>.8)return null;
 const k=1/Math.hypot(1,st),d=[Math.sin(a)*k,st*k,Math.cos(a)*k],o=[hx-mx,HO?y0-HO(e.x,e.z):y0,hz-mz],p=punkte(v,v.lzF),gr=lz[3],dk=gr*Math.max(1,(e.r||.42)/.42/Math.max(1,gr)*.9);let b=-1;
 for(const[i,j,r]of TEIL){const t=kapsel(o,d,p[i*3],p[i*3+1],p[i*3+2],p[j*3],p[j*3+1],p[j*3+2],r*.94*(i===4?gr:dk));if(t>=0&&(b<0||t<b))b=t}
 return b<0?-1:b*k}
/* Neigung und Hoehe der Linie durch die Bildmitte. Beim Hechten kippt die Kamera zusaetzlich: auch das zaehlt */
export function kamLinie(p){const e=cam.matrixWorld.elements,n=Math.hypot(e[8],e[9],e[10])||1,ab=Math.asin(Math.max(-1,Math.min(1,-e[9]/n)))-EU.egoR.value.y,q=Math.max(-1.45,Math.min(1.45,p+(Math.abs(ab)<.6?ab:0))),st=Math.tan(q);return[st,cam.position.y-st*.10*Math.cos(p)]}
/* Niedrige Moebel: Dreiecke je Stueck, damit Tresen, Tische und Kisten genau dort aufhalten, wo man sie sieht. raum.js legt sie beim Bauen ab */
const Q=2000;
export function decke(hx,y0,hz,a,st,L,HO=null){const k=1/Math.hypot(1,st),dx=Math.sin(a)*k,dy=st*k,dz=Math.cos(a)*k,sx=Math.sin(a),sz=Math.cos(a);let b=L/k;
 for(const p of K.PROP){const T=p.tri;if(!T)continue;const ox=hx-p.x,oz=hz-p.z,R=T.r,s=-(ox*sx+oz*sz);if(s<-R||s>L+R||Math.abs(ox*sz-oz*sx)>R)continue;const oy=HO?y0-HO(p.x,p.z):y0;if(oy+st*Math.max(0,s-R)>T.h&&oy+st*(s+R)>T.h)continue;
  const D=T.d;for(let i=0;i<D.length;i+=9){const ax=D[i]/Q,ay=D[i+1]/Q,az=D[i+2]/Q,ux=D[i+3]/Q-ax,uy=D[i+4]/Q-ay,uz=D[i+5]/Q-az,vx=D[i+6]/Q-ax,vy=D[i+7]/Q-ay,vz=D[i+8]/Q-az,px=dy*vz-dz*vy,py=dz*vx-dx*vz,pz=dx*vy-dy*vx,e=ux*px+uy*py+uz*pz;if(Math.abs(e)<1e-9)continue;const f=1/e,tx=ox-ax,ty=oy-ay,tz=oz-az,u=(tx*px+ty*py+tz*pz)*f;if(u<0||u>1)continue;const qx=ty*uz-tz*uy,qy=tz*ux-tx*uz,qz=tx*uy-ty*ux,v=(dx*qx+dy*qy+dz*qz)*f;if(v<0||u+v>1)continue;const t=(vx*qx+vy*qy+vz*qz)*f;if(t>.02&&t<b)b=t}}
 return b*k}
