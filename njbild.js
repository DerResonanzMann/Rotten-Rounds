// Neujahr: Effekte auf dem Bildschirm. Kurz und kraeftig, danach ist das Bild wieder frei. Konfettikanonen aus den Ecken, Lichtring, Goldregen am Rand
let C=null,G=null,L=[],R=[],an=0,t0=0,dpr=1,glanz=0;const TAU=6.2832,zuf=(a,b)=>a+Math.random()*(b-a),FARB=['#ffd34d','#fff3c4','#ff4a7a','#59e6ff','#b98cff','#7dff9e'];
function los(){if(!C){C=document.createElement('canvas');C.id='njfx';C.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:35';document.body.append(C);G=C.getContext('2d')}C.hidden=false;dpr=Math.min(1.5,devicePixelRatio||1);if(C.width!==Math.round(innerWidth*dpr)||C.height!==Math.round(innerHeight*dpr)){C.width=Math.round(innerWidth*dpr);C.height=Math.round(innerHeight*dpr)}if(!an){an=1;t0=performance.now();requestAnimationFrame(bild)}}
const menge=n=>Math.round(n*(innerWidth<700||innerHeight<500?.6:1));
/* Kanone aus einer unteren Ecke: Papierschnipsel und lange Luftschlangen */
function kanone(links,n,kraft=1){const x=links?-10:innerWidth+10,y=innerHeight*.98,h=Math.min(1900,innerHeight*3.1)*kraft;for(let i=0;i<menge(n);i++){const w=(links?1:-1)*zuf(.18,.75),v=h*zuf(.45,1);L.push({x,y,vx:Math.sin(w)*v*Math.min(1.3,innerWidth/innerHeight*.75),vy:-Math.cos(w)*v,g:innerHeight*zuf(.95,1.35),r:zuf(0,TAU),vr:zuf(-9,9),k:zuf(4,TAU),b:zuf(5,10),l:zuf(3.4,5.6),f:FARB[Math.floor(Math.random()*FARB.length)],band:i%7===0?zuf(26,60):0,ph:zuf(0,TAU)})}}
/* Lichtring aus der Mitte */
const ring=(f,b,d,v=0)=>R.push({f,b,d,t:-v});
/* Countdown: jede Zahl schlaegt einen feinen Ring, die letzten drei staerker */
export function zahl(n){if(n<1||n>10)return;los();ring(n<4?'#ff5a4a':'#ffd34d',n<4?9:3.5,n<4?.75:.6)}
export function knall(){los();ring('#ffffff',16,.8);ring('#ffd34d',9,1.1,.12);glanz=1}
export function jahr(){los();ring('#ffe9a0',14,1.2);ring('#ff4a7a',6,1.3,.18);ring('#59e6ff',5,1.4,.34);kanone(1,95);kanone(0,95);glanz=1;setTimeout(()=>{los();kanone(1,40,.8);kanone(0,40,.8)},900)}
export function salve(i){los();kanone(i%2,22,.85);ring('#ffd34d',3,.9)}
function bild(j){const dt=Math.min(.04,(j-t0)/1000);t0=j;const B=innerWidth,H=innerHeight;G.setTransform(dpr,0,0,dpr,0,0);G.clearRect(0,0,B,H);
 if(glanz>0){glanz=Math.max(0,glanz-dt*.8);const g=G.createRadialGradient(B/2,H/2,Math.min(B,H)*.45,B/2,H/2,Math.hypot(B,H)*.55);g.addColorStop(0,'rgba(255,205,80,0)');g.addColorStop(1,`rgba(255,190,60,${(.55*glanz*glanz).toFixed(3)})`);G.fillStyle=g;G.fillRect(0,0,B,H)}
 for(let i=R.length;i--;){const q=R[i];q.t+=dt;if(q.t<0)continue;const u=q.t/q.d;if(u>=1){R.splice(i,1);continue}const e=1-(1-u)**3,r=e*Math.hypot(B,H)*.56;G.globalAlpha=(1-u)**1.6;G.strokeStyle=q.f;G.lineWidth=q.b*(1-u*.6)+1;G.beginPath();G.arc(B/2,H*.46,r,0,TAU);G.stroke()}
 for(let i=L.length;i--;){const p=L[i];p.l-=dt;p.vy+=p.g*dt;const l=Math.exp(-dt*(p.vy>0?4.6:1.5));p.vx*=l;p.vy*=l;p.x+=(p.vx+Math.sin(j/300+p.ph)*(p.vy>0?46:0))*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;if(p.l<0||p.y>H+60){L.splice(i,1);continue}G.globalAlpha=Math.min(1,p.l*1.4);if(p.band){G.strokeStyle=p.f;G.lineWidth=3;G.lineCap='round';G.beginPath();const w=Math.atan2(p.vy,p.vx),c=Math.cos(w),s=Math.sin(w);for(let k=0;k<=8;k++){const a=-k/8*p.band,o=Math.sin(k*1.5+j/110+p.ph)*5;G[k?'lineTo':'moveTo'](p.x+c*a-s*o,p.y+s*a+c*o)}G.stroke()}else{G.save();G.translate(p.x,p.y);G.rotate(p.r);G.scale(1,Math.cos(j/90+p.k));G.fillStyle=p.f;G.fillRect(-p.b/2,-p.b*.32,p.b,p.b*.64);G.restore()}}
 G.globalAlpha=1;if(L.length||R.length||glanz>0)requestAnimationFrame(bild);else{an=0;C.hidden=true;C.width=C.height=1}}
