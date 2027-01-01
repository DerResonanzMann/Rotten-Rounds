// Fahrbare Wagen: Bild und Ton. Regeln in wagen.js
import*as Wg from'./wagen.js?v=0a330d88';import*as K_ from'./karte.js?v=0a330d88';import*as Pad from'./pad.js?v=0a330d88';
import{K,S,TP,W,gesagt,kx,kz,modus,s,sag,setz_wackel,wackel,zeit,zuf}from'./spiel.js?v=0a330d88';import{fern}from'./garderobe.js?v=0a330d88';
import{fahrBau}from'./waffenbild.js?v=0a330d88';import{schein}from'./raumbild.js?v=0a330d88';import{flach,funken,rauch}from'./effekte.js?v=0a330d88';import{fetzen,imBild}from'./koerper.js?v=0a330d88';
const M=[];let nr='',mt=0;
const weg=()=>{for(const m of M){S.remove(m);m.geometry.dispose();m.material.dispose()}M.length=0;nr=''};
export function wagenBild(dt){const an=!!s?.wg&&modus!=='start';if(!an){if(M.length)weg();return}if(nr!==K_.NR||M.length!==s.wg.length){weg();nr=K_.NR;for(const q of s.wg)M.push(fahrBau(Wg.TYP[q.typ].id))}
 const h=s.h,ich=s.fa?.art==='wagen'?s.fa.n:-1;let laut=0;s.wg.forEach((q,i)=>{const m=M[i],o=m.o_??={w:q.w,n:0,r:0};m.visible=!(q.tot>0)&&Math.hypot(q.x-kx,q.z-kz)<42&&imBild(q.x,q.z,3.4);
  if(q.tot>0){if(q.tot>33&&Math.hypot(q.x-kx,q.z-kz)<25&&Math.random()<dt*14)rauch(q.x+zuf(-.6,.6),.5,q.z+zuf(-.6,.6),1,1.3,[.12,.11,.10],1.8);return}
  const v=q.v,F=Wg.fahrer(s,i);const dw=Math.atan2(Math.sin(q.w-o.w),Math.cos(q.w-o.w))/Math.max(dt,.004);o.w=q.w;const be=(v-(o.v||0))/Math.max(dt,.004);o.v=v;o.n+=(Math.max(-.09,Math.min(.09,-dw*v*.0035))-o.n)*Math.min(1,dt*7);o.b=(o.b||0)+(Math.max(-.06,Math.min(.06,be*.004))-(o.b||0))*Math.min(1,dt*5);
  const y=(q.hu>0?Math.sin(q.hu/.25*Math.PI)*.22:0)+(F?Math.sin(zeit*38+i)*.006:0)+Math.min(1,Math.abs(v)/9)*Math.sin(zeit*17+i*2)*.018;m.position.set(q.x,y,q.z);m.rotation.set(-o.b,q.w,o.n,'YXZ');if(!m.visible)return;
  const s_=Math.sin(q.w),c=Math.cos(q.w);flach(3,q.x,q.z,1.35,2.5,[0,0,0],.5,0,q.w);
  if(F){schein(q.x+s_*4.2,q.z+c*4.2,3.6,[1.5,1.3,.9],.75);schein(q.x+s_*8,q.z+c*8,4.8,[1.3,1.15,.8],.5)}else if(i!==ich&&Math.hypot(q.x-h.x,q.z-h.z)<14)schein(q.x,q.z,2.6,[.3,1.3,1.7],.22+.1*Math.sin(zeit*3));
  if(Math.abs(v)>3&&Math.random()<dt*Math.abs(v)*1.6)TP.neu(q.x-s_*1.9+zuf(-.7,.7),.15,q.z-c*1.9+zuf(-.7,.7),-s_*v*.12,zuf(.4,1),-c*v*.12,.7,[.26,.24,.21],zuf(.3,.6),2,-.1,1.6);
  if(q.dri&&Math.random()<dt*26)rauch(q.x-s_*1.3+zuf(-.8,.8),.15,q.z-c*1.3+zuf(-.8,.8),1,.9,[.5,.5,.52],.9);
  const p=q.hp/Wg.voll(q);if(p<.5&&Math.random()<dt*(p<.25?16:6))rauch(q.x+s_*1.4,1.1,q.z+c*1.4,1,.8,p<.25?[.14,.12,.11]:[.4,.4,.42],1.3);if(p<.25&&Math.random()<dt*12)TP.neu(q.x+s_*1.4+zuf(-.3,.3),1,q.z+c*1.4+zuf(-.3,.3),0,zuf(1,2),0,.45,[2,.7,.12],zuf(.14,.3),1,-.6);
  if(F){const l=(i===ich?1:.7*fern(q))*(.11+.010*Math.abs(v));if(l>laut){laut=l;mt_v=Math.abs(v)}}});
 if(laut>.02&&(mt-=dt)<0&&modus==='spiel'){mt=.075;K('tuer',{laut:laut,rate:1.5+mt_v*.13,min:.04})}}
let mt_v=0;
export function wagenEreignis(e){const k=e.k,f=fern(e);if(k==='ein'){K('tuer',{laut:.7,rate:1.2});K('stromAn',{laut:.45,rate:.7});delete gesagt.wg;sag('wg',e.mit?W('Du fährst mit. Schieß, so viel du willst.','You ride along. Shoot as much as you like.'):W('Zieh in die Richtung, in die du fahren willst. Zombies überfahren geht auch.','Push in the direction you want to drive. Running over zombies works too.'),4)}
 if(k==='aus')K('tuer',{laut:.6,rate:1});
 if(k==='treff'){const n=Math.min(1,e.n/12);K(Math.random()<.5?'zg':'schlag',{laut:(.25+.5*n)*f,rate:zuf(.8,1.2),min:.05});fetzen(e.x,.8,e.z,0,0,e.gr?10:5,.8);if(f>.9){setz_wackel(Math.max(wackel,(e.gr?.5:.10)+.10*n));Pad.rumms(e.gr?.8:.3,e.gr?220:70)}}
 if(k==='wand'){K('schlag',{laut:Math.min(1,.25+e.n*.06)*f,rate:.7});funken(e.x,.7,e.z,[1.6,1,.4],8,5);setz_wackel(Math.max(wackel,Math.min(.6,e.n*.045)));Pad.rumms(.6,160)}
 if(k==='huepf'){K('schlag',{laut:.3*f,rate:1.3});setz_wackel(Math.max(wackel,.12))}
 if(k==='kratz'){K('hit',{laut:.35*f,rate:.7,min:.1})}}
