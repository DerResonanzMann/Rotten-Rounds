// Laufen in alle Richtungen: Die Beinbewegungen werden beim Laden selbst gerechnet (Fuss auf dem Boden, Knie dazwischen), nicht aus einer Datei gelesen.
// So steht der Fuss waehrend des Schritts wirklich still, und seitlich laufen die Beine seitlich, statt dass sich die Huefte verdreht.
const N=40,TAU=Math.PI*2,S=Math.sin,C=Math.cos,mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
// Ruhelage von Huefte, Knie und Knoechel links (rechts gespiegelt), je Knochensatz: Gaeste m/w, Spieler m/w
const RUHE=[[[.121,.964,.045],[.121,.533,.087],[.121,.023,.062]],[[.097,1.037,.045],[.097,.557,.087],[.097,.023,.062]],[[.115,.977,-.004],[.135,.528,-.004],[.144,.070,-.013]],[[.103,.891,.019],[.122,.484,.019],[.130,.070,.010]]];
export const WMAX=.9,RI=7;// Richtungen von -WMAX bis +WMAX
// d Standzeit, l Weg je Runde (Figurmass), h Fusshoehe im Schwung, vorn Anteil des Schritts vor dem Koerper, tief Huefte tiefer, wipp Auf und Ab, neig Becken nach vorn, dr Becken dreht
const LAUF={l:2.30,d:.36,h:.33,vorn:.42,tief:.060,wipp:.026,neig:.10,dr:.17},RENN={l:2.95,d:.28,h:.47,vorn:.40,tief:.070,wipp:.036,neig:.22,dr:.24};
export const WEG={lauf:LAUF.l*1.14,renn:RENN.l*1.14};
export const GA={};for(let i=0;i<RI;i++)GA['g'+i]=[i*N,N];GA.gr=[RI*N,N];export const GZ=(RI+1)*N;
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],add=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mal=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],kr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a),no=a=>mal(a,1/(len(a)||1));
// Matrizen als drei Spalten
const sp=(M,v)=>add(add(mal(M[0],v[0]),mal(M[1],v[1])),mal(M[2],v[2])),mm=(A,B)=>B.map(v=>sp(A,v)),tr=M=>[0,1,2].map(i=>[M[0][i],M[1][i],M[2][i]]);
const rx=a=>[[1,0,0],[0,C(a),S(a)],[0,-S(a),C(a)]],ry=a=>[[C(a),0,-S(a)],[0,1,0],[S(a),0,C(a)]],rz=a=>[[C(a),S(a),0],[-S(a),C(a),0],[0,0,1]];
const rahmen=(d,v)=>{const q=no(kr(v,d)),w=kr(d,q);return[q,d,w]};
function fuss(p,G){const D=G.l*G.d,vor=D*G.vorn,hin=D-vor;p-=Math.floor(p);
 if(p<G.d){const u=p/G.d,ab=u>.55?sm((u-.55)/.45):0;return{z:vor-D*u,y:ab*.10,k:u<.18?mix(-.16,0,u/.18):ab*.75}}
 // Schwung: Ferse hoch, Knie nach vorn, Fuss setzt mit dem Tempo des Bodens auf
 const u=(p-G.d)/(1-G.d),T=(1-G.d)/G.d*D,h0=2*u**3-3*u*u+1,h1=u**3-2*u*u+u,h2=3*u*u-2*u**3,h3=u**3-u*u;
 return{z:h0*-hin+h1*-T*.55+h2*vor+h3*-T*.75,y:mix(.10,0,sm(u))+G.h*S(Math.PI*Math.pow(u,.80))**1.15,k:u<.45?mix(.75,.95,S(Math.PI*u/.9)):mix(.95,-.16,sm((u-.45)/.55))}}
function schritt(R,p,w,G,aus){// Becken
 const m=G.d/2,hub=-G.tief-G.wipp*C(2*TAU*(p-m)),by=ry(-G.dr*C(TAU*p)*C(w)),B=mm(by,mm(rx(G.neig*C(w)),rz(-.055*C(TAU*(p-m))-G.neig*.6*S(w)))),o=[0,R[0][1],R[0][2]],v=[.018*C(TAU*(p-m)),hub,0];
 const setz=(b,M,q0,q1)=>{const t=sub(q1,sp(M,q0));for(let r=0;r<3;r++){aus[b*12+r*4]=M[0][r];aus[b*12+r*4+1]=M[1][r];aus[b*12+r*4+2]=M[2][r];aus[b*12+r*4+3]=t[r]}};
 const auf=mm(ry(-G.dr*.3*C(TAU*p)),rx(G.neig*.5));setz(0,B,o,add(o,v));for(let b=1;b<14;b++)setz(b,auf,o,add(o,v));
 for(const s of[0,1]){const sx=s?-1:1,H=R.map(q=>[q[0]*sx,q[1],q[2]]),f=fuss(p+s*.5,G),hu=add(add(o,v),sp(B,sub(H[0],o))),l1=len(sub(H[1],H[0])),l2=len(sub(H[2],H[1]));
  // Der Fuss laeuft in Laufrichtung, unter dem Koerper etwas enger als die Huefte
  let z=[H[2][0]*.74+f.z*S(w),H[2][1]+f.y,H[0][2]+.01+f.z*C(w)],d=sub(z,hu),L=len(d);const mx=.992*(l1+l2);if(L>mx){z=add(hu,mal(d,mx/L));d=sub(z,hu);L=mx}
  const e=mal(d,1/L),x=(l1*l1-l2*l2+L*L)/(2*L),y=Math.sqrt(Math.max(0,l1*l1-x*x));let po=[S(w*.45)+sx*.10,0,C(w*.45)];po=no(sub(po,mal(e,dot(e,po))));const kn=add(add(hu,mal(e,x)),mal(po,y));
  const a0=no(sub(H[1],H[0])),b0=no(sub(H[2],H[1])),a1=no(sub(kn,hu)),b1=no(sub(z,kn)),vo=[0,0,1];
  setz(14+s*3,mm(rahmen(a1,po),tr(rahmen(a0,vo))),H[0],hu);setz(15+s*3,mm(rahmen(b1,po),tr(rahmen(b0,vo))),H[1],kn);setz(16+s*3,mm(ry(w*.40),rx(f.k)),H[2],z)}}
const FL=new Float32Array(1),IN=new Uint32Array(FL.buffer),halb=v=>{FL[0]=v;const b=IN[0],s=b>>>16&32768,e=(b>>>23&255)-112,m=b>>>13&1023;return e<=0?s:e>30?s|31743:s|e<<10|m};
// Alle Zeilen: vier Knochensaetze mal GZ Bilder mal 60 Bildpunkte
export function baue(){const z=new Uint16Array(4*GZ*240),t=new Float32Array(240);for(let k=0;k<4;k++)for(let g=0;g<=RI;g++)for(let i=0;i<N;i++){schritt(RUHE[k],i/N,g===RI?0:(g/(RI-1)*2-1)*WMAX,g===RI?RENN:LAUF,t);const o=(k*GZ+g*N+i)*240;for(let q=0;q<240;q++)z[o+q]=halb(t[q])}return z}
// Mitschwingen des Oberkoerpers, genauso wie im Bildprogramm: p Phase, a Staerke
export const schwung=(p,a)=>{const f=p*TAU;return[a*.035*C(2*f),a*.115*C(f),a*.05*S(f)]};
