// Waffen zum selbst Zielen, Zombie-Modus (Runden, Kaufen, Perks) und Duell mit Deckung
import*as Kr from'./krake.js?v=5ffc2894';import*as Hu from'./hund.js?v=5ffc2894';import*as Fl from'./flut.js?v=5ffc2894';import*as Sil from'./silvester.js?v=5ffc2894';import*as Pr from'./prof.js?v=5ffc2894';
import{lokal,welt,waende}from'./form.js?v=5ffc2894';
import{ARTEN,E,lebende,schaden,spawn,verletzt,platz,frei,spieler,FELD,SAEULEN,SR,ZBOSS,ZBL}from'./logik.js?v=5ffc2894';
import*as K from'./karte.js?v=5ffc2894';import{denkbar,botRang}from'./rang.js?v=5ffc2894';
import*as Geh from'./geheim.js?v=5ffc2894';import*as Auf from'./auftrag.js?v=5ffc2894';
import*as Bots from'./bots.js?v=5ffc2894';
import*as Mo from'./mods.js?v=5ffc2894';import*as Ki from'./kits.js';import*as Sz from'./spezial.js?v=5ffc2894';
import*as Du from'./duell.js?v=5ffc2894';import{SKINS}from'./modelle.js?v=5ffc2894';
const hyp=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=Math.PI*2,dreh=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
// dmg je Kugel, t Sekunden zwischen Schuessen, mag/res Munition, lade Nachladezeit, streu, n Kugeln, w Reichweite, durch = wie viele weitere getroffen werden
export const WAFFE={
 pistole:{name:'P9',typ:'pistole',dmg:4.5,t:.2,mag:12,res:96,lade:1,streu:.03,n:1,w:11,durch:0,preis:500},
 smg:{name:'MX5',typ:'mp',dmg:6,t:.075,mag:30,res:180,lade:1.5,streu:.08,n:1,w:9.5,durch:0,preis:2600},
 schrot:{name:'Pumpe',typ:'schrot',dmg:6.2,t:.72,mag:6,res:42,lade:1.9,streu:.26,n:8,w:7,durch:1,preis:2600},
 sturm:{name:'AR-4',typ:'sturm',dmg:8.2,t:.1,mag:30,res:210,lade:1.8,streu:.04,n:1,w:12.5,durch:1,preis:4800},
 magnum:{name:'Magnum .44',typ:'pistole',dmg:22,t:.4,mag:6,res:54,lade:1.6,streu:.012,n:1,w:12.5,durch:2,preis:2300},
 sniper:{name:'Nordwind',typ:'sniper',dmg:88,t:1.05,mag:5,res:40,lade:2.2,streu:0,n:1,w:16,durch:7,preis:5500},
 mg:{name:'MG-5',typ:'mg',dmg:9.8,t:.085,mag:100,res:300,lade:3.6,streu:.09,n:1,w:12,durch:1,preis:8500,lahm:.84},
 tesla:{name:'Tesla-Kanone',typ:'spezial',dmg:32,t:.42,mag:14,res:70,lade:2,streu:0,n:1,w:10,durch:0,preis:0,kette:6},
 wueste:{name:'Sandsturm .50',typ:'pistole',dmg:11,t:.27,mag:8,res:64,lade:1.3,streu:.03,n:1,w:11.5,durch:1,preis:1000},
 uzi:{name:'Micro-9',typ:'mp',dmg:3.9,t:.055,mag:32,res:224,lade:1.3,streu:.13,n:1,w:8,durch:0,preis:1800},
 pdw:{name:'PX90',typ:'mp',dmg:4.9,t:.062,mag:50,res:250,lade:1.9,streu:.09,n:1,w:9.5,durch:0,preis:0},
 kurz:{name:'Doppellauf',typ:'schrot',dmg:4.8,t:.32,mag:2,res:48,lade:1.35,streu:.36,n:10,w:5.6,durch:2,preis:2400},
 auto:{name:'Trommel-12',typ:'schrot',dmg:3.6,t:.24,mag:20,res:80,lade:2.7,streu:.28,n:7,w:7,durch:1,preis:0},
 ak:{name:'AK-T',typ:'sturm',dmg:9.4,t:.12,mag:30,res:180,lade:2,streu:.06,n:1,w:12,durch:1,preis:4500},
 stakk:{name:'Stakkato F1',typ:'sturm',dmg:9.6,t:.06,salve:3,mag:27,res:189,lade:1.8,streu:.035,n:1,w:12.5,durch:1,preis:0},
 dmr:{name:'DMR-7',typ:'sniper',dmg:24,t:.3,mag:12,res:84,lade:2,streu:.008,n:1,w:15,durch:3,preis:4500},
 rotor:{name:'Rotor',typ:'mg',dmg:5.8,t:.042,mag:200,res:400,lade:4.4,streu:.13,n:1,w:11.5,durch:1,preis:0,lahm:.74},
 rohr:{name:'Raketenrohr',typ:'spezial',dmg:14,t:1.25,mag:1,res:16,lade:1.7,streu:0,n:1,w:13,durch:0,preis:0,expl:125},
 flamme:{name:'Feuerzunge',typ:'spezial',dmg:5,t:.055,mag:110,res:330,lade:2.8,streu:.2,n:1,w:5.4,durch:6,preis:0,lahm:.92},
 // Neue Waffen immer hinten anhaengen: die Reihenfolge geht uebers Netz. ton = [Klang, Tonhoehe]
 reihe:{name:'Reihe 18',typ:'pistole',dmg:3.7,t:.07,mag:18,res:162,lade:1.1,streu:.1,n:1,w:9,durch:0,preis:1400,ton:['uzi',1.15]},
 kanone:{name:'Kanone .500',typ:'pistole',dmg:42,t:.62,mag:5,res:40,lade:1.9,streu:.01,n:1,w:13,durch:4,preis:0,ton:['magnum',.78]},
 keller:{name:'Kellerkind 40',typ:'mp',dmg:6.4,t:.115,mag:32,res:192,lade:1.6,streu:.06,n:1,w:10,durch:0,preis:2000,ton:['smg',.82]},
 vektor:{name:'Vektor .45',typ:'mp',dmg:4.6,t:.048,mag:28,res:252,lade:1.35,streu:.075,n:1,w:9,durch:0,preis:0,ton:['pdw',1.12]},
 hebel:{name:'Unterhebel 94',typ:'sniper',dmg:32,t:.58,mag:8,res:64,lade:1.9,streu:.01,n:1,w:13.5,durch:2,preis:2000,ton:['dmr',.9]},
 brecher:{name:'Brecher 8',typ:'schrot',dmg:6.4,t:.42,mag:8,res:56,lade:2.2,streu:.24,n:8,w:7.5,durch:2,preis:5800,ton:['schrot',1.1]},
 fal:{name:'FL-58',typ:'sturm',dmg:15,t:.165,mag:20,res:140,lade:2,streu:.03,n:1,w:14,durch:2,preis:7000,ton:['ak',.82]},
 bull:{name:'BP-90',typ:'sturm',dmg:7.4,t:.072,mag:36,res:252,lade:2.1,streu:.05,n:1,w:12.5,durch:1,preis:0,ton:['sturm',1.1]},
 riegel:{name:'Riegel 75',typ:'mg',dmg:12.5,t:.115,mag:75,res:300,lade:3.9,streu:.075,n:1,w:13,durch:2,preis:10000,lahm:.8,ton:['mg',.84]},
 donner:{name:'Donner .50',typ:'sniper',dmg:190,t:1.5,mag:4,res:28,lade:2.8,streu:0,n:1,w:18,durch:14,preis:0,lahm:.86,ton:['sniper',.76]},
 schiene:{name:'Schienenkanone',typ:'spezial',dmg:120,t:.95,mag:6,res:36,lade:2.4,streu:0,n:1,w:18,durch:20,preis:0,ton:['tesla',.7]},
 werfer:{name:'Werfer 6',typ:'spezial',dmg:8,t:.5,mag:6,res:30,lade:2.9,streu:.02,n:1,w:10.5,durch:0,preis:0,expl:48,ton:['rohr',1.35]},
 schlange:{name:'Schlange .357',typ:'pistole',dmg:13,t:.24,mag:6,res:60,lade:1.35,streu:.018,n:1,w:12,durch:1,preis:1800,ton:['magnum',1.18]},
 zwilling:{name:'Zwilling',typ:'pistole',dmg:4,t:.12,mag:24,res:192,lade:1.6,streu:.11,n:2,w:9.5,durch:0,preis:0,ton:['pistole',1.08]},
 nagler:{name:'Nagler',typ:'pistole',dmg:8.8,t:.15,mag:20,res:140,lade:1.4,streu:.02,n:1,w:11,durch:5,preis:0,ton:['pdw',.72]},
 trommel:{name:'Trommel 45',typ:'mp',dmg:6,t:.085,mag:60,res:240,lade:2.4,streu:.085,n:1,w:9.5,durch:0,preis:3300,ton:['smg',.9]},
 walze:{name:'Walze 64',typ:'mp',dmg:5.3,t:.07,mag:64,res:256,lade:1.9,streu:.07,n:1,w:10,durch:0,preis:0,ton:['pdw',.94]},
 stachel:{name:'Stachel 61',typ:'mp',dmg:3.8,t:.045,mag:22,res:264,lade:1,streu:.1,n:1,w:8.5,durch:0,preis:2000,ton:['uzi',1.22]},
 vierling:{name:'Vierling',typ:'schrot',dmg:5.2,t:.26,mag:4,res:52,lade:1.7,streu:.33,n:11,w:6,durch:3,preis:0,ton:['kurz',.92]},
 tuersteher:{name:'Türsteher 10',typ:'schrot',dmg:6.4,t:.62,mag:5,res:45,lade:1.8,streu:.17,n:7,w:9.5,durch:3,preis:3800,ton:['schrot',.88]},
 alpin:{name:'Alpin A1',typ:'sturm',dmg:7.4,t:.092,mag:40,res:240,lade:1.9,streu:.035,n:1,w:13,durch:1,preis:5200,ton:['sturm',1.06]},
 marine:{name:'Marine 16',typ:'sturm',dmg:9.4,t:.055,salve:3,mag:30,res:210,lade:1.7,streu:.02,n:1,w:14,durch:1,preis:0,ton:['stakk',.92]},
 bison:{name:'Büffel 17',typ:'sturm',dmg:12.5,t:.135,mag:25,res:175,lade:2,streu:.04,n:1,w:13,durch:2,preis:6500,ton:['ak',.9]},
 fluester:{name:'Flüsterer',typ:'sniper',dmg:17,t:.16,mag:20,res:120,lade:1.8,streu:.015,n:1,w:13,durch:2,preis:5200,ton:['pdw',.6]},
 muskete:{name:'Muskete 1812',typ:'sniper',dmg:260,t:1.3,mag:1,res:30,lade:1.5,streu:.02,n:1,w:15,durch:8,preis:0,ton:['kurz',.75]},
 kreissaege:{name:'Kreissäge 42',typ:'mg',dmg:6.6,t:.046,mag:120,res:360,lade:4,streu:.1,n:1,w:12,durch:1,preis:0,lahm:.8,ton:['rotor',.92]},
 schnecke:{name:'Schnecke 95',typ:'mg',dmg:10.2,t:.1,mag:75,res:300,lade:3.2,streu:.065,n:1,w:12.5,durch:1,preis:9000,lahm:.86,ton:['mg',1.08]},
 bogen:{name:'Kettenbogen',typ:'spezial',dmg:9,t:.12,mag:40,res:200,lade:2.1,streu:.03,n:1,w:9,durch:0,preis:0,kette:3,ton:['tesla',1.5]},
 lichter:{name:'Lichtschneider',typ:'spezial',dmg:6.2,t:.05,mag:90,res:270,lade:2.4,streu:0,n:1,w:12,durch:4,preis:0,ton:['uzi',1.5]},
 bass:{name:'Bassbrecher',typ:'spezial',dmg:9,t:.7,mag:8,res:48,lade:2.2,streu:.42,n:14,w:6.5,durch:8,preis:0,ton:['rohr',.8]},
 orgel:{name:'Raketenorgel',typ:'spezial',dmg:10,t:.34,mag:4,res:24,lade:3,streu:.05,n:1,w:12,durch:0,preis:0,expl:60,lahm:.85,ton:['rohr',1.12]},
 // Wunderwaffen: nur aus der Zufallskiste und selten. wun = was der Schuss ausloest (siehe wunder in mods.js)
 mahlstrom:{name:'Mahlstrom',typ:'spezial',dmg:10,t:1.5,mag:2,res:16,lade:2.8,streu:0,n:1,w:13,durch:0,preis:0,wun:'mahl',lahm:.9,ton:['tesla',.55]},
 frostbiss:{name:'Frostbiss',typ:'spezial',dmg:4,t:.8,mag:8,res:48,lade:2.3,streu:0,n:1,w:8.5,durch:9,preis:0,wun:'frost',ton:['tesla',1.7]},
 orkan:{name:'Orkan',typ:'spezial',dmg:14,t:1.15,mag:2,res:20,lade:2.6,streu:0,n:1,w:9.5,durch:12,preis:0,wun:'orkan',lahm:.9,ton:['rohr',.62]},
 disco:{name:'Discokugel',typ:'spezial',dmg:8,t:1.4,mag:2,res:14,lade:2.7,streu:0,n:1,w:12,durch:0,preis:0,wun:'disco',ton:['rohr',1.6]},
 // 0.136: neue Bauarten
 armbrust:{name:'Armbrust',typ:'sniper',dmg:95,t:.9,mag:1,res:30,lade:.95,streu:0,n:1,w:15,durch:3,preis:3000,ton:['sniper',1.7]},
 taser:{name:'Elektroschocker',typ:'pistole',dmg:13,t:.45,mag:8,res:56,lade:1.3,streu:.02,n:1,w:7.5,durch:0,preis:2400,kette:2,ton:['tesla',1.9]},
 blunder:{name:'Donnerbüchse',typ:'schrot',dmg:6.2,t:.9,mag:1,res:32,lade:1.15,streu:.42,n:18,w:6,durch:2,preis:3500,ton:['schrot',.72]},
 derby:{name:'Westentasche',typ:'pistole',dmg:26,t:.18,mag:2,res:60,lade:.85,streu:.03,n:1,w:7,durch:1,preis:1900,ton:['magnum',1.3]},
 kaiser:{name:'Kaiser 96',typ:'pistole',dmg:8.2,t:.15,mag:10,res:90,lade:1.35,streu:.02,n:1,w:13,durch:1,preis:1600,ton:['pistole',.86]},
 klempner:{name:'Klempner 41',typ:'mp',dmg:7.4,t:.13,mag:32,res:190,lade:1.7,streu:.05,n:1,w:10.5,durch:0,preis:2200,ton:['smg',.78]},
 zukunft:{name:'Zukunft 29',typ:'sturm',dmg:7,t:.09,mag:24,res:144,lade:2.3,streu:.03,n:1,w:14,durch:0,preis:0,expl:7,ton:['sturm',.8]},
 gatling:{name:'Gatling 1865',typ:'mg',dmg:15,t:.14,mag:90,res:270,lade:4.2,streu:.09,n:1,w:12,durch:2,preis:0,lahm:.72,ton:['mg',.72]},
 harpune:{name:'Harpune',typ:'spezial',dmg:130,t:.8,mag:3,res:27,lade:2.4,streu:0,n:1,w:14,durch:99,preis:0,ton:['rohr',1.7]},
 silvester:{name:'Silvesterbatterie',typ:'spezial',dmg:6,t:.19,mag:6,res:30,lade:2.8,streu:.34,n:1,w:9,durch:0,preis:0,expl:34,ton:['rohr',1.9]},
 laub:{name:'Laubbläser',typ:'spezial',dmg:2,t:.09,mag:80,res:240,lade:2.2,streu:.3,n:3,w:4.6,durch:9,preis:0,lahm:.9,ton:['flamme',1.5]},
 bolzen:{name:'Bolzenschuss',typ:'pistole',dmg:135,t:.5,mag:1,res:36,lade:1,streu:0,n:1,w:3.2,durch:0,preis:3400,ton:['magnum',.7]},
 pfeffer:{name:'Pfefferbüchse',typ:'pistole',dmg:16,t:.13,mag:6,res:54,lade:1.9,streu:.11,n:1,w:8.5,durch:0,preis:1700,ton:['magnum',1.15]},
 dreier:{name:'Dreier 93',typ:'pistole',dmg:6.6,t:.055,salve:3,mag:21,res:147,lade:1.35,streu:.045,n:1,w:11,durch:0,preis:0,ton:['pistole',1.12]},
 ksg:{name:'Doppelrohr 15',typ:'schrot',dmg:5.6,t:.5,mag:14,res:70,lade:3,streu:.2,n:7,w:8,durch:1,preis:0,ton:['schrot',.92]},
 // 0.137: je Art fuenf neue
 kolibri:{name:'Kolibri 5.7',typ:'pistole',dmg:5.1,t:.14,mag:20,res:160,lade:1.1,streu:.028,n:1,w:12.5,durch:2,preis:1500,ton:['pdw',1.25]},
 kniehebel:{name:'Kniehebel 08',typ:'pistole',dmg:9.2,t:.19,mag:8,res:80,lade:1.15,streu:.018,n:1,w:12.5,durch:1,preis:1300,ton:['pistole',.92]},
 jagd:{name:'Jagdpistole',typ:'pistole',dmg:88,t:.4,mag:1,res:40,lade:1.05,streu:0,n:1,w:15,durch:5,preis:2100,ton:['sniper',1.35]},
 signal:{name:'Leuchtpistole',typ:'pistole',dmg:10,t:.4,mag:1,res:36,lade:1.1,streu:.01,n:1,w:11,durch:0,preis:2600,expl:46,ton:['rohr',1.8]},
 janus:{name:'Janus',typ:'pistole',dmg:12,t:.3,mag:8,res:72,lade:1.55,streu:.06,n:2,w:11,durch:1,preis:0,ton:['magnum',.92]},
 oelkanne:{name:'Ölkanne M3',typ:'mp',dmg:7.6,t:.13,mag:30,res:180,lade:1.55,streu:.06,n:1,w:10,durch:0,preis:1900,ton:['smg',.74]},
 block45:{name:'Block 45',typ:'mp',dmg:7.9,t:.105,mag:25,res:200,lade:1.5,streu:.05,n:1,w:10.5,durch:1,preis:2900,ton:['smg',.86]},
 kompakt:{name:'Kompakt 5K',typ:'mp',dmg:4.9,t:.058,mag:30,res:240,lade:1.25,streu:.095,n:1,w:9,durch:0,preis:2400,ton:['smg',1.18]},
 rohrbruch:{name:'Rohrbruch II',typ:'mp',dmg:5.9,t:.108,mag:32,res:192,lade:1.45,streu:.075,n:1,w:9.5,durch:0,preis:1600,ton:['smg',.95]},
 neonmp:{name:'Neonwespe',typ:'mp',dmg:5.6,t:.066,mag:45,res:270,lade:1.7,streu:.055,n:1,w:11,durch:1,preis:0,ton:['pdw',1.35]},
 klapp:{name:'Klappschaft 12',typ:'schrot',dmg:5.6,t:.34,mag:8,res:56,lade:2.1,streu:.23,n:8,w:7.5,durch:1,preis:4400,ton:['schrot',1.04]},
 vollgas:{name:'Vollgas 12',typ:'schrot',dmg:3.4,t:.17,mag:24,res:120,lade:2.9,streu:.27,n:7,w:6.8,durch:1,preis:0,ton:['schrot',1.25]},
 abgesaegt:{name:'Abgesägte',typ:'schrot',dmg:4.4,t:.5,mag:4,res:48,lade:1.4,streu:.38,n:12,w:5.6,durch:2,preis:1800,ton:['kurz',1.08]},
 fuenfer:{name:'Zwölfender',typ:'schrot',dmg:5.1,t:.28,mag:12,res:60,lade:3.2,streu:.25,n:7,w:7,durch:1,preis:5400,ton:['schrot',.96]},
 drachen:{name:'Drachenodem',typ:'schrot',dmg:4.8,t:.6,mag:6,res:48,lade:1.9,streu:.28,n:10,w:6.8,durch:4,preis:0,ton:['schrot',.8]},
 durchsicht:{name:'Durchblick 36',typ:'sturm',dmg:7.8,t:.09,mag:30,res:210,lade:1.75,streu:.04,n:1,w:13,durch:1,preis:4900,ton:['sturm',.96]},
 winkel:{name:'Winkel 77',typ:'sturm',dmg:8.1,t:.094,mag:30,res:210,lade:1.95,streu:.032,n:1,w:13.5,durch:1,preis:5400,ton:['sturm',1.12]},
 wuestenfuchs:{name:'Wüstenfuchs',typ:'sturm',dmg:9,t:.112,mag:35,res:210,lade:2,streu:.048,n:1,w:12.5,durch:1,preis:4600,ton:['ak',1.08]},
 urahn:{name:'Urahn 44',typ:'sturm',dmg:10.4,t:.13,mag:30,res:180,lade:2.1,streu:.045,n:1,w:13,durch:2,preis:4200,ton:['ak',.86]},
 honigdachs:{name:'Honigdachs',typ:'sturm',dmg:9.4,t:.082,mag:30,res:210,lade:1.7,streu:.05,n:1,w:10.5,durch:1,preis:0,ton:['pdw',.68]},
 drachenauge:{name:'Drachenauge',typ:'sniper',dmg:46,t:.42,mag:10,res:70,lade:2.1,streu:.005,n:1,w:15.5,durch:4,preis:5600,ton:['dmr',.84]},
 kurzsicht:{name:'Kurzsichtig',typ:'sniper',dmg:118,t:1.1,mag:5,res:40,lade:2.4,streu:0,n:1,w:16.5,durch:9,preis:0,ton:['sniper',.92]},
 stillepost:{name:'Stille Post',typ:'sniper',dmg:92,t:.92,mag:5,res:45,lade:2,streu:0,n:1,w:15,durch:6,preis:6200,ton:['pdw',.5]},
 grosswild:{name:'Großwild 600',typ:'sniper',dmg:175,t:.34,mag:2,res:32,lade:2.1,streu:.008,n:1,w:14.5,durch:12,preis:0,ton:['kurz',.62]},
 spule:{name:'Spulengewehr',typ:'sniper',dmg:64,t:.5,mag:8,res:56,lade:2.2,streu:0,n:1,w:16,durch:10,preis:0,ton:['tesla',1.15]},
 obenrein:{name:'Obenrein 38',typ:'mg',dmg:12.5,t:.12,mag:30,res:240,lade:1.9,streu:.05,n:1,w:13.5,durch:2,preis:5800,lahm:.93,ton:['ak',.78]},
 pfanne:{name:'Pfanne 28',typ:'mg',dmg:10.2,t:.105,mag:94,res:282,lade:3.1,streu:.08,n:1,w:12,durch:1,preis:7800,lahm:.86,ton:['mg',.94]},
 leichtfuss:{name:'Leichtfuß 63',typ:'mg',dmg:8.3,t:.08,mag:75,res:300,lade:2.7,streu:.07,n:1,w:12,durch:1,preis:7200,lahm:.96,ton:['mg',1.2]},
 dampf:{name:'Dampfhammer 08',typ:'mg',dmg:11.5,t:.12,mag:200,res:400,lade:4.6,streu:.075,n:1,w:13.5,durch:2,preis:11000,lahm:.74,ton:['mg',.7]},
 taschenrotor:{name:'Taschenrotor',typ:'mg',dmg:5.4,t:.05,mag:120,res:360,lade:3.2,streu:.11,n:1,w:10.5,durch:1,preis:0,lahm:.92,ton:['rotor',1.2]},
 kegel:{name:'Kegelkanone',typ:'spezial',dmg:98,t:.85,mag:3,res:27,lade:2.5,streu:0,n:1,w:12.5,durch:14,preis:0,ton:['rohr',1.1]},
 farbbombe:{name:'Farbkanone',typ:'spezial',dmg:6,t:.24,mag:14,res:70,lade:2.3,streu:.05,n:1,w:10.5,durch:0,preis:0,expl:30,ton:['rohr',2.1]},
 mikrowelle:{name:'Mikrowelle',typ:'spezial',dmg:4.8,t:.06,mag:100,res:300,lade:2.5,streu:.12,n:1,w:7.5,durch:8,preis:0,lahm:.95,ton:['uzi',1.8]},
 tacker:{name:'Tackermonster',typ:'spezial',dmg:4.6,t:.075,mag:90,res:360,lade:2,streu:.11,n:3,w:9,durch:2,preis:0,ton:['pdw',1.05]},
 hochdruck:{name:'Hochdruckreiniger',typ:'spezial',dmg:4,t:.05,mag:150,res:450,lade:2.6,streu:.06,n:1,w:9,durch:10,preis:0,ton:['flamme',1.9]},
 kometen:{name:'Sternenregen',typ:'spezial',dmg:12,t:1.5,mag:2,res:16,lade:2.9,streu:0,n:1,w:14,durch:0,preis:0,wun:'komet',lahm:.92,ton:['tesla',.8]},
 /* Nur rund um Silvester in der Kiste: bindet Zombies an Raketen, sie steigen auf und platzen als Feuerwerk */neujahr:{name:'Neujahrsrakete',typ:'spezial',dmg:14,t:1.25,mag:3,res:21,lade:2.4,streu:0,n:1,w:14,durch:0,preis:0,wun:'rakete',fest:1,lahm:.94,ton:['rohr',1.25]}};
