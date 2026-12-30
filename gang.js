// Laufen in alle Richtungen: Die Beinbewegungen werden beim Laden selbst gerechnet (Fuss auf dem Boden, Knie dazwischen), nicht aus einer Datei gelesen.
// So steht der Fuss waehrend des Schritts wirklich still, und seitlich laufen die Beine seitlich, statt dass sich die Huefte verdreht.
const N=40,TAU=Math.PI*2,S=Math.sin,C=Math.cos,mix=(a,b,t)=>a+(b-a)*t,sm=t=>t*t*(3-2*t);
// Ruhelage von Huefte, Knie und Knoechel links (rechts gespiegelt), je Knochensatz: Gaeste m/w, Spieler m/w
export const RUHE=[[[.121,.964,.045],[.121,.533,.087],[.121,.023,.062]],[[.097,1.037,.045],[.097,.557,.087],[.097,.023,.062]],[[.115,.977,-.004],[.135,.528,-.004],[.144,.070,-.013]],[[.103,.891,.019],[.122,.484,.019],[.130,.070,.010]]];
export const WMAX=.9,RI=7;// Richtungen von -WMAX bis +WMAX
// d Standzeit, l Weg je Runde (Figurmass), h Fusshoehe im Schwung, vorn Anteil des Schritts vor dem Koerper, tief Huefte tiefer, wipp Auf und Ab, neig Becken nach vorn, dr Becken dreht
const LAUF={l:2.30,d:.36,h:.33,vorn:.42,tief:.060,wipp:.026,neig:.10,dr:.17},RENN={l:2.95,d:.28,h:.47,vorn:.40,tief:.070,wipp:.036,neig:.22,dr:.24};
export const WEG={lauf:LAUF.l*1.14,renn:RENN.l*1.14};
export const GA={};for(let i=0;i<RI;i++)GA['g'+i]=[i*N,N];GA.gr=[RI*N,N];export const KN=36;GA.kriech=[(RI+1)*N,KN];export const GZ=(RI+1)*N+KN;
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
// Trinken: rechter Arm fuehrt eine Dose zum Mund, der Kopf geht mit. Aus dem ruhigen Stand gerechnet, Gelenke aus den vorhandenen Bewegungen bestimmt
export const TN=24;const voll=v=>{const s=v&32768?-1:1,e=v>>10&31,m=v&1023;return e?s*2**(e-15)*(1+m/1024):s*2**-14*(m/1024)};
/* Kriechen: Der Koerper liegt flach, die Brust leicht angehoben. Die Arme greifen abwechselnd weit nach vorn, setzen auf und ziehen den Koerper nach, die Beine stossen seitlich angewinkelt nach.
   Alle zwanzig Knochen werden gerechnet, die Gelenke kommen aus den vorhandenen Bewegungen. KW = Weg je Runde */
export const KW=1.5;
/* Gelenke eines Knochensatzes aus den vorhandenen Bewegungen */
export function gelenke(Z,k,z0,zeilen){const M=(r,b)=>{const o=(z0+r)*240+b*12,a=[];for(let i=0;i<12;i++)a.push(voll(Z[o+i]));return a},det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]);
 const g=(a,b)=>{const A=[[1e-7,0,0],[0,1e-7,0],[0,0,1e-7]],y=[0,0,0];for(let r=0;r<zeilen;r+=3){const P=M(r,a),Q=M(r,b);for(let i=0;i<3;i++){const d=[P[i*4]-Q[i*4],P[i*4+1]-Q[i*4+1],P[i*4+2]-Q[i*4+2]],c=Q[i*4+3]-P[i*4+3];for(let j=0;j<3;j++){y[j]+=d[j]*c;for(let q=0;q<3;q++)A[j][q]+=d[j]*d[q]}}}const D=det(A);return[0,1,2].map(j=>det(A.map((q,i)=>q.map((v,u)=>u===j?y[i]:v)))/D)};
 return{kopf:g(4,5),arm:[7,11].map(b=>[g(b-1,b),g(b,b+1),g(b+1,b+2)])}}
