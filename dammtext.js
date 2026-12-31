// Horde "Dammbruch": 50 Fluten, 50 Verbesserungen, die Geschichte. Nur Texte und Zahlen
// Flut: Name de|en|ab Flut|Regeln. t Tempo, z Menge, h Leben, doppel, nebel, dunkel, gold, brand, sonst Art mit Anteil
export const FLUT=`Erste Welle|First Wave|1|
Volles Haus|Full House|1|z1.3 h.7
Nebelbank|Fog Bank|1|nebel
Kriechtiere|Creepy Crawlies|1|zkrabb.7
Frühsport|Morning Workout|2|t1.35 z.75
Stromausfall|Power Cut|2|dunkel
Goldrausch|Gold Rush|2|gold
Zangenangriff|Pincer Attack|2|doppel
Knallfrösche|Firecrackers|2|zknall.3
Müde Massen|Tired Masses|2|t.75 z1.6
Spuckangriff|Spit Attack|3|zspuck.12
Schwere Jungs|Heavy Lads|3|zfett.04 z.7
Brennende Horde|Burning Horde|3|brand t1.15
Kaltes Büfett|Cold Buffet|3|zkrabb.4 zknall.15
Blinde Kuh|Blind Man’s Buff|3|nebel dunkel
Eisenwand|Iron Wall|3|zpanzer.12 z.8
Schreihälse|Screamers|3|zschrei.03
Berufsverkehr|Rush Hour|3|doppel z1.25 h.8
Papierhorde|Paper Horde|3|h.35 z1.9
Dicke Luft|Thick Air|4|nebel zfett.03
Nachtlauf|Night Run|4|dunkel t1.3 z.8
Minenfeld|Minefield|4|zknall.45 z.8
Goldene Zange|Golden Pincer|4|gold doppel
Bodenturnen|Floor Exercise|4|zkrabb1 t1.1
Feuerwehrlauf|Fire Drill|4|brand t1.35 z.75
Saurer Regen|Acid Rain|4|zspuck.2
Rammbock|Battering Ram|4|zramm.02
Spiegelkabinett|Hall of Mirrors|4|zspiegl.03
Klebefalle|Sticky Trap|4|zkleb.04
Blackout-Party|Blackout Party|4|dunkel z1.5 h.6
Betriebsausflug|Company Outing|5|z1.4
Sprinterstaffel|Sprint Relay|5|t1.5 z.6
Panzerparade|Armor Parade|5|zpanzer.2 t.9
Suppenküche|Soup Kitchen|5|nebel zspuck.12
Kurzschluss|Short Circuit|5|dunkel zstrom.03
Notarzt|Paramedic|5|zheil.02
Marionetten|Puppets|5|zpuppe.02
Zangenfeuer|Pincer Fire|5|doppel brand
Erdbeben|Earthquake|5|zfett.05
Kleinvieh|Small Fry|5|zkrabb.6 z1.6 h.6
Schlussverkauf|Clearance Sale|6|z1.7 gold h.8
Nachtschicht|Night Shift|6|dunkel zkrabb.4
Explosive Stimmung|Explosive Mood|6|zknall.35 doppel
Eiserne Lunge|Iron Lung|6|nebel zpanzer.15
Spalter|Splitters|6|zspalt.04
Magnetsturm|Magnetic Storm|6|zmagn.02
Heulkonzert|Howling Concert|7|zschrei.05 t1.2
Alles auf einmal|Everything at Once|8|zkrabb.2 zknall.1 zspuck.05 zpanzer.05 zfett.02
Höllentor|Hell’s Gate|8|brand dunkel t1.2
Dammbruch|Dam Break|9|doppel z1.5`.split('\n').map(z=>{const[de,en,ab,r]=z.split('|'),q={de,en,ab:+ab,t:1,z:1,h:1,a:[]};for(const w of r.split(' ').filter(Boolean)){const m=/^([a-z]+)([\d.]*)$/.exec(w);if(m[1]==='t'||m[1]==='z'||m[1]==='h')q[m[1]]=+m[2];else if(m[2])q.a.push([m[1],+m[2]]);else q[m[1]]=1}return q});
// Verbesserung: Kennung|Name de|en|Text de|Text en|Farbe|Hoechststufe. # im Text = Wert je Stufe (Rechnung in WERT)
export const KARTE=`abprall|Abpraller|Ricochet|Kugeln springen auf # weitere Zombies über|Bullets jump to # more zombies|#ffc93f|4
kette|Kettenblitz|Chain Lightning|Jeder 5. Treffer jagt einen Blitz durch # Zombies|Every 5th hit sends lightning through # zombies|#59e6ff|4
durch|Durchschlag|Piercing|Kugeln durchschlagen # Zombies mehr|Bullets pierce # more zombies|#e8eef6|3
takt|Heißer Lauf|Hot Barrel|Du schießt # % schneller|You shoot #% faster|#ff7a30|5
kraft|Schwere Kugeln|Heavy Bullets|# % mehr Schaden|#% more damage|#ff4350|5
krit|Wunder Punkt|Weak Spot|# % mehr Chance auf kritische Treffer|#% more critical hit chance|#ff4a9e|4
frei|Volles Magazin|Endless Mag|# % der Schüsse kosten keine Munition|#% of shots cost no ammo|#7dff9e|3
zwilling|Zwillingskugel|Twin Bullet|# % der Treffer zählen doppelt|#% of hits count twice|#b18cff|4
spreng|Sprengkugeln|Blast Rounds|Jeder 10. Treffer explodiert, Größe #|Every 10th hit explodes, size #|#ffb02a|4
brand|Brandkugeln|Fire Rounds|Jeder 14. Treffer legt für # s Feuer|Every 14th hit starts a fire for # s|#ff7a30|3
splitter|Knochensplitter|Bone Shards|Jeder Kill trifft # Zombies daneben|Every kill hits # zombies nearby|#efe4c8|4
magnet|Magnetkugel|Magnet Round|Jeder 30. Treffer zieht alle zusammen, # m weit|Every 30th hit pulls everyone together, # m wide|#7a6bff|3
weit|Scharfes Auge|Sharp Eye|# % mehr Schaden auf mehr als 8 m|#% more damage beyond 8 m|#58c8ff|4
nah|Türsteher|Bouncer|# % mehr Schaden unter 4 m|#% more damage under 4 m|#ff8a5a|4
erst|Erster Eindruck|First Impression|# % mehr Schaden auf unverletzte Zombies|#% more damage to unhurt zombies|#ffe45a|4
rest|Gnadenstoß|Finisher|Zombies unter # % Leben fallen sofort|Zombies below #% health drop at once|#ff3a5a|4
letzt|Letzte Kugel|Last Bullet|Die letzten # Kugeln treffen dreifach|The last # bullets hit three times as hard|#ffd36a|4
raserei|Nachladerausch|Reload Rush|Nach dem Nachladen 4 s # % schneller schießen|Shoot #% faster for 4 s after reloading|#ff9a3a|4
platz|Platzende Leichen|Bursting Bodies|# % der Kills explodieren|#% of kills explode|#ff5140|4
seele|Seelenfänger|Soul Catcher|Alle # Kills heilst du 1 Leben|Heal 1 life every # kills|#7dffb0|4
muni|Leichenfledderer|Scavenger|Jeder 6. Kill lädt # Kugeln nach|Every 6th kill reloads # bullets|#c8f04a|4
gold|Kopfgeld|Bounty|Jeder Kill bringt # Punkte mehr|Every kill gives # more points|#ffd23a|5
himmel|Himmelszorn|Wrath of Heaven|Alle 30 Kills schlagen # Blitze ein|Every 30 kills # lightning bolts strike|#8ad8ff|4
nova|Frostnova|Frost Nova|Alle # Kills friert alles um dich ein|Every # kills freeze everything around you|#9fe8ff|4
saege|Sägewerk|Sawmill|Alle # Kills kreist eine Säge um dich|Every # kills a saw circles you|#cfd6de|4
spur|Scheiterhaufen|Pyre|Alle # Kills brennt der Boden unter dem Opfer|Every # kills the ground burns under the victim|#ff6a20|4
loch|Schwarzes Loch|Black Hole|Alle # Kills verschluckt ein Loch die Umgebung|Every # kills a hole swallows the area|#6a3aff|4
panik|Schockwelle|Shockwave|Alle # Kills fliegt alles um dich weg|Every # kills blow everyone around you away|#b8c8ff|4
herz|Zweites Herz|Second Heart|# Leben mehr, sofort geheilt|# more life, healed at once|#ff4a6a|4
platte|Schrottpanzer|Scrap Armor|Zu jeder Flut # Panzerplatten|# armor plates every flood|#a8b4c0|3
tempo|Leichte Schuhe|Light Shoes|Du läufst # % schneller|You run #% faster|#7dff9e|3
dorn|Dornenhaut|Thorn Skin|Wer dich trifft, löst einen Knall aus, # m weit|Whoever hits you sets off a blast, # m wide|#8acc4a|3
schild|Schutzengel|Guardian Angel|Alle # s prallt ein Treffer ab|Every # s one hit bounces off|#ffe9a0|4
haut|Dicke Haut|Thick Skin|Alle # s heilst du 1 Leben|Heal 1 life every # s|#ff9ab0|3
glut|Feueraura|Fire Aura|Zombies verbrennen im Umkreis von # m|Zombies burn within # m|#ff8a2a|4
wirbel|Messerwirbel|Blade Whirl|Alle # s schneidest du alle um dich|Every # s you cut everyone around you|#dfe8f0|4
stoss|Herzschlag|Heartbeat|Alle # s stößt dich eine Welle frei|Every # s a wave pushes you free|#ff7ac0|3
vampir|Vampirzahn|Vampire Tooth|Messer-Kills heilen und treffen # % härter|Knife kills heal and hit #% harder|#d0203a|3
drohne|Kampfdrohne|Combat Drone|Eine Drohne schießt # mal je Sekunde|A drone shoots # times a second|#7dffd0|5
turm|Turmbauer|Turret Builder|Zu jeder Flut # Geschütze|# turrets every flood|#c0a060|2
minen|Minenleger|Mine Layer|Zu jeder Flut # Minen|# mines every flood|#e04a3a|3
granat|Granatengürtel|Grenade Belt|Zu jeder Flut # Granaten|# grenades every flood|#6a9a3a|3
moerser|Mörser|Mortar|Alle # s schlägt eine Granate in die Masse|Every # s a shell hits the crowd|#d8a03a|4
gewitter|Privates Gewitter|Private Storm|Alle 3 s trifft der Blitz # Zombies|Every 3 s lightning hits # zombies|#a0c8ff|4
gruss|Begrüßung|Warm Welcome|# Bomben fallen auf die Tür, wenn die Flut bricht|# bombs hit the door when the flood breaks|#ff5a2a|4
rausch|Blutdurst|Bloodthirst|Blutrausch braucht # % weniger Kills|Blood frenzy needs #% fewer kills|#ff1a3a|3
auswahl|Glückspilz|Lucky One|# Karte mehr zur Auswahl|# more card to choose from|#6aff6a|1
risiko|Alles oder nichts|All or Nothing|# % mehr Schaden, dafür 1 Leben weniger|#% more damage, but 1 life less|#ff2a8a|2
gift|Giftwolke|Poison Cloud|Alle # Kills bleibt eine Giftwolke zurück|Every # kills leave a poison cloud|#9dff3a|4
doppelt|Verdoppler|Doubler|Deine nächsten # Karten zählen doppelt|Your next # cards count twice|#ffffff|1`.split('\n').map(z=>{const[id,de,en,dt,et,f,mx]=z.split('|');return{id,de,en,dt,et,f,mx:+mx}});
export const KNR=Object.fromEntries(KARTE.map((k,i)=>[k.id,i]));
/* Wert je Stufe n: das, was im Text steht und womit gerechnet wird */
const alle=(a,b)=>n=>n?Math.max(b,a-(a-b)/3*(n-1)):0,mal=a=>n=>a*n;
export const WERT={abprall:n=>n,kette:n=>n?2+n*2:0,durch:mal(2),takt:mal(15),kraft:mal(20),krit:mal(8),frei:n=>[0,20,35,50][n]||50,zwilling:mal(18),spreng:n=>n?1.4+.4*n:0,brand:n=>n?2+n*1.5:0,splitter:n=>n?1+n:0,magnet:n=>n?3+n:0,weit:mal(25),nah:mal(30),erst:mal(40),rest:n=>n?8+n*7:0,letzt:n=>n?1+n*2:0,raserei:mal(25),platz:n=>n?8+n*7:0,seele:alle(70,30),muni:mal(4),gold:mal(6),himmel:n=>n?2+n*2:0,nova:alle(45,22),saege:alle(55,28),spur:alle(34,16),loch:alle(90,45),panik:alle(40,20),herz:n=>n,platte:n=>n,tempo:mal(8),dorn:n=>n?2+n*.8:0,schild:alle(24,10),haut:alle(20,9),glut:n=>n?1.4+n*.5:0,wirbel:alle(3,1.2),stoss:alle(10,5),vampir:mal(60),drohne:n=>n?1+n:0,turm:n=>n,minen:mal(3),granat:mal(3),moerser:alle(7,2.8),gewitter:n=>n?1+n*2:0,gruss:mal(2),rausch:mal(15),auswahl:n=>n,risiko:mal(60),gift:alle(40,18),doppelt:n=>n?2:0};
export const zahlW=(id,n)=>{const v=WERT[id](n);return Math.round(v*10)/10};
// Die Geschichte: Kapitel je Flut, davor am Funk. [Titel de, en, Auftrag, dann Saetze de|en]
export const KAPITEL=[
 ['Der Damm bricht','The Dam Breaks','',['Hier ist Mara. Hört mich jemand? Die Stadt ist überrannt.|This is Mara. Can anyone hear me? The city is overrun.','Sie kommen wie Wasser. Haltet den Raum, ich suche euch einen Weg hier raus.|They come like water. Hold the room, I will find you a way out.']],
 ['Funkstille','Radio Silence','zsammel',['Mein Funk ist fast tot. Bei euch müssen Ersatzteile liegen.|My radio is almost dead. There must be spare parts where you are.','Findet die Teile und baut sie ein. Schnell, die nächste Flut rollt schon.|Find the parts and install them. Quick, the next flood is already rolling.']],
 ['Der Erste','The First One','',['Moment. Da läuft etwas in der Horde mit. Etwas Großes.|Wait. Something is walking with the horde. Something big.','Die anderen weichen ihm aus. Ich glaube, er führt sie.|The others step aside for it. I think it leads them.']],
 ['Licht an','Lights On','zgen',['Gut gemacht. Ohne Anführer waren sie kurz verwirrt.|Well done. Without a leader they were confused for a moment.','Ich brauche Strom für den Sender. Bringt den Generator zum Laufen.|I need power for the transmitter. Get the generator going.']],
 ['Eine Stimme','A Voice','',['Ich empfange ein Signal. Das ist kein Mensch.|I am receiving a signal. That is not a human.','Es ruft sie. Jedes Mal, kurz bevor sie losrennen.|It calls them. Every time, right before they start running.']],
 ['Der Zweite','The Second One','zboeller',['Noch einer von denen. Er ist wütend, ihr habt seinen Bruder erledigt.|Another one of them. It is angry, you took out its brother.','Sprengt euch den Weg frei. Er fürchtet Feuer.|Blast your way through. It fears fire.']],
 ['Nachschub','Supplies','zliefer',['Ein Pilot hat geantwortet. Falke heißt er, und er hat einen Hubschrauber.|A pilot answered. They call him Falcon, and he has a helicopter.','Er braucht einen freien Landeplatz und eure Vorräte. Tragt sie zusammen.|He needs a clear landing spot and your supplies. Carry them together.']],
 ['Zu viele','Too Many','zhalten',['Ich sehe euch auf der Kamera. Und ich sehe, was da kommt.|I can see you on the camera. And I can see what is coming.','Egal was passiert: Bleibt zusammen.|Whatever happens: stay together.']],
 ['Der Rufer','The Caller','',['Das ist er. Das Signal kommt von ihm.|That is the one. The signal comes from it.','Wenn der Rufer fällt, verlieren sie ihre Richtung. Dann kann Falke landen.|If the Caller falls, they lose their direction. Then Falcon can land.']],
 ['Letzter Flug','Last Flight','',['Falke ist unterwegs. Er schafft genau einen Anflug.|Falcon is on his way. He can make exactly one approach.','Alles, was in dieser Stadt noch läuft, kommt jetzt zu euch.|Everything that still walks in this city is coming for you now.']]];
export const ENDLOS=['Ihr seid geblieben. Ihr seid verrückt, und ich bin stolz auf euch.|You stayed. You are crazy, and I am proud of you.','Falke dreht noch eine Runde. Haltet durch.|Falcon is doing another lap. Hold on.','Ich zähle nicht mehr mit. Ihr etwa?|I stopped counting. Did you?','Die Straße ist schwarz vor Zombies. Alle für euch.|The street is black with zombies. All for you.'];
export const RAUSCH=[[0,'',''],[20,'Blutrausch','Blood Frenzy'],[60,'Raserei','Rampage'],[120,'Blutbad','Bloodbath'],[200,'Luftschlag','Air Strike']];
