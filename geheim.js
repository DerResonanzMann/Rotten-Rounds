// Geheimnisse: auf jeder Zombie-Karte eine Folge von Raetseln mit Endboss. Der Gastgeber rechnet, die anderen bekommen den Stand mit der Sendung.
// s.gh = {n: Schritt (0 = noch zu, 99 = geloest), p: Orte, v: Fortschritt, z: Ziel}
import{E,spieler,spawn,ZBOSS}from'./logik.js?v=c5db04da';
import*as K from'./karte.js?v=c5db04da';
import*as Wa from'./waffen.js?v=c5db04da';
import{W}from'./sprache.js?v=c5db04da';
const hyp=Math.hypot;
// a: finde (Teile suchen), code (Reihenfolge), seelen (Zombies im Kreis), halten, opfer (Punkte), waffe (Overdrive), boss. r = Raum oder Raeume
export const GEH=[
 {n:['Die letzte Platte','The Last Record'],b:['brecher','DJ Grabesstimme','DJ Gravevoice'],s:[
  {a:'finde',r:[2,4,6],t:['Die Platte ist zerbrochen. Such die blau flackernden Stücke','The record is broken. Find the flickering blue pieces'],w:['Plattenstück','Record piece']},
  {a:'code',r:[1,3,5],t:['Schalte die Verstärker in dieser Reihenfolge ein','Switch on the amps in this order'],w:['Verstärker','Amp']},
  {a:'seelen',r:[0],t:['Die Platte will Tote. Erledige Zombies im blauen Kreis','The record wants the dead. Kill zombies inside the blue circle'],w:['Plattenspieler','Turntable']},
  {a:'halten',r:[0],t:['Lass den Titel bis zum Ende laufen. Bleib im Kreis','Let the track play to the end. Stay in the circle'],w:['Plattenspieler','Turntable']},
  {a:'boss',r:[0],t:['Dreh die Platte rückwärts. Danach gibt es kein Zurück','Play the record backwards. There is no way back after that'],w:['Rückwärts drehen','Play backwards']}]},
 {n:['Patient Null','Patient Zero'],b:['mutter','Patient Null','Patient Zero'],s:[
  {a:'finde',r:[3,7,10],t:['Drei Blutproben sind verschwunden. Such das blaue Flackern','Three blood samples are missing. Look for the blue flicker'],w:['Blutprobe','Blood sample']},
  {a:'halten',r:[5],t:['Die Zentrifuge läuft. Beschütz sie im Labor','The centrifuge is running. Protect it in the lab'],w:['Zentrifuge','Centrifuge']},
  {a:'opfer',r:[8],t:['Der Rettungswagen gibt das Gegenmittel nur gegen Punkte heraus','The ambulance only hands out the antidote for points'],w:['Gegenmittel','Antidote']},
  {a:'seelen',r:[4],t:['Teste es im OP: Erledige Zombies im blauen Kreis','Test it in the operating room: kill zombies inside the blue circle'],w:['OP-Tisch','Operating table']},
  {a:'boss',r:[4],t:['Weck Patient Null auf dem OP-Tisch','Wake Patient Zero on the operating table'],w:['Aufwecken','Wake up']}]},
 {n:['Projekt Nachtfalter','Project Night Moth'],b:['springer','Oberst Falter','Colonel Moth'],s:[
  {a:'finde',r:[2,4,8],t:['Drei Codekarten liegen noch auf dem Gelände. Such das blaue Flackern','Three key cards are still on site. Look for the blue flicker'],w:['Codekarte','Key card']},
  {a:'code',r:[3,6,7,1],t:['Gib die Freigabe an den Terminals in dieser Reihenfolge ein','Enter the clearance at the terminals in this order'],w:['Terminal','Terminal']},
  {a:'waffe',r:[5],t:['Das Schloss am Hangar gibt nur einer Waffe ab Overdrive-Stufe 2 nach','The hangar lock only yields to a gun with Overdrive level 2 or higher'],w:['Schloss sprengen','Break the lock']},
  {a:'halten',r:[5],t:['Der Käfig öffnet sich langsam. Bleib im Kreis','The cage opens slowly. Stay in the circle'],w:['Käfig','Cage']},
  {a:'boss',r:[5],t:['Lass den Nachtfalter frei','Release the Night Moth'],w:['Freilassen','Release']}]},
 {n:['Der letzte Zug','The Last Train'],b:['giftbauch','Der Schaffner','The Conductor'],s:[
  {a:'finde',r:[2,4,7],t:['Der Zug fährt nur mit drei alten Fahrkarten. Such das blaue Flackern','The train only runs with three old tickets. Look for the blue flicker'],w:['Fahrkarte','Ticket']},
  {a:'code',r:[6,3,1],t:['Stell die Weichen in dieser Reihenfolge','Set the switches in this order'],w:['Weiche','Rail switch']},
  {a:'seelen',r:[1],t:['Mach die Gleise frei: Erledige Zombies im blauen Kreis','Clear the tracks: kill zombies inside the blue circle'],w:['Gleis','Track']},
  {a:'halten',r:[0],t:['Der Zug fährt ein. Halt den Bahnsteig','The train is coming in. Hold the platform'],w:['Bahnsteig','Platform']},
  {a:'boss',r:[0],t:['Zieh die Notbremse','Pull the emergency brake'],w:['Notbremse ziehen','Pull the brake']}]},
 {n:['Alles muss raus','Everything Must Go'],b:['speier','Der Filialleiter','The Store Manager'],s:[
  {a:'finde',r:[2,5,7],t:['Drei goldene Gutscheine sind versteckt. Such das blaue Flackern','Three golden vouchers are hidden. Look for the blue flicker'],w:['Gutschein','Voucher']},
  {a:'opfer',r:[1],t:['Bezahl an der Kasse. Ihr könnt zusammenlegen','Pay at the checkout. You can chip in together'],w:['Kasse','Checkout']},
  {a:'code',r:[6,4,3],t:['Schalte die Sicherungen in dieser Reihenfolge ab','Switch off the fuses in this order'],w:['Sicherung','Fuse']},
  {a:'seelen',r:[3],t:['Füll das Kühlhaus: Erledige Zombies im blauen Kreis','Fill the cold store: kill zombies inside the blue circle'],w:['Kühlhaus','Cold store']},
  {a:'boss',r:[0],t:['Ruf den Filialleiter aus','Page the store manager'],w:['Ausrufen','Page him']}]},
 {n:['Der Ausbruch','The Breakout'],b:['brecher','Der Direktor','The Warden'],s:[
  {a:'finde',r:[1,4,6],t:['Der Generalschlüssel ist in drei Teile zerbrochen. Such das blaue Flackern','The master key broke into three parts. Look for the blue flicker'],w:['Schlüsselteil','Key part']},
  {a:'waffe',r:[7],t:['Schweiß ihn in der Werkstatt mit einer Waffe ab Overdrive-Stufe 2 zusammen','Weld it in the workshop with a gun of Overdrive level 2 or higher'],w:['Schweißen','Weld it']},
  {a:'code',r:[5,3,8],t:['Öffne die Schleusen in dieser Reihenfolge','Open the gates in this order'],w:['Schleuse','Gate']},
  {a:'halten',r:[2],t:['Der Alarm lockt alle an. Halt den Hof','The alarm attracts everyone. Hold the yard'],w:['Hof','Yard']},
  {a:'boss',r:[2],t:['Läute die Glocke für den Direktor','Ring the bell for the warden'],w:['Glocke läuten','Ring the bell']}]}];
