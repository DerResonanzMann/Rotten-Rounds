// Bloedsinn der Bots: Sie kommen bei echten Spielern vorbei und fuehren in kleinen Gruppen etwas auf. Laeuft nur beim Gastgeber.
// s.gd = {k:Nummer, u:Schluessel des Menschen, l:Bots, ph:'hin'|'los'|'ende', t}. Jede Nummer sagt, wo Bot i von n zum Zeitpunkt t steht und was er dabei tut.
import{E}from'./logik.js?v=a83d47a3';import*as K from'./karte.js?v=a83d47a3';import*as Wa from'./waffen.js?v=a83d47a3';
const hyp=Math.hypot,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
// Rueckgabe: [Winkel um den Menschen, Abstand, {hk hocken, li liegen, em Tanz 1 bis 3, w Blickrichtung dazu, dash}]. Winkel relativ zu seinem Blick beim Start
const reihe=(i,n,r=2.6,s=.95)=>{const x=(i-(n-1)/2)*s;return[Math.atan2(x,r),hyp(x,r)]};
const NUMMER={
 kreis:{n:[2,7],d:8,f:(i,n,t)=>t<6?[i/n*TAU+t*1.5,2.1,{}]:[i/n*TAU+9,2.1,{em:2}]},
 laola:{n:[2,7],d:6.5,f:(i,n,t)=>{const[w,r]=reihe(i,n),p=(t*1.15-i*.16)%1.6;return[w,r,t>5?{em:2}:{hk:t>.4&&p>0&&p<.4?1:0}]}},
 tanz:{n:[1,7],d:7.5,f:(i,n,t)=>{const[w,r]=reihe(i,n);return[w,r+sin(t*2.1)*.25,{em:t<.3?0:t<2.6?3:t<5?1:2}]}},
 schlange:{n:[2,7],d:11,spur:1,f:(i,n,t)=>[0,0,{em:3}]},
 knie:{n:[1,7],d:5.6,f:(i,n,t)=>{const w=(i-(n-1)/2)*Math.min(.62,2.4/n);return[w,2.5,{li:t>.4&&t<2.2||t>2.9&&t<4.4?1:0}]}},
 gasse:{n:[2,6],d:7,f:(i,n,t)=>{const v=1.2+(i>>1)*1.15,x=i%2?1.05:-1.05;return[Math.atan2(x,v),hyp(x,v),{w:i%2?-Math.PI/2:Math.PI/2,quer:1,hk:t>3.4&&t<5?1:0,em:t>5.2?1:0}]}},
 mauer:{n:[2,5],d:5,f:(i,n,t)=>{const[w,r]=reihe(i,n,1.7,.8);return[w,r,t>4?{em:2}:{}]}},
 hock:{n:[1,7],d:5,f:(i,n,t)=>[i/n*TAU,1.7,{hk:t>.5&&t%.62<.31?1:0}]},
 statue:{n:[1,6],d:5.5,f:(i,n,t)=>[(i-(n-1)/2)*.7,2.4,t>4.7?{em:3}:{still:1}]},
 domino:{n:[2,7],d:6,f:(i,n,t)=>{const[w,r]=reihe(i,n,2.6,1.1);return[w,r,{li:t>.8+i*.32&&t<4.6?1:0,em:t>5?2:0}]}},
 schatten:{n:[1,2],d:9,folgt:1,f:(i,n,t)=>[Math.PI+(i?.5:0),1.15+i*.9,{affe:1}]},
 besuch:{n:[1,1],d:5,f:(i,n,t)=>[.5,1.9,{em:t>1&&t<2.4?2:0}]}};
const lebt=m=>m&&!m.unten&&!m.geist;
const mensch=(s,k)=>k==='ich'?s.h:s.koop?.mit?.[k],menschen=s=>[...(s.unten||s.geist?[]:['ich']),...Object.keys(s.koop?.mit||{}).filter(k=>!s.koop.mit[k].bot&&!/^bot/.test(k)&&lebt(s.koop.mit[k]))];
const gegner=(s,m,r)=>s.g.some(e=>e.hp>0&&!(e.hirn>0)&&hyp(e.x-m.x,e.z-m.z)<r);
const sagt=(s,m,k,u)=>E(s,'botSagt',{x:m.x,z:m.z,k,n:u==='ich'?'':mensch(s,u)?.name||''});
function los(s){const ruhig=!s.boss&&!s.auftrag&&!s.unten;if(!ruhig)return;const M=menschen(s);if(!M.length)return;
 /* Jeder Mensch kommt mal dran, der laengste Wartende zuerst */const w=s.gdW??={};M.sort((a,b)=>(w[a]||0)-(w[b]||0));const u=M.find(k=>!gegner(s,mensch(s,k),9));if(!u)return;const U=mensch(s,u),frei=Object.values(s.bots).filter(m=>lebt(m)&&m.l&&!m.pl&&!m.not_&&!m.sp_?.z&&!gegner(s,m,7)&&m.ziel?.art!=='hilfe'&&m.ziel?.art!=='kauf'&&hyp(m.x-U.x,m.z-U.z)<34).sort((a,b)=>hyp(a.x-U.x,a.z-U.z)-hyp(b.x-U.x,b.z-U.z));if(!frei.length)return;
 /* Allein kommt immer mal einer vorbei. Sind mehrere frei, meistens zusammen */const viele=frei.length>1&&s.rnd()<.68,n=viele?2+Math.floor(s.rnd()*(frei.length-1)):1,l=Object.keys(NUMMER).filter(k=>n>=NUMMER[k].n[0]&&k!==s.gdA&&(n>1?NUMMER[k].n[1]>1:1)),k=n===1&&s.rnd()<.45?'besuch':l[Math.floor(s.rnd()*l.length)];if(!k)return;
 s.gdA=k;w[u]=s.zeit+1;s.gd={k,u,l:frei.slice(0,Math.min(n,NUMMER[k].n[1])),ph:'hin',t:0,w:U.blick||0,spur:[]};return true}
