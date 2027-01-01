// Fallende Koerper: Jeder Tote ist ein kleines Gestell aus 15 Punkten und Stangen und faellt nach den Gesetzen der Bewegung.
// Am Anfang wehrt sich der Koerper noch: Er taumelt, setzt die Fuesse nach, greift an die Wunde und sackt erst dann zusammen. Kostet fast nichts, weil nur bewegte Koerper gerechnet werden.
import{RUHE,gelenke}from'./gang.js?v=e07f95d6';
export const PLATZ=26,POSEN=20,REIHE=8192;const S=Math.sin,C=Math.cos,ab=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],zu=(a,b)=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mal=(a,k)=>[a[0]*k,a[1]*k,a[2]*k],pk=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],kr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(a[0],a[1],a[2]),no=a=>mal(a,1/(len(a)||1)),mitte=(a,b,t=.5)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const sp=(M,v)=>[M[0][0]*v[0]+M[1][0]*v[1]+M[2][0]*v[2],M[0][1]*v[0]+M[1][1]*v[1]+M[2][1]*v[2],M[0][2]*v[0]+M[1][2]*v[1]+M[2][2]*v[2]],mm=(A,B)=>[sp(A,B[0]),sp(A,B[1]),sp(A,B[2])],tr=M=>[0,1,2].map(i=>[M[0][i],M[1][i],M[2][i]]);
/* Rahmen aus Querachse und Hochachse */const rahmen=(x,o)=>{o=no(o);const z=no(kr(x,o));return[kr(o,z),o,z]};
/* kleinste Drehung von a nach b (beide Laenge 1) */const dreh=(a,b)=>{const c=pk(a,b);if(c<-.9995){const q=no(Math.abs(a[0])<.8?kr(a,[1,0,0]):kr(a,[0,1,0]));return[0,1,2].map(i=>[0,1,2].map(j=>2*q[i]*q[j]-(i===j?1:0)))}const v=kr(a,b),k=1/(1+c);return[[c+k*v[0]*v[0],v[2]+k*v[0]*v[1],-v[1]+k*v[0]*v[2]],[-v[2]+k*v[0]*v[1],c+k*v[1]*v[1],v[0]+k*v[1]*v[2]],[v[1]+k*v[0]*v[2],-v[0]+k*v[1]*v[2],c+k*v[2]*v[2]]]};
/* Punkte: 0/1 Huefte l/r, 2/3 Schulter, 4 Scheitel, 5/6 Ellbogen Hand l, 7/8 rechts, 9/10 Knie Fuss l, 11/12 rechts, 13 Hals, 14 Bauch */
const N=15,DICK=[.11,.11,.10,.10,.11,.055,.05,.055,.05,.07,.05,.07,.05,.09,.11],MASSE=[1.6,1.6,1.4,1.4,1,.5,.35,.5,.35,.8,.45,.8,.45,1.4,1.8].map(m=>1/m);
const ST=[[0,1],[2,3],[2,13],[3,13],[4,13],[0,14],[1,14],[2,14],[3,14],[13,14],[2,5],[5,6],[3,7],[7,8],[0,9],[9,10],[1,11],[11,12]],WEICH=[[0,2,.92,1.04],[1,3,.92,1.04],[0,3,.90,1.06],[1,2,.90,1.06],[4,2,.86,1.2],[4,3,.86,1.2],[4,14,.80,1.02],[2,6,.36,1],[3,8,.36,1],[0,10,.42,1],[1,12,.42,1],[9,11,.6,9],[10,12,.5,9]];
const GES={};let Z_;export const lade=(Z,zeilen)=>{Z_=Z;lade.z=zeilen};
const halb=v=>{const q=v&32768?-1:1,e=v>>10&31,m=v&1023;return e?q*2**(e-15)*(1+m/1024):q*2**-14*(m/1024)};
export function gestell(k){if(GES[k])return GES[k];const J=gelenke(Z_,k,k*lade.z,Math.min(280,lade.z)),R=RUHE[k],sg=J.arm[0][0][0]>0?0:1,L=J.arm[sg],Q=J.arm[1-sg],sx=(p,q)=>[p[0]*q,p[1],p[2]],P=[R[0],sx(R[0],-1),L[0],Q[0],[0,J.kopf[1]+.20,J.kopf[2]+.02],L[1],L[2],Q[1],Q[2],R[1],R[2],sx(R[1],-1),sx(R[2],-1),J.kopf,mitte(R[0].map((v,i)=>i?v:0),J.kopf,.45)];
 const FB=rahmen(ab(P[0],P[1]),ab(P[14],mitte(P[0],P[1]))),FO=rahmen(ab(P[2],P[3]),ab(P[13],P[14]));return GES[k]={P,al:sg?11:7,ar:sg?7:11,FBt:tr(FB),FOt:tr(FO),st:ST.map(([a,b])=>len(ab(P[a],P[b]))),we:WEICH.map(([a,b])=>len(ab(P[a],P[b])))}}
