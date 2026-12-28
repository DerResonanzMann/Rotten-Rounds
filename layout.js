// Eigene Anordnung der Knoepfe auf dem Handy, getrennt fuer Hochformat (h) und Querformat (q).
// Gespeichert wird je Knopf der Mittelpunkt als Abstand zur naechsten Ecke: [von rechts?, x, von unten?, y, Groesse]. So passt es auch auf andere Bildschirme.
import{W}from'./sprache.js?v=09590284';
const $=i=>document.getElementById(i),clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),KEY='sr-layout';
// Granate, Ueberladung und Deckung teilen sich einen Platz: Es ist immer nur einer davon zu sehen
const TEILE={ziel:['#ziel'],blitz:['#blitz'],granate:['#granate','#ult','#deckk'],waffe:['#waffe'],laden_:['#laden_'],panzer:['#panzer'],stell:['#stell'],feldk:['#feldk'],kauf:['#kauf'],kamk:['#kamk'],pause:['#pause']};
const GRUND={blitz:.62},V='body:not(.pad):not(.tast) #hud#hud#hud#hud#hud#hud ';
const LINKS={q:{blitz:[0,256,1,42,1],granate:[0,256,1,108,1]},h:{blitz:[0,46,1,300,1],granate:[0,46,1,368,1],stell:[0,112,1,300,1]}};
const kopie=o=>JSON.parse(JSON.stringify(o));
let L;
function laden(){L=kopie(LINKS);try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o==='object'){L={h:{},q:{}};for(const f of['h','q'])for(const k in TEILE){const a=o[f]?.[k];if(Array.isArray(a)&&a.length===5&&a.every(Number.isFinite))L[f][k]=[a[0]?1:0,clamp(a[1],0,2000),a[2]?1:0,clamp(a[3],0,2000),clamp(a[4],.6,1.8)]}}}catch{}}
const merke=()=>{try{localStorage.setItem(KEY,JSON.stringify(L))}catch{}};
const quer=()=>innerWidth>innerHeight,F=()=>quer()?'q':'h';
function regel(k,[r,x,u,y,s]){const lage=(X,Y)=>`${r?`right:${X}px;left:auto`:`left:${X}px;right:auto`};${u?`bottom:${Y}px;top:auto`:`top:${Y}px;bottom:auto`};translate:${r?50:-50}% ${u?50:-50}%;margin:0`;
 return TEILE[k].map(i=>V+i).join()+`{${lage(x,y)};transform-origin:50% 50%;transform:scale(${((GRUND[k]||1)*s).toFixed(3)})}`+(k==='blitz'?`${V}#ladung{${lage(x,Math.max(3,y+(u?-1:1)*38*s))};transform:scale(${s})}`:'')}
