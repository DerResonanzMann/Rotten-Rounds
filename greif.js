// Der Greifer: ein Zombie mit einem langen Tentakelarm. Er packt jemanden aus der Entfernung und zieht ihn heran.
// Wer gepackt ist, kann nur noch schiessen. Frei kommt er, wenn der Greifer genug Schaden bekommt (egal von wem), stirbt oder nach ein paar Sekunden loslaesst.
// Der Gastgeber fuehrt die Liste s.gf = [{e: Zombie, k: Spieler, t: Zeit (unter 0 = holt aus)}] und schickt sie mit. Das Ziehen und den Schaden rechnet jeder fuer sich selbst, fuer Bots der Gastgeber.
import{E,verletzt}from'./logik.js?v=02f6125f';import*as Wa from'./waffen.js?v=02f6125f';
const hyp=Math.hypot;
export const HALT=5,WEIT=8.6,AUSHOL=.8,NAHE=1.75,ANTEIL=.3;
export const ich=s=>s.ichId||'host';
export const person=(s,k)=>{if(k===ich(s))return s.unten||s.geist?null:s.h;const m=s.bots?.[k]||s.koop?.mit?.[k];return m&&!m.unten&&!m.geist?m:null};
export const zombie=(s,q)=>s.g.find(e=>e.hp>0&&e.id%46656===q.e);
export const von=(s,k)=>s.gf?.find(q=>q.t>=0&&q.k===k);
export const meins=s=>s.gf?.length?von(s,ich(s)):undefined;
const wer=(s,Z)=>{if(Z===s.h)return ich(s);for(const k in s.bots||{})if(s.bots[k]===Z)return k;for(const k in s.koop?.mit||{})if(s.koop.mit[k]===Z)return k;/* Manche Ziele sind Kopien: dann zaehlt die Stelle */for(const k in s.koop?.mit||{}){const m=s.koop.mit[k];if(!m.unten&&hyp(m.x-Z.x,m.z-Z.z)<.05)return k}return''};
const imFlug=(s,k,p)=>k===ich(s)?!!s.sprung:!!p.sprung;
// Lohnt sich ein Wurf? Nur der Gastgeber entscheidet
export function denkt(s,e,Z,d){if(s.koop?.rolle==='gast'||e.t>0||e.alter<1||d>WEIT-.4||d<2.6||(s.gf?.length||0)>1||Z.obj||Z.schutz>0||s.lern)return false;const k=wer(s,Z);if(!k||!person(s,k)||s.gf?.some(q=>q.k===k)||!Wa.sicht(s,e,Z))return false;
 (s.gf??=[]).push({e:e.id%46656,k,t:-AUSHOL});e.zust='greif';e.t=0;E(s,'greifHolt',{x:e.x,z:e.z});return true}
const lass=(s,q,e,t,starr=0)=>{q.weg=1;if(e){e.zust='komm';e.t=t;if(starr)e.starr=starr}};
function zieh(s,p,e,dt,v0){const x=e.x-p.x,z=e.z-p.z,d=hyp(x,z)||1;if(d<=NAHE)return[0,0,d];const v=Math.min(v0,(d-NAHE)*4);return[x/d*v,z/d*v,d]}
export function schritt(s,dt){s.fest=0;if(!s.gf?.length&&!s.gfA?.size)return;const gast=s.koop?.rolle==='gast',l=s.gf||[];
 for(const q of l){q.t+=dt;const e=zombie(s,q),p=person(s,q.k);if(!e||!p){if(!gast)lass(s,q,e,4);continue}
  if(!gast){if(q.t>=0&&!q.da){/* Der Arm schnellt vor: Wer gerade slidet, geschuetzt ist oder in Deckung steht, wird verfehlt */const d=hyp(e.x-p.x,e.z-p.z);if(d>WEIT+1||imFlug(s,q.k,p)||p.schutz>0||!Wa.sicht(s,e,p)){lass(s,q,e,3.5);E(s,'greifDaneben',{x:e.x,z:e.z});continue}q.da=1;q.hp=e.hp}
   if(q.da&&(e.hp<q.hp-e.max*ANTEIL||e.starr>0&&q.t>.4)){lass(s,q,e,8,1.3);E(s,'greifFrei',{x:e.x,z:e.z,k:q.k});continue}if(q.t>HALT){lass(s,q,e,7);e.pause=1.2;continue}}
  e.zust='greif';e.blick=Math.atan2(p.x-e.x,p.z-e.z);if(q.t<.12)continue;
  if(q.k===ich(s)){s.fest=1;const[vx,vz,d]=zieh(s,p,e,dt,2.6);p.x+=vx*dt;p.z+=vz*dt;q.ht=(q.ht??1.1)-dt;if(d<NAHE+.5&&q.ht<=0){q.ht=1.6;verletzt(s)}}
  else if(!gast&&s.bots?.[q.k]){const[vx,vz,d]=zieh(s,p,e,dt,2.6);p.fest=s.zeit+.1;p.x+=vx*dt;p.z+=vz*dt;Wa.drueck(s,p,.42);q.ht=(q.ht??1.1)-dt;if(d<NAHE+.5&&q.ht<=0){q.ht=1.6;Wa.botAua(s,p)}}}
 s.gf=l.filter(q=>!q.weg);
 for(const e of s.g)if(e.art==='zgreif'&&e.zust==='greif'&&!s.gf.some(q=>q.e===e.id%46656))e.zust='komm';
 const neu=new Map(s.gf.filter(q=>q.t>=0).map(q=>[q.k,q.e])),alt=s.gfA||new Map();for(const[k,e]of neu)if(!alt.has(k)){const p=person(s,k)||s.h;E(s,'gepackt',{k,x:p.x,z:p.z,ich:k===ich(s)?1:0})}for(const k of alt.keys())if(!neu.has(k)){const p=person(s,k);if(p)E(s,'losgelassen',{k,x:p.x,z:p.z,ich:k===ich(s)?1:0})}s.gfA=neu}
export const packe=s=>s.gf?.length?{gf:s.gf.map(q=>[q.e,q.k,+q.t.toFixed(2)])}:{};
export function entpacke(s,l){if(!Array.isArray(l)){if(s.gf?.length)s.gf=[];return}s.gf=l.slice(0,4).filter(Array.isArray).map(([e,k,t])=>{e=+e|0;k=String(k).slice(0,40);const a=s.gf?.find(q=>q.e===e&&q.k===k);t=Math.max(-2,Math.min(9,+t||0));return a?Object.assign(a,{t:Math.abs(a.t-t)>.4?t:a.t}):{e,k,t}})}
