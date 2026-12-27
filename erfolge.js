// Erfolge: viele Ziele in Stufen, jede Stufe gibt Marken und Erfahrung. Gezaehlt wird in profil.st, erreichte Stufen stehen in profil.erf.
import{W,zahl,lang}from'./sprache.js?v=549e9e43';
const Z=n=>zahl(n),s_=(n,a,b)=>n===1?a:b,min=n=>n%3600?n/60+' min':n/3600+' h';
const LOHN=[10,20,35,60,100,160,250,400];
export const GRUPPE={zombie:['Zombies','Zombies'],waffe:['Waffen','Weapons'],hart:['Auf die harte Tour','The hard way'],team:['Ausrüstung und Team','Gear and team'],duell:['Duell','Duel'],mehr:['Allgemein','General']};
const w=(id,de,en)=>['k_'+id,'waffe',de[0],en[0],[50,250,1000,2500,5000,10000],n=>`${Z(n)} Zombies mit ${de[1]} erledigen`,n=>`Kill ${Z(n)} zombies with ${en[1]}`];
// [Zaehler, Gruppe, Name, Name englisch, Stufen, Text, Text englisch, Bonus auf die Belohnungsstufe]
const L=[
 ['zk','zombie','Zombiejäger','Zombie Hunter',[100,250,500,1000,2500,5000,10000,25000],n=>`${Z(n)} Zombies erledigen`,n=>`Kill ${Z(n)} zombies`],
 ['runde','zombie','Überlebender','Survivor',[5,10,15,20,25,30,40,50],n=>`Runde ${n} erreichen`,n=>`Reach round ${n}`],
 ['boss','zombie','Bossjäger','Boss Slayer',[1,5,15,30,60,100],n=>s_(n,'Einen Boss besiegen',`${n} Bosse besiegen`),n=>s_(n,'Beat a boss',`Beat ${n} bosses`)],
 ['g_zfett','zombie','Schwergewicht','Heavyweight',[5,25,100,250,500],n=>`${n} dicke Zombies umlegen`,n=>`Take down ${n} fat zombies`],
 ['g_zpanzer','zombie','Dosenöffner','Can Opener',[5,25,100,250],n=>`${n} gepanzerte Zombies erledigen`,n=>`Kill ${n} armored zombies`],
 ['g_zschrei','zombie','Ruhe da!','Quiet!',[3,15,50,150],n=>`${n} Schreier zum Schweigen bringen`,n=>`Silence ${n} screamers`],
 ['g_zknall','zombie','Entschärfer','Bomb Squad',[10,50,200,500],n=>`${n} Knaller erledigen`,n=>`Kill ${n} exploders`],
 ['g_zspuck','zombie','Mund zu','Shut It',[10,50,200,500],n=>`${n} Spucker erledigen`,n=>`Kill ${n} spitters`],
 ['serie','zombie','Unantastbar','Untouchable',[25,50,90,140],n=>`${n} Zombies ohne einen Treffer erledigen`,n=>`Kill ${n} zombies without being hit`,2],
 ['mission','zombie','Auf Mission','On a Mission',[5,25,75,150,300,500],n=>`${n} Missionen schaffen`,n=>`Complete ${n} missions`],
 ['karten','zombie','Weltenbummler','Globetrotter',[2,4,6],n=>`Auf ${n} Karten Runde 5 überstehen`,n=>`Survive round 5 on ${n} maps`,2],
 w('pistole',['Pistolero','Pistolen'],['Gunslinger','pistols']),w('mp',['Kugelhagel','Maschinenpistolen'],['Bullet Hose','submachine guns']),w('schrot',['Türöffner','Schrotflinten'],['Door Knocker','shotguns']),w('sturm',['Sturmtrupp','Sturmgewehren'],['Assault Team','assault rifles']),w('sniper',['Scharfes Auge','Scharfschützengewehren'],['Sharp Eye','marksman rifles']),w('mg',['Dauerfeuer','Maschinengewehren'],['Full Auto','machine guns']),w('spezial',['Laborratte','Spezialwaffen'],['Lab Rat','special weapons']),
 ['messer','waffe','Nahkämpfer','Up Close',[10,50,200,500,1000],n=>`${Z(n)} Zombies mit dem Messer erledigen`,n=>`Knife ${Z(n)} zombies`],
 ['gran','waffe','Sprengmeister','Demolition Expert',[10,50,150,400,1000],n=>`${Z(n)} Zombies wegsprengen`,n=>`Blow up ${Z(n)} zombies`],
 ['turm','waffe','Lass das Gerät machen','Let the Machine Do It',[25,100,300,1000],n=>`${Z(n)} Zombies mit Geschützen erledigen`,n=>`Kill ${Z(n)} zombies with turrets`],
 ['over','waffe','Overdrive','Overdrive',[5,25,75,200],n=>`Waffen ${n}-mal verstärken`,n=>`Upgrade weapons ${n} times`],
 ['voll5','waffe','Voll aufgedreht','Maxed Out',[1,5,15,40],n=>s_(n,'Eine Waffe auf Stufe 5 bringen',`${n} Waffen auf Stufe 5 bringen`),n=>s_(n,'Upgrade a gun to level 5',`Upgrade ${n} guns to level 5`),2],
 ['kiste','waffe','Glücksritter','Gambler',[10,50,150,400],n=>`Die Zufallskiste ${n}-mal öffnen`,n=>`Open the mystery box ${n} times`],
 ['pist','hart','Nur mit Pistole','Pistols Only',[5,10,25,50,100],n=>`${n} Runden überleben und nur Pistolen abfeuern`,n=>`Survive ${n} rounds firing only pistols`,2],
 ['nurmesser','hart','Kein Schuss','Not a Single Shot',[2,4,6,10,15],n=>`${n} Runden überleben, ohne einmal zu schießen`,n=>`Survive ${n} rounds without firing a shot`,2],
 ['heil','hart','Steh-auf-Verbot','Never Down',[5,10,15,20,30,40],n=>`${n} Runden überleben, ohne am Boden zu liegen`,n=>`Survive ${n} rounds without going down`,1],
 ['sauber','hart','Saubere Sache','Clean Work',[3,15,50,150,400],n=>`${n} Runden ohne einen Treffer abschließen`,n=>`Finish ${n} rounds without being hit`,1],
 ['ohneperk','hart','Nüchtern','Sober',[5,10,15,20,30],n=>`${n} Runden ohne Perk überleben`,n=>`Survive ${n} rounds without any perk`,1],
 ['einraum','hart','Stubenhocker','Homebody',[4,8,12,18,25],n=>`${n} Runden überleben, ohne eine Tür zu öffnen`,n=>`Survive ${n} rounds without opening a door`,2],
 ['allein','hart','Einzelgänger','Lone Wolf',[5,10,20,30,40],n=>`Allein ohne Bots ${n} Runden überleben`,n=>`Survive ${n} rounds alone without bots`,1],
 ['rett','team','Sanitäter','Medic',[1,10,50,150,400],n=>s_(n,'Einem Mitspieler aufhelfen',`${n}-mal Mitspielern aufhelfen`),n=>s_(n,'Revive a teammate',`Revive teammates ${n} times`)],
 ['party','team','Rudeltier','Pack Animal',[5,25,100,300,1000],n=>`${Z(n)} Runden mit echten Mitspielern überstehen`,n=>`Survive ${Z(n)} rounds with real players`],
 ['tuer','team','Hausmeister','Janitor',[5,25,100,300,1000],n=>`${Z(n)} Türen öffnen`,n=>`Open ${Z(n)} doors`],
 ['brett','team','Handwerker','Carpenter',[50,250,1000,3000],n=>`${Z(n)} Bretter annageln`,n=>`Nail up ${Z(n)} boards`],
 ['perk','team','Stammgast','Regular',[5,25,75,200,500],n=>`${n} Perks kaufen`,n=>`Buy ${n} perks`],
 ['alleperk','team','Volle Bar','Full Bar',[1,5,20],n=>s_(n,'Alle fünf Perks gleichzeitig haben',`${n}-mal alle fünf Perks gleichzeitig haben`),n=>s_(n,'Own all five perks at once',`Own all five perks at once ${n} times`),3],
 ['platte','team','Dickes Fell','Thick Skin',[5,25,100,300],n=>`${n} Panzerplatten kaufen`,n=>`Buy ${n} armor plates`],
 ['drop','team','Sammler','Collector',[10,50,200,600,1500],n=>`${Z(n)} Power-ups einsammeln`,n=>`Collect ${Z(n)} power-ups`],
 ['verd','team','Großverdiener','Big Earner',[1e4,5e4,2e5,5e5,1e6,5e6],n=>`Insgesamt ${Z(n)} Punkte verdienen`,n=>`Earn ${Z(n)} points in total`],
 ['duells','duell','Platzhirsch','Top Dog',[1,5,25,75,200],n=>s_(n,'Ein Duell gewinnen',`${n} Duelle gewinnen`),n=>s_(n,'Win a duel',`Win ${n} duels`)],
 ['pvpk','duell','Treffsicher','Dead Shot',[10,50,250,1000,3000],n=>`${Z(n)} Gegner im Duell ausschalten`,n=>`Take out ${Z(n)} opponents in duels`],
 ['makel','duell','Ohne Kratzer','Not a Scratch',[1,10,50,150],n=>s_(n,'Eine Duellrunde ohne Treffer gewinnen',`${n} Duellrunden ohne Treffer gewinnen`),n=>s_(n,'Win a duel round without being hit',`Win ${n} duel rounds without being hit`),1],
 ['zunull','duell','Zu null','Shutout',[1,5,20,50],n=>s_(n,'Ein Duell gewinnen, ohne einen Punkt abzugeben',`${n} Duelle gewinnen, ohne einen Punkt abzugeben`),n=>s_(n,'Win a duel without giving up a point',`Win ${n} duels without giving up a point`),2],
 ['ueber','mehr','Ausdauer','Endurance',[180,300,600,900,1200,1800],n=>`Im Endlosmodus ${min(n)} überleben`,n=>`Survive ${min(n)} in Endless`],
 ['kombo','mehr','Im Rausch','On a Roll',[25,50,100,200,400],n=>`Eine Kombo von ${n} schaffen`,n=>`Reach a combo of ${n}`],
 ['tours','mehr','Headliner','Headliner',[1,5,15,40],n=>s_(n,'Einen Club auf der Tour befreien',`${n}-mal einen Club auf der Tour befreien`),n=>s_(n,'Free a club on tour',`Free clubs on tour ${n} times`),1],
 ['spiele','mehr','Dauergast','Resident',[10,50,150,500,1000],n=>`${Z(n)} Partien spielen`,n=>`Play ${Z(n)} games`],
 ['sek','mehr','Nachtschwärmer','Night Owl',[3600,18000,72000,180000,360000],n=>`Insgesamt ${min(n)} spielen`,n=>`Play for ${min(n)} in total`],
 ['lv','mehr','Aufsteiger','Climber',[10,25,50,100,250,500,1000],n=>`Level ${Z(n)} erreichen`,n=>`Reach level ${Z(n)}`],
 ['pr','mehr','Prestigeträchtig','Prestigious',[1,2,3,5,10,20,30],n=>`Prestige ${n} erreichen`,n=>`Reach Prestige ${n}`,2]
].map(([k,g,de,en,st,t,te,plus=0])=>({k,g,de,en,st,t,te,plus}));
export const LISTE=L,GESAMT=L.reduce((a,e)=>a+e.st.length,0);
const ROEM=['I','II','III','IV','V','VI','VII','VIII'];
export const name=(e,i)=>W(e.de,e.en)+(e.st.length>1?' '+ROEM[i]:''),text=(e,i)=>(lang==='de'?e.t:e.te)(e.st[i]);
export const marken=(e,i)=>LOHN[Math.min(LOHN.length-1,i+e.plus)],xp=(e,i)=>marken(e,i)*10;
export const fertig=P=>L.reduce((a,e)=>a+(P.erf?.[e.k]||0),0);
// Neu erreichte Stufen eintragen und auszahlen. Liefert, was neu ist
export function pruefe(P){P.erf??={};const neu=[];for(const e of L){let i=P.erf[e.k]||0;const v=P.st[e.k]||0;while(i<e.st.length&&v>=e.st[i]){neu.push({e,i,m:marken(e,i),xp:xp(e,i)});P.marken+=marken(e,i);i++}P.erf[e.k]=i}return neu}
let gr='alle';
export function blatt(P,ziel){const X=e=>{const i=P.erf?.[e.k]||0,v=P.st[e.k]||0,voll=i>=e.st.length,j=Math.min(i,e.st.length-1);return{e,i,v,voll,j,f:voll?2:Math.min(1,v/e.st[j])}},l=L.map(X),n=fertig(P),knapp=l.filter(q=>!q.voll&&q.f>0).sort((a,b)=>b.f-a.f).slice(0,6);
 const wert=(e,v)=>e.k==='sek'||e.k==='ueber'?(v/60|0)+' min':Z(Math.floor(v)),zeile=({e,i,v,voll,j,f})=>`<div class="erz${voll?' fertig':''}"><b>${name(e,j)}</b><u>${voll?W('Geschafft','Done'):`+${marken(e,j)} ◆`}</u><small>${text(e,j)}</small><span class="xpz"><i style="width:${voll?100:(f*100).toFixed(1)}%"></i></span><em>${voll?wert(e,v):wert(e,Math.min(v,e.st[j]))+' / '+wert(e,e.st[j])}</em><p>${e.st.map((_,k)=>`<i class="${k<i?'an':''}"></i>`).join('')}</p></div>`;
 const alt=ziel.querySelector('.ergr')?.scrollLeft||0;
 ziel.innerHTML=`<div class="erkopf"><b>${n} / ${GESAMT}</b><small>${W('Stufen geschafft','tiers completed')}</small><span class="xpz"><i style="width:${(n/GESAMT*100).toFixed(1)}%"></i></span></div>${knapp.length?`<h3>${W('Fast geschafft','Almost there')}</h3><div class="wisch">${knapp.map(zeile).join('')}</div>`:''}<div class="wisch ergr">${[['alle',['Alle','All']],...Object.entries(GRUPPE)].map(([k,t])=>`<button data-g="${k}" aria-pressed="${k===gr}">${W(...t)}</button>`).join('')}</div><div class="erl">${l.filter(q=>gr==='alle'||q.e.g===gr).sort((a,b)=>a.voll-b.voll).map(zeile).join('')}</div>`;ziel.querySelector('.ergr').scrollLeft=alt;
 ziel.onclick=ev=>{const g=ev.target.closest('[data-g]')?.dataset.g;if(g){gr=g;blatt(P,ziel)}}}