export const HALT=4,KREIS=4.6,OPFER=1000,NR=20;
export const karte=s=>GEH[s.karte|0],schrittJetzt=s=>s.gh&&s.gh.n>0&&s.gh.n<99?karte(s)?.s[s.gh.n-1]:null;
const leute=s=>[...(s.unten?[]:[s.h]),...Object.values(s.koop?.mit||{}).filter(m=>!m.unten&&!m.geist)];
const echte=s=>1+Object.values(s.koop?.mit||{}).filter(m=>!m.bot).length;
// Ein freier Platz im Raum, moeglichst mit Luft ringsum und nicht direkt an einer Station
function platz(s,r,mitte){const R=K.RAUM[r];let b=null,g=-1e9;for(let v=0;v<60;v++){const x=R.x0+1.4+s.rnd()*(R.x1-R.x0-2.8),z=R.z0+1.4+s.rnd()*(R.z1-R.z0-2.8);if(!K.frei(s,x,z)||K.raumVon(x,z)!==r)continue;let luft=0;for(let i=0;i<8;i++)if(K.frei(s,x+Math.sin(i*.785)*1.3,z+Math.cos(i*.785)*1.3))luft++;const st=Math.min(4,...K.STATION.map(q=>hyp(q.x-x,q.z-z))),w=luft+Math.min(3,st)*1.5-(mitte?hyp(x-(R.x0+R.x1)/2,z-(R.z0+R.z1)/2)*.35:0)+(luft<3?-20:0);if(w>g){g=w;b={x,z}}}
 return b||{x:(R.x0+R.x1)/2,z:(R.z0+R.z1)/2}}