// Reserve: genug fuer mehrere Runden. Mindestens sieben volle Magazine, bei Sprengwaffen etwas weniger
for(const k in WAFFE){const w=WAFFE[k];if(k==='pistole'||w.wun)continue;const x=w.expl?1.95:2.35;w.res=Math.ceil(Math.max(w.res*x,w.mag*(w.expl||w.mag>99?4:7))/w.mag)*w.mag}
// An der Munitionskiste kostet es etwas mehr als an der Wand, dafuer geht jede Waffe. Bezahlt wird nur, was wirklich fehlt
export const resGr=w=>Math.round(WAFFE[w.id].res*(1+.5*(w.up||0))*(w.ak?1.6:1));
export const muniVoll=w=>w.id==='pistole'||w.res>=resGr(w);
export const muniK=w=>{const m=resGr(w)||1,f=Math.max(.15,Math.min(1,1-w.res/m));return Math.max(100,Math.round(muniP(w.id,w.up)*1.25*f/50)*50)};
export const muniP=(id,up)=>Math.round((WAFFE[id].preis||(WAFFE[id].wun?9000:0))*(up?.7:.35)/50)*50;
export const TYP={pistole:'Pistole',mp:'Maschinenpistole',schrot:'Schrotflinte',sturm:'Sturmgewehr',sniper:'Scharfschütze',mg:'Maschinengewehr',spezial:'Spezialwaffe'};
export const istPistole=id=>WAFFE[id].typ==='pistole';
export const WL=Object.keys(WAFFE);
// Echte Wunderwaffen: kommen nur aus der Zufallskiste, im Schnitt bei jedem 25. Mal (mit Glueck etwas oefter). l = was man noch nicht hat
export const ausKiste=(s,l,gl)=>{const w=s.pv?[]:l.filter(k=>WAFFE[k].wun&&!WAFFE[k].fest),f=!s.pv&&Sil.an()&&l.includes('neujahr');/* Rund um Silvester gibt es die Neujahrsrakete deutlich oefter */if(f&&s.rnd()<(gl?.09:.06))return'neujahr';return w.length&&s.rnd()<(gl?.065:.04)?w[Math.floor(s.rnd()*w.length)]:null};
/* Wie Juggernog: doppeltes Leben, sofort voll, und die Heilung setzt frueher und schneller ein. Weg, sobald man am Boden liegt */export const TONIC=4;export const PERK={tonic:{name:'Herz Tonic',text:'Verdoppelt deine Lebenspunkte und heilt sofort voll. Danach heilst du auch schneller. Weg, sobald du am Boden liegst',preis:2500,farbe:'#ff3b52'},mate:{name:'Turbo Mate',text:'Lädt doppelt so schnell nach, läuft schneller',preis:2000,farbe:'#3dff8a'},doppel:{name:'Schnellfeuer Shot',text:'Schießt viel schneller',preis:3500,farbe:'#ffc93f'},wind:{name:'Wachmacher',text:'Steht einmal von selbst wieder auf',preis:2000,farbe:'#59e6ff'},tasche:{name:'Packesel Punsch',text:'Trägt eine dritte Langwaffe',preis:4000,farbe:'#ff7a1f'},
 echo:{name:'Echo Cola',text:'Jeder fünfte Treffer wiederholt sich',preis:3000,farbe:'#b46bff'},magnet:{name:'Magnet Brause',text:'Power-ups fliegen zu dir und liegen länger',preis:1500,farbe:'#ff4a9e'},dorn:{name:'Dornen Spritz',text:'Wer dich trifft, wird schwer verletzt und betäubt',preis:2000,farbe:'#8fd13f'},glueck:{name:'Glücks Limo',text:'Mehr Power-ups, bessere Waffen aus der Fundkiste',preis:2500,farbe:'#e8ff4a'},strobe:{name:'Bomben Bowle',text:'Hechtsprung endet mit einer Explosion, Rutschen sprengt Zombies weg. Säure und Schleim machen dir nichts',preis:2500,farbe:'#a24dff'},kasse:{name:'Cash Cocktail',text:'20 % mehr Punkte',preis:2500,farbe:'#2fd6a0'},klinge:{name:'Messer Martini',text:'Dein Messer trifft doppelt so hart und weiter',preis:1500,farbe:'#c9d2de'}};
const WUNDER=new Set(['tesla','rotor','rohr','flamme','schiene','werfer','donner','riegel','bogen','lichter','orgel','kreissaege','bass','muskete','zukunft','gatling','harpune','silvester','laub','vollgas','grosswild','spule','taschenrotor','kegel','farbbombe','mikrowelle','tacker','hochdruck']);
// Die Bar: ab dieser Runde gibt es dort jeden Perk
export const BARAB=25;export function barKauf(s,id){const p=PERK[id]?.preis;if(!p||s.perk[id]||s.nah?.art!=='bar'||s.z.runde<BARAB)return false;if(s.geld<p){E(s,'zuTeuer',{});return false}s.geld-=p;perkAn(s,id);E(s,'gekauft',{x:s.h.x,z:s.h.z,art_:'perk',id});return true}
export const PERK5=['tonic','mate','doppel','wind','tasche'];
export const DROP={muni:['Volle Munition','#3dff8a'],insta:['Instakill','#ff3b52'],doppelt:['Doppelte Punkte','#ffc93f'],bombe:['Nuke','#ff7a1f'],herz:['Voll geladen','#59e6ff'],tempo:['Double Tap','#ff9d3c'],zimmer:['Zimmermann','#d9a05a'],verkauf:['Ausverkauf','#d18bff'],endlos:['Endlos-Magazin','#7dff9e']};
// Wie lange die Powerups wirken, in Sekunden. Alle anderen wirken sofort.
export const DAUER_={insta:20,doppelt:30,tempo:20,verkauf:30,endlos:15},PU=Object.keys(DROP);
export const DING={automat:{name:'Getränk',text:'Heilt 2 Leben',preis:200,ab:40},radio:{name:'Radio',text:'Lockt Zombies zehn Sekunden an',preis:300,ab:60},...Object.fromEntries(K.TSCHALT.map(id=>[id,{name:id,text:'',preis:0,ab:.35}])),boot:{name:'Boot',text:'Fahr damit zu den Inseln. Lenken mit der Laufrichtung, anlegen an jedem Steg',preis:0,ab:0},seil:{name:'Seilrutsche',text:'Bringt dich in Sekunden ans andere Ende',preis:0,ab:0},anlegen:{name:'Anlegen',text:'Hier an Land gehen',preis:0,ab:0},schranke:{name:'Türfalle',text:'25 Sekunden Blitze in der Tür: Zombies, die durchwollen, sterben',preis:1000,ab:70},melder:{name:'Feuermelder',text:'Wasser von der Decke: Zombies in der Nähe erstarren',preis:0,ab:75}};
// Vorbereitungszeit nach Runde r: anfangs 20 Sekunden, je Runde etwas weniger, nie unter 8
export const PAUSE=r=>Math.max(8,Math.round(20.5-r*.75));
export const PREIS={kiste:1500,verst:0,turm:2000,minen:1200,platte:600,muni:0};
// Zombie-Modus: was wo steht. e = braucht Strom
export{STATION}from'./karte.js?v=5ffc2894';import{STATION}from'./karte.js?v=5ffc2894';
// Deckung im Duell: x, z, Breite, Tiefe. Punktsymmetrisch, damit niemand einen Vorteil hat.
export const DECKUNG=[[0,0,3,1],[-5.2,-3,1,2.8],[5.2,3,1,2.8],[4.6,-4.6,2.6,1],[-4.6,4.6,2.6,1],[-9.2,1.4,2,1],[9.2,-1.4,2,1],[0,-8.4,3.2,1],[0,8.4,3.2,1],[-7.4,-9.2,1.3,1.3],[7.4,9.2,1.3,1.3],[7.6,-10,1,2.4],[-7.6,10,1,2.4]].map(([x,z,w,d])=>({x,z,w,d}));
const START=[[0,13.2],[0,-13.2],[-9.8,0],[9.8,0]],STARTI=[[0,12.9],[0,-12.9],[-8.8,0],[8.8,0]];export const irr=s=>!!(s.arena&&K.AK_[s.karte]?.irr);const start=(s,i)=>(irr(s)?STARTI:START)[i%4];
export const RUNDENWAFFE=['pistole','smg','schrot','sturm','magnum','ak','uzi','dmr','kurz','stakk','mg','wueste','sniper','hebel','keller','brecher','fal'];
export const neueWaffe=(id,voll=true)=>({id,mag:WAFFE[id].mag,res:voll?WAFFE[id].res:WAFFE[id].mag,up:0,mods:[],mc:{},ewig:id==='pistole'||undefined});
export const aktiv=s=>s.w.l[s.w.i];
/* Werte mit Aufsaetzen. w.auf hat nur die eigene Waffe ausserhalb vom PvP */export const stat=w=>w.auf?.length?Az.werte(WAFFE[w.id],w.auf):WAFFE[w.id];export const magGr=w=>{const m=Math.round(stat(w).mag);/* je Overdrive-Stufe 30 % mehr, mindestens aber MAGP Schuss, je nach Waffe */return Math.max(Math.round(stat(w).mag*(1+.3*w.up)),m+(w.up||0)*magPlus(w.id))*(w.ak?2:1)},/* Schnelle Waffen 10, Pistolen und Gewehre 5 bis 6, schwere 5. Nur was mit einem Schuss ganze Gruppen wegmacht, bekommt weniger */magPlus=id=>{const A=WAFFE[id];/* Wer nur ein oder zwei schwere Schuesse hat, wird sonst um ein Vielfaches staerker als alles andere */if(A.mag<3&&!A.wun&&!A.expl)return A.dmg*A.n>70?1:2;if(A.dmg*A.n>90&&A.mag<7&&!A.wun&&!A.expl)return 3;return A.wun||A.expl?A.mag>5?3:2:A.typ==='mg'||A.typ==='mp'?10:A.typ==='sturm'?8:A.typ==='pistole'?6:5};
/* Schadensfaktor je Overdrive-Stufe. Waffen mit winzigem Magazin gewinnen durch die Zusatzschuesse viel mehr als andere, weil das staendige Nachladen
   wegfaellt. Dieser Vorteil wird zum Teil vom Schaden abgezogen, sonst waere eine Jagdpistole die staerkste Waffe im Spiel */
const VFM={};export const vf=(id,up)=>{up|=0;const k=id+up;if(VFM[k])return VFM[k];const A=WAFFE[id];let v=Mo.VF[up]||1;if(up&&A&&!A.wun&&!A.expl){const T=m=>m/(m*A.t+A.lade),n=Math.max(Math.round(A.mag*(1+.3*up)),A.mag+up*magPlus(id)),F=T(n)/T(A.mag);if(F>1.4)v*=(1.4/F)**.8}return VFM[k]=v};
import*as Az from'./aufsatz.js?v=5ffc2894';import*as See from'./see.js?v=5ffc2894';import*as Pv from'./pvp.js?v=5ffc2894';
const GEG=s=>s.pv?Pv.gegner(s):Object.entries(s.koop?.mit||{}).filter(([,m])=>!m.unten),PVP=s=>!!s.d;
export const ZOMBIE=s=>s.art==='zombie',DUELL=s=>s.art==='duell',NEU=s=>s.art==='zombie'||s.art==='duell';

export function ausruesten(s){s.mw=[];s.h.pz=0;s.plT=0;s.w={l:[neueWaffe('pistole')],i:0,lad:0,cd:0,n:0,wi:0};s.ziel={x:0,z:0,an:false,hilf:true};s.kisteT=24;s.kisten=[];s.pd={};
 if(ZOMBIE(s)){s.z={runde:0,rest:0,ges:1,pause:10,spT:0,tuer:0,strom:0,wild:0,bretter:K.EIN.map(e=>e.art==='fenster'||e.art==='loch'?5:0),misT:22};s.stat=STATION;s.geld=1000;s.test=K.ZK[s.karte|0]?.test?1:0;if(s.test){s.z.runde=1;s.z.strom=1;s.z.od=1;s.z.misT=1e9;s.tGott=1}s.eq={gran:2,turm:0,mine:0,pl:0};s.wurf=[];s.turm=[];s.minen=[];s.serie=0;s.rep={};s.wunsch=[0,0];s.gn=0;s.geist=0;s.mz=[0,0,0,0];s.autos=K.FASS.map(([x,z])=>({x,z,rz:x,t:0,zust:0}));K.boxen(s);if(s.karte){[s.h.x,s.h.z]=K.nahe(s,(K.RAUM[0].x0+K.RAUM[0].x1)/2,(K.RAUM[0].z0+K.RAUM[0].z1)/2)}s.perk={};s.drops=[];s.fund=null;s.hu=null;s.hz=null;s.hzNo=0;s.kno=[];s.macht={insta:0,doppelt:0,tempo:0,verkauf:0,endlos:0};s.puS=0;s.puB=[];s.pu=[0,0];s.kiste=null;s.z.ki=Math.floor(s.rnd()*Math.max(1,K.KISTENORT.length));s.z.ku=0;s.z.kt=teddyZahl(s);s.z.kd=0;s.wunsch[8]=0;s.nah=null;s.letzt={};s.h.max=s.h.hp=Math.max(3,s.h.max-1);s.truhe=0}
 if(DUELL(s)){s.d={nr:0,pause:0,st:{},ziel:5,aus:0};s.autos=[];s.deckung=deckung_(s);s.h.max=s.h.hp=100;s.truhe=0;s.bl={}}}

