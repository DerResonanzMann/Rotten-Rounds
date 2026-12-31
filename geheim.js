// Geheimnisse: auf jeder Zombie-Karte eine Folge von Raetseln mit Endboss. Der Gastgeber rechnet, die anderen bekommen den Stand mit der Sendung.
// s.gh = {n: Schritt (0 = noch zu, 99 = geloest), p: Orte, v: Fortschritt, z: Ziel}
import{E,spieler,spawn,schaden,ZBOSS}from'./logik.js?v=02f6125f';
import*as K from'./karte.js?v=02f6125f';
import*as Wa from'./waffen.js?v=02f6125f';
import{W}from'./sprache.js?v=02f6125f';import*as Kr from'./krake.js?v=02f6125f';
const hyp=Math.hypot;
// Jede Karte hat ihre eigenen Aufgaben, passend zum Ort. Der erste Schritt ist ueberall ein anderer.
// a: finde (Teile suchen), code (Reihenfolge laut Text), merken (Lichtfolge nachspielen), traeger (leuchtende Zombies), folge (Wagen schieben), lauf (alle Schalter auf Zeit),
//    falle (Zombies anlocken, ausloesen), knall (Risse sprengen), seelen (Zombies im Kreis), halten, opfer (Punkte), waffe (Overdrive), boss. r = Raum oder Raeume
export const GEH=[
 {n:['Die letzte Platte','The Last Record'],b:['brecher','DJ Grabesstimme','DJ Gravevoice'],s:[
  {a:'finde',r:[2,4,6],t:['Die Platte ist zerbrochen. Such die blau flackernden Stücke','The record is broken. Find the flickering blue pieces'],w:['Plattenstück','Record piece']},
  {a:'merken',r:[0,0,0,0],t:['Die Tanzfläche spielt eine Lichtfolge. Drück die Felder in derselben Reihenfolge','The dancefloor plays a light pattern. Press the pads in the same order'],w:['Leuchtfeld','Light pad']},
  {a:'seelen',r:[0],t:['Die Platte will Publikum. Erledige Zombies im blauen Kreis','The record wants an audience. Kill zombies inside the blue circle'],w:['Plattenspieler','Turntable']},
  {a:'halten',r:[0],t:['Lass den Titel bis zum Ende laufen. Bleib im Kreis','Let the track play to the end. Stay in the circle'],w:['Plattenspieler','Turntable']},
  {a:'ziel',r:[0,0,0],t:['Drei alte Discokugeln leuchten von selbst. Schieß sie aus','Three old disco balls glow by themselves. Shoot them out'],w:['Leuchtkugel','Glow orb']},
  {a:'boss',r:[0],t:['Dreh die Platte rückwärts. Danach gibt es kein Zurück','Play the record backwards. There is no way back after that'],w:['Rückwärts drehen','Play backwards']}]},
 {n:['Patient Null','Patient Zero'],b:['mutter','Patient Null','Patient Zero'],s:[
  {a:'traeger',r:[3],z:3,t:['Drei leuchtende Infizierte tragen das Virus im Blut. Jag sie, einen nach dem anderen','Three glowing infected carry the virus in their blood. Hunt them down one by one'],w:['Blutprobe','Blood sample']},
  {a:'folge',r:[8,4],t:['Schieb das Rollbett vom Rettungswagen in den OP. Es rollt nur, wenn jemand daneben steht','Push the gurney from the ambulance to the operating room. It only rolls with someone beside it'],w:['Rollbett','Gurney']},
  {a:'halten',r:[5],t:['Im Labor läuft die Zentrifuge. Beschütz sie, bis das Gegenmittel fertig ist','The centrifuge is running in the lab. Protect it until the antidote is ready'],w:['Zentrifuge','Centrifuge']},
  {a:'seelen',r:[4],t:['Teste das Gegenmittel im OP: Erledige Zombies im blauen Kreis','Test the antidote in the operating room: kill zombies inside the blue circle'],w:['OP-Tisch','Operating table']},
  {a:'paar',r:[5,8],t:['Labor und Rettungszufahrt brauchen Strom. Drückt beide Schalter kurz nacheinander. Zu zweit fast gleichzeitig','The lab and the ambulance bay need power. Press both switches in quick succession. As a team, almost at the same time'],w:['Notstrom','Backup power']},
  {a:'boss',r:[4],t:['Weck Patient Null auf dem OP-Tisch','Wake Patient Zero on the operating table'],w:['Aufwecken','Wake up']}]},
 {n:['Projekt Nachtfalter','Project Night Moth'],b:['springer','Oberst Falter','Colonel Moth'],s:[
  {a:'code',r:[3,6,7,1],t:['Gib die Freigabe an den Terminals in dieser Reihenfolge ein','Enter the clearance at the terminals in this order'],w:['Terminal','Terminal']},
  {a:'lauf',r:[2,4,8],d:75,t:['Die Selbstzerstörung läuft an! Schalte alle drei Sicherungen ab, bevor die Zeit um ist','Self-destruct is starting! Switch off all three fuses before time runs out'],w:['Sicherung','Fuse']},
  {a:'waffe',r:[5],t:['Das Schloss am Hangar gibt nur einer Waffe ab Overdrive-Stufe 2 nach','The hangar lock only yields to a gun with Overdrive level 2 or higher'],w:['Schloss sprengen','Break the lock']},
  {a:'halten',r:[5],t:['Der Käfig öffnet sich langsam. Bleib im Kreis','The cage opens slowly. Stay in the circle'],w:['Käfig','Cage']},
  {a:'ziel',r:[5,5,5],t:['Drei Kokons schweben am Käfig. Schieß sie auf','Three cocoons float at the cage. Shoot them open'],w:['Leuchtkugel','Glow orb']},
  {a:'boss',r:[5],t:['Lass den Nachtfalter frei','Release the Night Moth'],w:['Freilassen','Release']}]},
 {n:['Der letzte Zug','The Last Train'],b:['giftbauch','Der Schaffner','The Conductor'],s:[
  {a:'lauf',r:[2,4,7],d:80,t:['Stempel drei Fahrkarten, bevor der Fahrplan abläuft','Stamp three tickets before the timetable runs out'],w:['Entwerter','Ticket stamp']},
  {a:'code',r:[6,3,1],t:['Stell die Weichen in dieser Reihenfolge','Set the switches in this order'],w:['Weiche','Rail switch']},
  {a:'falle',r:[1],z:3,t:['Lock mindestens drei Zombies auf das Gleis und stell das Signal auf Grün. Der Geisterzug macht den Rest','Lure at least three zombies onto the track and set the signal to green. The ghost train does the rest'],w:['Signal','Signal']},
  {a:'halten',r:[0],t:['Der Zug fährt ein. Halt den Bahnsteig','The train is coming in. Hold the platform'],w:['Bahnsteig','Platform']},
  {a:'ziel',r:[0,0,0],t:['Drei Signallichter halten den Zug fest. Schieß sie aus','Three signal lights hold the train. Shoot them out'],w:['Leuchtkugel','Glow orb']},
  {a:'boss',r:[0],t:['Zieh die Notbremse','Pull the emergency brake'],w:['Notbremse ziehen','Pull the brake']}]},
 {n:['Alles muss raus','Everything Must Go'],b:['speier','Der Filialleiter','The Store Manager'],s:[
  {a:'folge',r:[5,1],t:['Bring den vollen Einkaufswagen zur Kasse. Er rollt nur, wenn jemand daneben steht','Take the full shopping cart to the checkout. It only rolls with someone beside it'],w:['Einkaufswagen','Shopping cart']},
  {a:'opfer',r:[1],t:['Bezahl an der Kasse. Ihr könnt zusammenlegen','Pay at the checkout. You can chip in together'],w:['Kasse','Checkout']},
  {a:'finde',r:[2,6,7],t:['Auf dem Kassenbon fehlen drei Gutscheine. Such das blaue Flackern','Three vouchers are missing from the receipt. Look for the blue flicker'],w:['Gutschein','Voucher']},
  {a:'falle',r:[3],z:3,t:['Füll das Kühlhaus: Lock mindestens drei Zombies hinein und schalte auf Schockfrost','Fill the cold store: lure at least three zombies inside and switch on the blast freezer'],w:['Schockfrost','Blast freezer']},
  {a:'ziel',r:[0,0,0],t:['Drei Kameras beobachten dich. Schieß sie aus','Three cameras are watching you. Shoot them out'],w:['Leuchtkugel','Glow orb']},
  {a:'boss',r:[0],t:['Ruf den Filialleiter aus','Page the store manager'],w:['Ausrufen','Page him']}]},
 {n:['Der Ausbruch','The Breakout'],b:['brecher','Der Direktor','The Warden'],s:[
  {a:'knall',r:[1,4,6],t:['Ein alter Tunnel führt nach draußen. Spreng die drei Risse im Boden mit Granaten auf','An old tunnel leads outside. Blow open the three cracks in the floor with grenades'],w:['Riss','Crack']},
  {a:'traeger',r:[2],z:3,t:['Drei leuchtende Wärter tragen je ein Stück vom Generalschlüssel. Hol sie dir','Three glowing guards each carry a piece of the master key. Go get them'],w:['Schlüsselteil','Key part']},
  {a:'waffe',r:[7],t:['Schweiß den Schlüssel in der Werkstatt mit einer Waffe ab Overdrive-Stufe 2 zusammen','Weld the key in the workshop with a gun of Overdrive level 2 or higher'],w:['Schweißen','Weld it']},
  {a:'halten',r:[2],t:['Der Alarm lockt alle an. Halt den Hof','The alarm attracts everyone. Hold the yard'],w:['Hof','Yard']},
  {a:'paar',r:[4,6],t:['Zwei Riegel sperren den Hof. Zieht beide kurz nacheinander. Zu zweit fast gleichzeitig','Two bolts lock the yard. Pull both in quick succession. As a team, almost at the same time'],w:['Riegel','Bolt']},
  {a:'boss',r:[2],t:['Läute die Glocke für den Direktor','Ring the bell for the warden'],w:['Glocke läuten','Ring the bell']}]},
 {n:['Zimmer 1313','Room 1313'],b:['mutter','Die Hausherrin','The Landlady'],s:[
  {a:'finde',r:[1,8,16],t:['Zimmer 1313 steht in keinem Plan. Such drei blau flackernde Schlüsselanhänger','Room 1313 is on no floor plan. Find three flickering blue key tags'],w:['Schlüsselanhänger','Key tag']},
  {a:'code',r:[0,4,9,20],t:['Läute die Dienerglocken in dieser Reihenfolge','Ring the servant bells in this order'],w:['Dienerglocke','Servant bell']},
  {a:'ziel',r:[10,10,10],t:['Im Ballsaal schweben drei verfluchte Lichter. Schieß sie aus der Luft','Three cursed lights float in the ballroom. Shoot them out of the air'],w:['Leuchtkugel','Glow orb']},
  {a:'folge',r:[9,8],t:['Schieb den Servierwagen vom Gästezimmer in die Suite. Er rollt nur, wenn jemand daneben steht','Push the room service cart from the guest room to the suite. It only rolls with someone beside it'],w:['Servierwagen','Service cart']},
  {a:'seelen',r:[10],t:['Die Hausherrin will einen Ball. Erledige Zombies im blauen Kreis','The landlady wants a ball. Kill zombies inside the blue circle'],w:['Tanzfläche','Dance floor']},
  {a:'boss',r:[14],t:['Klopf an Zimmer 1313','Knock on the door of room 1313'],w:['Anklopfen','Knock']}]},
 {n:['Akte Sieben','File Seven'],b:['giftbauch','Versuch Sieben','Subject Seven'],s:[
  {a:'paar',r:[14,16],t:['Zwei Schalter, ein Schloss: Drückt beide kurz nacheinander. Zu zweit müsst ihr fast gleichzeitig drücken','Two switches, one lock: press both in quick succession. As a team you have to press almost at the same time'],w:['Schalter','Switch']},
  {a:'finde',r:[15,17,19],t:['Aus der Akte fehlen drei Seiten. Such das blaue Flackern','Three pages are missing from the file. Look for the blue flicker'],w:['Aktenseite','File page']},
  {a:'ziel',r:[11,11,11],t:['Im Gewächshaus schweben drei Sporenkapseln. Schieß sie ab','Three spore pods float in the greenhouse. Shoot them down'],w:['Leuchtkugel','Glow orb']},
  {a:'seelen',r:[3],t:['Der Tank in der Versuchshalle ist leer. Füll ihn: Erledige Zombies im blauen Kreis','The tank in the test hall is empty. Fill it: kill zombies inside the blue circle'],w:['Tank','Tank']},
  {a:'waffe',r:[12],t:['Das Kernlabor öffnet sich nur mit einer Waffe ab Overdrive-Stufe 2','The core lab only opens for a gun of Overdrive level 2 or higher'],w:['Aufbrechen','Break it open']},
  {a:'boss',r:[3],t:['Lass Versuch Sieben aus dem Tank','Let Subject Seven out of the tank'],w:['Tank öffnen','Open the tank']}]},
 {n:['Der Hirsch ohne Augen','The Eyeless Stag'],b:['springer','Der Waldgeist','The Forest Spirit'],s:[
  {a:'finde',r:[14,18,20],t:['Jemand hat das Geweih zerbrochen und versteckt. Such drei blau flackernde Stücke','Someone broke the antlers and hid them. Find three flickering blue pieces'],w:['Geweihstück','Antler piece']},
  {a:'merken',r:[16,16,16,16],t:['Irrlichter tanzen zwischen den Tannen. Drück die Felder in derselben Reihenfolge','Will-o-the-wisps dance between the firs. Press the pads in the same order'],w:['Irrlicht','Wisp']},
  {a:'ziel',r:[15,15,15],t:['Am See brennen drei Laternen, die keiner angezündet hat. Schieß sie aus','Three lanterns burn at the lake, and nobody lit them. Shoot them out'],w:['Leuchtkugel','Glow orb']},
  {a:'opfer',r:[0],t:['Leg Punkte auf den Opferstein. Ihr könnt zusammenlegen','Put points on the altar stone. You can chip in together'],w:['Opferstein','Altar stone']},
  {a:'halten',r:[9],t:['In der Teilchenkammer öffnet sich der Riss. Bleib im Kreis','The rift is opening in the particle chamber. Stay in the circle'],w:['Riss','Rift']},
  {a:'boss',r:[16],t:['Ruf den Waldgeist','Call the Forest Spirit'],w:['Rufen','Call']}]},
 {n:['Der Doppelagent','The Double Agent'],b:['brecher','Der Grenzgeneral','The Border General'],s:[
  {a:'finde',r:[9,15,22],t:['Drei Mikrofilme liegen in toten Briefkästen. Such das blaue Flackern','Three microfilms wait in dead drops. Look for the blue flicker'],w:['Mikrofilm','Microfilm']},
  {a:'paar',r:[2,12],t:['Zwei Telefone klingeln, in West und Ost. Nehmt beide kurz nacheinander ab. Zu zweit fast gleichzeitig','Two phones are ringing, in West and East. Pick up both in quick succession. As a team, almost at the same time'],w:['Telefon','Phone']},
  {a:'ziel',r:[13,13,13],t:['Drei Kameras bewachen den Mauerstreifen. Schieß sie aus','Three cameras watch the wall. Shoot them out'],w:['Leuchtkugel','Glow orb']},
  {a:'code',r:[11,3,20,14],t:['Überbring die Nachricht in dieser Reihenfolge','Deliver the message in this order'],w:['Briefkasten','Dead drop']},
  {a:'traeger',r:[13],z:3,t:['Drei leuchtende Agenten tragen die Geheimschrift. Fang sie ab','Three glowing agents carry the cipher. Intercept them'],w:['Geheimschrift','Cipher']},
  {a:'boss',r:[13],t:['Verlies die Geheimschrift am Mauerstreifen','Read out the cipher at the wall'],w:['Vorlesen','Read it out']}]},
 {n:['Das Herz des Tempels','The Heart of the Temple'],b:['speier','Der Hohepriester','The High Priest'],s:[
  {a:'knall',r:[1,2,3],t:['Hinter dem Fels klopft etwas. Spreng die drei Risse mit Granaten auf','Something is knocking behind the rock. Blow open the three cracks with grenades'],w:['Riss','Crack']},
  {a:'finde',r:[12,13,18],t:['Drei Kristallsplitter lagen hinter dem Fels und sind verschleppt. Such das blaue Flackern','Three crystal shards were behind the rock and got carried off. Look for the blue flicker'],w:['Kristallsplitter','Crystal shard']},
  {a:'folge',r:[19,14],t:['Schieb das Fass vom Treibstofflager in den Tempel. Es rollt nur, wenn jemand daneben steht','Push the barrel from the fuel depot into the temple. It only rolls with someone beside it'],w:['Fass','Barrel']},
  {a:'merken',r:[14,14,14,14],t:['Die Tempelsteine leuchten in einer Folge. Drück sie in derselben Reihenfolge','The temple stones light up in a pattern. Press them in the same order'],w:['Tempelstein','Temple stone']},
  {a:'seelen',r:[14],t:['Das Herz schlägt wieder. Füttere es: Erledige Zombies im blauen Kreis','The heart beats again. Feed it: kill zombies inside the blue circle'],w:['Herz','Heart']},
  {a:'boss',r:[14],t:['Weck den Hohepriester','Wake the High Priest'],w:['Aufwecken','Wake him']}]},
 {n:['Der Alte vom Riff','The Old One of the Reef'],b:['krake','Der Alte vom Riff','The Old One of the Reef'],s:[
  {a:'finde',r:[20,23,24],t:['Drei Muschelhörner liegen auf den Inseln. Nehmt das Boot und sucht das blaue Flackern','Three conch horns lie on the islands. Take the boat and look for the blue flicker'],w:['Muschelhorn','Conch horn']},
  {a:'paar',r:[16,19],t:['Schaltet Funk und Sendemast kurz nacheinander ein. Zu zweit fast gleichzeitig','Switch on the radio and the mast in quick succession. As a team, almost at the same time'],w:['Sender','Transmitter']},
  {a:'finde',flut:1,r:[1,8,9],t:['Der Funkspruch flutet den Keller! Taucht nach den drei Runentafeln, bevor euch die Luft ausgeht','The signal floods the basement! Dive for the three rune tablets before you run out of air'],w:['Runentafel','Rune tablet']},
  {a:'ziel',r:[17,17,17],t:['Über der Küstenbatterie kreisen drei Elmsfeuer. Schieß sie ab','Three St. Elmo’s fires circle above the coastal battery. Shoot them down'],w:['Leuchtkugel','Glow orb']},
  {a:'halten',r:[0],t:['Blast die Hörner an der Anlegestelle. Bleib im Kreis','Blow the horns at the landing. Stay in the circle'],w:['Muschelhörner','Conch horns']},
  {a:'boss',r:[0],t:['Ruf den Alten vom Riff aus der Tiefe','Call the Old One of the Reef from the deep'],w:['Rufen','Call']}]},
 {n:['Bohrloch 13','Borehole 13'],b:['giftbauch','Der Schwarze Bohrmeister','The Black Driller'],s:[
  {a:'paar',r:[17,22],t:['Steuerraum und Funkraum müssen kurz nacheinander bestätigen. Zu zweit fast gleichzeitig','Control room and radio room have to confirm in quick succession. As a team, almost at the same time'],w:['Freigabe','Clearance']},
  {a:'finde',r:[3,15,24],t:['Der letzte Bohrmeister hat drei Bohrkerne versteckt. Such das blaue Flackern','The last driller hid three drill cores. Look for the blue flicker'],w:['Bohrkern','Drill core']},
  {a:'lauf',r:[1,2,12],d:90,t:['Der Druck steigt! Öffne alle drei Ventile, bevor die Zeit um ist','Pressure is rising! Open all three valves before time runs out'],w:['Ventil','Valve']},
  {a:'ziel',r:[20,20,20],t:['Am Bohrturm glühen drei Gasblasen. Schieß sie ab','Three gas bubbles glow at the drill tower. Shoot them down'],w:['Leuchtkugel','Glow orb']},
  {a:'waffe',r:[25],t:['Im Tiefenlabor klemmt der Bohrer. Brich ihn mit einer Waffe ab Overdrive-Stufe 2 frei','The drill is stuck in the deep lab. Break it free with a gun of Overdrive level 2 or higher'],w:['Freibrechen','Break it free']},
  {a:'boss',r:[21],t:['Zieh hoch, was unten am Bohrer hängt','Pull up whatever is hanging on the drill'],w:['Hochziehen','Pull it up']}]}];
