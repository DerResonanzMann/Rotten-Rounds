// Fundstuecke: Wer das Geheimnis einer Karte loest, bekommt etwas, das es nur dort gibt. Es wirkt bis zum Ende der Partie, fuer jeden im Team.
// s.fund = Menge der Karten-Nummern. Die Wirkung haengt an den Stellen in kits.js, waffen.js und logik.js. Dazu gibt es je Karte eine eigene Tarnung (haut.js, gh_<Karte>)
import{E,schaden}from'./logik.js?v=e07f95d6';import*as Wa from'./waffen.js?v=e07f95d6';
const hyp=Math.hypot;
export const FUND=[
 [['Goldene Platte','Golden Record'],['Jeder zehnte Kill löst eine Druckwelle aus','Every tenth kill sets off a shockwave'],'#ffc93f','M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
 [['Gegenmittel','Antidote'],['Du heilst alle 9 Sekunden, auch mitten im Kampf','You heal every 9 seconds, even in the middle of a fight'],'#5dffa0','M9 2h6v5l5 10a3 3 0 0 1-3 5H7a3 3 0 0 1-3-5L9 7zM7 14h10'],
 [['Nachtfalterflügel','Night Moth Wings'],['Dein Slide lädt doppelt so schnell','Your slide recharges twice as fast'],'#b08cff','M12 6c-2-4-9-4-9 1 0 4 4 6 9 5 5 1 9-1 9-5 0-5-7-5-9-1zM12 6v14M12 13c-4 0-6 3-5 6 2 1 5-1 5-4 0 3 3 5 5 4 1-3-1-6-5-6z'],
 [['Geisterfahrkarte','Ghost Ticket'],['Du läufst 12 % schneller','You run 12% faster'],'#8fd0ff','M3 7h18v3a2 2 0 0 0 0 4v3H3v-3a2 2 0 0 0 0-4zM14 7v10'],
 [['Goldene Kundenkarte','Golden Customer Card'],['Alles kostet 30 % weniger','Everything costs 30% less'],'#ffb02e','M2 6h20v12H2zM2 10h20M6 15h5'],
 [['Generalschlüssel','Master Key'],['Türen und Fallen sind für dich umsonst','Doors and traps are free for you'],'#ffd9a0','M8 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12h10v4M18 12v3'],
 [['Schlüssel zu Zimmer 1313','Key to Room 1313'],['Einmal alle vier Runden stehst du von selbst wieder auf','Once every four rounds you get back up by yourself'],'#ff7ab0','M12 2a5 5 0 0 0-2 9.600V22l4-2v-2l-2-1 2-1v-4.400A5 5 0 0 0 12 2zM12 6v.1'],
 [['Strahlenkern','Radiation Core'],['Zombies in deiner Nähe verlieren ständig Leben','Zombies near you constantly lose health'],'#9dff3a','M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4zM12 3a9 9 0 0 1 7.800 4.500L15 10M4.200 7.500A9 9 0 0 1 12 3M9 14l-4.800 2.500A9 9 0 0 1 3 12M15 14l4.800 2.500A9 9 0 0 0 21 12'],
 [['Geweih des Waldgeists','Antlers of the Forest Spirit'],['Dein Slide spießt Zombies auf','Your slide skewers zombies'],'#c89a5a','M12 22v-8M12 14C7 14 5 10 5 4M12 14c5 0 7-4 7-10M5 9H2V5M19 9h3V5M8 12 6 7M16 12l2-5'],
 [['Passierschein','Transit Pass'],['Zu jeder Runde bekommst du eine Panzerplatte','You get an armor plate every round'],'#6ab0ff','M5 2h14v20H5zM8 7h8M8 11h8M14 17a2 2 0 1 0 .1 0'],
 [['Kristallauge','Crystal Eye'],['Jeder fünfte Treffer mehr ist ein Volltreffer','One in five extra hits is a critical'],'#5affd8','M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 8l3 4-3 4-3-4z'],
 [['Herz der Tiefe','Heart of the Deep'],['Wirst du getroffen, lähmt schwarze Tinte alle Zombies um dich herum','When you get hit, black ink stuns every zombie around you'],'#8a6aff','M12 21C5 16 3 12 3 8a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 4-2 8-9 13zM12 9v6M9 12h6'],
 [['Diamantbohrer','Diamond Drill'],['Jeder Kill legt zwei Schuss ins Magazin zurück','Every kill puts two rounds back into your magazine'],'#ff8a3a','M8 2h8v5l-4 15L8 7zM8 7h8M9 11h6M10 15h4']];
export const hat=(s,i)=>!!s.fund?.includes(i);
export function nimm(s,i){if(!FUND[i])return false;s.fund??=[];if(!s.fund.includes(i))s.fund.push(i);if(i===6)s.fuR=s.z.runde;return true}
export const krit=s=>hat(s,10)?.2:0,blitz=s=>hat(s,2)?2:1,tempo=s=>hat(s,3)?1.12:1;
export const preis=(s,q,p)=>!p||!q?p:hat(s,5)&&(q.art==='tuer'||q.art==='turm'||q.art==='minen'||q.art==='ding')?0:hat(s,4)?Math.round(p*.7/10)*10:p;
export function kill(s,e){if(!s.fund?.length)return;if(hat(s,12)){const w=Wa.aktiv(s);w.mag=Math.min(Math.max(w.mag,Wa.magGr(w)),w.mag+2)}if(hat(s,0)&&!s.fuI&&(s.fuN=(s.fuN||0)+1)>=10){s.fuN=0;s.fuW={x:e.x,z:e.z}}}
export function getroffen(s){if(!hat(s,11))return;const h=s.h;for(const e of s.g)if(e.hp>0&&e.art!=='boss'&&e.art!=='ztent'&&hyp(e.x-h.x,e.z-h.z)<6)e.pause=Math.max(e.pause||0,2.6);E(s,'fundW',{k:11,x:h.x,z:h.z})}
/* Am Boden: der Zimmerschluessel hilft auf */
export const auf=s=>{if(!hat(s,6)||s.z.runde<(s.fuR||0))return false;s.fuR=s.z.runde+4;E(s,'fundW',{k:6,x:s.h.x,z:s.h.z});return true};
export function schritt(s,dt){if(!s.fund?.length)return;const h=s.h,HP=Wa.zHPn(s)/(s.dmg*1.15||1);
 if(hat(s,1)&&!s.unten&&h.hp<h.max&&(s.fuH=(s.fuH||0)+dt)>9){s.fuH=0;h.hp=Math.min(h.max,h.hp+1);E(s,'fundW',{k:1,x:h.x,z:h.z})}
 if(s.fuW){const q=s.fuW;s.fuW=null;s.fuI=1;for(const e of[...s.g])if(e.hp>0&&hyp(e.x-q.x,e.z-q.z)<3.6)schaden(s,e,HP*.9,'fund');s.fuI=0;E(s,'fundW',{k:0,x:q.x,z:q.z})}
 if(hat(s,7)&&!s.unten&&(s.fuT=(s.fuT||0)-dt)<0){s.fuT=.4;for(const e of[...s.g])if(e.hp>0&&hyp(e.x-h.x,e.z-h.z)<3.4)schaden(s,e,HP*.11,'fund')}
 if(hat(s,8)){if(s.sprung){s.fuS??=new Set();for(const e of[...s.g])if(e.hp>0&&!s.fuS.has(e.id)&&hyp(e.x-h.x,e.z-h.z)<1.25+e.r){s.fuS.add(e.id);schaden(s,e,HP*1.3,'fund')}}else s.fuS=null}
 if(hat(s,9)&&s.fuP!==s.z.runde&&!(s.z.pause>0)){s.fuP=s.z.runde;if(h.pz<3){h.pz++;E(s,'platteAn',{x:h.x,z:h.z})}else if(s.eq.pl<5)s.eq.pl++}}
