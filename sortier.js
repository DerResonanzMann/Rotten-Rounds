// Sortieren fuer Tarnungen, Kleidung, Spezial Cosmetics und Spielerkarte: ein Symbol, das eine Zeile mit den Moeglichkeiten auf- und zuklappt
import{W}from'./sprache.js?v=c2b680d2';
const ART={std:['Standard','Default'],sel:['Seltenste zuerst','Rarest first'],neu:['Neueste zuerst','Newest first'],geld:['Preis','Price'],az:['Name','Name']};
let an='std',auf=false;try{const q=localStorage.getItem('rr-sortiert');if(Object.hasOwn(ART,q))an=q}catch{}
export const aktiv=()=>an;
export const klappe=()=>{auf=!auf};
export const setze=k=>{if(!Object.hasOwn(ART,k))return;an=k;auf=false;try{localStorage.setItem('rr-sortiert',k)}catch{}};
/* w = Anfang des Attributs, zum Beispiel data-c="or */
export const knopf=w=>`<button class="ork_${an==='std'?'':' an_'}" ${w}" aria-expanded="${auf}" aria-label="${W('Sortieren','Sort')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4v16M3.500 16.500 7 20l3.500-3.500M13.500 6H21M13.500 11.500h5.500M13.500 17h3.500"/></svg>${an==='std'?'':`<span>${W(...ART[an])}</span>`}</button>`;
export const zeile=w=>auf?`<div class="orz_">${Object.keys(ART).map(k=>`<button ${w}:${k}" aria-pressed="${k===an}">${W(...ART[k])}</button>`).join('')}</div>`:'';
/* Wie schwer etwas zu bekommen ist: Ziele zaehlen mehr als jeder Preis */
const schwer=p=>p==='macher'||p==='fluff'?1e7:Array.isArray(p)?2e4:+p||0;
/* q: i Nummer, n Name, r Seltenheit, p Preis oder Ziel */
export const sortiere=(l,q)=>{if(an==='std')return l;const o=l.map(e=>({e,...q(e)}));o.sort(an==='az'?(a,b)=>String(a.n).localeCompare(String(b.n)):an==='neu'?(a,b)=>b.i-a.i:an==='geld'?(a,b)=>schwer(a.p)-schwer(b.p)||a.i-b.i:(a,b)=>(b.r||0)-(a.r||0)||schwer(b.p)-schwer(a.p)||b.i-a.i);return o.map(e=>e.e)};
