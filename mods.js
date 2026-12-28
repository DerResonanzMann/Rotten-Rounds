// Overdrive: Waffen bis Stufe 5 verstaerken und mit bis zu zwei Munitions-Mods laden. Jede Mod loest beim Treffer aus und muss sich danach erholen.
import{E,schaden}from'./logik.js?v=fa88f42b';
import*as Wa from'./waffen.js?v=fa88f42b';
const hyp=Math.hypot;
export const VPREIS=[2500,5000,9000,15000,25000],VMAX=5,VF=[1,2.1,3.4,5,7,9.5],MPREIS=3000;
export const STUFE=[['Standard','Standard'],['Säure','Acid'],['Blaupause','Blueprint'],['Amethyst','Amethyst'],['Goldrausch','Gold Rush'],['Magma','Magma']],SFARBE=['#ffffff','#5dea4a','#3fa8ff','#b36bff','#ffd23c','#ff3b3b'];
export const MODS={eis:{n:['Eis','Ice'],t:['Friert alle in der Nähe ein','Freezes everyone nearby'],f:'#8fe6ff',cd:14},feuer:{n:['Feuer','Fire'],t:['Zündet Zombies an','Sets zombies on fire'],f:'#ffa02e',cd:9},napalm:{n:['Napalm','Napalm'],t:['Brennender Boden, 7 Sekunden','Burning ground for 7 seconds'],f:'#ff4a24',cd:16},blitz:{n:['Blitz','Lightning'],t:['Springt auf sieben Gegner über','Jumps to seven enemies'],f:'#ffe45a',cd:11},hirn:{n:['Hirnfäule','Brain Rot'],t:['Zombies kämpfen für dich','Zombies fight for you'],f:'#ff7ad8',cd:18},chemie:{n:['Chemie','Toxic'],t:['Giftwolke, die bremst','Toxic cloud that slows'],f:'#9dff3c',cd:14},
 schall:{n:['Schallwelle','Shockwave'],t:['Schleudert alle weg und betäubt','Throws everyone back and stuns'],f:'#5aa8ff',cd:10},loch:{n:['Schwarzes Loch','Black Hole'],t:['Saugt Zombies zusammen','Pulls zombies together'],f:'#a070ff',cd:17},blut:{n:['Blutdurst','Bloodlust'],t:['Schadet ihnen, heilt dich','Hurts them, heals you'],f:'#ff3b52',cd:12},
 // Fusionen: entstehen, wenn beide Teile (aus) in derselben Waffe landen. Belegen nur einen Platz.
 thermo:{aus:['eis','feuer'],n:['Thermoschock','Thermal Shock'],t:['Friert ein, dann knallt es','Freezes, then blows up'],f:'#ffc7a0',cd:15},frost:{aus:['eis','blitz'],n:['Eisgewitter','Ice Storm'],t:['Blitze und ein Schneesturm','Lightning and a blizzard'],f:'#b8f4ff',cd:16},gas:{aus:['feuer','chemie'],n:['Sprenggas','Blast Gas'],t:['Die Giftwolke geht hoch','The toxic cloud explodes'],f:'#d8ff3a',cd:15},plasma:{aus:['napalm','blitz'],n:['Plasma','Plasma'],t:['Der Boden brennt und blitzt','Ground burns and zaps'],f:'#ff9af0',cd:18},schlund:{aus:['napalm','loch'],n:['Höllenschlund','Hell Maw'],t:['Zieht alle ins Feuer','Pulls everyone into the fire'],f:'#ff5a1a',cd:20},bass:{aus:['schall','blitz'],n:['Bassgewitter','Bass Thunder'],t:['Zwei Druckwellen mit Blitzen','Two shockwaves with lightning'],f:'#7ad0ff',cd:13},seuche:{aus:['hirn','chemie'],n:['Seuche','Plague'],t:['Verwirrte tragen Gift herum','Confused ones carry poison'],f:'#c8ff8a',cd:19},kult:{aus:['hirn','blut'],n:['Blutkult','Blood Cult'],t:['Diener kämpfen, du heilst','Servants fight, you heal'],f:'#ff5aa0',cd:19}};
export const MK=Object.keys(MODS),BASIS=MK.filter(k=>!MODS[k].aus),FUSION=MK.filter(k=>MODS[k].aus);
export const fusion=(a,b)=>FUSION.find(k=>MODS[k].aus.includes(a)&&MODS[k].aus.includes(b)&&a!==b);
// Was steckt danach in der Waffe, wenn m dazukommt? Eine Fusion bleibt immer, nur die Extra-Mod wird ersetzt
export function danach(mods,m){const l=mods||[],p=l.find(k=>fusion(k,m)),F=l.find(k=>MODS[k].aus);if(l.includes(m))return null;
 if(p&&!F)return{mods:[fusion(p,m),...l.filter(k=>k!==p)],neu:fusion(p,m)};if(F)return MODS[F].aus.includes(m)?null:{mods:[F,m],neu:m,weg:l.find(k=>k!==F)};
 return l.length>1?{mods:[l[1],m],neu:m,weg:l[0]}:{mods:[...l,m],neu:m}}
