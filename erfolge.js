// Erfolge: viele Ziele in Stufen, jede Stufe gibt Marken und Erfahrung. Gezaehlt wird in profil.st, erreichte Stufen stehen in profil.erf.
import{W,zahl,lang}from'./sprache.js?v=cb220fff';import{WAFFE,WL,PERK,DROP}from'./waffen.js?v=cb220fff';import{KARTEN,EVO,HELDEN,AUFTRAG}from'./logik.js?v=cb220fff';import{MODS}from'./mods.js?v=cb220fff';import*as K from'./karte.js?v=cb220fff';import*as Tag from'./tag.js?v=cb220fff';import{GEH}from'./geheim.js?v=cb220fff';import{SKINS}from'./modelle.js?v=cb220fff';import{NAMEN,preis}from'./look.js?v=cb220fff';
// Besondere Belohnung (Lackierung oder Kleidung), die an einer Stufe haengt
const EXTRA=(()=>{const m=new Map(),d=(p,n)=>{if(Array.isArray(p)){const k=p[0]+'/'+p[1];(m.get(k)||m.set(k,[]).get(k)).push(n)}};for(const q of SKINS)d(q[3],[q[1],q[2],1]);for(const n in NAMEN)d(preis(n),[...NAMEN[n],0]);return m})();
export const extra=(e,i)=>(EXTRA.get(e.k+'/'+e.st[i])||[]).map(q=>(q[2]?W('Lackierung ','Skin ')+W('„'+q[0]+'“',q[1]):W(q[0],q[1]))).join(', ');
const Z=n=>zahl(n),s_=(n,a,b)=>n===1?a:b,min=n=>n%3600?n/60+' min':n/3600+' h';
const LOHN=[10,20,35,60,100,160,250,400];
export const GRUPPE={zombie:['Zombies','Zombies'],waffe:['Waffen','Weapons'],meister:['Waffenmeister','Weapon mastery'],karte:['Karten','Maps'],mis:['Missionen','Missions'],geh:['Geheimnisse','Secrets'],kraft:['Fähigkeiten','Abilities'],team:['Ausrüstung und Team','Gear and team'],hart:['Harte Tour','The hard way'],duell:['Duell','Duel'],mehr:['Allgemein','General']};
const w=(id,de,en)=>['k_'+id,'waffe',de[0],en[0],[50,250,1000,2500,5000,10000],n=>`${Z(n)} Zombies mit ${de[1]} erledigen`,n=>`Kill ${Z(n)} zombies with ${en[1]}`];
// [Zaehler, Gruppe, Name, Name englisch, Stufen, Text, Text englisch, Bonus auf die Belohnungsstufe]
const MISS=['zhalten','zschutz','zrepa','zgen','zsammel','zjagd','zliefer','zsperr','zboeller','zmesser','zbrett','zsauber','zlauf','zkarre','kdoppel','kalle','kteil','kschwer','kkreis','kkette','amps','halten','kurier'];
// Abgestimmt in 0.90: Die erste Stufe braucht meist mehrere Partien, die letzte ist ein Ziel fuer Monate. Schon erreichte Stufen bleiben erhalten.
const STUFEN={zk:[500,2500,10000,25000,50000,100000,250000,500000],runde:[10,15,20,25,30,40,50,75],boss:[5,25,75,200,500,1000],g_zfett:[25,150,600,2000,5000],g_zpanzer:[50,300,1200,4000],g_zschrei:[25,120,500,1500],g_zknall:[75,400,1500,5000],g_zspuck:[75,400,1500,5000],g_zombie:[1000,5000,25000,100000],g_zkrabb:[100,500,2500,10000],
 serie:[50,90,140,250],mission:[15,75,250,600,1200,2500],messer:[50,300,1200,4000,10000],gran:[50,300,1200,4000,10000],turm:[100,600,2500,10000],over:[20,100,400,1200],voll5:[1,15,60,200],kiste:[50,250,800,2000],
 rett:[10,50,200,600,1500],party:[25,100,400,1200,4000],tuer:[50,250,1000,3000,8000],brett:[250,1500,6000,20000],perk:[25,125,500,1500,4000],alleperk:[1,15,60],platte:[25,150,600,2000],drop:[50,250,1000,3000,8000],verd:[5e4,2.5e5,1e6,5e6,2e7,1e8],
 pist:[8,12,20,30,50],nurmesser:[3,5,8,12,18],heil:[10,15,20,25,30,40],sauber:[15,75,250,800,2500],ohneperk:[10,15,20,25,35],einraum:[8,12,16,20,28],allein:[10,15,20,30,40],
 duells:[5,25,100,300,1000],pvpk:[50,250,1000,4000,15000],makel:[5,40,150,500],zunull:[3,15,60,200],ueber:[300,600,900,1200,1800,2700],kombo:[100,200,400,800,1500],tours:[2,10,40,120],spiele:[25,100,300,1000,3000],sek:[18000,72000,180000,540000,1800000],
 strom:[10,50,200,600],tbau:[15,75,300,1000],mbau:[25,150,600,2000],gwurf:[75,400,1500,5000],schuesse:[10000,50000,250000,1000000],spr:[500,2500,10000,40000],ulti:[10,75,300,1000],stuf:[15,25,35,50],splr:[10,15,20,30],multi:[8,12,18,25],killr:[150,300,600,1000,2000],geldm:[10000,25000,60000,150000],ek:[1000,5000,20000,80000],tage:[7,30,100,365],stueck:[10,30,75,140],lackn:[3,8,16,24]};