export function wende(){let e=$('layst');if(!e){e=document.createElement('style');e.id='layst';document.head.append(e)}const b=f=>Object.entries(L[f]).map(q=>regel(...q)).join('');e.textContent=`@media(orientation:portrait){${b('h')}}@media(orientation:landscape){${b('q')}}`}
laden();wende();
export const art=()=>JSON.stringify(L)===JSON.stringify(LINKS)?'l':!Object.keys(L.h).length&&!Object.keys(L.q).length?'r':'e';
export function vorlage(a){L=a==='l'?kopie(LINKS):{h:{},q:{}};merke();wende()}
// ---------- Bearbeiten: Die Knoepfe liegen wie im Spiel auf dem Bildschirm und lassen sich mit dem Finger verschieben
let auf=null;
export function bearbeite(fertig,bild){if(auf)return;const hud=$('hud'),b=document.body,alt={hud:hud.hidden,k:hud.className,tast:b.classList.contains('tast'),pad:b.classList.contains('pad'),kn:$('kn').textContent,kp:$('kp').textContent};
 hud.hidden=false;hud.classList.add('neu','zombie');hud.classList.remove('pvp','duell');b.classList.remove('tast','pad');b.classList.add('layed');const vh=['panzer','stell','kauf'].map(i=>[$(i),$(i).hidden,$(i).className]);for(const q of vh)q[0].hidden=false;if(bild)$('stb').setAttribute('d',bild);$('kn').textContent=W('Kaufen','Buy');$('kp').textContent=W('Beispiel','Example');
 const d=document.createElement('div');d.id='layz';d.innerHTML=`<div id="layp"><b>${W('Knöpfe verschieben','Move buttons')}</b><small id="layf"></small><div><button data-l="l">${W('Dash links','Dash left')}</button><button data-l="r">${W('Alles rechts','All right')}</button></div><div><button data-g="-1" aria-label="${W('Kleiner','Smaller')}">−</button><span id="layg"></span><button data-g="1" aria-label="${W('Größer','Bigger')}">+</button></div><button id="layo">${W('Fertig','Done')}</button></div>`;b.append(d);
 let wahl='',zug=null;const el=k=>TEILE[k].map(i=>hud.querySelector(i)).find(e=>e&&getComputedStyle(e).display!=='none'),mitte=k=>{const r=el(k)?.getBoundingClientRect();return r&&r.width?[r.left+r.width/2,r.top+r.height/2,r.width,r.height]:null};
 const NAME={ziel:W('Zielen','Aim'),blitz:'Dash',granate:W('Granate','Grenade'),waffe:W('Waffe','Gun'),laden_:W('Nachladen','Reload'),panzer:W('Panzerplatte','Armor plate'),stell:W('Aufstellen','Place'),feldk:W('Fähigkeit','Ability'),kauf:W('Kaufen','Buy'),kamk:W('Kamera','Camera'),pause:W('Einstellungen','Settings')};
 const zeig=()=>{for(const k in TEILE)for(const i of TEILE[k])hud.querySelector(i)?.classList.toggle('laywahl',k===wahl);$('layf').textContent=(quer()?W('Querformat','Landscape'):W('Hochformat','Portrait'))+W('. Dreh das Handy für das andere Format.','. Turn your phone for the other one.');$('layg').textContent=wahl?NAME[wahl]+' '+Math.round((L[F()][wahl]?.[4]??1)*100)+' %':W('Tipp einen Knopf an','Tap a button');for(const q of d.querySelectorAll('[data-g]'))q.disabled=!wahl;for(const q of d.querySelectorAll('[data-l]'))q.setAttribute('aria-pressed',art()===q.dataset.l)};
 const setz=(k,x,y,s)=>{const m=mitte(k),w=(m?.[2]||40)/2,h=(m?.[3]||40)/2;x=clamp(x,w+2,innerWidth-w-2);y=clamp(y,h+2,innerHeight-h-2);const r=x>innerWidth/2?1:0,u=y>innerHeight/2?1:0;L[F()][k]=[r,Math.round(r?innerWidth-x:x),u,Math.round(u?innerHeight-y:y),s??L[F()][k]?.[4]??1];wende()};
 d.addEventListener('pointerdown',e=>{const P=!!e.target.closest('#layp');if(P&&!Object.keys(TEILE).some(k=>{const m=mitte(k);return m&&Math.hypot(e.clientX-m[0],e.clientY-m[1])<24}))return;e.preventDefault();let b_=46,o='';for(const k in TEILE){const m=mitte(k);if(!m)continue;const a=Math.hypot(Math.max(0,Math.abs(e.clientX-m[0])-m[2]/2),Math.max(0,Math.abs(e.clientY-m[1])-m[3]/2))+Math.hypot(e.clientX-m[0],e.clientY-m[1])*.05;if(a<b_){b_=a;o=k}}wahl=b_<24?o:'';if(wahl){const m=mitte(wahl);zug={id:e.pointerId,x:m[0]-e.clientX,y:m[1]-e.clientY,X:e.clientX,Y:e.clientY,los:0};try{d.setPointerCapture(e.pointerId)}catch{}}zeig()});
 d.addEventListener('pointermove',e=>{if(!zug||e.pointerId!==zug.id)return;if(!zug.los&&Math.hypot(e.clientX-zug.X,e.clientY-zug.Y)<5)return;zug.los=1;d.classList.add('zieht');setz(wahl,e.clientX+zug.x,e.clientY+zug.y)});
 const los=()=>{d.classList.remove('zieht');if(zug?.los)merke();zug=null;zeig()};d.addEventListener('pointerup',los);d.addEventListener('pointercancel',los);
 d.addEventListener('click',e=>{const q=e.target.closest('button');if(!q)return;if(q.dataset.l){vorlage(q.dataset.l);wahl='';zeig()}else if(q.dataset.g&&wahl){const m=mitte(wahl);setz(wahl,m[0],m[1],clamp(Math.round(((L[F()][wahl]?.[4]??1)+.1*q.dataset.g)*10)/10,.6,1.8));merke();zeig()}else if(q.id==='layo')auf()});
 let f0=F();const dreh=()=>{if(F()===f0)return;f0=F();wahl='';zug=null;setTimeout(zeig,250)};addEventListener('resize',dreh);
 auf=()=>{auf=null;removeEventListener('resize',dreh);wahl='';zeig();d.remove();hud.hidden=alt.hud;hud.className=alt.k;b.classList.remove('layed');b.classList.toggle('tast',alt.tast);b.classList.toggle('pad',alt.pad);for(const q of vh){q[0].hidden=q[1];q[0].className=q[2]}$('kn').textContent=alt.kn;$('kp').textContent=alt.kp;merke();fertig?.()};zeig()}
export const offen=()=>!!auf,zu=()=>auf?.();