// ---------- Strahl gegen Saeulen, Deckung und Autos. Liefert die freie Strecke.
export function frei_(s,x,z,w,L,autos,geh,o1=-1,o2=-1,nurHoch=0){if(!Pr.P.an)return strahl_(s,x,z,w,L,autos,geh,o1,o2,nurHoch);Pr.auf('sicht');const r=strahl_(s,x,z,w,L,autos,geh,o1,o2,nurHoch);Pr.zu('sicht');return r}
function strahl_(s,x,z,w,L,autos,geh,o1,o2,nurHoch){const vx=Math.sin(w),vz=Math.cos(w);let b=L,a=null;
 const kreis=(cx,cz,r)=>{const dx=cx-x,dz=cz-z,t=dx*vx+dz*vz;if(t<0)return 1e9;const q=dx*dx+dz*dz-t*t;return q>r*r?1e9:Math.max(0,t-Math.sqrt(r*r-q))};
 for(const p of SAEULEN){const t=kreis(p[0],p[1],SR);if(t<b)b=t}
 const D_=s.deckung;if(D_){const F=D_.n_===D_.length?D_.F_:flachD(D_);for(let i=0,o=0,n=D_.length;i<n;i++,o+=8){const hx=F[o+2],hz=F[o+3],dx=x-F[o],dz=z-F[o+1],/* Grobtest mit Umkreis: die meisten Kisten liegen weit neben der Linie */R2=hx*hx+hz*hz,tt=-(dx*vx+dz*vz),qq=dx*dx+dz*dz;if(qq-tt*tt>R2||qq>R2&&(tt<0||tt>b&&(tt-b)*(tt-b)>R2))continue;const fl=F[o+7];if(i===o1||i===o2||nurHoch&&!(fl&2)||(fl&1)&&!geh)continue;let ox=dx,oz=dz,ux=vx,uz=vz;if(F[o+6]>0){const c=F[o+4],g=F[o+5];ox=dx*c-dz*g;oz=dx*g+dz*c;ux=vx*c-vz*g;uz=vx*g+vz*c}
  let t0=0,t1=b;if(Math.abs(ux)<1e-6){if(Math.abs(ox)>hx)continue}else{let p=(-hx-ox)/ux,q=(hx-ox)/ux;if(p>q){const w=p;p=q;q=w}if(p>t0)t0=p;if(q<t1)t1=q}if(Math.abs(uz)<1e-6){if(Math.abs(oz)>hz)continue}else{let p=(-hz-oz)/uz,q=(hz-oz)/uz;if(p>q){const w=p;p=q;q=w}if(p>t0)t0=p;if(q<t1)t1=q}if(t0<=t1&&t0<b)b=t0}}
 if(s.arena)for(const[a_,b_,d]of K.KANTE){const v=vx*a_+vz*b_;if(v>1e-4){const t=(d+.9-x*a_-z*b_)/v;if(t>=0&&t<b)b=t}}
 if(autos)for(const k of s.autos)if(k.zust===0){const t=kreis(k.x,k.z,.95);if(t<b){b=t;a=k}}
 return[b,a]}
export const sicht=(s,a,b)=>{const d=hyp(b.x-a.x,b.z-a.z);return frei_(s,a.x,a.z,Math.atan2(b.x-a.x,b.z-a.z),d)[0]>=d-.05};
// Niemand kommt durch eine Wand oder aus der Karte: Bei schnellen Schritten (Sprung, Rueckstoss) zaehlt der letzte gute Platz
const inWand=(s,x,z)=>{const W_=waende(s.deckung);for(let i=0;i<W_.length;i++){const k=W_[i];if(Math.abs(x-k.x)<k.w/2+.6&&Math.abs(z-k.z)<k.d/2+.6&&K.drin_(k,x,z,-.03))return true}return false};
export function haltDrin(s,p){if(s.art!=='zombie'||!s.deckung)return;const gut=K.raumVon(p.x,p.z)>=0&&!inWand(s,p.x,p.z),a=p.gx,b=p.gz;if(a!==undefined&&hyp(p.x-a,p.z-b)<3){const d=hyp(p.x-a,p.z-b);if(gut&&d<.16){p.gx=p.x;p.gz=p.z;return}let zu=!gut;const n=Math.ceil(d/.18);for(let i=1;i<n&&!zu;i++)zu=inWand(s,a+(p.x-a)*i/n,b+(p.z-b)*i/n);if(zu){p.x=a;p.z=b;return}}if(gut){p.gx=p.x;p.gz=p.z}else if(a!==undefined&&K.raumVon(a,b)>=0){p.x=a;p.z=b}}
// Schiebt eine Figur aus der Deckung heraus
// Laeuft fuer jede Figur in jedem Schritt: darum ohne neue Objekte
// Alle Hindernisse einmal als flache Zahlenliste: x, z, halbe Breite, halbe Tiefe, Kosinus, Sinus, schraeg?, durchschiessbar/hoch
const flachD=D=>{const F=new Float64Array(D.length*8);D.forEach((k,i)=>{const o=i*8,sch=k.s!==undefined;F[o]=k.x;F[o+1]=k.z;F[o+2]=k.w/2;F[o+3]=k.d/2;F[o+4]=sch?k.c:1;F[o+5]=sch?k.s:0;F[o+6]=sch?1:0;F[o+7]=(k.fen||k.nied?1:0)|(k.hoch||k.wand?2:0)});D.F_=F;D.n_=D.length;return F};
export function drueck(s,p,r){if(s.arena)K.klemm(p);const D=s.deckung;if(!D)return;const F=D.n_===D.length?D.F_:flachD(D);let x=p.x,z=p.z;for(let o=0,n=F.length;o<n;o+=8){const dx=x-F[o],dz=z-F[o+1],hw=F[o+2],hd=F[o+3],m=hw+hd+r;if(dx>m||dx<-m||dz>m||dz<-m)continue;const c=F[o+4],g=F[o+5],sch=F[o+6]>0;let X=sch?dx*c-dz*g:dx,Z=sch?dx*g+dz*c:dz;const ox=hw+r-Math.abs(X),oz=hd+r-Math.abs(Z);if(ox>0&&oz>0){if(ox<oz)X+=ox*(X<0?-1:1);else Z+=oz*(Z<0?-1:1);if(sch){x=F[o]+X*c+Z*g;z=F[o+1]+Z*c-X*g}else if(ox<oz)x=F[o]+X;else z=F[o+1]+Z}}if(p===s.h&&s.stat&&!s.pv)for(const q of s.stat){const R=q.art==='verst'?1.08:q.art==='perk'||q.id==='automat'?.95:q.art==='bar'?1.05:0;if(!R)continue;const X=x-q.x,Z=z-q.z,e=hyp(X,Z);if(e<R&&e>.01){x=q.x+X/e*R;z=q.z+Z/e*R}}p.x=x;p.z=z}

export function nachladen(s){const w=aktiv(s);if(s.w.lad>0||w.mag>=magGr(w)||!(w.res>0||w.ewig))return false;s.w.lad=stat(w).lade*(w.ak?1.4:1)*(s.perk?.mate?.5:1);s.w.ladG=s.w.lad;E(s,'laden',{});return true}
export function wechsle(s,i){const n=s.w.l.length;if(n<2)return false;s.w.i=i===undefined?(s.w.i+1)%n:Math.min(i,n-1);s.w.lad=0;s.w.cd=.22;E(s,'wechsel',{});return true}
export function nimm(s,id,voll=true){const W=s.w,da=W.l.findIndex(w=>w.id===id);W.lad=0;W.cd=.25;if(da>=0){const w=W.l[da];w.mag=magGr(w);w.res=resGr(w);W.i=da;return}
 const n=neueWaffe(id,voll);if(!NEU(s)){if(W.l.length<2){W.l.push(n);W.i=W.l.length-1}else{W.l[1]=n;W.i=1}return}
 if(istPistole(id)){const p=W.l.findIndex(w=>istPistole(w.id));if(p<0)W.l.unshift(n);else W.l[p]=n;W.i=Math.max(0,p);return}
 const lang=W.l.filter(w=>!istPistole(w.id)).length;if(lang<langMax(s)){W.l.push(n);W.i=W.l.length-1;return}
 const i=istPistole(W.l[W.i].id)?W.l.findIndex(w=>!istPistole(w.id)):W.i;W.l[i]=n;W.i=i}
export const langMax=s=>s.perk?.tasche?3:2;

// Vom Spieler einstellbar: ruhe 0 bis 1 (wie weich das Zielen dem Daumen folgt), hilfe 0 bis 3 (aus, leicht, normal, stark)
export const ZIELEN={ruhe:1,hilfe:2};
export const DREH=7.5;// Kein Schuss geht weiter als zehn Grad an der Ziellinie vorbei
export const STREU=.17;export const kraft=s=>ZOMBIE(s)?1/1.15:.4*(1+s.zeit/170);
export function schiesse(s,dt){const W=s.w,h=s.h,z=s.ziel;W.cd-=dt;const w=aktiv(s);if(w.auf===undefined&&s.aufs){w.auf=!PVP(s)&&s.aufs[w.id]||null;if(w.auf&&w.mag>=WAFFE[w.id].mag)w.mag=magGr(w)}const A=stat(w);
 if(W.lad>0){W.lad-=dt;if(W.lad<=0){const n=Math.min(magGr(w)-w.mag,w.ewig?999:w.res);w.mag+=n;if(!w.ewig)w.res-=n;E(s,'geladen',{})}}
 if(s.unten||!(z.x||z.z)){/* Nur umschauen: Die Figur dreht sich mit Stick oder Maus, ohne zu zielen */if(!s.unten&&typeof z.schau==='number'){const a=h.blick0??h.blick;h.blick=a+dreh(z.schau,a)*(1-Math.exp(-dt*(z.maus?26:16)))}h.blick0=h.blick;W.dreht=0;W.zielt=0;W.trifft=0;return}
 let wi=Math.atan2(z.x,z.z);
 // Zielhilfe fuer den Daumen: zieht nur sanft mit. Der Zug waechst weich, bleibt klein und wechselt nie sprunghaft das Ziel.
 {const roh=wi;let soll=0,brw=0;if(z.hilf){const l=PVP(s)?GEG(s).map(q=>q[1]):s.g,B=PVP(s)?.27:0;let b=9,ze=null;for(const e of l){if(e.hp<=0||e.alter<.25||e.hirn>0)continue;const d=hyp(e.x-h.x,e.z-h.z);if(d>A.w+.5||d<.5)continue;const w=dreh(Math.atan2(e.x-h.x,e.z-h.z),roh),Bw=B||clamp(Math.atan2(1.8+(e.r||.4),d),.30,.66),k=(Math.abs(w)-(W.hz===e?.08:0))/Bw+(B?0:d*.02);if(Math.abs(w)<Bw&&k<b&&(PVP(s)?Du.sichtD(s,h,e)&&Du.sieht(s,h,W.wi??h.blick,e):sicht(s,h,e))){b=k;soll=w;ze=e;brw=Bw}}W.hz=ze;const q=Math.abs(soll)/(brw||1);{/* Nah am Gegner zieht sie ganz, weiter weg immer weniger. So gleitet die Waffe, statt einzurasten */const H_=ZIELEN.hilfe,kn=[0,.08,.42,.70][H_],x=clamp((q-kn)/(1-kn),0,1);soll*=!H_?0:(B?[0,.55,.88,.92][H_]:[0,.65,1,1][H_])*(1-x*x*(3-2*x))}W.hd=ze?hyp(ze.x-h.x,ze.z-h.z):0;
   // Kein Gegner mehr da: Die Waffe bleibt auf der Stelle und springt nicht zum Daumen zurueck. Erst wenn der Daumen sich dreht, gleicht sie sich an
   const rd=W.zielt>0&&W.roh0!==undefined?Math.abs(dreh(roh,W.roh0)):9;W.roh0=roh;if(!ze&&W.zielt>0&&W.zug){W.zug-=Math.sign(W.zug)*Math.min(Math.abs(W.zug),rd*.5,dt*(2.2-ZIELEN.ruhe*1.6));soll=W.zug}}
  // Zittern des Daumens glaetten, schnelle Drehungen gehen sofort durch
  const v0_=W.zielt>0&&W.gl!==undefined?dreh(roh,W.gl):0,v=Math.abs(v0_)<.022*ZIELEN.ruhe?0:v0_,f=z.hilf&&W.zielt>0&&W.gl!==undefined?1-Math.exp(-dt*(30-ZIELEN.ruhe*26+Math.max(0,Math.abs(v)-.10*ZIELEN.ruhe)*(120-ZIELEN.ruhe*78))*(z.hebel?clamp(z.hebel/46,.4,1):1)):1;
  // Die Figur dreht sich zum Ziel, statt umzuspringen. Schwere Waffen drehen traeger. In der Ego-Ansicht dreht die Kamera selbst.
  if(NEU(s)&&!z.ego&&!z.maus){const a=W.zielt>0&&W.gl!==undefined?W.gl:h.blick0??h.blick,r=dreh(roh,a),mx=DREH*(A.lahm||1)**2*dt;W.gl=a+clamp(r*(z.hilf?f:1),-mx,mx);W.dreht=Math.abs(dreh(roh,W.gl))}else{W.gl=f===1?roh:W.gl+v*f;W.dreht=0}W.zug=(W.zielt>0?W.zug||0:0);{const zm=dt*(3.2-ZIELEN.ruhe*3),zd=(soll-W.zug)*(1-Math.exp(-dt*(PVP(s)?9:14-ZIELEN.ruhe*5)));W.zug+=clamp(zd,-zm,zm)}wi=W.gl+W.zug}
 W.wi=wi;W.zielt=.25;h.blick=h.blick0=wi;
 // Liegt die Ziellinie auf einem Gegner? Mit dem Daumen wird nur dann geschossen, sonst schaut man sich einfach um.
 {const vx=Math.sin(wi),vz=Math.cos(wi);W.rw=z.weit?Math.min(A.w,Math.max(z.weit+(z.boden?.05:.5),z.hilf&&W.hd?W.hd+.6:0)):A.w;W.bo=z.weit&&z.weit<A.w-.05&&(z.hilf||z.boden)?z.weit:0;const D2=PVP(s),eig=D2&&h.auf>0?h.dk:-1,L=frei_(s,h.x,h.z,wi,W.rw,false,false,eig)[0];let b=L,ok=0;for(const e of PVP(s)?GEG(s).map(q=>q[1]):s.g){if(e.hp<=0||e.alter<.25||e.hirn>0)continue;const dx=e.x-h.x,dz=e.z-h.z,t=dx*vx+dz*vz;if(t>0&&(t<b+(ok?0:.12)||D2&&!ok&&t<W.rw&&e.auf>0&&Du.sichtD(s,h,e))&&(!D2||Du.sieht(s,h,wi,e))&&Math.abs(dx*vz-dz*vx)<(e.r||.42)+lang_(e,vx,vz)+(z.hilf?.34:z.kreuz?.12:.24)+(z.kreuz?0:t*.014)&&imKreuz(s,e,t)){b=t;ok=1;W.z1=e}}W.trifft=ok;W.weit=b;if(!ok)W.z1=null}
 // Akimbo: Die zweite Waffe sucht sich ein eigenes Ziel, seitlich oder schraeg vor dir. Die Hand auf dieser Seite zielt dann dorthin, die andere bleibt auf deiner Linie
 if(w.ak&&!PVP(s)&&!z.kreuz){W.a2T=(W.a2T||0)-dt;if(W.a2T<=0||W.z2&&(W.z2.hp<=0||W.z2.hirn>0)){W.a2T=.1;let b=1e9,q=null;for(const e of s.g){if(e.hp<=0||e.alter<.25||e.hirn>0||e===W.z1||e.zust==='reiss'||Kr.zu(s,e))continue;const d=hyp(e.x-h.x,e.z-h.z);if(d>A.w||d<.4)continue;const a=Math.abs(dreh(Math.atan2(e.x-h.x,e.z-h.z),wi));if(a>1.62||a*d<.5)continue;const g=d+a*2.4-(e===W.z2?1.6:0);if(g<b&&sicht(s,h,e)){b=g;q=e}}W.z2=q}
  const q=W.z2,r=q?dreh(Math.atan2(q.x-h.x,q.z-h.z),wi):0;
  /* Der Arm schwenkt wie ein echter Arm: faehrt an, bremst ab, hoechstens rund 6 Grad je Bild. Faellt das Ziel weg, bleibt er kurz dort, statt sofort zurueckzuspringen. Wechselt die Seite, geht es immer durch die Mitte */
  if(q){W.hz2=.32;W.hw2=wi+r}else W.hz2=Math.max(0,(W.hz2||0)-dt);let zu=q?r:W.hz2>0?dreh(W.hw2,wi):0;if(Math.abs(zu)>1.62)zu=0;const o=q?9:6,e_=Math.exp(-o*dt),c=(W.r2||0)-zu,t_=((W.v2||0)+o*c)*dt;W.v2=((W.v2||0)-o*t_)*e_;W.r2=zu+(c+t_)*e_;if(Math.abs(W.r2)<.002&&!zu)W.r2=W.v2=0;
  if(Math.abs(W.r2)>.03)W.s2=W.r2>0?1:-1;W.l2=q?hyp(q.x-h.x,q.z-h.z):(W.l2||0);W.da2=q&&Math.abs(r-W.r2)<.13?1:0;W.t2=r}else{W.z2=null;W.r2=W.v2=W.hz2=0;W.da2=0}
 /* Endless-Mag: auch eine ganz leere Waffe schiesst, solange es laeuft */if(s.macht?.endlos>0&&w.mag<1){w.mag=2;W.lad=0}
 if(!z.an||W.dreht>.45||(z.hilf||z.nurT)&&!z.frei&&!W.trifft&&!W.da2||s.sprung&&s.sprung.t<.18||W.cd>0||W.lad>0||s.plT>0||PVP(s)&&s.d.pause>0)return;
 if(w.mag<1){if(!nachladen(s)){W.cd=.35;E(s,'leer',{});if(!NEU(s)&&W.l.length>1){W.l.splice(W.i,1);W.i=0}}return}
 if(s.macht?.endlos>0)w.mag=Math.max(w.mag,2);else if(!Ki.sparen(s))w.mag--;W.n++;W.cd=(A.salve&&(W.sv=((W.sv||0)+1)%A.salve)===0?.27:A.t)*(w.ak?.56:1)/((s.perk?.doppel?1.45:1)*(s.rauch>0?1.25:1)*(s.macht?.tempo>0?1.6:1)*Ki.takt(s));if(PVP(s))h.laut=.7;const L2=W.da2&&(w.li>0?-1:1)===W.s2;feuer(s,h.x,h.z,L2?wi+W.t2:wi,w,true,z.fest?-A.streu*(A.n>1?.35:.55):0,L2?A.w:W.rw,PVP(s)&&h.auf>0?h.dk:-1,L2?0:W.bo)}
