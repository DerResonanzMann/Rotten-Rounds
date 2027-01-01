// Die Spezial-Tarnungen: Art des Effekts (mantel.js) | Muster-Welten der Waffe | Farbpaare | Namen Deutsch/Englisch.
// Die Raenge gehen in jeder Zeile von 1 (muede) bis 6 (voll). Die Ziele stehen in ziele.js (sp), Reihenfolge nie aendern: Der Platz wird gespeichert.
export const FEST=`feuer|flamme|Fegefeuer|Purgatory|ff3a08 ffb020
strom|blitz|Blitzkäfig|Lightning Cage|3a8cff e8f6ff
tentakel|tentakel|Tausend Arme|Thousand Arms|1f9e5a 9dffb8
frost|eis|Ewiges Eis|Eternal Ice|5fc8ff ffffff
runen|runen|Totenbeschwörer|Necromancer|6a2cff c9a4ff
blut|blut|Schlachthaus|Slaughterhouse|a00010 ff3030
schatten|schatten|Schwarzer Nebel|Black Mist|2a0f4a a05cff
laser|laser|Lichtbrecher|Light Breaker|ff1f5a 39f0ff
disko|disko|Letzte Disco|Last Disco|ff3dd8 3df0ff
dornen|ranke|Würgeranke|Strangler Vine|2f7a1c b9ff4a
glitch|glitch|Systemabsturz|System Crash|ff2060 20ffe0
portal|sog|Riss im Nichts|Rift in the Void|5a1cff ff7ae0
lava|flamme|Vulkanherz|Volcano Heart|ff2a00 ff8a20
plasma|blitz|Reaktorbruch|Reactor Breach|30ffb0 eafff6
tiefsee|tentakel|Krakenarm|Kraken Arm|1a5c8c 59e6ff
kristall|eis|Splitterherz|Shard Heart|c23cff ffd0ff
gold|runen|Fluch des Goldes|Curse of Gold|d08a10 ffe680
adern|blut|Offene Ader|Open Vein|c01030 ff8090
geist|schatten|Seelenräuber|Soul Thief|3c8c7a b0ffe8
nova|laser|Sonnentod|Death of the Sun|ff7a1f fff0b0
neon|disko|Neonrausch|Neon Rush|ff20a0 ffe020
schuppen|ranke|Schlangengrube|Snake Pit|6a8c10 e0ff30
code|glitch|Rote Null|Red Zero|ff1010 ffffff
leere|sog|Lichtfresser|Light Eater|8c1c30 ff9a40`.split('\n').map(q=>{const[w,a,de,en,f]=q.split('|');return{w,a,de,en,f,r:6}});
const RA8=[1,1,2,2,3,3,4,5],RA9=[1,1,2,2,3,4,4,5,6];
const REIHE=`flamme|glut feuer lava|ff5a10 ffd040;2060ff 9fe0ff;30c030 d8ff60;c030ff ffb0ff|Feuchtes Streichholz/Damp Match,Grillanzünder/Firelighter,Stockbrot/Campfire Bread,Brennender Müll/Burning Trash,Schweißflamme/Welding Flame,Hexenfeuer/Witchfire,Blaue Glut/Blue Blaze,Feuerteufel/Firebug
blitz|strom plasma platine|ffd020 fff6c0;40a0ff e0f4ff;b050ff f0d8ff;ff3040 ffd0d0|Wackelkontakt/Loose Wire,Wollpulli/Wool Sweater,Elektrozaun/Electric Fence,Steckdosenfehler/Socket Failure,Kurzer Prozess/Short Work,Gewitterfront/Storm Front,Hochspannung/High Voltage,Roter Donner/Red Thunder
tentakel|tentakel tiefsee schleim|7a8a5a c0d090;b03060 ffa0c0;5030a0 c0a0ff;c06010 ffd080|Alter Tintenfisch/Old Squid,Fischmarkt/Fish Market,Klebefinger/Sticky Fingers,Schlingpflanze/Creeper Weed,Tiefer Griff/Deep Grip,Abgrundarm/Abyss Arm,Hirnfresser/Brain Eater,Alter der Tiefe/Elder of the Deep
eis|frost kristall|8fb8c8 e0f0f8;40e0d0 e0fffa;6080ff d0e0ff;ff70a0 ffe0ea|Gefrierbrand/Freezer Burn,Eiswürfel/Ice Cube,Raureif/Hoarfrost,Glatteis/Black Ice,Kältekammer/Cold Chamber,Gletscherspalte/Crevasse,Blaues Grab/Blue Tomb,Rosenquarz/Rose Quartz
runen|runen geist|908060 d8c8a0;ff4020 ffc0a0;20c0a0 b0ffe8;4060ff c0d0ff|Kritzelei/Scribble,Spickzettel/Cheat Sheet,Bauernregel/Old Saying,Kellerzauber/Basement Magic,Geisterfalle/Ghost Trap,Verbotene Schrift/Forbidden Script,Seelenpakt/Soul Pact,Letztes Siegel/Last Seal
blut|blut adern wut|7a2018 c06050;901010 ff4040;c00020 ff6070;600010 e02030|Nasenbluten/Nosebleed,Schnittwunde/Paper Cut,Tatort/Crime Scene,Rote Spur/Red Trail,Metzgermeister/Master Butcher,Blutspende/Blood Donation,Rote Flut/Red Tide,Letzter Tropfen/Last Drop
schatten|schatten geist friedhof|303038 8088a0;401018 ff5060;103040 50b0e0;203010 90d050|Staubwolke/Dust Cloud,Zigarettenpause/Smoke Break,Kellergeruch/Cellar Smell,Nebelbank/Fog Bank,Grabnebel/Grave Mist,Giftwolke/Toxic Cloud,Nachtmahr/Night Mare,Dämmerung/Nightfall
laser|laser visier neon|ff3030 ffb0a0;30ff50 d0ffd0;3080ff d0e8ff;ff9020 fff0c0|Katzenspielzeug/Cat Toy,Kassenscanner/Checkout Scanner,Lichtschranke/Light Barrier,Laserpointer/Laser Pointer,Alarmanlage/Alarm System,Prismablick/Prism Sight,Lichtsäbelei/Light Duel,Photonensturm/Photon Storm
disko|disko neon strobo|a0a0b0 ffffff;ff40a0 ffe040;40ffb0 4080ff;ff6020 ffe0a0|Kindergeburtstag/Kids Party,Lichterkette/String Lights,Kellerparty/Basement Party,Tanzkurs/Dance Class,Spiegelkugel/Mirror Ball,Nachtclub/Nightclub,Lichtgewitter/Light Storm,Nach Mitternacht/After Midnight
ranke|dornen schuppen friedhof|6a7040 b0b070;8a2030 ff8090;205060 60d0e0;704090 e0a0ff|Unkraut/Weeds,Gartenabfall/Yard Waste,Brennnessel/Stinging Nettle,Efeu/Ivy,Dornenhecke/Bramble Hedge,Giftranke/Poison Vine,Mörderpflanze/Killer Plant,Rosenkrieg/War of Roses
glitch|glitch code platine|909090 e0e0e0;30ff60 e0ffe0;ff40ff 40ffff;ffc020 4060ff|Bildstörung/Static,Leerer Akku/Low Battery,Alte Konsole/Old Console,Pixelfehler/Dead Pixel,Ladefehler/Loading Error,Datenverlust/Data Loss,Bluescreen/Blue Screen,Virus/Virus
sog|portal leere nova|607080 b0c0d0;20c0ff e0ffff;ff5020 ffd090;40ff80 e0ffd0|Abfluss/Drain,Waschmaschine/Washing Machine,Windhose/Dust Devil,Sogwirkung/Undertow,Zeitschleife/Time Loop,Wurmloch/Wormhole,Sternenschlucker/Star Swallower,Rückwärts/In Reverse
sterne|gold nova kristall|c0b080 fff0c0;ffd030 ffffff;60c0ff ffffff;ff70d0 fff0ff|Bastelglitzer/Craft Glitter,Klebesterne/Sticker Stars,Wunderkerze/Sparkler,Nachthimmel/Night Sky,Wunsch frei/Make a Wish,Funkelbad/Sparkle Bath,Polarnacht/Polar Night,Sternenstaub/Stardust,Milchstraße/Milky Way
schall|bass strobo neon|707888 b0c0d0;30e070 ffe030;ff3070 ffb030;8040ff 40e0ff|Handylautsprecher/Phone Speaker,Weckerradio/Clock Radio,Blechdose/Tin Can,Nachbarn/The Neighbors,Kofferraumbass/Trunk Bass,Rückkopplung/Feedback,Boxenturm/Speaker Stack,Trommelfell/Eardrum,Bassgewitter/Bass Storm
ketten|ketten rost panzer|706860 a09888;8a8f98 e0e6f0;d09020 ffe080;802020 ff6050|Fahrradschloss/Bike Lock,Hundeleine/Dog Leash,Ankerkette/Anchor Chain,Zellentür/Cell Door,Schwere Glieder/Heavy Links,Goldkette/Gold Chain,Folterkeller/Torture Cellar,Kettenhund/Chained Hound,Kette der Verdammten/Chain of the Damned
netz|netz schatten knochen|909098 d0d0d8;c0c8d0 ffffff;50a040 d0ffa0;a03050 ffb0c0|Staubweben/Dusty Cobwebs,Kellerecke/Cellar Corner,Mottenfänger/Moth Catcher,Spinnenseide/Spider Silk,Im Kokon/In the Cocoon,Achtbeiner/Eight Legs,Giftnetz/Venom Web,Königin der Spinnen/Spider Queen,Netz des Todes/Web of Death
augen|augen seuche schleim|808060 c8c8a8;40a0e0 f4f8ff;e03020 fff4e8;60d030 f8fff0|Müde Augen/Tired Eyes,Glubscher/Googly Eyes,Türspion/Peephole,Schielauge/Cross-Eyed,Hundert Blicke/Hundred Stares,Todesblick/Death Glare,Schlafmangel/Lack of Sleep,Alles gesehen/Seen It All,Das große Starren/The Great Stare
zaehne|zaehne knochen wut|706050 c8b890;902030 f4ead0;603080 f0e0ff;205030 e0ffe0|Milchzähne/Baby Teeth,Gebiss/Dentures,Zahnlücke/Tooth Gap,Karies/Cavities,Beißer/Biter,Piranha/Piranha,Reißzahn/Fang,Tausend Zähne/Thousand Teeth,Großes Fressen/Great Feast
schleim|schleim seuche tiefsee|7a8040 b0b870;40c020 d0ff60;c020a0 ffa0f0;20a0a0 b0ffff|Schnupfen/Runny Nose,Wackelpudding/Jelly,Abflussreste/Drain Gunk,Schneckenspur/Snail Trail,Giftschleim/Toxic Slime,Ausfluss/Discharge,Ätzend/Corrosive,Blobfisch/Blobfish,Lebender Schleim/Living Slime
helix|adern plasma seuche|708088 a0b0b8;e03050 40a0ff;30e080 e0ff40;c060ff ff80c0|Nudelsuppe/Noodle Soup,Schnürsenkel/Shoelace,Labormaus/Lab Mouse,Testreihe/Test Series,Doppelstrang/Double Strand,Mutant/Mutant,Genfehler/Gene Defect,Versuch 13/Experiment 13,Umgeschrieben/Rewritten
code|code platine glitch|608060 a0c0a0;20ff50 d0ffd8;ff9020 fff0c0;30a0ff d0f0ff|Taschenrechner/Pocket Calculator,Hausaufgabe/Homework,Passwort 123/Password 123,Kommandozeile/Command Line,Nullen und Einsen/Zeros and Ones,Firewall/Firewall,Hintertür/Backdoor,Verschlüsselung/Encryption,Die Maschine/The Machine
waben|panzer plasma visier|707880 b0b8c8;30a0ff d0f0ff;ffb020 fff0b0;a040ff e8d0ff|Bienenstock/Beehive,Maschendraht/Chicken Wire,Pappschild/Cardboard Shield,Energiesparmodus/Power Saving,Schutzfeld/Force Field,Prallschild/Bounce Shield,Honigfalle/Honey Trap,Kraftwerk/Power Plant,Unzerstörbar/Indestructible
galaxie|leere nova portal|506070 90a0b0;7030ff ff80d0;2060d0 60ffe0;d04020 ffd060|Kleiner Fleck/Tiny Speck,Teleskop/Telescope,Weltraummüll/Space Junk,Raumstation/Space Station,Sternennebel/Star Nebula,Andromeda/Andromeda,Roter Riese/Red Giant,Urknall/Big Bang,Ende des Universums/End of the Universe
draht|draht rost warn|706050 a09080;909aa4 e0e8f0;a04020 ff9050;405868 90c8e0|Büroklammer/Paper Clip,Gartenzaun/Garden Fence,Rostdraht/Rusty Wire,Kleiderbügel/Coat Hanger,Betreten verboten/No Trespassing,Niemandsland/No Mans Land,Stachelhaut/Spiked Skin,Todeszaun/Death Fence,Stahldornen/Steel Thorns
gitter|ketten laser visier|707070 b0b0b0;ff2040 ffa0b0;20e0ff e0ffff;c0ff20 f8ffd0|Fliegengitter/Fly Screen,Karopapier/Graph Paper,Einkaufskorb/Shopping Cart,Gitterbett/Crib,Sicherheitsstufe/Security Level,Banktresor/Bank Vault,Hochsicherheit/Maximum Security,Käfigkampf/Cage Fight,Lebenslang/Life Sentence
sirene|sirene warn klinik|807060 b0a090;ff2020 3060ff;ff9020 ffe060;30ff80 ffffff|Fahrradlicht/Bike Light,Parkplatzwächter/Parking Guard,Blinker/Turn Signal,Pannenhilfe/Roadside Help,Blaulicht/Blue Light,Großeinsatz/Major Incident,Code Rot/Code Red,Ausgangssperre/Curfew,Letzte Warnung/Final Warning
funken|glut saege warn|907050 d0b080;ff8020 fff0b0;40c0ff f0ffff;ff40c0 ffe0f8|Schraubenschlüssel/Wrench,Streichfläche/Striker Strip,Schleifstein/Grindstone,Trennscheibe/Cutting Disc,Schweißnaht/Weld Seam,Funkenflug/Flying Sparks,Schmiede/Forge,Metall auf Metall/Metal on Metal,Meteorschauer/Meteor Shower
saege|saege panzer rost|807870 b0a8a0;a0a8b0 f0f4f8;b02020 ff9080;c08020 ffe0a0|Stumpfe Säge/Blunt Saw,Dosenöffner/Can Opener,Baumarkt/Hardware Store,Rasenmäher/Lawnmower,Tischsäge/Table Saw,Holzfäller/Lumberjack,Häcksler/Wood Chipper,Klingenkreis/Ring of Blades,Zerstückler/Dismemberer
blasen|tiefsee schleim frost|8090a0 c0d0e0;40c0ff e0ffff;ff80c0 fff0f8;60ff60 f0ffe0|Spülmittel/Dish Soap,Badewanne/Bathtub,Brausepulver/Fizz Powder,Aquarium/Fish Tank,Tauchgang/Deep Dive,Siedepunkt/Boiling Point,Giftküche/Poison Kitchen,Druckabfall/Pressure Drop,Unter Wasser/Underwater
holo|visier neon warn|707880 a8b0c0;30e0ff e0ffff;ff40a0 ffe0f0;ffd020 ff4020|Klebeband/Duct Tape,Absperrband/Barrier Tape,Werbetafel/Billboard,Barcode/Barcode,Hologramm/Hologram,Projektion/Projection,Zweites Ich/Second Self,Phantom/Phantom,Nur ein Trugbild/Just an Illusion`;
/* Zweite Reihe (0.147.0): zwoelf neue Effekte. Aufbau wie oben, in der Liste ganz hinten */
const FEST2=`haende|friedhof|Griff aus dem Grab|Grip from the Grave|3aa060 c8ffb0
schaedel|knochen|Krone der Schädel|Crown of Skulls|ff5a10 fff0c8
spinnen|netz|Achtbeiniger Tod|Eight-Legged Death|a020ff ff60a0
hirn|adern|Denkende Waffe|Thinking Weapon|e04070 ffb8d0
geister|geist|Geisterzug|Ghost Train|30d0ff f0ffff
atom|seuche|Kernschmelze|Meltdown|60ff20 f8ffa0
feuerwerk|neon|Letztes Silvester|Last New Year|ff3090 ffe040
magma|lava|Herz der Erde|Heart of the Earth|ff3800 ffd060
fledermaus|schatten|Blutmondschwarm|Blood Moon Swarm|d00828 ff7050
zahnrad|rost|Uhrwerk des Todes|Clockwork of Death|c07818 ffe8a0
maden|wut|Von innen zerfressen|Eaten from Within|c8b070 fff8d8
splitter|kristall|Zerbrochener Spiegel|Broken Mirror|40a0ff ffffff`.split('\n').map(q=>{const[a,w,de,en,f]=q.split('|');return{w,a,de,en,f,r:6}});
const REIHE2=`haende|friedhof schatten wut|707868 a8b0a0;30a050 c0ffb0;a02030 ffb0a0;6040c0 e0d0ff|Händedruck/Handshake,Langfinger/Pickpocket,Fass mich nicht an/Do Not Touch,Kellerhände/Cellar Hands,Zugriff/Seizure,Aus dem Boden/Out of the Ground,Würger/Strangler,Hundert Hände/Hundred Hands,Festgehalten/Held Forever
schaedel|knochen friedhof glut|807868 c0b8a0;e0d8c0 ffffff;ff4020 ffe0a0;40c0ff f0ffff|Gummischädel/Rubber Skull,Biologiestunde/Biology Class,Kopfschmerz/Headache,Beinhaus/Ossuary,Totenwache/Death Watch,Schädeltanz/Skull Dance,Kopfjäger/Headhunter,Lachende Tote/Laughing Dead,Herr der Schädel/Lord of Skulls
spinnen|netz dornen schatten|605850 a09888;a03020 ffb060;30b060 d8ff90;7030c0 ffa0ff|Hausspinne/House Spider,Kitzeln/Tickle,Dachboden/Attic,Krabbelkiste/Crawl Box,Schwarze Witwe/Black Widow,Giftzahn/Venom Fang,Spinnenplage/Spider Plague,Brutkammer/Brood Chamber,Arachnophobie/Arachnophobia
hirn|adern schleim seuche|786060 b09898;d05070 ffc0d0;8040c0 f0b0ff;50a040 e0ffb0|Brummschädel/Thick Head,Hirnfrost/Brain Freeze,Denkpause/Pause for Thought,Geistesblitz/Brainstorm,Graue Zellen/Grey Cells,Kopfsache/Mind Matter,Gedankenfresser/Thought Eater,Hirntot/Brain Dead,Das Superhirn/The Mastermind
geister|geist leere frost|707880 b0b8c8;40c0c0 e0ffff;9060ff f0e0ff;ff6080 ffe0e0|Bettlaken/Bed Sheet,Zugluft/Cold Draught,Spukhaus/Haunted House,Poltergeist/Poltergeist,Flüstern/Whisper,Verlorene Seele/Lost Soul,Geisterstunde/Witching Hour,Heimsuchung/Haunting,Seelenstrom/Stream of Souls
atom|seuche plasma warn|707860 b0b890;60d020 f0ff90;20b0ff e0ffff;ffa010 fff0a0|Chemiebaukasten/Chemistry Set,Batterietest/Battery Test,Halbwertszeit/Half-Life,Geigerzähler/Geiger Counter,Sperrgebiet/Restricted Area,Brennstab/Fuel Rod,Strahlenopfer/Radiation Victim,Kettenreaktion/Chain Reaction,Kritische Masse/Critical Mass
feuerwerk|neon nova gold|786878 b0a0b0;ff4060 ffe060;40a0ff f0f8ff;40ff90 ffff90|Knallerbse/Snap Pop,Tischfeuerwerk/Table Firework,Goldregen/Golden Rain,Heuler/Screamer,Raketenstart/Rocket Launch,Himmelslichter/Sky Lights,Großes Finale/Grand Finale,Feuerblumen/Fire Flowers,Der ganze Himmel/The Whole Sky
magma|lava glut rost|785850 b09080;ff4000 ffc040;ff2060 ffb090;3060ff a0f0ff|Herdplatte/Hot Plate,Bügeleisen/Flat Iron,Grillkohle/Barbecue Coal,Heißer Stein/Hot Stone,Erdkruste/Crust,Vulkanasche/Volcanic Ash,Lavastrom/Lava Flow,Schlackeherz/Slag Heart,Ausbruch der Tiefe/Eruption of the Deep
fledermaus|schatten leere blut|686068 a098a0;8030c0 f0b0ff;c01020 ff9070;3050a0 b0d0ff|Regenschirm/Umbrella,Papierflieger/Paper Plane,Kirchturm/Belfry,Flattermann/Flutterer,Höhlenecho/Cave Echo,Nachtflug/Night Flight,Vampirball/Vampire Ball,Blutsauger/Bloodsucker,Schwarze Schwingen/Black Wings
zahnrad|rost panzer gold|786858 b0a080;b07020 ffe0a0;8090a0 f0f8ff;40a090 d0fff0|Spieluhr/Music Box,Küchenwecker/Kitchen Timer,Getriebeschaden/Gearbox Failure,Taschenuhr/Pocket Watch,Präzision/Precision,Überstunden/Overtime,Uhrmacher/Watchmaker,Die Zeit läuft ab/Time Runs Out,Ewiges Getriebe/Eternal Gears
maden|wut schleim seuche|807860 b8b090;d0b060 fff0c0;c05060 ffd0c0;80a030 f0ffa0|Angelköder/Fishing Bait,Apfelwurm/Apple Worm,Biotonne/Compost Bin,Gummiwürmer/Gummy Worms,Verdorben/Spoiled,Kompost/Compost,Parasit/Parasite,Wirtskörper/Host Body,Alles lebt/Everything Lives
splitter|kristall frost leere|808890 b8c0c8;60b0ff ffffff;ff80c0 fff0ff;60ffb0 f0fff8|Flaschenscherben/Bottle Shards,Sprung im Glas/Cracked Glass,Kaputte Scheibe/Broken Window,Sieben Jahre Pech/Seven Years Bad Luck,Kaleidoskop/Kaleidoscope,Scherbenregen/Rain of Shards,Spiegelkabinett/Hall of Mirrors,Klirrende Kälte/Bitter Cold,Zersplitterte Zeit/Shattered Time`;
const hell=(h,r)=>{let c=[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));const m=(c[0]+c[1]+c[2])/3,k=r===1?.42:r===2?.16:0,d=r===1?.78:r===2?.92:1;/* niedrige Raenge blasser */return c.map(v=>Math.round((v+(m-v)*k)*d).toString(16).padStart(2,'0')).join('')};
/* Reaktive Tarnungen: Der Mantel lebt mit dem Kampf. re = worauf er reagiert (0 Schuesse, 1 Kill-Serie, 2 Nachladen, 3 wenig Leben, 4 Kills). 25 Effekte mal 10 Arten. Nur hinten anhaengen */
export const REAKT=[['bei Schüssen','when shooting'],['bei Kill-Serien','on kill streaks'],['beim Nachladen','when reloading'],['bei wenig Leben','at low health'],['bei Kills','on kills']];
function reaktiv(RE_=REIHE){const V=[['Lade','Reload',2,1],['Dauer','Steady',0,2],['Puls','Pulse',3,2],['Hitze','Heat',0,3],['Blut','Blood',4,3],['Wechsel','Swap',2,4],['Rausch','Frenzy',1,4],['Zorn','Fury',1,5],['Seelen','Soul',4,5],['Todes','Death',3,6]],
 N={flamme:'brand/Fire',blitz:'blitz/Bolt',tentakel:'griff/Grip',eis:'frost/Frost',runen:'rune/Rune',blut:'strom/Stream',schatten:'nebel/Mist',laser:'strahl/Ray',disko:'licht/Light',ranke:'dorn/Thorn',glitch:'störung/Glitch',sog:'sog/Vortex',sterne:'stern/Star',schall:'welle/Wave',ketten:'kette/Chain',netz:'netz/Web',augen:'auge/Eye',zaehne:'biss/Bite',schleim:'schleim/Slime',code:'code/Code',waben:'wabe/Comb',galaxie:'nova/Nova',draht:'draht/Wire',sirene:'alarm/Alarm',saege:'säge/Saw',haende:'hände/Hands',schaedel:'schädel/Skull',spinnen:'spinne/Spider',hirn:'hirn/Brain',geister:'geist/Ghost',atom:'atom/Atom',feuerwerk:'rakete/Rocket',magma:'magma/Magma',fledermaus:'flügel/Bat',zahnrad:'getriebe/Gear',maden:'made/Maggot',splitter:'splitter/Shard'},l=[];
 for(const z of RE_.split('\n')){const[a,w,f]=z.split('|');if(!N[a])continue;const W=w.split(' '),F=f.split(';'),[de,en]=N[a].split('/');V.forEach(([d,e,re,r],i)=>l.push({w:W[(i+1)%W.length],a,de:d+de,en:e+' '+en,f:F[(i*3+l.length)%F.length].split(' ').map(h=>hell(h,r)).join(' '),r,re}))}return l}