export const code=w=>(w?.mods||[]).reduce((a,m,i)=>a+(MK.indexOf(m)+1)*(i?32:1),0),ausCode=n=>[n%32,Math.floor(n/32)].map(i=>MK[i-1]).filter(Boolean);
export const vPreis=w=>VPREIS[w.up]??0;
export function verstaerke(s){const w=Wa.aktiv(s),p=vPreis(w);if(w.up>=VMAX)return false;if(s.geld<p){E(s,'zuTeuer',{});return false}s.geld-=p;w.up++;Wa.vorrat(w);s.w.lad=0;E(s,'gekauft',{x:s.h.x,z:s.h.z,art_:'verst',id:w.id,up:w.up});return true}
export function modKauf(s,m){const w=Wa.aktiv(s);const d=danach(w.mods??=[],m);if(!d||MODS[m].aus)return false;if(s.geld<MPREIS){E(s,'zuTeuer',{});return false}s.geld-=MPREIS;w.mods=d.mods;(w.mc??={})[d.neu]=0;E(s,'gekauft',{x:s.h.x,z:s.h.z,art_:'mod',id:d.neu,fus:d.neu!==m?1:0});if(d.neu!==m)E(s,'erf',{k:'mo_'+m});return true}
export const bereit=(s,w,m)=>Math.max(0,Math.min(1,1-((w.mc?.[m]||0)-s.zeit)/MODS[m].cd));
// Ein eigener Treffer: eine bereite Mod loest aus
export function treff(s,w,e,wer='ich'){if(!w.mods?.length||s.art!=='zombie'||(w.mz_||0)>s.zeit)return;for(const m of w.mods)if((w.mc?.[m]||0)<=s.zeit){(w.mc??={})[m]=s.zeit+MODS[m].cd;w.mz_=s.zeit+1.3;if(wer==='ich'){const q=s.wunsch;q[2]??=0;q[3]??=0;q[4]=(q[4]||0)+1;q[5]=MK.indexOf(m);q[6]=+e.x.toFixed(1);q[7]=+e.z.toFixed(1)}wirk(s,m,e.x,e.z,wer,w.up);return}}
// wer: 'ich' rechnet Schaden, ein Bot-Objekt rechnet auf dessen Konto, 'fern' = nur Bild (der Schaden kommt vom Mitspieler). Einfrieren und Verwirren entscheidet, wer die Zombies fuehrt.
export function wirk(s,m,x,z,wer='fern',up=0){if(!MODS[m])return;const H=Wa.zHP(Math.max(1,s.z.runde))*(1+up*.12),host=s.koop?.rolle!=='gast',nah=r=>s.g.filter(e=>e.hp>0&&e.zust!=='steigt'&&hyp(e.x-x,e.z-z)<r+e.r);const F=MODS[m].aus;E(s,'mod',{id:m,x,z,ich:wer==='ich'?1:0});if(F)for(const k of F)wirk(s,k,x,z,wer,up);
 const lege=q=>s.mw.push({x,z,n:.1,wer,...q});
 if(m==='eis')for(const e of nah(3)){if(host&&e.art!=='boss'){e.starr=Math.max(e.starr||0,e.art==='zfett'?2:4);e.eis=4}hau(s,e,H*.35,wer)}
 if(m==='blitz'){let a={x,z};const da=new Set();for(let i=0;i<7;i++){let b=4.6,q=null;for(const e of s.g)if(e.hp>0&&!da.has(e.id)){const d=hyp(e.x-a.x,e.z-a.z);if(d<b){b=d;q=e}}if(!q)break;da.add(q.id);if(i)E(s,'blitz',{x0:a.x,z0:a.z,x1:q.x,z1:q.z,q:i});if(host&&q.art!=='boss')q.starr=Math.max(q.starr||0,.6);const p={x:q.x,z:q.z};hau(s,q,H*.95,wer);a=p}}
 if(m==='feuer')s.mw.push({id:m,x,z,r:2.4,t:3.2,n:.1,H:H*.17,wer,z_:nah(2.4)});
 if(m==='napalm')s.mw.push({id:m,x,z,r:2.7,t:7,n:.1,H:H*.13,wer});if(m==='chemie')s.mw.push({id:m,x,z,r:3.1,t:6,n:.1,H:H*.11,wer});
 if(m==='schall'||m==='bass')welle(s,x,z,H*.4,wer,host);
 if(m==='loch')lege({id:m,r:4.6,t:2.6,H:0,E:H*.45});
 if(m==='blut'){for(const e of nah(2.8))hau(s,e,H*.5,wer);if(wer==='ich'&&!s.unten)s.h.hp=Math.min(s.h.max,s.h.hp+1);else if(wer!=='fern'&&wer!=='ich')wer.hp=Math.min(wer.max,wer.hp+1)}
 if(m==='thermo')lege({id:'zuend',r:3.3,t:1.1,H:0,E:H*.85});if(m==='gas')lege({id:'zuend',r:3.7,t:2.4,H:0,E:H*.95});if(m==='bass')lege({id:'zuend',r:0,t:.55,H:0,W:H*.4});
 if(m==='frost')lege({id:'sturm',r:3.4,t:5,H:H*.08});if(m==='plasma')lege({id:'plasma',r:3.6,t:6,H:0,B:H*.4});if(m==='kult'&&wer==='ich'&&!s.unten)s.h.hp=Math.min(s.h.max,s.h.hp+1);
 if(m==='seuche'){let n=0;for(const e of nah(3.4))if(e.art!=='boss'&&n<3){n++;lege({id:'chemie',r:1.9,t:8,H:H*.08,folg:e})}}
 if(m==='hirn'&&host){let n=0;for(const e of nah(3.2).sort((a,b)=>hyp(a.x-x,a.z-z)-hyp(b.x-x,b.z-z)))if(e.art!=='boss'&&e.art!=='zfett'&&n<3){n++;e.hirn=9}}
 while(s.mw.length>18)s.mw.shift()}
