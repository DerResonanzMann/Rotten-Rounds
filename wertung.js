// Koennen je Modus: ein Wert von 0 bis 100 aus allem, was in dem Modus zaehlt, dazu die Note und die einzelnen Teile.
// Gezaehlt wird in profil.st: z_ = Zombies, p_ = PVP und Duell. n Runden, k Kills, t Tode oder Stuerze, h Aufhelfer, r erreichte Runden, s Sekunden, w Siege, d Schaden, m Missionen und Bosse, g Kills des ganzen Teams, l so viele waren im Team
import{W,lang}from'./sprache.js?v=3e084d40';
const k1=(v,m)=>v<=0?0:v/(v+m),be=v=>Math.max(0,Math.min(1,v)),st=(P,k)=>P[k]||0;
const BRAUCHT=2;
const kom=(v,n=2)=>v.toFixed(n).replace('.',lang==='de'?',':'.');
/* k/t: ohne Tod zaehlt es wie ein halber */const kd=(k,t)=>k/Math.max(1,t);
export function zombies(P){const n=st(P,'z_n');if(!n)return null;const k=st(P,'z_k'),t=st(P,'z_t'),r=st(P,'z_r'),min=Math.max(.5,st(P,'z_s')/60),an=st(P,'z_g')>0?k/st(P,'z_g')*st(P,'z_l')/n:1,je=r/n,l=[
 [W('Runden überlebt','Rounds survived'),be(je/26)**.75,30,kom(je,1)+' '+W('im Schnitt','on average')],
 [W('Kills pro Sturz','Kills per down'),k1(kd(k,t),70),25,kom(kd(k,t),kd(k,t)>=20?0:1)],
 [W('Kills pro Minute','Kills per minute'),be(k/min/42)**.8,20,kom(k/min,1)],
 [W('Anteil im Team','Share in the team'),be(an/1.7),10,Math.round(an*100)+' %'],
 [W('Aufgeholfen','Revives'),k1(st(P,'z_h')/n,.9),7,kom(st(P,'z_h')/n,1)+' '+W('pro Spiel','per game')],
 [W('Missionen, Bosse','Missions, bosses'),k1(st(P,'z_m')/Math.max(1,r)*10,2.2),8,kom(st(P,'z_m')/n,1)+' '+W('pro Spiel','per game')]];return fertig(l,n,kd(k,t),'K/D',W('Kills je Sturz','Kills per down'))}
export function pvp(P){const n=st(P,'p_n');if(!n)return null;const k=st(P,'p_k'),t=st(P,'p_t'),min=Math.max(.5,st(P,'p_s')/60),l=[
 ['K/D',k1(kd(k,t),1.05),35,kom(kd(k,t))],
 [W('Siege','Wins'),be(st(P,'p_w')/n)**.8,25,Math.round(st(P,'p_w')/n*100)+' %'],
 [W('Kills pro Minute','Kills per minute'),k1(k/min,1.5),20,kom(k/min)],
 [W('Schaden je Leben','Damage per life'),k1(st(P,'p_d')/(t+n),130),20,String(Math.round(st(P,'p_d')/(t+n)))]];return fertig(l,n,kd(k,t),'K/D',W('Kills je Tod','Kills per death'))}
/* Prozent: Teile ohne Daten zaehlen nicht mit */
function fertig(l,n,q,kn,kt){const g=l.reduce((a,z)=>a+z[2],0),v=Math.round(l.reduce((a,z)=>a+z[1]*z[2],0)/g*100);return{v,note:note(v),l,n,kd:q>=100?String(Math.round(q)):kom(q,q>=20?0:2),kn,kt,vor:n<BRAUCHT}}
const NOTEN=[[85,'S','#ffd23c'],[70,'A','#3dff8a'],[55,'B','#59e6ff'],[40,'C','#b46bff'],[25,'D','#ff9a3c'],[0,'E','#ff5140']],note=v=>NOTEN.find(q=>v>=q[0]);
/* Eine beendete Runde dazuzaehlen */
export function zaehle(P,art,o){const v=art==='zombie'?'z_':'p_';for(const k in o){const n=Math.max(0,Math.round(o[k]||0));if(n)P[v+k]=(P[v+k]||0)+n}}
export const runde=(art,o)=>{const v=art==='zombie'?'z_':'p_',P={};for(const k in o)P[v+k]=o[k]||0;return(art==='zombie'?zombies:pvp)(P)};
/* Karte fuer die Statistikseite */
export function karte(P,art,klein){const e=(art==='zombie'?zombies:pvp)(P),t=art==='zombie'?'Zombies':'PVP';if(!e)return klein?'':`<div class="koe leer"><h4>${t}</h4><p>${W('Spiel eine Runde, dann steht hier dein Wert.','Play a round and your rating shows up here.')}</p></div>`;const[,b,f]=e.note;
 return`<div class="koe" style="--n:${f}"><h4>${t}</h4><div class="koek"><b class="kon">${b}</b><p><strong>${e.v}</strong><small>${W('von 100','out of 100')}${e.vor?' · '+W('vorläufig','provisional'):''}</small></p><p><strong>${e.kd}</strong><small>${e.kn} · ${e.kt}</small></p></div>${e.l.map(([n,w,,z])=>`<div class="koz"><span>${n}</span><i><u style="width:${Math.round(w*100)}%"></u></i><em>${z}</em></div>`).join('')}</div>`}
export const kurz=e=>e?`<p class="koer" style="--n:${e.note[2]}"><b class="kon">${e.note[1]}</b><span>${W('Wertung dieser Runde','Rating for this round')}: <strong>${e.v}</strong> / 100</span><span>${e.kn} <strong>${e.kd}</strong></span></p>`:'';
/* Diese Zahlen gehen mit online, damit Freunde den Wert sehen (sobald der Server sie annimmt) */
export const FELDER=[...'nkthrsgml'].map(k=>'z_'+k).concat([...'nktswd'].map(k=>'p_'+k));