export const FALLE=3,SPRENG=3.4,SCHIEB=2.6,HALT=4,KREIS=4.6,OPFER=1000,NR=20;
export const karte=s=>GEH[s.karte|0],schrittJetzt=s=>s.gh&&s.gh.n>0&&s.gh.n<99?karte(s)?.s[s.gh.n-1]:null;
const leute=s=>[...(s.unten?[]:[s.h]),...Object.values(s.koop?.mit||{}).filter(m=>!m.unten&&!m.geist)];
const echte=s=>1+Object.values(s.koop?.mit||{}).filter(m=>!m.bot).length;
// Ein freier Platz im Raum, moeglichst mit Luft ringsum und nicht direkt an einer Station
function platz(s,r,mitte){const R=K.RAUM[r];let b=null,g=-1e9;for(let v=0;v<60;v++){const x=R.x0+1.4+s.rnd()*(R.x1-R.x0-2.8),z=R.z0+1.4+s.rnd()*(R.z1-R.z0-2.8);if(!K.frei(s,x,z)||K.raumVon(x,z)!==r)continue;let luft=0;for(let i=0;i<8;i++)if(K.frei(s,x+Math.sin(i*.785)*1.3,z+Math.cos(i*.785)*1.3))luft++;const st=Math.min(4,...K.STATION.map(q=>hyp(q.x-x,q.z-z))),w=luft+Math.min(3,st)*1.5-(mitte?hyp(x-(R.x0+R.x1)/2,z-(R.z0+R.z1)/2)*.35:0)+(luft<3?-20:0);if(w>g){g=w;b={x,z}}}
 return b||{x:(R.x0+R.x1)/2,z:(R.z0+R.z1)/2}}
