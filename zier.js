// Spielerkarte: Hintergrund, Rahmen, Banner, Randfarbe, Randeffekt und Titel, dazu die gemalten Tarnungen.
// 400 Themen mit eigenem Motiv, eigenem Namen und eigener Farbwelt: 1 bis 250 stehen still, 251 bis 400 bewegen sich.
// Alles wird mit wenigen Malern aus dem Motiv gezeichnet, es gibt keine Bilddateien. Motive: game-icons.net, CC BY 3.0 (siehe README)
/* ab 401: Motive nur fuer Tarnungen, bis CS still, danach bewegt */export const FEST=250,ALLE=400,CS=472,CAN=643,bewegt=n=>n>FEST&&n<=ALLE||n>CS;
export const TH=`3d-glasses|Kinogänger|Moviegoer|350|190|d
abacus|Kopfrechner|Number Cruncher|30|200|e
acorn|Eichhörnchen|Squirrel|28|95|e
air-balloon|Himmelsfahrer|Sky Sailor|200|20|h
alarm-clock|Frühaufsteher|Early Bird|45|200|h
alien-skull|Besucher|Visitor|130|280|d
amphora|Olympier|Olympian|18|40|e
anchor|Seebär|Sea Dog|215|45|d
angel-wings|Schutzengel|Guardian Angel|210|50|h
angler-fish|Tiefseefischer|Deep Sea Angler|225|60|d
animal-skull|Knochensammler|Bone Collector|40|10|e
ant|Ameisenkönig|Ant King|15|80|e
anubis|Totenwächter|Tomb Keeper|45|225|d
anvil|Schmied|Blacksmith|18|210|d
aquarium|Fischfreund|Fish Friend|190|30|h
archery-target|Meisterschütze|Marksman|0|50|h
armadillo|Gürteltier|Armadillo|25|180|p
artichoke|Gemüsehändler|Greengrocer|95|320|p
asian-lantern|Laternenträger|Lantern Bearer|5|45|d
astronaut-helmet|Raumfahrer|Astronaut|220|25|d
aubergine|Nachtschatten|Nightshade|285|100|d
audio-cassette|Mixtape|Mixtape|320|175|p
avocado|Avocado|Avocado|80|45|p
axe-in-stump|Holzfäller|Lumberjack|10|120|e
axolotl|Axolotl|Axolotl|340|185|p
badger|Dachs|Badger|0|0|m
bagpipes|Hochländer|Highlander|140|0|e
ballerina-shoes|Tänzerin|Ballet Star|335|45|p
balloon-dog|Ballonhund|Balloon Dog|210|330|h
bamboo|Bambuswald|Bamboo Grove|105|50|p
banana|Bananenrepublik|Banana Boss|52|130|h
bandana|Rebell|Rebel|0|210|d
banjo|Straßenmusiker|Busker|32|170|e
barbed-wire|Sperrgebiet|Restricted|60|0|m
barn-owl|Nachteule|Night Owl|260|45|d
barrel|Kellermeister|Cellar Master|25|350|e
baseball-bat|Schläger|Slugger|205|0|h
basketball-ball|Korbjäger|Hoopster|22|265|d
bat|Fledermaus|Night Flyer|270|0|d
bathtub|Badewannenkapitän|Bathtub Captain|185|45|p
battle-tank|Panzerfahrer|Tank Driver|85|35|e
beach-ball|Strandläufer|Beachcomber|190|350|h
bear-head|Bärenstark|Bear Strong|25|130|e
beaver|Biber|Beaver|28|195|e
bee|Imker|Beekeeper|46|30|h
beer-horn|Wikingerwirt|Viking Host|35|205|e
beetle-shell|Käfersammler|Beetle Fan|160|290|d
bell-pepper|Paprika|Pepper|120|5|h
biceps|Muskelpaket|Powerhouse|12|200|h
binoculars|Späher|Lookout|75|190|e
biohazard|Seuchenherd|Outbreak|55|120|n
biplane|Doppeldecker|Biplane|0|200|p
bird-cage|Freigeist|Free Spirit|45|280|p
birch-trees|Birkenhain|Birch Grove|48|160|h
black-knight-helm|Schwarzer Ritter|Black Knight|0|0|m
boar-tusks|Wildschwein|Wild Boar|20|90|d
bonsai-tree|Gärtner|Gardener|110|350|p
book-pile|Bücherwurm|Bookworm|15|175|e
boombox|Blockparty|Block Party|300|55|n
boomerang|Rückkehrer|Comeback Kid|30|15|e
bowling-alley|Alle Neune|Strike King|200|350|p
bow-tie|Gentleman|Gentleman|350|0|d
boxing-glove|Faustkämpfer|Boxer|358|215|d
bread|Bäcker|Baker|34|20|p
brick-wall|Maurer|Bricklayer|12|25|e
broccoli|Grünzeug|Greens|115|60|h
bug-net|Schmetterlingsfänger|Butterfly Catcher|95|300|p
bulldozer|Abrissbirne|Wrecker|45|0|e
bull-horns|Stier|Bull|0|35|d
bus|Busfahrer|Bus Driver|50|215|h
butterfly|Falterfreund|Butterfly|285|185|p
cactus|Wüstenfuchs|Desert Dweller|130|30|e
cake-slice|Naschkatze|Sweet Tooth|340|40|p
camel|Karawane|Caravan|36|265|e
camping-tent|Camper|Camper|145|40|d
candle-skull|Totenlicht|Death Light|40|300|d
candy-canes|Zuckerbäcker|Confectioner|355|170|h
cannon-ball|Kanonier|Cannoneer|210|25|m
canoe|Flusspilot|River Pilot|180|25|e
captain-hat-profile|Kapitän|Captain|220|48|h
capybara|Tiefenentspannt|Chill Capybara|30|160|p
caravel|Entdecker|Explorer|205|35|e
carousel|Jahrmarkt|Funfair|325|50|h
carrot|Möhrchen|Carrot|24|110|h
castle|Burgherr|Lord of the Keep|215|40|d
castle-ruins|Ruinensucher|Ruin Seeker|75|30|e
cat|Samtpfote|Velvet Paw|265|40|p
cauldron|Hexenküche|Witch Kitchen|105|280|d
cctv-camera|Aufpasser|Watcher|200|0|m
centaur|Kentaur|Centaur|28|230|e
chainsaw|Kettensäge|Chainsaw|14|55|d
champagne-cork|Partylöwe|Party Lion|48|330|d
cheese-wedge|Käserei|Cheesemonger|47|200|h
chef-toque|Küchenchef|Head Chef|0|45|h
chess-knight|Springer|Knight Move|0|0|m
chess-queen|Schachdame|Chess Queen|300|45|d
chicken|Hühnerdieb|Chicken Thief|8|48|h
chili-pepper|Scharfmacher|Hot Stuff|2|95|d
chocolate-bar|Schokoholic|Chocoholic|20|35|e
circular-sawblade|Sägewerk|Sawmill|205|20|m
clapperboard|Regisseur|Director|50|0|m
clown|Klassenclown|Class Clown|0|190|h
clover|Glückspilz|Lucky One|135|50|d
cobra|Kobra|Cobra|75|340|d
coffee-mug|Kaffeejunkie|Coffee Addict|22|180|e
coliseum|Gladiator|Gladiator|35|0|e
compact-disc|Plattenleger|Disc Jockey|190|310|p
compass|Wegweiser|Pathfinder|40|195|e
converse-shoe|Turnschuh|Sneakerhead|0|215|h
cookie|Krümelmonster|Cookie Fiend|32|210|p
coral|Riffbewohner|Reef Dweller|10|180|h
corn|Popcornbauer|Corn Farmer|50|100|h
cow|Kuhflüsterer|Cow Whisperer|100|0|p
cowboy-boot|Sheriff|Sheriff|28|5|e
crab|Krabbenfischer|Crab Fisher|8|195|h
crane|Kranführer|Crane Driver|42|210|d
croissant|Frühstückskönig|Breakfast King|33|345|p
crossed-swords|Schwertmeister|Sword Master|210|45|d
crow-dive|Krähe|Crow|250|0|m
crown|Majestät|Majesty|45|275|g
crystal-ball|Wahrsager|Fortune Teller|275|190|d
cuckoo-clock|Kuckuck|Cuckoo|25|140|e
cupcake|Törtchen|Cupcake|320|160|p
curling-stone|Eisschieber|Curler|195|0|h
daisy|Gänseblümchen|Daisy|48|130|h
dart|Dartkönig|Darts King|140|0|d
desert-skull|Wüstenschädel|Desert Skull|33|185|e
devil-mask|Teufelskerl|Daredevil|357|25|d
diamond-trophy|Juwelier|Jeweller|190|280|h
diamonds|Millionär|Millionaire|45|150|g
dinosaur-egg|Urzeit|Prehistoric|85|25|e
dinosaur-rex|Tyrann|Tyrant|110|15|d
director-chair|Produzent|Producer|45|345|d
diving-helmet|Taucherglocke|Hard Hat Diver|195|30|e
djembe|Trommler|Drummer|20|45|e
dodo|Dodo|Dodo|190|35|p
donkey|Esel|Donkey|215|30|p
donut|Donutkönig|Donut King|330|30|p
doner-kebab|Dönermeister|Kebab Master|15|90|h
dove|Friedenstaube|Peacekeeper|205|95|h
dragon-head|Drachenreiter|Dragon Rider|150|20|d
drum-kit|Taktgeber|Beat Keeper|350|45|d
duck|Entenvater|Duck Dad|48|195|h
dumpling|Teigtasche|Dumpling|38|0|p
dwarf-king|Zwergenkönig|Dwarf King|15|45|g
eagle-head|Adlerauge|Eagle Eye|210|42|d
easter-egg|Eiersucher|Egg Hunter|290|95|p
eel|Aal|Eel|165|240|d
egyptian-pyramids|Pharao|Pharaoh|42|215|e
elephant-head|Dickhäuter|Thick Skin|215|340|p
elven-castle|Elfenreich|Elven Realm|160|285|p
executioner-hood|Henker|Executioner|0|0|d
f1-car|Rennfahrer|Racing Driver|0|55|h
fairy|Waldfee|Forest Fairy|130|310|p
farm-tractor|Landwirt|Farmer|105|10|e
fedora|Detektiv|Detective|35|220|m
film-projector|Kinoheld|Movie Hero|220|45|d
fire-extinguisher|Feuerwehr|Firefighter|2|200|h
fishing-pole|Angler|Fisherman|200|90|e
flamingo|Flamingo|Flamingo|338|175|h
flute|Rattenfänger|Pied Piper|60|280|p
forklift|Lagerist|Warehouse Hero|38|215|h
fountain-pen|Schriftsteller|Novelist|230|40|m
fox-head|Schlaufuchs|Sly Fox|20|205|h
french-fries|Pommesbude|Chip Shop|48|355|h
frog-prince|Froschkönig|Frog Prince|125|48|h
fuji|Bergsteiger|Mountaineer|225|345|p
gas-mask|Atemlos|Breathless|80|20|m
gears|Mechaniker|Mechanic|30|200|m
gingerbread-man|Lebkuchen|Gingerbread|25|0|p
glider|Segelflieger|Glider|195|50|p
goat|Bergziege|Mountain Goat|30|215|h
goblin-head|Kobold|Goblin|95|35|d
gold-bar|Goldgräber|Gold Digger|44|20|g
golf-flag|Einlochprofi|Hole in One|130|0|h
gorilla|Silberrücken|Silverback|220|90|m
grand-piano|Pianist|Pianist|0|45|m
grapes|Winzer|Winemaker|280|90|d
great-pyramid|Schatzjäger|Treasure Hunter|38|170|g
griffin-symbol|Greif|Griffin|42|355|d
guitar|Gitarrenheld|Guitar Hero|18|260|e
hamburger|Burgerbrater|Burger Flipper|36|120|h
hammer-nails|Handwerker|Handyman|28|215|h
handcuffs|Ausbrecher|Escape Artist|35|210|m
harp|Harfenspieler|Harpist|46|160|g
hedgehog|Igel|Hedgehog|25|85|p
helicopter|Hubschrauber|Chopper Pilot|90|205|e
high-heel|Stöckelschuh|High Heels|345|280|d
hockey|Eishockeyprofi|Hockey Pro|205|355|h
holy-hand-grenade|Heilige Granate|Holy Grenade|46|0|g
honey-jar|Honigtopf|Honeypot|40|15|h
horse-head|Pferdeflüsterer|Horse Whisperer|22|95|e
hot-dog|Würstchenbude|Hot Dog Stand|10|48|p
hourglass|Zeitreisender|Time Traveller|42|260|d
hummingbird|Kolibri|Hummingbird|165|325|h
hyena-head|Hyäne|Hyena|40|350|e
ice-cream-cone|Eisverkäufer|Ice Cream Van|335|190|p
iceberg|Eisberg|Iceberg|198|225|h
igloo|Polarforscher|Polar Explorer|205|30|h
jellyfish|Qualle|Jellyfish|300|195|d
jester-hat|Hofnarr|Court Jester|290|50|h
juggler|Jongleur|Juggler|175|25|h
kangaroo|Känguru|Kangaroo|22|48|e
katana|Samurai|Samurai|355|0|m
kimono|Kirschblüte|Cherry Blossom|345|95|p
kite|Drachensteiger|Kite Flyer|200|330|h
kiwi-bird|Kiwi|Kiwi|75|25|p
koala|Koala|Koala|210|120|p
labrador-head|Bester Freund|Best Friend|38|205|p
ladybug|Marienkäfer|Ladybird|0|110|h
light-bulb|Erfinder|Inventor|52|230|d
lighthouse|Leuchtturmwärter|Lighthouse Keeper|0|210|h
lips|Herzensbrecher|Heartbreaker|345|320|d
lizardman|Echsenmensch|Lizardman|100|45|d
lotus-flower|Meditation|Zen Master|310|165|p
luchador|Wrestler|Luchador|195|0|h
lynx-head|Luchs|Lynx|33|190|e
magic-hat|Zauberkünstler|Magician|275|0|d
magnet|Anziehend|Attractive|0|220|h
mammoth|Mammut|Mammoth|18|200|e
maracas|Fiesta|Fiesta|15|170|h
matryoshka-dolls|Matroschka|Matryoshka|355|45|h
mermaid|Meerjungfrau|Mermaid|175|290|p
microscope|Forscher|Scientist|175|210|h
minotaur|Minotaurus|Minotaur|8|40|d
moai|Osterinsel|Easter Island|100|200|m
monkey|Affentheater|Monkey Business|26|55|p
mummy-head|Mumie|Mummy|45|170|e
mushroom|Pilzsammler|Mushroom Picker|0|75|e
musical-notes|Ohrwurm|Earworm|255|330|p
mustache|Schnurrbart|Moustache|25|185|m
nachos|Nachoteller|Nacho Plate|42|5|h
nautilus-shell|Urmeer|Ancient Sea|20|190|p
ninja-mask|Schattenläufer|Shadow Runner|240|355|d
octopus|Oktopus|Octopus|355|215|d
oil-rig|Ölbaron|Oil Baron|30|200|d
onigori|Sushimeister|Sushi Master|0|130|p
ostrich|Kopf im Sand|Head in Sand|320|38|e
paint-brush|Künstler|Artist|200|45|h
tiger-head|Tiger|Tiger|28|0|d
toucan|Tukan|Toucan|38|170|h
unicorn|Einhorn|Unicorn|295|185|p
ufo|Entführt|Abducted|155|95|d
viking-helmet|Wikinger|Viking|205|30|m
watermelon|Melonenkönig|Melon King|350|125|h
wolf-head|Leitwolf|Alpha Wolf|220|195|d
treasure-map|Schatzkarte|Treasure Map|35|5|e
sunflower|Sonnenblume|Sunflower|47|95|h
snowman|Schneemann|Snowman|200|20|h
trojan-horse|Trojaner|Trojan|25|235|e
atom|Atomphysiker|Atom Smasher|175|320|n
alien-fire|Marsmensch|Martian|95|285|n
amethyst|Kristallhöhle|Crystal Cave|280|190|n
angry-eyes|Böser Blick|Evil Glare|0|25|d
artificial-intelligence|Künstliche Intelligenz|Artificial Mind|190|150|n
asteroid|Asteroid|Asteroid|25|260|d
aura|Aura|Aura|55|320|n
bat-wing|Vampirfürst|Vampire Lord|350|275|d
beam-satellite|Funkstille|Radio Silence|165|220|n
behold|Allsehend|All-Seeing|280|95|d
black-hole-bolas|Ereignishorizont|Event Horizon|25|265|n
bleeding-eye|Blutauge|Blood Eye|355|200|d
blood|Blutspender|Blood Donor|357|0|d
boiling-bubbles|Kochtopf|Boiling Point|100|55|n
bolt-eye|Blitzauge|Lightning Eye|55|210|n
bottled-bolt|Flaschenblitz|Bottled Bolt|195|50|n
brain-freeze|Hirnfrost|Brain Freeze|195|330|h
brain-tentacle|Gedankenleser|Mind Reader|315|145|n
bubbles|Seifenblase|Bubble|185|310|p
burning-book|Verbotenes Buch|Forbidden Book|20|285|d
burning-eye|Feuerauge|Eye of Fire|18|50|n
burning-forest|Waldbrand|Forest Fire|15|110|d
burning-meteor|Meteor|Meteor|12|230|n
burning-skull|Feuerschädel|Fire Skull|22|0|n
campfire|Lagerfeuer|Campfire|28|215|d
candle-flame|Kerzenschein|Candlelight|40|350|d
carnivorous-plant|Fleischfresser|Flesh Eater|110|340|n
chain-lightning|Kettenblitz|Chain Lightning|205|280|n
chaingun|Dauerfeuer|Rapid Fire|38|0|d
cloak|Unsichtbar|Unseen|250|180|d
cobweb|Netzwerker|Web Weaver|0|285|m
comet-spark|Komet|Comet|195|45|n
computer-fan|Lüfter|Overclocked|180|335|n
cosmic-egg|Urknall|Big Bang|290|30|n
crystal-cluster|Kristallmagier|Crystal Mage|175|260|n
crystal-eye|Kristallauge|Crystal Eye|165|300|n
curled-tentacle|Krakenjäger|Kraken Hunter|270|170|n
cyber-eye|Kyborg|Cyborg|355|185|n
daemon-skull|Dämon|Demon|355|40|n
death-skull|Totenkopf|Death's Head|0|0|m
detonator|Sprengmeister|Demolitionist|5|50|d
digital-trace|Hacker|Hacker|130|100|n
disintegrate|Zerfall|Disintegrate|30|185|n
djinn|Flaschengeist|Genie|225|45|n
dna1|Genlabor|Gene Lab|150|210|n
dragon-breath|Drachenatem|Dragon Breath|15|290|n
dragon-orb|Drachenperle|Dragon Orb|40|165|n
dread-skull|Schreckgespenst|Dreadful|85|0|d
dream-catcher|Traumfänger|Dream Catcher|255|30|p
dripping-honey|Honigdieb|Honey Thief|42|28|h
earth-crack|Erdbeben|Earthquake|18|40|d
eclipse-flare|Sonnenfinsternis|Solar Eclipse|38|275|n
electric|Starkstrom|High Voltage|52|200|n
embryo|Klon|Clone|340|175|n
energy-breath|Energiequelle|Power Source|170|60|n
evil-comet|Unheil|Doom|300|90|n
evil-tree|Geisterwald|Haunted Forest|265|120|d
exploding-planet|Weltuntergang|Doomsday|8|215|n
eye-of-horus|Horus|Eye of Horus|45|195|g
fairy-wand|Sternenstaub|Stardust|50|300|p
falling-star|Sternschnuppe|Shooting Star|225|50|d
fireflake|Feuer und Eis|Fire and Ice|15|200|n
fireplace|Kamin|Fireside|20|35|e
firework-rocket|Silvester|New Year|330|50|n
flame-tunnel|Feuertunnel|Fire Tunnel|10|60|n
flamethrower|Flammenwerfer|Flamethrower|18|90|d
floating-ghost|Poltergeist|Poltergeist|190|265|d
flying-shuriken|Wurfstern|Throwing Star|215|0|m
fluffy-swirl|Wirbelwind|Whirlwind|180|40|p
fog|Nebelkrähe|Fog Walker|215|160|m
fossil|Fossil|Fossil|30|110|e
frankenstein-creature|Frankenstein|Frankenstein|115|270|d
frostfire|Frostfeuer|Frostfire|200|285|n
galaxy|Galaxie|Galaxy|275|210|n
ghost|Geisterstunde|Witching Hour|160|270|d
glowing-hands|Heiler|Healer|50|155|n
gluttonous-smile|Vielfraß|Glutton|330|85|d
gooey-eyed-sun|Schleimsonne|Slime Sun|75|35|n
grim-reaper|Sensenmann|Grim Reaper|0|275|m
hanging-spider|Spinnenkönig|Spider King|0|110|d
haunting|Spukhaus|Haunted House|235|100|d
heat-haze|Hitzewelle|Heatwave|25|340|h
hive-mind|Schwarm|Hive Mind|48|0|n
holosphere|Hologramm|Hologram|185|300|n
hydra|Hydra|Hydra|145|45|n
hypersonic-bolt|Überschall|Supersonic|210|20|n
ice-golem|Eisgolem|Ice Golem|200|180|h
ifrit|Feuergeist|Ifrit|12|280|n
imp-laugh|Lachanfall|Cackle|345|65|n
infested-mass|Verseucht|Infested|70|320|n
ink-swirl|Tintenfleck|Ink Blot|235|340|m
interstellar-path|Sternenreise|Star Trip|255|170|n
kaleidoscope-pearls|Kaleidoskop|Kaleidoscope|320|60|p
laser-burst|Laserstrahl|Laser Burst|350|120|n
laser-turret|Geschützturm|Turret|0|190|n
lava|Lavastrom|Lava Flow|10|35|n
lightning-storm|Gewitter|Thunderstorm|230|55|n
lightning-tree|Blitzbaum|Lightning Tree|265|180|n
lightning-helix|Spannungsspirale|Volt Helix|190|330|n
magic-lamp|Wunderlampe|Magic Lamp|44|270|g
magic-portal|Portalspringer|Portal Jumper|285|25|n
magic-swirl|Zauberwirbel|Magic Swirl|305|180|n
manta-ray|Mantarochen|Manta Ray|205|165|d
masked-spider|Giftspinne|Venom Spider|120|0|n
maze|Labyrinth|Labyrinth|170|45|d
mecha-head|Mecha|Mecha|210|15|h
medusa-head|Medusa|Medusa|140|330|d
metal-golem-head|Eisengolem|Iron Golem|205|25|m
meteor-impact|Einschlag|Impact|22|195|d
missile-swarm|Raketenhagel|Missile Swarm|0|215|n
moon-bats|Mondnacht|Moonlit Night|50|255|d
mushroom-cloud|Atompilz|Mushroom Cloud|30|350|d
music-spell|Zauberklang|Magic Sound|290|160|p
night-sky|Sterngucker|Stargazer|228|48|d
nuclear|Reaktorkern|Reactor Core|90|55|n
ophanim|Lichtwesen|Being of Light|48|210|g
ouroboros|Ewigkeit|Eternity|155|45|g
perpendicular-rings|Orbit|Orbit|195|290|n
pinata|Piñata|Piñata|320|95|h
planet-core|Planetenkern|Planet Core|18|185|n
plasma-bolt|Plasmastrahl|Plasma Bolt|310|190|n
poison-cloud|Giftwolke|Poison Cloud|85|280|n
power-lightning|Generator|Generator|45|220|n
psychic-waves|Telepath|Telepath|300|220|n
pumpkin-lantern|Kürbiskopf|Pumpkin Head|25|275|d
radar-sweep|Radarfalle|Radar Trap|140|160|n
radioactive|Strahlemann|Glow Worm|65|135|n
rainbow-star|Regenbogen|Rainbow|0|180|p
raise-zombie|Totengräber|Gravedigger|105|25|d
ray-gun|Strahlenkanone|Ray Gun|115|310|n
ringed-planet|Saturn|Saturn|35|280|d
robot-golem|Roboter|Robot|195|45|h
rolling-energy|Energiekugel|Energy Ball|50|170|n
sandstorm|Sandsturm|Sandstorm|36|10|e
sea-serpent|Seeschlange|Sea Serpent|180|130|d
shambling-zombie|Untoter|Undead|90|0|d
shark-jaws|Haifischbecken|Shark Tank|205|355|d
shuriken-aperture|Klingensturm|Blade Storm|0|195|m
skull-in-jar|Kuriositäten|Curiosity Shop|150|35|d
slot-machine|Jackpot|Jackpot|48|345|g
smoking-volcano|Vulkan|Volcano|8|220|d
snowing|Schneegestöber|Snow Flurry|205|230|h
solar-system|Sonnensystem|Solar System|45|235|d
sonic-boom|Schallmauer|Sound Barrier|195|0|h
soul-vessel|Seelenfänger|Soul Catcher|165|285|n
spark-spirit|Funkenflug|Flying Sparks|35|320|n
spiral-bloom|Blütenwirbel|Petal Swirl|330|110|p
sun-radiations|Sonnenkönig|Sun King|46|15|g
tesla-coil|Teslaspule|Tesla Coil|200|265|n
tornado|Tornado|Tornado|190|35|m
ammonite|Ammonit|Ammonite|28|190|e
ankh|Lebenszeichen|Sign of Life|45|200|g
aztec-calendar-sun|Sonnenstein|Sun Stone|32|170|e
backpack|Rucksack|Backpack|95|25|e
barbed-coil|Stacheldrahtrolle|Razor Coil|210|0|m
bastet|Tempelkatze|Temple Cat|45|260|d
bat-mask|Maskenball|Masquerade|290|45|d
beanstalk|Bohnenranke|Beanstalk|110|50|p
beet|Rote Bete|Beetroot|330|110|h
bird-mask|Pestdoktor|Plague Doctor|0|0|m
boar|Keiler|Boar|22|60|e
bolt-cutter|Einbrecher|Burglar|215|45|m
briefcase|Geldkoffer|Briefcase|25|120|e
bunny-slippers|Hasenpantoffeln|Bunny Slippers|335|200|p
cactus-pot|Fensterbrett|Window Sill|130|15|p
calavera|Totentag|Day of the Dead|320|50|d
cannon-shot|Breitseite|Broadside|20|215|e
carambola|Sternfrucht|Star Fruit|55|95|h
centipede|Tausendfüßler|Centipede|12|80|e
chameleon-glyph|Chamäleon|Chameleon|120|300|h
cherry|Kirsche|Cherry|355|130|h
chewed-skull|Angeknabbert|Gnawed|40|0|e
claw-slashes|Krallenspur|Claw Marks|0|30|d
clownfish|Clownfisch|Clownfish|22|205|h
cog|Zahnkranz|Sprocket|35|205|m
coffee-beans|Röstmeister|Roast Master|20|35|e
crab-claw|Schere|Crab Claw|10|190|p
crescent-blade|Mondsichel|Crescent Blade|230|50|d
crossed-axes|Doppelaxt|Twin Axes|205|5|m
crossed-pistols|Duellant|Duellist|28|0|e
cut-diamond|Brillant|Brilliant|190|310|h
daemon-pull|Höllenbote|Hellbringer|0|45|d
dinosaur-bones|Knochenfund|Bone Find|35|120|e
double-dragon|Doppeldrache|Twin Dragon|0|0|d
dragonfly|Libelle|Dragonfly|170|280|p
drakkar|Langschiff|Longship|200|20|e
eight-ball|Billard|Eight Ball|140|0|m
elephant|Elefant|Elephant|200|45|p
fish-monster|Seeungeheuer|Sea Monster|170|0|d
fishbone|Fischgräte|Fishbone|205|20|h
flaming-trident|Dreizack|Trident|195|15|d
fleur-de-lys|Lilienwappen|Fleur-de-lis|225|48|g
fruit-bowl|Obstsalat|Fruit Salad|340|60|h
gargoyle|Wasserspeier|Gargoyle|210|90|m
horned-helm|Hornhelm|Horned Helm|30|0|m
horseshoe|Hufeisen|Horseshoe|35|130|e
kraken-tentacle|Fangarm|Tentacle|300|165|d
laurels|Lorbeer|Laurels|90|45|g
lotus|Lotus|Lotus|325|140|p
maple-leaf|Ahorn|Maple|14|45|e
mimic-chest|Mimik|Mimic|28|340|d
moon-claws|Mondkralle|Moon Claw|245|45|d
mounted-knight|Kreuzritter|Knight Rider|215|0|e
owl|Uhu|Owl|30|45|e
panda|Panda|Panda|0|120|m
parrot-head|Papagei|Parrot|130|0|h
paw-print|Fährte|Paw Print|25|75|e
pineapple|Ananas|Pineapple|48|120|h
pirate-flag|Freibeuter|Privateer|0|0|m
pirate-skull|Piratenkapitän|Pirate Captain|205|45|d
polar-bear|Eisbär|Polar Bear|200|0|h
popcorn|Filmabend|Movie Night|0|48|h
pretzel|Brezel|Pretzel|28|210|p
raven|Rabe|Raven|250|0|m
retro-controller|Spielkonsole|Retro Gamer|0|200|h
rooster|Gockel|Rooster|8|160|h
rose|Dornenrose|Thorn Rose|350|130|d
scarab-beetle|Skarabäus|Scarab|170|45|g
scorpion|Skorpion|Scorpion|40|0|d
sea-turtle|Meeresschildkröte|Sea Turtle|160|45|p
seahorse|Seepferdchen|Seahorse|45|190|h
skull-crossed-bones|Piratengift|Poison Mark|120|0|d
abstract-001|Sternzacken|Star Burst|50|280|n
abstract-010|Kreisel|Spinner|190|330|n
abstract-019|Knotenpunkt|Node|120|280|n
abstract-024|Spiegelung|Reflection|210|30|n
abstract-031|Verflochten|Interlaced|340|170|n
abstract-049|Gitterkern|Lattice Core|160|45|n
abstract-057|Kristallgitter|Crystal Lattice|270|60|n
abstract-066|Stoßwelle|Pulse Wave|10|200|n
abstract-073|Strudelstern|Vortex Star|300|130|n
abstract-082|Signalkette|Signal Chain|180|10|n
abstract-095|Taktrad|Clock Wheel|45|215|n
abstract-103|Doppelhelix|Twin Helix|145|320|n
abstract-113|Netzhaut|Retina|0|160|n
afterburn|Nachbrenner|Afterburner|15|210|n
all-seeing-eye|Geheimbund|Secret Order|48|280|g
angular-spider|Kantenspinne|Angular Spider|130|330|n
arcing-bolt|Lichtbogen|Arc Bolt|200|55|n
arrow-cluster|Pfeilhagel|Arrow Volley|35|200|n
atomic-slashes|Atomklinge|Atomic Slash|95|320|n
back-forth|Hin und Her|Back and Forth|185|25|n
ball-glow|Leuchtkugel|Glow Ball|55|260|n
barbed-star|Stachelstern|Barbed Star|350|45|n
barbed-sun|Dornensonne|Barbed Sun|30|340|n
batteries|Aufgeladen|Charged Up|110|210|n
beast-eye|Raubtierauge|Beast Eye|45|0|n
beams-aura|Strahlenkranz|Beam Halo|50|195|n
blade-drag|Klingenzug|Blade Drag|205|0|n
bleeding-heart|Blutendes Herz|Bleeding Heart|350|20|n
bolt-bomb|Blitzbombe|Bolt Bomb|50|230|n
boomerang-sun|Sonnenrad|Sun Wheel|40|5|n
brain-stem|Nervensache|Nerve Matter|320|180|n
bright-explosion|Lichtblitz|Bright Flash|55|15|n
bubbling-flask|Alchemist|Alchemist|280|90|n
burning-dot|Glutpunkt|Ember Dot|20|200|n
burning-embers|Funkenregen|Ember Rain|15|50|n
burning-tree|Brennender Baum|Burning Tree|18|130|n
burst-blob|Platzer|Burst Blob|80|300|n
candle-light|Irrlicht|Will-o-Wisp|165|45|n
caterpillar|Raupe|Caterpillar|90|320|n
celebration-fire|Freudenfeuer|Bonfire|30|330|n
chemical-tank|Chemietank|Chemical Tank|75|285|n
circle-claws|Klauenkreis|Claw Circle|355|200|n
circle-forest|Zauberwald|Enchanted Forest|130|280|n
circle-sparks|Funkenring|Spark Ring|45|180|n
circling-fish|Fischschwarm|School of Fish|195|25|n
circuitry|Leiterbahn|Circuitry|150|50|n
claws|Krallenhieb|Claw Swipe|0|50|n
cluster-bomb|Bombenteppich|Cluster Drop|25|340|n
cold-heart|Kaltes Herz|Cold Heart|200|340|n
concentration-orb|Konzentration|Focus Orb|260|45|n
cracked-glass|Scherben|Shattered|190|0|n
crystal-shine|Glanzkristall|Shining Crystal|180|320|n
crystal-wand|Kristallstab|Crystal Wand|285|170|n
cursed-star|Verfluchter Stern|Cursed Star|270|95|n
cyclops|Zyklop|Cyclops|35|110|n
dandelion-flower|Pusteblume|Dandelion|55|200|h
death-star|Todesstern|Doom Star|0|210|n
defibrilate|Wiederbelebt|Revived|355|170|n
diamond-hard|Diamanthart|Diamond Hard|195|55|n
distress-signal|Notsignal|Distress Signal|0|45|n
divided-spiral|Doppelspirale|Split Spiral|175|335|n
double-ringed-orb|Ringkugel|Ringed Orb|245|25|n
dragon-spiral|Drachenspirale|Dragon Spiral|10|165|n
drum|Trommelwirbel|Drum Roll|350|50|n
echo-ripples|Echo|Echo|200|300|n
eclipse|Finsternis total|Total Eclipse|265|35|n
electric-whip|Stromschlag|Shock Whip|210|60|n
energy-tank|Energietank|Energy Tank|100|200|n
evil-bat|Nachtschwärmer|Night Swarm|285|350|n
evil-eyes|Böse Augen|Evil Eyes|350|95|n
evil-wings|Dunkle Schwingen|Dark Wings|260|0|n
expanded-rays|Strahlenbruch|Broken Rays|48|320|n
explosion-rays|Detonation|Detonation|25|0|n
eyestalk|Stielauge|Eyestalk|115|330|n
fire-bowl|Feuerschale|Fire Bowl|18|285|n
fire-dash|Feuersprint|Fire Dash|8|195|n
fire-flower|Feuerblume|Fire Bloom|350|45|n
fire-iris|Glutauge|Fire Iris|25|270|n
fire-punch|Feuerfaust|Fire Fist|12|55|n
fire-ring|Feuerring|Ring of Fire|20|340|n
fire-tail|Feuerschweif|Fire Tail|15|225|n
fire-wave|Feuerwelle|Fire Wave|5|40|n
fireball|Feuerball|Fireball|22|300|n
flame-claws|Flammenklaue|Flame Claw|10|130|n
flower-twirl|Blumenkreisel|Flower Twirl|330|60|p
flying-beetle|Fliegender Käfer|Flying Beetle|150|40|n
fragmented-meteor|Meteorsplitter|Meteor Shards|30|220|n
glowing-artifact|Relikt|Relic|170|45|n
gooey-molecule|Klebstoff|Gooey|95|310|n
gooey-impact|Matschtreffer|Gooey Hit|80|340|n
gyroscope|Gyroskop|Gyroscope|45|190|n
heartburn|Sodbrennen|Heartburn|0|30|n
hearts|Schmetterlinge im Bauch|Lovestruck|335|280|p
honeycomb|Bienenstock|Beehive|42|20|n
hypersonic-melon|Schallwelle|Shock Wave|0|0|n
ice-bolt|Eisblitz|Ice Bolt|195|260|n
ice-iris|Frostauge|Frost Iris|190|320|n
icicles-aura|Eiszapfen|Icicle Aura|200|230|n
incoming-rocket|Einflug|Incoming|0|200|n
infinity|Unendlich|Infinity|265|175|n
laser-sparks|Laserfunken|Laser Sparks|345|185|n
laser-warning|Laserwarnung|Laser Warning|50|0|n
leaf-swirl|Laubwirbel|Leaf Swirl|85|25|p
leaky-skull|Undichter Schädel|Leaky Skull|105|290|n
lightning-dome|Blitzkuppel|Lightning Dome|215|50|n
lightning-frequency|Hochfrequenz|High Frequency|185|300|n
lightning-mask|Blitzmaske|Lightning Mask|55|265|n
lightning-shadow|Blitzschatten|Lightning Shadow|250|60|n
lightning-trio|Dreifachblitz|Triple Bolt|48|200|n
lunar-wand|Mondstab|Lunar Wand|235|50|n
magnet-blast|Magnetsturm|Magnet Storm|355|210|n
matter-states|Aggregatzustand|State of Matter|175|20|n
metal-scales|Drachenpanzer|Dragon Mail|165|15|n
midnight-claw|Mitternachtskralle|Midnight Claw|255|330|n
moebius-star|Möbiusstern|Moebius Star|185|45|n
moebius-triangle|Möbiusband|Moebius Loop|315|165|n
moon-orbit|Mondbahn|Moon Orbit|230|45|n
nested-eclipses|Vielfach verdunkelt|Nested Eclipse|275|40|n
nested-hearts|Herz an Herz|Heart to Heart|340|10|n
nested-hexagons|Hexenwabe|Nested Hexagons|155|45|n
orbital|Umlaufbahn|Orbital|200|330|n
orbital-rays|Satellitenlaser|Orbital Laser|0|195|n
pentacle|Pentagramm|Pentacle|350|270|n
pentarrows-tornado|Pfeiltornado|Arrow Tornado|40|280|n
planet-conquest|Eroberer|Conqueror|125|30|n
polar-star|Polarstern|North Star|205|48|n
prism|Prisma|Prism|0|200|n
pulse|Pulsschlag|Pulse|350|180|n
purple-tentacle|Lila Tentakel|Purple Tentacle|285|95|n
radial-balance|Gleichgewicht|Balance|165|290|n
radiations|Verstrahlt|Irradiated|70|200|n
rolling-bomb|Rollbombe|Rolling Bomb|28|0|n
screen-impact|Bildschirmriss|Screen Crack|195|345|n
smoking-orb|Rauchkugel|Smoking Orb|270|170|n
snake-spiral|Schlangenspirale|Snake Spiral|110|45|n
snowflake-1|Schneeflocke|Snowflake|200|220|h
sonic-lightning|Klangblitz|Sonic Bolt|300|60|n
sonic-screech|Kreischer|Screech|0|170|n
spider-eye|Spinnenauge|Spider Eye|0|285|n
spiky-explosion|Stachelbombe|Spike Blast|35|300|n
spiral-lollipop|Lutscher|Lollipop|330|180|h
spiral-shell|Spiralmuschel|Spiral Shell|20|190|p
star-swirl|Sternenwirbel|Star Swirl|240|50|n
static-waves|Rauschsignal|Static Waves|170|300|n
striking-diamonds|Diamantenhagel|Diamond Rain|190|340|n
sun-spear|Sonnenspeer|Sun Spear|45|350|n
swirl-ring|Wirbelring|Swirl Ring|290|50|n
swirl-string|Fadenspiel|String Twist|155|335|n
teleport|Beamen|Teleport|185|275|n
tentacle-heart|Tentakelherz|Tentacle Heart|335|160|n
thorn-helix|Dornenhelix|Thorn Helix|115|350|n
thunder-skull|Donnerschädel|Thunder Skull|230|50|n
thunderball|Kugelblitz|Ball Lightning|50|275|n
time-trap|Zeitfalle|Time Trap|265|40|n
triple-skulls|Dreigestirn|Three Skulls|90|0|n
twirly-flower|Windblume|Twirl Flower|320|90|p
unstable-orb|Instabil|Unstable Orb|355|190|n
vibrating-ball|Bassball|Bass Ball|300|190|n
vortex|Strudel|Vortex|215|330|n
vile-fluid|Giftbrühe|Vile Fluid|85|270|n
virus|Virus|Virus|120|345|n
warlock-eye|Hexerauge|Warlock Eye|280|60|n
water-splash|Wasserplatscher|Splash|200|180|h
wave-crest|Brandung|Wave Crest|195|215|h
whirlpool-shuriken|Wasserstern|Whirlpool Star|185|230|n
wildfires|Flächenbrand|Wildfire|12|70|n
wind-hole|Windloch|Wind Hole|180|45|n
windy-stripes|Böe|Gust|195|320|p
wireframe-globe|Datenglobus|Wire Globe|160|215|n
wolf-howl|Wolfsgeheul|Wolf Howl|235|45|n
worm-mouth|Sandwurm|Sand Worm|30|0|n`.split('\n').map(l=>{const q=l.split('|');return{m:q[0],n:[q[1],q[2]],h:+q[3],h2:+q[4],s:q[5]}});
export const ARTEN=['hg','ra','ba','po','rf','re','ti'];
let MOT=null,mL=null;const PF=new Map();export const bereit=()=>!!MOT;
export const lade=()=>mL??=fetch('figuren/motive.json?v=95e4ee1c').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{MOT=j}).catch(()=>{mL=null});
const pfad=k=>{let p=PF.get(k);if(!p&&MOT){p=new Path2D(MOT[k]);PF.set(k,p)}return p};
const S=Math.sin,C=Math.cos,PI=Math.PI,TA=PI*2,H=(h,s,l,a=1)=>`hsla(${h},${s}%,${l}%,${a})`,cl=(v,a,b)=>v<a?a:v>b?b:v;
/* Farbwelt: a ganz dunkel oder tief, b Flaeche, c Hauptfarbe, d zweite Farbe, e hell */
export function farben(i){const T=TH[i],h=T.h,g=T.h2;return T.p??=T.s==='d'?{a:H(h,48,8),b:H(h,52,21),c:H(h,68,46),d:H(g,82,58),e:H(g,65,89)}:T.s==='n'?{a:H(h,62,6),b:H(h,72,17),c:H(h,95,56),d:H(g,96,62),e:H(g,90,93)}:T.s==='h'?{a:H(h,66,33),b:H(h,70,52),c:H(h,82,72),d:H(g,86,54),e:H(g,90,95)}:T.s==='p'?{a:H(h,36,46),b:H(h,48,68),c:H(h,62,84),d:H(g,58,58),e:H(g,70,96)}:T.s==='e'?{a:H(h,38,13),b:H(h,40,28),c:H(h,46,48),d:H(g,50,50),e:H(g,48,86)}:T.s==='g'?{a:H(g,55,9),b:H(g,50,21),c:'#dba53a',d:H(g,62,46),e:'#fff1bd'}:{a:H(g,9,8),b:H(g,11,23),c:H(g,13,58),d:H(h,76,53),e:H(g,8,94)}}
/* Helligkeit einer Farbe, damit Schrift auf Flaechen immer lesbar ist */export const hell=f=>{let r,g,b;const m=/hsla\(([\d.-]+),([\d.]+)%,([\d.]+)%/.exec(f);if(m){const h=((+m[1]%360)+360)%360/30,q=+m[2]/100,l=+m[3]/100,a=q*Math.min(l,1-l),k=n=>{const z=(n+h)%12;return l-a*Math.max(-1,Math.min(z-3,9-z,1))};[r,g,b]=[k(0),k(8),k(4)]}else{[r,g,b]=[1,3,5].map(i=>parseInt(f.slice(i,i+2),16)/255)}return .3*r+.59*g+.11*b},tinte=f=>hell(f)>.5?'#0b0b12':'#ffffff';
const zu=s=>{let a=(s*2654435761)>>>0||1;return()=>{a^=a<<13;a>>>=0;a^=a>>>17;a^=a<<5;a>>>=0;return a/4294967296}};
/* Ein Blatt: Zeichenflaeche mit Farben, Zufall und Motiv */
function blatt(c,w,h,i,t,salz){const p=farben(i),r=zu(i*97+salz*7919+13);for(let k=0;k<5;k++)r();const g=Math.min(w,h);
 const o={c,w,h,p,r,t,g,i,
  m(x,y,s,f,rot=0,al=1,strich=0){const q=pfad(TH[i].m);if(!q)return;c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(s/512,s/512);c.translate(-256,-256);c.globalAlpha*=al;if(strich){c.strokeStyle=f;c.lineWidth=strich*512/s;c.lineJoin='round';c.stroke(q)}else{c.fillStyle=f;c.fill(q)}c.restore()},
  f(x,...a){c.fillStyle=x;c.fillRect(...(a.length?a:[0,0,w,h]))},
  v(x0,y0,x1,y1,...f){const q=c.createLinearGradient(x0,y0,x1,y1);f.forEach((e,k)=>q.addColorStop(k/(f.length-1),e));return q},
  k(x,y,r0,...f){const q=c.createRadialGradient(x,y,0,x,y,Math.max(.1,r0));f.forEach((e,k)=>q.addColorStop(k/(f.length-1),e));return q},
  rund(x,y,s,f){c.fillStyle=f;c.beginPath();c.arc(x,y,Math.max(0,s),0,TA);c.fill()},
  ring(x,y,s,f,l){c.strokeStyle=f;c.lineWidth=l;c.beginPath();c.arc(x,y,Math.max(0,s),0,TA);c.stroke()},
  poly(P,f){c.fillStyle=f;c.beginPath();P.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.closePath();c.fill()},
  zug(P,f,l,zu_){c.strokeStyle=f;c.lineWidth=l;c.lineCap=c.lineJoin='round';c.beginPath();P.forEach((q,k)=>k?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));if(zu_)c.closePath();c.stroke()},
  gl(f,b){c.shadowColor=f;c.shadowBlur=b},al(a){c.globalAlpha=a}};return o}