export const bild=new Float32Array(60*4*(PLATZ+POSEN));const frei=Array(PLATZ).fill(null);let neu=0;export const geaendert=()=>{const n=neu;neu=0;return n};
export const leer=()=>{frei.fill(null)};
/* l: Leiche mit x,z,gr,dr. reihe: Zeile der letzten Haltung. o: {w Richtung, k Wucht, knall:{x,z,r}, kopf, vx, vz} */
export function neuer(l,k,reihe,o,reihe2=reihe,mi=0){let i=frei.findIndex(q=>!q);if(i<0){let a=-1;frei.forEach((q,j)=>{if(q.t>a){a=q.t;i=j}});frei[i].l.rd=null}const g=gestell(k),c=C(l.dr),q=S(l.dr),gr=l.gr,p=new Float32Array(N*3),v=new Float32Array(N*3),B0=new Float32Array(240);for(let j=0;j<240;j++)B0[j]=halb(Z_[reihe*240+j])*(1-mi)+halb(Z_[reihe2*240+j])*mi;
 const KN=[0,0,3,3,5,g.al,g.al+1,g.ar,g.ar+1,14,15,17,18,4,2];for(let j=0;j<N;j++){const b=KN[j]*12,P=g.P[j],m=[0,1,2].map(r=>B0[b+r*4]*P[0]+B0[b+r*4+1]*P[1]+B0[b+r*4+2]*P[2]+B0[b+r*4+3]);p[j*3]=l.x+(m[0]*c+m[2]*q)*gr;p[j*3+1]=(l.y||0)+m[1]*gr;p[j*3+2]=l.z+(m[2]*c-m[0]*q)*gr}
 const z=(a,b)=>a+Math.random()*(b-a),d=[S(o.w),C(o.w)],sch=Math.random()<.5?2:3;for(let j=0;j<N;j++){let x=o.vx||0,y=o.vy||0,w=o.vz||0;if(o.dreh){y+=z(-1.5,1.5);x+=z(-1,1);w+=z(-1,1)}if(o.knall){const a=p[j*3]-o.knall.x,b=p[j*3+2]-o.knall.z,e=Math.hypot(a,b)||1,f=Math.max(.35,1-e/(o.knall.r+1.4))*o.k*1.25;x+=a/e*f*z(.7,1.2);w+=b/e*f*z(.7,1.2);y+=f*z(.55,1.05)*(j>8&&j<13?1.35:1)}else{const h=j===4||j===13?(o.kopf?1.5:.75):j===sch?1.35:j===2||j===3||j===14?.62:j<2?.32:j<9?.35:0;x+=d[0]*o.k*h;w+=d[1]*o.k*h;y+=j===4&&o.kopf?1.1:0}v[j*3]=x;v[j*3+1]=y;v[j*3+2]=w}
 frei[i]={l,g,p,v,B0,t:0,rest:0,ruhig:0,/* so lange wehrt er sich */wehr:o.dreh||o.knall||o.kopf&&Math.random()<.6?0:z(.25,1.05),hand:Math.random()<.65?(Math.random()<.5?6:8):0,wo:o.kopf?4:14,schritt:null,wand:null,wT:0,zuck:Math.random()<.35?z(.5,1.6):0};l.rd=frei[i];l.rs=i;rechne(frei[i],i);return true}
