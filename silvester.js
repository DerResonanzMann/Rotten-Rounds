// Silvester: laeuft vom 31.12. bis 3.1. nach der Uhr des Geraets. Hier steht nur die Rechnung, Bild und Ton machen feuerwerk.js und spiel.js.
// s.nj = Sekunden bis Mitternacht (negativ = danach), nur in der Minute davor und danach. Der Gastgeber gibt den Takt vor (netz.js: nj), damit alle zusammen feiern
import*as K from'./karte.js?v=02f6125f';import*as Wa from'./waffen.js?v=02f6125f';import*as Gd from'./gaudi.js?v=02f6125f';import{E}from'./logik.js?v=02f6125f';
const hyp=Math.hypot,jetzt=()=>new Date;
export const an=(d=jetzt())=>d.getMonth()===11&&d.getDate()===31||d.getMonth()===0&&d.getDate()<4;
/* Welches Jahr wird gefeiert? */
export const jahr=(d=jetzt())=>d.getFullYear()+(d.getMonth()===11?1:0);
/* Sekunden bis zum Jahreswechsel, nach Mitternacht negativ */
export const rest=(d=jetzt())=>(new Date(jahr(d),0,1)-d)/1000;
export const VOR=60,NACH=60;
export function takt(s,dt){if(s.art!=='zombie'||s.pv){s.nj=null;return}const gast=s.koop?.rolle==='gast';let r=null;
 if(gast)r=s.koop.mit?.host?.nj??null;else if(s.njP!==undefined){s.njP-=dt;r=s.njP;if(r<-NACH){delete s.njP;r=null}}else if(an()){const q=rest();if(q<=VOR&&q>-NACH)r=q}
 const alt=s.nj;s.nj=r;if(r===null)return;
 if(!gast&&s.bots&&r<=10&&r>-1.2){const n=Math.ceil(r);if(n!==s.njN){s.njN=n;const l=Object.values(s.bots).filter(m=>!m.unten&&!m.geist);if(n>0)l.forEach((m,i)=>{if((i+n)%3===0||l.length<3)rufe(m,2990,n)});else l.forEach((m,i)=>{rufe(m,2991,(i+Math.floor(s.rnd()*9))%NEUJAHR.length);m.jub=5+s.rnd()*4;m.jubE=1+i%3})}}
 if(typeof alt==='number'&&alt>0&&r<=0&&r>-8)mitternacht(s,gast)}
const rufe=(m,c,i)=>{m.sb=[(m.sb?.[0]||0)+1,c,i,'',0,'']};
export const NEUJAHR=[['Frohes neues Jahr!','Happy New Year!'],['Prost, ihr Verrückten!','Cheers, you maniacs!'],['Auf ein Jahr ohne Zombies!','To a year without zombies!'],['Ich hab schon gute Vorsätze: weniger sterben.','New resolution: die less.'],['Guckt mal, da oben!','Look up there!'],['Wer hat den Sekt?','Who has the bubbly?'],['Umarmung! Aber wasch dir erst das Blut ab.','Hug! But wash the blood off first.'],['Das wird unser Jahr!','This is our year!'],['Ich hab mir was gewünscht!','I made a wish!']];
/* Schlag zwoelf: Jeder Zombie bekommt eine Rakete auf den Ruecken */
function mitternacht(s,gast){const l=s.g.filter(e=>e.hp>0&&e.art!=='boss'&&!(e.hirn>0)).slice(0,24);l.sort((a,b)=>hyp(a.x-s.h.x,a.z-s.h.z)-hyp(b.x-s.h.x,b.z-s.h.z));l.forEach((e,i)=>rakete(s,e,.9+i*.16,gast?'fern':'ich',1e5,i,!gast));s.geld+=jahr()%1e4;s.h.schutz=Math.max(s.h.schutz||0,3);if(!gast){s.spZ=Math.max(s.spZ||0,9);if(s.bots&&Object.values(s.bots).length>1)Gd.starte(s,'laola')}E(s,'neujahr',{x:s.h.x,z:s.h.z})}
/* Eine Rakete an einem Zombie: hebt ihn hoch und platzt oben. T = Dauer, eid = wen */
export function rakete(s,e,T,wer,E_,f,halten){if(halten&&e.art!=='boss')e.starr=Math.max(e.starr||0,T+.1);s.mw.push({id:'zuend',rak:1,eid:e.id,T,t:T,f:f%7,x:e.x,z:e.z,r:2.3,n:9,H:0,E:E_,wer,boss:1,wun:1,qu:'',folg:e})}
export const text=(c,i)=>c===2990?[String(i)+'!',String(i)+'!']:NEUJAHR[i]||NEUJAHR[0];
/* Wo darf eine Rakete steigen? Nur unter freiem Himmel */
export function platz(s,x,z){for(let i=0;i<9;i++){const w=Math.random()*6.283,r=5+Math.random()*10,X=x+Math.sin(w)*r,Z=z+Math.cos(w)*r*.8;const q=K.raumVon(X,Z);if(q<0?K.SEE&&K.band(X)===K.SEE.e&&K.band(x)===K.SEE.e:K.RAUM[q].aussen&&K.band(X)===K.band(x))return[X,Z,q<0?-.5:0]}return null}