function beginne(s,n){const G=s.gh,S=karte(s).s[n-1];G.n=n;G.v=0;G.p=S.r.map(r=>{const q=platz(s,r,S.a!=='finde'&&S.a!=='code');return{x:+q.x.toFixed(1),z:+q.z.toFixed(1),r,f:0}});const e=echte(s);G.z=S.a==='seelen'?14+6*e:S.a==='halten'?35:S.a==='opfer'?3+2*e:S.a==='boss'?1:S.r.length;E(s,'gehSchritt',{n})}
// Was kann man an Punkt i tun? '' = nichts
export function verb(s,i){const S=schrittJetzt(s),q=s.gh?.p[i];if(!q||q.f>=1)return'';switch(S.a){case'finde':return'nimm';case'code':return'hebel';case'opfer':return'opfer';case'waffe':return'waffe';case'boss':return s.gh.v||s.boss||s.z.boss?'':'ruf'}return''}
// Pruefung beim Druecker selbst, bevor es zum Gastgeber geht: Geld und Waffe kennt nur er
export function darf(s,i){const v=verb(s,i);if(!v)return false;if(v==='opfer'){if(s.geld<OPFER){E(s,'zuTeuer',{});return false}s.geld-=OPFER}if(v==='waffe'&&!(Wa.aktiv(s).up>=2)){E(s,'fehlt',{a:'zgeh'});return false}return true}
export function druecke(s,i){const G=s.gh,S=schrittJetzt(s),v=verb(s,i);if(!v)return;const q=G.p[i];
 if(v==='nimm'){q.f=1;G.v++}else if(v==='hebel'){if(i===G.v){q.f=1;G.v++}else{for(const o of G.p)o.f=0;G.v=0;E(s,'gehFalsch',{x:q.x,z:q.z});for(let k=0;k<4;k++)Wa.zNeu(s,'zombie');return}}else if(v==='opfer'||v==='waffe')G.v++;
 else if(v==='ruf'){G.v=1;q.f=.5;const b=karte(s).b,B=ZBOSS[b[0]],r=Math.max(10,s.z.runde);s.bossArt=b[0];s.warte=2.4;const e=s.boss=spawn(s,'boss',q.x,q.z);e.r=B.r*1.1;e.hp=e.max=Math.round(Wa.zHP(r)*30*2.1*B.hp*(1+.75*(spieler(s)-1)));E(s,'gehBoss',{});E(s,'boss',{x:q.x,z:q.z});return}
 E(s,'gehPunkt',{x:q.x,z:q.z,n:G.v});if(G.v>=G.z)weiter(s)}