export function beginne(s,n){const G=s.gh,S=karte(s).s[n-1];G.n=n;G.v=0;G.u=0;G.tr=0;G.t=S.a==='traeger'?3:0;G.F=null;G.p=S.r.map(r=>{const q=platz(s,r,S.a!=='finde'&&S.a!=='code');return{x:+q.x.toFixed(1),z:+q.z.toFixed(1),r,f:0}});if(S.a==='merken')felder(s,G,S.r[0]);if(S.a==='traeger')G.p=[];if(S.a==='ziel'){/* drei Kugeln, mit Abstand zueinander */let b=null,g=-1;for(let v=0;v<12;v++){const l=[0,1,2].map(()=>platz(s,S.r[0])),d=Math.min(hyp(l[0].x-l[1].x,l[0].z-l[1].z),hyp(l[0].x-l[2].x,l[0].z-l[2].z),hyp(l[1].x-l[2].x,l[1].z-l[2].z));if(d>g){g=d;b=l}}G.p=b.map(q=>({x:+q.x.toFixed(1),z:+q.z.toFixed(1),r:S.r[0],f:0}))}if(S.a==='paar'){/* Allein bleibt genug Zeit fuer den Weg, zusammen muss es fast gleichzeitig sein */const F=K.feld(s,[G.p[0]]),d=F[K.zelle(G.p[1].x,G.p[1].z)];G.d_=echte(s)>1?6:Math.max(9,Math.min(75,Math.ceil((d<900?d:40)/4.3+5)))}if(S.flut&&s.z.fl==null)s.z.fl=0;if(S.a==='knall')s.eq.gran=Math.max(s.eq.gran,4);const e=echte(s);G.z=S.a==='seelen'?14+6*e:S.a==='halten'?35:S.a==='opfer'?3+2*e:S.a==='boss'?1:S.a==='folge'?100:S.z||S.r.length;E(s,'gehSchritt',{n})}
// Was kann man an Punkt i tun? '' = nichts
// Vier Leuchtfelder in einem Raum, weit genug auseinander. Die Reihenfolge ist jedes Mal eine andere, weil die Plaetze gewuerfelt werden
function felder(s,G,r){let b=null,g=-1;for(let v=0;v<14;v++){const l=Array.from({length:4},()=>platz(s,r)),d=Math.min(...l.flatMap((a,i)=>l.slice(i+1).map(c=>hyp(a.x-c.x,a.z-c.z))));if(d>g){g=d;b=l}}G.p=b.map(q=>({x:+q.x.toFixed(1),z:+q.z.toFixed(1),r,f:0}))}
// Welches Feld leuchtet gerade in der vorgespielten Folge? -1 = Pause
export const zeigt=(s,t)=>{const i=Math.floor(t/.65)%(s.gh.p.length+3);return i<s.gh.p.length?i:-1};
// Zombies, die gerade in der Falle stehen
export const inFalle=s=>{const q=s.gh?.p[0];return q?s.g.filter(e=>e.hp>0&&e.zust==='komm'&&hyp(e.x-q.x,e.z-q.z)<KREIS).length:0};
// Eine Explosion in der Naehe eines Risses. Beim Gast meldet das Spiel es wie einen Druck an den Gastgeber
export function knall(s,x,z){const a_=schrittJetzt(s)?.a;if(a_!=='knall'&&a_!=='ziel')return;s.gh.p.forEach((q,i)=>{if(q.f<1&&hyp(q.x-x,q.z-z)<SPRENG){if(s.koop?.rolle==='gast'){if(s.zeit-(q.kn||-9)>1){q.kn=s.zeit;s.mp=[(s.mp?.[0]||0)+1,NR+i]}}else druecke(s,i)}})}
/* Eine Kugel des eigenen Spielers trifft ein schwebendes Licht */
export function schuss(s,x0,z0,x1,z1){if(schrittJetzt(s)?.a!=='ziel')return;const X=x1-x0,Z=z1-z0,l=X*X+Z*Z||1;s.gh.p.forEach((q,i)=>{if(q.f>=1)return;const t=Math.max(0,Math.min(1,((q.x-x0)*X+(q.z-z0)*Z)/l));if(hyp(x0+X*t-q.x,z0+Z*t-q.z)>.62)return;if(s.koop?.rolle==='gast'){if(s.zeit-(q.kn||-9)>.7){q.kn=s.zeit;s.mp=[(s.mp?.[0]||0)+1,NR+i]}}else druecke(s,i)})}
export function verb(s,i){const S=schrittJetzt(s),q=s.gh?.p[i];if(!q||q.f>=1)return'';switch(S.a){case'finde':return'nimm';case'code':case'lauf':case'paar':case'merken':return'hebel';case'falle':return inFalle(s)>=FALLE?'falle':'leer';case'opfer':return'opfer';case'waffe':return'waffe';case'boss':return s.gh.v||s.boss||s.z.boss?'':'ruf'}return''}
// Pruefung beim Druecker selbst, bevor es zum Gastgeber geht: Geld und Waffe kennt nur er
export function darf(s,i){const v=verb(s,i);if(!v)return false;if(v==='opfer'){if(s.geld<OPFER){E(s,'zuTeuer',{});return false}s.geld-=OPFER}if(v==='waffe'&&!(Wa.aktiv(s).up>=2)){E(s,'fehlt',{a:'zgeh'});return false}return true}
export function druecke(s,i){const G=s.gh,S=schrittJetzt(s),v=S?.a==='knall'||S?.a==='ziel'?G.p[i]?.f<1?S.a==='ziel'?'schuss':'knall':'':verb(s,i);if(!v||v==='leer')return;const q=G.p[i];
 if(v==='nimm'||v==='knall'||v==='schuss'||S.a==='lauf'||S.a==='paar'){q.f=1;G.v++;if((S.a==='lauf'||S.a==='paar')&&G.v===1)G.u=S.a==='paar'?G.d_||12:S.d}else if(v==='falle'){G.v++;for(const e of[...s.g])if(e.hp>0&&e.art!=='boss'&&e.zust==='komm'&&hyp(e.x-q.x,e.z-q.z)<KREIS)schaden(s,e,e.art==='zfett'?e.max*.5:9999,'koop')}else if(v==='hebel'){if(i===G.v){q.f=1;G.v++}else{for(const o of G.p)o.f=0;G.v=0;E(s,'gehFalsch',{x:q.x,z:q.z});for(let k=0;k<4;k++)Wa.zNeu(s,'zombie');return}}else if(v==='opfer'||v==='waffe')G.v++;
 else if(v==='ruf'){G.v=1;q.f=.5;const b=karte(s).b,B=ZBOSS[b[0]],r=Math.max(10,s.z.runde);s.bossArt=b[0];s.warte=2.4;const e=s.boss=spawn(s,'boss',q.x,q.z);e.r=B.r*1.1;if(b[0]==='krake')Kr.rein(s,e);e.hp=e.max=Math.round(Wa.zHP(r)*30*(b[0]==='krake'?1.15:2.1)*B.hp*(1+.75*(spieler(s)-1)));E(s,'gehBoss',{});E(s,'boss',{x:q.x,z:q.z});return}
 E(s,'gehPunkt',{x:q.x,z:q.z,n:G.v});if(G.v>=G.z)weiter(s)}