const LE='#0000',mal=(n,f)=>{for(let k=0;k<n;k++)f(k)};
const stern=(o,x,y,a,b,n,f,rot=0)=>o.poly(Array.from({length:n*2},(_,k)=>{const q=k*PI/n+rot-PI/2,s=k%2?b:a;return[x+C(q)*s,y+S(q)*s]}),f);
const zacke=(o,x0,y0,x1,y1,j,f,l)=>{const n=9,P=[];for(let k=0;k<=n;k++){const e=k/n,z=(k&&k<n)?(o.r()-.5)*j:0;P.push([x0+(x1-x0)*e-(y1-y0)/Math.hypot(x1-x0,y1-y0)*z,y0+(y1-y0)*e+(x1-x0)/Math.hypot(x1-x0,y1-y0)*z])}o.zug(P,f,l)};
// ---------- Hintergruende. X,Y,G: Platz und Groesse des grossen Motivs. t laeuft bei bewegten Karten in Sekunden, sonst 0
const HG=[
(o,X,Y,G)=>{const{c,w,h,p,r,t}=o;o.f(o.v(0,0,0,h,p.a,p.b,p.d));const R=G*.62;o.rund(X,Y,R,o.v(0,Y-R,0,Y+R,p.e,p.d));for(let k=0;k<6;k++)o.f(p.b,X-R,Y+R*(.05+k*.17)+(t*R*.06)%(R*.17),R*2,R*(.02+k*.014));o.m(X,Y,G*.95,p.a);o.f(o.v(0,h*.72,0,h,LE,p.a),0,h*.72,w,h*.28)},
(o,X,Y,G)=>{const{c,w,h,p,r,t}=o,n=14+(r()*8|0),D=w+h;o.f(p.b);for(let k=0;k<n;k++){const a=k/n*TA+t*.12;o.poly([[X,Y],[X+C(a)*D,Y+S(a)*D],[X+C(a+PI/n)*D,Y+S(a+PI/n)*D]],k%3?p.c:p.a)}o.f(o.k(X,Y,D*.6,LE,p.a+''));o.rund(X,Y,G*.56,p.e);o.m(X,Y,G*.9,p.a)},
(o,X,Y,G)=>{const{w,h,p,t}=o,s=o.g/15;o.f(o.v(0,0,w,h,p.c,p.d));for(let y=0,j=0;y<h+s;y+=s*.86,j++)for(let x=(j%2)*s/2;x<w+s;x+=s){const e=y/h+.12*S(t*1.4+x*.02);o.rund(x,y,s*.62*cl(e,0,1),p.a)}o.m(X+G*.03,Y+G*.03,G,p.a);o.m(X,Y,G,p.e)},
(o,X,Y,G)=>{const{c,w,h,p,r,t}=o;o.f(o.v(0,0,0,h,p.e,p.c));o.m(X,Y,G*1.05,p.d);const F=[p.c,p.b,p.d,p.a];for(let k=0;k<4;k++){const y0=h*(.55+k*.12),a=h*.035*(1+k*.2),f=r()*9,l=(1.4+r())*TA/w;const P=[[0,h]];for(let x=0;x<=w;x+=w/40)P.push([x,y0+S(x*l+f+t*(.8+k*.25))*a]);P.push([w,h]);o.poly(P,F[k])}},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(o.v(0,0,0,h*.8,p.d,p.e));o.rund(w*(.2+r()*.6),h*.2,o.g*.12,p.e);o.m(X,Y,G,p.b,0,.85);for(let k=0;k<4;k++){const P=[[0,h]],b=h*(.5+k*.12);for(let x=0;x<=8;x++)P.push([x/8*w,b+(x%2?-1:1)*h*(.03+r()*.09)]);P.push([w,h]);o.al(.55+k*.15);o.poly(P,k%2?p.b:p.a);o.al(1)}},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(o.v(0,0,0,h,p.a,p.b,p.d));o.m(X,Y,G,p.e,0,.95);for(let L=0;L<2;L++){let x=-5;while(x<w){const b=w*(.07+r()*.1),y=h*(.5+L*.14+r()*.18);o.f(L?p.a:p.b,x,y,b+1,h);const q=w*.018;if(L)for(let yy=y+q;yy<h;yy+=q*2.2)for(let xx=x+q;xx<x+b-q;xx+=q*1.9){const z=r();if(z<.4){o.al(.5+.5*(t?.5+.5*S(t*2+z*60):1));o.f(z<.2?p.d:p.e,xx,yy,q,q*1.2);o.al(1)}}x+=b}}},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(p.a);mal(7,()=>{const x=r()*w,y=r()*h,s=o.g*(.3+r()*.5);o.al(.5);o.f(o.k(x,y,s,r()<.5?p.c:p.d,LE));o.al(1)});mal(120,k=>{const x=r()*w,y=r()*h;o.al(.35+.65*Math.abs(S(k*1.7+t*2)));o.rund(x,y,o.g*(.002+r()*.006),p.e);o.al(1)});o.gl(p.d,G*.12);o.m(X,Y,G,p.e);o.gl(LE,0)},
(o,X,Y,G)=>{const{w,h,p,t}=o,y0=h*.62;o.f(o.v(0,0,0,y0,p.a,p.b,p.d));o.gl(p.d,G*.1);o.m(X,Y,G,p.e);o.gl(LE,0);o.f(p.a,0,y0,w,h);for(let k=-14;k<=14;k++)o.zug([[w/2+k*w*.045,y0],[w/2+k*w*.4,h]],p.c,o.g*.005);for(let k=0;k<11;k++){const e=((k+t*.9)%11)/11;o.al(.3+e*.7);o.zug([[0,y0+(h-y0)*e*e],[w,y0+(h-y0)*e*e]],p.c,o.g*(.003+e*.006));o.al(1)}},
(o,X,Y,G)=>{const{w,h,p,r,t}=o,nx=Math.max(3,Math.round(w/o.g*5)),ny=Math.max(3,Math.round(h/o.g*5)),V=[];for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)V.push([(x+(x&&x<nx?(r()-.5)*.8:0))/nx*w+(t?S(t+x*3+y)*w/nx*.12:0),(y+(y&&y<ny?(r()-.5)*.8:0))/ny*h]);const F=[p.a,p.b,p.b,p.c,p.d];for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const k=y*(nx+1)+x;o.poly([V[k],V[k+1],V[k+nx+1]],F[r()*5|0]);o.poly([V[k+1],V[k+nx+2],V[k+nx+1]],F[r()*4|0])}o.m(X+G*.02,Y+G*.03,G,p.a);o.m(X,Y,G,p.e)},
(o,X,Y,G)=>{const{w,h,p,t}=o,D=Math.hypot(w,h),n=12;o.f(p.a);for(let k=n;k>0;k--)o.rund(X,Y,D*((k+(t*.6)%2)/n),k%2?p.b:p.c);o.rund(X,Y,G*.58,p.a);o.ring(X,Y,G*.58,p.d,G*.03);o.m(X,Y,G*.85,p.e)},
(o,X,Y,G)=>{const{c,w,h,p,r,t}=o,b=o.g*(.09+r()*.09),W=r()<.5?-.6:.6,F=[p.b,p.c,p.b,p.d,p.a];o.f(p.b);c.save();c.translate(w/2,h/2);c.rotate(W);for(let k=-20;k<20;k++)o.f(F[(k+20)%5],(k+(t*.5)%5)*b,-w-h,b+1,2*(w+h));c.restore();o.rund(X,Y,G*.55,p.a);o.m(X,Y,G*.85,p.e)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o,s=o.g*.085;o.f(p.a);for(let j=0,y=0;y<h+s*2;y+=s*1.5,j++)for(let x=(j%2)*s*.87;x<w+s*2;x+=s*1.74){const z=r(),q=z<.12?p.d:z<.4?p.c:p.b;o.al(t?.55+.45*S(t*2+z*40):1);o.poly(Array.from({length:6},(_,k)=>[x+S(k*PI/3)*s*.92,y+C(k*PI/3)*s*.92]),q);o.al(1)}o.gl(p.a,G*.15);o.m(X,Y,G,p.e);o.gl(LE,0)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(o.v(0,0,0,h,p.a,p.b));o.al(.5);mal(8,k=>{const x=(r()*1.4-.2)*w+S(t*.4+k)*w*.08,y=h*r(),s=o.g*(.25+r()*.4);o.f(o.k(x,y,s,k%2?p.c:p.d,LE))});o.al(1);o.m(X,Y,G,p.e);o.al(.4);mal(6,k=>{const x=((r()*1.4-.2)+t*.03*(1+k%3))%1.3*w,y=h*(.55+r()*.45),s=o.g*(.3+r()*.3);o.f(o.k(x,y,s,p.b,LE))});o.al(1)},
(o,X,Y,G)=>{const{w,h,p,t}=o,s=o.g*.2;o.f(p.b);for(let j=-1,y=-s;y<h+s;y+=s,j++)for(let x=-s+(j%2)*s*.5;x<w+s;x+=s)o.m(x,y,s*.62,j%2?p.c:p.a,S(t+j)*.25*(t?1:0)+(j%2?-.25:.25));o.poly([[X,Y-G*.75],[X+G*.75,Y],[X,Y+G*.75],[X-G*.75,Y]],p.d);o.m(X,Y,G*.8,p.a)},
(o,X,Y,G)=>{const{w,h,p,r}=o;o.f(o.v(0,0,w,h,p.b,p.a));o.m(X+w*.12,Y+h*.1,G*2.6,p.c,-.3,.8);o.m(X-w*.05,Y,G*.9,p.d)},
(o,X,Y,G)=>{const{w,h,p,t}=o;o.f(p.a);const b=G*.62;for(let k=5;k>=0;k--){const s=b*(1+k*.28);o.c.fillStyle=[p.e,p.d,p.c,p.b,p.c,p.b][k];o.c.beginPath();o.c.arc(X,Y,s,PI,0);o.c.lineTo(X+s,h);o.c.lineTo(X-s,h);o.c.fill()}o.m(X,Y+(t?S(t*1.5)*G*.04:0),G*.9,p.a);o.f(o.v(0,h*.6,0,h,LE,p.a),0,h*.6,w,h*.4)},
(o,X,Y,G)=>{const{w,h,p,r}=o;o.f(o.v(0,0,0,h,p.e,p.c,p.b));o.m(X,Y,G,p.d);for(let L=0;L<3;L++)mal(9,k=>{const x=(k+r())*w/8-w*.05,a=o.g*(.12+r()*.06+L*.04),y=h*(.72+L*.13);o.al(.6+L*.2);mal(3,q=>o.poly([[x-a*(1-q*.22),y-a*q*1.1],[x+a*(1-q*.22),y-a*q*1.1],[x,y-a*(q*1.1+1.7)]],L===2?p.a:L?p.b:p.c));o.f(p.a,x-a*.1,y,a*.2,h);o.al(1)})},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(o.v(0,0,0,h,p.a,p.b));o.m(X,Y,G,p.d);mal(90,()=>{const l=o.g*(.05+r()*.12),x=r()*w*1.2,y=(r()*h*1.2+t*h*(.9+r()*.5))%(h*1.2)-h*.1;o.al(.25+r()*.45);o.zug([[x,y],[x-l*.25,y+l]],p.e,o.g*.005);o.al(1)});mal(5,()=>o.ring(r()*w,h*(.9+r()*.08),o.g*.05*(1+(t*1.4+r())%1),p.e,o.g*.004))},
(o,X,Y,G)=>{const{w,h,p,r}=o;o.f(p.d);const s=o.g/22;for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s)if((x/w+y/h)*.5>.35+r()*.3)o.rund(x,y,s*.28,p.c);stern(o,X,Y,G*1.05,G*.72,13,p.a,r());stern(o,X,Y,G*.96,G*.67,13,p.e,.1);o.m(X,Y,G*.82,p.a);mal(16,k=>{const a=k/16*TA;o.zug([[X+C(a)*G*1.2,Y+S(a)*G*1.2],[X+C(a)*G*1.55,Y+S(a)*G*1.55]],p.a,o.g*.012)})},
(o,X,Y,G)=>{const{c,w,h,p,r,t}=o,n=26,P=Array.from({length:n},()=>[r()*w,r()*h]),s=o.g/26,F=[p.a,p.b,p.c,p.d,p.b];const Q=P.map(()=>F[r()*5|0]);for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){let a=1e9,b=1e9,q=0;P.forEach((v,k)=>{const d=(v[0]-x)**2+(v[1]-y)**2;if(d<a){b=a;a=d;q=k}else if(d<b)b=d});o.f(Math.sqrt(b)-Math.sqrt(a)<s*1.5?p.a:Q[q],x,y,s+1,s+1)}o.m(X,Y,G*1.06,p.a,0,1,G*.06);o.m(X,Y,G,p.e)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o,y0=h*.6;o.f(p.b);o.f(o.k(X,Y,G*1.4,p.c,LE));o.m(X,Y,G,p.e);for(let j=0;j<7;j++){const a=y0+(h-y0)*(j/7)**1.6,b=y0+(h-y0)*((j+1)/7)**1.6;for(let k=-9;k<9;k++){const f=z=>.25+((z-y0)/(h-y0))*1.6,A=f(a)*w*.2,B=f(b)*w*.2;o.poly([[w/2+k*A,a],[w/2+(k+1)*A,a],[w/2+(k+1)*B,b],[w/2+k*B,b]],(j+k+20)%2?p.a:p.d)}}},
(o,X,Y,G)=>{const{w,h,p,r,t}=o,s=o.g/13;o.f(p.a);mal(34,k=>{let x=(r()*w/s|0)*s,y=(r()*h/s|0)*s;const P=[[x,y]];mal(4,()=>{if(r()<.5)x+=(r()<.5?-1:1)*s*(1+(r()*3|0));else y+=(r()<.5?-1:1)*s*(1+(r()*3|0));P.push([x,y])});o.zug(P,k%4?p.b:p.c,o.g*.009);o.rund(x,y,o.g*.014,k%4?p.c:p.d);if(t){const e=(t*.8+k*.3)%1*4,q=e|0,f=e-q;o.rund(P[q][0]+(P[q+1][0]-P[q][0])*f,P[q][1]+(P[q+1][1]-P[q][1])*f,o.g*.012,p.e)}});o.c.fillStyle=p.b;o.c.beginPath();o.c.roundRect(X-G*.6,Y-G*.6,G*1.2,G*1.2,G*.12);o.c.fill();o.c.strokeStyle=p.d;o.c.lineWidth=G*.03;o.c.stroke();o.m(X,Y,G*.9,p.e)},
(o,X,Y,G)=>{const{w,h,p,r}=o;o.f(p.e);const F=[p.c,p.d,p.b,p.d,p.c,p.a];mal(15,k=>{const x=r()*w,y=r()*h,s=o.g*(.05+r()*.16),f=F[k%6];o.rund(x,y,s,f);mal(14,()=>{const a=r()*TA,d=s*(1+r()*1.1);o.rund(x+C(a)*d,y+S(a)*d,s*(.04+r()*.14),f)});if(r()<.5)o.f(f,x-s*.12,y,s*.24,s*(1.5+r()*2))});o.m(X,Y,G*1.1,p.e,0,1,G*.09);o.m(X,Y,G,p.a)},
(o,X,Y,G)=>{const{c,w,h,p,t}=o;o.f(p.a);const n=Math.round(w/o.g*9);for(let k=0;k<n;k++)o.f(o.v(k*w/n,0,(k+1)*w/n,0,p.a,p.c,p.b),k*w/n,0,w/n+1,h*.86);o.f(o.v(0,h*.82,0,h,p.d,p.b),0,h*.82,w,h*.18);const a=t?S(t*.8)*w*.12:0;o.al(.6);o.poly([[X-w*.03,-5],[X+w*.03,-5],[X+a+G*.9,h],[X+a-G*.9,h]],o.v(0,0,0,h,p.e,LE));o.al(1);o.m(X,Y,G,p.e)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(o.v(0,0,0,h,p.c,p.b,p.a));o.al(.25);mal(6,k=>{const x=w*(k/5)+S(t*.5+k)*w*.04;o.poly([[x,-5],[x+w*.07,-5],[x+w*.2,h],[x-w*.06,h]],o.v(0,0,0,h,p.e,LE))});o.al(1);o.m(X,Y+(t?S(t)*G*.05:0),G,p.d);mal(32,k=>{const s=o.g*(.008+r()*.028),x=r()*w+(t?S(t*2+k)*s:0),y=((r()*h-t*h*(.08+r()*.15))%h+h)%h;o.ring(x,y,s,p.e,s*.2);o.rund(x-s*.3,y-s*.3,s*.2,p.e)})},
(o,X,Y,G)=>{const{w,h,p,t}=o;o.f(o.k(X,Y,Math.max(w,h)*.8,p.b,p.a));for(let L=3;L>0;L--){const n=6+L*2;mal(n,k=>{const a=k/n*TA+t*.2*(L%2?1:-1);o.m(X+C(a)*G*.52*L,Y+S(a)*G*.52*L,G*.42,[p.c,p.d,p.c][L-1],a+PI/2,.95)});o.ring(X,Y,G*.52*L+G*.26,p.d,o.g*.004)}o.rund(X,Y,G*.3,p.e);o.m(X,Y,G*.46,p.a)},
(o,X,Y,G)=>{const{c,w,h,p,r}=o,v=r()<.5;o.f(p.c);c.save();c.beginPath();if(v){c.moveTo(X-G*.35,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(X+G*.35,h)}else{c.moveTo(0,Y+G*.3);c.lineTo(w,Y-G*.3);c.lineTo(w,h);c.lineTo(0,h)}c.clip();o.f(p.a);c.restore();o.m(X,Y,G*1.1,p.a);c.save();c.beginPath();if(v){c.moveTo(X-G*.35,0);c.lineTo(w,0);c.lineTo(w,h);c.lineTo(X+G*.35,h)}else{c.moveTo(0,Y+G*.3);c.lineTo(w,Y-G*.3);c.lineTo(w,h);c.lineTo(0,h)}c.clip();o.m(X,Y,G*1.1,p.d);c.restore()},
(o,X,Y,G)=>{const{w,h,p,r}=o,b=o.g*.15,q=b*.45;o.f(p.a);for(let j=0,y=0;y<h;y+=q,j++)for(let x=-(j%2)*b/2;x<w;x+=b){o.al(.75+r()*.25);o.f(r()<.12?p.c:p.b,x+1,y+1,b-2.5,q-2.5)}o.al(1);o.m(X,Y,G*1.15,p.d,-.1,.45);o.m(X,Y,G,p.e,-.1,.95);mal(7,()=>{const x=X+(r()-.5)*G*.7;o.f(p.e,x,Y+G*.25,o.g*.008,G*(.2+r()*.45))})},
(o,X,Y,G)=>{const{w,h,p,r,t}=o,A=Array.from({length:4},()=>[r()*w,r()*h,o.g*(.2+r()*.35)]);o.f(p.a);for(let k=1;k<15;k++){const L=[];for(let a=0;a<=60;a++){const q=a/60*TA;let R=k*o.g*.085;A.forEach((v,j)=>R+=S(q*(j+2)+v[0]+t*.5)*o.g*.02*k*.35);L.push([X+C(q)*R,Y+S(q)*R*1.1])}o.zug(L,k%4?p.b:p.c,o.g*(k%4?.005:.01),1)}o.m(X,Y,G*.95,p.d)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(p.a);mal(26,k=>{const x=(k+.5)/26*w,n=h/(o.g*.055)|0;mal(n,j=>{const e=(((j/n-t*(.3+(k*7%5)*.08)-k*.37)%1)+1)%1;o.al(e*e);o.f(e>.96?p.e:k%5?p.c:p.d,x-w*.012,j*o.g*.055,w*.02,o.g*.035)})});o.al(1);o.gl(p.a,G*.25);o.m(X,Y,G,p.e);o.gl(LE,0)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(p.a);mal(80,k=>{const a=r()*TA,q=((r()+t*(.35+r()*.4))%1)**2,D=Math.hypot(w,h)*.8,l=.05+q*.16;o.al(cl(q*3,.1,1));o.zug([[X+C(a)*D*q,Y+S(a)*D*q],[X+C(a)*D*(q+l),Y+S(a)*D*(q+l)]],k%3?p.c:k%2?p.d:p.e,o.g*(.002+q*.012))});o.al(1);o.rund(X,Y,G*.6,o.k(X,Y,G*.6,p.b,LE));o.m(X,Y,G*(t?1+S(t*3)*.03:1),p.e)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(p.a);for(let L=0;L<3;L++){o.al(.75);const P=[[0,h]];for(let x=0;x<=24;x++){const e=x/24,z=.5+.5*S(e*13+L*2+t*2.4)+.45*S(e*31-t*4+L);P.push([e*w,h*(.82-L*-.05-z*(.32-L*.07))])}P.push([w,h]);o.poly(P,o.v(0,h*.45,0,h,[p.b,p.c,p.d][L],[p.c,p.d,p.e][L]))}o.al(1);o.gl(p.c,G*.2);o.m(X,Y,G,p.e);o.gl(LE,0);mal(30,k=>{const y=((r()-t*(.15+r()*.3))%1+1)%1;o.al(y);o.rund(r()*w+S(t*2+k)*4,y*h,o.g*(.003+r()*.007),p.d)});o.al(1)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(p.a);for(let L=0;L<4;L++){const P=[],Q=[];for(let k=0;k<=30;k++){const e=k/30,y=h*(.18+L*.13)+S(e*5+L*1.7+t*.6)*h*.06+S(e*11-t*.4)*h*.02;P.push([e*w,y]);Q.unshift([e*w,y+h*(.18+.05*S(e*9+t+L))])}o.al(.5);o.poly(P.concat(Q),o.v(0,h*(.1+L*.13),0,h*(.42+L*.13),LE,L%2?p.d:p.c,LE));o.al(1)}mal(40,()=>o.rund(r()*w,r()*h*.7,o.g*.004,p.e));o.m(X,Y,G,p.e);o.f(o.v(0,h*.8,0,h,LE,p.b),0,h*.8,w,h*.2)},
(o,X,Y,G)=>{const{c,w,h,p,r,t}=o,n=16;o.f(p.b);mal(12,k=>{o.al(.6);o.f(r()<.5?p.a:p.c,r()*w-w*.2,r()*h,w*(.3+r()*.6),h*(.01+r()*.05))});o.al(1);const z=t?Math.floor(t*7):3,R=zu(z*31+o.i+5);for(let k=0;k<n;k++){c.save();c.beginPath();c.rect(0,Y-G/2+k*G/n,w,G/n+.5);c.clip();const d=R()<.35?(R()-.5)*G*.28:0;o.m(X+d-G*.025,Y,G,p.d);o.m(X+d+G*.025,Y,G,p.c);o.m(X+d,Y,G,p.e);c.restore()}for(let y=0;y<h;y+=o.g*.02)o.f('#0003',0,y,w,o.g*.007)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(o.k(X,Y,Math.max(w,h),p.c,p.a));for(let L=0;L<7;L++){const P=[];for(let k=0;k<70;k++){const e=k/70,a=e*7+L/7*TA+t*.7,R=e*Math.max(w,h)*.75;P.push([X+C(a)*R,Y+S(a)*R])}o.al(.8);o.zug(P,L%2?p.b:p.d,o.g*.022)}o.al(1);o.rund(X,Y,G*.5,p.a);o.m(X,Y,G*.8,p.e,t*.0)},
(o,X,Y,G)=>{const{w,h,p,r,t}=o;o.f(o.v(0,0,0,h,p.b,p.a));mal(9,k=>{const x=w*r()+S(t*.7+k*2)*w*.07,y=h*r()+C(t*.5+k)*h*.08,s=o.g*(.09+r()*.13);o.rund(x,y,s,o.k(x-s*.3,y-s*.3,s*1.4,p.e,k%2?p.d:p.c,p.b))});o.m(X,Y,G,p.a,0,.5);o.m(X-G*.015,Y-G*.02,G,p.e)}
];
const NHG=HG.length;
const HGB=[0,1,2,3,5,6,7,8,9,10,11,12,13,15,17,20,21,23,24,25,28,29,30,31,32,33,34,35];
// ---------- Rahmen: ein Werkstoff, eine Form und eine Anordnung der Motive. b ist die Breite des Randes
const umf=(o,b,n,f)=>{const{w,h}=o,U=2*(w+h-2*b),nn=Math.max(8,Math.round(U/n));for(let k=0;k<nn;k++){let d=((k+(o.t*.6)%1)/nn)*U,x,y,a;const A=w-b,B=h-b;if(d<A){x=b/2+d;y=b/2;a=0}else if((d-=A)<B){x=w-b/2;y=b/2+d;a=PI/2}else if((d-=B)<A){x=w-b/2-d;y=h-b/2;a=PI}else{d-=A;x=b/2;y=h-b/2-d;a=-PI/2}f(x,y,a,k)}};
const WS=[
(o,b)=>{o.f(o.v(0,0,o.w,o.h,o.p.e,o.p.c,o.p.b,o.p.d,o.p.e))},
(o,b)=>{o.f(o.p.a);o.gl(o.p.d,b*.7);o.c.strokeStyle=o.p.d;o.c.lineWidth=b*.22;o.c.strokeRect(b*.5,b*.5,o.w-b,o.h-b);o.gl(LE,0);o.c.strokeStyle=o.p.e;o.c.lineWidth=b*.08;o.c.strokeRect(b*.5,b*.5,o.w-b,o.h-b)},
(o,b)=>{o.f(o.p.b);umf(o,b,b*1.15,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.strokeStyle=k%2?o.p.e:o.p.c;c.lineWidth=b*.16;c.beginPath();c.ellipse(0,0,b*.72,k%2?b*.16:b*.36,0,0,TA);c.stroke();c.restore()})},
(o,b)=>{o.f(o.p.d);for(let k=-40;k<80;k++){const x=(k+(o.t*.5)%2)*b*.8;o.poly([[x,0],[x+b*.8,0],[x+b*.8-o.h,o.h],[x-o.h,o.h]],k%2?o.p.a:o.p.d)}},
(o,b)=>{o.f(o.p.a);umf(o,b,b*.75,(x,y,a)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=o.p.e;c.fillRect(-b*.18,-b*.42,b*.36,b*.22);c.fillRect(-b*.18,b*.2,b*.36,b*.22);c.fillStyle=o.p.c;c.fillRect(-b*.3,-b*.12,b*.6,b*.24);c.restore()})},
(o,b)=>{o.f(o.p.b);umf(o,b,b*1.6,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);for(let j=-3;j<4;j++){c.fillStyle=(j+k)%3?H(o.p.h||28,0,0,.18):o.p.c;c.fillRect(-b*.78,j*b*.15,b*1.5,b*.05)}c.fillStyle=o.p.a;c.fillRect(b*.76,-b,b*.06,b*2);c.beginPath();c.arc(b*.6,0,b*.07,0,TA);c.fill();c.restore()})},
(o,b)=>{o.f(o.p.a);umf(o,b,b*.62,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=k%2?o.p.c:o.p.d;c.beginPath();c.moveTo(-b*.33,b*.5);c.lineTo(0,-b*.5);c.lineTo(b*.33,b*.5);c.fill();c.restore()})},
(o,b)=>{o.f(o.p.a);umf(o,b,b*.55,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a+.5);c.fillStyle=k%2?o.p.c:o.p.e;c.beginPath();c.ellipse(0,0,b*.62,b*.2,0,0,TA);c.fill();c.strokeStyle=o.p.b;c.lineWidth=b*.05;c.stroke();c.restore()})},
(o,b)=>{o.f(o.p.b);const s=b*.5;for(let y=0,j=0;y<o.h;y+=s,j++)for(let x=0,i=0;x<o.w;x+=s,i++){const z=o.r();o.al(o.t?.6+.4*S(o.t*3+z*30):1);o.f(z<.2?o.p.e:z<.5?o.p.d:z<.8?o.p.c:o.p.a,x+1,y+1,s-1.5,s-1.5)}o.al(1)},
(o,b)=>{o.f(o.p.a);umf(o,b,b*.9,(x,y,a,k)=>{const s=b*(.3+.2*o.r());o.poly([[x-s*C(a),y-s*S(a)],[x+s*S(a)*1.1,y-s*C(a)*1.1],[x+s*C(a),y+s*S(a)],[x-s*S(a)*1.3,y+s*C(a)*1.3]],[o.p.c,o.p.d,o.p.e][k%3]);o.zug([[x-s*C(a),y-s*S(a)],[x+s*C(a),y+s*S(a)]],'#fff6',b*.04)})},
(o,b)=>{o.f(o.p.d);umf(o,b,b*.9,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.strokeStyle=o.p.e;c.lineWidth=b*.12;c.setLineDash([]);c.beginPath();c.moveTo(-b*.25,0);c.lineTo(b*.25,0);c.stroke();c.restore()});o.c.strokeStyle=o.p.a;o.c.lineWidth=b*.14;o.c.strokeRect(b*.07,b*.07,o.w-b*.14,o.h-b*.14);o.c.strokeRect(b*.93,b*.93,o.w-b*1.86,o.h-b*1.86)},
(o,b)=>{o.f(o.p.a);umf(o,b,b*1.2,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.strokeStyle=o.p.c;c.lineWidth=b*.1;c.beginPath();c.moveTo(-b*.6,0);c.quadraticCurveTo(-b*.3,-b*.5,0,0);c.quadraticCurveTo(b*.3,b*.5,b*.6,0);c.stroke();for(const s of[-1,1]){c.fillStyle=s>0?o.p.c:o.p.d;c.beginPath();c.ellipse(s*b*.3,s*b*.24,b*.2,b*.1,s*.6,0,TA);c.fill()}c.restore()})},
(o,b)=>{o.f(o.p.c);umf(o,b,b*.5,(x,y,a,k)=>{o.rund(x+S(a)*b*.24*(k%2?1:-1),y-C(a)*b*.24*(k%2?1:-1),b*.17,k%2?o.p.a:o.p.e)})},
(o,b)=>{o.f(o.p.b);for(let k=0;k<60;k++)zacke(o,o.r()*o.w,o.r()*o.h,o.r()*o.w,o.r()*o.h,b*1.2,k%3?o.p.c:o.p.e,b*.06)},
(o,b)=>{o.f(o.p.a);umf(o,b,b*1.9,(x,y,a,k)=>o.m(x,y,b*.86,k%2?o.p.d:o.p.c,a))},
(o,b)=>{o.f(o.v(0,0,0,o.h,o.p.d,o.p.c,o.p.a));umf(o,b,b*.7,(x,y,a,k)=>{const l=b*(.4+o.r()*.5);const c=o.c;c.save();c.translate(x+S(a)*b*.5,y-C(a)*b*.5);c.rotate(a);c.fillStyle=k%2?o.p.e:o.p.d;c.beginPath();c.moveTo(-b*.3,0);c.quadraticCurveTo(-b*.05,l*.5,0,l+S(o.t*5+k)*b*.1*(o.t?1:0));c.quadraticCurveTo(b*.05,l*.5,b*.3,0);c.fill();c.restore()})},
(o,b)=>{o.f(o.p.b);const q=b*.34;for(let y=0,j=0;y<o.h;y+=q,j++)for(let x=-(j%2)*q;x<o.w;x+=q*2){o.f([o.p.c,o.p.d,o.p.c,o.p.a][o.r()*4|0],x+1,y+1,q*2-2,q-2)}},
(o,b)=>{o.f(o.p.e);umf(o,b,b*1.1,(x,y,a,k)=>{stern(o,x,y,b*.42,b*.18,5,k%2?o.p.d:o.p.c,o.t*.8)})},
(o,b)=>{for(let k=0;k<6;k++){o.c.strokeStyle=[o.p.a,o.p.d,o.p.e,o.p.c,o.p.b,o.p.a][k];o.c.lineWidth=b/5.8;const z=b*(k+.5)/6;o.c.strokeRect(z,z,o.w-z*2,o.h-z*2)}},
(o,b)=>{o.f(o.p.c);umf(o,b,b*.42,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=k%7===3?o.p.d:k%2?o.p.a:o.p.e;c.fillRect(-b*.17,-b*.5,b*.34,k%2?b*.62:b);c.restore()})},
(o,b)=>{o.f(o.p.a);umf(o,b,b*1.3,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a+(o.t?o.t*(k%2?1:-1):k*.3));for(let j=0;j<8;j++){c.rotate(PI/4);c.fillStyle=k%2?o.p.c:o.p.d;c.fillRect(-b*.09,-b*.56,b*.18,b*.3)}c.beginPath();c.arc(0,0,b*.4,0,TA);c.fill();c.fillStyle=o.p.a;c.beginPath();c.arc(0,0,b*.15,0,TA);c.fill();c.restore()})},
(o,b)=>{o.f(o.p.d);for(let k=0;k<160;k++){const x=o.r()*o.w,y=o.r()*o.h;o.rund(x,y,b*(.08+o.r()*.3),[o.p.c,o.p.e,o.p.b,o.p.a][k%4])}},
(o,b)=>{o.f(o.p.a);umf(o,b,b*.8,(x,y,a,k)=>{o.al(o.t?.35+.65*((k+Math.floor(o.t*5))%3===0?1:.2):1);o.gl([o.p.c,o.p.d,o.p.e][k%3],b*.5);o.rund(x,y,b*.2,[o.p.c,o.p.d,o.p.e][k%3]);o.gl(LE,0);o.al(1)})},
(o,b)=>{o.f(o.p.c);umf(o,b,b*1.1,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=k%2?o.p.a:o.p.e;c.beginPath();c.moveTo(-b*.5,0);c.lineTo(0,-b*.42);c.lineTo(b*.5,0);c.lineTo(0,b*.42);c.fill();c.fillStyle=o.p.d;c.beginPath();c.moveTo(-b*.24,0);c.lineTo(0,-b*.2);c.lineTo(b*.24,0);c.lineTo(0,b*.2);c.fill();c.restore()})},
(o,b)=>{o.f(o.p.b);umf(o,b,b*.75,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=k%2?o.p.e:o.p.c;c.beginPath();c.arc(-b*.3,b*.5,b*.72,-PI*.42,0);c.lineTo(b*.1,b*.5);c.arc(-b*.3,b*.5,b*.4,0,-PI*.42,true);c.fill();c.restore()})},
(o,b)=>{const g=o.c.createConicGradient?o.c.createConicGradient(o.t*1.6+o.r()*6,o.w/2,o.h/2):null;if(!g)return WS[0](o,b);[o.p.a,o.p.c,o.p.e,o.p.d,o.p.a,o.p.d,o.p.e,o.p.c,o.p.a].forEach((f,k)=>g.addColorStop(k/8,f));o.f(g)}
];
function rahmenM(o,b){const{c,w,h,p,r,i}=o,ani=i>=FEST,FL=[0,1,2,3,8,14,15,17,20,22,25,4,10,23],ws=ani?FL[(i*5+3)%FL.length]:(i*7+(i/26|0)*3)%WS.length,form=(i*3+(i/7|0))%7,anO=(i*5+(i/11|0))%6,b2=b*(form===4?1.25:1);
 const weg=(e)=>{const R=e?b2*.4:b2,x=e?0:b2,W_=w-2*x,H_=h-2*x,q=Math.max(0,e?b*1.2:b*.55);c.beginPath();if(form===0||form===4)c.rect(x,x,W_,H_);else if(form===1)c.roundRect(x,x,W_,H_,q*1.3);else if(form===2){c.moveTo(x+q,x);c.lineTo(x+W_-q,x);c.lineTo(x+W_,x+q);c.lineTo(x+W_,x+H_-q);c.lineTo(x+W_-q,x+H_);c.lineTo(x+q,x+H_);c.lineTo(x,x+H_-q);c.lineTo(x,x+q);c.closePath()}else if(form===3)c.roundRect(x,x,W_,H_,[w*.42,w*.42,q*.5,q*.5]);else if(form===5){c.moveTo(x+q,x);c.lineTo(x+W_-q,x);c.arc(x+W_,x,q,PI,PI/2,true);c.lineTo(x+W_,x+H_-q);c.arc(x+W_,x+H_,q,-PI/2,PI,true);c.lineTo(x+q,x+H_);c.arc(x,x+H_,q,0,-PI/2,true);c.lineTo(x,x+q);c.arc(x,x,q,PI/2,0,true)}else c.roundRect(x,x,W_,H_,[q*2.2,q*.2,q*2.2,q*.2])};
 c.save();weg(1);c.clip();c.beginPath();WS[ws](o,b2);c.globalCompositeOperation='destination-out';weg(0);c.fillStyle='#000';c.fill();c.restore();c.save();c.globalCompositeOperation='source-over';weg(0);c.strokeStyle=p.a;c.lineWidth=b*.1;c.stroke();c.restore();
 const E_=(x,y,s,rot=0,q=1)=>{const z=anO%3;c.save();if(z===0){o.rund(x,y,s*.62,p.a);o.ring(x,y,s*.62,p.d,s*.08)}else if(z===1){o.poly([[x,y-s*.8],[x+s*.8,y],[x,y+s*.8],[x-s*.8,y]],p.a);o.zug([[x,y-s*.8],[x+s*.8,y],[x,y+s*.8],[x-s*.8,y]],p.e,s*.07,1)}else o.m(x,y,s*1.1,p.a,rot,1,s*.16);o.m(x,y,s*(z===2?1.1:.82),z===2?p.e:p.d,rot);c.restore()},k=b*2.6,t=o.t?S(o.t*2)*.18:0;
 if(anO===0){E_(w/2,b*1.05,k*1.15,t)}else if(anO===1){for(const[x,y]of[[b,b],[w-b,b],[b,h-b],[w-b,h-b]])E_(x,y,k*.8,t)}else if(anO===2){E_(b*1.3,b*1.3,k*1.4,t-.2);E_(w-b*1.2,h-b*1.2,k,t+.2)}else if(anO===3){E_(w/2,h-b*1.05,k*1.2,t)}else if(anO===4){E_(b*.9,h*.5,k*.8,t);E_(w-b*.9,h*.5,k*.8,-t);E_(w/2,b*.9,k*.8,t)}else{E_(w-b*1.4,b*1.4,k*1.5,.25+t)}}