function welle(s,x,z,n,wer,host){E(s,'schallw',{x,z});for(const e of s.g){const d=hyp(e.x-x,e.z-z);if(e.hp<=0||e.zust==='steigt'||d>4.4+e.r)continue;if(host&&e.art!=='boss'){const k=(e.art==='zfett'?4:9.5)/Math.max(.3,d);e.vx+=(e.x-x)*k;e.vz+=(e.z-z)*k;e.starr=Math.max(e.starr||0,1.2)}hau(s,e,n,wer)}}
function hau(s,e,n,wer){if(wer==='fern'||e.hp<=0)return;if(e.art==='boss')n*=.12;const g=s.geld,p=s.punkte;s.stumm=1;if(wer==='ich')schaden(s,e,n,'mod');else{const hp=e.hp;schaden(s,e,n,'koop');s.geld=g;s.punkte=p;if(e.hp<=0&&hp>0){wer.geld+=50;wer.kills++}}s.stumm=0}
export function schritt(s,dt){const host=s.koop?.rolle!=='gast';for(const q of s.mw){q.t-=dt;if(q.folg){if(q.folg.hp>0){q.x=q.folg.x;q.z=q.folg.z}else q.folg=null}
 if(q.id==='loch'&&host)for(const e of s.g)if(e.hp>0&&e.art!=='boss'&&e.zust==='komm'){const x=q.x-e.x,z=q.z-e.z,d=hyp(x,z);if(d<q.r&&d>.35){const k=dt*(e.art==='zfett'?20:46)/d;e.vx+=x*k;e.vz+=z*k;e.starr=Math.max(e.starr||0,.12)}}
 if(q.t<=0&&q.E){E(s,'modKnall',{x:q.x,z:q.z,r:q.r,id:q.id});for(const e of[...s.g])if(e.hp>0&&hyp(e.x-q.x,e.z-q.z)<q.r+e.r)hau(s,e,q.E,q.wer)}if(q.t<=0&&q.W)welle(s,q.x,q.z,q.W,q.wer,host);
 if(q.t<=0||q.id==='zuend'||q.id==='loch')continue;
 if((q.n-=dt)<0){q.n=.5;if(q.B){const l=s.g.filter(e=>e.hp>0&&hyp(e.x-q.x,e.z-q.z)<q.r+1);for(const e of l.sort(()=>s.rnd()-.5).slice(0,2)){E(s,'blitz',{x0:q.x,z0:q.z,x1:e.x,z1:e.z,q:1});if(host&&e.art!=='boss')e.starr=Math.max(e.starr||0,.35);hau(s,e,q.B,q.wer)}continue}const l=q.z_?q.z_.filter(e=>e.hp>0):s.g.filter(e=>e.hp>0&&hyp(e.x-q.x,e.z-q.z)<q.r+e.r*.5);for(const e of l){if(host&&(q.id==='chemie'||q.id==='sturm')&&e.art!=='boss')e.starr=Math.max(e.starr||0,.24);if(q.id==='sturm')e.eis=.7;else if(q.id!=='chemie')e.brennt=.6;hau(s,e,q.H,q.wer)}}}s.mw=s.mw.filter(q=>q.t>0);
 for(const e of s.g){if(e.eis>0)e.eis-=dt;if(e.brennt>0)e.brennt-=dt;if(e.hirn>0&&host&&(e.hirn-=dt)<=0&&e.hp>0){s.stumm=1;schaden(s,e,1e5,'mod');s.stumm=0}}}
// Verwirrte Zombies suchen sich den naechsten anderen Zombie
export function opfer(s,e){let b=12,q=null;for(const g of s.g)if(g!==e&&g.hp>0&&!(g.hirn>0)&&g.zust==='komm'){const d=hyp(g.x-e.x,g.z-e.z);if(d<b){b=d;q=g}}return q?{x:q.x,z:q.z,vx:0,vz:0,obj:1,opfer:q}:null}
export function beiss(s,Z){hau(s,Z.opfer,Wa.zHP(Math.max(1,s.z.runde))*.55,'ich')}
