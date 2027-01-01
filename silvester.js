// Silvester: laeuft vom 31.12. bis 3.1. nach der Uhr des Geraets. Hier steht nur die Rechnung, Bild und Ton machen feuerwerk.js und spiel.js.
// s.nj = Sekunden bis Mitternacht (negativ = danach), nur in der Minute davor und danach. Der Gastgeber gibt den Takt vor (netz.js: nj), damit alle zusammen feiern
import*as K from'./karte.js?v=e07f95d6';import*as Wa from'./waffen.js?v=e07f95d6';import*as Gd from'./gaudi.js?v=e07f95d6';import{E}from'./logik.js?v=e07f95d6';
const hyp=Math.hypot,jetzt=()=>new Date;
export const an=(d=jetzt())=>d.getMonth()===11&&d.getDate()===31||d.getMonth()===0&&d.getDate()<4;
/* Welches Jahr wird gefeiert? */
export const jahr=(d=jetzt())=>d.getFullYear()+(d.getMonth()===11?1:0);
/* Sekunden bis zum Jahreswechsel, nach Mitternacht negativ */
export const rest=(d=jetzt())=>(new Date(jahr(d),0,1)-d)/1000;
export const VOR=60,NACH=64;
export function takt(s,dt){if(s.art!=='zombie'||s.pv||s.njAus&&s.njP===undefined){s.nj=null;return}const gast=s.koop?.rolle==='gast';let r=null;
 if(gast)r=s.koop.mit?.host?.nj??null;else if(s.njP!==undefined){s.njP-=dt;r=s.njP;if(r<-NACH){delete s.njP;r=null}}else if(an()){const q=rest();if(q<=VOR&&q>-NACH){r=q;s.njD=1}/* Bis 3. Januar feiert jede Zombie-Runde einmal nach */else if(q<=-NACH&&!s.njD&&!s.test&&s.z?.runde>=2&&s.zeit>75&&!s.boss&&!s.unten){s.njD=1;s.njF=1;s.njP=12.5}}
 const alt=s.nj;s.nj=r;if(r===null)return;
 /* Waehrend der Filmszenen stehen die Zombies still und niemand wird verletzt */if(r<=10.2&&r>-60||r<=58&&r>46.5){s.h.schutz=Math.max(s.h.schutz||0,.5);if(!gast){for(const e of s.g)if(e.art!=='boss'&&e.hp>0)e.starr=Math.max(e.starr||0,.3);if(r<0&&s.bots)for(const m of Object.values(s.bots))if(!m.unten&&!m.geist){m.jub=Math.max(m.jub||0,1);m.jubE??=1}}}
 if(s.njR>0&&(s.njR-=dt)<=0)raketen(s,gast);
 if(!gast&&s.bots&&r<=10&&r>-1.2){const n=Math.ceil(r);if(n!==s.njN){s.njN=n;const l=Object.values(s.bots).filter(m=>!m.unten&&!m.geist);if(n>0)l.forEach((m,i)=>{if((i+n)%3===0||l.length<3)rufe(m,2990,n)});else l.forEach((m,i)=>{rufe(m,2991,s.njF?ERST*2+(i+Math.floor(s.rnd()*9))%9:(i+Math.floor(s.rnd()*9))%ERST);m.jub=5+s.rnd()*4;m.jubE=1+i%3})}}
 if(typeof alt==='number'&&alt>0&&r<=0&&r>-8)mitternacht(s,gast)}