// Ein Schuss, auch fuer Mitspieler und Bot (dann nur Bild und Ton)
// bo: Abstand, in dem die Kugel in den Boden schlaegt (0 = fliegt weiter)
// Kriecher liegen lang am Boden: Von der Seite sind sie breiter zu treffen als von vorn
/* Ego-Ansicht: Geht das Fadenkreuz in dieser Entfernung wirklich durch den Koerper oder drueber und drunter vorbei? */const imKreuz=(s,e,t)=>{const z=s.ziel;if(!z?.kreuz)return true;const r=e.r||.42,o=z.hy?z.hy(e.x,e.z):0,a=z.y0+z.st*Math.max(0,t-r)-o,b=z.y0+z.st*(t+r)-o,ho=e.art==='zkrabb'?.8:1.86*Math.max(1,r/.42*.8);return Math.min(a,b)<ho+.06&&Math.max(a,b)>-.06};
const lang_=(e,vx,vz)=>e.art==='zkrabb'?.20+.62*Math.abs(Math.sin(e.blick||0)*vz-Math.cos(e.blick||0)*vx):0;
/* Pistolen ab Overdrive-Stufe 3 verschiessen Explosivmunition. Schnelle Pistolen haben kleinere Explosionen */
export const sprengW=(id,up)=>{const A=WAFFE[id];return!!A&&A.typ==='pistole'&&!A.expl&&!A.wun&&(up||0)>=3},sprengR=A=>Math.min(2.2,1.15+A.t*2.4),sprengS=A=>Math.min(26,A.dmg*A.n*.6);
export function feuer(s,x,z,wi,w,echt,streu=0,rw=0,eig=-1,bo=0){const A=stat(w);rw||=A.w;let ende_=rw;const li=w.ak?(w.li=w.li>0?-1:1):0;E(s,'abzug',{x,z,w:w.id,wi,up:w.up,fremd:!echt,li});const st=s.unten?0:1,treff=[],EP=st&&ZOMBIE(s)&&!s.pv&&sprengW(w.id,w.up);
 for(let i=0;i<A.n;i++){const a=wi+(s.rnd()+s.rnd()-1)*Math.min(STREU,A.streu+streu+(li?.055:0))*(w.up?.7:1)*(echt&&s.lieg?.6:1)*(echt?Ki.streu(s):1),[L,auto]=frei_(s,x,z,a,rw,echt&&!PVP(s),false,eig);let ende=L;const vx=Math.sin(a),vz=Math.cos(a),l=[];
  const ziele=PVP(s)?(echt?GEG(s).map(([k,m])=>({k,m,x:m.x,z:m.z,r:.42})):[]):s.g;
  for(const e of ziele){if(e.hp<=0||e.alter<.25||e.hirn>0)continue;const dx=e.x-x,dz=e.z-z,t=dx*vx+dz*vz;if(t<-.1||t>L+.15&&!(e.m?.auf>0&&t<rw&&frei_(s,x,z,a,t,false,false,eig,e.m.dk)[0]>=t-.3))continue;if(Math.abs(dx*vz-dz*vx)<e.r+.12+lang_(e,vx,vz)&&(!echt||imKreuz(s,e,t)))l.push([t,e])}
  l.sort((p,q)=>p[0]-q[0]);const mx=EP?1:1+A.durch+Math.min(3,w.up||0)+(echt?Ki.durch(s):0);let n=0,b_=bo&&L>=bo-.05;for(const[t,e]of l){if(n>=mx)break;n++;if(echt)treff.push([e,n]);if(n>=mx){ende=Math.max(.3,t-.1);b_=false}}if(b_)ende=Math.max(.3,bo*(A.n>1?.9+.2*s.rnd():1));
  ende_=ende;E(s,'kugel',{x0:x+vx*.7+vz*.21*li,z0:z+vz*.7-vx*.21*li,x1:x+vx*ende,z1:z+vz*ende,w:w.id,up:w.up,wand:!b_&&ende>=L-.01&&L<rw-.1,bo:b_?1:0,i});if(s.gh&&!b_)Geh.schuss(s,x,z,x+vx*ende,z+vz*ende);if(auto&&ende>=L-.01)s.triffAuto=auto}
 if(A.expl&&st){const x1=x+Math.sin(wi)*ende_,z1=z+Math.cos(wi)*ende_;if(s.pv){E(s,'explosionG',{x:x1,z:z1,r:2.9});if(echt)Pv.bumm(s,x1,z1,2.9,Pv.ichK(s),60)}else if(echt){s.bummW=1;bumm(s,x1,z1,2.9,A.expl*(1+.75*(Mo.VF[w.up||0]-1))*kraft(s)*Ki.kraft(s));s.bummW=0}else E(s,'explosionG',{x:x1,z:z1,r:2.9})}
 if(EP){const x1=x+Math.sin(wi)*ende_,z1=z+Math.cos(wi)*ende_,r=sprengR(A);if(echt){s.bummW=1;bumm(s,x1,z1,r,sprengS(A)*vf(w.id,w.up)*kraft(s)*Ki.kraft(s),null,1);s.bummW=0}else E(s,'explosionG',{x:x1,z:z1,r,kl:1})}
 if(A.wun&&st&&ZOMBIE(s)&&!s.pv)Mo.wunder(s,A.wun,x,z,wi,ende_,echt?'ich':s.wb||'fern',w.up||0);
 if(!st||!echt)return;const dmg=A.dmg*vf(w.id,w.up);if(treff.length&&!s.pv)Mo.treff(s,w,treff[0][0]);
 if(PVP(s)){const z=new Map();for(const[e]of treff)z.set(e.k,[e,(z.get(e.k)?.[1]||0)+1]);for(const[e,n]of z.values()){let v=s.pv?Pv.treffer(w.id,n):Du.treffer(w.id,n);if(s.pv){if(s.perk.echo&&(s.pvE=((s.pvE||0)+1)%5)===0)v*=2;Pv.hau(s,Pv.ichK(s),e.k,v);s.scha=(s.scha||0)+v;Pv.trefferGeld(s,v);Pv.mod(s,w,e.k,e.x,e.z,Pv.ichK(s))}else if(e.m.bot&&s.koop.rolle==='host')botTreffer(s,e.m,v,s.ichId);else s.pd[e.k]=Math.round(((s.pd[e.k]||0)+v)*10)/10;E(s,'pvpTreffer',{x:e.x,z:e.z,n:v,k:e.k})}return}
 for(const[e,n]of treff){if(e.hp>0){{const v=dmg*(n>1?.75:1)*kraft(s)*Ki.kraft(s,e);schaden(s,e,v*(s.macht?.insta>0&&e.art!=='zfett'?999:1),'kugelw');Ki.echo(s,e,v)}if(A.kette){let a=e;const schon=new Set([e.id]);for(let i=0;i<A.kette;i++){let b=3.4,q=null;for(const g of s.g)if(g.hp>0&&!schon.has(g.id)){const d=hyp(g.x-a.x,g.z-a.z);if(d<b){b=d;q=g}}if(!q)break;schon.add(q.id);E(s,'blitz',{x0:a.x,z0:a.z,x1:q.x,z1:q.z,q:i,te:1});schaden(s,q,dmg*.7*kraft(s)*Ki.kraft(s,q),'kugelw');a=q}}}}}

// Nahkampf im Zombie-Modus: geht von selbst, wenn einer direkt vor dir steht
export function messer(s){const h=s.h;let b=Ki.messerR(s),z=null;for(const e of s.g)if(e.hp>0&&e.alter>.4&&!(s.z?.letzt?.e===e.id&&!s.ziel?.an)){const d=hyp(e.x-h.x,e.z-h.z)-e.r;if(d<b&&(s.w.zielt<=0||Math.abs(dreh(Math.atan2(e.x-h.x,e.z-h.z),h.blick))<1.2)){b=d;z=e}}if(!z)return false;if(s.mz)s.mz[0]++;E(s,'messer',{x:h.x,z:h.z,w:Math.atan2(z.x-h.x,z.z-h.z)});schaden(s,z,(s.macht.insta>0?999:(9+s.z.runde)*(s.perk?.klinge?2:1)*Ki.kraft(s,z)),'messer');Ki.messer(s,z);return true}
// ---------- Zombies
export const zTempo=(id,r)=>{const k=((id*7919)%100)/100,q=clamp((r-3)/8,0,1);return k<q*.9?(k<q*.55-.10?3.7:2.8)+Math.min(.75,r*.03):1.35+k*.6};
// Jeder Zombie hat seine eigene Groesse: kleine sind flinker, grosse halten mehr aus
export const zGr=e=>e.art==='zombie'||e.art==='zkrabb'?.86+.36*(((e.id%46656)*7331%101)/100):1;
export const zLauf=(s,e)=>(e.hirn>0?1.45:1)*(e.art==='zfett'?1.8:e.art==='zkrabb'?3.3:e.art==='zspuck'?2:e.art==='zknall'?2.7:e.art==='zpanzer'?1.75:e.art==='zschrei'?2.4:e.art==='zgreif'?1.9:Sz.TEMPO[e.art]?Sz.TEMPO[e.art]:zTempo(e.id%46656,s.z.runde)*(1.12-.14*(zGr(e)-.86)/.36))*(e.eil>s.zeit?1.4:1)*(e.pupT>s.zeit?1.3:1)*(s.z.wild?1.25:1)*(s.spl?1.07:1)*(s.z.rest<1&&s.g.length<5?1.35:1)*(s.z.fl!=null?Fl.bremse(s,e):1);
// Runde 1 bis 9 gleichmaessig, bis 15 um 17 % je Runde, danach gleichmaessig weiter: gut ausgebaut soll man 30 oder 50 Runden schaffen
export const zHP=r=>r<9?8+(r-1)*5+(r-1)**2*.28:r<=15?65.9*1.17**(r-9):169*(1+.17*(r-15));
// Wie weit sind die Spieler mit ihren Upgrades? 0 = frisch, 1 = alles ausgebaut. Bots zaehlen wie der Schnitt der Menschen
/* Punkte von Grund auf (0.137.0): Jede Runde hat einen Topf je Spieler. Er waechst bis Runde 11 und bleibt dann gleich. Der Topf wird auf die Zombies verteilt, die im Schnitt auf jeden kommen.
   So verdient man allein, zu zweit und zu viert gleich viel, und spaete Runden ueberschuetten niemanden. Zusammen ungefaehr: Runde 5 = 9.000, Runde 10 = 30.000, Runde 15 = 57.000 */
export const TOPF=r=>r<11?500+440*r:5340+100*(r-11),TREFF=4;
export const killGeld=s=>{if(s.horde)return 20;const r=Math.max(1,s.z?.runde||1),n=Math.max(1,Math.min(8,spieler(s)));return Math.round(clamp(TOPF(r)*n/Math.min(160,anzahl(r,n))-30,40,130)/5)*5};
// Rundenbonus fuer alle, auch wer am Boden liegt oder zuschaut
export const rundBonus=r=>Math.min(1000,100+50*r),misGeld=r=>250+50*Math.min(20,r);
// Wie viele Batterien ein Treffer kostet: anfangs eine, spaeter und mit mehr Spielern mehr. Bruchteile sammeln sich an
export const zSchlag=s=>!s.z?1:1+Math.min(1.25,clamp((s.z.runde-7)*.09,0,1)+.1*(Math.min(4,spieler(s))-1)*Math.min(1,s.z.runde/8));
export const aua=(s,o)=>{o.sc_=(o.sc_||0)+zSchlag(s)-1;const x=Math.floor(o.sc_+1e-9);o.sc_-=x;return 1+x};
// Schuebe: Die Runde kommt in Wellen, jede groesser als die davor. Dazwischen kommen nur einzelne
export const schuebe=(ges,n)=>{const g=ges<10?1:clamp(Math.round(ges/(7+2*n)),2,6),l=Array.from({length:g},(_,i)=>1+.25*i),q=l.reduce((a,b)=>a+b,0);return l.map(v=>Math.max(1,Math.round(v/q*ges)))};
export const ATEM=r=>Math.max(4.5,8.5-r*.25);
export const BOSSRUNDE=r=>r>=6&&(r-6)%5===0;
// ---------- Horde: riesige Massen schwacher Zombies. Der Gastgeber fuehrt sie, s.hMax = wie viele zugleich
export const hordeZahl=(r,n)=>Math.min(1500,Math.round((70+r*45)*(1+.35*(n-1)))),HORDE_HP=.30;
function hordeOrt(s){const l=leute(s),R=[...s.z.da].map(i=>K.RAUM[i]).filter(r=>r&&!r.treppe);let b=null,g=-1;for(let v=0;v<9;v++){const r=R[Math.floor(s.rnd()*R.length)],x=r.x0+.8+s.rnd()*(r.x1-r.x0-1.6),z=r.z0+.8+s.rnd()*(r.z1-r.z0-1.6),d=Math.min(99,...l.map(m=>hyp(m.x-x,m.z-z)));if(K.raumVon(x,z)<0)continue;/* nie direkt neben oder im Blick, und nicht am anderen Ende der Karte */if(d>8.5&&d<34&&(d>17||!l.some(m=>sicht(s,m,{x,z}))))return K.nahe(s,x,z);const w=-Math.abs(d-15);if(d>9&&(b===null||w>g)){g=w;b=[x,z]}}return b?K.nahe(s,...b):null}
function hordeRein(s,n){for(let i=0;i<n&&s.z.rest>0;i++){const q=s.rnd(),r=s.z.runde,art=q<.88?'zombie':q<.96||r<3?'zkrabb':r>4&&q<.975?'zknall':r>5&&q<.985?'zfett':'zombie',e=zNeu(s,art),p=hordeOrt(s);e.hp=e.max=Math.max(1,Math.round(e.hp*HORDE_HP));if(p){e.x=p[0];e.z=p[1];e.zust='steigt';e.t=.5+s.rnd()*.7;e.frei=0}s.z.rest--}}
export const anzahl=(r,n)=>Math.min(140,Math.round((6+r*3.5+r*r*.16)*Math.min(1,.6+r*.05)*(1+Math.min(.6,.25+r*.03)*(n-1))));
export const leute=s=>[...(s.unten?[]:[s.h]),...(s.koop?Object.values(s.koop.mit).filter(m=>!m.unten):[])];
export const ort=K.ort,tuerZahl=()=>K.TUER.length;
// Treffergeld: zehn Punkte, hoechstens viermal je Zombie. Sonst wuerden zaehe Zombies und schnelle Waffen viel mehr bringen als alles andere. Beim Boss zaehlen 80 Treffer
export const trefferZaehlt=(o,s,e)=>{const G=o.gTr??=new Map(),t=G.get(e.id);if(t&&(s.zeit>=t[0]&&s.zeit-t[0]<.24||t[1]>=(e.art==='boss'?80:TREFF)))return false;if(G.size>400)G.clear();G.set(e.id,[s.zeit,(t?.[1]||0)+1]);return true};
export function treffGeld(s,e){if(s.horde&&e.art!=='boss')return;if(trefferZaehlt(s,s,e))geldFuer(s,10)}
export function geldFuer(s,n){n=Ki.geld(s,n);s.geld+=n*(s.macht.doppelt>0?2:1);s.punkte+=n}
const SERIE={25:'gran',50:'turm',90:'minen',140:'bombe'};
// Powerups wie beim Vorbild: wenige je Runde. Nach jedem braucht es mehr Kills bis zum naechsten, nur selten kommt eins einfach so
export function beute(s){const Z=s.z,n=spieler(s),mx=Z.runde<10?2:3;s.puS=(s.puS||0)+(s.perk?.glueck?1.4:1);if(Z.puR!==Z.runde){Z.puR=Z.runde;Z.puN=0}if(Z.puN>=mx||s.drops.length||s.zeit-(Z.puT??-99)<18)return false;Z.puM??=22+9*(n-1);if(!(s.puS>=Z.puM||s.puS>8&&s.rnd()<.012))return false;s.puS=0;Z.puN++;Z.puT=s.zeit;Z.puM=Math.min(110+20*(n-1),Z.puM*1.11);return true}
export function rundeLohn(s,r){const n=rundBonus(r);s.geld+=n;s.punkte+=n;E(s,'rundLohn',{n})}
export function zTod(s,e,q,qu){Ki.kill(s,e,q,qu);geldFuer(s,e.art==='boss'?1000:e.art==='zfett'?300:killGeld(s));if(s.horde&&(s.hoK=(s.hoK||0)+1)%10===0){/* Horde: Munition kommt mit den Kills */const w=aktiv(s),g=resGr(w);if(w.res<g)w.res=Math.min(g,w.res+Math.max(2,Math.ceil(magGr(w)*.6)))}Hu.tot(s,e);if(q!=='turm'&&q!=='hund'&&(!s.horde||s.hoK%6===0)){s.serie++;const p=SERIE[s.serie];if(p){gib(s,p);E(s,'serie',{n:s.serie,art_:p});if(s.serie>=140)s.serie=0}}if(e.art==='boss'){const p=s.bossArt==='krake'?(()=>{const[x,z]=Kr.ufer(e.x,e.z),l=hyp(x-e.x,z-e.z)||1;return{x:x+(x-e.x)/l*1.6,z:z+(z-e.z)/l*1.6}})():e;s.drops.push({art:'muni',x:p.x-.8,z:p.z,t:0},{art:'herz',x:p.x+.8,z:p.z,t:0})}else if(beute(s)){// Aus einem gemischten Beutel, damit nicht dreimal dasselbe kommt
  if(!s.puB?.length){s.puB=PU.map(k=>[s.rnd(),k]).sort((a,b)=>a[0]-b[0]).map(q=>q[1])}let i=s.puB.findIndex(k=>k!=='zimmer'||s.z.bretter.some((b,j)=>b<4&&(K.EIN[j].art==='fenster'||K.EIN[j].art==='loch')));if(i<0)i=0;s.drops.push({art:s.puB.splice(i,1)[0],x:e.x,z:e.z,t:0})}
 if(e.art==='zknall')s.linien.push({art:'zuend',x:e.x,z:e.z,t:.18})}
