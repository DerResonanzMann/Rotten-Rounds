// Sturmflut auf der Sturmfeste: ab Runde 4 laeuft in jeder vierten Runde der Keller voll. Reine Rechnung, Bild und Ton in spiel.js.
// s.z.fl = Sekunden seit dem Alarm (null = keine Flut). Der Gastgeber zaehlt, Gaeste bekommen die Zeit (netz.js: fl). Jedes Geraet rechnet Luft und Schaden der eigenen Figur
import*as K from'./karte.js?v=a46f581a';import{E,verletzt}from'./logik.js?v=a46f581a';
export const WARN=15,STEIG=24,HALT=32,FALL=16,GANZ=WARN+STEIG+HALT+FALL,HOCH=1.75,KOPF=1.36,LUFT=11,LOHN=500;
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),weich=u=>u*u*(3-2*u);
export const ist=s=>!!K.SEE&&s.art==='zombie'&&!s.pv;
/* Wasserstand ueber dem Kellerboden */
export const stand=s=>{const t=s.z?.fl;if(t==null||t<WARN)return 0;const u=t-WARN;return HOCH*(u<STEIG?weich(u/STEIG):u<STEIG+HALT?1:weich(clamp(1-(u-STEIG-HALT)/FALL,0,1)))};
/* Staerke des Sturms oben, 0 bis 1 */
export const sturm=s=>{const t=s.z?.fl;return t==null?0:clamp(Math.min(t/WARN,(GANZ-t)/FALL),0,1)};
/* Wie tief steht jemand im Wasser? Auf der Treppe wird es nach oben hin flacher */
export const tief=(s,m)=>{const w=stand(s);if(!w||K.band(m.x)>=K.SEE.e&&K.hoehe(m.x,m.z)>=K.ET.h[K.SEE.e]-.05)return 0;return Math.max(0,K.ET.h[0]+w-K.hoehe(m.x,m.z))};
export const bremse=(s,m)=>{const d=tief(s,m);return d<.15?1:1-.48*Math.min(1,(d-.15)/1)};
/* Alarm oder Wasser: Jetzt gehoert keiner in den Keller */
export const gefahr=s=>s.z?.fl!=null&&s.z.fl<WARN+STEIG+HALT+FALL*.6;
export const SPRUCH=[['Raus hier, das Wasser kommt!','Out of here, the water is coming!'],['Alle nach oben!','Everybody upstairs!'],['Ich kann nicht schwimmen!','I can’t swim!'],['Meine Schuhe! Die waren neu!','My shoes! They were new!'],['Der Keller läuft voll, los!','The basement is flooding, go!'],['Rette sich, wer kann!','Every man for himself!'],['Nasse Füße hatte ich heute noch nicht.','Wet feet, just what I needed.']];
export function takt(s,dt){if(!ist(s)){if(s.z&&s.z.fl!=null)s.z.fl=null;return}const Z=s.z,gast=s.koop?.rolle==='gast',alt=Z.fl;
 if(gast)Z.fl=s.koop.mit?.host?.fl??null;else{if(Z.fl==null&&Z.runde>=4&&Z.runde%4===0&&Z.flR!==Z.runde&&!(Z.pause>0)){Z.flR=Z.runde;Z.fl=0}else if(Z.fl!=null&&(Z.fl+=dt)>=GANZ)Z.fl=null}
 const h=s.h;if(Z.fl!=null){for(const[t,k]of[[.01,'alarm'],[WARN,'steigt'],[WARN+STEIG,'voll'],[WARN+STEIG+HALT,'faellt']])if((alt??-1)<t&&Z.fl>=t&&Z.fl<t+4)E(s,'flut',{k,x:h.x,z:h.z});
  if(!gast&&s.bots&&(s.flS=(s.flS||0)-dt)<0){s.flS=2.2+s.rnd()*2.5;const l=Object.values(s.bots).filter(m=>!m.unten&&!m.geist&&K.band(m.x)<K.SEE.e);if(l.length&&gefahr(s)){const m=l[Math.floor(s.rnd()*l.length)];m.sb=[(m.sb?.[0]||0)+1,2992,Math.floor(s.rnd()*SPRUCH.length),'',0,'']}}}
 else if(alt!=null&&alt>GANZ-6){s.geld+=LOHN;s.punkte+=LOHN;E(s,'flut',{k:'vorbei',x:h.x,z:h.z})}
 /* Luft: reicht unter Wasser elf Sekunden, danach tut es weh */
 const d=s.unten||s.geist||s.fa?0:tief(s,h);s.wat=d;if(d>KOPF){s.luft=(s.luft??LUFT)-dt;if(s.luft<=0){s.luft=1.7;s.luW=1;const p=h.schutz;h.schutz=0;verletzt(s,h.x,h.z);if(h.schutz<p)h.schutz=p;E(s,'luftweg',{x:h.x,z:h.z})}}else{s.luW=0;if(s.luft!=null&&(s.luft+=dt*4)>=LUFT)s.luft=null}}
/* Wohin ein Bot fluechtet: in den naechsten trockenen Raum am oberen Ende einer Treppe */
export function hoch(s,m){let b=1e9,g=null;const e=K.SEE.e;for(const t of K.TUER){const A=K.RAUM[t.a],B=K.RAUM[t.b];if(!A||!B||!(A.treppe||B.treppe))continue;const r=A.treppe?B:A;if(r.e!==e||r.treppe)continue;const v=K.ET.dx[e]-K.ET.dx[K.RAUM[K.raumVon(m.x,m.z)]?.e||0],d=Math.hypot(t.x-m.x-v,t.z-m.z);if(d<b){b=d;g=[r,t]}}if(!g)return null;const[r,t]=g,cx=(r.x0+r.x1)/2,cz=(r.z0+r.z1)/2,l=Math.hypot(cx-t.x,cz-t.z)||1,i=(m.id||0)%3-1,[x,z]=K.nahe(s,t.x+(cx-t.x)/l*(4+i),t.z+(cz-t.z)/l*(4+i),{x:cx,z:cz});return{art:'ecke',x,z,t:.8,flut:1}}
