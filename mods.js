// Overdrive: Waffen bis Stufe 5 verstaerken und mit bis zu zwei Munitions-Mods laden. Jede Mod loest beim Treffer aus und muss sich danach erholen.
import{E,schaden}from'./logik.js?v=a44b9da7';
import*as Wa from'./waffen.js?v=a44b9da7';
const hyp=Math.hypot;
export const VPREIS=[2500,5000,9000,15000,25000],VMAX=5,VF=[1,2.1,3.4,5,7,9.5],MPREIS=3000;
export const STUFE=[['Standard','Standard'],['Blaupause','Blueprint'],['Amethyst','Amethyst'],['Säure','Acid'],['Magma','Magma'],['Supernova','Supernova']],SFARBE=['#ffffff','#4fd2ff','#b36bff','#9dff3c','#ff7a2a','#ffd84a'];
export const MODS={eis:{n:['Eis','Ice'],t:['Friert alle in der Nähe ein','Freezes everyone nearby'],f:'#8fe6ff',cd:14},feuer:{n:['Feuer','Fire'],t:['Zündet Zombies an','Sets zombies on fire'],f:'#ffa02e',cd:9},napalm:{n:['Napalm','Napalm'],t:['Brennender Boden, 7 Sekunden','Burning ground for 7 seconds'],f:'#ff4a24',cd:16},blitz:{n:['Blitz','Lightning'],t:['Springt auf sieben Gegner über','Jumps to seven enemies'],f:'#ffe45a',cd:11},hirn:{n:['Hirnfäule','Brain Rot'],t:['Zombies kämpfen für dich','Zombies fight for you'],f:'#ff7ad8',cd:18},chemie:{n:['Chemie','Toxic'],t:['Giftwolke, die bremst','Toxic cloud that slows'],f:'#9dff3c',cd:14}};
export const MK=Object.keys(MODS);
export const code=w=>(w?.mods||[]).reduce((a,m,i)=>a+(MK.indexOf(m)+1)*(i?10:1),0),ausCode=n=>[n%10,Math.floor(n/10)].map(i=>MK[i-1]).filter(Boolean);
export const vPreis=w=>VPREIS[w.up]??0;
export function verstaerke(s){const w=Wa.aktiv(s),p=vPreis(w);if(w.up>=VMAX)return false;if(s.geld<p){E(s,'zuTeuer',{});return false}s.geld-=p;w.up++;Wa.vorrat(w);s.w.lad=0;E(s,'gekauft',{x:s.h.x,z:s.h.z,art_:'verst',id:w.id,up:w.up});return true}
export function modKauf(s,m){const w=Wa.aktiv(s);w.mods??=[];if(w.mods.includes(m))return false;if(s.geld<MPREIS){E(s,'zuTeuer',{});return false}s.geld-=MPREIS;if(w.mods.length>1)w.mods.shift();w.mods.push(m);(w.mc??={})[m]=0;E(s,'gekauft',{x:s.h.x,z:s.h.z,art_:'mod',id:m});return true}
export const bereit=(s,w,m)=>Math.max(0,Math.min(1,1-((w.mc?.[m]||0)-s.zeit)/MODS[m].cd));
// Ein eigener Treffer: eine bereite Mod loest aus
export function treff(s,w,e,wer='ich'){if(!w.mods?.length||s.art!=='zombie'||(w.mz_||0)>s.zeit)return;for(const m of w.mods)if((w.mc?.[m]||0)<=s.zeit){(w.mc??={})[m]=s.zeit+MODS[m].cd;w.mz_=s.zeit+1.3;if(wer==='ich'){const q=s.wunsch;q[2]??=0;q[3]??=0;q[4]=(q[4]||0)+1;q[5]=MK.indexOf(m);q[6]=+e.x.toFixed(1);q[7]=+e.z.toFixed(1)}wirk(s,m,e.x,e.z,wer,w.up);return}}
// wer: 'ich' rechnet Schaden, ein Bot-Objekt rechnet auf dessen Konto, 'fern' = nur Bild (der Schaden kommt vom Mitspieler). Einfrieren und Verwirren entscheidet, wer die Zombies fuehrt.
export function wirk(s,m,x,z,wer='fern',up=0){if(!MODS[m])return;const H=Wa.zHP(Math.max(1,s.z.runde))*(1+up*.12),host=s.koop?.rolle!=='gast',nah=r=>s.g.filter(e=>e.hp>0&&e.zust!=='steigt'&&hyp(e.x-x,e.z-z)<r+e.r);E(s,'mod',{id:m,x,z});
 if(m==='eis')for(const e of nah(3)){if(host&&e.art!=='boss'){e.starr=Math.max(e.starr||0,e.art==='zfett'?2:4);e.eis=4}hau(s,e,H*.35,wer)}
 if(m==='blitz'){let a={x,z};const da=new Set();for(let i=0;i<7;i++){let b=4.6,q=null;for(const e of s.g)if(e.hp>0&&!da.has(e.id)){const d=hyp(e.x-a.x,e.z-a.z);if(d<b){b=d;q=e}}if(!q)break;da.add(q.id);if(i)E(s,'blitz',{x0:a.x,z0:a.z,x1:q.x,z1:q.z,q:i});if(host&&q.art!=='boss')q.starr=Math.max(q.starr||0,.6);const p={x:q.x,z:q.z};hau(s,q,H*.95,wer);a=p}}
 if(m==='feuer')s.mw.push({id:m,x,z,r:2.4,t:3.2,n:.1,H:H*.17,wer,z_:nah(2.4)});
 if(m==='napalm')s.mw.push({id:m,x,z,r:2.7,t:7,n:.1,H:H*.13,wer});if(m==='chemie')s.mw.push({id:m,x,z,r:3.1,t:6,n:.1,H:H*.11,wer});
 if(m==='hirn'&&host){let n=0;for(const e of nah(3.2).sort((a,b)=>hyp(a.x-x,a.z-z)-hyp(b.x-x,b.z-z)))if(e.art!=='boss'&&e.art!=='zfett'&&n<3){n++;e.hirn=9}}
 if(s.mw.length>14)s.mw.shift()}