export function kriech(Z,k,z0,zeilen,ziel){const M=(r,b)=>{const o=(z0+r)*240+b*12,a=[];for(let i=0;i<12;i++)a.push(voll(Z[o+i]));return a},an=(m,p)=>[0,1,2].map(i=>m[i*4]*p[0]+m[i*4+1]*p[1]+m[i*4+2]*p[2]+m[i*4+3]);
 const gelenk=(a,b)=>{const A=[[1e-7,0,0],[0,1e-7,0],[0,0,1e-7]],y=[0,0,0];for(let r=0;r<zeilen;r+=3){const P=M(r,a),Q=M(r,b);for(let i=0;i<3;i++){const d=[P[i*4]-Q[i*4],P[i*4+1]-Q[i*4+1],P[i*4+2]-Q[i*4+2]],c=Q[i*4+3]-P[i*4+3];for(let j=0;j<3;j++){y[j]+=d[j]*c;for(let q=0;q<3;q++)A[j][q]+=d[j]*d[q]}}}const det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]),D=det(A);return[0,1,2].map(j=>det(A.map((q,i)=>q.map((v,u)=>u===j?y[i]:v)))/D)};
 const J=[0,1,2,3,4].map(b=>b?gelenk(b-1,b):RUHE[k][0].map((v,i)=>i?v:0)),JK=gelenk(4,5),AR=[7,11].map(b=>[b,gelenk(b-1,b),gelenk(b,b+1),gelenk(b+1,b+2)]),R=RUHE[k],id=[[1,0,0],[0,1,0],[0,0,1]];
 /* G = Drehung und Verschiebung gegen die Ruhelage */const wo=(G,p)=>add(sp(G[0],p),G[1]),um=(G,q,p)=>{const D=mm(G[0],q);return[D,sub(wo(G,p),sp(D,p))]};
 for(let i=0;i<KN;i++){const p=i/KN,s1=S(TAU*p),c1=C(TAU*p),o=(ziel+i)*240,aus=new Float32Array(240),setz=(b,D,q0,q1)=>{const t=sub(q1,sp(D,q0));for(let r=0;r<3;r++){aus[b*12+r*4]=D[0][r];aus[b*12+r*4+1]=D[1][r];aus[b*12+r*4+2]=D[2][r];aus[b*12+r*4+3]=t[r]}};
  const D0=mm(ry(-.16*s1),mm(rx(Math.PI/2-.06),mm(ry(.20*c1),rz(.10*s1)))),G=[];G[0]=[D0,sub([.035*s1,.165+.018*S(2*TAU*p),-.34],sp(D0,J[0]))];
  for(let b=1;b<5;b++)G[b]=um(G[b-1],mm(rx(-.115),mm(ry(-.075*c1),rz(.075*s1))),J[b]);const GK=um(G[4],mm(rx(-.62-.06*S(2*TAU*p)),mm(rz(.10*c1),ry(-.12*s1))),JK);
  for(let b=0;b<6;b++){const g=b<5?G[b]:GK;setz(b,g[0],[0,0,0],g[1])}for(const b of[6,10])setz(b,G[4][0],[0,0,0],G[4][1]);
  AR.forEach(([b,S0,E0,H0],n)=>{const sx=Math.sign(S0[0]),hu=wo(G[4],S0),f=(p+(sx>0?0:.5))%1,l1=len(sub(E0,S0)),l2=len(sub(H0,E0)),vor=.40,hin=-.35;let w;/* Halbe Runde Zug am Boden, halbe Runde weit ausholen */if(f<.5)w=[hu[0]+sx*.10,.055,mix(vor,hin,f/.5)+.14];else{const u=(f-.5)/.5;w=[hu[0]+sx*(.10+.20*S(Math.PI*u)),.055+.20*S(Math.PI*u)**.8,mix(hin,vor,sm(u))+.14]}
   let d=sub(w,hu),L=len(d);const mx=.985*(l1+l2);if(L>mx){w=add(hu,mal(d,mx/L));d=sub(w,hu);L=mx}const e=mal(d,1/L),x=(l1*l1-l2*l2+L*L)/(2*L),y=Math.sqrt(Math.max(0,l1*l1-x*x));let po=[sx*.9,.55,-.35];po=no(sub(po,mal(e,dot(e,po))));const kn=add(add(hu,mal(e,x)),mal(po,y)),a0=no(sub(E0,S0)),b0=no(sub(H0,E0)),a1=no(sub(kn,hu)),b1=no(sub(w,kn)),vo=[0,0,-1],R1=mm(rahmen(a1,po),tr(rahmen(a0,vo))),R2=mm(rahmen(b1,po),tr(rahmen(b0,vo)));
   const h1=no([sx*.12,f<.5?-.10:.25*S(TAU*(f-.5))-.1,1]),R3=mm(rahmen(h1,[0,1,0]),tr(rahmen(b0,vo)));setz(b,R1,S0,hu);setz(b+1,R2,E0,kn);setz(b+2,R3,H0,w)});
  for(const q of[0,1]){const sx=q?-1:1,H=R.map(v=>[v[0]*sx,v[1],v[2]]),hu=wo(G[0],H[0]),f=(p+(sx>0?.5:0))%1,st=.5-.5*C(TAU*f),l1=len(sub(H[1],H[0])),l2=len(sub(H[2],H[1])),lg=mix(.985,.66,st)*(l1+l2);let z=[hu[0]+sx*mix(.05,.20,st),.10+.05*st,0];z[2]=hu[2]-Math.sqrt(Math.max(.01,lg*lg-(z[0]-hu[0])**2-(z[1]-hu[1])**2));const d=sub(z,hu),L=len(d),e=mal(d,1/L),x=(l1*l1-l2*l2+L*L)/(2*L),y=Math.sqrt(Math.max(0,l1*l1-x*x));let po=[sx,-.12,.15];po=no(sub(po,mal(e,dot(e,po))));const kn=add(add(hu,mal(e,x)),mal(po,y)),a0=no(sub(H[1],H[0])),b0=no(sub(H[2],H[1])),a1=no(sub(kn,hu)),b1=no(sub(z,kn)),vo=[0,0,1],vk=no([sx*mix(.15,.8,st),-1,0]);
   setz(14+q*3,mm(rahmen(a1,vk),tr(rahmen(a0,vo))),H[0],hu);setz(15+q*3,mm(rahmen(b1,vk),tr(rahmen(b0,vo))),H[1],kn);setz(16+q*3,mm(ry(-sx*.5*st),rx(Math.PI/2+1.0)),H[2],z)}
  for(let q=0;q<240;q++)Z[o+q]=halb(aus[q])}}