function gib(s,p){if(p==='gran')s.eq.gran=Math.min(6,s.eq.gran+2);if(p==='turm')s.eq.turm=Math.min(3,s.eq.turm+1);if(p==='minen')s.eq.mine=Math.min(9,s.eq.mine+3);if(p==='bombe')bombe(s)}
function bombe(s,fremd){for(const e of[...s.g])if(e.hp>0)schaden(s,e,e.art==='zfett'?60:e.art==='boss'?120:9999,fremd?'koop':'bombe');geldFuer(s,400);E(s,'grosseBombe',{x:s.h.x,z:s.h.z})}
// Verrammelte Fenster (Mission Barrikade): [Nummer, bis Runde]
export const zuF=(s,i)=>!!s.z.zu?.some(q=>q[0]===i);
export function verrammle(s,i){(s.z.zu??=[]).push([i,s.z.runde+4]);s.z.bretter[i]=5;for(const e of s.g)if(e.ein===i&&(e.zust==='reiss'||e.zust==='klett'))neuRein(s,e)}
function neuRein(s,e){const i=einstieg(s,e.art),n=K.EIN[i];Object.assign(e,{x:n.x,z:n.z,ein:i,alter:0,klemm:0,zust:n.art==='gully'?'steigt':n.art==='decke'?'faellt':'klett',skT:0,wp:null});e.t=EINT[e.zust]}
// Einstieg waehlen: offen, erreichbar und in der Naehe eines Spielers
// Jeder Einstieg merkt sich, wie oft er zuletzt dran war. So verteilen sich die Zombies ueber alle offenen Fenster und Loecher.
export const ZMAX=32;
function bossOrt(s){let b=-1e9,r=null;K.EIN.forEach((e,i)=>{if(!s.z.da.has(e.r)||K.durch(s,i)||zuF(s,i))return;const x=e.x+(e.nx||0)*2,z=e.z+(e.nz||0)*2,d=s.z.feld[K.zelle(x,z)];if(d>40||!K.frei(s,x,z,.2))return;const g=-Math.abs(d-13)+s.rnd()*4;if(g>b){b=g;r=[x,z]}});return r||K.ort(s,6,14,.9)}
function einstieg(s,art){const i=einstieg_(s,art),M=s.z.ez??=[],q=M[i]||[0,s.zeit];M[i]=[q[0]*Math.exp(-Math.max(0,s.zeit-q[1])/14)+1,s.zeit];return i}
function einstieg_(s,art){const f=s.z.feld,M=s.z.ez||[],last=i=>M[i]?M[i][0]*Math.exp(-Math.max(0,s.zeit-M[i][1])/14):0;if(!f)return 0;let sum=0;const l=[];const an={};for(const e of s.g)if(e.zust==='reiss'||e.zust==='klett')an[e.ein]=(an[e.ein]||0)+1;K.EIN.forEach((e,i)=>{if(!s.z.da.has(e.r)||zuF(s,i)||K.durch(s,i)||art!=='zkrabb'&&art!=='zombie'&&e.art==='decke'||(art==='zfett')&&e.art!=='loch'&&e.art!=='fenster')return;const d=f[K.zelle(e.x+(e.nx||0),e.z+(e.nz||0))];if(d>38||d<2)return;const nah_=Math.min(...leute(s).map(p=>hyp(p.x-e.x,p.z-e.z)));if(e.nx===undefined&&nah_<4)return;const g=(e.nx!==undefined?1:art==='zkrabb'?1.2:s.z.runde>4?.6:.35)/((1+last(i)*1.6)**2*(1+(an[i]||0)*1.5)*(1+d*.035));l.push([i,g]);sum+=g});let q=s.rnd()*sum;for(const[i,g]of l)if((q-=g)<=0)return i;if(l.length)return l[0][0];let b=-1e9,r=0;K.EIN.forEach((e,i)=>{if(!s.z.da.has(e.r)||K.durch(s,i)||zuF(s,i))return;const d=Math.min(...leute(s).map(p=>hyp(p.x-e.x,p.z-e.z)),30)-last(i)*6;if(d>b){b=d;r=i}});return r}
// Mit Faehigkeiten wird das Team viel staerker. Dafuer halten die Zombies mehr aus und es kommen mehr
/* Wen ein Boss angreift: der Naechste zuerst */export const leuteB=(s,e)=>leute(s).sort((a,b)=>hyp(a.x-e.x,a.z-e.z)-hyp(b.x-e.x,b.z-e.z));
export const splH=s=>s.spl?Math.min(2.2,1.2+.07*(s.z.runde-1)):1;
export const zHPn=s=>zHP(s.z.runde)*(1+Math.min(.16,s.z.runde*.02)*(spieler(s)-1))*splH(s);
export function zNeu(s,art){const i=einstieg(s,art),n=K.EIN[i],b=n.art==='fenster'||n.art==='loch',e=spawn(s,art,n.x-(b?n.nx*.8:0),n.z-(b?n.nz*.8:0));e.ein=i;e.hp=e.max=Math.round(zHPn(s)*(art==='zfett'?8:art==='zkrabb'?.6:art==='zknall'?.8:art==='zpanzer'?2.9:art==='zschrei'?1.4:art==='zgreif'?2.6:Sz.HP[art]?Sz.HP[art]:.78+.5*(zGr(e)-.86)/.36)*(s.z.wild?1.2:1));e.zust=b?s.z.bretter[i]>0?'reiss':'klett':n.art==='gully'?'steigt':'faellt';e.t=EINT[e.zust];return e}
const EINT={reiss:1.2,klett:.9,steigt:1.2,faellt:.75};
// Hereinkommen: Bretter abreissen, klettern, aus dem Gully steigen, von der Decke fallen
// Selten: Ein Zombie steigt aufs Podest und tanzt, zwei andere schauen zu und werfen Geld. Der Host fuehrt, Gaeste sehen es ueber den Zustand
const naechst=(s,x,z)=>{let d=1e9;for(const m of[...(s.unten||s.geist?[]:[s.h]),...Object.values(s.koop?.mit||{}).filter(m=>!m.unten&&!m.geist)])d=Math.min(d,hyp(m.x-x,m.z-z));return d};
export function tanzStart(s,dt,sofort){const Z=s.z;if(!Z.strom||Z.tz||s.koop?.rolle==='gast'||!sofort&&(Z.tzT=(Z.tzT??35+s.rnd()*45)-dt)>0)return false;Z.tzT=3;if(s.auftrag?.art==='zschutz'||s.boss)return false;
 for(const p of K.PROP){if(p.o!=='podest'||!Z.da.has(p.r))continue;const a=naechst(s,p.x,p.z);if(a<5.2||a>19)continue;
  const l=s.g.filter(e=>e.art==='zombie'&&e.hp>0&&e.zust==='komm'&&e.alter>1.5&&!(e.starr>0)&&!(e.hirn>0)&&!e.elite&&hyp(e.x-p.x,e.z-p.z)<11&&naechst(s,e.x,e.z)>3.5&&sicht(s,e,p)).sort((a,b)=>hyp(a.x-p.x,a.z-p.z)-hyp(b.x-p.x,b.z-p.z));if(l.length<3)continue;
  const o=[[0,2.2],[2,0],[-2,0],[0,-2]].map(([x,z])=>[[p.x+x+(x?0:.8),p.z+z+(z?0:.8)],[p.x+x-(x?0:.8),p.z+z-(z?0:.8)]]).find(q=>q.every(([x,z])=>K.frei(s,x,z,.25)));if(!o)continue;
  Z.tz={bis:s.zeit+20,da:0};Z.tzT=110+s.rnd()*120;l.slice(0,3).forEach((e,i)=>{e.zust=i?'schau':'tanz';e.t=30;e.tzH=e.hp;e.tzX=i?o[i-1][0]:p.x+.05;e.tzZ=i?o[i-1][1]:p.z+.42});return true}return false}
export function tanzEnde(s){s.z.tz=null;for(const e of s.g)if(e.zust==='tanz'||e.zust==='schau'){e.zust='komm';e.t=0;e.skT=0;e.wp=null}}
export function tanzen(s,e,dt){let p=null,b=1e9;for(const q of K.PROP)if(q.o==='podest'){const d=hyp(q.x-e.x,q.z-e.z);if(d<b){b=d;p=q}}const tz=s.z.tz;e.t=0;/* sonst uebernimmt der Gast das Ende nicht */
 if(s.koop?.rolle!=='gast'){if(!tz||!p||s.zeit>tz.bis||e.hp<e.tzH-.01||naechst(s,e.x,e.z)<3.6||(tz.n=(tz.n||0)+1)%20===0&&(!s.g.some(q=>q.hp>0&&q.zust==='tanz')||!s.g.some(q=>q.hp>0&&q.zust==='schau')))return tanzEnde(s);
  const x=e.tzX-e.x,z=e.tzZ-e.z,d=hyp(x,z);if(d>.12){const v=Math.min(d,dt*Math.min(2.2,zTempo(e.id,s.z.runde)));e.x+=x/d*v;e.z+=z/d*v;e.blick=Math.atan2(x,z);e.lauf=1;if(e.zust==='schau')drueck(s,e,.3);if(b>1.5||e.zust==='schau')return}else if(e.zust==='tanz'&&!tz.da){tz.da=1;tz.bis=s.zeit+13}}
 if(!p)return;e.lauf=0;const w=e.zust==='tanz'?s.zeit*1.3+Math.sin(s.zeit*2.1)*.7:Math.atan2(p.x-e.x,p.z-e.z);if(e.zust==='tanz'||b<3.2)e.blick=Math.atan2(Math.sin(w),Math.cos(w))}
export function zEin(s,e){const z=e.zust;if(!(z in EINT))return false;const pas=n=>z==='steigt'?n.art==='gully':z==='faellt'?n.art==='decke':n.nx!==undefined;if(e.ein===undefined||!K.EIN[e.ein]||!pas(K.EIN[e.ein])){let b=1e9;e.ein=0;K.EIN.forEach((n,i)=>{if(!pas(n))return;const d=hyp(n.x-e.x,n.z-e.z);if(d<b){b=d;e.ein=i}})}
 const n=K.EIN[e.ein],gast=s.koop?.rolle==='gast';e.lauf=0;if(n.nx!==undefined)e.blick=Math.atan2(n.nx,n.nz);
 if(z==='klett'&&n.nx!==undefined){const k=1-clamp(e.t/EINT.klett,0,1),d=-.8+1.9*k;e.x=n.x+n.nx*d;e.z=n.z+n.nz*d}
 if(e.t<=0){if(z==='reiss'){if(gast){e.t=.5;return true}s.z.bretter[e.ein]=Math.max(0,s.z.bretter[e.ein]-1);E(s,'brett',{x:n.x,z:n.z});if(s.z.bretter[e.ein]<1){e.zust='klett';e.t=EINT.klett}else e.t=1.1}else{if(z==='faellt')E(s,'plumps',{x:e.x,z:e.z});e.zust='komm';e.t=0}}
 return true}
// Breite Sicht: passt der ganze Koerper durch, nicht nur ein duenner Strahl?
const breit=(s,a,x,z,r)=>{const d=hyp(x-a.x,z-a.z);if(d<.05)return true;const w=Math.atan2(x-a.x,z-a.z),c=Math.cos(w)*r,i=Math.sin(w)*r;for(const q of[1,-1])if(frei_(s,a.x+c*q,a.z-i*q,w,d,false,true)[0]<d-.05)return false;return true};
export const gerade=(s,m,q)=>breit(s,m,q.x,q.z,.43)&&!fassWeg(s,m,q.x,q.z);
// Liegt eine Tonne im Weg? Man muss mit etwas Abstand vorbei, sonst laeuft man sich an ihr fest
const fassWeg=(s,m,x,z)=>{const dx=x-m.x,dz=z-m.z,l=dx*dx+dz*dz||1;for(const a of s.autos){const t=((a.x-m.x)*dx+(a.z-m.z)*dz)/l;if(t<=0)continue;const u=Math.min(1,t);if(hyp(m.x+dx*u-a.x,m.z+dz*u-a.z)<1.27)return true}return false};
export const wegBreit=(s,m,f)=>K.wegpunkt(s,f,m.x,m.z,(x,z)=>breit(s,m,x,z,.44)&&!fassWeg(s,m,x,z));
export function weg(s,e,Z,gx,gz,d){const F=Z.obj?s.z.feldO||s.z.feld:Z===s.z.lock?s.z.feldO||s.z.feld:e.zF||s.z.feld;
 if((e.skT=(e.skT||0)-1)<0){e.skT=8+(e.id%6);e.sieht=d<13&&sicht(s,e,Z);e.frei=e.sieht&&!(e.umweg>s.zeit)&&breit(s,e,Z.x,Z.z,d<1.4?.16:.36);e.wp=!e.frei&&F?K.wegpunkt(s,F,e.x,e.z,(x,z)=>breit(s,e,x,z,.36)):null}
 if(e.frei||!F)return[gx,gz];if(!e.wp)return e.sieht?[gx,gz]:K.richtung(s,F,e.x,e.z)||[gx,gz];
 const x=e.wp[0]-e.x,z=e.wp[1]-e.z,l=hyp(x,z);if(l<.3){e.skT=0;return K.richtung(s,F,e.x,e.z)||[gx,gz]}return[x/l,z/l]}
// Schutz-Mission: Zombies in der Naehe gehen auf das Geraet los
export function zZiel(s,e,Z){if(e.hirn>0){const o=Mo.opfer(s,e);if(o)return o}const A=s.auftrag;if(A?.art!=='zschutz'){const l=s.z.lock;if(l&&e.art!=='boss'&&hyp(l.x-e.x,l.z-e.z)<16&&hyp(Z.x-e.x,Z.z-e.z)>1.8)return l;return Z}const p=A.p[0],a=hyp(p.x-e.x,p.z-e.z),b=hyp(Z.x-e.x,Z.z-e.z);return(e.id%3&&a<16||a<b)&&b>1.6?Object.assign(p,{obj:1,vx:0,vz:0}):Z}
export function zHau(s,Z,e){if(Z.opfer){if(s.koop?.rolle!=='gast')Mo.beiss(s,Z);return}if(!Z.obj||s.koop?.rolle==='gast')return;Z.f=Math.max(0,Z.f-(dickZ(e)?.09:.03));E(s,'objAua',{x:Z.x,z:Z.z})}
const dickZ=e=>e.art==='zfett'||e.art==='boss';
export function vorrat(w){w.mag=magGr(w);w.res=resGr(w)}
// Ab und zu wird der Beste der Runde gejagt: etwa 14 Sekunden lang, danach mindestens 30 Sekunden Ruhe
function jagd(s){const Z=s.z,l=lebende(s);if(s.koop?.rolle==='gast')return;/* Nicht in der Pause und nicht, wenn nur noch die letzten paar uebrig sind */const da=s.g.reduce((a,e)=>a+(e.hp>0&&e.art!=='boss'),0),uebrig=Z.rest+da;if(l.length<2||Z.runde<2){Z.best='';return}if(Z.pause>0||da<4||uebrig<(Z.best?8:14)){if(Z.best){Z.best='';Z.bestT=s.zeit+20}return}if(Z.best){if(s.zeit>Z.bestT||!l.includes(Z.best)){Z.best='';Z.bestT=s.zeit+30+s.rnd()*25}return}if(Z.bestR!==Z.runde){Z.bestR=Z.runde;Z.stand={};for(const k of l)Z.stand[k]=punkte_(s,k);Z.bestT=Math.max(Z.bestT||0,s.zeit+15);return}if(s.zeit<Z.bestT)return;let b='',g=149;for(const k of l){const p=punkte_(s,k)-(Z.stand[k]||0);if(p>g){g=p;b=k}}Z.best=b;Z.bestT=s.zeit+(b?14:8);if(b)E(s,'jagd',{k:b})}
const punkte_=(s,k)=>k===(s.ichId||'host')?s.verd||0:s.koop.mit[k]?.verd??s.koop.mit[k]?.tb?.[1]??0;
// ---------- Fundkiste: steht jedes Mal woanders. Nach vier bis acht Malen kommt statt einer Waffe der Teddy, und sie zieht um.
// Der Gastgeber fuehrt Buch: ki = Platz (-1 = gerade unterwegs), ku = so oft benutzt, kt = beim wievielten Mal der Teddy kommt
export const kistenNr=s=>s.z.ki??0;const teddyZahl=s=>4+Math.floor(s.rnd()*5);
export const kistePlatz=i=>STATION.find(q=>q.art==='kiste'&&q.nr===i);
export function kisteBenutzt(s){const Z=s.z;if(s.koop?.rolle==='gast'||Z.ki<0||Z.kd>0||s.macht?.verkauf>0)return;if(++Z.ku>=Z.kt)Z.kd=4.4}
const teddyJetzt=s=>!(s.macht?.verkauf>0)&&s.z.ku+1>=s.z.kt;
function kisteSchritt(s,dt){const Z=s.z;if(Z.kd>0&&(Z.kd-=dt)<=0){if(s.kiste&&s.kiste.id!=='teddy'){Z.kd=.5;return}Z.kd=0;const alt=Z.ki;Z.kalt=alt;Z.ki=-1;Z.kw=6;kisteWeg(s,alt)}
 if(Z.ki<0&&(Z.kw=(Z.kw??3)-dt)<=0){const l=K.KISTENORT.map((_,i)=>i).filter(i=>i!==Z.kalt);Z.ki=l[Math.floor(s.rnd()*l.length)]??0;Z.ku=0;Z.kt=teddyZahl(s);kisteNeu(s,Z.ki)}}