// ---------- Randfarbe: liegt um den ganzen Bildschirm. d = Tiefe
const RF=[
(o,d)=>{for(const[x0,y0,x1,y1,f]of[[0,0,0,d,o.p.c],[0,o.h,0,o.h-d,o.p.d],[0,0,d,0,o.p.c],[o.w,0,o.w-d,0,o.p.d]]){o.al(o.t?.6+.4*S(o.t*2):1);o.f(o.v(x0,y0,x1,y1,f,LE))}o.al(1)},
(o,d)=>{const w=o.w,h=o.h;for(const[x,y,f]of[[0,0,o.p.c],[w,0,o.p.d],[0,h,o.p.d],[w,h,o.p.c]])o.f(o.k(x,y,d*(3+(o.t?S(o.t*1.6+x+y)*.8:0)),f,LE))},
(o,d)=>{const e=d*.3;o.c.strokeStyle=o.p.d;o.c.lineWidth=e;o.gl(o.p.d,d);o.c.setLineDash([d*1.4,d*.7]);o.c.lineDashOffset=-o.t*d*1.6;o.c.strokeRect(e/2,e/2,o.w-e,o.h-e);o.c.setLineDash([])},
(o,d)=>{const e=d*.42,U=(x,y,W_,H_)=>{o.c.save();o.c.beginPath();o.c.rect(x,y,W_,H_);o.c.clip();o.f(o.p.a,x,y,W_,H_);for(let k=-4;k<(W_+H_)/e+4;k++){const q=(k+(o.t*1.2)%2)*e;o.poly(W_>H_?[[x+q,y],[x+q+e,y],[x+q+e-H_,y+H_],[x+q-H_,y+H_]]:[[x,y+q],[x+W_,y+q-W_],[x+W_,y+q-W_+e],[x,y+q+e]],k%2?o.p.c:o.p.a)}o.c.restore()};U(0,0,o.w,e);U(0,o.h-e,o.w,e);U(0,0,e,o.h);U(o.w-e,0,e,o.h)},
(o,d)=>{const w=o.w,h=o.h,l=Math.min(w,h)*.26,e=d*.22,q=e+(o.t?(.5+.5*S(o.t*3))*d*.4:0);for(const[x,y,a,b]of[[q,q,1,1],[w-q,q,-1,1],[q,h-q,1,-1],[w-q,h-q,-1,-1]]){o.gl(o.p.c,d*.6);o.zug([[x+a*l,y],[x,y],[x,y+b*l]],o.p.c,e*1.5);o.gl(LE,0);o.zug([[x+a*(l*.6+d*.4),y+b*d*.45],[x+a*d*.45,y+b*d*.45],[x+a*d*.45,y+b*(l*.6+d*.4)]],o.p.e,e*.6)}},
(o,d)=>{const n=26,e=d*.75;for(let k=0;k<n;k++)for(const y of[0,1]){const q=.35+.65*(o.t?Math.abs(S(k*.7+o.t*3)):o.r());o.f(k%3?o.p.c:o.p.d,k*o.w/n+1,y?o.h-e*q:0,o.w/n-2,e*q)}},
(o,d)=>{for(const s of[0,1]){const P=[[s*o.w,0]];for(let k=0;k<=30;k++)P.push([s?o.w-d*(.5+.35*S(k*.8+o.t*2)):d*(.5+.35*S(k*.8+o.t*2)),k/30*o.h]);P.push([s*o.w,o.h]);o.poly(P,o.v(0,0,0,o.h,o.p.c,o.p.d));const Q=[[0,s*o.h]];for(let k=0;k<=40;k++)Q.push([k/40*o.w,s?o.h-d*(.35+.22*S(k*.8+o.t*2)):d*(.35+.22*S(k*.8+o.t*2))]);Q.push([o.w,s*o.h]);o.poly(Q,o.v(0,0,o.w,0,o.p.d,o.p.c))}},
(o,d)=>{umf({...o,t:o.t*1.5},d*.6,d*.9,(x,y,a,k)=>o.rund(x,y,d*.2,[o.p.c,o.p.d,o.p.e][k%3]))},
(o,d)=>{umf({...o,t:o.t},d*.5,d*.62,(x,y,a,k)=>{const c=o.c;c.save();c.translate(x,y);c.rotate(a);c.fillStyle=k%2?o.p.c:o.p.d;c.beginPath();c.moveTo(-d*.32,-d*.3);c.lineTo(d*.32,-d*.3);c.lineTo(0,d*.42);c.fill();c.restore()})},
(o,d)=>{const s=d*.24;umf({...o,t:0},s,s,(x,y,a,k)=>{for(let j=0;j<4;j++){const z=o.r();if(z>j*.24)o.al(o.t?.5+.5*S(o.t*4+z*40):1),o.f([o.p.c,o.p.d,o.p.b][z*3|0],x-s/2-S(a)*j*s,y-s/2+C(a)*j*s,s-1,s-1)}});o.al(1)},
(o,d)=>{for(let k=0;k<4;k++){o.c.strokeStyle=[o.p.c,o.p.d,o.p.e,o.p.b][k];o.c.lineWidth=d*.1;const z=d*(.08+k*.22)+(o.t?S(o.t*2+k)*d*.06:0);o.al(1-k*.15);o.c.beginPath();o.c.roundRect(z,z,o.w-2*z,o.h-2*z,d*(1.2-k*.2));o.c.stroke()}o.al(1)},
(o,d)=>{const q=o.t?(o.t*.35)%1:0,g=o.v(0,0,o.w,o.h,o.p.c,o.p.d,o.p.e,o.p.c),e=d*.3;o.c.strokeStyle=o.c.createConicGradient?(()=>{const z=o.c.createConicGradient(q*TA,o.w/2,o.h/2);[o.p.c,o.p.d,o.p.e,o.p.d,o.p.c,o.p.b,o.p.c].forEach((f,k)=>z.addColorStop(k/6,f));return z})():g;o.c.lineWidth=e;o.c.strokeRect(e/2,e/2,o.w-e,o.h-e)},
(o,d)=>{for(let k=0;k<14;k++){const y=o.r()*o.h,l=d*(1+o.r()*3),z=o.t?(o.t*.5+o.r())%1:o.r();o.al(.8);for(const s of[0,1])o.zug([[s?o.w:0,y],[s?o.w-l*z:l*z,y]],k%2?o.p.c:o.p.d,d*.09)}o.al(1)},
(o,d)=>{const n=9;for(const s of[0,1])for(let k=0;k<n;k++){const y=(k+.5)/n*o.h,R=d*(.55+.3*S(k*2+o.t*2));o.c.fillStyle=k%2?o.p.c:o.p.d;o.c.beginPath();o.c.arc(s?o.w:0,y,R,0,TA);o.c.fill()}},
(o,d)=>{umf({...o,t:o.t},d*.8,d*2.2,(x,y,a,k)=>o.m(x,y,d*.8,k%2?o.p.c:o.p.d,a))},
(o,d)=>{const B=o.v(0,0,0,o.h,o.p.d,o.p.c),e=d*.6;for(const s of[0,1]){o.f(B,s?o.w-e:0,0,e,o.h);for(let y=((o.t*d)%(d*1.1))-d;y<o.h;y+=d*1.1)o.f(o.p.a,s?o.w-e*.7:e*.25,y,e*.45,d*.55)}},
(o,d)=>{for(let k=0;k<22;k++){const s=k%4,q=o.r();const[x,y]=s<2?[q*o.w,s*o.h]:[(s-2)*o.w,q*o.h];o.al(.75);o.rund(x,y,d*(.3+o.r()*.8)*(o.t?1+.2*S(o.t*2+k):1),[o.p.c,o.p.d,o.p.e,o.p.b][k%4+0])}o.al(1)},
(o,d)=>{for(const s of[0,1])for(let k=0;k<5;k++){const y=o.h*(k+.5)/5,x=s?o.w:0,a=s?-1:1;o.poly([[x,y-o.h*.1],[x+a*d*(1+(o.t?.3*S(o.t*3+k):0)),y],[x,y+o.h*.1]],k%2?o.p.c:o.p.d)}const e=d*.12;o.c.strokeStyle=o.p.e;o.c.lineWidth=e;o.c.strokeRect(e/2,e/2,o.w-e,o.h-e)},
(o,d)=>{const f=[o.p.c,o.p.e,o.p.d];for(let k=0;k<3;k++){const z=k*d*.24;o.f(f[k],0,z+(o.t?S(o.t*2+k)*2:0),o.w*(.35+k*.12),d*.16);o.f(f[k],o.w-o.w*(.35+k*.12),o.h-z-d*.16,o.w*(.35+k*.12),d*.16);o.f(f[k],z,0,d*.16,o.h*(.4+k*.1));o.f(f[k],o.w-z-d*.16,o.h-o.h*(.4+k*.1),d*.16,o.h)}},
(o,d)=>{const z=o.t?Math.floor(o.t*8):1,R=zu(z*7+o.i);const E=(a,b,c_,e)=>{const P=[];for(let k=0;k<=18;k++){const q=k/18;P.push([a+(c_-a)*q+(R()-.5)*d*.7,b+(e-b)*q+(R()-.5)*d*.7])}o.gl(o.p.c,d*.7);o.zug(P,o.p.c,d*.16);o.gl(LE,0);o.zug(P,o.p.e,d*.06)};const q=d*.3;E(q,q,o.w-q,q);E(o.w-q,q,o.w-q,o.h-q);E(o.w-q,o.h-q,q,o.h-q);E(q,o.h-q,q,q)}
];
function randM(o,d){const{w,h,i,p}=o,n=RF.length,a=(i*7+(i/20|0)*3)%n;RF[a](o,d);/* Motiv in einer von acht Fassungen, damit jeder Rand sein eigenes Gesicht hat */const z=(i*3+(i/20|0)*5)%8,f=(i*5+(i/8|0))%3,D=d*1.5,S_=o.t?S(o.t*2)*.16:0,P=[[[w/2,d*.95]],[[d,d],[w-d,d],[d,h-d],[w-d,h-d]],[[d,h/2],[w-d,h/2]],[[w/2,d*.95],[w/2,h-d*.95]],[[d*1.1,d*1.1],[w-d*1.1,h-d*1.1]],[[w*.3,d*.8],[w*.5,d],[w*.7,d*.8]],[[w-d*1.1,d*1.1],[d*1.1,h-d*1.1]],[[d*.9,h*.3],[d*.9,h*.7],[w-d*.9,h*.3],[w-d*.9,h*.7]]][z],g=[1.5,1.1,1.35,1.2,1.5,1,1.5,1][z];
 for(const[x,y]of P){const s=D*g*.5;if(f===0){o.rund(x,y,s*1.02,p.a);o.ring(x,y,s*1.02,p.c,s*.13);o.m(x,y,s*1.4,p.e,S_)}else if(f===1){stern(o,x,y,s*1.25,s*.95,8,p.d,o.t*.3);o.m(x,y,s*1.35,tinte(p.d),S_)}else{o.m(x,y,s*1.8,p.a,S_,1,s*.3);o.m(x,y,s*1.8,p.d,S_)}}}