const reihe_=l=>{const[a,w,f,n]=l.split('|'),W=w.split(' '),F=f.split(';'),N=n.split(','),R=N.length===8?RA8:RA9;return N.map((q,i)=>{const[de,en]=q.split('/'),r=R[i],c=F[r===1?0:(i+1)%F.length].split(' ').map(h=>hell(h,r)).join(' ');return{w:W[i%W.length],a,de,en,f:c,r}})};
export const LISTE=[...FEST,...REIHE.split('\n').flatMap(reihe_),/* nur zu Neujahr */{w:'nova',a:'sterne',de:'Neujahrszauber',en:'New Year Magic',f:'ff9a10 fff0b0',r:6,z:'neujahr:1',b:'funken'},...reaktiv(),...FEST2,...REIHE2.split('\n').flatMap(reihe_),...reaktiv(REIHE2)];
export const ALT_N=533;
/* Ab Rang 5 liegt ein zweiter Effekt darueber */
export const DAZU={flamme:'funken',blitz:'waben',tentakel:'augen',eis:'sterne',runen:'galaxie',blut:'zaehne',schatten:'augen',laser:'gitter',disko:'sterne',ranke:'blut',glitch:'code',sog:'blitz',sterne:'galaxie',schall:'laser',ketten:'flamme',netz:'schleim',augen:'schatten',zaehne:'blut',schleim:'blasen',helix:'blitz',code:'glitch',waben:'blitz',galaxie:'sog',draht:'blut',gitter:'laser',sirene:'funken',funken:'flamme',saege:'funken',blasen:'schleim',holo:'glitch',haende:'schatten',schaedel:'flamme',spinnen:'netz',hirn:'blitz',geister:'sterne',atom:'waben',feuerwerk:'funken',magma:'flamme',fledermaus:'blut',zahnrad:'funken',maden:'schleim',splitter:'sterne'};
/* Wie voll (0..1), wie schnell, wie fein, wie hell */
export const KRAFT=[null,[.44,.45,.8,.55],[.58,.65,.9,.72],[.74,.85,1,.86],[.9,1,1.05,1],[1,1.15,1.1,1.05],[1,1.3,1.15,1.15]];
