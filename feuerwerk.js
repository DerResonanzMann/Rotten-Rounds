// Feuerwerk als Bild: steigende Raketen, fuenf Arten zu platzen, die Jahreszahl aus Funken, Konfetti und das Feuerwerk im Startbild (2D).
// Bekommt die Teilchen und Lichter von spiel.js
export const FARBE=[[2.4,.35,.30],[.35,1.1,2.6],[2.4,1.7,.35],[.45,2.3,.75],[1.9,.45,2.5],[2.5,.9,.25],[.5,2.1,2.3]];
const TAU=Math.PI*2,zuf=(a,b)=>a+Math.random()*(b-a),wahl=l=>l[Math.floor(Math.random()*l.length)];
const ZIFF={0:'01110100011000110001100011000101110',1:'00100011000010000100001000010001110',2:'01110100010000100110010001000011111',3:'11110000010000101110000010000111110',4:'00010001100101010010111110001000010',5:'11111100001111000001000011000101110',6:'01110100001000011110100011000101110',7:'11111000010001000100010000100001000',8:'01110100011000101110100011000101110',9:'01110100011000101111000010000101110'};
export function bau({TP,leucht,schein,ton,stufe,rechts}){const R=[],SP=[];let n_=0;
 const menge=n=>Math.round(n*[.45,.7,1,1.25][stufe()]);
 function platze(x,y,z,f=n_++%7,art=wahl(['kugel','kugel','doppel','weide','ring','palme','knister']),g=1,l=1){const F=FARBE[f%7],G=FARBE[(f+2)%7],K=(n,v,c,L,s,gr,oben=0)=>{for(let i=0;i<n;i++){const u=1-2*(i+.5)/n,w=i*2.39996+zuf(-.1,.1),r=Math.sqrt(1-u*u),q=v*1.65*g*zuf(.92,1.06);TP.neu(x,y,z,Math.cos(w)*r*q,(u*q)+oben,Math.sin(w)*r*q,L*zuf(.8,1.15),c,s*g*zuf(.8,1.2),0,gr,-.25)}};
  TP.neu(x,y,z,0,0,0,.16,[F[0]*1.6+1,F[1]*1.6+1,F[2]*1.6+1],1.9*g,6,0,-.5,Math.random());
  if(art==='kugel')K(menge(54),3.5,F,1.15,.15,1.5);
  else if(art==='doppel'){K(menge(40),3.7,F,1.15,.15,1.5);K(menge(24),1.9,G,1.05,.14,1.2)}
  else if(art==='weide')K(menge(56),2.5,[2.3,1.35,.40],2.0,.11,1.9,.8);
  else if(art==='ring'){const a=zuf(-.5,.5),n=menge(34);for(let i=0;i<n;i++){const w=i/n*TAU,c=Math.cos(w)*6*g,s=Math.sin(w)*6*g;TP.neu(x,y,z,c,s*Math.sin(a),s*Math.cos(a),1.1,F,.16*g,0,1.1,-.25)}K(menge(16),1.2,G,1,.14,.8)}
  else if(art==='palme'){for(let i=0;i<8;i++){const w=i/8*TAU+.2;for(let k=0;k<menge(7);k++)TP.neu(x,y,z,Math.cos(w)*(1.6+k*.6)*g,(3.4-k*.16)*g,Math.sin(w)*(1.6+k*.6)*g,1.5+k*.05,k<2?[2.4,2,1.2]:F,.15*g,0,2.6,-.2)}}
  else{K(menge(34),3,F,.9,.13,1.4);SP.push({x,y:y-.2,z,t:.55,b:1.5,r:2.6*g,c:G})}
  leucht(x,Math.min(y,2.2),z,F.map(v=>v*.7),2.1*l,.45);ton('knall',l,art==='weide'?.75:zuf(.85,1.2));if(art==='knister'||Math.random()<.3)ton('knister',l*.8)}
 /* Rakete aufsteigen lassen */
 const start=(x,z,y0=0,o={})=>{if(R.length>9)return;R.push({x,z,y:y0,x0:x,z0:z,v:zuf(6.2,7.6),h:zuf(4.4,6.4),w:zuf(-.35,.35),wz:zuf(-.3,.3),f:n_++%7,t:0,l:1,...o});ton('pfiff',.7*(o.l??1),zuf(.85,1.25))};
 function takt(dt){for(let i=R.length;i--;){const q=R[i];q.t+=dt;q.v-=dt*2.4;q.y+=q.v*dt;q.x+=q.w*dt*2;q.z+=q.wz*dt*2;for(let k=0;k<2;k++)TP.neu(q.x+zuf(-.04,.04),q.y-zuf(0,.2),q.z+zuf(-.04,.04),zuf(-.3,.3),zuf(-1.6,-.5),zuf(-.3,.3),zuf(.25,.5),[2.4,1.5,.5],zuf(.05,.10),0,1);schein(q.x,q.z,2,[1.3,.8,.3],.35*Math.max(0,1-q.y/6));if(q.y>=q.h||q.v<.6){R.splice(i,1);platze(q.x,q.y,q.z,q.f,q.art,q.g||1,q.l)}}
  for(let i=SP.length;i--;){const q=SP[i];if((q.t-=dt)>0)continue;if((q.b-=dt)<0){SP.splice(i,1);continue}for(let k=0;k<2;k++){const w=Math.random()*TAU,u=zuf(-1,1),r=q.r*Math.sqrt(Math.random());TP.neu(q.x+Math.cos(w)*r,q.y+u*r*.6-(1.5-q.b)*.9,q.z+Math.sin(w)*r,0,0,0,.14,[3,2.8,2.2],zuf(.25,.55),6,0,-.5,Math.random())}}}
 /* Zahl aus Funken, steht aufrecht zum Betrachter */
 function zahl(text,x,y,z,f=2){const [rx,rz]=rechts(),d=.30,b=text.length*6-1;[...text].forEach((c,k)=>{const m=ZIFF[c];if(!m)return;for(let i=0;i<35;i++)if(m[i]==='1'){const u=(k*6+i%5-b/2)*d,v=(3-Math.floor(i/5))*d,F=FARBE[(f+k)%7];TP.neu(x+u*rx,y+v,z+u*rz,0,zuf(-.03,.03),0,3.4+Math.random()*.6,F.map(v=>v*1.25),.30,0,.04,-.25)}})}
 function konfetti(x,y,z,n=60,v=4){for(let i=0;i<menge(n);i++){const w=Math.random()*TAU,q=v*Math.sqrt(Math.random()),F=FARBE[i%7];TP.neu(x,y,z,Math.cos(w)*q*.7,zuf(2,v*1.3),Math.sin(w)*q*.7,zuf(1.4,2.6),F.map(c=>c*.45),zuf(.06,.12),9,3.2,.0,Math.random()*6)}}
 return{start,platze,takt,zahl,konfetti,leer:()=>{R.length=SP.length=0},get n(){return R.length}}}