export function starte(s,k,u='ich'){const l=Object.values(s.bots).filter(lebt).slice(0,NUMMER[k].n[1]);s.gd={k,u,l,ph:'hin',t:0,w:mensch(s,u).blick||0,spur:[]}}
export const NUMMERN=Object.keys(NUMMER);
export function takt(s,dt){const Z=s.z,p=Z&&Z.pause>0;/* Runde geschafft oder Boss erledigt: kurz jubeln */if(p&&!s.gdP||s.gdB&&!s.boss)for(const m of Object.values(s.bots))if(lebt(m)&&s.rnd()<.45){m.jub=1.2+s.rnd()*1.6;m.jubE=1+Math.floor(s.rnd()*3)}s.gdP=p;s.gdB=s.boss?1:0;
 let g=s.gd;if(!g){s.gdT=(s.gdT??22+s.rnd()*14)-dt;if(s.gdT<=0)s.gdT=los(s)?17+s.rnd()*19:1.5;return}
 const U=mensch(s,g.u);g.l=g.l.filter(m=>lebt(m)&&!m.not_&&Object.values(s.bots).includes(m)&&!gegner(s,m,4.5));if(!lebt(U)||g.u==='ich'&&(s.unten||s.geist)||!g.l.length||s.boss||s.auftrag&&g.ph==='hin'||gegner(s,U,4)){ende(s);return}
 g.t+=dt;const N=NUMMER[g.k];
 if(N.spur){const a=g.spur;if(!a.length||hyp(a[0][0]-U.x,a[0][1]-U.z)>.16)a.unshift([U.x,U.z]);if(a.length>90)a.pop()}
 if(g.ph==='hin'){if(!N.folgt&&hyp(U.vx||0,U.vz||0)<.5)g.w=U.blick||0;const da=g.l.filter(m=>hyp(m.x-U.x,m.z-U.z)<4.2&&Wa.sicht(s,m,U));if(da.length===g.l.length||g.t>8&&da.length>=N.n[0]){g.l=da;g.ph='los';g.t=0;if(N.spur){g.spur=[];for(let i=0;i<40;i++){const x=U.x-sin(g.w)*(i*.17+.2),z=U.z-cos(g.w)*(i*.17+.2);if(!K.frei(s,x,z,.3))break;g.spur.push([x,z])}}sagt(s,da[0],'gd_'+g.k,g.u)}else if(g.t>13)ende(s);return}
 /* Laeuft er weg, ist die Vorstellung vorbei. Bei Schlange und Schatten laufen sie mit */if(!N.spur&&!N.folgt&&!g.l.some(m=>hyp(m.x-U.x,m.z-U.z)<7)){ende(s);return}
 if(g.t>N.d){if(g.k!=='besuch'&&s.rnd()<.6)sagt(s,g.l[Math.floor(s.rnd()*g.l.length)],'gd_ende',g.u);ende(s)}}
export function ende(s){for(const m of s.gd?.l||[]){m.li=0;m.em=0;m.gh=0}s.gd=null}
export const meine=(s,m)=>s.gd&&s.gd.l.includes(m)?s.gd:null;
/* Platz dieses Bots gerade jetzt */
export function platz(s,m,g){const U=mensch(s,g.u),i=g.l.indexOf(m),n=g.l.length,N=NUMMER[g.k],T=g.ph==='los'?g.t:0;if(!U)return null;if(N.spur&&g.ph==='los'){const q=g.spur[Math.min(g.spur.length-1,4+i*5)];if(q)return{x:q[0],z:q[1],a:N.f(i,n,T)[2],U}}
 const[w,r,a]=N.f(i,n,T),W=(N.folgt?U.blick||0:g.w)+w;for(const f of[1,.75,.55]){const x=U.x+sin(W)*r*f,z=U.z+cos(W)*r*f;if(K.frei(s,x,z,.3)&&Wa.sicht(s,{x,z},U))return{x,z,a,U,g}}return{x:m.x,z:m.z,a,U,g}}
/* Direkt hinsteuern. Liefert [x,z,Blick] */
export function lenke(s,m,g){const p=platz(s,m,g);if(!p)return null;const dx=p.x-m.x,dz=p.z-m.z,d=hyp(dx,dz),a=g.ph==='los'?p.a:{},v=d<.12?0:Math.min(1,d*1.5);m.li=a.li&&d<1?1:0;m.gh=a.hk&&!m.li?1:0;m.em=a.em&&d<.5&&!m.li?a.em:0;if(a.affe&&g.u==='ich'){m.li=s.lieg?1:0}if(a.still&&d<.6||m.li)return[0,0,m.um??m.blick];
 return[dx/(d||1)*v,dz/(d||1)*v,a.quer?g.w+a.w:a.affe?p.U.blick||0:Math.atan2(p.U.x-m.x,p.U.z-m.z)]}