export const stoss=(l,x,z,r,k)=>{const b=l.rd;if(!b)return;b.ruhig=0;for(let j=0;j<N;j++){const a=b.p[j*3]-x,c=b.p[j*3+2]-z,d=Math.hypot(a,c)||1,f=1-d/(r+1);if(f>0){b.v[j*3]+=a/d*f*k;b.v[j*3+2]+=c/d*f*k;b.v[j*3+1]+=f*k*(.45+Math.random()*.4)}}};
const H=1/60,ALT=new Float32Array(N*3);
function takt(b,W,held){const{p,v,g}=b,gr=b.l.gr;b.t+=H;const we=b.t<b.wehr?1-b.t/b.wehr:0;for(let j=0;j<N*3;j++)ALT[j]=p[j];
 for(let j=0;j<N;j++){const i=j*3;v[i+1]-=13*H;const f=1-H*.35;v[i]*=f;v[i+1]*=f;v[i+2]*=f}
 if(we>0){/* Beine tragen noch, der Oberkoerper haelt dagegen */const hx=(p[0]+p[3])/2,hz=(p[2]+p[5])/2,hy=(p[1]+p[4])/2,soll=(g.P[0][1]*.93)*gr,fu=Math.min(p[31],p[37]);if(fu<.25*gr){const a=Math.min(1,(soll-hy)*9)*we;for(const j of[0,1,14]){v[j*3+1]+=(13*H*1.05*we+a*.35)}for(const j of[2,3,13,4])v[j*3+1]+=13*H*.95*we}
  /* nachsetzen: der Fuss, der weiter weg ist, sucht den Schwerpunkt */if(!b.schritt){const vx=(v[0]+v[3])/2,vz=(v[2]+v[5])/2,X=hx+vx*.22,Z=hz+vz*.22,a=Math.hypot(p[30]-X,p[32]-Z),c=Math.hypot(p[36]-X,p[38]-Z),n=a>c?10:12;if(Math.max(a,c)>.30*gr)b.schritt={n,x:X+vx*.12,z:Z+vz*.12,t:0}}
  if(b.schritt){const q=b.schritt,i=q.n*3;q.t+=H/.17;v[i]=(q.x-p[i])*11;v[i+2]=(q.z-p[i+2])*11;v[i+1]=q.t<.5?1.7:-1.2;if(q.t>=1)b.schritt=null}
  /* an die Wunde greifen */if(b.hand){const i=b.hand*3,q=b.wo*3,k=9*we;for(let e=0;e<3;e++)v[i+e]+=((p[q+e]-p[i+e])*k-v[i+e]*.25)*H*9}}
 else if(b.zuck&&b.t<b.zuck+b.wehr&&Math.random()<.10){const j=[6,8,10,12][Math.random()*4|0]*3;v[j]+=(Math.random()-.5)*2.4;v[j+1]+=Math.random()*1.5;v[j+2]+=(Math.random()-.5)*2.4}
 for(let j=0;j<N*3;j++){v[j]=Math.max(-15,Math.min(15,v[j]));p[j]+=v[j]*H}
 for(let u=0;u<5;u++){const st=(a,c,l,k)=>{const i=a*3,j=c*3,x=p[j]-p[i],y=p[j+1]-p[i+1],z=p[j+2]-p[i+2],d=Math.sqrt(x*x+y*y+z*z)||1e-4,ma=MASSE[a],mb=MASSE[c],f=(d-l)/d/(ma+mb)*k;p[i]+=x*f*ma;p[i+1]+=y*f*ma;p[i+2]+=z*f*ma;p[j]-=x*f*mb;p[j+1]-=y*f*mb;p[j+2]-=z*f*mb;return d};
  for(let q=0;q<ST.length;q++)st(ST[q][0],ST[q][1],g.st[q]*gr,1);
  for(let q=0;q<WEICH.length;q++){const[a,c,mi,ma]=WEICH[q],i=a*3,j=c*3,l=g.we[q]*gr,d=Math.hypot(p[j]-p[i],p[j+1]-p[i+1],p[j+2]-p[i+2]),m2=q>8&&we>0?Math.max(mi,.9*we):mi;if(d<l*m2)st(a,c,l*m2,.7);else if(d>l*ma)st(a,c,l*ma,.7)}
  /* Knie beugen nach vorn, Ellbogen nach hinten */{const o=[p[39]-p[42],p[40]-p[43],p[41]-p[44]],x=[p[0]-p[3],p[1]-p[4],p[2]-p[5]],n=no(kr(x,o));for(const[a,k,c,s_]of[[0,9,10,1],[1,11,12,1],[2,5,6,-1],[3,7,8,-1]]){const e=((p[k*3]-(p[a*3]+p[c*3])/2)*n[0]+(p[k*3+1]-(p[a*3+1]+p[c*3+1])/2)*n[1]+(p[k*3+2]-(p[a*3+2]+p[c*3+2])/2)*n[2])*s_;if(e<.015){const f=(.015-e)*s_*.5;for(let r=0;r<3;r++){p[k*3+r]+=n[r]*f;p[a*3+r]-=n[r]*f*.4;p[c*3+r]-=n[r]*f*.4}}}}
  for(let j=0;j<N;j++){const r=DICK[j]*gr;if(p[j*3+1]<r)p[j*3+1]=r}
  if(u===2&&W)for(const j of[0,1,4,2,3,6,8,10,12])W(p,j*3,DICK[j]*gr+.03)}
 if(held&&held.v>1){for(let j=0;j<N;j++){const x=p[j*3]-held.x,z=p[j*3+2]-held.z,d=Math.hypot(x,z);if(d<.34&&p[j*3+1]<.5){const f=(.34-d)*.35;p[j*3]+=x/(d||1)*f;p[j*3+2]+=z/(d||1)*f;b.ruhig=0}}}
 let e=0;for(let j=0;j<N;j++){const i=j*3;for(let r=0;r<3;r++)v[i+r]=(p[i+r]-ALT[i+r])/H;if(p[i+1]<=DICK[j]*gr+.004){const f=we>0&&(j===10||j===12)?.15:.62;v[i]*=f;v[i+2]*=f;if(v[i+1]<-1.6&&!b.klatsch&&j!==10&&j!==12)b.klatsch={x:p[i],z:p[i+2],v:-v[i+1]};if(v[i+1]<0)v[i+1]*=-.12}e+=Math.abs(v[i])+Math.abs(v[i+1])+Math.abs(v[i+2])}
 b.ruhig=e<N*.16&&b.t>b.wehr+b.zuck?b.ruhig+H:0}