function weiter(s){const G=s.gh;if(G.n>=karte(s).s.length){G.n=99;G.p=[];E(s,'gehSieg',{});return}beginne(s,G.n+1)}
export function tot(s,e){const S=schrittJetzt(s),q=s.gh?.p[0];if(S?.a==='traeger'&&e.id===s.gh.tr){const G=s.gh;G.tr=0;G.t=4;G.v++;G.p=[];E(s,'gehPunkt',{x:e.x,z:e.z,n:G.v});if(G.v>=G.z)weiter(s);return}if(S?.a==='seelen'&&q&&e.art!=='boss'&&hyp(e.x-q.x,e.z-q.z)<KREIS+.5){s.gh.v++;E(s,'gehSeele',{x:e.x,z:e.z,x1:q.x,z1:q.z});if(s.gh.v>=s.gh.z)weiter(s)}}
export function schritt(s,dt){if(!karte(s)||s.lern)return;const G=s.gh??={n:0,p:[],v:0,z:0,t:0};if(s.koop?.rolle==='gast')return;
 if(G.n===0){if(s.z.strom&&s.z.runde>1&&(G.t+=dt)>6)beginne(s,1);return}const S=schrittJetzt(s);if(!S)return;
 if(S.flut&&s.z.fl!=null)s.z.rest=Math.max(s.z.rest,1);if((S.a==='lauf'||S.a==='paar')&&G.u>0&&(G.u-=dt)<=0){G.u=0;G.v=0;for(const o of G.p)o.f=0;E(s,'gehZeit',{})}
 if(S.a==='traeger'){const e=G.tr&&s.g.find(e=>e.id===G.tr&&e.hp>0);if(e){const q=G.p[0]??={f:0};q.x=+e.x.toFixed(1);q.z=+e.z.toFixed(1);q.r=K.raumVon(e.x,e.z)}else{G.p=[];G.tr=0;if(!(s.z.pause>0)&&s.z.feld&&(G.t-=dt)<=0){G.t=4;const e=Wa.zNeu(s,'zombie');e.elite=1;if(e.zust==='reiss'){e.zust='klett';e.t=.9}e.q*=1.38;e.r*=1.3;e.hp=e.max=Math.round(e.max*7*(1+.4*(spieler(s)-1)));G.tr=e.id}}}
 if(S.a==='falle'&&!(s.z.pause>0)){const q=G.p[0];if(leute(s).some(m=>!m.bot&&hyp(m.x-q.x,m.z-q.z)<KREIS+2)&&(G.t-=dt)<=0&&s.g.length<28&&s.g.filter(e=>hyp(e.x-q.x,e.z-q.z)<11).length<8&&s.z.feld){G.t=1;Wa.zNeu(s,'zombie')}}
 if(S.a==='folge'){const q=G.p[0],Z=G.p[1],n=leute(s).filter(m=>!m.bot&&hyp(m.x-q.x,m.z-q.z)<SCHIEB).length;if((G.t-=dt)<=0){G.t=1.5;G.F=K.feld(s,[Z],G.F);const d=G.F[K.zelle(q.x,q.z)];if(d<900){G.d0=Math.max(G.d0>0&&G.nn===G.n?G.d0:0,d);G.nn=G.n;G.v=Math.max(0,Math.min(99,Math.round(100*(1-d/G.d0))))}}
  if(n&&G.F){let w=K.richtung(s,G.F,q.x,q.z);const d=hyp(Z.x-q.x,Z.z-q.z);if(d<2.5||!w)w=[(Z.x-q.x)/(d||1),(Z.z-q.z)/(d||1)];const v=dt*(1.25+.3*Math.min(3,n));q.x+=w[0]*v;q.z+=w[1]*v;q.w=Math.atan2(w[0],w[1]);s.z.rest=Math.max(s.z.rest,1);if(d<1.1){G.v=100;weiter(s);return}}}
 if(S.a==='halten'){const q=G.p[0],da=leute(s).some(m=>!m.bot&&hyp(m.x-q.x,m.z-q.z)<HALT);if(da){G.v+=dt;s.z.rest=Math.max(s.z.rest,1);if((G.t-=dt)<=0&&s.g.length<16+4*echte(s)&&s.z.feld){G.t=1.1/(1+.25*(echte(s)-1));Wa.zNeu(s,s.rnd()<.15?'zkrabb':'zombie')}}else G.v=Math.max(0,G.v-dt*.5);if(G.v>=G.z)weiter(s)}
 // Der Boss ist erst da, dann weg: geschafft
 if(S.a==='boss'&&G.v===1&&!s.boss)weiter(s)}