const VOR_=[[/^k_/,[250,1500,6000,20000,50000,100000]],[/^kw_/,[100,500,2500,7500,20000]],[/^b_/,[3,20,75]],[/^kr_/,[10,15,25,35]],[/^kk_/,[500,2500,10000,40000]],[/^ke_/,[300,600,1200]],[/^kd_/,[5,40,150]],[/^p_/,[10,75,300,1000]],[/^pu_/,[15,100,400,1200]],[/^mi_/,[3,25,100]],[/^mo_/,[5,40,150]],[/^f_/,[5,40,150]],[/^ev_/,[3,20,75]],[/^h_/,[20,100,300]],[/^gh_/,[1,8,30]]];
const ST=k=>STUFEN[k]||VOR_.find(q=>q[0].test(k))?.[1];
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
 ['alleperk','team','Volle Bar','Full Bar',[1,5,20],n=>s_(n,'Fünf Perks gleichzeitig haben',`${n}-mal fünf Perks gleichzeitig haben`),n=>s_(n,'Own five perks at once',`Own five perks at once ${n} times`),3],
 ['kitv','team','Bastler','Tinkerer',[5,25,60,150,306],n=>`${n} Verbesserungen im Upgrades-Menü freischalten`,n=>`Unlock ${n} improvements in the Upgrades menu`],
 ['kitk','team','Meisterstück','Masterpiece',[1,3,10,20,34],n=>s_(n,'Ein Upgrade komplett ausbauen (alle 9 Verbesserungen)',`${n} Upgrades komplett ausbauen (alle 9 Verbesserungen)`),n=>s_(n,'Max out one upgrade (all 9 improvements)',`Max out ${n} upgrades (all 9 improvements)`),2],
 ['feldn','team','Voll aufgeladen','Fully Charged',[25,150,600,2500],n=>`${Z(n)}-mal dein Charakter-Upgrade einsetzen`,n=>`Use your character upgrade ${Z(n)} times`],
 ['bark','team','Barfliege','Barfly',[1,10,50,200],n=>s_(n,'Einen Perk an der Bar kaufen (ab Runde 25)',`${n} Perks an der Bar kaufen (ab Runde 25)`),n=>s_(n,'Buy a perk at the bar (from round 25)',`Buy ${n} perks at the bar (from round 25)`),2],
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
 ['lackn','mehr','Sprühdose','Spray Can',[1,4,7,10],n=>s_(n,'Eine Waffenlackierung kaufen',`${n} Waffenlackierungen kaufen`),n=>s_(n,'Buy a gun skin',`Buy ${n} gun skins`)],
 // ---- 0.90: noch mehr zum Abarbeiten
 ['weit','waffe','Fernbeziehung','Long Distance',[250,1000,5000,20000],n=>`${Z(n)} Zombies aus über 11 Metern erschießen`,n=>`Shoot ${Z(n)} zombies from over 11 meters away`],
 ['nahk','waffe','Auf Kuschelkurs','Too Close',[200,1000,4000,15000],n=>`${Z(n)} Zombies aus nächster Nähe erschießen`,n=>`Shoot ${Z(n)} zombies at point-blank range`],
 ['kup','waffe','Unter Strom','Powered Up',[500,2500,10000,40000],n=>`${Z(n)} Zombies mit verstärkten Waffen erledigen`,n=>`Kill ${Z(n)} zombies with upgraded guns`],
 ['k5','waffe','Rotglut','Red Hot',[250,1500,7500,30000],n=>`${Z(n)} Zombies mit Waffen der Stufe 5 erledigen`,n=>`Kill ${Z(n)} zombies with level 5 guns`,2],
 ['modk','waffe','Chemiebaukasten','Chemistry Set',[100,750,3000,12000],n=>`${Z(n)} Zombies mit Munitions-Mods erledigen`,n=>`Kill ${Z(n)} zombies with ammo mods`,1],
 ['fus','waffe','Kernfusion','Fusion Reactor',[1,10,50,200],n=>s_(n,'Zwei Mods verschmelzen',`${n}-mal zwei Mods verschmelzen`),n=>s_(n,'Fuse two mods',`Fuse two mods ${n} times`),1],
 ['fusv','waffe','Alchemist','Alchemist',[3,5,8],n=>`${n} verschiedene Mod-Fusionen bauen`,n=>`Build ${n} different mod fusions`,3],
 ['letzk','waffe','Letzte Kugel','Last Bullet',[50,250,1000,4000],n=>`${Z(n)} Zombies mit der letzten Kugel im Magazin erledigen`,n=>`Kill ${Z(n)} zombies with the last bullet in the magazine`,1],
 ['nachl','waffe','Fingerfertig','Nimble Fingers',[500,2500,10000,40000],n=>`${Z(n)}-mal nachladen`,n=>`Reload ${Z(n)} times`],
 ['wafv','meister','Allrounder','All-Rounder',[5,15,30,50],n=>`Mit ${n} verschiedenen Waffen je 50 Zombies erledigen`,n=>`Kill 50 zombies each with ${n} different guns`,2],
 ['meisv','meister','Waffennarr','Gun Nut',[3,10,25,50],n=>`Mit ${n} verschiedenen Waffen je 1.000 Zombies erledigen`,n=>`Kill 1,000 zombies each with ${n} different guns`,4],
 ['nukk','zombie','Großreinemachen','Spring Cleaning',[100,500,2000,8000],n=>`${Z(n)} Zombies mit selbst eingesammelten Nukes erledigen`,n=>`Kill ${Z(n)} zombies with nukes you picked up`],
 ['kettk','zombie','Kettenreaktion','Chain Reaction',[25,150,600,2500],n=>`${Z(n)} Zombies durch explodierende Zombies und Autos erledigen`,n=>`Kill ${Z(n)} zombies with exploding zombies and cars`],
 ['bodenk','hart','Vom Boden aus','Down but Not Out',[10,75,300,1000],n=>`${Z(n)} Zombies erledigen, während du am Boden liegst`,n=>`Kill ${Z(n)} zombies while you are down`,1],
 ['dunkk','zombie','Lichtscheu','Afraid of the Light',[250,1000,5000,20000],n=>`${Z(n)} Zombies vor dem Einschalten des Stroms erledigen`,n=>`Kill ${Z(n)} zombies before the power is on`],
 ['instk','zombie','Ein Treffer reicht','One Hit Is Enough',[100,500,2500,10000],n=>`${Z(n)} Zombies während Insta-Kill erledigen`,n=>`Kill ${Z(n)} zombies during Insta-Kill`],
 ['rundk','zombie','Arbeitstier','Workhorse',[25,50,80,120],n=>`${n} Zombies in einer einzigen Runde erledigen`,n=>`Kill ${n} zombies in a single round`,1],
 ['bossr','hart','Tanz mit dem Boss','Boss Dance',[1,5,20,60],n=>s_(n,'In einer Boss-Runde ohne Treffer bleiben, bis der Boss fällt',`${n} Bosse besiegen, ohne in der Runde getroffen zu werden`),n=>s_(n,'Beat a boss without being hit that round',`Beat ${n} bosses without being hit that round`),3],
 ['bossa','hart','Einzelgespräch','One on One',[1,5,20,60],n=>s_(n,'Einen Zombie-Boss ganz allein besiegen',`${n} Zombie-Bosse ganz allein besiegen`),n=>s_(n,'Beat a zombie boss all alone',`Beat ${n} zombie bosses all alone`),2],
 ['sauber10','hart','Makellos','Flawless',[1,10,40,150],n=>s_(n,'Eine Runde ab Runde 10 ohne Treffer schaffen',`${n} Runden ab Runde 10 ohne Treffer schaffen`),n=>s_(n,'Finish a round past 10 without being hit',`Finish ${n} rounds past 10 without being hit`),2],
 ['r15','zombie','Spätschicht','Late Shift',[5,25,100,400],n=>`${n} Runden ab Runde 15 überstehen`,n=>`Survive ${n} rounds past round 15`,1],
 ['r25','hart','Nachtschicht','Graveyard Shift',[5,25,100,300],n=>`${n} Runden ab Runde 25 überstehen`,n=>`Survive ${n} rounds past round 25`,3],
 ['flott','hart','Im Eiltempo','Speedrunner',[5,25,100,400],n=>`${n} Runden ab Runde 5 in unter 55 Sekunden schaffen`,n=>`Finish ${n} rounds past 5 in under 55 seconds`,1],
 ['friedl','hart','Pazifist','Pacifist',[1,5,25],n=>s_(n,'Eine Runde ohne eigenen Kill überstehen',`${n} Runden ohne eigenen Kill überstehen`),n=>s_(n,'Survive a round without a kill of your own',`Survive ${n} rounds without a kill of your own`),1],
 ['egok','mehr','Durch meine Augen','Through My Eyes',[100,1000,5000,20000],n=>`${Z(n)} Zombies in der Ego-Ansicht erledigen`,n=>`Kill ${Z(n)} zombies in first person`],
 ['egor','mehr','Mittendrin','Right in the Middle',[10,50,200],n=>`${n} Zombie-Runden in der Ego-Ansicht beenden`,n=>`Finish ${n} zombie rounds in first person`],
 ['ausg','team','Kauflaune','Big Spender',[1e5,5e5,2e6,1e7],n=>`In Zombies ${Z(n)} Punkte ausgeben`,n=>`Spend ${Z(n)} points in Zombies`],
 ['wkauf','team','Sammlerstück','Collector’s Item',[25,100,400],n=>`${n} Waffen von der Wand kaufen`,n=>`Buy ${n} guns off the wall`],
 ['teddy','team','Schon wieder der','Not Him Again',[1,10,40],n=>s_(n,'Den Teddy in der Fundkiste erwischen',`${n}-mal den Teddy in der Fundkiste erwischen`),n=>s_(n,'Get the teddy from the box',`Get the teddy from the box ${n} times`),1],
 ['meter','mehr','Marathon','Marathon',[5000,42200,200000,1000000],n=>`In Zombies ${Z(n/1000)} Kilometer laufen`,n=>`Run ${Z(n/1000)} kilometers in Zombies`,1],
 ['nachts','mehr','Schlafen kann ich später','Sleep Is for Later',[25,150,600],n=>`${n} Zombie-Runden zwischen 0 und 5 Uhr schaffen`,n=>`Finish ${n} zombie rounds between midnight and 5 a.m.`],
 ['morgens','mehr','Noch nicht im Bett?','Still Awake?',[10,60,250],n=>`${n} Zombie-Runden zwischen 5 und 9 Uhr schaffen`,n=>`Finish ${n} zombie rounds between 5 and 9 a.m.`],
 ['wende','mehr','Wochenende','Weekend',[50,250,1000],n=>`${Z(n)} Zombie-Runden am Wochenende schaffen`,n=>`Finish ${Z(n)} zombie rounds on weekends`],
 ...K.ZK.flatMap((q,i)=>[['kh_'+i,'karte',()=>q.name+': Standhaft',()=>q.name+': Steadfast',[8,15,22,30],n=>`Auf ${q.name} Runde ${n} schaffen, ohne am Boden zu liegen`,n=>`Clear round ${n} on ${q.name} without going down`,2],['kb_'+i,'karte',()=>q.name+': Bossjagd',()=>q.name+': Boss Hunt',[3,15,50],n=>`${n} Bosse auf ${q.name} besiegen`,n=>`Beat ${n} bosses on ${q.name}`,1],
  ...[['pistole','Pistolen','pistols'],['mp','Maschinenpistolen','submachine guns'],['schrot','Schrotflinten','shotguns'],['sturm','Sturmgewehren','assault rifles'],['sniper','Scharfschützengewehren','marksman rifles'],['mg','Maschinengewehren','machine guns'],['spezial','Spezialwaffen','special weapons']].map(([t,d,e])=>['kt_'+i+'_'+t,'karte',()=>q.name+': '+d,()=>q.name+': '+e,[150,750,3000],n=>`${Z(n)} Zombies auf ${q.name} mit ${d} erledigen`,n=>`Kill ${Z(n)} zombies on ${q.name} with ${e}`])]),
 ...WL.filter(id=>id!=='pistole').map(id=>['k5_'+id,'meister',()=>WAFFE[id].name+': Stufe 5',()=>WAFFE[id].name+': Level 5',[100,1000,5000],n=>`${Z(n)} Zombies mit dieser Waffe auf Stufe 5 erledigen: ${WAFFE[id].name}`,n=>`Kill ${Z(n)} zombies with the ${WAFFE[id].name} at level 5`,1])
].map(e=>{const s=ST(e[0]);if(s)e[4]=s;return e}).map(([k,g,de,en,st,t,te,plus=0])=>({k,g,get de(){return typeof de==='string'?de:de()},get en(){return typeof en==='string'?en:en()},st,t,te,plus}));
export const LISTE=L,GESAMT=L.reduce((a,e)=>a+e.st.length,0);
const ROEM=['I','II','III','IV','V','VI','VII','VIII'];
export const name=(e,i)=>W(e.de,e.en)+(e.st.length>1?' '+ROEM[i]:''),text=(e,i)=>(lang==='de'?e.t(e.st[i]).replace(/(^| )1-mal/g,'$1einmal'):e.te(e.st[i]).replace(/\b1 times?\b/,'once'));
export const marken=(e,i)=>LOHN[Math.min(LOHN.length-1,i+e.plus)],xp=(e,i)=>marken(e,i)*10;
export const fertig=P=>L.reduce((a,e)=>a+(P.erf?.[e.k]||0),0);
// Neu erreichte Stufen eintragen. Ausgezahlt wird erst beim Abholen: P.erf = erreicht, P.erh = abgeholt
export function pruefe(P){P.erf??={};P.erh??={...P.erf};const neu=[];for(const e of L){let i=P.erf[e.k]||0;const v=P.st[e.k]||0;while(i<e.st.length&&v>=e.st[i]){neu.push({e,i,m:marken(e,i),xp:xp(e,i)});i++}P.erf[e.k]=i}return neu}
const offenE=(P,e)=>{const l=[];for(let i=P.erh?.[e.k]||0;i<(P.erf?.[e.k]||0);i++)l.push(i);return l};
export const offen=P=>P.erh?L.reduce((a,e)=>a+offenE(P,e).length,0)+Tag.offen(P):0;
export const wertOffen=P=>{const o=Tag.wertOffen(P);for(const e of L)for(const i of offenE(P,e)){o.m+=marken(e,i);o.xp+=xp(e,i)}return o};
// Belohnung abholen: k = Zaehler eines Erfolgs, 't0' bis 't3' = Tagesaufgabe, 'alle' = alles. Die Erfahrung schreibt der Aufrufer gut
export function hole(P,k){const o={m:0,xp:0,n:0,x:[]};P.erh??={...P.erf};for(const e of L){if(k!=='alle'&&k!==e.k)continue;for(const i of offenE(P,e)){o.m+=marken(e,i);o.xp+=xp(e,i);o.n++;const q=extra(e,i);if(q&&gesperrt(e.k))o.x.push(q);P.erh[e.k]=i+1}}if(k==='alle'||/^t\d$/.test(k)){const q=Tag.hole(P,k);o.m+=q.m;o.xp+=q.xp;o.n+=q.n}P.marken+=o.m;return o}
// Kleidung und Lackierungen, die an einer Stufe haengen, gibt es erst mit dem Abholen (Level und Prestige weiter sofort)
const gesperrt=k=>k!=='lv'&&k!=='pr';
export const wartet=(P,k,n)=>{if(!gesperrt(k)||!P.erh)return false;const e=L.find(q=>q.k===k),i=e?e.st.indexOf(n):-1;return i>=0&&(P.st[k]||0)>=n&&(P.erh[k]||0)<=i};
export const hatStufe=(k,n)=>gesperrt(k)&&!!L.find(q=>q.k===k)?.st.includes(n);
let gr='alle';
export function blatt(P,ziel){const X=e=>{const i=P.erf?.[e.k]||0,v=P.st[e.k]||0,voll=i>=e.st.length,j=Math.min(i,e.st.length-1);return{e,i,v,voll,j,o:offenE(P,e),f:voll?2:Math.min(1,v/e.st[j])}},l=L.map(X),n=fertig(P),knapp=l.filter(q=>!q.voll&&q.f>0).sort((a,b)=>b.f-a.f).slice(0,6);
 const wert=(e,v)=>e.k==='sek'||e.k==='ueber'||e.k.startsWith('ke_')?(v/60|0)+' min':Z(Math.floor(v)),zeile=({e,i,v,voll,j,f,o})=>`<div class="erz${o.length?' bereit':voll?' fertig':''}"><b>${name(e,j)}</b><u>${voll?W('Geschafft','Done'):`+${marken(e,j)} ◆`}</u><small>${text(e,j)}</small>${(()=>{const k=e.st.findIndex((_,q)=>q>=(voll?0:j)&&extra(e,q));return k<0?'':`<small class="erx">${W('Belohnung Stufe ','Reward at tier ')+ROEM[k]}: ${extra(e,k)}</small>`})()}<span class="xpz"><i style="width:${voll?100:(f*100).toFixed(1)}%"></i></span><em>${voll?wert(e,v):wert(e,Math.min(v,e.st[j]))+' / '+wert(e,e.st[j])}</em><p>${e.st.map((_,k)=>`<i class="${k<i?'an':''}"></i>`).join('')}</p>${o.length?`<button class="hol" data-h="${e.k}">${W('Abholen','Collect')} <b>+${zahl(o.reduce((a,i)=>a+marken(e,i),0))} ◆</b></button>`:''}</div>`,wo=wertOffen(P),no=offen(P);
 const alt=ziel.querySelector('.ergr')?.scrollLeft||0;
 ziel.innerHTML=(no?`<button class="holalle" data-h="alle" data-x data-pad>${W('Alles abholen','Collect all')} <em>${no}</em><b>+${zahl(wo.m)} ◆ · +${zahl(wo.xp)} XP</b></button>`:'')+Tag.html(P)+`<h3>${W('Erfolge','Achievements')}</h3><div class="erkopf"><b>${n} / ${GESAMT}</b><small>${W('Stufen aus','tiers from')} ${L.length} ${W('Erfolgen','achievements')}</small><span class="xpz"><i style="width:${(n/GESAMT*100).toFixed(1)}%"></i></span></div>${knapp.length?`<h3>${W('Fast geschafft','Almost there')}</h3><div class="wisch">${knapp.map(zeile).join('')}</div>`:''}<div class="wisch ergr">${[['alle',['Alle','All']],...Object.entries(GRUPPE)].map(([k,t])=>`<button data-g="${k}" aria-pressed="${k===gr}">${W(...t)}</button>`).join('')}</div><div class="erl">${l.filter(q=>gr==='alle'||q.e.g===gr).sort((a,b)=>(b.o.length>0)-(a.o.length>0)||a.voll-b.voll||b.f-a.f).map(zeile).join('')}</div>`;ziel.querySelector('.ergr').scrollLeft=alt;
 ziel.onclick=ev=>{const g=ev.target.closest('[data-g]')?.dataset.g;if(g){gr=g;blatt(P,ziel);return}const h=ev.target.closest('[data-h]')?.dataset.h;if(h)holen?.(h)}}
let holen=null;export const wennHolen=f=>{holen=f};