/* Startbild: Feuerwerk hinter dem Menue auf einer eigenen kleinen Flaeche */
export function flaeche(c){const g=c.getContext('2d'),P=[],R=[];let t=0,w=0,h=0;const F=['#ff5a4a','#5aa8ff','#ffd23c','#4dffa0','#c77bff','#ff9a3c','#59e6ff'];
 return{takt(dt,viel=1){const W=c.clientWidth>>1,H=c.clientHeight>>1;if(!W||!H)return;if(W!==w||H!==h){c.width=w=W;c.height=h=H}
  if((t-=dt)<0&&R.length<4*viel){t=zuf(.5,1.7)/viel;R.push({x:zuf(.08,.92)*w,y:h,v:-zuf(.75,1.05)*h,z:zuf(.12,.45)*h,f:wahl(F)})}
  g.globalCompositeOperation='destination-out';g.fillStyle=`rgba(0,0,0,${Math.min(1,dt*4.5)})`;g.fillRect(0,0,w,h);g.globalCompositeOperation='lighter';
  for(let i=R.length;i--;){const q=R[i];q.y+=q.v*dt;q.v*=Math.exp(-dt*.7);g.fillStyle='#ffe2a0';g.fillRect(q.x-.7,q.y,1.4,3);if(q.y<q.z||q.v>-h*.12){R.splice(i,1);const n=w<260?34:52,r=zuf(.10,.19)*Math.min(w,h*1.2);for(let k=0;k<n&&P.length<420*Math.min(2.5,viel);k++){const a=k/n*TAU*3,u=Math.sqrt(1-((k+.5)/n)**2*.96);P.push({x:q.x,y:q.y,vx:Math.cos(a)*u*r*2.6,vy:Math.sin(a)*u*r*2.6,l:zuf(.9,1.5),m:1.5,f:k%5?q.f:'#fff3d0'})}}}
  for(let i=P.length;i--;){const q=P[i];if((q.l-=dt)<=0){P[i]=P[P.length-1];P.pop();continue}const d=Math.exp(-dt*2.3);q.vx*=d;q.vy=q.vy*d+dt*h*.11;q.x+=q.vx*dt;q.y+=q.vy*dt;g.globalAlpha=Math.min(1,q.l);g.fillStyle=q.f;g.fillRect(q.x-.8,q.y-.8,1.6,1.6)}g.globalAlpha=1},leer(){P.length=R.length=0;g.clearRect(0,0,w,h)}}}