export function kisteWeg(s,i){const q=kistePlatz(i);if(s.kiste){if(s.kiste.id!=='teddy')s.geld+=s.kiste.p||0;s.kiste=null}if(q)E(s,'kisteWeg',{x:q.x,z:q.z,q:q.q||0})}
export function kisteNeu(s,i){const q=kistePlatz(i);if(q)E(s,'kisteNeu',{x:q.x,z:q.z,r:q.r})}
export const da_=(s,q)=>s.pv?Pv.darfStation(s,q):q.art==='bar'?s.z.runde>=BARAB:q.art!=='kiste'||q.nr===kistenNr(s);
export function zombie(s,dt){if(s.pv)return Pv.schritt(s,dt);if(s.test)testRaum(s,dt);funde(s,dt);const h=s.h,Z=s.z,gast=s.koop?.rolle==='gast';s.ruhe+=dt;
 if(Z.runde!==Z.alt){Z.alt=Z.runde;const p=s.w.l.find(w=>w.id==='pistole');if(p)p.res=Math.max(p.res,WAFFE.pistole.res);if(Z.runde>1)s.eq.gran=Math.min(6,s.eq.gran+2);s.repG=0;if(s.geist)zurueck(s)}
 if((Z.feT=(Z.feT||0)-dt)<=0){Z.feT=.34;const l=leute(s);if(l.length)Z.feld=K.feld(s,K.SEE?l.map(See.anker):l,Z.feld);/* Fuer jeden Spieler ein eigenes Wegfeld, damit Zombies auch zu ihm finden, wenn ein anderer naeher steht. Je Durchgang eins */if(s.koop&&l.length>1){const L_=lebende(s),F_=Z.felder??={},i=Z.feN=((Z.feN||0)+1)%L_.length;for(const k of L_)if(!F_[k]||k===L_[i]){const m=k===(s.ichId||'host')?h:s.koop.mit[k];F_[k]=K.feld(s,[K.SEE?See.anker(m):m],F_[k])}for(const k in F_)if(!L_.includes(k))delete F_[k]}else Z.felder=null;jagd(s);if(Z.letzt&&Z.lock&&!Z.lock.obj&&Z.lock.von===Z.letzt.m)Z.feT=Math.min(Z.feT??.3,.3);Z.feldO=s.auftrag?.art==='zschutz'?K.feld(s,s.auftrag.p):Z.lock?K.feld(s,[Z.lock]):null}if(Z.lock&&(Z.lock.t-=dt)<=0)Z.lock=null;
 if(s.ruhe>(s.z.runde>7?6:s.z.runde>4?4.5:3.2)-Ki.ruhe(s)-(s.perk?.tonic?1.2:0)&&h.hp<h.max&&!s.unten){s.reg=(s.reg||0)+dt;if(s.reg>(s.perk?.tonic?.6:1.3)){s.reg=0;h.hp++}}
 for(const k in s.macht)if(s.macht[k]>0)s.macht[k]-=dt;
 if(!gast){if(Z.pause>0){Z.pause-=dt;if(Z.pause<=0){Z.runde++;if(Z.zu)Z.zu=Z.zu.filter(q=>q[1]>Z.runde);Z.wild=0;Z.ges=Z.rest=s.horde?hordeZahl(Z.runde,spieler(s)):Math.min(160,Math.round(anzahl(Z.runde,spieler(s))*(s.spl?1.25:1)));Z.fett=Z.runde>5&&Z.runde%3===0?Math.ceil(Z.runde/8)+(spieler(s)>2?1:0):0;Z.boss=BOSSRUNDE(Z.runde)?1:0;Z.spT=.5;Z.sl=schuebe(Z.ges,spieler(s));Z.sk=Z.sl.shift();Z.ph=0;Z.phT=0;E(s,'runde',{n:Z.runde,boss:Z.boss})}}
  else{const r=Z.runde,n_=spieler(s),mx=s.horde?Math.min(s.hMax||150,60+r*30):Math.min(s.zMax||ZMAX,r<8?5+Math.round(r*1.6)+Math.round((1+r*.25)*(n_-1)):10+r+3*(n_-1));
   if(s.horde&&Z.feld&&Z.rest>0&&s.g.length<mx&&(Z.hT=(Z.hT||0)-dt)<=0){Z.hT=.16;hordeRein(s,Math.min(4+Math.floor(r/3),mx-s.g.length))}if(Z.boss&&!s.boss&&Z.rest<Z.ges*.7&&Z.feld){Z.boss=0;const[x,z]=bossOrt(s);s.bossArt=K.SEE&&Math.floor((r-6)/5)%2===0?'krake':ZBL[(Math.floor((r-6)/5)+(s.saat||0))%ZBL.length];const ZB=ZBOSS[s.bossArt];s.warte=1.8;const b=s.boss=spawn(s,'boss',x,z);if(s.bossArt==='krake')Kr.rein(s,b);b.r=ZB.r;b.hp=b.max=Math.round(zHP(r)*Math.min(30,20+(r-6)*.8)*ZB.hp*(1+.65*(spieler(s)-1)));E(s,'boss',{x,z})}
   const pf_=s.auftrag?.pf;/* Schub vorbei: durchatmen, waehrend einzelne nachkommen. Dann der naechste, groessere Schub */if(!pf_&&Z.sl?.length&&Z.sk<=0){Z.phT+=dt;if(!Z.ph&&(s.g.length<=3+n_||Z.phT>16)){Z.ph=1;Z.phT=0}else if(Z.ph&&(Z.phT>ATEM(r)||Z.rest<=Z.sl[Z.sl.length-1]*.5)){Z.ph=0;Z.phT=0;Z.sk=Z.sl.shift();if(!Z.sl.length)Z.sk=999;Z.spT=.2;Z.sn=(Z.sn||0)+1;E(s,'schub',{l:Z.sl.length?0:1})}}const ruh_=!pf_&&Z.ph===1;if(Z.rest>0&&s.g.length<(pf_?Math.min(mx*.45,7+2*n_):ruh_?Math.min(mx,2+n_+Math.floor(r/5)):mx)&&!s.horde&&(Z.spT-=dt)<=0&&Z.feld){Z.spT=pf_?1.5/(1+.25*(n_-1)):ruh_?1.3:Math.max(.1,.7*(1.5-Math.min(r,7)*.057-r*.09)/(1+Math.min(.4,.1+r*.04)*(n_-1)));if(!ruh_)Z.sk--;const q=s.rnd(),art=Z.fett>0&&Z.rest<Z.ges*.7?'zfett':r>3&&q<.13+.02*n_?'zkrabb':r>5&&q<.22+.03*n_?'zknall':r>6&&q<.32+.04*n_?'zspuck':r>7&&q>.93?'zpanzer':r>7&&q>.885&&!s.g.some(e=>e.art==='zschrei')?'zschrei':r>5&&q>.86&&q<.93&&s.g.filter(e=>e.art==='zgreif').length<(n_>2?2:1)?'zgreif':'zombie';const sz=s.exp&&r>2&&art==='zombie'&&s.rnd()<Math.min(.2,.07+r*.008)?Sz.wahl(s):null;if(art==='zfett')Z.fett--;zNeu(s,sz||art);Z.rest--}
   // Wer festhaengt oder zu weit weg ist, kommt an einer anderen Stelle neu herein
   for(const e of s.g)if(e.hp>0&&e.art!=='boss'&&e.zust==='komm'){e.fT=(e.fT||0)+dt;if(e.fT>1.6){const w=hyp(e.x-(e.fx??1e3),e.z-(e.fz??1e3)),f=Z.feld?.[K.zelle(e.x,e.z)]??0;e.fT=0;e.klemm=w<.45&&f>2&&!(e.pause>0)?(e.klemm||0)+1:0;if(e.klemm===1||e.klemm===2){e.umweg=s.zeit+2.5;e.skT=0}else if(e.klemm>3||f>46){/* Nie vor den Augen eines Spielers verschwinden: Wer zu sehen ist, wird nur ein Stueck weitergeschoben */if(leute(s).some(p=>hyp(p.x-e.x,p.z-e.z)<19)){if(e.klemm>3){let g=1e9,o=null;for(let v=0;v<14;v++){const a=s.rnd()*6.283,r=.5+s.rnd()*.9,x=e.x+Math.sin(a)*r,z=e.z+Math.cos(a)*r,q=Z.feld?.[K.zelle(x,z)]??99;if(q<g&&K.frei(s,x,z,e.r*.8)){g=q;o=[x,z]}}if(o)[e.x,e.z]=o;e.klemm=1;e.umweg=s.zeit+1.5}}else neuRein(s,e)}e.fx=e.x;e.fz=e.z}}
   tanzStart(s,dt);
   if(s.boss&&s.warte<=0&&s.bossArt!=='krake'){const e=s.boss;e.fT=(e.fT||0)+dt;if(e.fT>5){e.fT=0;if(hyp(e.x-(e.fx??1e3),e.z-(e.fz??1e3))<.6&&hyp(e.x-h.x,e.z-h.z)>5){[e.x,e.z]=K.ort(s,4,9,.6);E(s,'plumps',{x:e.x,z:e.z})}e.fx=e.x;e.fz=e.z}}
   if(Z.rest<1&&!s.g.length&&!Z.boss&&!s.auftrag?.pf){Z.pause=PAUSE(r)+(s.solo?0:4);Z.wild=0;for(const m of Object.values(s.bots||{}))Bots.rein(m,rundBonus(r));E(s,'rundeEnde',{n:r});rundeLohn(s,r)}}Auf.schritt(s,dt)}Geh.schritt(s,dt);Hu.schritt(s,dt);
 for(const p of s.drops){p.t+=dt;if(!s.unten&&p.t<90&&hyp(p.x-h.x,p.z-h.z)<1.1){sammle(s,p);Ki.beute(s,p)}}s.drops=s.drops.filter(p=>p.t<(s.perk?.magnet?32:20));
 // Was ist in Reichweite? Tueren zuerst, dann Stationen
 if(s.auftrag?.art==='zgen'&&!s.unten){const q=s.auftrag.p[0],x=h.x-q.x,z=(h.z-q.z)*1.35,d=hyp(x,z);if(d<1.3&&d>1e-3){h.x=q.x+x/d*1.3;h.z=q.z+z/d*1.3/1.35;drueck(s,h,.42)}}
 if(!s.fa)s.nah=null;if(!s.unten&&!s.fa){let b=2;K.TUER.forEach((t,i)=>{if(K.offen(s,i))return;const d=hyp(t.x-h.x,t.z-h.z);if(d<b){b=d;s.nah={art:'tuer',id:'t'+i,i,x:t.x,z:t.z,preis:t.preis,e:t.e}}});if(s.auftrag&&Auf.DRUCK.has(s.auftrag.art)){const A=s.auftrag;let g=1.75;A.p.forEach((q,i)=>{const tu=Auf.verb(A,i,s.ichId||'host');if(!tu)return;const d=hyp(q.x-h.x,q.z-h.z)+(tu==='leer'?.4:0);if(d<g){g=d;s.nah={art:'mis',id:A.art,i,tu,x:q.x,z:q.z,f:q.f}}})}if(!s.nah&&s.gh?.p.length){let g=1.9;s.gh.p.forEach((q,i)=>{const tu=Geh.verb(s,i);if(!tu)return;const d=hyp(q.x-h.x,q.z-h.z);if(d<g){g=d;s.nah={art:'mis',id:'zgeh',i:Geh.NR+i,tu,x:q.x,z:q.z,f:q.f}}})}if(!s.nah)for(const q of STATION){if(!da_(s,q)||s.pv&&(q.id==='boot'||q.id==='seil'))continue;const d=hyp(q.x-h.x,q.z-h.z);if(d<b){b=d;s.nah=q}}if(!s.nah)s.nah=Hu.nah(s)}
 if(s.kiste){const k_=s.kiste,v_=k_.t;k_.t+=dt;if(k_.id==='teddy'&&v_<2.4&&k_.t>=2.4){s.geld+=k_.p||0;const q=kistePlatz(k_.nr);if(q)E(s,'teddy',{x:q.x,z:q.z})}if(k_.t>(k_.id==='teddy'?5:12))s.kiste=null}if(!gast)kisteSchritt(s,dt);
 Mo.schritt(s,dt);Ki.schritt(s,dt);if(s.plT>0){if(s.unten)s.plT=0;else if((s.plT-=dt)<=0){s.h.pz++;s.eq.pl--;E(s,'platteAn',{x:h.x,z:h.z});s.plT=s.eq.pl>0&&s.h.pz<3?PLZEIT*Ki.platteZ(s):0}}
 flicken(s,dt);bauten(s,dt);if(s.fallen?.length)tuerFallen(s,dt)}
// Blitzvorhang in der Tuer. Den Schaden rechnet nur der Gastgeber
function tuerFallen(s,dt){for(const f of s.fallen){f.t-=dt;if(s.koop?.rolle==='gast'||(f.n-=dt)>0)continue;f.n=.12;for(const e of[...s.g])if(e.hp>0&&e.zust!=='steigt'){const a=Math.abs(f.v?e.x-f.x:e.z-f.z),b=Math.abs(f.v?e.z-f.z:e.x-f.x);if(a<.75&&b<1.5){const g=s.geld,p=s.punkte;schaden(s,e,e.art==='boss'?e.max*.004:e.art==='zfett'?e.max*.12:9999,'koop');s.geld=g;s.punkte=p;if(e.art!=='boss')e.starr=Math.max(e.starr||0,.4)}}}s.fallen=s.fallen.filter(f=>f.t>0)}
// Panzerplatten: bis zu fuenf im Gepaeck, drei am Koerper. Anlegen dauert, solange schiesst man nicht.
export const PLZEIT=1.1;export function platte(s){if(s.unten||s.plT>0||!(s.eq.pl>0)||s.h.pz>=3)return false;s.plT=PLZEIT*Ki.platteZ(s);s.w.lad=0;E(s,'platteZu',{x:s.h.x,z:s.h.z});return true}
export function sammle(s,p,bot){p.t=99;if(!bot){E(s,'erf',{k:'drop'});E(s,'erf',{k:'pu_'+p.art})}s.pu=[(s.pu?.[0]||0)+1,PU.indexOf(p.art),...(s.pu||[]).slice(1,3)];wirkung(s,p.art,p.x,p.z,0,bot)}
// Powerups gelten fuer das ganze Team. fremd = ein Mitspieler hat es eingesammelt
export function wirkung(s,art,x,z,fremd,bot){const h=s.h,p={art},gast=s.koop?.rolle==='gast';E(s,'drop',{art_:art,x,z,fremd});if(DAUER_[art])s.macht[art]=DAUER_[art];if(art==='zimmer'){K.EIN.forEach((n,i)=>{if((n.art==='fenster'||n.art==='loch')&&!K.durch(s,i))s.z.bretter[i]=5});geldFuer(s,200)}const b=Object.values(s.bots||{}).filter(m=>m.l&&!m.unten);if(p.art==='muni'){s.w.l.forEach(vorrat);for(const m of b){m.l.forEach(vorrat);m.mag=m.w.mag}}if(p.art==='herz'){h.hp=h.max;for(const m of b)m.hp=m.max}if(p.art==='bombe'){if(gast&&fremd){geldFuer(s,400);E(s,'grosseBombe',{x:h.x,z:h.z})}else bombe(s,fremd||bot)}}
// Bretter flicken: einfach daneben stehen
function flicken(s,dt){if(s.unten)return;let k=-1;K.EIN.forEach((n,i)=>{if((n.art==='fenster'||n.art==='loch')&&!K.durch(s,i)&&s.z.bretter[i]<5&&hyp(n.x+n.nx*.8-s.h.x,n.z+n.nz*.8-s.h.z)<1.35&&!s.g.some(e=>e.ein===i&&e.zust==='klett'))k=i});s.flickt=k;if(k<0){s.flT=0;return}if((s.flT=(s.flT||0)+dt)>.75){s.flT=0;s.z.bretter[k]++;s.mz[2]++;s.rep[k]=(s.rep[k]||0)+1;if((s.repG=(s.repG||0)+10)<=150)geldFuer(s,10);E(s,'erf',{k:'brett'});E(s,'brettRein',{x:K.EIN[k].x,z:K.EIN[k].z})}}
// Granaten, Geschuetze, Minen. Jeder rechnet seine eigenen.
export function granate(s){if(s.unten||s.fest||s.eq.gran<1||s.wurf.length>2)return false;const h=s.h,wf=s.w.zielt>0&&!s.ziel.kreuz?null:s.ziel.wurf,w=wf?wf.w:s.w.zielt>0?s.w.wi:h.blick,L=Math.max(.4,Math.min(wf?Math.min(wf.k?14:8.5,wf.l):s.w.zielt>0&&s.ziel.weit?Math.min(8.5,s.ziel.weit):6.8,frei_(s,h.x,h.z,w,wf?.k?15:9)[0]-.4));s.eq.gran--;s.gn++;const g={x0:h.x,z0:h.z,x:h.x+Math.sin(w)*L,z:h.z+Math.cos(w)*L,t:0};s.wurf.push(g);s.gLetzt=[s.gn,+g.x.toFixed(1),+g.z.toFixed(1)];E(s,'wurfG',{x:h.x,z:h.z});return true}
export function baue(s,art,x,z,w,von){if(art==='turm'){if(s.turm.length>1)return;s.turm.push({x,z,w,mun:100,cd:.6,n:0,von})}else{s.minen.push({x,z,t:0,von});if(s.minen.length>8)s.minen.shift()}E(s,'gestellt',{x,z,art_:art})}
export function stelle(s){if(s.unten||s.fest)return false;const h=s.h,w=s.w.zielt>0?s.w.wi:h.blick,p={x:h.x+Math.sin(w)*1.1,z:h.z+Math.cos(w)*1.1};drueck(s,p,.45);if(!sicht(s,h,p)){p.x=h.x;p.z=h.z}if(s.eq.turm>0){s.eq.turm--;s.turm.push({x:p.x,z:p.z,w,mun:100,cd:.6,n:0});if(s.turm.length>2)s.turm.shift();E(s,'gestellt',{x:p.x,z:p.z,art_:'turm',ich:1});return true}if(s.eq.mine>0){s.eq.mine--;s.minen.push({x:p.x,z:p.z,t:0});if(s.minen.length>8)s.minen.shift();E(s,'gestellt',{x:p.x,z:p.z,art_:'mine',ich:1});return true}return false}
// von: gehoert die Explosion einem Bot, zaehlen Kills und Punkte fuer ihn und nicht fuer dich
function fuerBot(s,e,n,von){const hp=e.hp,g=s.geld,p=s.punkte;schaden(s,e,n,'koop');s.geld=g;s.punkte=p;if(e.hp<=0&&hp>0){von.kills=(von.kills||0)+1;Bots.verdiene(s,von,killGeld(s))}}
function bumm(s,x,z,r,n,von,kl=0){let tr=0;E(s,'explosionG',kl?{x,z,r,kl}:{x,z,r});if(s.gh)Geh.knall(s,x,z);if(s.pv){Pv.bumm(s,x,z,r,von?Object.keys(s.bots||{}).find(k=>s.bots[k]===von):Pv.ichK(s));return 0}for(const e of[...s.g])if(e.hp>0){const d=hyp(e.x-x,e.z-z);if(d<r+e.r&&++tr){const v=n*(1-.45*d/(r+e.r));if(von)fuerBot(s,e,v,von);else schaden(s,e,v,'gran')}}for(const a of s.autos)if(a.zust===0&&hyp(a.x-x,a.z-z)<r)s.triffAuto=a;if(s.mz)s.mz[1]+=tr;return tr}
export function bauten(s,dt){const r=s.z.runde;for(const g of s.wurf){g.t+=dt/.75;if(g.t>=1){g.weg=1;const ge=s.geld,pu=s.punkte,mz=s.mz[1],t=bumm(s,g.x,g.z,3.5,55+17*r,g.von);if(!g.von&&!g.echo&&Ki.granEcho(s))(s.nachG??=[]).push({x0:g.x,z0:g.z,x:g.x+.01,z:g.z,t:.25,echo:1});if(g.von){s.geld=ge;s.punkte=pu;s.mz[1]=mz;g.von.mz[1]+=t;Bots.verdiene(s,g.von,10*t)}}}s.wurf=s.wurf.filter(g=>!g.weg);if(s.nachG){s.wurf.push(...s.nachG);s.nachG=null}
 for(const m of s.minen){m.t+=dt;if(m.t>.7&&s.g.some(e=>e.hp>0&&e.zust==='komm'&&hyp(e.x-m.x,e.z-m.z)<1.25)){m.weg=1;bumm(s,m.x,m.z,3.1,45+16*r,m.von)}}s.minen=s.minen.filter(m=>!m.weg);
 for(const t of s.turm){t.cd-=dt;let b=9.5,z=null;if((t.su=(t.su||0)-dt)<=0||!t.z_||t.z_.hp<=0){t.su=.25;for(const e of s.g)if(e.hp>0&&e.alter>.4){const d=hyp(e.x-t.x,e.z-t.z);if(d<b&&sicht(s,t,e)){b=d;z=e}}t.z_=z}z=t.z_;if(z){const w=Math.atan2(z.x-t.x,z.z-t.z);t.w+=dreh(w,t.w)*Math.min(1,dt*11);if(t.cd<=0&&Math.abs(dreh(w,t.w))<.2){t.cd=.11;t.mun--;t.n++;E(s,'turmSchuss',{x:t.x,z:t.z,w:t.w,x1:z.x,z1:z.z});if(t.von)fuerBot(s,z,(4.5+r*.8)*1.15,t.von);else schaden(s,z,4.5+r*.8,'turm');if(t.mun<1){t.weg=1;E(s,'turmLeer',{x:t.x,z:t.z})}}}}s.turm=s.turm.filter(t=>!t.weg)}