export const packe=s=>s.gh?[s.gh.n,+s.gh.v.toFixed(1),s.gh.z,s.gh.p.map(q=>[+q.x.toFixed(1),+q.z.toFixed(1),q.r,q.f,+(q.w||0).toFixed(1)]),Math.ceil(s.gh.u||0)]:0;
export function entpacke(s,o){if(!Array.isArray(o))return;const z=(v,a,b)=>Math.max(a,Math.min(b,+v||0)),G=s.gh??={n:0,p:[],v:0,z:0,t:0},n=z(o[0],0,99)|0,neu=n!==G.n,v0=G.v;G.v=z(o[1],0,999);G.z=z(o[2],0,999);G.p=(Array.isArray(o[3])?o[3]:[]).slice(0,6).map(q=>({x:z(q?.[0],-99,99),z:z(q?.[1],-99,99),r:z(q?.[2],0,40)|0,f:z(q?.[3],0,1),w:z(q?.[4],-4,4)}));if(n<99&&karte(s)?.s[n-1]?.a?.match(/^(lauf|paar)$/)&&G.u>1&&!z(o[4],0,200)&&!neu)E(s,'gehZeit',{});G.u=z(o[4],0,200);if(neu&&karte(s)?.s[n-1]?.a==='knall')s.eq.gran=Math.max(s.eq.gran,4);
 const S0=schrittJetzt(s);if(neu){const alt=G.n;G.n=n;if(alt||n===1)E(s,n===99?'gehSieg':'gehSchritt',{n})}else if(S0&&S0.a!=='halten'&&S0.a!=='folge'&&G.v>v0)E(s,S0.a==='boss'?'gehBoss':'gehPunkt',{x:s.h.x,z:s.h.z,n:G.v})}