/* Aus den 15 Punkten werden die zwanzig Knochen. opt: Kopf und flache Fuesse vorgeben (pose.js) */
export function baue(Q,g,o,opt){const P=g.P,setz=(k,R,q0,q1)=>{const t=ab(q1,sp(R,q0));for(let r=0;r<3;r++){const w=[R[0][r],R[1][r],R[2][r],t[r]];for(let e=0;e<4;e++)bild[o+k*12+r*4+e]=w[e]}};
 const hm=mitte(Q[0],Q[1]),RB=mm(rahmen(ab(Q[0],Q[1]),ab(Q[14],hm)),g.FBt),RO=mm(rahmen(ab(Q[2],Q[3]),ab(Q[13],Q[14])),g.FOt),hm0=mitte(P[0],P[1]);
 const misch=t=>{const y=mitte(RB[1],RO[1],t),x=mitte(RB[0],RO[0],t);return rahmen(x,y)};
 setz(0,RB,hm0,hm);setz(1,misch(.3),P[14],Q[14]);setz(2,misch(.6),P[14],Q[14]);for(const k of[3,4,6,10])setz(k,RO,P[13],Q[13]);
 {const a=no(sp(RO,no(ab(P[4],P[13])))),RK=mm(dreh(a,no(ab(Q[4],Q[13]))),RO);setz(5,opt?.kopf||RK,P[13],Q[13])}
 const glied=(R,a,k,c,b0,dritt,fu)=>{const R1=mm(dreh(sp(R,no(ab(P[k],P[a]))),no(ab(Q[k],Q[a]))),R),R2=mm(dreh(sp(R1,no(ab(P[c],P[k]))),no(ab(Q[c],Q[k]))),R1);setz(b0,R1,P[a],Q[a]);setz(b0+1,R2,P[k],Q[k]);if(dritt){/* Fuss: liegt der Koerper, streckt er sich */const w=opt?.55:.55*(1-Math.max(0,RB[1][1])),Rf=fu||mm(R2,[[1,0,0],[0,C(w),S(w)],[0,-S(w),C(w)]]);setz(b0+2,Rf,P[c],Q[c])}else setz(b0+2,R2,P[c],Q[c])};
 glied(RO,2,5,6,g.al);glied(RO,3,7,8,g.ar);glied(RB,0,9,10,14,1,opt?.fuss?.[0]);glied(RB,1,11,12,17,1,opt?.fuss?.[1]);if(opt)neu=1}