export const gefallen=(s,e)=>{if(s.koop?.rolle!=='gast'){Auf.tot(s,e);Geh.tot(s,e)}};
// Belohnung fuer ein geloestes Geheimnis: alle Perks und eine Stufe fuer jede Waffe
export function gehLohn(s){for(const k in PERK)if(!s.perk[k])perkAn(s,k);for(const q of s.w.l){q.up=Math.max(q.up||0,Math.min(Mo.vMax(q),(q.up||0)+1));vorrat(q)}geldFuer(s,5000)}
export function zLohn(s,gut){const r=s.z.runde,l=['muni','gran','turm','minen','doppelt'],frei=Object.keys(PERK).filter(k=>!s.perk[k]);/* Seit 0.138.0 keine Verstaerkung mehr als Zufallslohn: Die Waffe wurde ohne Zutun staerker und bekam eine andere Tarnung */let p=l[Math.floor(s.rnd()*l.length)];/* Einen Perk gibt es nur fuer eine perfekte Mission, und auch dann selten */if(gut&&s.z.strom&&frei.length&&s.rnd()<.25)p='perk';let text='';geldFuer(s,misGeld(r)*(gut?1.5:1));if(p==='muni')s.w.l.forEach(vorrat);if(p==='doppelt')s.macht.doppelt=DAUER_.doppelt;if(p==='perk'){text=frei[Math.floor(s.rnd()*frei.length)];perkAn(s,text)}gib(s,p);s.marken+=gut?8:4;if(!s.unten)s.h.hp=s.h.max;
 for(const k in s.bots||{}){const m=s.bots[k];if(m.unten||!m.perk)continue;Bots.verdiene(s,m,misGeld(r));m.hp=m.max;const f=PERK5.filter(q=>!m.perk[q]&&q!=='tasche');if(p==='perk'&&f.length){const q=f[Math.floor(s.rnd()*f.length)];m.perk[q]=1;if(q==='tonic'){m.max+=TONIC;m.hp=m.max}}}
 E(s,'zLohn',{mis:s.auftrag?.art,art_:p,k:text,x:s.h.x,z:s.h.z})}
export function perkAn(s,k){s.perk[k]=1;if(s.pv){(s.pvP??=[]).push(k);if(k==='tonic'){s.h.max=150;s.h.hp=Math.min(150,s.h.hp+50)}if(k==='wind')s.zweite=1;return}if(k==='tonic'){s.h.max+=TONIC;s.h.hp=s.h.max}if(k==='wind')s.zweite++}
// ---------- Am Boden, ausbluten, zuschauen, zurueckkommen
export const BLUT=35;
// Am Boden gehen die Perks nacheinander verloren, der zuletzt gekaufte zuerst. Wird dir geholfen, steht die Uhr
export const PERKV=9,perkL=s=>Object.keys(s.perk||{}).filter(k=>s.perk[k]);
export function perkWeg(s,k){if(!s.perk[k])return;delete s.perk[k];if(k==='tonic'){s.h.max-=TONIC;s.h.hp=Math.min(s.h.hp,s.h.max)}if(k==='wind'&&s.zweite>0)s.zweite--;if(k==='tasche'){const l=s.w.l.filter(w=>!istPistole(w.id));while(l.length>2){const w=l.pop();s.w.l.splice(s.w.l.indexOf(w),1)}s.w.i=Math.min(s.w.i,s.w.l.length-1)}E(s,'perkWeg',{x:s.h.x,z:s.h.z,id:k})}
export function blute(s,dt,hilft){s.blut??=BLUT+Ki.blut(s);if(!hilft)s.blut-=dt;{const l=perkL(s);if(!l.length)s.pkT=undefined;else{s.pkT??=PERKV;if(!hilft&&(s.pkT-=dt)<=0){perkWeg(s,l[l.length-1]);s.pkT=l.length>1?PERKV:undefined}}}if(s.blut<=0&&!s.geist){s.geist=1;s.blut=undefined;s.hilfe=0;E(s,'geist',{x:s.h.x,z:s.h.z})}}
function zurueck(s){const h=s.h,l=s.koop?Object.values(s.koop.mit).filter(m=>!m.unten):[],q=l[0]||{x:0,z:3};s.geist=s.unten=0;s.blut=s.pkT=undefined;if(s.perk.tonic)h.max-=TONIC;if(s.perk.wind&&s.zweite>0)s.zweite--;const pb=Ki.andenken(s);s.perk={};if(pb)perkAn(s,pb);s.w.l=[neueWaffe('pistole')];s.w.i=0;s.w.lad=0;s.eq={gran:2,turm:0,mine:0,pl:0};h.pz=0;s.geld=Math.floor(s.geld/20)*10;s.serie=0;h.hp=h.max;h.x=q.x+.6;h.z=q.z+.4;drueck(s,h,.42);h.schutz=3;s.hilfe=0;E(s,'zurueck',{x:h.x,z:h.z})}
// ---------- Kaufen
export const preis=(s,q)=>s.pv?(q&&preis_(s,q)?Pv.preis(preis_(s,q)):0):Ki.preis(s,q,preis_(s,q));function preis_(s,q){if(!q||q.art==='mis'||q.art==='hund')return 0;if(q.art==='tuer')return q.preis;if(q.art==='strom')return 0;if(q.art==='ding')return DING[q.id].preis;if(q.art==='turm'||q.art==='minen'||q.art==='platte')return PREIS[q.art];if(q.art==='verst'||q.art==='bar')return 0;if(q.art==='muni'){const w=aktiv(s);return w.id==='pistole'?0:muniK(w)}if(q.art==='waffe'){const w=s.w.l.find(w=>w.id===q.id);return w?muniP(q.id,w.up):WAFFE[q.id].preis}if(q.art==='perk')return s.perk[q.id]?0:PERK[q.id].preis;if(q.art==='verst'){const w=aktiv(s);return w.up>2?0:PREIS.verst*(w.up+1)}return s.kiste?0:s.macht?.verkauf>0?10:PREIS.kiste}
// Warum geht der Kauf nicht? '' = geht
export const dingNr=q=>STATION.indexOf(q),dingZu=(s,q)=>Math.max(0,(s.z.dc?.[dingNr(q)]||0)-s.zeit);
// Wirkung der Dinge. Radio und Feuermelder rechnet nur, wer die Zombies fuehrt; alle anderen sehen und hoeren es.
export function ding(s,i,fremd){const q=STATION[i];if(!q||q.art!=='ding')return;(s.z.dc??={})[i]=s.zeit+DING[q.id].ab;E(s,'ding',{x:q.x,z:q.z,id:q.id,fremd});if(q.id[1]==='_'){tu_(s,q,fremd);if(s.koop?.rolle!=='gast')s.z.dn=[(s.z.dn?.[0]||0)+1,i];return}if(q.id==='schranke'){const t=K.TUER[q.tn];if(t)(s.fallen??=[]).push({x:t.x,z:t.z,v:t.v?1:0,t:25,n:0})}if(q.id==='automat'){if(!fremd)s.h.hp=Math.min(s.h.max,s.h.hp+2)}if(s.koop?.rolle==='gast')return;if(q.id==='radio'){s.z.lock={x:q.x,z:q.z,t:10,f:1,obj:1,vx:0,vz:0};s.z.feT=0}if(q.id==='melder')for(const e of s.g)if(e.hp>0&&e.art!=='boss'&&e.zust==='komm'&&hyp(e.x-q.x,e.z-q.z)<11){e.starr=e.art==='zfett'?2.5:5;e.nass=1}s.z.dn=[(s.z.dn?.[0]||0)+1,i]}
// ---------- Testraum: Was die Schalter an der Wand tun
export const TNAME={t_zombie:['Zombie','Zombie'],t_zehn:['10 Zombies','10 zombies'],t_zfett:['Brocken','Brute'],t_zkrabb:['Kriecher','Crawler'],t_zknall:['Knaller','Exploder'],t_zspuck:['Spucker','Spitter'],t_zpanzer:['Panzer','Armored'],t_zschrei:['Schreier','Screamer'],t_zgreif:['Greifer','Grabber'],t_zspiegl:['Spiegler','Mirror'],t_zstrom:['Stromer','Sparker'],t_zkleb:['Kleber','Gluer'],t_zdieb:['Dieb','Thief'],t_zpuppe:['Puppenspieler','Puppeteer'],t_zdeck:['Deckenkriecher','Ceiling Crawler'],t_zspalt:['Spalter','Splitter'],t_zschat:['Schatten','Shadow'],t_zheil:['Heiler','Healer'],t_zramm:['Rammbock','Rammer'],t_zmagn:['Magnet','Magnet'],t_zweck:['Wecker','Ticker'],t_brecher:['Boss: Brecher','Boss: Crusher'],t_springer:['Boss: Springer','Boss: Leaper'],t_mutter:['Boss: Brüterin','Boss: Broodmother'],t_speier:['Boss: Speier','Boss: Spitter'],t_giftbauch:['Boss: Giftbauch','Boss: Toxic Belly'],t_weg:['Alle weg','Clear all'],t_frier:['Einfrieren','Freeze'],t_stufe:['Runde','Round'],t_gott:['Unsterblich','God mode'],t_muni:['Endlos Munition','Endless ammo'],t_wneu:['Nächste Waffe','Next gun'],t_wzur:['Vorige Waffe','Previous gun'],t_perks:['Perks alle / keine','Perks all / none'],t_neujahr:['Mitternacht','Midnight']};
/* Testraum: kurze Erklaerung je Schalter */
export const TINFO={zombie:['Der normale Zombie. In späten Runden rennen immer mehr von ihnen.','The regular zombie. In later rounds more and more of them run.'],zehn:['Zehn normale Zombies auf einmal.','Ten regular zombies at once.'],zfett:['Riesig und zäh. Schlägt in einem Kreis zu, Treffer in den Rücken zählen mehr.','Huge and tough. Slams a circle, hits to the back count more.'],zkrabb:['Kriecht flach und schnell. Schlecht zu treffen, hält wenig aus.','Crawls low and fast. Hard to hit, dies quickly.'],zknall:['Explodiert beim Sterben. Halte Abstand oder nutze ihn gegen andere.','Explodes on death. Keep away or use him against others.'],zspuck:['Bleibt stehen und spuckt Säure aus der Ferne.','Stops and spits acid from range.'],zpanzer:['Mit Schild oder Rüstung. Schild: von hinten schießen. Rüstung fällt nach und nach ab.','With a shield or armor. Shield: shoot from behind. Armor falls off bit by bit.'],zschrei:['Schreit, macht alle schneller und ruft zwei neue Zombies.','Screams, speeds everyone up and calls two more zombies.'],zgreif:['Packt dich mit seinem Tentakel aus der Ferne. Schaden oder Rutschen befreit.','Grabs you with a tentacle from range. Damage or sliding frees you.'],
zspiegl:['Kugeln von vorn prallen ab und kommen zurück. Von hinten ist er weich.','Bullets from the front bounce back. Soft from behind.'],zstrom:['Zwischen zwei Stromern steht ein Blitz, der dich trifft und einen Rutscher kostet. Sein Tod lähmt Zombies ringsum.','Two of them share a lightning line that hurts you and costs a slide. His death stuns zombies around him.'],zkleb:['Zieht eine Schleimspur. Darin bist du halb so schnell und kannst nicht rutschen.','Leaves a slime trail. In it you move at half speed and cannot slide.'],zdieb:['Klaut Punkte und rennt 13 Sekunden weg. Erwischst du ihn, gibt es die Hälfte obendrauf.','Steals points and runs for 13 seconds. Catch him to get half as much on top.'],zpuppe:['Hält Abstand und führt bis zu 5 Zombies: schneller und fast doppelt so zäh. Stirbt er, fallen sie um.','Keeps away and controls up to 5 zombies: faster and nearly twice as tough. If he dies, they drop.'],zdeck:['Läuft kopfüber an der Decke und lässt sich auf dich fallen. Achte auf den Schatten.','Runs along the ceiling and drops on you. Watch for the shadow.'],zspalt:['Zerfällt beim Sterben in zwei Kriecher.','Splits into two crawlers on death.'],zschat:['Fast unsichtbar, bis er nah ist oder getroffen wird. Rote Augen und Staub verraten ihn.','Almost invisible until close or hit. Red eyes and dust give him away.'],zheil:['Heilt alle paar Sekunden Zombies im Umkreis um ein Drittel. Zuerst ausschalten.','Heals zombies nearby by a third every few seconds. Take him out first.'],zramm:['Stürmt geradeaus los. Weich zur Seite aus: An der Wand ist er benommen und nimmt mehr als doppelten Schaden.','Charges in a straight line. Step aside: against a wall he is dazed and takes more than double damage.'],zmagn:['Zieht Kugeln auf sich, die Zombies neben ihm treffen sollten. Granaten und Messer wirken normal.','Pulls in bullets meant for zombies next to him. Grenades and knives work normally.'],zweck:['Tickt 14 Sekunden und explodiert dann groß. Vorher erledigt passiert nichts.','Ticks for 14 seconds, then blows up big. Kill him in time and nothing happens.'],
brecher:['Rennt los, wirft Zombies und lässt die Decke einstürzen. Schwach, wenn er benommen ist.','Charges, hurls zombies and brings down the ceiling. Weak while dazed.'],springer:['Jagt dich mit seinem Schatten und schießt Stacheln. Schwach nach der Landung.','Hunts you with his shadow and fires quills. Weak after landing.'],mutter:['Legt Eier, die sie schützen. Lässt Knochen aus dem Boden brechen, auch als Käfig mit einer Lücke.','Lays eggs that shield her. Makes bones burst from the floor, also as a cage with one gap.'],speier:['Säurestrahl: hinlegen oder drunter durchrutschen. In Raserei kommt ein zweiter aus dem Rücken.','Acid beam: go prone or slide under it. When berserk a second one comes from his back.'],giftbauch:['Saugt dich an und frisst Zombies und Granaten. Ins offene Maul schießen.','Sucks you in and eats zombies and grenades. Shoot the open mouth.'],
weg:['Entfernt alle Zombies und den Boss.','Removes all zombies and the boss.'],frier:['Zombies bleiben stehen. Gut zum Ansehen und Schaden messen.','Zombies stand still. Good for looking and measuring damage.'],stufe:['Leben und Tempo der Zombies wie in Runde 1, 5, 10, 15, 20 oder 30.','Zombie health and speed as in round 1, 5, 10, 15, 20 or 30.'],gott:['Du nimmst keinen Schaden.','You take no damage.'],muni:['Die Waffe in deiner Hand wird nie leer.','The gun in your hands never runs dry.'],wneu:['Gibt dir die nächste von allen Waffen.','Gives you the next of all guns.'],wzur:['Gibt dir die vorige Waffe.','Gives you the previous gun.'],perks:['Alle Perks auf einmal, oder alle wieder weg.','Every perk at once, or none.'],neujahr:['Silvester zum Ausprobieren: Alle zählen von zwölf runter, dann bekommt jeder Zombie eine Rakete. Hol vorher ein paar Zombies.','New Year to try out: everyone counts down from twelve, then every zombie gets a rocket. Spawn a few zombies first.']};
/* Werte zum Schalter: Leben in der eingestellten Runde, Tempo, Treffer, Punkte */
export function tWerte(s,id){id=id.slice(2);if(id==='zehn')id='zombie';if(ZBOSS[id]){const r=Math.max(6,s.z.runde),Z=ZBOSS[id];return{hp:Math.round(zHP(r)*Math.min(30,20+(r-6)*.8)*Z.hp*10),v:Z.v,p:1000,boss:1}}const A=ARTEN[id];if(!A)return null;const f=id==='zfett'?8:id==='zkrabb'?.6:id==='zknall'?.8:id==='zpanzer'?2.9:id==='zschrei'?1.4:id==='zgreif'?2.6:Sz.HP[id]||1;return{hp:Math.round(zHPn(s)*f)*10,v:id==='zombie'?[zTempo(0,s.z.runde),zTempo(99,s.z.runde)]:zLauf(s,{art:id,id:50}),p:id==='zfett'?300:killGeld(s),mal:f}}
const TSTU=[1,5,10,15,20,30];
export function bossRein(s,art,x,z){if(s.boss)return;s.bossArt=art;const ZB=ZBOSS[art];s.warte=1.8;const b=s.boss=spawn(s,'boss',x,z),r=Math.max(6,s.z.runde);if(art==='krake')Kr.rein(s,b);b.r=ZB.r;b.hp=b.max=Math.round(zHP(r)*Math.min(30,20+(r-6)*.8)*ZB.hp*(1+.65*(spieler(s)-1)));E(s,'boss',{x,z})}
function tu_(s,q,fremd){const id=q.id.slice(2),Z=s.z,h=s.h;if(!fremd){const w=aktiv(s);if(id==='gott')s.tGott=s.tGott?0:1;if(id==='muni')s.tMuni=s.tMuni?0:1;if(id==='wneu'||id==='wzur'){const i=WL.indexOf(w.id),n=WL.length;let k=WL[(i+(id==='wneu'?1:n-1))%n];if(s.w.l.some(o=>o!==w&&o.id===k))k=WL[(WL.indexOf(k)+(id==='wneu'?1:n-1))%n];nimm(s,k)}if(id==='perks'){const da=Object.keys(PERK).every(k=>s.perk[k]);for(const k in PERK)if(da)perkWeg(s,k);else if(!s.perk[k])perkAn(s,k)}}
 if(s.koop?.rolle==='gast')return;if(id==='weg'){for(const e of[...s.g])if(e.hp>0&&e.art!=='boss')schaden(s,e,9e8,'tod');if(s.boss){s.g=s.g.filter(e=>e!==s.boss);s.boss=null;s.warte=0}s.gefahr=[];s.schuss=[];s.linien=[]}if(id==='frier')Z.frier=Z.frier?0:1;if(id==='neujahr'&&!(s.njP>-5))s.njP=12;if(id==='stufe')Z.runde=TSTU[(TSTU.indexOf(Z.runde)+1)%TSTU.length];
 const hin=()=>{for(let i=0;i<20;i++){const x=(s.rnd()-.5)*22,z=(s.rnd()-.5)*20;if(leute(s).every(m=>hyp(m.x-x,m.z-z)>5))return K.nahe(s,x,z)}return[0,0]};if(ZBOSS[id]){bossRein(s,id,...hin());return}const art=id==='zombie'||id==='zehn'?'zombie':id;if(art!=='zombie'&&art[0]!=='z'||id==='wzur')return;for(let i=0;i<(id==='zehn'?10:1)&&s.g.length<70;i++){const[x,z]=hin(),e=zNeu(s,art);e.x=x;e.z=z;e.zust='komm';e.t=0;e.frei=1;e.alter=0}}