// ---------- Randeffekt: kleine Welt am Bildschirmrand, die Mitte bleibt frei
const frei=(o,x)=>Math.abs(x/o.w-.5)>.26;
const RE=[
(o,g)=>mal(26,k=>{const s=g*(.05+o.r()*.06),x=o.r()*o.w,y=((o.r()+o.t*(.05+o.r()*.07))%1.1)*o.h;if(frei(o,x))o.m(x,y,s,k%2?o.p.c:o.p.d,o.r()*6+o.t*(k%2?1:-1)*.7,.9)}),
(o,g)=>{for(const s of[0,1]){const x=s?o.w:0,a=s?-1:1;mal(7,k=>{const y=o.h*(k+.5)/7,l=g*(.12+.1*S(k*2.2));const P=[[x,y]];mal(8,q=>P.push([x+a*l*(q+1)/8,y+S(q*.9+k+o.t*2)*g*.025]));o.zug(P,o.p.b,g*.02);o.m(x+a*l,P[8][1],g*.075,k%2?o.p.c:o.p.d,S(o.t*2+k)*.3)})}},
(o,g)=>{for(const[x,y,a]of[[0,0,.3],[o.w,o.h,3.4]]){o.m(x,y,g*.62,o.p.b,a,.5);o.m(x,y,g*.44,o.p.c,a+(o.t?S(o.t)*.15:0),.95)}},
(o,g)=>{for(const[x,y,sx,sy]of[[0,0,1,1],[o.w,0,-1,1]]){mal(7,k=>{const a=k/6*PI/2;o.zug([[x,y],[x+sx*C(a)*g*.42,y+sy*S(a)*g*.42]],o.p.e,g*.004)});for(let q=1;q<6;q++){const P=[];mal(7,k=>{const a=k/6*PI/2;P.push([x+sx*C(a)*g*.075*q,y+sy*S(a)*g*.075*q])});o.zug(P,o.p.e,g*.004)}const l=g*(.2+(o.t?S(o.t*1.3)*.05:0));o.zug([[x+sx*g*.22,y],[x+sx*g*.22,y+l]],o.p.e,g*.004);o.m(x+sx*g*.22,y+l+g*.05,g*.11,o.p.d,PI)}},
(o,g)=>{mal(34,k=>{const x=(k+.5)/34*o.w,l=g*(.04+o.r()*.17)*(o.t?.7+.3*S(o.t+k):1);o.c.fillStyle=o.p.c;o.c.beginPath();o.c.roundRect(x-o.w/68,-g*.05,o.w/34+1,l+g*.05,[0,0,o.w/70,o.w/70]);o.c.fill()});for(const x of[.1,.9])o.m(o.w*x,o.h-g*.12,g*.2,o.p.d)},
(o,g)=>{mal(24,k=>{const s=k%2,x=s?o.w-o.r()*g*.24:o.r()*g*.24,y=((o.r()-o.t*(.06+o.r()*.08))%1+1)%1*o.h,q=g*(.012+o.r()*.035);o.ring(x+S(o.t*2+k)*q,y,q,o.p.e,q*.18);if(k%3===0)o.m(x,y,q*1.3,o.p.d)})},
(o,g)=>{for(const s of[0,1]){const P=[[0,o.h]];mal(41,k=>{const e=k/40;P.push([e*o.w,o.h-g*(s?.07:.13)*(1+.5*S(e*14+s*2+o.t*2)+.35*S(e*37-o.t*3))])});P.push([o.w,o.h]);o.al(.8);o.poly(P,o.v(0,o.h-g*.2,0,o.h,s?o.p.d:o.p.c,o.p.b));o.al(1)}for(const x of[.12,.5,.88])o.m(o.w*x,o.h-g*.13+S(o.t*2+x*9)*g*.02,g*.12,o.p.e)},
(o,g)=>{const z=o.t?Math.floor(o.t*4):0;for(const[a,b,c_,d]of[[0,.2,.17,.55],[1,.1,.85,.5],[0,.95,.2,.7],[1,.9,.82,.62]]){const R=o.r;o.gl(o.p.c,g*.05);if(!o.t||(z+Math.round(a*3+b*7))%3)zacke(o,a*o.w,b*o.h,c_*o.w,d*o.h,g*.12,o.p.c,g*.014);o.gl(LE,0)}o.m(g*.1,g*.12,g*.17,o.p.d);o.m(o.w-g*.1,g*.12,g*.17,o.p.d)},
(o,g)=>{mal(60,k=>{const x=o.r()*o.w,y=((o.r()+o.t*(.12+o.r()*.2))%1)*o.h,s=g*(.008+o.r()*.012);if(!frei(o,x))return;o.c.save();o.c.translate(x,y);o.c.rotate(o.r()*6+o.t*3);o.f([o.p.c,o.p.d,o.p.e,o.p.b][k%4],-s,-s*.5,s*2.4,s);o.c.restore()});for(const x of[.08,.92])o.m(o.w*x,g*.12,g*.17,o.p.d,x<.5?-.3:.3)},
(o,g)=>{for(const x of[0,1]){mal(5,k=>{const y=o.h*(1-k*.21),s=g*(.17-k*.018);o.m(x?o.w-s*.3:s*.3,y-s*.2,s,k%2?o.p.c:o.p.b,(x?-1:1)*(.2+(o.t?S(o.t*1.6+k)*.12:0)))})}},
(o,g)=>{for(const s of[0,1])mal(4,k=>{const x=s?o.w:0,y=o.h*(.14+k*.24),R=g*(.09+k%2*.04);o.al(.9);stern(o,x,y,R*1.5,R*.9,11,o.p.c,o.t*.4);o.al(1);o.m(x+(s?-1:1)*R*.42,y,R*.9,o.p.a)})},
(o,g)=>{mal(9,k=>{const x=((k*.137+o.t*.03*(1+k%3))%1.2-.1)*o.w,y=k%2?g*.03:o.h-g*.03;o.al(.5);o.rund(x,y,g*.13,o.k(x,y,g*.14,o.p.c,LE));o.al(1)});for(const s of[0,1])mal(3,k=>o.m(s?o.w-g*.08:g*.08,o.h*(.25+k*.25)+S(o.t*1.5+k*2)*g*.03,g*.1,o.p.d,0,.55+.35*S(o.t*2+k)))},
(o,g)=>{for(const s of[0,1]){const x=s?o.w-g*.09:g*.09;o.zug([[x,0],[x,o.h]],o.p.b,g*.012);for(let k=0;k<9;k++){const y=((k/9+o.t*.05)%1)*o.h;if(k%2)o.m(x,y,g*.1,o.p.d);else{o.rund(x,y,g*.022,o.p.c)}}}},
(o,g)=>{for(const[x,y]of[[0,0],[o.w,0],[0,o.h],[o.w,o.h]])mal(4,k=>{const e=o.t?((k/4+o.t*.3)%1):(k+1)/4;o.al(1-e*.7);o.ring(x,y,g*.32*e,k%2?o.p.c:o.p.d,g*.014)});o.al(1);o.m(o.w-g*.1,g*.1,g*.13,o.p.e);o.m(g*.1,o.h-g*.1,g*.13,o.p.e)},
(o,g)=>{mal(13,k=>{const x=(k+.5)/13*o.w,l=g*(.05+.05*Math.abs(S(k*1.7)));o.zug([[x,0],[x,l]],o.p.b,g*.006);o.m(x,l+g*.035,g*.085,k%3===0?o.p.e:k%2?o.p.c:o.p.d,S(o.t*2+k)*.35)})},
(o,g)=>{mal(3,L=>mal(16,k=>{const x=(k+o.r())/15*o.w,l=g*(.05+o.r()*.12)*(1.2-L*.25);o.zug([[x,o.h],[x+S(o.t*1.4+k)*g*.02+(o.r()-.5)*g*.05,o.h-l]],[o.p.b,o.p.c,o.p.d][L],g*.012)}));for(const x of[.07,.2,.8,.93])o.m(o.w*x,o.h-g*(.12+x%.13),g*.11,o.p.d)}
];
// ---------- Titel: der Name des Themas als Schriftzug
const TI=[
(o,s,x,y)=>{o.c.fillStyle=o.v(0,y-s*.7,0,y+s*.3,'#ffffff',o.p.e,o.p.d);o.schr(0,0)},
(o,s,x,y)=>{o.gl(o.p.c,s*.5);o.c.fillStyle=o.p.c;o.schr(0,0);o.schr(0,0);o.gl(LE,0);o.c.fillStyle='#fff';o.al(.85);o.schr(0,0);o.al(1)},
(o,s,x,y)=>{o.kont('#fff',s*.26);o.kont('#101018',s*.13);o.c.fillStyle=hell(o.p.d)>.42?o.p.d:'#ffffff';o.schr(0,0)},
(o,s,x,y)=>{for(let k=6;k>0;k--){o.c.fillStyle=o.p.b;o.schr(k*s*.02,k*s*.02)}o.c.fillStyle=o.p.e;o.schr(0,0)},
(o,s,x,y,W_)=>{o.f(o.p.c,x-s*.3,y-s*.82,W_+s*.6,s*1.15);o.c.fillStyle=tinte(o.p.c);o.schr(0,0)},
(o,s,x,y,W_)=>{const b=s*.35;o.poly([[x-b*1.7,y-s*.7],[x+W_+b*1.7,y-s*.7],[x+W_+b,y-s*.24],[x+W_+b*1.7,y+s*.26],[x-b*1.7,y+s*.26],[x-b,y-s*.24]],o.p.d);o.c.fillStyle=tinte(o.p.d);o.schr(0,0)},
(o,s,x,y)=>{o.al(.9);o.c.fillStyle=o.p.c;o.schr(-s*.05,0);o.c.fillStyle=o.p.d;o.schr(s*.05,0);o.al(1);o.c.fillStyle='#fff';o.schr(0,0)},
(o,s,x,y)=>{const F_=hell(o.p.d)>.35?o.p.d:o.p.e;o.kont(F_,s*.07);o.c.fillStyle=F_;o.al(.3);o.schr(0,0);o.al(1)},
(o,s,x,y,W_)=>{const n=8;for(let k=0;k<n;k++){o.c.save();o.c.beginPath();o.c.rect(x-s,y-s*.85+k*s*1.2/n,W_+s*2,s*1.2/n*.86);o.c.clip();o.c.fillStyle=k<n/2?o.p.d:o.p.e;o.schr(0,0);o.c.restore()}},
(o,s,x,y,W_)=>{o.c.strokeStyle=o.p.d;o.c.lineWidth=s*.07;o.c.strokeRect(x-s*.3,y-s*.85,W_+s*.6,s*1.2);o.c.fillStyle=hell(o.p.d)>.4?o.p.d:'#fff';o.schr(0,0)},
(o,s,x,y,W_)=>{o.c.fillStyle=o.v(x,0,x+W_,0,o.p.c,o.p.e,o.p.d);o.schr(0,0);o.zug([[x,y+s*.2],[x+W_,y+s*.2]],o.p.d,s*.08)},
(o,s,x,y,W_)=>{o.c.fillStyle=o.p.d;o.c.beginPath();o.c.roundRect(x-s*.45,y-s*.85,W_+s*.9,s*1.2,s*.6);o.c.fill();o.c.fillStyle=tinte(o.p.d);o.schr(0,0)},
(o,s,x,y,W_)=>{o.kont('#101018',s*.2);o.c.fillStyle=o.v(0,y-s*.7,0,y+s*.2,'#ffffff',o.p.e,o.p.d,o.p.e,'#ffffff');o.schr(0,0)},
(o,s,x,y,W_)=>{o.c.fillStyle=o.p.e;o.schr(0,0);o.c.save();o.c.globalCompositeOperation='source-atop';mal(22,k=>o.rund(x+o.r()*W_,y-o.r()*s*.8,s*(.03+o.r()*.06),k%2?o.p.d:o.p.c));o.c.restore()},
(o,s,x,y,W_)=>{o.c.fillStyle=o.p.c;o.schr(0,s*.06);o.c.fillStyle=o.p.e;o.schr(0,0);for(const q of[-.55,W_/s+.55])stern(o,x+q*s,y-s*.25,s*.24,s*.1,4,o.p.d,o.t)},
(o,s,x,y,W_)=>{o.f(o.v(x-s,0,x+W_+s,0,LE,o.p.b,o.p.b,LE),x-s*1.4,y-s*.85,W_+s*2.8,s*1.2);o.c.fillStyle=o.p.e;o.schr(0,0);for(const q of[-.85,.35])o.f(o.v(x-s,0,x+W_+s,0,LE,o.p.d,LE),x-s*1.4,y+q*s,W_+s*2.8,s*.05)}
];
function titelM(o,text,links){const{c,w,h,i,t,p}=o,ani=i>=FEST;let s=h*.6;const fo=['Exo 2','Exo 2','Pirata One'].map(f=>`"${f}"`);const F=i%3===2&&1?'PIR':'EXO';c.font=`${F==='PIR'?'italic ':''}900 ${s}px ${titelM.f?.[F]||'system-ui'}`;let W_=c.measureText(text).width+h*1.05;if(W_>w*.94){s*=w*.94/W_;c.font=`${F==='PIR'?'italic ':''}900 ${s}px ${titelM.f?.[F]||'system-ui'}`}const T_=c.measureText(text).width,ic=s*1.05,ganz=T_+ic*1.25,x0=(links?s*.45:(w-ganz)/2),x=x0+ic*1.25,y=h*.5+s*.34;c.lineJoin='round';
 o.schr=(a,b)=>c.fillText(text,x+a,y+b);o.kont=(f,l)=>{c.strokeStyle=f;c.lineWidth=l;c.strokeText(text,x,y)};
 if(ani){const z=i%5;if(z===0)c.translate(0,S(t*2.6)*h*.05);else if(z===1){const q=1+S(t*3)*.03;c.translate(w/2,h/2);c.scale(q,q);c.translate(-w/2,-h/2)}else if(z===2&&(t%2.4)<.25)c.translate((Math.floor(t*30)%3-1)*h*.06,0)}
 TI[(i*7+(i/16|0)*3)%TI.length](o,s,x,y,T_);o.m(x0+ic*.5,h*.5,ic*1.06,p.a,0,1,ic*.14);o.m(x0+ic*.5,h*.5,ic*1.06,p.d,ani?S(t*2)*.2:0);
 if(ani){/* Lichtstreif */const q=((t*.45+i*.1)%1)*1.6-.3;c.save();c.globalCompositeOperation='source-atop';c.globalAlpha=.65;const X=x0+ganz*q;o.poly([[X,0],[X+s*.35,0],[X-s*.05,h],[X-s*.4,h]],'#fff');c.restore();if(i%3===0)mal(5,k=>{const e=(t*.7+k*.21)%1,a=x0+((k*.37+Math.floor(t*.7+k*.21)*.29)%1)*ganz;c.globalAlpha=1-e;stern(o,a,h*(.15+.7*((k*.61)%1)),h*.09*S(e*PI),h*.025,4,'#fff')})}c.globalAlpha=1}