/* Aus dem fallenden Koerper */
function rechne(b,i){const{p,g,l}=b,gr=1/l.gr,c=C(l.dr),s=S(l.dr);l.x=(p[0]+p[3])/2;l.z=(p[2]+p[5])/2;l.y=0;const Q=[];for(let j=0;j<N;j++){const x=(p[j*3]-l.x)*gr,z=(p[j*3+2]-l.z)*gr;Q.push([x*c-z*s,p[j*3+1]*gr,z*c+x*s])}
 const mb=b.t<.12?b.t/.12:1,o=i*240;baue(Q,g,o);
 /* die ersten Augenblicke weich aus der letzten Haltung */if(mb<1){const dx=(l.x-(b.x0??=l.x))*gr,dz=(l.z-(b.z0??=l.z))*gr,vx=dx*c-dz*s,vz=dz*c+dx*s;for(let k=0;k<20;k++)for(let e=0;e<12;e++){let a=b.B0[k*12+e];if(e===3)a-=vx+(b.ax??=0);if(e===11)a-=vz+(b.az??=0);bild[o+k*12+e]=a+(bild[o+k*12+e]-a)*mb}}neu=1}
/* wand(p,i,r) schiebt einen Punkt aus der Wand. auf(b) meldet den ersten harten Aufschlag */
export function schritt(dt,alle,wand,held,auf){for(let i=0;i<PLATZ;i++){const b=frei[i];if(!b)continue;if(b.l.rd!==b||!alle.includes(b.l)){frei[i]=null;continue}if(b.ruhig>.4&&!(held&&held.v>1&&Math.hypot(held.x-b.l.x,held.z-b.l.z)<1.5)){b.t+=dt;continue}b.rest=Math.min(b.rest+dt,H*3);let n=0;while(b.rest>=H){b.rest-=H;takt(b,wand?.(b),held);n=1}if(n)rechne(b,i);if(b.klatsch&&!b.kl_){b.kl_=1;auf?.(b.klatsch,b.l)}}}
export const los=l=>{if(l.rd){const i=frei.indexOf(l.rd);if(i>=0)frei[i]=null;l.rd=null}};
