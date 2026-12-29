// Kleine 2D-Karte am Rand: Raeume, Tueren, Team, Automaten, Munition, Kiste, Strom, Overdrive und das Ziel der Mission.
// Raeume und Tueren liegen in einem eigenen Bild, das nur neu entsteht, wenn sich etwas oeffnet. Der Rest wird achtmal je Sekunde gemalt
import{umriss}from'./form.js';
const M=5;let G=null,gk='';
function grundbild(R,T,offen,key){if(gk===key&&G)return G;gk=key;const x0=Math.min(...R.map(r=>r.x0))-2,z0=Math.min(...R.map(r=>r.z0))-2,x1=Math.max(...R.map(r=>r.x1))+2,z1=Math.max(...R.map(r=>r.z1))+2,c=G?.c||document.createElement('canvas');c.width=Math.ceil((x1-x0)*M);c.height=Math.ceil((z1-z0)*M);const x=c.getContext('2d');x.setTransform(M,0,0,M,-x0*M,-z0*M);
 // Erreichbar ist, was ueber offene Tueren am Startraum haengt
 const da=new Set([0]);let l=1;while(l){l=0;T.forEach((t,i)=>{if(t.a===undefined||!offen(i))return;if(da.has(t.a)!==da.has(t.b)){da.add(t.a);da.add(t.b);l=1}})}
 x.lineJoin='round';R.forEach((r,i)=>{const p=umriss(r);x.beginPath();p.forEach((q,k)=>k?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.fillStyle=da.has(i)?'#6d789a':'#262a38';x.fill();x.lineWidth=.62;x.strokeStyle=da.has(i)?'#c9d2ea':'#5d6580';x.stroke();x.beginPath();for(const w of r.innen||[]){x.moveTo(w[0],w[1]);x.lineTo(w[2],w[3])}x.lineWidth=.42;x.stroke()});
 T.forEach((t,i)=>{const o=offen(i),b=1.35;x.fillStyle=o?'#6d789a':'#ff9a3c';if(t.v)x.fillRect(t.x-.7,t.z-b,1.4,b*2);else x.fillRect(t.x-b,t.z-.7,b*2,1.4)});
 return G={c,x0,z0}}
// Kleines Schild mit dem Zeichen des Automaten. Die Zeichen sind dieselben wie auf den Automaten im Spiel
const PF=new Map(),pfad=d=>{let p=PF.get(d);if(!p)PF.set(d,p=new Path2D(d));return p};
function marke(x,u,a,b,o){const r=(o.gr||5.6)*1.12*u,w=o.b||32,h=o.h||32,k=r*1.42/Math.max(w*.8,h);x.beginPath();x.roundRect(a-r,b-r,2*r,2*r,r*(o.rund?1:.42));x.fillStyle=o.leer?o.f:'#0b0b12';x.fill();x.lineWidth=1.5*u;x.strokeStyle=o.f;x.stroke();x.save();x.translate(a-w*k/2,b-h*k/2);x.scale(k,k);x.fillStyle=o.leer?'#0b0b12':o.f;x.fill(pfad(o.p),'evenodd');x.restore()}
export function male(cv,q){const px=Math.round(cv.clientWidth*Math.min(2,devicePixelRatio||1)*1.15)||96;if(cv.width!==px)cv.width=cv.height=px;const x=cv.getContext('2d'),g=grundbild(q.raum,q.tuer,q.offen,q.key),k=px/q.weit,c=Math.cos(q.dreh),s=Math.sin(q.dreh),mm=px/2;
 x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,px,px);/* Welt nach Bild: wie die Kamera gedreht, damit oben auch oben ist */x.setTransform(k*c,k*s,-k*s,k*c,mm-k*(q.x*c-q.z*s),mm-k*(q.x*s+q.z*c));x.imageSmoothingEnabled=true;x.drawImage(g.c,g.x0,g.z0,g.c.width/M,g.c.height/M);x.setTransform(1,0,0,1,0,0);
 const u=px/100,ort=(X,Z)=>[mm+k*((X-q.x)*c-(Z-q.z)*s),mm+k*((X-q.x)*s+(Z-q.z)*c)],rand=(a,b,r)=>{const m=mm-r,dx=a-mm,dy=b-mm,t=Math.max(Math.abs(dx),Math.abs(dy))/m;return t>1?[mm+dx/t,mm+dy/t,1]:[a,b,0]};
 const kreis=(a,b,r,f,ring)=>{x.beginPath();x.arc(a,b,r,0,7);if(ring){x.lineWidth=1.8*u;x.strokeStyle=f;x.fillStyle='#08080d';x.fill();x.stroke()}else{x.fillStyle=f;x.fill();x.lineWidth=1.3*u;x.strokeStyle='#08080d';x.stroke()}};
 const zeichen=(t,a,b,gr,f)=>{x.font=`900 ${gr*u}px Exo2,Exo,sans-serif`;x.textAlign='center';x.textBaseline='middle';x.lineWidth=2.6*u;x.strokeStyle='#08080d';x.strokeText(t,a,b+.6*u);x.fillStyle=f;x.fillText(t,a,b+.6*u)};
 for(const o of q.orte){let[a,b]=ort(o.x,o.z);if(a<-4*u||b<-4*u||a>px+4*u||b>px+4*u)continue;x.globalAlpha=o.zu?.62:1;
  if(o.p){marke(x,u,a,b,o);continue}
  if(o.t==='perk')kreis(a,b,4.4*u,o.f,o.leer);
  else if(o.t==='muni'){x.fillStyle='#08080d';x.fillRect(a-4*u,b-4*u,8*u,8*u);x.fillStyle=o.f;for(const d of[-2.2,0,2.2])x.fillRect(a+(d-.8)*u,b-2.6*u,1.6*u,5.2*u)}
  else if(o.t==='blitz'){x.beginPath();[[1.6,-5.4],[-3.4,1],[-.4,1],[-1.6,5.4],[3.4,-1.2],[.5,-1.2]].forEach(([X,Y],i)=>i?x.lineTo(a+X*u,b+Y*u):x.moveTo(a+X*u,b+Y*u));x.closePath();x.lineWidth=2.2*u;x.strokeStyle='#08080d';x.stroke();x.fillStyle=o.f;x.fill()}
  else if(o.t==='od'){x.save();x.translate(a,b);x.rotate(Math.PI/4);x.fillStyle='#08080d';x.fillRect(-5*u,-5*u,10*u,10*u);x.fillStyle=o.f;x.fillRect(-3.6*u,-3.6*u,7.2*u,7.2*u);x.restore()}
  else zeichen('?',a,b,12,'#59e6ff')}
 x.globalAlpha=1;for(const o of q.ziel){const[X,Z]=ort(o.x,o.z),[a,b,r]=rand(X,Z,7*u),p=1+.18*Math.sin(q.zeit*6);if(r){const w=Math.atan2(Z-mm,X-mm);x.save();x.translate(a,b);x.rotate(w);x.beginPath();x.moveTo(6*u,0);x.lineTo(-4*u,-5*u);x.lineTo(-4*u,5*u);x.closePath();x.fillStyle=o.f;x.strokeStyle='#08080d';x.lineWidth=1.6*u;x.stroke();x.fill();x.restore()}else{x.beginPath();x.arc(a,b,6.6*u*p,0,7);x.lineWidth=2.4*u;x.strokeStyle=o.f;x.stroke();kreis(a,b,2.4*u,o.f)}}
 for(const o of q.team){const[X,Z]=ort(o.x,o.z),[a,b]=rand(X,Z,5*u);if(o.unten)zeichen('+',a,b,17,Math.sin(q.zeit*9)>-.3?'#ff5140':'#fff');else kreis(a,b,3.8*u,o.f)}
 x.save();x.translate(mm,mm);x.rotate(Math.PI-q.blick+q.dreh);x.beginPath();x.moveTo(0,-6.6*u);x.lineTo(4.8*u,5*u);x.lineTo(0,2.6*u);x.lineTo(-4.8*u,5*u);x.closePath();x.lineWidth=2.4*u;x.strokeStyle='#08080d';x.stroke();x.fillStyle='#fff';x.fill();x.restore()}