const rufe=(m,c,i)=>{m.sb=[(m.sb?.[0]||0)+1,c,i,'',0,'']};
export const NEUJAHR=[['Frohes neues Jahr!','Happy New Year!'],['Prost, ihr Verrückten!','Cheers, you maniacs!'],['Auf ein Jahr ohne Zombies!','To a year without zombies!'],['Ich hab schon gute Vorsätze: weniger sterben.','New resolution: die less.'],['Guckt mal, da oben!','Look up there!'],['Wer hat den Sekt?','Who has the bubbly?'],['Umarmung! Aber wasch dir erst das Blut ab.','Hug! But wash the blood off first.'],['Das wird unser Jahr!','This is our year!'],['Ich hab mir was gewünscht!','I made a wish!'],['Alter, guckt euch den Schädel an!','Dude, look at that skull!'],['Der lacht uns aus!','It is laughing at us!'],['Okay, das war teuer.','Okay, that was expensive.'],['Ist das noch legal?','Is this even legal?'],['Ich hab Gänsehaut. Und eine Bisswunde.','I have goosebumps. And a bite wound.'],['Bester Zombie-Abend meines Lebens!','Best zombie night of my life!'],['Der hat meinen Hut geklaut!','It stole my hat!'],['Das glaubt mir zu Hause keiner.','Nobody at home will believe me.'],['Boah!','Whoa!'],/* Nachfeier nach Mitternacht */['Doppelt gefeiert hält besser!','Celebrating twice is better!'],['Wir haben noch Raketen übrig!','We still have rockets left!'],['Frohes neues, ihr Spätzünder!','Happy New Year, you late bloomers!'],['Irgendwo ist gerade Mitternacht!','It is midnight somewhere!'],['Neues Jahr, gleiche Zombies!','New year, same zombies!'],['Ich feier bis zum dritten Januar!','I am partying until January third!'],['Wer hat noch Sekt?','Who still has bubbly?'],['Auf uns und gegen die da!','To us and against them!'],['Mein Vorsatz: öfter nachladen.','My resolution: reload more often.']];
const ERST=9,NACHF=9;
/* Mitten in der Schau ruft ab und zu ein Bot etwas */
export function staun(s,i){if(!s.bots||s.koop?.rolle==='gast')return;const l=Object.values(s.bots).filter(m=>!m.unten&&!m.geist);if(!l.length)return;const m=l[i%l.length];rufe(m,2991,ERST+Math.floor(s.rnd()*NACHF));m.jub=3;m.jubE=1+i%3}
/* Schlag zwoelf: Jeder Zombie bekommt eine Rakete auf den Ruecken */
/* Jeder Zombie bekommt eine Rakete auf den Ruecken: passend zur Filmszene nach dem Totenkopf */
function raketen(s,gast){const l=s.g.filter(e=>e.hp>0&&e.art!=='boss'&&!(e.hirn>0)).slice(0,24);l.sort((a,b)=>hyp(a.x-s.h.x,a.z-s.h.z)-hyp(b.x-s.h.x,b.z-s.h.z));l.forEach((e,i)=>rakete(s,e,.9+i*.26,gast?'fern':'ich',1e5,i,!gast))}
function mitternacht(s,gast){s.njR=20.4;s.geld+=jahr()%1e4;s.h.schutz=Math.max(s.h.schutz||0,8);if(!gast){s.spZ=Math.max(s.spZ||0,17);if(s.bots&&Object.values(s.bots).length>1)Gd.starte(s,'laola')}E(s,'neujahr',{x:s.h.x,z:s.h.z})}
/* Eine Rakete an einem Zombie: hebt ihn hoch und platzt oben. T = Dauer, eid = wen */
export function rakete(s,e,T,wer,E_,f,halten){if(halten&&e.art!=='boss')e.starr=Math.max(e.starr||0,T+.1);s.mw.push({id:'zuend',rak:1,eid:e.id,T,t:T,f:f%7,x:e.x,z:e.z,r:2.3,n:9,H:0,E:E_,wer,boss:1,wun:1,qu:'',folg:e})}
export const text=(c,i)=>c===2990?[String(i)+'!',String(i)+'!']:NEUJAHR[i]||NEUJAHR[0];
/* Wo darf eine Rakete steigen? Nur unter freiem Himmel */
export function platz(s,x,z){for(let i=0;i<9;i++){const w=Math.random()*6.283,r=5+Math.random()*10,X=x+Math.sin(w)*r,Z=z+Math.cos(w)*r*.8;const q=K.raumVon(X,Z);if(q<0?K.SEE&&K.band(X)===K.SEE.e&&K.band(x)===K.SEE.e:K.RAUM[q].aussen&&K.band(X)===K.band(x))return[X,Z,q<0?-.5:0]}return null}