export function trink(Z,z0,zeilen,ziel,auge,mz){const M=(r,b)=>{const o=(z0+r)*240+b*12,a=[];for(let i=0;i<12;i++)a.push(voll(Z[o+i]));return a},an=(m,p)=>[0,1,2].map(i=>m[i*4]*p[0]+m[i*4+1]*p[1]+m[i*4+2]*p[2]+m[i*4+3]);
 const gelenk=(a,b)=>{const A=[[1e-7,0,0],[0,1e-7,0],[0,0,1e-7]],y=[0,0,0];for(let r=0;r<zeilen;r+=3){const P=M(r,a),Q=M(r,b);for(let i=0;i<3;i++){const d=[P[i*4]-Q[i*4],P[i*4+1]-Q[i*4+1],P[i*4+2]-Q[i*4+2]],c=Q[i*4+3]-P[i*4+3];for(let j=0;j<3;j++){y[j]+=d[j]*c;for(let k=0;k<3;k++)A[j][k]+=d[j]*d[k]}}}const det=m=>m[0][0]*(m[1][1]*m[2][2]-m[1][2]*m[2][1])-m[0][1]*(m[1][0]*m[2][2]-m[1][2]*m[2][0])+m[0][2]*(m[1][0]*m[2][1]-m[1][1]*m[2][0]),D=det(A);return[0,1,2].map(j=>det(A.map((q,i)=>q.map((v,k)=>k===j?y[i]:v)))/D)};
 let b=7;if(gelenk(7,8)[0]>0)b=11;const S0=gelenk(b-1,b),E0=gelenk(b,b+1),H0=gelenk(b+1,b+2),l1=len(sub(E0,S0)),l2=len(sub(H0,E0)),a0=no(sub(E0,S0)),b0=no(sub(H0,E0)),vo=[0,0,-1];
 for(let i=0;i<TN;i++){const t=i/(TN-1),s=sm(Math.min(1,t/.26))*sm(Math.min(1,(1-t)/.24)),nip=s*S(Math.PI*Math.max(0,Math.min(1,(t-.2)/.6))),o=(ziel+i)*240;const B=[];for(let q=0;q<20;q++)B.push(M(0,q));
  {/* Kopf leicht in den Nacken */const c=C(-.30*nip),g=S(-.30*nip),p=an(B[5],[0,auge-.14,0]);const m=B[5],n=m.slice();for(let k=0;k<4;k++){const y=m[4+k]-(k===3?p[1]:0),z=m[8+k]-(k===3?p[2]:0);n[4+k]=y*c-z*g+(k===3?p[1]:0);n[8+k]=y*g+z*c+(k===3?p[2]:0)}B[5]=n}
  const hu=an(B[b-1],S0),w0=an(M(0,b+1),H0),mu=an(B[5],[.01,auge-.07,mz]),w1=[mu[0]-.075,mu[1]-.085+.03*nip,mu[2]+.095],z=[0,1,2].map(k=>mix(w0[k],w1[k],s)+(k===2?.10*S(Math.PI*s):0));let d=sub(z,hu),L=Math.min(len(d),.99*(l1+l2));const e=no(d),x=(l1*l1-l2*l2+L*L)/(2*L),y=Math.sqrt(Math.max(0,l1*l1-x*x));let po=[-.55-.2*s,-.75,-.35+.3*s];po=no(sub(po,mal(e,dot(e,po))));const kn=add(add(hu,mal(e,x)),mal(po,y)),hw=add(hu,mal(e,L)),a1=no(sub(kn,hu)),b1=no(sub(hw,kn)),R1=mm(rahmen(a1,po),tr(rahmen(a0,vo))),R2=mm(rahmen(b1,po),tr(rahmen(b0,vo)));
  const f=Math.min(1,s*4),leg=(q,R,p0,p1)=>{const T=sub(p1,sp(R,p0)),n=[];for(let r=0;r<3;r++)n.push(R[0][r],R[1][r],R[2][r],T[r]);B[q]=B[q].map((v,k)=>mix(v,n[k],f))};leg(b,R1,S0,hu);leg(b+1,R2,E0,kn);leg(b+2,R2,H0,hw);
  for(let q=0;q<20;q++)for(let k=0;k<12;k++)Z[o+q*12+k]=halb(B[q][k])}
 return{b:b+2,p:add(H0,mal(b0,.085))}}
// Mitschwingen des Oberkoerpers, genauso wie im Bildprogramm: p Phase, a Staerke
export const schwung=(p,a)=>{const f=p*TAU;return[a*.035*C(2*f),a*.115*C(f),a*.05*S(f)]};