// ---------- Eintritt: male(art, Nummer 1..400, Zeichenflaeche, Breite, Hoehe, Zeit, {text,links,kante})
export function male(art,n,c,w,h,t=0,x={}){const i=n-1;if(i<0||i>=ALLE||!MOT)return false;const ani=i>=FEST;if(!ani)t=0;else t=t||.001+(i%7)*.3;c.save();const o=blatt(c,w,h,i,t,art.charCodeAt(0));try{
 if(art==='hg')HG[ani?HGB[(i*11+3)%HGB.length]:(i*7+(i/36|0)*5)%NHG](o,w/2,h*(h>w*1.2?.36:.46),Math.min(w*.86,h*.72));
 else if(art==='ba')HG[ani?HGB[(i*13+9)%HGB.length]:(i*11+(i/36|0)*7+13)%NHG](o,w/2,h*.5,Math.min(h*1.12,w*.9));
 else if(art==='ra')rahmenM(o,x.kante||Math.min(w,h)*.1);else if(art==='rf')randM(o,x.tiefe||Math.min(w,h)*.12);
 else if(art==='re')RE[(i*5+(i/16|0)*3)%RE.length](o,Math.min(w,h)*1.25);else if(art==='ti')titelM(o,x.text||'',x.links);else return false}finally{c.restore()}return true}