function hau(s,e,n,wer){if(wer==='fern'||e.hp<=0)return;if(e.art==='boss')n*=.12;const g=s.geld,p=s.punkte;s.stumm=1;if(wer==='ich')schaden(s,e,n,'mod');else{const hp=e.hp;schaden(s,e,n,'koop');s.geld=g;s.punkte=p;if(e.hp<=0&&hp>0){wer.geld+=50;wer.kills++}}s.stumm=0}
export function schritt(s,dt){const host=s.koop?.rolle!=='gast';for(const q of s.mw){q.t-=dt;if((q.n-=dt)<0){q.n=.5;const l=q.z_?q.z_.filter(e=>e.hp>0):s.g.filter(e=>e.hp>0&&hyp(e.x-q.x,e.z-q.z)<q.r+e.r*.5);for(const e of l){if(host&&q.id==='chemie'&&e.art!=='boss')e.starr=Math.max(e.starr||0,.24);if(q.id!=='chemie')e.brennt=.6;hau(s,e,q.H,q.wer)}}}s.mw=s.mw.filter(q=>q.t>0);
 for(const e of s.g){if(e.eis>0)e.eis-=dt;if(e.brennt>0)e.brennt-=dt;if(e.hirn>0&&host&&(e.hirn-=dt)<=0&&e.hp>0){s.stumm=1;schaden(s,e,1e5,'mod');s.stumm=0}}}
// Verwirrte Zombies suchen sich den naechsten anderen Zombie
export function opfer(s,e){let b=12,q=null;for(const g of s.g)if(g!==e&&g.hp>0&&!(g.hirn>0)&&g.zust==='komm'){const d=hyp(g.x-e.x,g.z-e.z);if(d<b){b=d;q=g}}return q?{x:q.x,z:q.z,vx:0,vz:0,obj:1,opfer:q}:null}
export function beiss(s,Z){hau(s,Z.opfer,Wa.zHP(Math.max(1,s.z.runde))*.55,'ich')}