export const bossDa=s=>schrittJetzt(s)?.a==='boss'&&s.gh.v===1;
export const titel=s=>W(...karte(s).n),was=s=>W(...schrittJetzt(s).w);
export function text(s,kurz){const G=s.gh,S=schrittJetzt(s);if(!S)return'';const R=r=>K.RAUM[r]?.name||'?',offen=G.p.filter(q=>q.f<1).map(q=>R(q.r)),t=W(...S.t);
 if(kurz){const r=R(G.p[0]?.r);if(S.a==='finde')return W('Such das blaue Flackern: ','Find the blue flicker: ')+offen.join(', ');if(S.a==='code')return G.p.map((q,i)=>i<G.v?'✓ '+R(q.r):R(q.r)).join(' → ');if(S.a==='lauf')return G.u>0?W(`Noch ${Math.ceil(G.u)} Sekunden: `,`${Math.ceil(G.u)} seconds left: `)+offen.join(', '):W('Alle auf Zeit: ','All against the clock: ')+offen.join(', ');if(S.a==='knall')return W('Mit Granaten sprengen: ','Blow up with grenades: ')+offen.join(', ');if(S.a==='paar')return G.u>0?W(`Noch ${Math.ceil(G.u)} s bis: `,`${Math.ceil(G.u)} s to reach: `)+offen.join(', '):W('Beide kurz nacheinander: ','Both in quick succession: ')+offen.join(' + ');if(S.a==='ziel')return W('Leuchtkugeln abschießen: ','Shoot the glow orbs: ')+r;if(S.a==='traeger')return G.p[0]&&K.RAUM[G.p[0].r]?W('Leuchtender Zombie: ','Glowing zombie: ')+r:W('Gleich kommt der nächste leuchtende Zombie','The next glowing zombie is on its way');if(S.a==='folge')return W('Schieben bis: ','Push to: ')+R(G.p[1]?.r);if(S.a==='merken')return W('Lichtfolge nachdrücken: ','Repeat the light pattern: ')+r;if(S.a==='falle')return W(`In der Falle: ${inFalle(s)} von ${FALLE} (`,`In the trap: ${inFalle(s)} of ${FALLE} (`)+r+')';if(S.a==='seelen')return W('Zombies im blauen Kreis erledigen: ','Kill zombies in the blue circle: ')+r;if(S.a==='halten')return W('Im Kreis bleiben: ','Stay in the circle: ')+r;if(S.a==='opfer')return W('Punkte einzahlen: ','Pay in points: ')+r;if(S.a==='waffe')return W('Waffe ab Stufe 2 benutzen: ','Use a level 2 gun: ')+r;if(!G.v)return W('Boss rufen: ','Summon the boss: ')+r}
 if(S.a==='finde'||S.a==='knall')return`${t}: ${offen.join(', ')}.`;if(S.a==='lauf')return G.u>0?W(`Noch ${Math.ceil(G.u)} Sekunden: `,`${Math.ceil(G.u)} seconds left: `)+offen.join(', '):`${t}: ${offen.join(', ')}.`;if(S.a==='paar')return G.u>0?W(`Noch ${Math.ceil(G.u)} Sekunden: `,`${Math.ceil(G.u)} seconds left: `)+offen.join(', '):`${t}: ${offen.join(' + ')}.`;if(S.a==='ziel')return`${t} (${R(G.p[0]?.r)}).`;if(S.a==='traeger')return t+'.';if(S.a==='folge')return t+'.';if(S.a==='code')return`${t}: ${G.p.map((q,i)=>i<G.v?'✓ '+R(q.r):R(q.r)).join(' → ')}.`;
 if(S.a==='boss'&&G.v)return W(`Besieg ${karte(s).b[1].replace(/^Der /,'den ')}!`,`Defeat ${karte(s).b[2]}!`);return`${t} (${R(G.p[0]?.r)}).`}