/* Jeden Schritt im Testraum: Punkte, Runde und Schalter */
function testRaum(s,dt){const Z=s.z;s.geld=99999;s.marken=0;s.kxp=null;Z.pause=99;Z.od=1;if(!Z.strom)Z.strom=1;if(s.tGott)s.h.schutz=Math.max(s.h.schutz,.2);if(s.tMuni){const w=aktiv(s);w.res=Math.max(w.res,resGr(w));w.mag=Math.max(w.mag,2)}if(Z.frier&&s.koop?.rolle!=='gast')for(const e of s.g)e.starr=Math.max(e.starr||0,.2)}
/* Kleingeld unterm Perk-Automaten: Wer sich davor hinlegt, findet 250 Punkte. Jeder Automat gibt nur einmal im Spiel etwas her, egal wem. s.z.fund = Bit je Station (als Text, weil es mehr als 31 Stationen gibt) */
export const FUND=250;const pNr=i=>{let n=0;for(let k=0;k<i;k++)if(STATION[k].art==='perk')n++;return n},fundDa=(s,i)=>((s.z.fund||0)>>pNr(i)&1)===1,fundVon=(s,x,z)=>STATION.findIndex((q,i)=>q.art==='perk'&&!fundDa(s,i)&&hyp(q.x-x,q.z-z)<1.3&&s.z.da.has(q.r));
function fundNimm(s,i){s.z.fund=(s.z.fund||0)|1<<pNr(i)}
function funde(s,dt){if(s.lieg&&!s.sprung&&!s.unten&&!s.geist){const i=fundVon(s,s.h.x,s.h.z);if(i>=0&&(s.fuT=(s.fuT||0)+dt)>.45){s.fuT=0;fundNimm(s,i);s.geld+=FUND;s.punkte+=FUND;s.wunsch[2]=(s.wunsch[2]||0)+1;s.wunsch[3]=i;const q=STATION[i];E(s,'fund',{x:q.x,z:q.z,n:FUND})}}else s.fuT=0;
 /* Bots kennen den Trick auch: aber nur, wenn gerade niemand hinter ihnen her ist */if(s.bots&&s.koop?.rolle!=='gast')for(const k in s.bots){const m=s.bots[k];if(m.fuT>0){m.fuT-=dt;m.x=m.fuX;m.z=m.fuZ;m.vx=m.vz=0;if(m.unten||m.fuT<=0){m.fuT=0;m.lieg=0;continue}if(m.fuT<.8&&!m.fuG){m.fuG=1;if(!fundDa(s,m.fuI)){fundNimm(s,m.fuI);m.geld=(m.geld||0)+FUND;const q=STATION[m.fuI];E(s,'fund',{x:q.x,z:q.z,n:FUND,fremd:1})}}continue}
  if(m.unten||m.geist||(m.fuP=(m.fuP||0)-dt)>0)continue;m.fuP=.7;const i=fundVon(s,m.x,m.z);if(i<0||s.g.some(e=>e.hp>0&&hyp(e.x-m.x,e.z-m.z)<7)||s.rnd()<.35)continue;m.fuT=1.6;m.fuG=0;m.fuI=i;m.fuX=m.x;m.fuZ=m.z;m.lieg=1}}
export const dingFern=(s,i)=>{const q=STATION[i];if(q?.art==='perk'){fundNimm(s,i);return}if(q?.art==='ding'&&(!q.e||s.z.strom)&&dingZu(s,q)<=0)ding(s,i,1)};
// Der Overdrive steht zerlegt da, bis die Mission geschafft ist
export const kaputt=s=>!!s.z&&!s.z.od&&!s.pv&&!s.lern;
export function sperre(s,q){if(q.e&&!s.z.strom)return'strom';if(q.id==='schranke'&&!K.offen(s,q.tn))return'tuer';if(q.art==='verst'&&kaputt(s))return'kaputt';if(q.art==='ding')return dingZu(s,q)>0||q.id==='automat'&&s.h.hp>=s.h.max?'voll':'';if(q.e&&!s.z.strom)return'strom';if(q.art==='strom'&&s.z.strom||q.art==='perk'&&s.perk[q.id]||q.art==='platte'&&s.eq.pl>4||q.art==='muni'&&muniVoll(aktiv(s))||q.art==='turm'&&s.eq.turm>2||q.art==='minen'&&s.eq.mine>6)return'voll';return''}
export function oeffne(s,i){if(K.offen(s,i))return;s.z.tuer|=1<<i;K.boxen(s);const t=K.TUER[i];E(s,'tuerAuf',{x:t.x,z:t.z,i})}
export function stromAn(s){if(s.z.strom)return;s.z.strom=1;E(s,'strom',{x:s.h.x,z:s.h.z})}
export function kaufe(s){const q=s.nah;if(!q||s.unten||s.fest)return false;if(q.art==='hund')return Hu.nutze(s,q);if(q.id==='anlegen')return See.anlegen(s);if(q.art==='ding'&&(q.id==='boot'||q.id==='seil')){if(s.sprung||!See.einsteigen(s,s,q))return false;s.h.fa=s.fa;s.nah=null;s.lieg=0;E(s,q.id==='boot'?'ablegen':'seilLos',{x:q.x,z:q.z,mit:s.fa.mit?1:0});return true}if(q.art==='mis'){if(q.tu==='leer'){E(s,'fehlt',{a:q.id});return false}if(s.zeit-(s.mpT||-9)<.16)return false;s.mpT=s.zeit;if(q.i>=Geh.NR&&!Geh.darf(s,q.i-Geh.NR))return false;if(s.koop?.rolle==='gast'){s.mp=[(s.mp?.[0]||0)+1,q.i];E(s,'drueck',{x:q.x,z:q.z,a:q.id,f:q.f})}else Auf.druecke(s,q.i);return true}if(q.art==='tuer'&&s.tw&&s.tw.i===q.i){E(s,'tuerWart',{name:s.tw.name});return false}const w_=sperre(s,q),p=preis(s,q);if(w_){if(w_==='strom')E(s,'keinStrom',{});if(w_==='kaputt')E(s,'odKaputt',{});if(w_==='tuer')E(s,'keineTuer',{});return false}
 if(q.art==='kiste'&&s.kiste){if(s.kiste.t<2.4||s.kiste.id==='teddy')return false;nimm(s,s.kiste.id);s.kiste=null;E(s,'gekauft',{x:q.x,z:q.z,art_:'nimm'});return true}
 if(q.art==='verst'){E(s,'tafel',{});return true}if(q.art==='bar'){E(s,s.z.runde<BARAB?'barZu':'bar',{});return s.z.runde>=BARAB}
 if(s.geld<p){E(s,'zuTeuer',{});return false}s.geld-=p;Ki.gekauft(s,p);
 if(q.art==='ding'){const i=dingNr(q);s.wunsch[2]=(s.wunsch[2]||0)+1;s.wunsch[3]=i;ding(s,i);return true}
 if(q.art==='tuer'){E(s,'erf',{k:'tuer'});s.wunsch[0]|=1<<q.i;oeffne(s,q.i);return true}if(q.art==='strom'){s.wunsch[1]=1;E(s,'erf',{k:'strom'});stromAn(s);return true}
 if(q.art==='waffe')nimm(s,q.id);if(q.art==='perk')perkAn(s,q.id);if(q.art==='turm'||q.art==='minen')gib(s,q.art);
 if(q.art==='platte')s.eq.pl++;if(q.art==='muni')vorrat(aktiv(s));
 if(q.art==='kiste'){const l_=WL.filter(k=>k!=='pistole'&&!s.w.l.some(w=>w.id===k)),l=l_.filter(k=>!WAFFE[k].wun),wu_=ausKiste(s,l_,s.perk?.glueck),g=l.flatMap(k=>WUNDER.has(k)?s.perk?.glueck?[k,k,k]:[k]:[k,k,k]);const ted=teddyJetzt(s);if(ted&&Ki.teddy(s))s.geld+=1500;s.kiste={t:0,id:ted?'teddy':wu_||g[Math.floor(s.rnd()*g.length)],nr:q.nr,p};s.wunsch[8]=(s.wunsch[8]||0)+1;kisteBenutzt(s)}
 E(s,'gekauft',{x:q.x,z:q.z,art_:q.art,id:q.id});return true}
export const deckung_=s=>s.arena?K.DECKUNG:K.CLUBDECK||DECKUNG;
export const felder=(art,karte=0)=>{const z=art==='zombie';if(z)K.lade('z',karte);else if(karte>0)K.lade('arena',karte,art==='duell');FELD.x=z?60:11;FELD.z=z?60:15;SAEULEN.length=0;if(!z&&karte>0)SAEULEN.push(...K.SAEULE);else if(!z)SAEULEN.push([-5.6,-7.6],[5.6,-7.6],[-5.6,.4],[5.6,.4],[-5.6,8.4],[5.6,8.4])};

// ---------- Duell: wer zuletzt steht, holt den Punkt. Der Gastgeber zaehlt.
export function neueRunde(s,nr,platz_){const h=s.h,D=s.d,p=start(s,platz_);D.nr=nr;D.zeit=0;K.wuerfle(s,nr);D.pause=2.2;D.aus=0;h.dk=-1;h.ek=null;h.auf=0;h.laut=0;s.tk='';h.x=p[0];h.z=p[1];h.vx=h.vz=0;h.hp=h.max=100;h.schutz=2.2;h.ladung=3;h.blick=p[1]>0?Math.PI:0;s.unten=0;s.sprung=null;s.rauch=s.husten=0;const id=RUNDENWAFFE[(nr-1)%RUNDENWAFFE.length];s.w.l=id==='pistole'?[neueWaffe('pistole')]:[neueWaffe(id),neueWaffe('pistole')];s.w.i=0;s.w.lad=0;s.w.cd=.3;E(s,'duellRunde',{n:nr,w:id,x:h.x,z:h.z})}
export function pvpSchaden(s,n,von){if(s.pv)return Pv.schadenMir(s,n,von);const h=s.h;if(s.unten||h.schutz>0||s.sprung||s.d.pause>0)return;h.hp=Math.max(0,Math.round((h.hp-n)*10)/10);s.ruhe=0;E(s,'getroffen',{x:h.x,z:h.z,n,von});if(h.hp<=0){s.unten=1;s.durch=von;h.dk=-1;E(s,'raus',{x:h.x,z:h.z,von})}}
// Bei zweien immer gegenueber, sonst reihum
export const platzNr=(ids,id,nr)=>{const l=[...ids].sort(),i=Math.max(0,l.indexOf(id));return l.length===2?(i+nr)%2:(i+nr)%4};
export function duell(s,dt){const D=s.d,h=s.h,K=s.koop;if(D.nr===0&&K){const p=start(s,platzNr([s.ichId,...Object.keys(K.mit)],s.ichId,1));h.x=p[0];h.z=p[1];h.vx=h.vz=0;h.blick=p[1]>0?Math.PI:0}Du.deckSchritt(s,dt);if(h.laut>0)h.laut-=dt;for(const m of Object.values(K?.mit||{}))if(!m.bot&&m.laut>0)m.laut-=dt;if(D.pause>0)D.pause-=dt;s.ruhe+=dt;
 if(s.ruhe>6&&h.hp<h.max&&!s.unten)h.hp=Math.min(h.max,h.hp+dt*7);if(!K||K.rolle==='gast'||D.ende)return;
 const l=[[s.ichId,{unten:s.unten}],...Object.entries(K.mit)],ids=l.map(q=>q[0]),neu=nr=>{neueRunde(s,nr,platzNr(ids,s.ichId,nr));for(const k in s.bots||{})botRunde(s,s.bots[k],platzNr(ids,k,nr))};
 for(const[k]of l)D.st[k]??=0;
 // Vor der ersten Runde stehen alle schon an ihrem Platz, nicht erst in der Mitte
 if(D.nr===0)for(const k in s.bots||{}){const m=s.bots[k],p=start(s,platzNr(ids,k,1));if(!m.steh0){m.steh0=1;m.x=p[0];m.z=p[1];m.blick=p[1]>0?Math.PI:0}}for(const k in D.st)if(!ids.includes(k))delete D.st[k];
 if(D.nr===0){if((D.wart=(D.wart||0)+dt)>1.2||s.bots&&!s.netz)neu(1);return}
 if(D.pause>0)return;D.zeit=(D.zeit||0)+dt;
 if(D.aus>0){if((D.aus-=dt)<=0){const best=Object.entries(D.st).sort((a,b)=>b[1]-a[1])[0];if(best[1]>=D.ziel){D.ende=best[0];return}neu(D.nr+1)}return}
 const lebt=l.filter(([,m])=>!m.unten);if(l.length>1&&lebt.length<2){if(lebt[0])D.st[lebt[0][0]]++;D.aus=2.4;E(s,'punkt_',{k:lebt[0]?.[0]||''})}}
// ---------- Bots. Sie liegen wie echte Mitspieler in s.koop.mit und werden vom Gastgeber gerechnet.
export const BN=['Bassti','Rita','Keule','Momo','Jule','Olli','Kalle','Nele','Tarek','Pauli'],BN2=['Mücke','Zoe','Bär','Ayla','Lenny','Fritzi','Oskar','Mila','Rocco','Yuki','Hanne','Dino','Paula','Emre','Wanda','Karl','Lotte','Ivo','Greta','Milo','Tilda','Juri'],BH=['klinge','nova','blitz'];
export const tarnung=(r,m)=>{const l=SKINS.map((q,i)=>i).filter(i=>i&&(!m||m.lv===undefined||denkbar(SKINS[i][3],m.lv,m.pr)));return r()<.12||!l.length?0:l[Math.floor(r()*l.length)]};
// Level der Bots: aehnlich wie das des Spielers
let stufeVon=()=>[10,0];export const setzStufe=f=>{stufeVon=f};
export let aussehen=()=>'';export const setzAussehen=f=>{aussehen=f};
function botBau(s,i,n,name){const w=i/n*TAU,e=DUELL(s);let[lv,pr]=botRang(...stufeVon(),s.rnd);/* Nicht alle mit demselben Prestige */for(let v=0;v<3&&Object.values(s.bots).some(b=>b.pr===pr);v++)[lv,pr]=botRang(...stufeVon(),s.rnd);const m=s.bots['bot'+(i+1)]={bot:1,name:name+' (BOT)',lv,pr,ou:aussehen(s.rnd,lv,pr),skin:tarnung(s.rnd,{lv,pr}),held:BH[i%3],x:s.h.x+Math.sin(w)*1.6,z:s.h.z+Math.cos(w)*1.6,vx:0,vz:0,blick:0,hp:e?100:5,max:e?100:5,unten:false,sprung:false,hilfe:0,rauch:false,ziel:null,denk:0,cd:.8,sieht:0,schutz:1,dash:3,w:neueWaffe('pistole'),mag:12,lad:0,n:0,wi:0,pd:{},gehJ:0};if(ZOMBIE(s))[m.x,m.z]=K.nahe(s,m.x,m.z,s.h);if(!e)Bots.neu(m,s);if(s.pv)Pv.botNeu(s,m);return m}
export function botsNeu(s,n,netz){s.netz=!!netz;s.bots={};const na=[...BN].sort(()=>s.rnd()-.5);if(n>na.length)na.push(...[...BN2].sort(()=>s.rnd()-.5));for(let i=0;i<n;i++)botBau(s,i,n,na[i])}
// Mitten in der Runde: ein Bot springt fuer jemanden ein, der gegangen ist
export function botDazu(s){s.bots??={};const i=[...Array(s.pv?24:3).keys()].find(i=>!s.bots['bot'+(i+1)]);if(i===undefined)return'';const weg=new Set(Object.values(s.koop?.mit||{}).map(m=>m.name)),k='bot'+(i+1),m=botBau(s,i,3,(l=>l[Math.floor(s.rnd()*l.length)])((s.pv?[...BN,...BN2]:BN).filter(n=>!weg.has(n+' (BOT)')))||BN[0]);m.schutz=3;if(ZOMBIE(s)&&!s.pv){m.geld=500+Math.max(0,s.z.runde-1)*350}if(DUELL(s)){botRunde(s,m,i+1);if(s.d.nr>0&&!(s.d.pause>0)){m.unten=true;m.hp=0}}return k}
function botRunde(s,m,i){const p=start(s,i),id=RUNDENWAFFE[(s.d.nr-1)%RUNDENWAFFE.length];Object.assign(m,{x:p[0],z:p[1],vx:0,vz:0,hp:100,max:100,unten:false,sprung:false,blick:p[1]>0?Math.PI:0,ziel:null,denk:0,cd:2.8,sieht:0,schutz:2.2,dash:4,dk:-1,ek:null,auf:0,steh:0,dT:0,dN:0,letzt:null,F:null,laut:0,sauer:0,w:neueWaffe(id),mag:WAFFE[id].mag,lad:0})}
export function botTreffer(s,m,n,von){if(s.pv)return Pv.botTreffer(s,m,n,von);if(m.unten||m.schutz>0||s.d.pause>0)return;m.hp-=n;m.sauer=1.2;m.auf=0;if(m.dk>=0)m.dT=.5;if(m.hp<=0){m.hp=0;m.unten=true;m.vx=m.vz=0;m.dk=-1;m.ek=null;m.durch=von;E(s,'raus',{x:m.x,z:m.z,bot:1,name:m.name,von})}}
export function botAua(s,m){if(m.unten||m.schutz>0)return;if(Bots.botTreff(s,m)){m.schutz=Math.max(m.schutz,.6);return}if(m.pz>0){m.pz--;m.schutz=1;m.ruhe=0;return}m.hp-=aua(s,m);m.schutz=1.5;if(m.mz)m.mz[3]++;m.ruhe=0;Bots.botNach(s,m);if(m.hp<=0){m.hp=0;m.unten=true;m.stuerze=(m.stuerze||0)+1;m.hilfe=0;m.vx=m.vz=0;E(s,'botUnten',{x:m.x,z:m.z,name:m.name})}}
export function koerper(s,m,dt){m.x=clamp(m.x+m.vx*dt,-FELD.x,FELD.x);m.z=clamp(m.z+m.vz*dt,-FELD.z,FELD.z);drueck(s,m,.42);for(const p of SAEULEN){const x=m.x-p[0],z=m.z-p[1],q=hyp(x,z),r=SR+.4;if(q<r&&q>1e-3){m.x=p[0]+x/q*r+z/q*.03;m.z=p[1]+z/q*r-x/q*.03}}for(const a of s.autos){const x=m.x-a.x,z=m.z-a.z,q=hyp(x,z);if(q<1.3&&q>1e-3){m.x=a.x+x/q*1.3+z/q*.03;m.z=a.z+z/q*1.3-x/q*.03}}}
export function botsSchritt(s,dt){for(const k in s.bots){const m=s.bots[k];m.cd-=dt;m.dash-=dt;m.schutz=Math.max(0,m.schutz-dt);const A=WAFFE[m.w.id];if(m.lad>0&&(m.lad-=dt)<=0){if(ZOMBIE(s)&&m.l){const v=m.w.id==='pistole'?999:m.w.res,n=Math.min(magGr(m.w)-m.mag,v);m.mag+=Math.max(0,n);if(m.w.id!=='pistole')m.w.res-=Math.max(0,n)}else m.mag=A.mag}if(!ZOMBIE(s)&&m.mag<1&&m.lad<=0)m.lad=A.lade;if(s.pv)Pv.bot(s,m,dt,k);else if(DUELL(s))Du.bot(s,m,dt,k);else Bots.schritt(s,m,dt,k)}}