export const schrift=f=>{titelM.f=f};
// ---------- Gemalte Tarnungen: 3 zu 1 entlang der Waffe. Jede hat ihr eigenes Motiv, dazu 28 Macharten
const raster=(o,s,f,v=.5)=>{for(let j=-1,y=-s*.3;y<o.h+s;y+=s,j++)for(let x=-s+((j&1)?s*v:0),k=0;x<o.w+s;x+=s,k++)f(x+s/2,y+s*.3,j,k)};
const fleck_=(o,n,F,g)=>mal(n,k=>{const x=o.r()*o.w,y=o.r()*o.h,s=o.h*(g+o.r()*g),P=[],z=7+(o.r()*4|0);mal(z,q=>{const a=q/z*TA,R=s*(.55+o.r()*.6);P.push([x+C(a)*R*1.6,y+S(a)*R])});const c=o.c;c.fillStyle=F[k%F.length];c.beginPath();P.forEach((q,i)=>{const w=P[(i+1)%z],mx=(q[0]+w[0])/2,my=(q[1]+w[1])/2;i?c.quadraticCurveTo(q[0],q[1],mx,my):c.moveTo(mx,my)});const w=P[1],q=P[0];c.quadraticCurveTo(q[0],q[1],(q[0]+w[0])/2,(q[1]+w[1])/2);c.fill()});
const CA=[
(o,h)=>{o.f(o.p.b);raster(o,h*.46,(x,y,j,k)=>o.m(x,y,h*.38,(j+k)&1?o.p.d:o.p.c,((j*3+k)%5-2)*.16))},
(o,h)=>{o.f(o.v(0,0,o.w,0,o.p.a,o.p.b,o.p.a));fleck_(o,12,[o.p.c,o.p.a,o.p.b],.16);for(let k=0;k<4;k++){const x=(k+.5)*o.w/4;o.m(x,h*.5,h*.72,o.p.a,(k%2?-.15:.15),1,h*.1);o.m(x,h*.5,h*.72,o.p.e,(k%2?-.15:.15))}},
(o,h)=>{o.f(o.p.c);for(let k=0;k<7;k++){const x=k*h*.55-h*.2;o.poly([[x,0],[x+h*.28,0],[x+h*.28-h*.4,h],[x-h*.4,h]],o.p.a)}for(let k=0;k<3;k++){const x=(k+.5)*h;o.rund(x,h*.5,h*.36,o.p.e);o.ring(x,h*.5,h*.36,o.p.a,h*.035);o.m(x,h*.5,h*.52,o.p.a)}},
(o,h)=>{const s=h/3;for(let j=0;j<3;j++)for(let k=0;k<10;k++){const q=(j+k)&1;o.f(q?o.p.a:o.p.d,k*s,j*s,s+1,s+1);o.m((k+.5)*s,(j+.5)*s,s*.8,q?o.p.d:o.p.a)}},
(o,h)=>{o.f(o.p.a);o.gl(o.p.c,h*.09);raster(o,h*.62,(x,y,j,k)=>o.m(x,y,h*.5,(j+k)&1?o.p.c:o.p.d,0,1,h*.022));o.gl(LE,0)},
(o,h)=>{o.f(o.v(0,0,0,h,o.p.d,o.p.b));o.m(h*.62,h*.55,h*1.9,o.p.a,-.2,.9);o.m(h*2.3,h*.5,h*1.5,o.p.e,.25,.95)},
(o,h)=>{o.f(o.p.e);mal(26,k=>{const x=o.r()*o.w,y=o.r()*h,s=h*(.26+o.r()*.2),a=(o.r()-.5)*1.2;o.m(x,y,s,'#fff',a,1,h*.07);o.m(x,y,s,[o.p.a,o.p.d,o.p.c,o.p.b][k%4],a)})},
(o,h)=>{const s=h*.36;o.f(o.p.a);for(let j=0,y=0;y<h+s;y+=s*.87,j++)for(let x=(j&1)*s/2;x<o.w+s;x+=s){const z=o.r();o.poly(Array.from({length:6},(_,k)=>[x+S(k*PI/3)*s*.54,y+C(k*PI/3)*s*.54]),z<.5?o.p.b:z<.8?o.p.c:o.p.d);o.m(x,y,s*.62,z<.5?o.p.c:o.p.a)}},
(o,h)=>{o.f(o.p.b);for(const[n,b,f]of[[6,.16,o.p.a],[6,.05,o.p.d]]){for(let k=0;k<n*3;k++){o.al(.55);o.f(f,(k+.25)*h/n*1.5,0,h*b,h)}for(let k=0;k<n;k++)o.f(f,0,(k+.25)*h/n*1.5,o.w,h*b)}o.al(1);for(let k=0;k<4;k++)o.m((k+.5)*o.w/4,h*.5,h*.6,o.p.e)},
(o,h)=>{o.f(o.v(0,0,0,h,o.p.e,o.p.c,o.p.b));const s=h*.3;for(let j=5;j>=0;j--)for(let k=-1;k<13;k++){const x=k*s+(j&1)*s/2,y=j*s*.62;o.rund(x,y,s*.56,(j+k)%3?o.p.b:o.p.d);o.ring(x,y,s*.56,o.p.a,h*.016)}for(let k=0;k<3;k++){o.m((k+.5)*h,h*.52,h*.62,o.p.a,0,1,h*.09);o.m((k+.5)*h,h*.52,h*.62,o.p.e)}},
(o,h)=>{const n=16;for(let q=0;q<2;q++){const X=h*(.75+q*1.5);o.c.save();o.c.beginPath();o.c.rect(q*h*1.5,0,h*1.5,h);o.c.clip();for(let k=0;k<n;k++){const a=k/n*TA;o.poly([[X,h/2],[X+C(a)*h*2,h/2+S(a)*h*2],[X+C(a+TA/n)*h*2,h/2+S(a+TA/n)*h*2]],k&1?o.p.c:o.p.b)}o.rund(X,h/2,h*.35,o.p.a);o.m(X,h/2,h*.52,o.p.e);o.c.restore()}},
(o,h)=>{o.f(o.p.d);const s=h/16;for(let y=0;y<h;y+=s)for(let x=0;x<o.w;x+=s)o.rund(x+s/2,y+s/2,s*.5*(.5+.5*S(x/h*3+y/h*4)),o.p.b);for(let k=0;k<3;k++){const x=(k+.5)*h;o.m(x+h*.02,h*.52,h*.8,o.p.a,-.1,1,h*.06);o.m(x,h*.5,h*.8,o.p.e,-.1)}},
(o,h)=>{o.f(o.p.a);const s=h*.5;for(let k=0;k<8;k++)for(let j=0;j<3;j++){const x=k*s,y=j*s;o.poly([[x,y-s*.5],[x+s*.5,y],[x,y+s*.5],[x-s*.5,y]],(k+j)&1?o.p.c:o.p.b);o.m(x,y,s*.5,(k+j)&1?o.p.a:o.p.d);o.poly([[x+s/2,y-s*.5+s/2],[x+s,y+s/2],[x+s/2,y+s],[x,y+s/2]],(k+j)&1?o.p.d:o.p.a);o.m(x+s/2,y+s/2,s*.42,(k+j)&1?o.p.a:o.p.c)}},
(o,h)=>{for(let k=0;k<3;k++)o.f([o.p.b,o.p.d,o.p.a][k],0,k*h/3,o.w,h/3+1);o.f(o.p.e,0,h*.31,o.w,h*.035);o.f(o.p.e,0,h*.65,o.w,h*.035);for(let k=0;k<6;k++)o.m((k+.5)*o.w/6,h*.5,h*.3,o.p.a);o.m(h*.5,h*.5,h*.86,o.p.e,0,1,h*.05);o.m(h*.5,h*.5,h*.86,o.p.a)},
(o,h)=>{o.f(o.p.b);mal(22,()=>{const x=o.r()*o.w,y=o.r()*h;o.al(.8);o.f([o.p.a,o.p.c][o.r()*2|0],x,y,h*(.2+o.r()*1.1),h*.035);o.al(1)});mal(7,k=>{const x=(k+.5)*o.w/7,y=h*(.3+.4*(k&1));o.al(.9);o.m(x,y,h*.52,o.p.d,(o.r()-.5)*.5);o.al(1);mal(4,()=>o.f(o.p.d,x+(o.r()-.5)*h*.3,y+h*.1,h*.02,h*(.12+o.r()*.28)))})},
(o,h)=>{const s=h/20,c=o.c;o.f(o.p.a);const k=document.createElement('canvas');k.width=60;k.height=20;const g=k.getContext('2d',{willReadFrequently:true});const alt=o.c;o.c=g;const q=pfad(TH[o.i].m);for(let j=0;j<3;j++){g.save();g.translate(j*20+1,1);g.scale(18/512,18/512);g.fill(q);g.restore()}o.c=alt;const D=g.getImageData(0,0,60,20).data;for(let y=0;y<20;y++)for(let x=0;x<60;x++){const a=D[(y*60+x)*4+3]/255,z=o.r();o.f(a>.5?(z<.75?o.p.d:o.p.e):z<.55?o.p.a:z<.85?o.p.b:o.p.c,x*s,y*s,s+.6,s+.6)}},
(o,h)=>{const s=h/2;for(let j=0;j<2;j++)for(let k=0;k<6;k++){const x=k*s,y=j*s;o.f(o.p.e,x,y,s,s);o.c.strokeStyle=o.p.b;o.c.lineWidth=h*.018;o.c.strokeRect(x,y,s,s);for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){o.rund(x+a*s,y+b*s,s*.2,o.p.b);o.rund(x+a*s,y+b*s,s*.1,o.p.d)}o.m(x+s/2,y+s/2,s*.62,(j+k)&1?o.p.a:o.p.d)}},
(o,h)=>{o.f(o.p.a);for(let L=0;L<9;L++){const P=[];for(let k=0;k<=60;k++)P.push([k/60*o.w,h*(L/8)+S(k*.35+L*.9)*h*.05+S(k*.13+L)*h*.05]);o.zug(P,L%3?o.p.b:o.p.c,h*(L%3?.02:.035))}for(let k=0;k<3;k++){o.rund((k+.5)*h,h*.5,h*.3,o.p.a);o.m((k+.5)*h,h*.5,h*.56,o.p.d)}},
(o,h)=>{o.f(o.p.a);fleck_(o,16,[o.p.b,'#0006',o.p.b],.12);mal(12,()=>zacke(o,o.r()*o.w,o.r()*h,o.r()*o.w,o.r()*h,h*.3,o.p.c,h*.012));for(let k=0;k<4;k++)o.m((k+.5)*o.w/4,h*.5,h*.62,o.p.d,k&1?.2:-.2)},
(o,h)=>{o.f(o.v(0,0,0,h,o.p.b,o.p.c,o.p.b));for(let k=0;k<40;k++)o.f(k%3?'#0001':'#fff1',0,o.r()*h,o.w,h*.012);raster(o,h*.5,(x,y)=>{o.m(x+h*.012,y+h*.016,h*.42,'#0008');o.m(x,y,h*.42,o.p.a);o.m(x-h*.006,y-h*.008,h*.42,o.p.e,0,.35)})},
(o,h)=>{o.f(o.p.d);const n=9;for(let k=0;k<n;k++){const x=k*o.w/n;o.poly([[x,0],[x+o.w/n/2,h/2],[x,h],[x-o.w/n/2,h/2]],k%3===0?o.p.a:k%3===1?o.p.c:o.p.e)}for(let k=0;k<n;k++)o.m((k+.5)*o.w/n,h*.5,h*.27,o.p.a)},
(o,h)=>{o.f(o.p.a);const L=Array.from({length:22},()=>[o.r()*o.w,o.r()*h,o.r()]);L.forEach((a,i)=>L.forEach((b,j)=>{if(j>i&&Math.hypot(a[0]-b[0],a[1]-b[1])<h*.55)o.zug([a,b],o.p.b,h*.012)}));L.forEach((a,i)=>i%2?o.rund(a[0],a[1],h*.035,o.p.c):o.m(a[0],a[1],h*.34,i%4?o.p.d:o.p.e))},
(o,h)=>{const b=h*.25;o.f(o.p.b);for(let j=0;j<4;j++)for(let k=-1;k<7;k++){o.al(.8+o.r()*.2);o.f(o.r()<.2?o.p.c:o.p.b,k*b*2+(j&1)*b+2,j*b+2,b*2-4,b-4)}o.al(1);o.c.strokeStyle=o.p.a;for(let j=0;j<5;j++)o.f(o.p.a,0,j*b-h*.012,o.w,h*.024);for(let j=0;j<4;j++)for(let k=0;k<8;k++)o.f(o.p.a,k*b*2+(j&1)*b-h*.012,j*b,h*.024,b);for(let k=0;k<3;k++)o.m((k+.5)*h,h*.5,h*.72,o.p.e,.12*(k-1),.95)},
(o,h)=>{o.f(o.p.e);const P=[o.p.c,o.p.d,o.p.b];mal(30,k=>{const x=o.r()*o.w,y=o.r()*h,s=h*(.04+o.r()*.12);o.rund(x,y,s,P[k%3]);mal(6,()=>{const a=o.r()*TA,d=s*(1.1+o.r());o.rund(x+C(a)*d,y+S(a)*d,s*.18,P[k%3])})});for(let k=0;k<4;k++)o.m((k+.5)*o.w/4,h*.5,h*.66,o.p.a,k&1?.18:-.18)},
(o,h)=>{const n=30;for(let k=0;k<n;k++){const x=k*o.w/n;o.poly([[x,0],[x+o.w/n+1,0],[x+o.w/n+1,h],[x,h]],[o.p.a,o.p.b,o.p.a,o.p.c][k%4])}for(let k=0;k<4;k++){const x=(k+.5)*o.w/4;o.c.fillStyle=o.p.d;o.c.beginPath();o.c.roundRect(x-h*.3,h*.2,h*.6,h*.6,h*.1);o.c.fill();o.m(x,h*.5,h*.5,o.p.a)}},
(o,h)=>{o.f(o.p.c);mal(5,L=>{const P=[[0,h]];for(let k=0;k<=40;k++)P.push([k/40*o.w,h*(.18+L*.17)+S(k*.5+L*1.3)*h*.06]);P.push([o.w,h]);o.poly(P,[o.p.e,o.p.d,o.p.c,o.p.b,o.p.a][L])});for(let k=0;k<5;k++)o.m((k+.5)*o.w/5,h*.5,h*.4,k&1?o.p.a:o.p.e,S(k)*.3)},
(o,h)=>{o.f(o.p.a);raster(o,h*.33,(x,y,j,k)=>o.m(x,y,h*.3,(j*2+k)%5===0?o.p.d:o.p.b,0));o.f(o.v(0,0,o.w,0,LE,o.p.c,LE),0,h*.44,o.w,h*.12)},
(o,h)=>{o.f(o.v(0,0,o.w,h,o.p.a,o.p.b));for(let k=0;k<4;k++){const x=(k+.5)*o.w/4;for(let q=4;q>=0;q--)o.m(x,h*.5,h*(.42+q*.17),[o.p.e,o.p.d,o.p.c,o.p.b,o.p.a][q],0,1)}}
,
(o,h)=>{/* Wappen auf Streifen laengs */for(let k=0;k<7;k++)o.f([o.p.a,o.p.b,o.p.c,o.p.e,o.p.c,o.p.b,o.p.a][k],0,k*h/7,o.w,h/7+1);for(let k=0;k<4;k++){const x=(k+.5)*o.w/4;o.poly([[x-h*.3,h*.14],[x+h*.3,h*.14],[x+h*.3,h*.55],[x,h*.9],[x-h*.3,h*.55]],o.p.d);o.zug([[x-h*.3,h*.14],[x+h*.3,h*.14],[x+h*.3,h*.55],[x,h*.9],[x-h*.3,h*.55]],o.p.a,h*.03,1);o.m(x,h*.44,h*.42,tinte(o.p.d))}},
(o,h)=>{/* Holz mit Brand */o.f(o.p.b);for(let j=0;j<5;j++){o.f(j&1?o.p.b:o.p.c,0,j*h/5,o.w,h/5);o.f(o.p.a,0,j*h/5,o.w,h*.014)}o.al(.35);for(let k=0;k<34;k++){const y=o.r()*h,P=[];for(let q=0;q<=20;q++)P.push([q/20*o.w,y+S(q*.8+k)*h*.012]);o.zug(P,o.p.a,h*.006)}o.al(1);for(let k=0;k<4;k++)o.m((k+.5)*o.w/4,h*.5,h*.62,o.p.a,(k&1?1:-1)*.12)},
(o,h)=>{/* Flicken */const s=h*.5;for(let j=0;j<2;j++)for(let k=0;k<6;k++){const f=[o.p.b,o.p.c,o.p.d,o.p.a,o.p.e][o.r()*5|0];o.f(f,k*s,j*s,s,s);o.c.save();o.c.setLineDash([h*.04,h*.03]);o.c.strokeStyle=tinte(f);o.c.lineWidth=h*.012;o.c.strokeRect(k*s+h*.03,j*s+h*.03,s-h*.06,s-h*.06);o.c.restore();o.m((k+.5)*s,(j+.5)*s,s*.6,tinte(f),(o.r()-.5)*.5)}},
(o,h)=>{/* Diagonale Baender mit Motivreihe */const c=o.c;o.f(o.p.a);c.save();c.translate(o.w/2,h/2);c.rotate(-.45);for(let j=-5;j<6;j++){o.f([o.p.b,o.p.a,o.p.c][(j+9)%3],-o.w,j*h*.36,o.w*2,h*.36);if((j+9)%3!==1)for(let k=-7;k<8;k++)o.m(k*h*.38,j*h*.36+h*.18,h*.3,(j+9)%3?o.p.a:o.p.d,.45)}c.restore()},
(o,h)=>{/* Schablone, abgenutzt */o.f(o.p.c);for(let k=0;k<4;k++)o.m((k+.5)*o.w/4,h*.5,h*.8,o.p.a,(k-1.5)*.1);mal(150,k=>{o.f(k%3?o.p.c:o.p.b,o.r()*o.w,o.r()*h,h*(.01+o.r()*.09),h*(.005+o.r()*.02))});o.f(o.p.d,0,h*.08,o.w,h*.05);o.f(o.p.d,0,h*.87,o.w,h*.05)},
(o,h)=>{/* Mond und Sterne */o.f(o.v(0,0,o.w,0,o.p.a,o.p.b,o.p.a));mal(70,k=>stern(o,o.r()*o.w,o.r()*h,h*(.01+o.r()*.035),h*.008,4,k%4?o.p.e:o.p.d));for(let k=0;k<3;k++){const x=(k+.5)*h;o.rund(x,h*.5,h*.38,o.p.d);o.rund(x+h*.1,h*.44,h*.33,o.p.b);o.m(x+h*.06,h*.5,h*.48,o.p.e)}},
(o,h)=>{/* Kacheln mit Ecken */const s=h/3;for(let j=0;j<3;j++)for(let k=0;k<9;k++){const q=(j*2+k)%4,x=k*s,y=j*s;o.f(q&1?o.p.b:o.p.a,x,y,s+1,s+1);if(q===0)o.m(x+s/2,y+s/2,s*.86,o.p.d);else if(q===2)o.poly([[x,y],[x+s,y],[x,y+s]],o.p.c);else if(q===1)o.poly([[x+s,y+s],[x+s,y],[x,y+s]],o.p.e);else o.m(x+s/2,y+s/2,s*.7,o.p.c,PI/4)}},
(o,h)=>{/* Linienzug aus Umrissen */o.f(o.p.b);for(let k=0;k<4;k++){const x=(k+.5)*o.w/4;for(let q=5;q>0;q--)o.m(x,h*.5,h*.5,q&1?o.p.a:o.p.d,0,1,h*q*.055);o.m(x,h*.5,h*.5,o.p.e)}}
];
const CB=[/* bewegt */
(o,h)=>{const s=h*.5;o.f(o.p.a);for(let j=-1;j<4;j++)for(let k=-1;k<8;k++)o.m(((k+(j&1)*.5+o.t*.35*(j&1?1:-1))%7+7)%7*s-s*.2,(j+.5)*s,s*.8,(j+k)&1?o.p.c:o.p.d)},
(o,h)=>{o.f(o.p.a);for(let k=0;k<5;k++){const x=(k+.5)*o.w/5,e=(o.t*.6+k*.2)%1;for(let q=3;q>=0;q--){const z=(e+q/4)%1;o.al(1-z);o.m(x,h*.5,h*(.3+z*1.1),q&1?o.p.c:o.p.d,0,1,h*.03)}o.al(1);o.m(x,h*.5,h*.44,o.p.e)}},
(o,h)=>{for(let x=0;x<48;x++)o.f(`hsl(${TH[o.i].h+40*S(x*.28-o.t*2)},85%,${32+16*S(x*.2+o.t*1.4)}%)`,x*o.w/48,0,o.w/48+1,h);for(let k=0;k<4;k++){const x=(k+.5)*o.w/4;o.m(x,h*.5,h*.8,'#0c0c14',S(o.t*2+k)*.2,1,h*.08);o.m(x,h*.5,h*.8,o.p.e,S(o.t*2+k)*.2)}},
(o,h)=>{o.f(o.p.a);mal(30,k=>{const x=(k+o.r())/30*o.w,v=.2+o.r()*.4,y=((o.r()-o.t*v)%1+1)%1*h*1.4-h*.2,s=h*(.26+o.r()*.2);o.al(cl(.35+y/h,0,1));o.m(x+S(o.t*3+k)*h*.04,y,s,k%3?o.p.c:o.p.d,o.t+k)});o.al(1);o.f(o.v(0,h*.5,0,h,LE,o.p.c),0,h*.5,o.w,h*.5)},
(o,h)=>{o.f(o.p.b);const z=Math.floor(o.t*9),R=zu(z*13+o.i+3);for(let k=0;k<4;k++){const x=(k+.5)*o.w/4;for(let q=0;q<8;q++){o.c.save();o.c.beginPath();o.c.rect(0,q*h/8,o.w,h/8+.5);o.c.clip();const d=R()<.3?(R()-.5)*h*.4:0;o.m(x+d-h*.03,h*.5,h*.86,o.p.c);o.m(x+d+h*.03,h*.5,h*.86,o.p.d);o.m(x+d,h*.5,h*.86,o.p.e);o.c.restore()}}},
(o,h)=>{o.f(o.p.a);for(let k=0;k<3;k++){const x=(k+.5)*h;o.gl(o.p.c,h*.1);for(let q=0;q<3;q++){const P=[],a=o.t*(q+1)*.7+q;for(let j=0;j<=24;j++){const e=j/24*4.2+a;P.push([x+C(e)*h*(.26+q*.1),h*.5+S(e)*h*(.26+q*.1)])}o.zug(P,q&1?o.p.d:o.p.c,h*.025)}o.gl(LE,0);o.m(x,h*.5,h*.38,o.p.e,-o.t*.0)}},
(o,h)=>{o.f(o.v(0,0,0,h,o.p.b,o.p.a));for(let L=0;L<3;L++){const P=[[0,h]];for(let k=0;k<=48;k++)P.push([k/48*o.w,h*(.45+L*.17)+S(k*.42+L*2+o.t*(2+L))*h*.09]);P.push([o.w,h]);o.poly(P,[o.p.c,o.p.d,o.p.a][L]);for(let k=0;k<4;k++){const x=((k/4+o.t*.05*(L+1)+L*.13)%1.1)*o.w;o.m(x,h*(.36+L*.17)+S(x/o.w*48*.42+L*2+o.t*(2+L))*h*.09,h*.32,L===1?o.p.e:o.p.d,S(o.t*2+k)*.2)}}},
(o,h)=>{o.f(o.p.a);const s=h/4;for(let j=0;j<4;j++)for(let k=0;k<12;k++){const e=.5+.5*S(o.t*3-Math.hypot(k-6,(j-1.5)*1.6)*.9);o.al(.15+.85*e);o.m((k+.5)*s,(j+.5)*s,s*.92,e>.8?o.p.e:(j+k)&1?o.p.c:o.p.d);o.al(1)}}
,
(o,h)=>{/* Tunnel */o.f(o.p.a);for(let q=0;q<2;q++){const X=h*(.75+q*1.5);o.c.save();o.c.beginPath();o.c.rect(q*h*1.5,0,h*1.5,h);o.c.clip();for(let k=9;k>=0;k--){const z=((k+o.t*1.6)%10)/10;o.al(z);o.m(X,h*.5,h*2.6*z*z+4,k&1?o.p.c:o.p.d,z*1.2)}o.al(1);o.c.restore()}},
(o,h)=>{/* Laufband */o.f(o.p.b);for(let j=0;j<3;j++){const y=(j+.5)*h/3,v=(j&1?-1:1)*o.t*.5*h;o.f(j&1?o.p.a:o.p.c,0,j*h/3,o.w,h/3);for(let k=-1;k<11;k++){const x=((k*h*.34+v)%(h*3.4)+h*3.4)%(h*3.4)-h*.2;o.m(x,y,h*.3,j&1?o.p.d:o.p.e)}}},
(o,h)=>{/* Funkeln */o.f(o.v(0,0,o.w,h,o.p.b,o.p.a));raster(o,h*.36,(x,y,j,k)=>{const e=Math.max(0,S(o.t*2.4+(j*37+k*17)%23));o.m(x,y,h*.32,o.p.c);if(e>.3){o.al(e);o.m(x,y,h*.32,o.p.e);stern(o,x+h*.1,y-h*.1,h*.12*e,h*.03*e,4,'#fff');o.al(1)}})},
(o,h)=>{/* Strahlenrad */for(let q=0;q<3;q++){const X=h*(.5+q);o.c.save();o.c.beginPath();o.c.rect(q*h,0,h,h);o.c.clip();o.f(o.p.a);for(let k=0;k<10;k++){const a=k/10*TA+o.t*(q&1?-.8:.8);o.poly([[X,h/2],[X+C(a)*h,h/2+S(a)*h],[X+C(a+.31)*h,h/2+S(a+.31)*h]],k&1?o.p.c:o.p.b)}o.rund(X,h/2,h*.3,o.p.a);o.m(X,h/2,h*.46,o.p.e);o.c.restore()}},
(o,h)=>{/* Regen aus Motiven */o.f(o.v(0,0,0,h,o.p.a,o.p.b));mal(60,()=>{const x=o.r()*o.w,v=1.1+o.r(),y=((o.r()+o.t*v)%1.3)*h-h*.15;o.al(.5);o.zug([[x,y],[x,y-h*.14]],o.p.c,h*.014);o.al(1)});mal(16,k=>{const x=(k+.5)*o.w/16,y=((o.r()+o.t*(.25+o.r()*.2))%1.4)*h-h*.2;o.m(x,y,h*.42,k%3?o.p.d:o.p.e,S(o.t+k)*.4)})},
(o,h)=>{/* Lavalampe */o.f(o.v(0,0,o.w,0,o.p.a,o.p.b,o.p.a));mal(11,k=>{const x=o.r()*o.w,y=h*(.5+.55*S(o.t*(.5+o.r()*.5)+k*2)),s=h*(.14+o.r()*.16);o.rund(x,y,s,o.k(x-s*.3,y-s*.3,s*1.5,o.p.e,o.p.d,o.p.c))});for(let k=0;k<4;k++){o.m((k+.5)*o.w/4,h*.5,h*.62,o.p.a,0,1,h*.09);o.m((k+.5)*o.w/4,h*.5,h*.62,'#ffffff')}},
(o,h)=>{/* Herzschlag */const b=Math.pow(Math.max(0,S(o.t*4)),6);o.f(o.p.a);const P=[];for(let k=0;k<=90;k++){const e=(k/90*3-o.t*.5)%1,z=((e%1)+1)%1;P.push([k/90*o.w,h*.5-h*(.32*Math.exp(-(((z-.45)*26)**2))-.2*Math.exp(-(((z-.53)*30)**2)))])}o.gl(o.p.c,h*.12);o.zug(P,o.p.c,h*.035);o.gl(LE,0);for(let k=0;k<4;k++)o.m((k+.5)*o.w/4,h*.5,h*(.62+b*.16),b>.3?o.p.e:o.p.d)},
(o,h)=>{/* Datenregen */o.f(o.p.a);const n=30,s=o.w/n;for(let k=0;k<n;k++){const v=.4+((k*7)%5)*.15;for(let j=0;j<10;j++){const e=(((j/10-o.t*v-k*.37)%1)+1)%1;o.al(e*e*.9);o.f(e>.92?o.p.e:o.p.c,k*s+s*.25,j*h/10,s*.45,h*.06)}}o.al(1);for(let k=0;k<4;k++){o.m((k+.5)*o.w/4,h*.5,h*.62,o.p.a,0,1,h*.1);o.m((k+.5)*o.w/4,h*.5,h*.62,o.p.d)}},
(o,h)=>{/* Scheinwerfer */o.f(o.p.a);raster(o,h*.4,(x,y)=>o.m(x,y,h*.34,o.p.b));const X=o.w*(.5+.55*S(o.t*.9));o.c.save();o.c.beginPath();o.c.arc(X,h*.5,h*.62,0,TA);o.c.clip();o.f(o.p.c);raster(o,h*.4,(x,y)=>o.m(x,y,h*.34,o.p.e));o.c.restore();const Y=o.w*(.5-.55*S(o.t*.9+1));o.c.save();o.c.beginPath();o.c.arc(Y,h*.5,h*.4,0,TA);o.c.clip();o.f(o.p.d);raster(o,h*.4,(x,y)=>o.m(x,y,h*.34,o.p.a));o.c.restore()},
(o,h)=>{/* Blitzkette */o.f(o.p.a);const z=Math.floor(o.t*10),R=o.r;o.r=zu(z*31+o.i+9);o.gl(o.p.c,h*.14);for(let k=0;k<4;k++)if(o.r()<.8)zacke(o,(k+.5)*o.w/4,h*.5,(k+1.5)*o.w/4,h*.5,h*1.1,o.p.c,h*.03);o.gl(LE,0);o.r=R;for(let k=0;k<4;k++){o.rund((k+.5)*o.w/4,h*.5,h*.33,o.p.b);o.m((k+.5)*o.w/4,h*.5,h*.5,(z+k)%4===0?'#fff':o.p.d)}},
(o,h)=>{/* Umschalten */const s=h/2,z=Math.floor(o.t*1.5);for(let j=0;j<2;j++)for(let k=0;k<6;k++){const q=(j+k+z)&1,e=cl((o.t*1.5%1)*4-((j+k)%3)*.4,0,1),b=Math.abs(C(e*PI));o.f(o.p.a,k*s,j*s,s,s);o.f(q?o.p.c:o.p.d,k*s+s*(1-b)/2,j*s+1,s*b,s-2);if(b>.2){o.c.save();o.c.translate((k+.5)*s,(j+.5)*s);o.c.scale(b,1);o.m(0,0,s*.72,o.p.a);o.c.restore()}}},
(o,h)=>{/* Ringe auf Wasser */o.f(o.v(0,0,0,h,o.p.c,o.p.b));for(let k=0;k<7;k++){const T_=o.t*.6+k*.143,e=T_%1,x=((k*.37+Math.floor(T_)*.29)%1)*o.w,y=((k*.61+Math.floor(T_)*.41)%1)*h;for(let q=0;q<3;q++){const R=h*(e*.8-q*.1);if(R>0){o.al((1-e)*.9);o.ring(x,y,R,o.p.e,h*.02)}}}o.al(1);for(let k=0;k<4;k++)o.m((k+.5)*o.w/4+S(o.t+k)*h*.05,h*.5+C(o.t*1.3+k)*h*.05,h*.5,o.p.a,S(o.t*.8+k)*.2)},
(o,h)=>{/* Feuerkante */o.f(o.v(0,0,0,h,o.p.a,o.p.b));for(let L=0;L<3;L++){const P=[[0,h]];for(let k=0;k<=60;k++){const e=k/60;P.push([e*o.w,h*(.82+L*.13-(.30-L*.06)*(.5+.5*S(e*30+L*2+o.t*5)*S(e*13-o.t*3)))])}P.push([o.w,h]);o.poly(P,[o.p.c,o.p.d,o.p.e][L])}for(let k=0;k<4;k++){o.m((k+.5)*o.w/4,h*.42,h*.56,o.p.a,0,1,h*.09);o.m((k+.5)*o.w/4,h*.42,h*.62,o.p.e)}},
(o,h)=>{/* Mosaikwelle */const s=h/7;for(let j=0;j<7;j++)for(let k=0;k<21;k++){const e=S(k*.45+j*.6-o.t*2.6);o.f(e>.6?o.p.d:e>0?o.p.c:e>-.6?o.p.b:o.p.a,k*s,j*s,s-1,s-1)}for(let k=0;k<3;k++){o.m((k+.5)*h,h*.5,h*.66,o.p.a,0,1,h*.1);o.m((k+.5)*h,h*.5,h*.66,o.p.e)}},
(o,h)=>{/* Schraffur wandert */o.f(o.p.c);for(let k=-6;k<30;k++){const x=((k+(o.t*.8)%2)*h*.16);o.poly([[x,0],[x+h*.16,0],[x-h*.34,h],[x-h*.5,h]],k&1?o.p.a:o.p.b)}for(let k=0;k<3;k++){const x=(k+.5)*h;stern(o,x,h*.5,h*.46,h*.38,12,o.p.d,o.t*.6);o.m(x,h*.5,h*.56,tinte(o.p.d))}},
(o,h)=>{/* Umlauf */o.f(o.k(o.w/2,h/2,o.w*.6,o.p.b,o.p.a));for(let q=0;q<3;q++){const X=(q+.5)*h;o.ring(X,h*.5,h*.38,o.p.c,h*.012);o.m(X,h*.5,h*.4,o.p.e);for(let k=0;k<4;k++){const a=k/4*TA+o.t*(q&1?-1.3:1.3);o.m(X+C(a)*h*.38,h*.5+S(a)*h*.38,h*.19,o.p.d,a+PI/2)}}},
(o,h)=>{/* Glut im Riss */o.f(o.p.a);const V=.55+.45*S(o.t*2.4);mal(14,()=>{const x=o.r()*o.w,y=o.r()*h;o.al(.3+.7*V);zacke(o,x,y,x+(o.r()-.5)*h*2,y+(o.r()-.5)*h,h*.4,o.p.c,h*.035);zacke(o,x,y,x+(o.r()-.5)*h,y+(o.r()-.5)*h,h*.3,o.p.d,h*.014);o.al(1)});for(let k=0;k<4;k++){o.gl(o.p.c,h*.2*V);o.m((k+.5)*o.w/4,h*.5,h*.6,o.p.e,k&1?.15:-.15);o.gl(LE,0)}},
(o,h)=>{/* Schatten wandern */o.f(o.p.d);for(let q=3;q>0;q--)raster(o,h*.62,(x,y,j,k)=>o.m(x+S(o.t*1.2+j)*q*h*.05,y+C(o.t*1.2+j)*q*h*.05,h*.52,[0,o.p.a,o.p.b,o.p.c][q]));raster(o,h*.62,(x,y)=>o.m(x,y,h*.52,o.p.e))},
(o,h)=>{/* Konfettikanone */o.f(o.p.a);mal(70,k=>{const T_=o.t*.55+o.r(),e=T_%1,a=o.r()*TA,x=((k%3)+.5)*h+C(a)*e*h*.9,y=h*.5+S(a)*e*h*.7+e*e*h*.3;o.al(1-e);o.c.save();o.c.translate(x,y);o.c.rotate(o.t*6+k);o.f([o.p.c,o.p.d,o.p.e,o.p.b][k%4],-h*.03,-h*.015,h*.06,h*.03);o.c.restore()});o.al(1);for(let k=0;k<3;k++)o.m((k+.5)*h,h*.5,h*(.72+.06*S(o.t*4+k)),o.p.e,S(o.t*3+k)*.2)},
(o,h)=>{/* Radar */for(let q=0;q<3;q++){const X=(q+.5)*h,a=o.t*1.8+q*2;o.c.save();o.c.beginPath();o.c.rect(q*h,0,h+1,h);o.c.clip();o.f(o.p.a);for(let k=0;k<14;k++){o.al((1-k/14)*.6);o.poly([[X,h/2],[X+C(a-k*.07)*h,h/2+S(a-k*.07)*h],[X+C(a-k*.07-.08)*h,h/2+S(a-k*.07-.08)*h]],o.p.c)}o.al(1);for(const e of[.2,.34,.48])o.ring(X,h/2,h*e,o.p.b,h*.012);o.m(X,h/2,h*.66,o.p.e);o.c.restore()}},
(o,h)=>{/* Verlaufswelle im Motiv */o.f(o.p.a);for(let k=0;k<4;k++){const x=(k+.5)*o.w/4,g=o.c.createLinearGradient(x-h*.4,0,x+h*.4,0);for(let q=0;q<=6;q++){const e=((q/6*1.5-o.t*.6)%1+1)%1;g.addColorStop(q/6,e<.33?o.p.c:e<.66?o.p.e:o.p.d)}o.m(x,h*.5,h*.86,g,k&1?.12:-.12)}},
(o,h)=>{/* Dampf */o.f(o.p.b);for(let k=0;k<4;k++)o.m((k+.5)*o.w/4,h*.55,h*.7,o.p.d);mal(16,k=>{const e=((o.r()+o.t*(.12+o.r()*.1))%1),x=o.r()*o.w+S(o.t+k)*h*.1,s=h*(.15+e*.35);o.al((1-e)*.55);o.rund(x,h*(1.1-e*1.2),s,o.k(x,h*(1.1-e*1.2),s,k&1?o.p.e:o.p.c,LE))});o.al(1)}
];
/* Meistermetalle: gebuerstet, graviert, mit wanderndem Glanz */
const MET={gold:['#6b4208','#c98d1c','#ffe28a','#3a2103','crown'],kupfer:['#4a1c0a','#b0562a','#ffb98c','#2a0f05','gears'],rose:['#6b2f35','#d58d8b','#ffe0da','#3e1418','lotus-flower'],silber:['#3c434d','#9aa5b3','#f4f8ff','#1c2128','wolf-head'],platin:['#2b3a48','#a9c2d6','#ffffff','#101b26','dragon-head']};
export function metall(id,c,w,h,t){const q=MET[id];if(!q||!MOT)return false;const g=c.createLinearGradient(0,0,0,h);[q[0],q[1],q[2],q[1],q[0]].forEach((f,k)=>g.addColorStop([0,.28,.45,.68,1][k],f));c.save();c.fillStyle=g;c.fillRect(0,0,w,h);const r=zu(77);for(let k=0;k<70;k++){c.fillStyle=k&1?'#fff1':'#0002';c.fillRect(0,r()*h,w,h*.006)}const p=pfad(q[4]),m=(x,y,s,f,a=0)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s/512,s/512);c.translate(-256,-256);c.fillStyle=f;c.fill(p);c.restore()};
 c.strokeStyle=q[3];for(const y of[.07,.93]){c.lineWidth=h*.03;c.beginPath();c.moveTo(0,y*h);c.lineTo(w,y*h);c.stroke()}for(let k=0;k<30;k++){c.fillStyle=q[3];c.beginPath();c.arc((k+.5)*w/30,h*.15,h*.018,0,TA);c.arc((k+.5)*w/30,h*.85,h*.018,0,TA);c.fill()}
 for(let k=0;k<4;k++){const x=(k+.5)*w/4;m(x+h*.012,h*.515,h*.56,q[2]);m(x,h*.5,h*.56,q[3]);c.strokeStyle=q[3];c.lineWidth=h*.022;for(const s of[-1,1]){c.beginPath();c.moveTo(x+s*h*.32,h*.5);c.bezierCurveTo(x+s*h*.40,h*.2,x+s*h*.5,h*.34,x+s*h*.36,h*.46);c.moveTo(x+s*h*.32,h*.5);c.bezierCurveTo(x+s*h*.40,h*.8,x+s*h*.5,h*.66,x+s*h*.36,h*.54);c.stroke()}}
 const X=((t*.35)%1.5-.25)*w,l=c.createLinearGradient(X-h*.35,0,X+h*.35,0);l.addColorStop(0,'#fff0');l.addColorStop(.5,'#ffffffb0');l.addColorStop(1,'#fff0');c.fillStyle=l;c.beginPath();c.moveTo(X-h*.1,0);c.lineTo(X+h*.45,0);c.lineTo(X+h*.1,h);c.lineTo(X-h*.45,h);c.fill();c.restore();return true}
