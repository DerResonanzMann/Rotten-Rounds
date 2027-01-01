// Reaktive Tarnungen: Wie stark lebt der Mantel gerade? 0 ruhig, 1 voll. Jeder rechnet das fuer sich selbst und aus dem, was er von den anderen sieht
import{modus,s,zeit}from'./spiel.js?v=0a330d88';
const Z=new Map(),clamp=v=>Math.max(0,Math.min(1,v));
/* Zustand einer Figur: h Hitze durch Schuesse, k frischer Kill, l Nachladen, r Serie */
function stand(k,m){let q=Z.get(k);if(!q){if(Z.size>12)Z.clear();Z.set(k,q={t:zeit,n:0,ki:0,h:0,k:0,r:0,l:0})}const dt=Math.min(.25,Math.max(0,zeit-q.t));if(!dt)return q;q.t=zeit;const ich=k==='ich',n=ich?s.w?.n||0:m.f?.[0]??m.n??0,ki=ich?s.kills||0:m.tb?.[0]??m.kills??0,lad=ich?s.w?.lad>0:m.lad>0||m.f?.[10]>0;
 if(n>q.n)q.h=clamp(q.h+.10*Math.min(4,n-q.n));q.n=n;if(ki>q.ki){q.k=1;q.r=clamp(q.r+.09*Math.min(5,ki-q.ki))}q.ki=ki;q.h=Math.max(0,q.h-dt*.45);q.k=Math.max(0,q.k-dt*.8);q.r=Math.max(0,q.r-dt*.07);q.l=lad?clamp(q.l+dt*1.6):Math.max(0,q.l-dt*.7);const hp=ich?s.h.hp/s.h.max:(m.hp??1)/(m.max||1);q.a=clamp((1-hp)*1.3);return q}
/* Im Menue zeigt sie von allein, was sie kann */
export function wert(re,o){if(modus==='start'||!s?.h||s.lern)return .5+.5*Math.sin(zeit*1.7);let k='ich',m=null;if(!o.ich_){let b=1.7;for(const i in s.koop?.mit||{}){const q=s.koop.mit[i],d=Math.hypot(q.x-o.x,q.z-o.z);if(d<b){b=d;k=i;m=q}}if(!m&&Math.hypot(s.h.x-o.x,s.h.z-o.z)>1.7)return .2}const q=stand(k,m||{});return re===0?q.h:re===1?q.r:re===2?q.l:re===3?(q.a||0)*(.8+.2*Math.sin(zeit*7)):q.k}
/* voller, feiner, heller. Das Tempo bleibt gleich, sonst springt das Muster */
const T_=[0,0,0,0];export const kraft=(K,x)=>{T_[0]=Math.min(1,K[0]*(.55+.75*x));T_[1]=K[1];T_[2]=K[2];T_[3]=K[3]*(.55+.95*x);return T_};
