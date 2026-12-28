// Erfolge: viele Ziele in Stufen, jede Stufe gibt Marken und Erfahrung. Gezaehlt wird in profil.st, erreichte Stufen stehen in profil.erf.
import{W,zahl,lang}from'./sprache.js?v=a0926e6d';import{WAFFE,WL,PERK,DROP}from'./waffen.js?v=a0926e6d';import{KARTEN,EVO,HELDEN,AUFTRAG}from'./logik.js?v=a0926e6d';import{MODS}from'./mods.js?v=a0926e6d';import*as K from'./karte.js?v=a0926e6d';import*as Tag from'./tag.js?v=a0926e6d';import{GEH}from'./geheim.js?v=a0926e6d';
const Z=n=>zahl(n),s_=(n,a,b)=>n===1?a:b,min=n=>n%3600?n/60+' min':n/3600+' h';
const LOHN=[10,20,35,60,100,160,250,400];
export const GRUPPE={zombie:['Zombies','Zombies'],waffe:['Waffen','Weapons'],meister:['Waffenmeister','Weapon mastery'],karte:['Karten','Maps'],mis:['Missionen','Missions'],geh:['Geheimnisse','Secrets'],kraft:['Fähigkeiten','Abilities'],team:['Ausrüstung und Team','Gear and team'],hart:['Harte Tour','The hard way'],duell:['Duell','Duel'],mehr:['Allgemein','General']};
const w=(id,de,en)=>['k_'+id,'waffe',de[0],en[0],[50,250,1000,2500,5000,10000],n=>`${Z(n)} Zombies mit ${de[1]} erledigen`,n=>`Kill ${Z(n)} zombies with ${en[1]}`];
// [Zaehler, Gruppe, Name, Name englisch, Stufen, Text, Text englisch, Bonus auf die Belohnungsstufe]
const MISS=['zhalten','zschutz','zrepa','zgen','zsammel','zjagd','zliefer','zsperr','zboeller','zmesser','zbrett','zsauber','zlauf','zkarre','kdoppel','kalle','kteil','kschwer','kkreis','kkette','amps','halten','kurier'];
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
,
 // ---- ab hier: eigener Erfolg fuer jede Waffe, jeden Boss, jede Karte, jede Mission, jede Faehigkeit …
 ['g_zombie','zombie','Fließband','Assembly Line',[100,500,2000,8000],n=>`${Z(n)} gewöhnliche Zombies erledigen`,n=>`Kill ${Z(n)} regular zombies`],
 ['g_zkrabb','zombie','Bodenkontrolle','Ground Control',[10,50,250,1000],n=>`${Z(n)} Krabbler erledigen`,n=>`Kill ${Z(n)} crawlers`],
 ...[['brecher','Brecher','Crusher'],['springer','Springer','Leaper'],['mutter','Brüterin','Broodmother'],['speier','Speier','Spitter'],['giftbauch','Giftbauch','Toxic Belly']].map(([k,a,b])=>['b_'+k,'zombie','Boss: '+a,'Boss: '+b,[1,5,20],n=>s_(n,`${a} besiegen`,`${a} ${n}-mal besiegen`),n=>s_(n,`Beat the ${b}`,`Beat the ${b} ${n} times`),1]),
 ...[['techno','Der Türsteher','The Bouncer'],['dnb','Das Bassmonster','The Bass Beast'],['electro','Der Disco-Titan','The Disco Titan'],['rap','Big Boss','Big Boss']].map(([k,a,b])=>['b_'+k,'mehr','Boss: '+a,'Boss: '+b,[1,5,20],n=>`${a}: ${n}-mal besiegen`,n=>`${b}: beat ${n} times`,1]),
 ...WL.map(id=>['kw_'+id,'meister',()=>'Meister: '+WAFFE[id].name,()=>'Master: '+WAFFE[id].name,[25,100,500,1500,5000],n=>`${Z(n)} Zombies mit dieser Waffe erledigen: ${WAFFE[id].name}`,n=>`Kill ${Z(n)} zombies with the ${WAFFE[id].name}`]),
 ...K.ZK.flatMap((q,i)=>[['kr_'+i,'karte',()=>q.name,()=>q.name,[5,10,20,30],n=>`Runde ${n} auf ${q.name} überleben`,n=>`Survive round ${n} on ${q.name}`,1],['kk_'+i,'karte',()=>q.name+': Aufräumer',()=>q.name+': Cleaner',[100,500,2000,10000],n=>`${Z(n)} Zombies auf ${q.name} erledigen`,n=>`Kill ${Z(n)} zombies on ${q.name}`]]),
 ...K.AK_.flatMap((q,i)=>[...(q.irr?[]:[['ke_'+i,'karte',()=>q.name+': Endlos',()=>q.name+': Endless',[180,480,900],n=>`${min(n)} im Endlosmodus auf ${q.name} überleben`,n=>`Survive ${min(n)} in Endless on ${q.name}`]]),['kd_'+i,'duell',()=>q.name+': Hausrecht',()=>q.name+': House Rules',[1,10,50],n=>s_(n,`Ein Duell auf ${q.name} gewinnen`,`${n} Duelle auf ${q.name} gewinnen`),n=>s_(n,`Win a duel on ${q.name}`,`Win ${n} duels on ${q.name}`)]]),
 ...Object.keys(PERK).map(k=>['p_'+k,'team',()=>'Perk: '+PERK[k].name,()=>'Perk: '+PERK[k].name,[1,10,50,150],n=>`${PERK[k].name} ${n}-mal kaufen`,n=>`Buy ${PERK[k].name} ${n} times`]),
 ...Object.keys(DROP).map(k=>['pu_'+k,'team',()=>'Power-up: '+DROP[k][0],()=>'Power-up: '+DROP[k][0],[3,15,60,200],n=>`${DROP[k][0]} ${n}-mal einsammeln`,n=>`Collect ${DROP[k][0]} ${n} times`]),
 ...MISS.map(k=>['mi_'+k,'mis',()=>AUFTRAG[k][0].replace(/!$/,''),()=>AUFTRAG[k][0].replace(/!$/,''),[1,10,40],n=>`Diese Mission ${n}-mal schaffen`,n=>`Complete this mission ${n} ${s_(n,'time','times')}`]),
 ...Object.keys(MODS).map(k=>['mo_'+k,'waffe','Munition: '+MODS[k].n[0],'Ammo: '+MODS[k].n[1],[1,10,40],n=>`${MODS[k].n[0]} ${n}-mal in eine Waffe laden`,n=>`Load ${MODS[k].n[1]} into a gun ${n} ${s_(n,'time','times')}`]),
 ...Object.keys(KARTEN).map(k=>['f_'+k,'kraft',()=>KARTEN[k][0],()=>KARTEN[k][0],[1,10,40],n=>`${KARTEN[k][0]} ${n}-mal auf Stufe 5 bringen`,n=>`Max out ${KARTEN[k][0]} ${n} ${s_(n,'time','times')}`,1]),
 ...Object.keys(EVO).map(k=>['ev_'+k,'kraft',()=>'Verwandlung: '+EVO[k][1],()=>'Evolution: '+EVO[k][1],[1,5,20],n=>`${EVO[k][1]} ${n}-mal freischalten`,n=>`Unlock ${EVO[k][1]} ${n} ${s_(n,'time','times')}`,2]),
 ...[['pistole','Pistolenduell','Pistol Duel','Pistolen','pistols'],['mp','Aus der Hüfte','From the Hip','Maschinenpistolen','submachine guns'],['schrot','Auf Tuchfühlung','Close Quarters','Schrotflinten','shotguns'],['sturm','Sturm und Drang','Storm the Floor','Sturmgewehren','assault rifles'],['sniper','Ein Schuss genügt','One Shot','Scharfschützengewehren','marksman rifles'],['mg','Niederhalten','Suppression','Maschinengewehren','machine guns'],['spezial','Schweres Gerät','Heavy Gear','Spezialwaffen','special weapons']].map(([k,a,b,c,d])=>['pk_'+k,'duell',a,b,[5,25,100,400],n=>`${n} Gegner im Duell mit ${c} ausschalten`,n=>`Take out ${n} opponents in duels with ${d}`]),
 ...Object.keys(HELDEN).map(k=>['h_'+k,'mehr',()=>'Kämpfer: '+HELDEN[k].name,()=>'Fighter: '+HELDEN[k].name,[5,25,100],n=>`${n} Partien Endlos oder Tour mit ${HELDEN[k].name} spielen`,n=>`Play ${n} Endless or Tour games as ${HELDEN[k].name}`]),
 ['geheim','geh','Eingeweiht','In the Know',[1,3,10,25],n=>s_(n,'Das Geheimnis einer Zombie-Karte lösen',`${n} Geheimnisse lösen`),n=>s_(n,'Solve the secret of a zombie map',`Solve ${n} secrets`),3],
 ['ghalle','geh','Alles aufgedeckt','All Revealed',[2,4,6],n=>`Die Geheimnisse von ${n} verschiedenen Karten lösen`,n=>`Solve the secrets of ${n} different maps`,4],
 ...GEH.map((q,i)=>['gh_'+i,'geh',q.n[0],q.n[1],[1,5,15],n=>`Das Geheimnis auf ${K.ZK[i].name} ${n}-mal lösen`,n=>`Solve the secret on ${K.ZK[i].name} ${n} ${s_(n,'time','times')}`,3]),
 ['strom','team','Elektriker','Electrician',[1,10,50,150],n=>s_(n,'In Zombies den Strom einschalten',`${n}-mal in Zombies den Strom einschalten`),n=>s_(n,'Turn on the power in Zombies',`Turn on the power in Zombies ${n} times`)],
 ['tbau','team','Bauleiter','Site Manager',[3,20,80,250],n=>`${n} Geschütze aufstellen`,n=>`Place ${n} turrets`],
 ['mbau','team','Vorsicht, Stufe','Watch Your Step',[5,30,120,400],n=>`${n} Minen legen`,n=>`Place ${n} mines`],
 ['gwurf','waffe','Guter Arm','Good Arm',[10,75,300,1000],n=>`${Z(n)} Granaten werfen`,n=>`Throw ${Z(n)} grenades`],
 ['schuesse','waffe','Munitionsproblem','Trigger Happy',[1000,5000,25000,100000],n=>`${Z(n)} Schüsse abgeben`,n=>`Fire ${Z(n)} shots`],
 ['spr','mehr','Blitzschnell','Lightning Fast',[50,250,1000,5000],n=>`${Z(n)} Blitzsprünge machen`,n=>`Dash ${Z(n)} times`],
 ['ulti','kraft','Kurzschluss','Short Circuit',[1,10,50,200],n=>s_(n,'Die Überladung zünden',`Die Überladung ${n}-mal zünden`),n=>s_(n,'Trigger the Overload',`Trigger the Overload ${n} times`)],
 ['stuf','kraft','Hochgelevelt','Leveled Up',[5,10,20,30],n=>`In einer Partie ${n}-mal aufsteigen`,n=>`Level up ${n} times in one game`],
 ['splr','kraft','Splittergruppe','Splinter Group',[5,10,20,30],n=>`Mit Splittern und Upgrades Zombie-Runde ${n} überleben`,n=>`Survive zombie round ${n} with shards and upgrades on`],
 ['multi','zombie','Auf einen Streich','In One Go',[5,8,12,20],n=>`${n} Gegner auf einmal erledigen`,n=>`Take out ${n} enemies at once`,1],
 ['killr','zombie','Schlachtfest','Slaughterhouse',[50,150,300,600,1000],n=>`${Z(n)} Zombies in einer Partie erledigen`,n=>`Kill ${Z(n)} zombies in one game`],
 ['geldm','team','Sparfuchs','Penny Pincher',[5000,10000,25000,60000],n=>`${Z(n)} Punkte gleichzeitig besitzen`,n=>`Hold ${Z(n)} points at once`],
 ['ek','mehr','Tanzfläche geräumt','Dance Floor Cleared',[250,1000,5000,20000],n=>`${Z(n)} Gegner in Endlos und Tour erledigen`,n=>`Take out ${Z(n)} enemies in Endless and Tour`],
 ['tage','mehr','Stammkunde','Loyal Guest',[2,7,30,100],n=>`An ${n} verschiedenen Tagen spielen`,n=>`Play on ${n} different days`,1],
 ['stueck','mehr','Kleiderschrank','Wardrobe',[3,10,25,60],n=>`${n} Kleidungsstücke kaufen`,n=>`Buy ${n} pieces of clothing`],
 ['lackn','mehr','Sprühdose','Spray Can',[1,4,7,10],n=>s_(n,'Eine Waffenlackierung kaufen',`${n} Waffenlackierungen kaufen`),n=>s_(n,'Buy a gun skin',`Buy ${n} gun skins`)]
].map(([k,g,de,en,st,t,te,plus=0])=>({k,g,get de(){return typeof de==='string'?de:de()},get en(){return typeof en==='string'?en:en()},st,t,te,plus}));
export const LISTE=L,GESAMT=L.reduce((a,e)=>a+e.st.length,0);
const ROEM=['I','II','III','IV','V','VI','VII','VIII'];
export const name=(e,i)=>W(e.de,e.en)+(e.st.length>1?' '+ROEM[i]:''),text=(e,i)=>(lang==='de'?e.t(e.st[i]).replace(/(^| )1-mal/g,'$1einmal'):e.te(e.st[i]).replace(/\b1 times?\b/,'once'));
export const marken=(e,i)=>LOHN[Math.min(LOHN.length-1,i+e.plus)],xp=(e,i)=>marken(e,i)*10;
export const fertig=P=>L.reduce((a,e)=>a+(P.erf?.[e.k]||0),0);
// Neu erreichte Stufen eintragen und auszahlen. Liefert, was neu ist
export function pruefe(P){P.erf??={};const neu=[];for(const e of L){let i=P.erf[e.k]||0;const v=P.st[e.k]||0;while(i<e.st.length&&v>=e.st[i]){neu.push({e,i,m:marken(e,i),xp:xp(e,i)});P.marken+=marken(e,i);i++}P.erf[e.k]=i}return neu}
let gr='alle';
export function blatt(P,ziel){const X=e=>{const i=P.erf?.[e.k]||0,v=P.st[e.k]||0,voll=i>=e.st.length,j=Math.min(i,e.st.length-1);return{e,i,v,voll,j,f:voll?2:Math.min(1,v/e.st[j])}},l=L.map(X),n=fertig(P),knapp=l.filter(q=>!q.voll&&q.f>0).sort((a,b)=>b.f-a.f).slice(0,6);
 const wert=(e,v)=>e.k==='sek'||e.k==='ueber'||e.k.startsWith('ke_')?(v/60|0)+' min':Z(Math.floor(v)),zeile=({e,i,v,voll,j,f})=>`<div class="erz${voll?' fertig':''}"><b>${name(e,j)}</b><u>${voll?W('Geschafft','Done'):`+${marken(e,j)} ◆`}</u><small>${text(e,j)}</small><span class="xpz"><i style="width:${voll?100:(f*100).toFixed(1)}%"></i></span><em>${voll?wert(e,v):wert(e,Math.min(v,e.st[j]))+' / '+wert(e,e.st[j])}</em><p>${e.st.map((_,k)=>`<i class="${k<i?'an':''}"></i>`).join('')}</p></div>`;
 const alt=ziel.querySelector('.ergr')?.scrollLeft||0;
 ziel.innerHTML=Tag.html(P)+`<h3>${W('Erfolge','Achievements')}</h3><div class="erkopf"><b>${n} / ${GESAMT}</b><small>${W('Stufen aus','tiers from')} ${L.length} ${W('Erfolgen','achievements')}</small><span class="xpz"><i style="width:${(n/GESAMT*100).toFixed(1)}%"></i></span></div>${knapp.length?`<h3>${W('Fast geschafft','Almost there')}</h3><div class="wisch">${knapp.map(zeile).join('')}</div>`:''}<div class="wisch ergr">${[['alle',['Alle','All']],...Object.entries(GRUPPE)].map(([k,t])=>`<button data-g="${k}" aria-pressed="${k===gr}">${W(...t)}</button>`).join('')}</div><div class="erl">${l.filter(q=>gr==='alle'||q.e.g===gr).sort((a,b)=>a.voll-b.voll||b.f-a.f).map(zeile).join('')}</div>`;ziel.querySelector('.ergr').scrollLeft=alt;
 ziel.onclick=ev=>{const g=ev.target.closest('[data-g]')?.dataset.g;if(g){gr=g;blatt(P,ziel)}}}