/* n: 1 bis 250 steht, ab 251 bewegt sich */
export function tarn(n,c,w,h,t=0){const i=n-1;if(!TH[i]||!MOT)return false;const ani=bewegt(n);c.save();const o=blatt(c,w,h,i,ani?(t||.001)+(i%9)*.37:0,99);try{ani?CB[(i*7+(i/30|0)*4)%CB.length](o,h):CA[(i*7+(i/36|0)*5)%CA.length](o,h)}finally{c.restore()}return true}


/* Kachel fuer die Waffe: Das Muster liegt kleiner in der Mitte und spiegelt sich nach aussen, so passt das ganze Motiv auf den Lauf. k: Nummer oder Metall */
let KT=null;export function kachel(k,g,w,h,t=0){KT??=document.createElement('canvas');const f=.62,W_=Math.round(w*f),H_=Math.round(h*f);if(KT.width!==W_||KT.height!==H_){KT.width=W_;KT.height=H_}const q=KT.getContext('2d');q.clearRect(0,0,W_,H_);if(!(typeof k==='string'?metall(k,q,W_,H_,t):tarn(k,q,W_,H_,t)))return false;const X=(w-W_)/2,Y=(h-H_)/2;for(const j of[-1,0,1])for(const i of[-1,0,1]){g.save();g.translate(X+i*W_+(i?W_:0),Y+j*H_+(j?H_:0));g.scale(i?-1:1,j?-1:1);g.drawImage(KT,0,0);g.restore()}return true}