function weiter(s){const G=s.gh;if(G.n>=karte(s).s.length){G.n=99;G.p=[];E(s,'gehSieg',{});return}beginne(s,G.n+1)}
export function tot(s,e){const S=schrittJetzt(s),q=s.gh?.p[0];if(S?.a==='seelen'&&q&&e.art!=='boss'&&hyp(e.x-q.x,e.z-q.z)<KREIS+.5){s.gh.v++;E(s,'gehSeele',{x:e.x,z:e.z,x1:q.x,z1:q.z});if(s.gh.v>=s.gh.z)weiter(s)}}
export function schritt(s,dt){if(!karte(s)||s.lern)return;const G=s.gh??={n:0,p:[],v:0,z:0,t:0};if(s.koop?.rolle==='gast')return;
 if(G.n===0){if(s.z.strom&&s.z.runde>1&&(G.t+=dt)>6)beginne(s,1);return}const S=schrittJetzt(s);if(!S)return;
 if(S.a==='halten'){const q=G.p[0],da=leute(s).some(m=>!m.bot&&hyp(m.x-q.x,m.z-q.z)<HALT);if(da){G.v+=dt;s.z.rest=Math.max(s.z.rest,1);if((G.t-=dt)<=0&&s.g.length<16+4*echte(s)&&s.z.feld){G.t=1.1/(1+.25*(echte(s)-1));Wa.zNeu(s,s.rnd()<.15?'zkrabb':'zombie')}}else G.v=Math.max(0,G.v-dt*.5);if(G.v>=G.z)weiter(s)}
 // Der Boss ist erst da, dann weg: geschafft
 if(S.a==='boss'&&G.v===1&&!s.boss)weiter(s)}
export const packe=s=>s.gh?[s.gh.n,+s.gh.v.toFixed(1),s.gh.z,s.gh.p.map(q=>[q.x,q.z,q.r,q.f])]:0;
export function entpacke(s,o){if(!Array.isArray(o))return;const z=(v,a,b)=>Math.max(a,Math.min(b,+v||0)),G=s.gh??={n:0,p:[],v:0,z:0,t:0},n=z(o[0],0,99)|0,neu=n!==G.n,v0=G.v;G.v=z(o[1],0,999);G.z=z(o[2],0,999);G.p=(Array.isArray(o[3])?o[3]:[]).slice(0,6).map(q=>({x:z(q?.[0],-99,99),z:z(q?.[1],-99,99),r:z(q?.[2],0,40)|0,f:z(q?.[3],0,1)}));
 const S0=schrittJetzt(s);if(neu){const alt=G.n;G.n=n;if(alt||n===1)E(s,n===99?'gehSieg':'gehSchritt',{n})}else if(S0&&S0.a!=='halten'&&G.v>v0)E(s,S0.a==='boss'?'gehBoss':'gehPunkt',{x:s.h.x,z:s.h.z,n:G.v})}
export const bossDa=s=>schrittJetzt(s)?.a==='boss'&&s.gh.v===1;
export const titel=s=>W(...karte(s).n),was=s=>W(...schrittJetzt(s).w);
export function text(s,kurz){const G=s.gh,S=schrittJetzt(s);if(!S)return'';const R=r=>K.RAUM[r]?.name||'?',offen=G.p.filter(q=>q.f<1).map(q=>R(q.r)),t=W(...S.t);
 if(kurz){const r=R(G.p[0]?.r);if(S.a==='finde')return W('Such das blaue Flackern: ','Find the blue flicker: ')+offen.join(', ');if(S.a==='code')return G.p.map((q,i)=>i<G.v?'✓ '+R(q.r):R(q.r)).join(' → ');if(S.a==='seelen')return W('Zombies im blauen Kreis erledigen: ','Kill zombies in the blue circle: ')+r;if(S.a==='halten')return W('Im Kreis bleiben: ','Stay in the circle: ')+r;if(S.a==='opfer')return W('Punkte einzahlen: ','Pay in points: ')+r;if(S.a==='waffe')return W('Waffe ab Stufe 2 benutzen: ','Use a level 2 gun: ')+r;if(!G.v)return W('Boss rufen: ','Summon the boss: ')+r}
 if(S.a==='finde')return`${t}: ${offen.join(', ')}.`;if(S.a==='code')return`${t}: ${G.p.map((q,i)=>i<G.v?'✓ '+R(q.r):R(q.r)).join(' → ')}.`;
 if(S.a==='boss'&&G.v)return W(`Besieg ${karte(s).b[1].replace(/^Der /,'den ')}!`,`Defeat ${karte(s).b[2]}!`);return`${t} (${R(G.p[0]?.r)}).`}
