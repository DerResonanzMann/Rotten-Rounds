// An einer Tuer die anderen fragen: "Kauf du sie" oder "Teilen wir die Kosten". Regeln fuer Menschen (ueber das Netz) und Bots (rechnet der Gastgeber).
// s.ta = eigene Anfrage {nr, i Tuer, t 0 kaufen 1 teilen, bis, mit}, s.tj = eigene Antwort [wer, nr, ja]. Beides reist mit der Sendung, bezahlt wird erst, wenn der Partner feststeht
import*as K from'./karte.js?v=a46f581a';import*as Wa from'./waffen.js?v=a46f581a';import{E}from'./logik.js?v=a46f581a';
const hyp=Math.hypot,ich=s=>s.ichId||'host',ib=m=>!!m&&(m.bot||/ \(BOT\)$/.test(m.name||'')),/* beim Gast traegt der Bot kein Kennzeichen, nur den Namen */lebt=m=>m&&!m.unten&&!m.geist;
export const haelfte=i=>Math.ceil(K.TUER[i].preis/20)*10;
const andere=s=>Object.entries(s.koop?.mit||{});
// Gibt es hier etwas zu fragen? Liefert die Nummer der Tuer oder -1
export const kann=s=>{const q=s.nah;return s.art==='zombie'&&(!s.lern||s.bots)&&q?.art==='tuer'&&!s.unten&&!s.geist&&(!q.e||s.z.strom)&&!K.offen(s,q.i)&&andere(s).some(([,m])=>lebt(m))?q.i:-1};
export const laeuft=s=>!!s.ta&&!s.ta.fertig&&s.zeit<s.ta.bis;
export function frage(s,t){const i=kann(s);if(i<0||laeuft(s))return false;if(t&&s.geld<haelfte(i)){E(s,'zuTeuer',{});return false}s.ta={nr:(s.taN=(s.taN||0)+1),i,t,bis:s.zeit+14,mit:''};/* Solange die Antwort aussteht oder jemand unterwegs ist, kauft man die Tuer nicht selbst (waffen.js kaufe) */s.tw={i,name:'',wer:'',bis:s.zeit+4};E(s,'bitteRaus',{i,t});return true}
// Legt zusammen, bis einer von ihnen den Preis hat. Liefert den, der zahlt
function lege(da,p){const b=da.find(m=>m.geld>=p);if(b)return b;if(!da.length||da.reduce((a,m)=>a+m.geld,0)<p)return null;const z=da[0];for(const m of[...da.slice(1)].sort((a,b)=>b.geld-a.geld)){const n=Math.min(m.geld,p-z.geld);if(n<=0)break;m.geld-=n;z.geld+=n}return z}
const auf=(s,i)=>{s.wunsch[0]|=1<<i;Wa.oeffne(s,i);E(s,'erf',{k:'tuer'})};
export const sende=s=>({...(s.ta&&s.zeit<s.ta.bis+4?{ta:[s.ta.nr,s.ta.i,s.ta.t,s.ta.mit]}:{}),...(s.tj?{tj:s.tj}:{})});
export function schritt(s){if(s.art!=='zombie'||!s.koop)return;const me=ich(s),A=s.ta;{const w=s.tw;if(w&&(K.offen(s,w.i)||s.zeit>w.bis||w.wer&&(!lebt(s.koop.mit[w.wer])||s.bots?.[w.wer]&&!s.bots[w.wer].bitte&&s.zeit>w.bis-13)))s.tw=null}
 // Meine Anfrage: Wer hat geantwortet?
 if(A&&!A.fertig){const l=andere(s).filter(([,m])=>m.tj&&m.tj[0]===me&&m.tj[1]===A.nr),ja=l.find(([,m])=>m.tj[2]);
  if(ja&&A.t){const p=haelfte(A.i);A.fertig=1;if(!K.offen(s,A.i)&&s.geld>=p){s.geld-=p;A.mit=ja[0];A.bis=s.zeit;auf(s,A.i);E(s,'bitteJa',{t:1,name:ja[1].name,p})}else E(s,'zuTeuer',{})}
  else if(ja){A.fertig=1;A.bis=s.zeit;s.tw={i:A.i,name:ja[1].name,wer:ja[0],bis:s.zeit+14};E(s,'bitteJa',{t:0,name:ja[1].name,p:K.TUER[A.i].preis})}
  else if(K.offen(s,A.i))A.fertig=1;
  else if(s.zeit>=A.bis||l.length&&andere(s).every(([,m])=>ib(m)||!lebt(m)||l.some(q=>q[1]===m))&&(!andere(s).some(([,m])=>ib(m)&&lebt(m))||l.some(q=>ib(q[1])))){A.fertig=1;A.bis=Math.min(A.bis,s.zeit);const b=l.find(([,m])=>ib(m));s.tw=null;E(s,'bitteNein',{t:A.t,name:(b||l[0])?.[1].name||'',geld:b?b[1].geld|0:-1})}}
 // Anfragen der anderen an mich
 s.taG??={};for(const[k,m]of andere(s)){if(ib(m)||!m.ta)continue;const[nr,i,t,mit]=m.ta,q=s.taG[k]??={nr:0};if(!K.TUER[i])continue;
  if(nr>q.nr){q.nr=nr;q.z=0;if(!K.offen(s,i)&&!s.unten&&!s.geist){const p=t?haelfte(i):K.TUER[i].preis;if(s.geld<p){s.tj=[k,nr,0];E(s,'bitteArm',{t,name:m.name,p})}else s.frage={i,name:m.name,bitte:1,t,p,bis:s.zeit+11,fn:ja=>{if(ja&&!t){if(K.offen(s,i)||s.geld<p){s.tj=[k,nr,0];return}s.geld-=p;auf(s,i)}s.tj=[k,nr,ja?1:0]}}}else s.tj=[k,nr,0]}
  if(t&&mit===me&&nr===q.nr&&!q.z&&s.tj?.[0]===k&&s.tj[1]===nr&&s.tj[2]){q.z=1;const p=haelfte(i);s.geld=Math.max(0,s.geld-p);E(s,'bitteJa',{t:1,name:m.name,p})}}
 // Bots antworten: Der Gastgeber rechnet sie. Sind noch Menschen da, lassen sie denen den Vortritt
 if(s.koop.rolle==='gast'||!s.bots)return;const l=[...(A&&!A.fertig?[[me,[A.nr,A.i,A.t],s.h]]:[]),...andere(s).filter(([,m])=>!ib(m)&&m.ta).map(([k,m])=>[k,m.ta,m])];s.taB??={};
 for(const[k,[nr,i,t],m]of l){const q=s.taB[k]??={nr:0,ab:0};if(!K.TUER[i])continue;if(nr>q.nr){q.nr=nr;q.w=1;q.ab=s.zeit+(andere(s).some(([o,p])=>o!==k&&!ib(p)&&lebt(p))?4:1.1)}
  /* Haben alle Menschen schon geantwortet, muessen die Bots nicht mehr warten */if(q.w&&q.ab-s.zeit>.9&&[[me,s.h,s.tj],...andere(s).map(([o,p])=>[o,p,p.tj])].every(([o,p,j])=>o===k||ib(p)||p!==s.h&&!lebt(p)||p===s.h&&(s.unten||s.geist)||j&&j[0]===k&&j[1]===nr))q.ab=s.zeit+.8;if(q.w&&s.zeit>=q.ab){q.w=0;if(K.offen(s,i))continue;const p=t?haelfte(i):K.TUER[i].preis,da=Object.values(s.bots).filter(lebt);if(!da.length)continue;const nah_=(a,z)=>hyp(a.x-K.TUER[i].x,a.z-K.TUER[i].z)-hyp(z.x-K.TUER[i].x,z.z-K.TUER[i].z),kann_=lege(da.sort(nah_),p)||da.filter(b=>b.geld>=p).sort((a,b)=>hyp(a.x-K.TUER[i].x,a.z-K.TUER[i].z)-hyp(b.x-K.TUER[i].x,b.z-K.TUER[i].z))[0];
   if(!kann_){const r=da.sort((a,b)=>b.geld-a.geld)[0];r.tj=[k,nr,0];/* Zu wenig Punkte: Ab jetzt sparen alle Bots auf diese Tuer */s.spar={i,t:t&&k===me?1:0,bis:s.zeit+150};E(s,'botSagt',{x:r.x,z:r.z,k:'spar'})}else{s.spar=null;E(s,'botSagt',{x:kann_.x,z:kann_.z,k:'tuerja'});kann_.tj=[k,nr,1];if(t){const T=K.TUER[i];kann_.kommt={x:m.x+(m.x-T.x)*.5||m.x,z:m.z+(m.z-T.z)*.5||m.z,i,bis:s.zeit+9};kann_.zT=0;kann_.ziel=null}if(!t){kann_.bitte={i,p,bis:s.zeit+13};kann_.zT=0;kann_.ziel=null;(s.tuerJa??={})[i]=s.zeit+60}}}}
 // Gespart: Sobald es zusammen reicht, wird gekauft. Beim Teilen fragt der Bot vorher noch einmal nach
 {const P=s.spar;if(P){const da=Object.values(s.bots).filter(lebt),p=P.t?haelfte(P.i):K.TUER[P.i].preis;if(K.offen(s,P.i)||s.zeit>P.bis||!da.length)s.spar=null;else if(!laeuft(s)&&!(P.t&&(s.frage||s.geld<p))){const b=lege(da,p);if(b){s.spar=null;if(!P.t){b.bitte={i:P.i,p,bis:s.zeit+13};b.zT=0;b.ziel=null;(s.tuerJa??={})[P.i]=s.zeit+60;E(s,'botSagt',{x:b.x,z:b.z,k:'tuerja'})}else s.frage={i:P.i,name:b.name,bitte:1,t:1,p,bis:s.zeit+12,fn:ja=>{if(!ja||K.offen(s,P.i)||s.geld<p||b.geld<p)return;s.geld-=p;b.geld-=p;auf(s,P.i);E(s,'bitteJa',{t:1,name:b.name,p})}}}}}}
 // Geteilt: Der Bot zahlt, sobald sein Partner ihn als Partner nennt
 for(const[b,m]of Object.entries(s.bots)){if(m.tj?.[2]&&!m.tj[3]){const[k,nr]=m.tj,T=k===me?A&&[A.nr,A.i,A.t,A.mit]:s.koop.mit[k]?.ta;if(T&&T[0]===nr&&T[2]&&T[3]===b){m.tj[3]=1;m.geld=Math.max(0,m.geld-haelfte(T[1]))}}
  // Kommt der Bot nicht rechtzeitig hin, kauft er von da, wo er ist
  if(m.bitte){const B=m.bitte;if(K.offen(s,B.i))m.bitte=null;else if(!lebt(m)||m.geld<B.p)m.bitte=null;else if(s.zeit>B.bis){m.bitte=null;m.geld-=B.p;Wa.oeffne(s,B.i)}}}}
