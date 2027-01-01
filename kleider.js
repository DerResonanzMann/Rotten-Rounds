// Neue Kleidung (ab Januar 2027): Namen, Preise und Merkmale. ERZEUGT mit werk2/erzeuge.mjs, nicht von Hand aendern.
// Reihenfolge = Nummer im gespeicherten Aussehen: neue Teile NUR hinten anhaengen, nie loeschen oder umsortieren.
// Zeile: Name deutsch|englisch|Preis (Zahl = Marken, zaehler:n = Herausforderung)|Merkmale
// Merkmale: k Haare und Ohren weg, z auch Gesicht weg, u Haare flach unter dem Hut, a Zusatzteil (Ruecken), p Gepaeck, f flach, o offene Jacke, g Ganzkoerper, h hoher Stiefel, v vorn hoch, w weit offen
const TEXT={haar:`Stoppelschnitt|Stubble cut|0|
Bürstenschnitt|Crew cut|20|
Igelschnitt|Hedgehog cut|50|
Seitenscheitel|Neat side part|55|
Mittelscheitel|Middle part|45|
Topfschnitt|Pudding bowl|40|
Flattop|Flat top|40|
Rekrutenschnitt|Recruit cut|15|
Kurze Fransen|Short fringe|0|
Mikropony|Micro bangs|15|
Schräger Pony|Swept bangs|0|
Vorhangpony|Curtain bangs|50|
Kurze Locken|Short curls|0|
Kleiner Afro|Mini afro|35|
Wellenkappe|Finger waves|0|
Nach hinten gekämmt|Combed back|0|
Nach vorn gekämmt|Combed forward|20|
Mönchskranz|Monk crown|40|
Haarkranz|Halo of hair|30|
Letzte Strähnen|Combover|0|
Schulterlang|Shoulder length|10|
Kinnlanger Bob|Chin bob|0|
Zerzaust|Bed hair|55|
Pagenkopf|Page boy|40|
Lange Matte|Straight mane|45|
Kurzer Zopf|Short braid|0|
Tiefer Pferdeschwanz|Low ponytail|35|
Stummelzopf|Stub tail|40|
Einfacher Dutt|Simple bun|0|
Rattenschwänzchen|Rat tail|40|
Hoher Übergang|High fade|0|
Kreisel|Cowlick swirl|0|
Kurze Twists|Short twists|35|
Flaum|Peach fuzz|10|
Zipfelchen|Single tuft|40|
Nackenlocken|Neck curls|25|
Föhnwelle|Blow wave|50|
Glatte Haube|Sleek cap|50|
Struppi|Scruffy|55|
Langer Nacken|Long nape|30|
Seitlich gelegt|Draped side|45|
Fransenbob|Choppy bob|50|
Offene Wellen|Loose waves|0|
Zwei Zöpfchen|Tiny pigtails|10|
Stirnlocke|Forehead curl|35|
Kurz und kantig|Boxy crop|15|
Lockenkopf|Curly top|10|
Winterfell|Thick mop|20|
Vokuhila kurz|Mullet lite|10|
Scheitelzopf|Crown braid|10|
Halboffen|Half up|25|
Zurückgesteckt|Clipped back|25|
Pudelkrause|Poodle perm|0|
Kleine Stacheln|Baby spikes|5|
Hochgeföhnt|Quiff|55|
Schmaler Iro|Slim mohawk|10|
Zottel|Shaggy|0|
Seidenschal|Silk drop|10|
Ungekämmt|Undone crop|55|
Rasierte Schläfen|Shaved temples|0|
Doppelwirbel|Twin swirls|30|
Pinselhaar|Paintbrush|10|
Rasierte Ringe|Shaved rings|170|
Rasierte Streifen|Racing stripes|130|
Schachbrett|Checker fade|lv:14|
Spiralschnitt|Spiral shave|140|
Strahlenschnitt|Sunburst shave|60|
Netzschnitt|Grid shave|70|
Zackenkante|Jagged edge|130|
Halbe Sache|Half shaved|170|
Rasierter Blitz|Shaved bolt|lv:4|
Rasierter Schädel|Shaved skull|kr_6:10|
Rasierte Fledermaus|Shaved bat|170|
Rasierter Anker|Shaved anchor|kb_3:8|
Rasiertes Herz|Shaved heart|170|
Rasierte Hand|Shaved hand|160|
Rasierte Spinne|Shaved spider|180|
Rasierte Noten|Shaved notes|130|
Rasierter Wolf|Shaved wolf|kk_10:2500|
Rasiertes Auge|Shaved eye|150|
Kleine Dreads|Short locs|180|
Dread-Zopf|Loc ponytail|110|
Perlendreads|Beaded locs|zg_12_zfett:25|
Hochgebundene Dreads|Pineapple locs|120|
Fischgrätenzopf|Fishtail|kb_12:5|
Zwei Flechtzöpfe|Twin plaits|190|
Hoher Kampfzopf|High war braid|170|
Vielzopf|Many braids|lv:40|
Drei Zopfreihen|Triple cornrows|150|
Fünf Zopfreihen|Five cornrows|1m_gran:20|
Mittelzopf|Spine braid|80|
Hoher Pferdeschwanz|High ponytail|spr:150|
Seitenschwanz|Side ponytail|180|
Springbrunnen|Fountain tail|80|
Vier Schwänze|Four tails|mi_zsammel:4|
Lockenschwanz|Curly ponytail|170|
Schneckenhaus|Snail buns|80|
Flechtdutt|Braided bun|verd:80000|
Wilder Dutt|Messy bun|70|
Dutt mit Stäbchen|Chopstick bun|160|
Fünf Knoten|Five knots|80|
Bantuknoten|Bantu knots|180|
Tiefe Zwillingsdutts|Low twin buns|p_kasse:6|
Haarschlaufen|Hair loops|p_glueck:6|
Haar-Schleife|Hair made bow|p_glueck:7|
Bienenkorb|Honey hive|160|
Runder Afro|Round afro|110|
Zwei Afropuffs|Afro puffs|perk:25|
Afro-Iro|Frohawk|140|
Stachelkugel|Spike ball|uk_p_dorn:2000|
Liberty-Stacheln|Liberty spikes|120|
Breiter Iro|Wide mohawk|k_schrot:900|
Welliger Iro|Wavy mohawk|170|
Iro nach vorn|Forward mohawk|p_klinge:8|
Iro mit Matte|Mohawk mane|1m_mk_bass:25|
Drei Büschel|Three tufts|200|
Lockenwickler|Hair rollers|140|
Haarrollen|Victory rolls|190|
Korkenzieher|Long ringlets|140|
Löwenmähne|Lion mane|130|
Ein Auge verdeckt|One eye hidden|180|
Spitzer Pony|Pointed bangs|lv:26|
Asymmetrischer Fall|Slanted fall|190|
Haar mit Klammern|Clipped hair|80|
Blumenmädchen|Flower child|110|
Rückenmark-Iro|Spinehawk|kk_1:9000|
Sägeblatt-Iro|Sawhawk|p_klinge:35|
Stufen-Iro|Stepped mohawk|tuer:100|
Fächer-Iro|Fan mohawk|580|
Kronenstacheln|Crown spikes|pl:2030|
Nieten-Iro|Studhawk|500|
Herz-Afro|Heart afro|400|
Würfel-Afro|Cube afro|kitv:60|
Wolken-Afro|Cloud afro|220|
Turm-Afro|Tower afro|220|
Vulkan-Afro|Crater afro|420|
Welliger Afro|Ribbed afro|260|
Zipfel-Afro|Onion dome|zg_1_zgreif:80|
Doppelglobus|Double globe|mk_schall:450|
Afro mit Kamm|Picked afro|420|
Afro mit Blumen|Garden afro|400|
Ohrwickel mit Stab|Hairpin buns|pl:3045|
Kronendutt|Crowned bun|560|
Sechs Dutts|Six buns|460|
Schädelspangen|Skull clips|240|
Bommelzöpfe|Pompom tails|260|
Schleifenzöpfe|Bow pigtails|perk:90|
Kettenzopf|Chain braid|440|
Dolchzopf|Dagger braid|pl:1015|
Glockenzöpfe|Bell braids|party:75|
Knochenzopf|Bone braid|320|
Wikingerzöpfe|Shieldmaiden|p_wind:18|
Rastavorhang|Loc curtain|340|
Dread-Iro|Lochawk|220|
Mutterndreads|Gear locs|280|
Tolle deluxe|Mega pompadour|340|
Regenwelle|Tidal quiff|260|
Medusenlocken|Corkscrew mane|b_speier:4|
Elektrisiert|Static shock|400|
Gegenwind|Headwind|580|
Seitenwind|Crosswind|220|
Aus dem Wasser|Wet look|300|
Pinselohren|Brush ears|240|
Teufelslocken|Devil lock|kk_5:4000|
Fuchsschwanz|Foxtail|480|
Federschmuckzopf|Feathered braid|240|
Glitzersteine|Rhinestones|560|
Tütensterne|Star sprinkles|300|
Rasierter Drache|Shaved dragon|360|
Rasierter Adler|Shaved eagle|p_kasse:28|
Rasierte Sense|Shaved reaper|kk_8:8000|
Glutspitzen|Ember tips|pl:12015|
Neonspitzen|Neon tips|drop:250|
Leuchtdreads|Glow locs|pl:8010|
LED-Zöpfe|LED braids|p_strobe:55|
Lampionhaar|Twinkle bob|pu_tempo:30|
Neon-Iro|Neon mohawk|kk_6:18000|
Säure-Iro|Acid mohawk|g_zspuck:800|
Blutiger Skalp|Bloody scalp|g_zfett:350|
Schrauben im Kopf|Bolts and stitches|rett:100|
Haarwald|Forest hair|kk_8:18000|
Korallenriff|Coral reef|1m_mk_schlund:120|
Vogelnesthaar|Nested hair|zg_10_zfett:450|
Schlangennest|Snake nest|pl:11000|
Tentakelhaar|Tentacle hair|1700|
Dornenkönigin|Bramble queen|pl:5020|
Kristallwuchs|Crystal growth|1200|
Eiszapfenhaar|Icicle hair|kk_9:18000|
Kompassnadel|Compass spikes|makel:90|
Stern-Afro|Star afro|pl:6035|
Discokugel-Afro|Mirrorball afro|kb_0:55|
Bienenschwarm|Buzzing hive|1m_mk_seuche:120|
Turmfrisur Schiff|Ship in curls|2000|
Weihnachtsbaum|Tree of hair|pl:9025|
Kabelsalat|Cable dreads|1m_uk_c_drohne:60|
Zahnradzopf|Clockwork braid|1m_over:9|
Katanaknoten|Blade bun|1400|
Partykopf|Birthday hair|mi_zboeller:20|
Schädelnest|Skull nest|kk_6:15000|
Regenbogenbommel|Rainbow poms|pl:7050|
Pegelkopf|Equalizer hair|pl:4005|
Hexenzopf|Witch braid|p_glueck:55|
Geisterhaar|Phantom hair|1800|
Zeitreisender|Timewarp quiff|kitv:130|
Goldfäden|Gold strands|p_kasse:35|
Raketenstart|Launch pad hair|1m_mk_plasma:120|
Vampirfürstin|Vampire countess|nahk:4000|
Funkenflug|Sparkler hair|pl:10040|
Spinnenbeinhaar|Spider legs hair|mk_streu:900|
Feuermähne|Mane of fire|pl:24030|
Flammen-Iro|Flame mohawk|p_tonic:150|
Eis-Iro|Glacier mohawk|mk_hagel:2200|
Blitz-Iro|Thunderhawk|pl:19010|
Laser-Iro|Laserhawk|pl:13030|
Plasmadreads|Plasma locs|pl:14045|
Neon-Medusa|Neon medusa|zg_1_zkrabb:2000|
Leuchttentakel|Biolume tentacles|zg_12_zgreif:550|
Galaxie-Afro|Galaxy afro|pl:22000|
Lava-Afro|Magma afro|pl:15005|
Reaktorzöpfe|Reactor braids|1m_gran:120|
Diamantkrone|Diamond updo|pl:17035|
Phönixmähne|Phoenix mane|pl:21040|
Neonvorhang|Fibre optic hair|pl:16020|
Totenkönigin|Queen of the dead|kr_8:27|
Blutroter Mond|Crimson moon buns|pl:23015|
Sägen-Iro|Buzzsaw mohawk|p_klinge:90|
Drachenkamm|Dragon crest|pl:20025|
Sonnenbrand|Solar flare hair|1m_nukk:110|
Zorn der Medusa|Wrath of medusa|pl:28035|
Ewiger Winter|Eternal winter|pl:29050|
Gewitterzorn|Wrath of storms|kk_3:120000|
Schwarze Sonne|Black sun afro|pl:26005|
Skelettkönigin|Bone sovereign|zg_4_zpanzer:1500|
Kraken-Kaiserin|Kraken empress|g_zgreif:1500|
Glitch-Gott|Glitch deity|pl:25045|
Phönixkaiser|Phoenix emperor|pl:27020|
Disco-Inferno|Disco inferno|kk_0:150000|
Reaktorschmelze|Meltdown mohawk|1m_mk_gas:400|
Sternengeborene|Starborn|pl:30010|
Rasierter Kürbis|Shaved pumpkin|zg_8_zschrei:100|
Rasiertes Radar|Shaved crosshair|weit:450|
Rasierter Kraken|Shaved octopus|560|
Rasierte Pupille|Shaved pupil|100|
Rasierte Patronen|Shaved bullets|120|
Zickzackscheitel|Zigzag part|30|
Lange Seite|Long on one side|140|
Doppelter Boden|Undercut mane|200|
Rückwärts-Iro|Reverse mohawk|140|
Flügelhaar|Winged flicks|80|
Kugelzöpfe|Bubble ponytails|party:30|
Gelockter Iro|Curly mohawk|160|
Knotenreihe|Knot ridge|200|
Pyramiden-Afro|Pyramid afro|ghalle:4|
Breitwand-Afro|Widescreen afro|g_zschrei:150|
Hörnchenhaar|Hair horns|kr_9:15|
Hahnenkamm|Rooster comb|hund5:15|
Seerosenkopf|Water lily|zg_10_zfett:280|
Laborunfall|Lab accident|b_speier:18|
Kronprinz|Neon prince|pl:18050|`,
top:`Ärmelloses|Sleeveless tee|0|
Muskelshirt|Cut-off tee|35|
Dreiviertelarm|Three-quarter tee|10|
Longsleeve|Long sleeve|30|
V-Ausschnitt|V-neck tee|0|
Raglanshirt|Raglan tee|0|
Raglan lang|Long raglan|30|
Zweifarbenshirt|Two-tone tee|0|
Rot trifft Schwarz|Split tee|35|
Brusttasche|Pocket tee|0|
Kontrastkragen|Ringer tee|55|
Schmale Ringel|Thin stripe tee|50|
Breite Ringel|Rugby stripes|25|
Brustring|Chest stripe|55|
Drei Bruststreifen|Triple chest stripes|20|
Nadelstreif-Tee|Pinstripe tee|10|
Längsstreifen|Vertical stripes|50|
Tupfenshirt|Dotted tee|45|
Stehkragen|Mock neck|35|
Rollkragen grob|Chunky turtleneck|55|
Zopfpullover|Cable knit|20|
Feinstrick|Fine knit|5|
Kastenshirt|Boxy tee|15|
Überlanges Shirt|Longline tee|20|
Bauchfrei|Cropped tee|5|
Kurzer Hoodie|Cropped hoodie|20|
Ärmelloser Hoodie|Sleeveless hoodie|60|
Trägerhemd geringelt|Striped tank|0|
Unterhemd|Plain undershirt|20|
Basketballtrikot|Hoops jersey|5|
Torwarttrikot|Keeper jersey|55|
Fußballtrikot|Striker jersey|45|
Laufshirt|Runner tee|45|
Poloshirt|Polo|25|
Kurzarmhemd|Short sleeve shirt|55|
Holzfällerhemd|Lumber shirt|50|
Kariertes Kurzarm|Checked shirt|45|
Jeanshemd|Denim shirt|20|
Leinenhemd|Linen shirt|10|
Weste aus Wolle|Knit vest|60|
Steppweste|Quilted vest|0|
Fleecejacke|Fleece jacket|35|
Aufwärmjacke|Warm-up jacket|55|
Windjacke|Windbreaker|45|
Arbeitsjacke|Work jacket|45|o
Blazer hell|Light blazer|50|o
Kittel kurz|Lab smock|50|
Kochjacke|Chef jacket|60|
Schlafanzugoberteil|Pyjama top|5|
Fischernetzhemd|Fishnet tee|30|
Latzshirt|Bib tee|55|
Kordhemd|Corduroy shirt|45|
Bandanahemd|Paisley shirt|30|
Sweater mit Dreieck|Vintage sweater|10|
Schulterfrei|Off-shoulder top|50|
Eine Schulter|One-shoulder top|40|
Kalte Schulter|Cold shoulder|0|
Einarmig|One-sleeved tee|35|
Wolfsshirt|Wolf tee|kk_10:3000|
Rabenshirt|Raven tee|130|
Skorpionshirt|Scorpion tee|130|
Quallenshirt|Jellyfish tee|kb_12:7|
Palmenshirt|Palm tee|90|
Vulkanshirt|Volcano tee|80|
Gehirnshirt|Brain tee|110|
Lungenshirt|Lungs tee|p_tonic:10|
Pilotenshirt|Chopper tee|130|
Granatenshirt|Flashbang tee|90|
Pflanzenfresser|Carnivore plant tee|70|
Tauchershirt|Diver tee|190|
Kopfhörershirt|Headphone tee|80|
Joystickshirt|Joystick tee|160|
Robotershirt|Robot tee|100|
Pistolenshirt|Crossed guns tee|120|
Schlangenshirt lang|Cobra longsleeve|zg_10_zspuck:90|
Fledermaus-Hoodie|Bat hoodie|170|
Totenkopf-Hoodie|Skull hoodie|kk_6:2200|
Anker-Hoodie|Anchor hoodie|140|
Biogefahr-Hoodie|Biohazard hoodie|b_giftbauch:3|
Strahlen-Hoodie|Fallout hoodie|lv:27|
Fadenkreuz-Top|Crosshair tank|180|
Flammen-Top|Campfire tank|190|
Schlafmangel|Need sleep tee|party:20|
Teamzombie|Team Zombie tee|150|
Kein Signal|No signal tee|150|
Lauf einfach|Just run tee|200|
Runde eins|Round one tee|160|
Personal|Staff tee|kk_0:3000|
Mechaniker-Hoodie|Mechanic hoodie|120|
Überlebender|Survivor hoodie|130|
Bassgesicht|Bass face top|lv:15|
Letzter Mensch|Last human tee|kk_8:3000|
Zu laut|Too loud longsleeve|170|
Nicht beißen|Do not bite|1m_nahk:40|
Wüstentarn|Desert camo tee|150|
Nachttarn|Night camo top|150|
Pixeltarn|Digital camo tee|170|
Splittertarn|Splinter camo shirt|100|
Schachbrettpulli|Checker sweater|kitv:25|
Argyle|Argyle sweater|120|
Schottenhemd|Tartan shirt|190|
Leopardenpulli|Leopard sweater|hund5:6|
Zebratop|Zebra tank|lv:41|
Giraffenshirt|Giraffe tee|140|
Kuhflecken|Cow print hoodie|zg_7_zspuck:120|
Schlangenhaut|Snakeskin shirt|130|
Schuppenshirt|Scale tee|zg_12_zkrabb:120|
Ziegelwand|Brick wall tee|180|
Bienenwabe|Honeycomb tee|170|
Zickzackpulli|Zigzag sweater|70|
Wellenshirt|Surf wave tee|90|
Sternchenhemd|Star shirt|130|
Rosenhemd|Rose print shirt|180|
Palmenhemd|Palm shirt|70|
Schädelhawaii|Skull Hawaiian|150|
Quietschbunt|Paint splatter tee|mission:15|
Farbblöcke|Colour block top|150|
Batik pastell|Pastel tie-dye|150|
Batik ringe|Bullseye tie-dye|kk_0:2000|
Halbton|Halftone tee|120|
Schmutzshirt|Muddy tee|110|
Blutshirt|Blood splatter tee|100|
Ölfleckhemd|Oil stain overall|100|
Zerrissenes Shirt|Ripped tee|1m_messer:15|
Netzrücken|Cage back tank|170|
Lederweste|Leather vest|lv:5|o
Jeansweste|Denim vest|nahk:300|o
Baseballjacke|Varsity red|140|o
Regenjacke|Raincoat|200|
Parka|Parka|mk_eis:350|o
Cape-Hemd|Poet shirt|mk_hirn:280|
Rüschenhemd|Ruffle shirt|110|
Glockenärmel|Bell sleeve top|140|
Puffärmel|Puff sleeve top|100|
Schößchen|Peplum top|k_pistole:800|
Hosenträger|Suspender shirt|90|
Krawattenhemd|Shirt and tie|170|
Schalkragenpulli|Scarf sweater|360|
Nietenweste|Studded vest|580|o
Kettenweste|Chain vest|460|o
Fransenjacke|Fringe jacket|kk_10:7000|o
Patchjacke|Patch jacket|k_schrot:3500|o
Bikerjacke Totenkopf|Skull rider jacket|kr_6:15|o
Pilotenjacke|Flight jacket|zg_11_zschrei:65|o
Militärmantel|Officer tunic|kr_2:15|
Gardeuniform|Parade tunic|geldm:30000|
Matrosenbluse|Sailor blouse|zg_12_zfett:150|
Sträflingshemd|Convict stripes|pl:2035|
Gefängnisorange|Inmate top|kb_5:20|
Warnjacke|Hi-vis jacket|nukk:80|
Feuerwehrjacke|Firefighter coat|220|
Imkeranzug|Beekeeper top|zg_10_zkrabb:400|
Arztkittel lang|Trauma doctor coat|300|
Pestmantel|Plague coat|g_zspuck:280|
Karatejacke|Dojo jacket|nahk:800|
Ninjaoberteil|Ninja top|k_pistole:5000|
Boxermantel|Fight robe|1m_bodenk:6|
Smokingshirt|Tuxedo tee|280|
Clownshemd|Clown top|kk_0:7500|
Harlekin|Harlequin top|mi_zboeller:8|
Vampirhemd|Vampire shirt|560|
Dampfkorsett|Steam corset|pl:1020|
Schnürtop|Laced top|pl:3050|
Brustharnisch Leder|Leather harness|1m_mk_kult:60|
Munitionsweste|Ammo cross|200|
Plattenträger|Plate carrier|320|
Reporterweste|Press vest|kk_9:10000|
Kopfgeldweste|Bounty vest|pk_pistole:220|o
Galaxiepulli|Nebula sweater|1m_mk_loch:60|
Lavapulli|Lava sweater|320|
Marmorhemd|Marble shirt|540|
Goldmarmor|Gold marble tee|540|
Tigerhoodie Neon|Neon tiger hoodie|340|
Flammenhemd|Flame shirt|340|
Eisflammen|Ice flame hoodie|320|
Skelettpulli|Skeleton sweater|1m_g_zpanzer:12|
Spinnennetzpulli|Web sweater|b_mutter:3|
Platinenshirt|Circuit tee|mi_zrepa:5|
Glitchshirt|Glitch tee|p_echo:25|
Bildstörung|Static hoodie|modk:750|
Comicshirt|Comic tee|mission:35|
Graffitihoodie|Graffiti hoodie|220|
Zeitungshemd|Newsprint shirt|kk_3:4500|
Flickenpulli|Patchwork sweater|240|
Zombiekostüm|Fresh corpse top|220|
Schuppenpanzer|Scale mail|1m_mk_streu:60|
Kettenhemd|Chainmail shirt|220|
Gambeson|Gambeson|380|
Neonstreifenshirt|Neon trim tee|pl:11005|
Lichterkreuz|Glow harness|1150|
Leuchtrippen-Shirt|Neon ribcage|1350|
Pulsshirt|Pulse line tee|p_strobe:60|
Pegelhoodie|Equalizer hoodie|g_zschrei:180|
Laserpunkthemd|Laser grid shirt|pl:10045|
Leuchtschaltkreis|Live circuit hoodie|pl:6040|
Codepulli|Code rain sweater|turm:2500|
Glühende Risse|Glowing cracks top|1m_gran:70|
Schleimlauf|Slime drip hoodie|zg_1_zspuck:550|
Farblauf|Paint drip hoodie|pl:5025|
Goldschmelze|Melting gold tee|geldm:60000|
Paillettentop|Sequin top|pl:7000|
Discopanzer|Mirror mosaic jacket|perk:150|o
Silberfolie|Foil puffer|1m_mk_loch:120|
Neonpuffer|Neon puffer|km_i:1|
Stachelschultern|Spiked jacket|messer:1500|o
Schädelschultern|Skull pauldron coat|1m_instk:100|
Knochenrüstung|Bone armour|1300|
Ritterplatte|Knight plate|pl:8015|
Samuraipanzer|Lacquer war plate|km_n:1|
Exoskelett|Exo frame|over:80|
Sprengmeister|Demolition vest|1750|
Dornenkorsett|Thorn corset|zg_10_zgreif:120|
Tentakelpulli|Tentacle sweater|pl:4010|
Augenpulli|Watching sweater|1100|
Operationskittel|Mad surgeon gown|p_tonic:40|
Gefechtsjacke|Warlord coat|pl:12020|
Feenflügelshirt|Moth queen top|pl:9030|
Federmantel|Raven feather coat|1300|
Strahlenanzug|Reactor suit top|950|
Taucheranzug|Deep dive suit|kb_12:35|
Kosmonautenjacke|Orbital suit top|1150|
Zirkusdompteur|Lion tamer coat|perk:120|
Feuerlederjacke|Inferno jacket|kk_5:40000|o
Eiskönigsrobe|Frost king robe|zg_12_zschrei:650|
Drachenpanzer|Dragon plate|b_speier:40|
Laserharnisch|Laser plate armour|pl:15010|
Plasmahoodie|Plasma core hoodie|pl:16025|
Neonsamurai|Neon samurai|perk:350|
Goldpaillettenmantel|Golden showman coat|pl:22005|
Höllenpriester|Hell priest robe|pl:19015|
Totenkönigsmantel|Lich mantle|kb_8:100|
Kristallrüstung|Crystal armour|pl:23020|
Blitzjacke|Thunderstruck jacket|strom:60|o
Spinnenköniginkleid|Spider queen gown|pl:24035|
Reaktorkernweste|Reactor core vest|pl:17040|
Kabelbaum|Overload rig|pl:20030|
Discokönig|Disco king suit|pl:21045|o
Kraken-Umarmung|Kraken embrace|pl:14050|
Gottkaiser-Tunika|Sun priest tunic|1m_nukk:70|
Rabenfürst|Raven prince coat|pl:13035|
Kampfmaschine|Mech torso|pl:18000|
Phönixgewand|Phoenix raiment|pl:28040|
Titanenpanzer|Titan warplate|pl:27025|
Leerenkönig|Void king regalia|spr:8000|
Eiszeit-Titan|Glacier titan armour|mi_zhalten:150|
Dämonenlord|Demon lord plate|pl:30015|
Neon-Gottheit|Neon deity armour|kk_6:120000|
Donnergott-Harnisch|Storm god harness|pl:29000|
Kraken-Monarch|Kraken monarch robe|zg_12_zgreif:1200|
Schädelthron-Panzer|Skull throne plate|pl:26010|
Seuchenherrscher|Plague sovereign|g_zspuck:5500|
Weltmeister-Robe|Undefeated robe|uk_p_kasse:70000|
Maschinengott-Hülle|Machine god shell|pl:25050|
Schöpferharnisch|Creator harness|macher:1|`,
hose:`Dreiviertelhose|Three-quarter pants|0|
Knielange Jeans|Knee-length jeans|50|
Kurze Jogger|Jogger shorts|50|
Knappe Shorts|Micro shorts|15|
Radlerhose|Bike shorts|10|
Boxershorts|Boxer shorts|35|
Badeshorts|Swim shorts|45|
Schlichte Leggings|Plain leggings|10|
Capri-Leggings|Capri leggings|45|
Leinenhose|Linen trousers|35|
Hochwasserhose|High-water pants|25|
Kordhose|Corduroys|0|
Nadelstreifenhose|Pinstripe trousers|25|
Kleinkarierte Hose|Checked trousers|25|
Schottenhose|Tartan trousers|20|
Pyjamahose|Pyjama pants|40|
Sternenpyjama|Starry pyjamas|55|
Trainingshose|Track pants|35|
Zweistreifenhose|Twin stripe pants|45|
Knopfleistenhose|Side snap pants|50|
Laufshorts|Running shorts|15|
Karoshorts|Checked shorts|50|
Streifenshorts|Striped shorts|15|
Cargoshorts|Cargo shorts|15|
Angelhose|Fishing pants|35|
Malerhose|Painter pants|30|
Arbeitshose|Work trousers|30|
Kochhose|Chef pants|40|
Pflegerhose|Scrub pants|5|
Judohose|Judo pants|35|
Weite Stoffhose|Wide leg trousers|10|
Röhrenjeans schwarz|Black drainpipes|0|
Umgeschlagene Jeans|Cuffed jeans|20|
Zweifarbenhose|Two-tone pants|15|
Farbblockhose|Colour block pants|25|
Dip-Dye-Hose|Dip-dye pants|10|
Ringelleggings|Striped leggings|50|
Punkteleggings|Polka leggings|35|
Steppröhre|Quilted trousers|30|
Skihose|Ski pants|45|
Regenhose|Rain pants|50|
Strickhose|Knit leggings|25|
Lange Unterhose|Long johns|45|
Reithose|Riding breeches|15|
Pumphose|Bloomers|40|
Wickelhose|Wrap pants|10|
Tennisrock|Tennis skirt|45|
Kurzer Jeansrock|Short denim skirt|50|
Faltenrock|Pleated skirt|50|
Langer Rock|Maxi skirt|55|
Lagenrock|Tiered skirt|35|
Skaterrock|Skater skirt|0|
Kontrasttaschen|Contrast pockets|0|
Gummizughose|Drawstring pants|40|
Schlag aus Cord|Cord flares|20|
Flicken am Knie|Knee patch jeans|55|
Bandanahose|Bandana pants|5|
Vichyhose|Gingham pants|40|
Seitenschlitzhose|Side slit pants|20|
Kellnerhose|Waiter trousers|10|
Tarnshorts|Camo shorts|55|
Wüstentarnhose|Desert camo pants|pk_sturm:65|
Nachttarnhose|Night camo pants|70|
Schneetarnhose|Whiteout camo pants|140|
Pixeltarnhose|Digital camo pants|180|
Splittertarnhose|Splinter camo pants|kk_2:2500|
Tarnleggings pink|Pink camo leggings|130|
Leopardenleggings|Leopard leggings|110|
Zebrahose|Zebra pants|130|
Tigerleggings|Tiger leggings|120|
Giraffenhose|Giraffe pants|hund5:4|
Kuhhose|Cow print pants|lv:28|
Schlangenhose|Snakeskin pants|60|
Fischschuppen|Fish scale leggings|70|
Schachbretthose|Chessboard pants|modk:450|
Rautenhose|Diamond check pants|90|
Zickzackhose|Zigzag pants|60|
Wellenhose|Wave pants|190|
Batikhose|Tie-dye pants|180|
Farbspritzer|Splatter jeans|drop:50|
Ziegelhose|Brick pants|lv:6|
Wabenleggings|Honeycomb leggings|1m_mk_seuche:25|
Mosaikhose|Pixel mosaic pants|150|
Schlammhose|Mud-caked jeans|kk_5:2800|
Blutige Jeans|Bloody jeans|messer:150|
Blutige Pflegerhose|Bloody scrubs|1m_rett:2|
Ölige Werkhose|Greasy work pants|90|
Flickenjeans|Patched jeans|70|
Rosenhose|Rose print pants|90|
Schädelmusterhose|Skull print pants|lv:42|
Blitzmusterhose|Bolt print pants|120|
Herzchenshorts|Heart boxers|130|
Fledermaushose|Bat print pants|140|
Augenleggings|Eye print leggings|150|
Würfelhose|Dice print pants|130|
Notenhose|Note print pants|180|
Ankershorts|Anchor print shorts|140|
Drachenbein|Dragon leg pants|bossr:2|
Skorpionbein|Scorpion leg jeans|70|
Totenkopfknie|Skull knee pants|140|
Lauf-Schriftzug|Run lettering pants|90|
Popo-Schriftzug|Too late sweats|170|
Bissfest|Bite-proof pants|nahk:500|
Strahlenbein|Radiation leg pants|80|
Fischgrätbein|Fishbone jeans|100|
Zerrissene Knie|Ripped knee jeans|kk_7:3500|
Komplett zerfetzt|Shredded jeans|90|
Zackenshorts|Castaway shorts|zg_12_zfett:70|
Zerfetzte Shorts|Tattered shorts|rundk:40|
Einbeinig|One-leg jeans|lv:16|
Schräge Shorts|Slanted shorts|190|
Netzstrumpfhose|Fishnet over shorts|kk_7:2500|
Overknee-Look|Over-knee stockings|110|
Ringelstrümpfe|Striped stockings|1m_g_zfett:4|
Lederröhre geschnürt|Laced leather pants|kr_5:10|
Westernhose|Western chaps|kk_10:1200|
Halbe Hose|Half pants|p_echo:12|
Beintaschen|Thigh pouch pants|70|
Oberschenkelgurte|Thigh strap pants|100|
Knieschoner|Knee pad pants|mi_zrepa:4|
Skateschoner|Skate pad shorts|meter:20000|
Rüschenrock|Ruffle skirt|80|
Zackenrock|Zigzag hem skirt|serie:55|
Schrägrock|Wrap skirt|70|
Schottenrock Karo|Two-tone kilt|160|
Bastrock|Straw skirt|90|
Gefiederter Rock|Plumed skirt|80|
Rock über Hose|Skirt over pants|120|
Bauchtanzhose|Belly dance pants|mk_hirn:300|
Fransenhose|Fringe pants|130|
Gamaschenhose|Gaiter pants|190|
Verbundene Beine|Bandaged legs|uk_c_heil:200|
Flammenjeans|Flame jeans|mi_zlauf:8|
Eisflammenhose|Ice flame pants|240|
Skelettleggings|Skeleton leggings|200|
Galaxieleggings|Galaxy leggings|540|
Marmorleggings|Marble leggings|uk_c_zeit:400|
Goldaderhose|Gold vein trousers|240|
Platinenhose|Circuit pants|over:65|
Glitchhose|Glitch pants|1m_modk:100|
Codehose|Code pants|520|
Comichose|Comic print pants|480|
Zeitungshose|Newsprint pants|pu_bombe:20|
Graffitijeans|Graffiti jeans|karten:6|
Patchworkhose|Scrap quilt pants|pl:2040|
Harlekinhose|Jester pants|500|
Clownhose|Big top pants|pl:3000|
Sträflingshose|Convict pants|einraum:10|
Gefängnishose|Inmate pants|480|
Warnschutzhose|Roadwork pants|240|
Feuerwehrhose|Firefighter pants|600|
Spinnennetzhose|Web leggings|kk_8:6500|
Zombiebeine|Corpse legs|rundk:60|
Kettenhose|Chainmail leggings|440|
Schuppenhose|Scale mail pants|540|
Neongitterhose|Grid runner pants|600|
Beinkette|Chained jeans|460|
Reißverschlusshose|Zipper pants|k_schrot:4500|
Nietenjeans|Studded jeans|kk_7:5500|
Stachelknie|Spiked knee pants|zg_12_zschrei:100|
Marschhose Gala|Parade trousers|1m_mission:3|
Pilotenhose|Flight pants|260|
Taucherhose|Wetsuit legs|1m_mk_schlund:60|
Kletterhose|Climbing pants|kr_8:15|
Klempnerhose|Pipe fitter pants|500|
Patronengurthose|Ammo strap pants|pl:1025|
Medikamentenhose|First aid pants|pu_herz:20|
Wikingerhose|Raider fur legs|440|
Tempelrock|Temple kilt|440|
Netzrock|Layered punk skirt|460|
Cyberrock|Cyber skirt|perk:55|
Rockersaum|Rider kilt|440|
Discoschlag|Disco flares|400|
Schlag mit Flammen|Hot rod flares|1m_mk_feuer:60|
Blumenschlag|Flower power flares|460|
Zipfelhose|Wizard trousers|1m_mk_hirn:60|
Schnallenhose|Buckled pants|mk_kult:550|
Angriffshose|Assault pants|pk_mg:120|
Sumpfhose|Swamp waders|280|
Federleichte|Winged trousers|240|
Spielkartenhose|Card shark pants|320|
Kugelsichere Hose|Ballistic pants|380|
Imkerhose|Beekeeper pants|b_mutter:7|
Holzfällerhose|Lumberjack pants|mk_blut:900|
Neonnahthose|Neon seam pants|kr_6:20|
Neonringhose|Glow ring pants|perk:220|
Leuchtknochenhose|Neon bone pants|pl:7005|
Pulshose|Pulse line pants|uk_p_strobe:6000|
Laserhose|Laser grid pants|tbau:120|
Lavahose|Magma pants|pl:9035|
Glutrissjeans|Ember crack jeans|pl:10050|
Leuchtplatinenhose|Live wire pants|1600|
Schleimhose|Slime drip pants|950|
Goldlaufhose|Molten gold pants|verd:800000|
Paillettenhose|Sequin pants|kk_0:15000|
Spiegelschlag|Mirror tile flares|1250|
Folienhose|Foil puffer pants|kk_6:10000|
Ritterbeine|Knight greaves|g_zpanzer:650|
Samuraihose|Lacquer war skirt|1300|
Knochenschienen|Bone shin guards|1m_g_zpanzer:20|
Exobeine|Exo leg frame|pl:5030|
Hydraulikbeine|Hydraulic legs|pl:8020|
Dornenrankenhose|Bramble pants|950|
Tentakelhose|Tentacle grip pants|kk_12:15000|
Augenhose|Watching pants|pl:6045|
Schädelgurthose|Skull strap pants|zk:28000|
Granatengürtelbeine|Grenadier pants|mi_kkette:10|
Reaktorhose|Reactor pants|mk_blitz:1200|
Kosmonautenhose|Orbital suit pants|k_spezial:12000|
Arztkoffer am Bein|Field surgeon pants|rett:60|
Piratenhose|Corsair breeches|kr_12:20|
Feuervogelrock|Firebird skirt|pl:12025|
Eisrock|Frozen hem skirt|1m_uk_c_frost:60|
Uhrwerkhose|Clockwork pants|tbau:100|
Käfigrock|Cage skirt|kettk:300|
Blitzableiterhose|Lightning rod pants|1300|
Stacheldrahtbeine|Barbed wire pants|kr_7:20|
Handschellenhose|Shackled pants|kk_5:12000|
Bassboxenbeine|Subwoofer pants|p_tasche:50|
Pilzwaldhose|Mushroom grove pants|kr_8:20|
Schlangenbeine|Coiled snake pants|pl:11010|
Geisterschweif|Ghost veil skirt|dunkk:750|
Karussellrock|Carousel skirt|party:250|
Zeltplanenrock|Storm sail skirt|pl:4015|
Giftmischerhose|Alchemist pants|zg_9_zschrei:280|
Kojotenfellhose|Beast fur pants|b_springer:18|
Drachenschuppenbeine|Dragonscale greaves|pl:24040|
Infernohose|Inferno pants|mk_feuer:2800|
Frostgott-Beine|Frost lord greaves|pl:23025|
Plasmabeine|Plasma vein pants|pl:22010|
Neonsamuraihose|Neon ronin hakama|pl:19020|
Goldpanzerhose|Golden greaves|pl:20035|
Lichknochenrock|Lich bone skirt|pl:14000|
Kristallbeine|Crystal cluster legs|pl:13040|
Krakenumklammerung|Kraken clutch|pl:21050|
Reaktorkernbeine|Meltdown legs|nukk:800|
Donnerbeine|Thunder legs|uk_p_strobe:28000|
Discokugelhose|Mirrorball bells|km_a:2|
Mechabeine|Mech legs|pl:17045|
Spinnenbeinrock|Spider leg skirt|kk_8:50000|
Rosenkönigin|Rose queen skirt|pl:16030|
Höllenritterbeine|Hell knight legs|pl:18005|
Laserkäfighose|Laser cage pants|pl:15015|
Sonnenpriesterrock|Sun priest skirt|nukk:700|
Phönixbeine|Phoenix greaves|pl:25000|
Titanenbeine|Titan legplates|pl:26015|
Leerenbeine|Void walker legs|zg_3_zknall:6000|
Gletscherbeine|Glacier giant legs|pl:27030|
Dämonenbeine|Demon lord legs|1m_g_zknall:90|
Neongottbeine|Neon deity legs|p_mate:250|
Donnergottbeine|Storm god legs|strom:120|
Kraken-Thronrock|Kraken throne skirt|pl:28045|
Schädelkönigbeine|Skull king legs|pl:30020|
Seuchenfürstbeine|Plague lord legs|pl:29005|
Maschinengott-Beine|Machine god legs|tbau:550|
Goldener Champion|Golden champion legs|uk_p_kasse:45000|
Schöpferbeine|Creator greaves|macher:1|`,
guertel:`Schlichter Riemen|Plain strap|40|
Brauner Riemen|Brown strap|30|
Breiter Riemen|Wide strap|0|
Weißer Riemen|White belt|10|
Lackgürtel|Patent belt|45|
Ringgürtel|Ring belt|10|
Doppelringgürtel|Double ring belt|45|
Klickverschluss|Clip belt|25|
Stoffgürtel|Fabric belt|60|
Streifengürtel|Striped belt|10|
Regenbogengurt|Colour band belt|30|
Flechtgürtel|Braided belt|30|
Zweifarbiger Zopf|Two-tone braid|30|
Hanfstrick|Hemp cord belt|55|
Doppelter Strick|Double rope belt|40|
Bademantelgürtel|Robe tie|50|
Schärpe|Sash|25|
Bauchbinde|Cummerbund|15|
Bandana am Bund|Tied bandana|15|
Hosenträgerbund|Button waistband|55|
Dünner Doppelgurt|Skinny double belt|40|
Elastikband|Elastic belt|60|
Jutegurt|Jute belt|55|
Kletterseil|Climbing rope|40|
Ankertau|Mooring line|15|
Kofferriemen|Luggage strap|35|
Klebeband|Duct tape belt|30|
Absperrband|Barrier tape|25|
Schlauchgürtel|Bike tube belt|5|
Ovale Schnalle|Oval buckle|50|
Runde Schnalle|Round buckle|0|
Holzschnalle|Wooden buckle|20|
Sternschnalle|Star buckle|50|
Herzschnalle|Heart buckle|5|
Kieselgürtel|Pebble belt|45|
Kordel mit Bommeln|Pompom cord|15|
Eine Tasche|Single pouch belt|0|
Schlüsselkette|Key chain belt|15|
Handtuch am Bund|Towel tuck|0|
Bürogürtel|Office belt|15|
Lappen am Bund|Rag belt|20|
Knotengürtel|Knotted belt|20|
Laufnummernband|Race number belt|50|
Geschenkband|Gift ribbon|20|
Krawattengürtel|Necktie belt|30|
Kalebasse|Water gourd|10|
Murmelbeutel|Marble bag|45|
Topflappen|Oven mitts|40|
Karabiner|Carabiner belt|45|
Bauchtasche|Belly bag|0|
Kellnerschürze|Waiter apron|15|
Halbe Schürze|Short apron|5|
Zwei Taschen|Twin pouches|30|
Rollmaßband|Tape measure belt|10|
Gummienten-Band|Duckie belt|15|
Nietenreihe|Single stud row|90|
Pyramidennieten|Pyramid studs|60|
Ösengürtel|Eyelet belt|170|
Sternengürtel|Star stud belt|spr:250|
Herzchengürtel|Little hearts belt|120|
Glöckchengürtel|Jingle belt|70|
Schellenkranz|Bell chain|mk_bass:120|
Kettengurt doppelt|Draped chain belt|150|
Goldkettengurt|Gold chain belt|zg_1_zknall:80|
Dreifachkettengurt|Triple chain belt|110|
Kupferplatten|Copper plate belt|60|
Stahlplatten|Steel plate belt|170|
Knochenschnalle|Bone buckle|140|
Schädelschnalle|Skull buckle|80|
Adlerschnalle|Eagle buckle|120|
Wolfsschnalle|Wolf buckle|mi_zjagd:2|
Schlangenschnalle|Snake buckle|180|
Spinnenschnalle|Spider buckle|170|
Fledermausschnalle|Bat buckle|140|
Blitzschnalle|Bolt buckle|kk_3:2500|
Ankerschnalle|Anchor buckle|150|
Drachenschnalle|Dragon buckle|120|
Löwenschnalle|Lion buckle|130|
Zahnradschnalle|Gear buckle|100|
Kassettenschnalle|Cassette buckle|1m_mk_schall:25|
Würfelschnalle|Dice buckle|200|
Revolverschnalle|Revolver buckle|180|
Ghettoschnalle|Money buckle|190|
Totenhandschnalle|Undead hand buckle|zk:2800|
Pilzgürtel|Mushroom belt|kr_8:10|
Efeugürtel|Ivy belt|130|
Bananengürtel|Banana belt|b_giftbauch:2|
Muschelgürtel|Shell belt|200|
Seesternkette|Starfish belt|190|
Korkenband|Cork belt|180|
Dosenhalter|Drink holster|130|
Grillgürtel|Barbecue belt|130|
Friseurgürtel|Stylist belt|1m_drop:5|
Malergürtel|Artist belt|zg_3_zkrabb:200|
Arzttasche|Medic pouch|p_tonic:12|
Spritzengurt|Syringe belt|kk_1:3000|
Wurfmesser|Throwing knives|90|
Kurzschwert|Short sword belt|60|
Doppeldolch|Twin dagger belt|lv:29|
Handbeil|Hatchet belt|kk_10:2000|
Hammerhalter|Hammer loop|100|
Zwei Holster|Twin holsters|70|
Schwarzes Holster|Black holster|110|
Magazingurt|Mag pouches|120|
Handschellengurt|Cuff belt|lv:7|
Taschenlampengurt|Torch belt|80|
Würfelbeutel|Gamer belt|70|
Katzengürtel|Bell and paws|b_springer:2|
Mieder schmal|Laced waist|lv:17|
Ledermieder|Leather cincher|160|
Klangschalen|Tambourine belt|90|
Tannenzweige|Pine sprigs|160|
Stachelkranz|Spike crown belt|1m_nahk:80|
Doppelte Stacheln|Double row spikes|p_klinge:20|
Schrotgurt|Shotgun shell belt|pu_muni:12|
Raketengurt|Rocket belt|380|
Granatwerfergurt|Grenadier belt|300|
Rauchtöpfe|Smoke canisters|zg_3_zknall:300|
Molotowgurt|Molotov belt|1m_gran:40|
Bombengürtel|Bomb belt|pl:3005|
Schädelreihe|Row of skulls|1m_boss:3|
Baumelschädel|Dangling skulls|520|
Augensammlung|Collected eyes|220|
Handsammler|Hand collector|1m_zk:300|
Zahngürtel|Fang belt|g_zgreif:80|
Krallengürtel|Talon belt|300|
Knochenrock|Bone skirt|480|
Federrock|Feather skirt|220|
Grasrock|Grass skirt|400|
Blätterrock|Leaf skirt|zg_10_zfett:200|
Rosengürtel|Belt of roses|540|
Schlangengürtel|Living snake belt|pl:2045|
Tentakelrock|Tentacle fringe|280|
Spinnenweben|Cobweb belt|1m_g_zkrabb:25|
Käferkasten|Beetle buckle belt|b_mutter:5|
Ritterschurz|Knight tassets|pk_mg:180|
Wappenrock|Heraldic tabard|platte:60|
Priesterstola|Occult stoles|280|
Alchemistengurt|Alchemist belt|560|
Kerzengürtel|Candle belt|560|
Laternengurt|Lantern belt|540|
Sanduhrgürtel|Hourglass belt|mk_hirn:900|
Uhrengürtel|Clock belt|zg_7_zknall:280|
Schatzgürtel|Treasure belt|380|
Plattenkoffer|Record belt|mk_schall:800|
Blockparty-Gurt|Boombox buckle|280|
Entenschwimmgürtel|Duck float belt|500|
Donutring am Bund|Donut float|zg_4_zfett:150|
Teddybande|Teddy gang|b_springer:5|
Vogelscheuchengurt|Straw belt|kb_8:18|
Werkstattgurt|Full tool belt|260|
Fluchtseil|Grapple belt|420|
Kristallreihe|Crystal row belt|voll5:4|
Eiszapfenrock|Icicle skirt|500|
Neonstreifen|Neon strip belt|perk:200|
Doppelneon|Twin neon belt|p_mate:70|
Lauflicht|Chaser lights|1850|
Pegelgürtel|Equalizer belt|1m_mk_bass:120|
Reaktorgürtel|Reactor belt|mbau:180|
Laborgürtel|Hazmat belt|mk_gas:1800|
Tesla-Gurt|Tesla coil belt|strom:45|
Batteriegurt|Power cell belt|mi_zgen:20|
Lasergurt|Laser targeting belt|1550|
Codegürtel|Binary belt|kitk:10|
Platinengürtel|Circuit belt|over:120|
Drohnengürtel|Drone operator belt|mi_zrepa:12|
Vulkangürtel|Magma belt|kr_10:20|
Hexengürtel|Witch belt|pl:7010|
Geisterketten|Phantom chains|uk_c_geist:900|
Dämonengürtel|Demon belt|pl:4020|
Knochenpanzer|Pelvis guard|kk_1:25000|
Totenkönigsgurt|Skull king belt|pl:11015|
Sägeblattgürtel|Buzzsaw belt|1350|
Kettensägengurt|Chainsaw belt|km_d:1|
Meister im Kampf|Fight champion belt|pl:5035|
Tanzmeister|Dance champion belt|perk:100|
Bossgürtel|Boss trophy belt|1m_boss:4|
Piratenkapitän|Pirate captain belt|pl:9040|
Samuraischärpe|Twin blade sash|1200|
Wikingergurt|Raider belt|zg_11_zschrei:300|
Kosmonautengurt|Spacewalk belt|spr:1500|
Zirkusgürtel|Ringmaster belt|party:350|
Taucherblei|Lead weight belt|pl:10000|
Quallengurt|Jellyfish belt|pl:12030|
Virengürtel|Outbreak belt|pl:6050|
Flammengürtel|Belt of flames|pl:13045|
Feuerrock|Fire skirt|p_mate:150|
Eiskönigsgürtel|Frost king belt|pl:22015|
Blitzgürtel|Storm lord belt|pl:19025|
Plasmagürtel|Plasma belt|1m_k5:300|
Drachengürtel|Dragon lord belt|pl:17050|
Laserschwerter|Twin light blades|pl:18010|
Goldener Schädelgurt|Golden skull belt|pl:14005|
Galaxiegürtel|Galaxy belt|mk_loch:5000|
Kraken-Gurt|Kraken belt|b_krake:15|
Seelenlichter|Soul light belt|pl:21000|
Discogürtel|Mirrorball belt|pl:23030|
Giftmischer|Venom mixer belt|pl:15020|
Blutfürst|Blood lord belt|mk_blut:4000|
Kriegsmaschine|War machine belt|kb_2:80|
Phönixschärpe|Phoenix sash|pl:16035|
Diamantgürtel|Diamond belt|1m_mk_eis:220|
Nachtclubkönig|Nightclub king belt|pl:24045|
Sirenengürtel|Siren belt|kk_9:30000|
Runenwächter|Rune warden belt|mk_kult:5000|
Höllenchampion|Champion of hell|1m_mk_thermo:400|
Gürtel der Leere|Belt of the void|km_e:5|
Donnergottgurt|Thunder god belt|p_strobe:350|
Eiszeitherrscher|Ice age ruler|pl:26020|
Drachenkaiser|Dragon emperor belt|pl:28050|
Seuchenbringer|Plague bringer|karten:13|
Kraken-Thron|Throne of tentacles|pl:30025|
Sonnengürtel|Belt of the sun|runde:42|
Totenrichter|Judge of the dead|pl:25005|
Maschinenherz|Heart of the machine|1m_turm:400|
Neon-Imperium|Neon empire belt|pl:27035|
Titanengurt|Titan hunter belt|pl:29010|
Pfeilköcher Hüfte|Hip quiver|110|
Kräuterbündel|Herb bundles|kr_10:10|
Wasserpistole|Squirt gun holster|120|
Buntes Gummi|Jelly bean belt|80|
Bonbongurt|Candy bandolier|kr_4:10|
Flaggengurt|Pennant belt|180|
Tarnnetzrock|Ghillie skirt|zg_5_zknall:280|
Kettenhemdschurz|Chainmail apron|pl:1030|
Puppenspieler|Puppeteer belt|mk_hirn:1200|
Stuntgurt|Stunt harness belt|makel:30|
Krähengurt|Crow feather belt|400|
Schmales Kettchen|Dainty waist chain|0|
Gürtel mit Loch|Grommet strap|35|
Kreuzschnalle|Plus buckle|40|
Sonnenschnalle|Sun buckle|25|
Notizblock|Clipboard belt|50|
Eimerchen|Bucket belt|1m_brett:30|
Bumerang am Bund|Boomerang belt|meter:15000|
Kompass und Fernrohr|Explorer belt|lv:43|
Funkerkoppel|Radio operator belt|190|
Tennisbälle|Ball holder belt|duells:5|
Rote Fäuste|Hung-up gloves|90|
Barkeeper|Bartender belt|150|
Sträflingsgurt|Convict chain belt|kb_5:15|
Schrottgürtel|Scrap belt|380|
Ratten-Tasche|Rat pouch belt|mi_zjagd:6|
Raben am Riemen|Raven perch belt|pk_pistole:120|
Totentanzgurt|Dancing bones belt|mk_bass:800|
Gefrorene Herzen|Frozen hearts|300|
Bienenwaben|Honeycomb belt|b_mutter:6|
Geldzähler|High roller belt|p_kasse:65|
Hackergurt|Hacker rig belt|1m_mk_werk:120|
Sturmjäger|Storm chaser belt|pl:8025|
Kakteenkönig|Cactus king belt|kk_10:18000|
Atomuhr|Atomic belt|pu_bombe:60|
Todeskarten|Deadly deck belt|1800|
Glutketten|Molten chains|zg_5_zknall:1800|
Prisma-Gürtel|Prism belt|pl:20040|
Waldgeistgürtel|Forest spirit belt|kk_10:35000|`,
schuh:`Weiße Turnschuhe|White gym shoes|5|
Schwarze Stoffschuhe|Canvas shoes|40|
Hohe Stoffschuhe|High canvas shoes|0|
Slipper|Slip-ons|35|
Karo-Slipper|Checked slip-ons|25|
Zweifarb-Treter|Two-tone trainers|35|
Diagonalstreifen|Slash trainers|20|
Rote Laufschuhe|Red runners|15|
Fersenpunkt|Heel tab trainers|40|
Wanderschuhe|Hiking shoes|40|
Arbeitsschuhe|Work shoes|40|
Klinik-Clogs|Ward clogs|45|w
Gartenclogs|Garden clogs|0|w
Schulschuhe|School shoes|0|
Halbschuhe braun|Brown brogues|35|
Zweifarb-Budapester|Spectator shoes|35|
Mokassins|Moccasins|35|
Bootsschuhe|Deck shoes|45|
Espadrilles|Espadrilles|0|
Strandlatschen|Beach slides|20|w
Streifenlatschen|Striped slides|0|w
Filzpantoffeln|Felt slippers|25|w
Plüschpantoffeln|Fluffy slippers|25|w
Socken in Latschen|Socks and slides|30|w
Turnschläppchen|Gymnastic slippers|20|
Gummistiefel gelb|Yellow rain boots|55|h
Kurze Gummistiefel|Ankle rain boots|45|
Punktestiefel|Polka rain boots|10|h
Streifengummistiefel|Striped rain boots|0|h
Schneestiefel|Snow boots|60|h
Moonboots einfach|Puffy snow boots|55|h
Chelsea-Boots|Chelsea boots|30|
Schnürboots|Lace-up boots|10|h
Marschstiefel|Marching boots|30|h
Wüstenstiefel|Desert boots|15|h
Dschungelstiefel|Jungle boots|50|h
Reitstiefel|Riding boots|30|h
Cowboystiefel braun|Ranch boots|0|h
Ballerinas|Ballet flats|45|
Pumps|Pumps|40|
Riemchenschuhe|Strappy shoes|20|
Tennisschuhe alt|Vintage tennis shoes|15|
Kreppsohlen|Crepe sole shoes|10|
Dicke Sohle|Chunky trainers|55|
Bowlingschuhe|Bowling shoes|50|
Stollenschuhe neon|Neon studs|55|
Boxschuhe|Boxing boots|55|h
Ringerschuhe|Wrestling shoes|0|
Tabistiefel|Split-toe boots|25|h
Skischuhe|Ski boots|30|h
Gamaschenschuhe|Spats|0|
Sandalen|Sandals|20|w
Wickelsandalen|Lace-up sandals|35|w
Stoffstiefeletten|Suede booties|25|
Sternchenschuhe|Star canvas shoes|50|
Nachtlaufschuhe|Reflective runners|35|
Kordpantoffeln|Corduroy slippers|50|w
Badeschuhe|Aqua shoes|35|
Taxifahrerschuhe|Driving loafers|25|
Karierte Stoffschuhe|Gingham canvas|45|
Streifenslipper|Striped slip-ons|60|
Kapitänsstiefel|Harbour boots|55|h
Röschenstiefel|Rosy rain boots|10|h
Tarnsneaker|Camo sneakers|90|
Schneetarnstiefel|Whiteout boots|150|h
Pixeltarnstiefel|Digital camo boots|1m_platte:2|h
Leopardenslipper|Leopard slip-ons|110|
Zebrastiefel|Zebra boots|100|h
Kuhfellstiefel|Cowhide boots|140|h
Schlangenleder|Snakeskin boots|180|h
Krokostiefel|Croc boots|b_speier:2|h
Tigersneaker|Tiger sneakers|170|
Farbkleckse|Paint-dripped shoes|karten:4|
Schlammstiefel|Mud-caked boots|70|h
Blutige Sneaker|Bloody sneakers|90|
Blutige OP-Clogs|Bloody ward clogs|140|w
Batiktreter|Tie-dye sneakers|kk_0:2500|
Graffitisneaker|Graffiti sneakers|drop:65|
Ziegelstiefel|Brick boots|kk_9:3500|h
Wabensneaker|Honeycomb sneakers|60|
Regenbogensohle|Spectrum sole|party:60|
Gitterlaufschuhe|Mesh runners|120|
Schottenstiefel|Tartan boots|190|h
Bandanaschuhe|Bandana shoes|80|
Herzsneaker|Heart sneakers|90|
Marmorsneaker|Marble sneakers|150|
Totenkopftreter|Skull skate shoes|120|
Blitztreter|Bolt trainers|mi_zgen:4|
Flügelschuhe|Winged trainers|zg_8_zschrei:45|
Spinnenstiefel|Spider boots|160|h
Ankerstiefel|Anchor rain boots|110|h
Strahlenstiefel|Fallout boots|120|h
Bissstiefel|Fang boots|1m_k_schrot:80|h
Nietenstiefel|Studded boots|160|h
Schnallenstiefel|Buckle boots|70|h
Plateau-Sneaker|Platform sneakers|mi_zboeller:4|
Turmstiefel|Tower boots|80|h
Keilabsatz|Wedge shoes|120|
Stilettos|Stilettos|150|
Schnabelschuhe|Curled toe shoes|80|
Spitzstiefel|Winkle picker boots|120|
Riesentreter|Oversized gag shoes|90|
Retro-Rollschuhe|Rink skates|party:50|h
Inlineskates|Neon inliners|lv:30|h
Eiskunstschuhe|Figure skates|130|h
Häschenpuschen|Rabbit slippers|meter:8000|w
Froschpantoffeln|Frog slippers|80|w
Katzenpantoffeln|Kitty slippers|60|w
Kükenpuschen|Chick slippers|170|w
Bärentatzen|Bear paws|kk_10:3500|w
Fellstiefel|Fur boots|160|h
Fellrandstiefel|Fur trim boots|140|h
Fransenstiefel|Fringe boots|160|h
Bandagenfüße|Bandaged feet|140|
Klebebandschuhe|Duct tape shoes|120|
Zeitungsschuhe|Newspaper shoes|lv:18|
Klettverschluss|Strap trainers|lv:44|
Zehenschuhe|Toe shoes|p_wind:6|
Ententeichstiefel|Duck pond boots|160|h
Tauchflossen|Flipper feet|130|
Schneeschuhe|Snowshoes|180|h
Holzschuhe|Wooden clogs|kb_8:7|w
Getas|Wood stilt sandals|140|w
Zopfstrickstiefel|Cable knit boots|170|h
Overknees|Over-knee boots|110|h
Rote Lackstiefel|Red vinyl boots|100|h
Zweiton-Gummistiefel|Two-tone wellies|kk_10:1500|h
Tarngummistiefel|Camo wellies|lv:8|h
Heißreiter|Hot rod boots|190|h
Sternreiter|Starry boots|190|h
Karo-Moonboots|Checked moon boots|200|h
Krallenspurstiefel|Claw mark boots|120|h
Flammenstiefel|Flame boots|1m_mk_napalm:60|h
Eisflammensneaker|Ice flame sneakers|440|
Knochenfüße|Skeleton feet|b_brecher:5|h
Galaxietreter|Nebula sneakers|spr:400|
Lavastiefel|Magma boots|360|h
Platinenschuhe|Circuit sneakers|1m_turm:80|
Glitchtreter|Glitch sneakers|uk_c_klon:220|
Codestiefel|Code boots|340|h
Goldaderstiefel|Gold vein boots|uk_p_kasse:5000|h
Kettenhemdstiefel|Chainmail boots|pl:2050|h
Flickenstiefel|Patchwork boots|220|h
Zombiefüße|Corpse feet|zk:5000|
Neonsohlen|Neon sole sneakers|kb_6:25|
Leuchtstollen|Glow studs|kb_6:15|
Sprungfederschuhe|Coil spring kicks|tbau:50|
Stahlkappenstiefel|Steel toe boots|mi_zrepa:10|h
Stachelkappen|Spiked toe boots|320|h
Kettenstiefel|Chained boots|mk_kult:900|h
Sporenstiefel|Spur boots|460|h
Gamaschen aus Leder|Buckled gaiters|340|h
Zahnradstiefel|Gearwork boots|500|h
Astronautenstiefel|Orbital boots|280|h
Tiefseestiefel|Lead diver boots|mk_schlund:900|h
Sanitätsstiefel|Medic boots|kk_1:8000|h
Feuerwehrstiefel|Firefighter boots|mk_feuer:750|h
Imkerstiefel|Beekeeper boots|mk_seuche:750|h
Haischuhe|Shark slippers|520|w
Dinofüße|Dino feet|mk_streu:650|w
Monsterpantoffeln|Monster slippers|weit:1200|w
Schweinchenschuhe|Piggy slippers|440|w
Paillettenpumps|Sequin pumps|pl:3010|
Aquariumplateaus|Aquarium platforms|b_krake:2|
Dampfwalzer|Steamroller boots|pl:1035|h
Gladiatorsandalen|Gladiator sandals|260|w
Rosenstiefel|Rose vine boots|kk_10:9000|h
Schatzgräberstiefel|Cutlass boots|540|h
Hufschuhe|Hoof boots|hund5:7|h
Regenbogenplateaus|Layered platforms|mk_schall:600|
Kugelschuhe|Ball and chain shoes|kb_5:22|
Skelettgummistiefel|Bone print wellies|kk_1:10000|h
Aquariumstiefel|Aquarium boots|500|h
Kreidestiefel|Doodle boots|drop:150|h
Bienenkorbstiefel|Beehive boots|1m_mk_seuche:60|h
Notenstiefel|Melody boots|uk_c_box:400|h
Teppichstiefel|Tapestry boots|p_glueck:25|h
Muschelstiefel|Tide pool boots|zg_12_zfett:80|h
Wutfauststiefel|Kickboxer boots|260|h
Neonkonturen|Neon outline boots|1350|h
Glutsohlenstiefel|Ember sole boots|1450|h
Laserschuhe|Laser line sneakers|km_k:2|
Pegelstiefel|Equalizer boots|1m_mk_schall:120|h
Lautsprecherstiefel|Speaker boots|mk_schall:1800|h
Blitzstiefel|Shockwave boots|uk_c_schock:900|h
Schleimstiefel|Slime boots|pl:5040|h
Goldgussschuhe|Molten gold kicks|p_kasse:55|
Discokugelschuhe|Mirrorball shoes|alleperk:18|
Paillettenstiefel|Sequin show boots|pl:8030|h
Drachenklauen|Dragon claw boots|pl:10005|h
Schädelkappen|Skull toe boots|letzk:450|h
Knochenschuhe|Bone boots|b_brecher:12|h
Ritterschuhe|Sabaton boots|kb_7:30|h
Samuraistiefel|Lacquer war boots|1m_messer:60|h
Exostiefel|Exo boots|tbau:65|h
Hydraulikstiefel|Hydraulic stompers|pl:4025|h
Raketentreter|Liftoff boots|pl:12035|h
Federschuhe|Winged messenger|1m_dunkk:90|h
Tentakelstiefel|Tentacle boots|pl:11020|h
Augenstiefel|Watching boots|pk_sniper:450|h
Giftmüllstiefel|Toxic waste boots|nukk:180|h
Spritzenstiefel|Syringe heels|kk_1:20000|
Kettensägenstiefel|Chainsaw boots|uk_p_klinge:8000|h
Granatenstiefel|Grenade boots|kb_2:40|h
Kristallpumps|Crystal pumps|1650|
Kakteenstiefel|Cactus boots|mi_zlauf:15|h
Fledermausstiefel|Bat wing boots|pl:7015|h
Pilzstiefel|Toadstool boots|km_l:2|h
Handschellenboots|Shackle boots|kk_5:25000|h
Eiszapfenstiefel|Icicle boots|pl:6000|h
Löwenkopf-Sneaker|Lion head sneakers|pu_doppelt:35|
Sturmstiefel|Tempest boots|pu_tempo:50|h
Meteorstiefel|Meteor boots|1200|h
Totenwächter|Grave keeper boots|dunkk:1200|h
Kürbisstiefel|Pumpkin boots|1350|h
Käferpanzerstiefel|Beetle shell boots|pl:9045|h
Zuckerstiefel|Candy cane boots|1850|h
Sirenenstiefel|Siren boots|1300|h
Daddelautomaten|Arcade boots|modk:2000|h
Trommelstiefel|War drum boots|mk_bass:1500|h
Infernostiefel|Inferno boots|pl:17000|h
Frostriesen|Frost giant boots|pl:23035|h
Drachenreiter|Dragon rider boots|pl:22020|h
Plasmaläufer|Plasma runners|pl:15025|
Neonkatana-Boots|Neon ronin boots|pl:13050|h
Goldlöwen|Golden lion greaves|verd:3500000|h
Lichstiefel|Lich boots|pl:18015|h
Krakenstiefel|Kraken boots|pl:24050|h
Meltdown-Stiefel|Meltdown boots|1m_g_zknall:60|h
Teslastiefel|Tesla boots|1m_uk_c_schock:110|h
Mechstampfer|Mech stompers|pl:20045|h
Höllenhufe|Hellhoof boots|g_zknall:1500|h
Kristallplateaus|Crystal platforms|pl:14010|
Spinnenkönig-Boots|Spider king boots|b_mutter:40|h
Rabenflügelstiefel|Raven wing boots|pl:19030|h
Sonnenläufer|Sunstrider boots|pl:16040|h
Spiegelrollschuhe|Mirrorball skates|pl:21005|h
Knochenschlittschuhe|Bone reaper skates|1m_g_zpanzer:35|h
Phönixschwingen|Phoenix wing boots|pl:26025|h
Titanenstampfer|Titan stompers|pl:30030|h
Leerenschreiter|Void striders|spr:10000|h
Gletschergiganten|Glacier giants|pl:29015|h
Dämonenhufe|Demon lord hooves|zg_11_zkrabb:7500|h
Neongott-Treter|Neon deity boots|perk:700|h
Donnergottstiefel|Storm god boots|1m_mk_blitz:400|h
Krakenherrscher|Kraken lord boots|pl:25010|h
Schädelkönigstiefel|Skull king boots|1m_zk:1200|h
Seuchentreter|Plaguebringer boots|pl:27040|h
Maschinengott-Boots|Machine god boots|1m_uk_c_drohne:180|h
Goldene Champions|Golden kicks|pl:28000|
Schöpferstiefel|Creator boots|macher:1|h`,
hand:`Strickhandschuhe|Knit gloves|5|
Ringelhandschuhe|Striped gloves|0|
Dünne Baumwolle|Cotton gloves|30|
Schwarzes Leder|Plain leather gloves|20|
Autofahrerleder|Driving gloves|0|
Arbeitshandschuhe|Work gloves|60|
Gartenhandschuhe|Garden gloves|10|
Montagehandschuhe|Grip gloves|25|
Putzhandschuhe gelb|Yellow rubber gloves|35|
Putzhandschuhe rosa|Pink rubber gloves|55|
OP-Handschuhe|Exam gloves|30|
Fingerlose Wolle|Fingerless knits|15|
Fingerlose Ringel|Striped fingerless|55|
Fingerloses Leder|Fingerless leather|15|
Radhandschuhe|Cycling gloves|40|
Hantelhandschuhe|Lifting gloves|45|
Torwarthandschuhe|Keeper gloves|0|
Reiterhandschuhe|Riding gloves|30|
Skihandschuhe|Ski gloves|35|
Dicke Fäustlinge|Chunky mittens|20|
Topfhandschuhe|Quilted mitts|50|
Karierte Topflappen|Checked oven mitts|5|
Boxbandagen|Hand wraps|10|
Rote Boxbandagen|Red hand wraps|20|
Doppelband|Wrist sweatbands|40|
Uhr schlicht|Simple watch|20|
Perlenarmband|Bead bracelet|60|
Bunte Holzperlen|Rainbow beads|0|
Freundschaftsbänder|Friendship bands|0|
Silberreif|Silver bangle|45|
Lederarmband|Leather cuff|35|
Schmaler Goldring|Single ring|30|
Glitzerring|Sparkle ring|0|
Fingerverband|Bandaged finger|50|
Punktehandschuhe|Dotted gloves|50|
Karohandschuhe|Checked gloves|10|
Schachhandschuhe|Chequered gloves|20|
Zweifarbenleder|Two-tone leather|45|
Rote Fingerspitzen|Dipped fingers|55|
Touchhandschuhe|Touch tip gloves|55|
Winterstulpen|Winter cuffs|25|
Baumfällerleder|Lumber gloves|15|
Netzhandschuhe|Net gloves|20|
Spitzenhandschuhe|Lace gloves|0|
Sägerhandschuhe|Sawyer gloves|50|
Anglerhandschuhe|Fishing gloves|15|
Fausthandschuh Karo|Tartan mittens|35|
Schneemannfäustlinge|Snow mittens|50|
Butlerhandschuhe|Butler gloves|60|
Metzgerhandschuhe|Butcher gloves|20|
Mechanikerhandschuh|Grease gloves|0|
Handgelenkschoner|Wrist guards|45|
Schützenhandschuhe|Shooting gloves|10|
Funkuhr|Digital watch|50|
Blätterarmband|Leaf bracelet|55|
Lange Stulpen|Long arm warmers|45|
Geringelte Stulpen|Striped arm warmers|10|
Armreife bunt|Bangle stack|45|
Gliederarmband|Chain bracelet|20|
Tarnhandschuhe|Camo gloves|130|
Wüstentarnfinger|Desert ops gloves|170|
Pixeltarnfäuste|Digital camo gloves|130|
Schneetarnfäuste|Whiteout gloves|180|
Leopardenhandschuhe|Leopard gloves|110|
Zebrahandschuhe|Zebra gloves|meter:18000|
Tigerhandschuhe|Tiger gloves|170|
Kuhhandschuhe|Cow gloves|p_mate:9|
Schlangenhandschuhe|Snakeskin gloves|190|
Schuppenhandschuhe|Scaled gloves|70|
Blutige OP-Hände|Bloody exam gloves|80|
Blutverschmiert|Blood-dipped gloves|mk_blut:350|
Farbige Finger|Painter fingers|80|
Matschhände|Mud-caked gloves|170|
Ölhände|Oil-black gloves|1m_uk_c_drohne:15|
Batikhandschuhe|Tie-dye gloves|170|
Regenbogenfinger|Spectrum gloves|170|
Wabenhandschuhe|Honeycomb gloves|mk_seuche:300|
Marmorhandschuhe|Marble gloves|lv:45|
Harlekinhandschuhe|Jester gloves|lv:19|
Bandanahandschuhe|Bandana gloves|lv:31|
Totenkopfrücken|Skull back gloves|140|
Blitzrücken|Bolt back gloves|90|
Spinnenrücken|Spider back gloves|130|
Augenrücken|Eye back gloves|60|
Rosenrücken|Rose back gloves|uk_p_dorn:1000|
Fadenkreuzrücken|Crosshair gloves|letzk:120|
Strahlenrücken|Fallout gloves|g_zknall:150|
Biogefahrrücken|Biohazard gloves|1m_mk_chemie:25|
Herzrücken|Heart gloves|190|
Pfotenrücken|Claw print gloves|g_zkrabb:200|
Faustrücken|Fist print gloves|120|
Ankerrücken|Anchor gloves|190|
Fledermausrücken|Bat back gloves|150|
Asrücken|Lucky ace gloves|70|
Nietenhandschuhe|Studded gloves|messer:250|
Stachelarmband|Spiked wristband|100|
Kettenarmband|Chained wrists|80|
Schnallenstulpen|Buckle cuffs|60|
Samthandschuhe lang|Opera gloves|150|
Lange Lackhandschuhe|Long vinyl gloves|140|
Fellstulpen|Fur cuff gloves|150|
Musketierstulpen|Gauntlet cuffs|100|
Trapperstulpen|Fringe gauntlets|130|
Putzstulpen lang|Dishwash gauntlets|mi_zsammel:2|
Knöchelpolster|Padded knuckles|60|
Goldringe|Four gold rings|140|
Siegelringe|Signet rings|130|
Edelsteinringe|Gem rings|150|
Totenkopfring|Skull ring|lv:9|
Blumenarmband|Flower corsage|kk_12:3000|
Uhrensammlung|Watch stack|160|
Kompassarm|Compass wrist|180|
Schreibtischtäter|Ink-stained fingers|tbau:15|
Skelettfinger|Bone print gloves|130|
Neonskelett|Glow bone gloves|170|
Pudelhandschuhe|Fluffy cuffs|160|
Bärenpfoten braun|Brown bear mitts|b_springer:3|
Eisbärpfoten|Polar bear mitts|1m_mk_eis:25|
Tigerpfoten|Tiger mitts|180|
Boxer in Gold|Golden boxing gloves|uk_c_regen:150|
Boxer in Neon|Neon boxing gloves|120|
Übungsboxer|Sparring gloves|160|
Klebebandhände|Duct tape hands|160|
Verbundene Hände|Bandaged hands|180|
Schnürstulpen|Laced bracers|160|
Badeentenhände|Duck pond gloves|190|
Glöckchenarmband|Bell bracelet|140|
Kartentrickser|Card sharp gloves|90|
Notenhandschuhe|Melody gloves|uk_c_box:90|
Sternenhandschuhe|Starry gloves|160|
Galaxiehandschuhe|Galaxy gloves|k_spezial:5000|
Lavahandschuhe|Lava crust gloves|kr_10:15|
Platinenhandschuhe|Circuit gloves|1m_over:6|
Glitchhandschuhe|Glitch gloves|420|
Codehandschuhe|Code gloves|turm:1000|
Goldaderhandschuhe|Gold vein gloves|pl:3015|
Flammenhände|Flame gloves|uk_c_feuer:250|
Zombiehände|Corpse hands|zg_4_zgreif:40|
Paillettenhandschuhe|Sequin gloves|kk_0:5000|
Flickenhandschuhe|Patchwork gloves|260|
Kettenhemdhände|Chainmail gloves|320|
Ziegelfäuste|Brick fists|540|
Spiegelboxer|Mirror boxing gloves|340|
Blitzboxer|Storm boxing gloves|mk_hagel:500|
Flammenboxer|Flame boxing gloves|mi_zboeller:6|
Leopardenboxer|Leopard box gloves|pl:2000|
Panzerhände blau|Blued gauntlets|380|
Panzerhände rot|Crimson gauntlets|kb_2:12|
Schlagringe|Brass bar gloves|420|
Stachelknöchel|Spiked knuckles|540|
Reißwolf|Short claw gloves|580|
Rote Krallen|Scarlet nails|400|
Schwarze Krallen|Raven nails|sauber:35|
Neonnägel|Neon nails|1m_drop:8|
Bärenkrallen|Bear claw gloves|mi_zjagd:10|
Froschhände|Frog hands|200|
Tauchhandschuhe|Dive computer gloves|540|
Kommandohandschuhe|Commando gloves|sauber:30|
Falknerhandschuh|Falconer glove|mi_zlauf:6|
Zauberhandschuhe|Conjurer gloves|360|
Clownhandschuhe|Clown gloves|540|
Pilotenhandschuhe|Aviator gloves|520|
Spinnennetzhände|Web hands|zg_8_zkrabb:500|
Dampfhandschuhe|Steamwork gloves|turm:1200|
Wächterhandschuhe|Prison guard gloves|kr_5:15|
Handschellen offen|Broken cuffs|tuer:120|
Sanitäterhände|Medic gloves|580|
Feuerwehrhände|Firefighter gloves|240|
Kosmoshandschuhe|Orbital gloves|300|
Bienenhände|Beekeeper gloves|zg_10_zkrabb:350|
Hummerhände rot|Lobster gloves|kk_12:5000|
Krabbenscheren|Crab claws|kb_12:18|
Schaumhand Zebra|Zebra foam hands|220|
Bunte Schaumhand|Rainbow foam hands|220|
Drachenpranken|Dragon mitts|pl:1040|
Monsterpranken|Monster mitts|440|
Wolfspranken|Wolf mitts|kb_8:20|
Metalldetektive|Robot grip gloves|300|
Schwarzer Ritter|Black knight gloves|sauber:25|
Nachtwächterhände|Lantern gloves|480|
Ballnacht|Masquerade gloves|420|
Kreidezeichnung|Doodle gloves|mission:60|
Tattoohände|Inked hands|gran:900|
Neonfugen|Neon seam gloves|pl:5045|
Leuchtknochenhände|Neon skeleton hands|zg_4_zpanzer:350|
Lasergriff|Laser grip|pl:4030|
Pulsgeber|Pulse gloves|p_strobe:40|
Bassfäuste|Bass fists|kr_0:20|
Glutrisshände|Ember crack gloves|1m_g_zknall:35|
Schleimhände|Slime gloves|1700|
Goldgussfinger|Gold-dipped gloves|1200|
Diamantfäuste|Diamond knuckles|mk_eis:2000|
Spiegelhandschuhe|Mirror tile gloves|pl:6005|
Sägeblatthände|Buzzsaw gloves|pl:7020|
Drachenhände|Dragonscale gloves|pl:10010|
Knochenpanzerhände|Bone plated gloves|kk_1:12000|
Schädelfäuste|Skull knuckles|pl:9050|
Ritterstulpen Gold|Gilded gauntlets|k_mg:15000|
Samuraistulpen|Lacquer war gloves|p_klinge:65|
Hydraulikfaust|Hydraulic grip|turm:1800|
Hackerhandschuh|Hacker gauntlet|1600|
Dornenhände|Thorn gloves|kk_10:20000|
Tentakelhände|Tentacle fingers|kk_12:10000|
Augenhände|Seeing hands|pl:11025|
Giftspritzenhand|Syringe fingers|1m_uk_c_heil:60|
Granatengriff|Grenadier gloves|1m_k_mg:280|
Patronenstulpen|Cartridge cuffs|1m_k_mp:280|
Reaktorhände|Reactor gloves|1250|
Eiskristallhände|Ice crystal gloves|pl:12040|
Mottenflügelhände|Moth wing gloves|zg_8_zschrei:250|
Hexenhände|Witch hands|1150|
Königshände|Royal gloves|1800|
Sturmgreifer|Storm grip|kr_11:20|
Totengräberhände|Gravedigger gloves|950|
Rabenkrallen|Raven talons|1m_sauber:6|
Spielhöllenhände|Arcade gloves|1250|
Totembinder|Totem bracers|pl:8035|
Pilzhände|Mushroom gloves|kb_8:25|
Feuerspuckerhände|Fire dancer gloves|mk_napalm:1500|
Bohrerhände|Drill gloves|1100|
Bienenmajestät|Queen bee gloves|mk_seuche:2000|
Zuckerbäcker|Candy maker gloves|mi_zsammel:20|
Infernofäuste|Inferno fists|1m_uk_c_feuer:110|
Frostgriff|Frostbite grip|pl:17005|
Plasmaschläger|Plasma strikers|pl:20050|
Golddrachengriff|Golden dragon grip|pl:22025|
Donnerfäuste|Thunder fists|pl:21010|
Lichhände|Lich hands|pl:13000|
Krakengriff|Kraken grip|pl:19035|
Reaktorfäuste|Meltdown fists|mbau:300|
Kristallklauen|Crystal claws|1m_over:13|
Neonkatana-Griff|Neon ronin gloves|p_mate:180|
Mechfäuste|Mech fists|pl:18020|
Höllenfäuste|Hell fists|pl:14015|
Spinnenklauen|Spider queen hands|kk_8:45000|
Discogott-Hände|Disco god gloves|pl:15030|
Rosenritter|Rose knight gloves|pl:23040|
Sonnenhände|Sunbearer gloves|rundk:130|
Seuchenklauen|Plague claws|pl:24000|
Wolfskönig|Alpha wolf paws|pl:16045|
Phönixklauen|Phoenix talons|1m_uk_c_feuer:180|
Titanenfäuste|Titan fists|kb_2:350|
Leerengriff|Void grasp|zg_6_zfett:2000|
Gletscherfäuste|Glacier fists|pl:30035|
Dämonenklauen|Demon lord claws|pl:27045|
Neongott-Hände|Neon deity gauntlets|pl:26030|
Donnergott-Hände|Storm god gauntlets|pl:25015|
Krakenlord-Griff|Kraken lord grasp|b_krake:25|
Schädelkönigfäuste|Skull king fists|pl:29020|
Seuchenfürstklauen|Plague lord claws|pl:28005|
Maschinengott-Fäuste|Machine god fists|mi_zrepa:120|
Juwelenhand|Sovereign gem grip|ausg:7500000|
Schöpferklauen|Creator claws|macher:1|`,
hut:`Schirmkappe schräg|Tilted ball cap|45|u
Trucker|Mesh trucker|50|u
Angelkappe|Long bill cap|0|u
Radkappe|Cyclist cap|50|u
Flachschirm|Flat bill cap|55|u
Werkskappe|Factory cap|0|u
Rollmütze|Rolled beanie|10|u
Strickmütze|Knit beanie|30|u
Bommelmütze|Pompom beanie|20|u
Schlappmütze|Slouch beanie|30|u
Hafenmütze|Docker cap|25|u
Ohrenklappenmütze|Ear flap knit|25|u
Zipfelmütze|Floppy stocking cap|60|u
Badekappe|Swim cap|10|u
Haarnetz|Hair net|0|u
Schweißband|Sweatband|0|
Laufband|Runner band|15|
Haarreif|Hair band|0|
Breiter Haarreif|Wide hair band|60|
Kopftuch|Head kerchief|10|u
Piratentuch|Knotted head wrap|5|u
Durag|Durag|5|u
Fischerhut kurz|Short bucket hat|55|u
Buschhut|Boonie hat|30|u
Strohhut|Straw hat|35|u
Gärtnerhut|Gardener hat|40|u
Kreissäge|Boater|25|u
Baskenmütze|Painter beret|30|u
Schiffchen|Side cap|0|u
Papierhut|Paper hat|20|u
Eimer|Bucket|40|u
Kochtopf|Cooking pot|0|u
Nudelsieb|Colander|35|u
Salatschüssel|Salad bowl|20|u
Blechhelm|Dented tin helmet|35|u
Radhelm|Bike helmet|0|u
Skaterhelm|Skate helmet|40|u
Blumenkranz|Flower wreath|50|
Efeukranz|Ivy wreath|35|
Party-Fühler|Party boppers|25|
Mausohren|Mouse ears|5|
Bärenohren|Bear ears|5|
Pandaohren|Panda ears|10|
Haarschleife|Big hair bow|50|
Bandana hoch|Rosie wrap|45|
Duschhaube|Shower cap|35|u
Pyjamamütze|Sleeping cap|25|u
Handtuchturban|Towel turban|5|u
Warnkappe|Hi-vis cap|0|u
Lederkappe|Leather cap|20|u
Winterkappe|Trapper hat|0|u
Matrosenmütze|Deckhand cap|15|u
Malerhut|Painter paper hat|0|u
Graue Haube|Plain hood cap|15|u
Nietenkappe|Studded cap|150|u
Sternenkappe|Star cap|80|u
Schädelkappe|Skull cap|80|u
Herzkappe|Love cap|160|u
Haikappe|Shark fin cap|80|u
Entenkappe|Duck bill cap|150|u
Doppelschirm|Double bill|110|u
Ghettokappe|Gold chain cap|130|u
Pilotenkappe|Leather aviator|lv:10|u
Fellmütze|Ushanka|mk_frost:300|u
Wikingermütze|Horned beanie|100|u
Katzenmütze|Cat beanie|1m_g_zkrabb:12|u
Monstermütze|Monster beanie|lv:46|u
Rasta-Mütze|Striped slouch|zg_10_zfett:65|u
Zauberlehrling|Apprentice hat|1m_uk_c_zeit:15|u
Geburtstagshut|Birthday cone|80|
Leitkegel|Road cone|mbau:18|u
Sonnenhut XXL|Giant sun hat|kr_12:10|u
Detektivhut|Sleuth hat|80|u
Gangsterhut|Gangster hat|dunkk:150|u
Reporterhut|Press hat|kr_9:10|u
Cowgirl|Rodeo hat|140|u
Sheriffhut|Sheriff hat|120|u
Rangerhut|Ranger hat|kb_8:9|u
Magierzylinder|Magician hat|130|u
Verbeulter Zylinder|Crumpled topper|lv:32|u
Dampfzylinder|Clockwork topper|60|u
Kapitänsmütze|Captain cap|150|u
Schaffnermütze|Conductor cap|170|u
Torwächter|Gatekeeper cap|110|u
Krankenhaube|Nurse cap|160|
Chirurgenhaube|Surgeon cap|alleperk:3|u
Pestbarett|Quill beret|90|u
Barett mit Schädel|Skull beret|130|u
Musketierhut|Plumed hat|sauber:5|u
Teufelshörnchen|Little red horns|160|
Ziegenhörner|Goat horns|110|
Rehgeweih|Deer antlers|80|
Fuchsohren|Fox ears|meter:22000|
Wolfsohren|Wolf ears|180|
Schweineohren|Pig ears|p_mate:5|
Schlappohren|Lop ears|170|
Eselsohren|Donkey ears|120|
Marsfühler|Alien antennae|90|
Bienenfühler|Bee feelers|g_zkrabb:100|
Mottenfühler|Moth feelers|190|
Geistesblitz|Light bulb idea|190|
Suppendose|Soup can|drop:40|u
Blumentopf|Flower pot|zg_10_zfett:45|u
Rasenkopf|Turf top|kb_10:9|u
Papierkrone|Paper crown|120|
Kleiner Reif|Simple circlet|p_kasse:5|
Lorbeerkranz|Laurel wreath|200|
Pilzkranz|Toadstool wreath|kk_8:1500|
Muschelkranz|Pearl wreath|kk_12:2800|
Sträflingskappe|Convict cap|70|u
Kampfhelm leicht|Light combat helm|1m_mission:2|u
Netzhelm|Netted helmet|140|u
Stacheliro-Helm|Mohawk helmet|540|u
Legionär|Legionary|kb_2:9|u
Hoplit|Hoplite|nahk:1500|u
Ritter Blech|Tin knight|kb_2:15|k
Eisenkessel|Iron kettle|platte:65|z
Taucherglocke|Diving bell|b_krake:3|z
Pappkarton|Cardboard box|280|z
Papiertüte|Paper bag|p_glueck:35|z
Mikrowelle|Microwave head|480|z
Lautsprecherkopf|Speaker head|400|z
Würfelkopf|Dice head|420|z
Smileykopf|Smiley head|party:150|z
Augapfelkopf|Eyeball head|300|z
Grabsteinhut|Tombstone topper|kk_8:10000|u
Sargdeckel|Coffin lid|340|
Kerzenkranz|Candle wreath|geheim:3|
Tropfkerze|Dripping candle|mk_kult:750|u
Spinnenhut|Spider perch|mk_streu:600|u
Nestkopf|Bird nest|340|u
Eulenwächter|Owl keeper|420|u
Rattenkönig|Rat king|520|
Froschkönig|Frog king|zg_10_zfett:90|
Entenparade|Duck parade|440|
Pizzaspitze|Pizza crest|1m_g_zfett:8|
Donutring|Donut top|560|
Kaktustopf|Cactus pot|zg_10_zfett:70|u
Goldfischglas|Goldfish bowl|280|u
Regenschirmhut|Umbrella hat|pu_tempo:25|u
Ventilator|Head fan|over:45|u
Blaulicht|Blue light|pl:1045|u
Ampelmann|Traffic light|560|
Hammerkopf|Hammered|480|u
Pfeil durch den Kopf|Arrow through|mi_zjagd:8|
Axt im Kopf|Axe wound|pl:2005|
Messerkranz|Knife halo|uk_p_klinge:5000|
Dornenreif|Bramble band|uk_p_dorn:4500|
Stacheldrahtreif|Wire circlet|220|
Widderhörner|Ram horns|200|
Stierhörner|Bull horns|460|
Antilope|Antelope horns|zk:10000|
Prachtgeweih|Royal antlers|pmax:3|
Weihnachtshirsch|Festive antlers|1m_mk_eis:60|
Medusenreif|Snake circlet|uk_p_strobe:2200|
Zuckerkönigin|Candy queen|280|
Eisprinzessin|Snow tiara|260|
Totenkopfband|Skull band|440|
Goldener Turban|Golden turban|320|u
Dreispitz|Tricorne|240|u
Zweispitz|Admiral bicorne|pl:3020|u
Haimaul|Shark hood|kb_12:40|k
Wolfshaube|Wolf hood|pk_pistole:400|k
Bärenhaube|Bear hood|1050|k
Krokodilhaube|Croc hood|zg_10_zspuck:800|k
Rabenhaube|Raven hood|pl:5050|k
Schweinehaube|Hog hood|zg_8_zpanzer:250|k
Kürbiskönig|Pumpkin king|kk_8:12000|z
Totenschädel|Skull helm|950|z
Alienkopf|Grey alien head|k_spezial:8000|z
Geisterlaken|Bedsheet ghost|pl:11030|z
Blechroboter|Tin robot head|1m_turm:150|z
Röhrenmonitor|CRT head|950|z
Virenkopf|Virus head|g_zspuck:450|z
Pilzmutant|Mushroom mutant|meter:100000|u
Bombenkopf|Bomb head|pl:8040|z
Laserkappe|Laser sight cap|mk_werk:1800|u
Kommandohelm|Command helmet|g_zpanzer:350|u
Tarnnetzhelm|Ghost sniper helm|mi_zjagd:15|u
Kriegsherr|Oni war helm|bodenk:180|u
Drachentöter|Dragon slayer|1500|k
Federritter|Winged knight|mk_kult:2200|k
Knochenkrone|Bone crown|km_n:2|
Zahnkrone|Fang crown|k_schrot:10000|
Schwerterkrone|Crown of blades|pl:6010|
Patronenkrone|Ammo crown|nachl:1500|
Rosenkrone|Rose crown|pl:7025|
Königskrone|Royal crown|uk_c_regen:900|
Tentakelhaube|Tentacle cap|pl:10015|u
Blitzableiter|Lightning rod|1600|u
Partykanone|Confetti cannon|km_d:2|u
Luftschiffer|Balloon rider|1m_mk_hagel:120|
Galgenvogel|Gallows raven|1700|u
Hexenmeister|Warlock hat|uk_c_klon:1200|u
Einhorn|Unicorn|pl:12045|
Gehirnglas|Brain dome|1m_mk_hirn:120|u
Neonkatze|Neon cat ears|kb_6:65|
Laserkrone|Laser crown|mk_werk:4500|
Flammenkrone|Crown of flames|pl:22030|
Eiskrone|Crown of ice|1m_uk_c_frost:110|
Brennender Schädel|Burning skull|bodenk:350|z
Kristallschädel|Crystal skull|p_glueck:150|z
Seelenfänger|Soul lantern head|pl:15035|z
Discofieber|Glitterball crown|pl:18025|z
Höllenhörner|Hellfire horns|1m_mk_napalm:220|
Leuchtgeweih|Glow antlers|mi_zjagd:35|
Plasmahelm|Plasma helmet|pl:17010|z
Reaktorhelm|Reactor helm|pl:14020|k
Krakenreiter|Kraken rider|kk_12:40000|u
Heiligenkranz|Neon halo|pl:21015|
Sägenschein|Sawblade halo|pl:19040|
Atomkrone|Atomic crown|pl:24005|
Totengräberhut|Undertaker glow|pl:23045|u
Bienenkönigin|Hive queen|zg_10_zkrabb:1800|u
Vulkan|Volcano|mk_napalm:2200|u
Sturmwolke|Thunderhead|kr_11:27|
Pharao|Pharaoh|pl:20000|u
Hydra|Hydra heads|kk_10:30000|u
Terminalhelm|Terminal helm|pl:13005|k
Eisdrache|Ice dragon hood|kr_9:27|k
Schädelkaiser|Skull emperor|1m_instk:250|
Herrscher der Leere|Void sovereign|pl:29025|z
Phönixkrone|Phoenix crown|km_h:1|
Höllenfürst|Prince of hell|pl:27050|k
Eiskaiser|Glacier emperor|pl:30040|k
Donnergott|Thunder god|1m_uk_c_schock:180|u
Seuchenpapst|Plague pontiff|1m_g_zspuck:85|u
Galaxiekrone|Galaxy crown|pl:25020|
Leviathan|Leviathan|kk_12:150000|k
Goldener Drache|Golden dragon|pl:28010|k
Maschinengott|Machine god|over:1000|z
Ewige Nacht|Eternal night|pl:26035|u
Melonenhut|Classic bowler|50|u
Topfhut|Cloche|60|u
Eierkopf|Fried egg beret|p_mate:6|u
Turmfrisurhaube|Beehive wrap|1m_k_pistole:80|u
Safaritopi|Safari hat|70|u
Boxkopfschutz|Boxing headgear|160|
Rugbykappe|Scrum cap|lv:20|u
Laubhaufen|Leaf pile|70|u
Satellitenhut|Dish head|260|u
Zeitzünder|Time bomb hat|1m_g_zknall:20|
Notenkranz|Music wreath|560|
Kronleuchterhut|Candelabra|p_kasse:25|
Teufelskappe|Devil cap|mission:45|u
Laternenfisch|Anglerfish cap|1100|u
Herz aus Glas|Beating heart|pl:9000|
Skorpionhaube|Scorpion hood|b_mutter:15|u
Weltenbaum|World tree|pl:16050|u
Goldschädel|Golden skull helm|ausg:2500000|z
Hundeohren|Puppy ears|30|
Bastelkrone|Leaf coronet|150|
Zuckerwatte|Cotton candy|100|u
Pinguinmütze|Penguin beanie|420|u
Schrottkrone|Scrap crown|pl:4035|
Zirkusdirektor|Ringmaster hat|420|u
Schöpferkrone|Creator crown|macher:1|z`,
brille:`Lesebrille|Reading glasses|0|
Hornbrille|Horn rims|20|
Omabrille|Granny glasses|20|
Nickelbrille|Wire rims|30|
Halbrandbrille|Half rims|0|
Tropfenbrille|Teardrop shades|45|
Katzenbrille|Cat-eye shades|30|
Sechseckbrille|Hex shades|0|
Rautenbrille|Diamond shades|35|
Achteckbrille|Octagon shades|25|
Riesenbrille|Oversized shades|0|
Schmale Schatten|Slim shades|0|
Schwimmbrille|Swim goggles|15|
Schutzbrille|Safety glasses|10|
Laborbrille|Lab goggles|50|
Monobrille|Wrap shades|45|
Radbrille|Cycling shades|30|
Kordelbrille|Corded shades|45|
Pflaster Nase|Nose plaster|0|
Wangenpflaster|Cheek plaster|40|
Rote Wangen|Rosy cheeks|25|
Sommersprossen|Paint freckles|50|
Kriegsstreifen|War stripes|35|
Football-Balken|Eye black|0|
Weiße Nase|Sunblock nose|40|
Nasenring|Nose ring|50|
Brauenstecker|Brow stud|25|
Lippenringe|Lip rings|40|
Bleistiftbart|Pencil moustache|55|
Besenbart|Broom moustache|20|
Hängeschnauzer|Droopy moustache|35|
Ziegenbart|Goatee|50|
Dreitagebart|Rough stubble|20|
Backenbart|Mutton chops|15|
Kinnbart lang|Chin strip|55|
Halstuch hoch|Raised neckerchief|0|m
Staubmaske|Dust mask|45|m
Stoffmaske|Cloth mask|20|m
Skimaske halb|Half ski mask|15|m
Dominomaske|Domino mask|35|m
Schlafmaske|Sleep mask|0|m
Stirnlampe|Head torch|40|
Rote Pappnase|Foam nose|0|
Knopfnase|Button nose|10|
Möhrennase|Carrot nose|50|
Lolli im Mund|Lolly|30|
Grashalm|Blade of grass|50|
Trillerpfeife|Whistle|30|
Strohhalm|Drinking straw|60|
Zahnstocher quer|Toothpick|40|
Klammernase|Peg on nose|50|
Lupenglas|Magnifier|30|
Kreideherz|Chalk heart|0|
Sternwange|Cheek star|45|
Ankerwange|Cheek anchor|25|
Kreuzstich|Cross plaster|40|
Augenringe|Tired eyes|25|
Clownspunkte|Clown dots|10|
Sternenbrille|Star shades|160|
Blütenbrille|Flower shades|180|
Wolkenbrille|Cloud shades|90|
Zackenbrille|Saw shades|100|
Dreiecksbrille|Triangle shades|140|
Käferaugen|Bug eyes|90|
Ungleiche Gläser|Mismatched shades|100|
Jalousienbrille|Shutter shades|150|
Gitterbrille|Grid shades|140|
Kreuzbrille|Cross shades|190|
Peace & Love|Heart lenses|190|
Schädelgläser|Skull lenses|instk:100|
Spinnenbrille|Web lenses|mk_streu:180|
Perlenbrille|Pearl shades|170|
Federbrille|Feather shades|170|
Flammenbrille|Flame shades|1m_uk_c_feuer:15|
Tauchbrille breit|Dive mask|140|
Schweißerbrille|Welding goggles|lv:21|
Fliegerschutz|Aviator goggles|80|
Doppelmonokel|Twin monocles|90|
Zwicker|Pince-nez|p_kasse:15|
Zensurbalken|Censor bar|lv:47|m
Augenbinde|Blindfold|einraum:6|m
Totenkopfklappe|Skull patch|100|
Herzklappe|Heart patch|60|
Sternklappe|Star patch|170|
Nietenklappe|Studded patch|100|
Ankerklappe|Anchor patch|kb_12:3|
Clownsgesicht|Clown paint|zg_4_zgreif:22|
Skelettbemalung|Skull paint|180|
Tigerstreifen|Tiger paint|150|
Schnurrhaare|Whisker paint|150|
Blitzgesicht|Bolt paint|150|
Tränenspur|Black tears|150|
Blutige Tränen|Bloody tears|mk_gold:120|
Narbengesicht|Scar face|p_klinge:12|
Naht am Mund|Stitched smile|150|
Zwirbler|Curled moustache|p_kasse:8|
Fu-Bart|Long tails|190|
Wikingerbart|Viking beard|110|
Lockenbart|Curly beard|160|
Doppelzopfbart|Forked beard|160|
Weihnachtsbart|Santa beard|uk_c_frost:200|
Hasenzähne|Buck teeth|70|
Säbelzähne|Sabre teeth|140|
Orkhauer|Orc tusks|pu_insta:6|
Rose im Mund|Rose in teeth|110|
Messer im Mund|Knife in teeth|140|
Knochen im Mund|Bone in mouth|150|
Zunge raus|Tongue out|190|
Geldschein|Cash mouth|p_kasse:10|
Fieberthermometer|Thermometer|160|
Vampirblut|Fresh bite|130|
Bankräuber|Robber mask|pu_muni:7|m
Eishockeygitter|Face cage|p_wind:5|
Papptellermaske|Paper plate mask|lv:11|m
Smiley-Maske|Happy mask|70|m
Trauermaske|Sad mask|90|m
Bauschutzmaske|Respirator|160|m
Lederschnauze|Leather muzzle|580|m
Reißverschlussmaske|Zipper mask|460|m
Stachelmaske|Spiked mask|pl:3025|m
Haifischgrinsen|Shark grin mask|kk_12:6000|m
Knochenkiefer|Jawbone mask|g_zpanzer:250|m
Maulkette|Chained mouth|380|
Kettengesicht|Nose chain|460|
Eisengesicht|Metal head|480|
Pestarzt hell|Bone plague mask|440|m
Krähenmaske|Crow mask|zg_8_zkrabb:220|m
Adlermaske|Eagle mask|kk_10:4000|m
Entenschnabel|Duck beak|party:120|
Rüsselnase|Elephant trunk|pl:1050|m
Katzenmaske|Cat mask|240|m
Fuchsmaske|Fox mask|220|m
Wolfsmaske|Wolf mask|280|m
Affenmaske|Ape mask|500|m
Schweinemaske|Hog mask|520|m
Zombiemaske|Zombie mask|220|m
Dämonenmaske|Oni mask|messer:1000|m
Totenmaske schwarz|Black skull mask|360|m
Halbes Gesicht|Phantom mask|mk_bass:900|m
Rissmaske|Cracked mask|1m_uk_c_geist:30|m
Karnevalsmaske|Masquerade|300|m
Strasstränen|Crystal tears|580|
Totenfest|Fiesta face|pu_tempo:15|
Leopardengesicht|Leopard paint|pl:2010|
Spinnennetz-Gesicht|Web face|280|
Pilotenmaske|Jet mask|kb_11:12|m
Sauerstoffbrille|Nasal tube|280|
Taucherset|Snorkel set|560|
Chrombrille|Mirror visor|460|
Zackenvisier|Fang visor|460|
Kronenvisier|Crowned visor|perk:50|
Fernglas|Binoculars|k_sniper:5500|
Juwelierlupe|Jeweller loupe|480|
Zahnradbrille|Gear goggles|mk_werk:350|
Nachtjäger|Night hunter|sauber:18|m
Hexennase|Witch nose|320|
Gasmaske schwer|Heavy gas mask|b_giftbauch:12|m
Schlauchmaske|Hose mask|pl:11035|m
Insektoid|Insectoid|pl:4040|m
Eisenmaske|Iron prisoner|einraum:13|m
Schweißermaske|Welder mask|km_b:2|m
Goldmaske|Death mask gold|ausg:1000000|m
Voodoomaske|Tribal guardian|ghalle:7|m
Eismaske|Frozen face|1m_mk_eis:120|m
Vogelscheuche|Scarecrow|pl:8045|m
Nadelkissen|Pin face|uk_p_klinge:12000|m
Uhrwerkgesicht|Clockwork face|turm:3000|m
Kopfgeldjäger|Bounty hunter|pl:5000|m
Neonbrille|Neon rims|kb_6:45|
Neonherzen|Neon hearts|1700|
Neondreiecke|Neon triangles|spr:750|
Laserzielbrille|Targeting glasses|1m_k_sniper:280|
Pegelvisier|Equalizer visor|1400|
Pixelaugen|Pixel eyes|uk_c_zeit:900|
Pixelherzen|Pixel hearts|perk:180|
Pixelgrinsen|Pixel grin|p_echo:55|m
Pixelflammen|Pixel flames|900|
Pixelwelle|Pixel wave|kk_0:12000|
Plasmavisier|Plasma visor|pl:21020|
Zyklopenlaser|Cyclops laser|1m_turm:250|
Feuermaske|Burning mask|pl:20005|m
Lavagesicht|Magma face|pl:16000|m
Runenmaske|Rune mask|pl:15040|m
Giftmaske|Toxic respirator|pl:23050|m
Eisdämon|Ice demon|kk_9:50000|m
Sternenmaske|Cosmic mask|mi_zrepa:55|m
Totenlicht|Spectral skull|dunkk:2200|m
Tentakelbart|Tentacle beard|km_l:3|m
Goldzahngrill|Diamond grill|pl:18030|
Discokugelmaske|Mirrorball mask|alleperk:25|m
Sägemaul|Buzzsaw mouth|p_klinge:120|m
Lichtschädel|LED skull visor|pl:14025|m
Blitzaugen|Storm eyes|pl:22035|m
Dornengesicht|Bramble face|pl:17015|m
Codebrecher|Codebreaker|pl:13010|m
Teufelsgrinsen|Hellgrin|1m_bodenk:16|m
Antlitz des Todes|Face of death|pl:30045|m
Sonnengott|Sun god|rundk:180|m
Seraph|Seraph|pl:26040|m
Tiefseeherrscher|Abyss lord|pl:25025|m
Reaktorkern|Core meltdown|mbau:800|m
Drachengesicht|Dragon visage|kr_10:36|m
Laserkönig|Laser sovereign|pl:29030|m
Frostschädel|Frost reaper|pl:28015|m
Schwarzes Loch|Event horizon|spr:6000|m
Kristallkaiserin|Crystal empress|pl:27000|m
Goldener Dämon|Golden oni|geldm:250000|m
Neonclown|Neon clown|kk_0:75000|m
Bunte Splitter|Paint splatter|30|
Goldzahn|Gold tooth|60|
Mundbinde|Bandaged mouth|35|m
Pfadstrich|Nose stripe|40|
Kinnschutz|Chin guard|5|m
Kugelbart|Beaded goatee|190|
Gabelschnauzer|Handlebars|lv:33|
Halbmondbrille|Half-moon shades|1m_uk_c_geist:15|
Würfelbrille|Dice shades|90|
Notenbrille|Music shades|140|
Donutbrille|Donut shades|p_strobe:10|
Zielscheibe|Bullseye shades|420|
Biogefahr|Biohazard shades|kk_7:9000|
Zahnspange|Headgear braces|480|
Holzmaske|Bark mask|540|m
Kaktusgesicht|Cactus face|460|m
Froschmaske|Frog mask|560|m
Hasenmaske|Rabbit mask|g_zkrabb:250|m
Pandagesicht|Panda mask|mi_zjagd:9|m
Eulenmaske|Owl mask|380|m
Stierkopfmaske|Bull ring|320|m
Theatermaske|Kabuki mask|drop:100|m
Mumiengesicht|Mummy face|zg_8_zpanzer:200|m
Totenreiter|Cowboy skull mask|km_k:1|m
Biomechanik|Biomech jaw|uk_c_drohne:1200|m
Dreiauge|Three-eyed|pl:6015|m
Augenmeer|Mask of eyes|pk_sniper:250|m
Schuppengesicht|Scaled face|1600|m
Bombenleger|Bomb mask|bodenk:120|m
Kühlrippen|Heat sink mask|over:100|m
Rostfresse|Rust maw|1600|m
Leuchtstäbchen|Glow stick shades|pl:7030|
Neonzacken|Neon burst|1050|
Neonblumen|Neon flowers|pl:10020|
Neonsterne|Neon stars|kk_0:25000|
Pixelkreuze|Pixel crosses|pl:12050|
Pixelmonster|Pixel invader|boss:80|
Regenbogenvisier|Rainbow visor|pl:9005|
Radarvisier|Radar visor|letzk:600|
Kristallbrille|Crystal shades|k5:1500|
Blutmond|Blood moon visor|1m_messer:100|
Quantenbrille|Quantum shades|pu_bombe:120|
Höllenbrille|Inferno shades|mi_zboeller:45|
Engelsblick|Angelic shades|1m_uk_c_klon:110|
Spinnenkönigin|Spider queen|pl:19045|m
Kabelgesicht|Overclocked|tbau:300|m
Phönixmaske|Phoenix mask|pl:24010|m`,
ohr:`Silberpunkte|Silver dots|0|
Goldwürfelchen|Tiny gold cubes|40|
Nietenstecker|Stud pins|20|
Sternchen|Little stars|0|
Herzchen|Little hearts|10|
Kleine Sonnen|Small suns|40|
Halbmonde|Crescents|45|
Pluszeichen|Plus signs|55|
Schraubenköpfe|Screw heads|0|
Sechskantmuttern|Hex nuts|40|
Knopfstecker|Coat buttons|40|
Gänseblümchen|Daisies|25|
Perlenstecker|Pearl studs|0|
Reißzwecken|Thumbtacks|0|
Kleine Reife|Small hoops|45|
Dünne Goldreife|Thin gold hoops|40|
Dicke Plastikreife|Chunky plastic hoops|0|
Dreiecksreife|Triangle hoops|10|
Eckreife|Square hoops|50|
Ovale Reife|Oval hoops|0|
Holzkugeln|Wooden beads|0|
Holzscheiben|Wood discs|30|
Lederstreifen|Leather strips|10|
Glastropfen|Glass drops|40|
Kleine Federn|Small feathers|15|
Grüne Blätter|Green leaves|60|
Einzelner Punkt|Single dot|25|
Einseitiger Reif|One-sided hoop|0|
Büroklammern|Paper clips|50|
Dosenringe|Ring pulls|10|
Kronkorken|Bottle caps|10|
Kleine Kreuze|Tiny plain crosses|45|
Stoffquasten|Fabric tassels|30|
Zitronendrops|Lemon drops|55|
Radiergummis|Erasers|30|
Bleistiftstummel|Pencil stubs|10|
Graue Kiesel|Grey pebbles|15|
Tropfsteine|Dripstones|5|
Kettchen kurz|Short chains|0|
Doppelkettchen|Double chains|45|
Goldfaden|Gold thread|55|
Drei Stecker|Triple studs|0|
Bunte Punkte|Coloured dots|35|
Kleine Tunnel|Small gauges|40|
Holztunnel|Wood gauges|20|
Weiße Stöpsel|White earbuds|50|
Kabelstöpsel|Wired earbuds|55|
Orange Stöpsel|Foam plugs|25|
Watteohren|Cotton ears|25|
Pflasterstecker|Band-aid studs|45|
Ohrwärmer grau|Grey ear warmers|55|
Fellohrwärmer|Fluffy ear muffs|25|
Rote Bommeln|Red pompoms|15|
Tropfen aus Teer|Tar drops|40|
Kleiner Dübel|Wall plugs|55|
Einfache Haken|Plain hooks|20|
Zeltheringe|Tent pegs|45|
Murmeln|Marbles|20|
Rettungsreifen|Life rings|50|
Blechherzen|Tin hearts|40|
Angelschwimmer|Fishing floats|25|
Streichhölzer|Matches|0|
Knopf im Ohr|Standby earpiece|40|
Mullbinden|Gauze rolls|55|
Totenköpfchen|Mini skulls|120|
Knöchelchen|Tiny bones|lv:34|
Backenzähne|Molars|160|
Patronenhülsen|Shell casings|1m_k_mp:80|
Kurzschwerter|Short swords|200|
Beilchen|Hatchets|190|
Fleischhaken|Meat hooks|nahk:700|
Blutstropfen|Blood drops|120|
Augäpfel|Eyeballs|170|
Katzenaugen|Cat eyes|190|
Fledermäuse|Bats|90|
Rabenfedern|Raven feathers|130|
Ohrwürmer|Earworms|lv:48|
Gummifische|Gummy fish|160|
Gräten|Fish bones|60|
Zahnräder|Cogwheels|110|
Glöckchen|Jingle bells|110|
Würfelpaar|Lucky dice|140|
Pillenpaar|Capsules|kr_1:10|
Spritzen|Syringes|170|
Reagenzfläschchen|Tiny flasks|190|
Spraydöschen|Mini spray cans|160|
Vinylscheiben|Vinyl records|uk_c_box:220|
Mikrofone|Microphones|lv:12|
Kleine Boxen|Mini speakers|150|
Schlüsselpaar|Key pair|kb_5:8|
Vorhängeschlösser|Twin padlocks|160|
Handschellchen|Mini cuffs|kb_5:9|
Ankerhänger|Anchors|ohneperk:8|
Kakteen|Cacti|180|
Chilischoten|Chillies|70|
Pizzastücke|Pizza slices|170|
Mini-Burger|Mini burgers|130|
Eistüten|Ice cream cones|120|
Lutscher|Lollipops|zg_4_zfett:75|
Rosenknospen|Rosebuds|p_dorn:6|
Glücksklee|Lucky clovers|70|
Ahornblätter|Maple leaves|60|
Käferpaar|Beetles|130|
Stubenfliegen|House flies|100|
Saturnringe|Ringed planets|80|
Ufos|Tiny UFOs|190|
Regenbögen|Rainbows|180|
Gewitterwolken|Storm clouds|120|
Eiszacken|Ice spikes|110|
Dornenreife|Thorn hoops|120|
Nietenreife|Studded hoops|70|
Perlenreife|Beaded hoops|110|
Gedrehte Reife|Twisted hoops|p_kasse:12|
Reif im Reif|Hoop in hoop|drop:35|
Stacheldrahtreife|Barbed hoops|140|
Reif mit Kreuz|Cross hoops|110|
Reif mit Stern|Star hoops|mi_zboeller:2|
Sicherheitsnadeln|Safety pins|messer:400|
Rasierklingen|Razor blades|190|
Kettenbogen|Chain arc|130|
Zwei Kettenbögen|Two chain arcs|kk_5:3000|
Ohrleiter|Ear ladder|kk_7:1800|
Stachelleiter|Spike ladder|1m_g_zschrei:3|
Ohrstab|Industrial bar|1m_mk_werk:25|
Pfeil im Ohr|Arrow bar|kb_8:3|
Sterntunnel|Star gauges|130|
Koboldohren|Goblin ears|170|
Bärenohrwärmer|Bear muffs|lv:22|
Halbe Hörer|DJ one-ear|mk_gas:200|
Retrokopfhörer|Retro headphones|170|
Bauhörer|Site ear defenders|120|
Kronleuchter|Chandeliers|220|
Schädelregen|Skull rain|1m_k_mp:160|
Kreuzkettchen|Cross cascade|380|
Patronenvorhang|Bullet curtain|420|
Zahnkette|Tooth fringe|380|
Tauschlingen|Rope loops|kr_7:15|
Granatenpaar|Hand grenades|300|
Rauchbomben|Smoke bombs|kk_9:8000|
Dynamitstangen|Dynamite sticks|kb_12:12|
Rosen mit Dornen|Thorned roses|nahk:1200|
Totenrosen|Rose skulls|pl:1000|
Zuckerschädel|Sugar skulls|pu_tempo:18|
Kürbisköpfe|Jack-o-lanterns|200|
Hängende Spinnen|Hanging spiders|kk_8:6000|
Netzreife|Web hoops|pl:3030|
Schlangenreife|Snake hoops|500|
Oktopusarme|Octopus arms|260|
Quallen|Jellyfish|kr_12:15|
Hirne|Brains|uk_c_heil:400|
Herzklappen|Human hearts|540|
Viren|Viruses|480|
Giftfässer|Toxic barrels|340|
Atommodelle|Atom models|220|
Kerzenleuchter|Candle drops|200|
Laternen|Lanterns|kk_8:7500|
Glühfäden|Filaments|kk_3:6000|
Sanduhren|Hourglasses|240|
Taschenuhren|Pocket watches|440|
Ritterwappen|Knight crests|240|
Alienköpfe|Alien heads|mk_plasma:650|
Robotköpfe|Robot heads|400|
Gummifrösche|Rubber frogs|b_springer:7|
Rattenpaar|Rats|380|
Schleiereulen|Barn owls|280|
Schwarze Katzen|Black cats|340|
Gespenster|Tiny ghosts|340|
Teufelchen|Little devils|uk_c_feuer:550|
Traumfänger|Feather webs|p_dorn:35|
Federfächer|Feather fans|340|
Knochenreife|Bone hoops|420|
Sägeblätter|Saw discs|280|
Zündkerzen|Spark plugs|380|
Sirenen|Mini sirens|500|
Ampeln|Traffic lights|kk_3:10000|
Satellitenschüsseln|Satellite dishes|520|
Elefantenohren|Elephant ears|240|
Kuhohren|Cow ears|260|
Hängeohren|Floppy ears|400|
Blattohren|Leaf ears|meter:55000|
Krakenhörer|Octo headphones|300|
Panzerhörer|Tank crew headset|300|
Stern-Hörer|Star headphones|pl:2015|
Neonreife|Neon hoops|p_mate:65|
Blitzgewitter|Lightning drops|pl:12000|
Glutkristalle|Ember crystals|mk_napalm:2000|
Eiskristalle|Ice crystals|1350|
Flammenpaar|Twin flames|1m_uk_c_feuer:60|
Giftampullen|Poison ampoules|b_giftbauch:18|
Leuchtquallen|Glow jellyfish|mk_schlund:1800|
Hexenaugen|Witch eyes|1m_mk_kult:120|
Schädelkronen|Crowned skulls|letzk:500|
Drachenzähne|Dragon fangs|zg_10_zspuck:650|
Handgranatenhörer|Grenade headset|pk_sturm:280|
Teufelsohren|Devil ears|pl:11040|
Fischohren|Fin ears|kk_12:18000|
Haifischflossen|Shark fins|1600|
Fledermausohren|Bat ears|1m_k_spezial:280|
Wurzelohren|Root ears|kk_8:20000|
Kettenmeer|Chain sea|zg_10_zgreif:150|
Goldregen|Gold rain|pl:4045|
Laserhörer|Laser headset|mk_werk:1500|
Pegelhörer|Equalizer phones|pl:7035|
Totenkopfhörer|Skull headphones|pu_insta:70|
Stachelhörer|Spiked phones|pl:10025|
Donuthörer|Donut headphones|b_giftbauch:10|
Pilzhörer|Mushroom phones|meter:80000|
Rabenwache|Raven watch|serie:130|
Medusenreife|Serpent hoops|zg_10_zspuck:900|
Totenglocken|Death knells|1150|
Uhrwerkohren|Clockwork ears|1450|
Platinenplatten|Circuit plates|mk_saege:2200|
Schmelztropfen|Melting gold|1m_uk_c_regen:60|
Blutkaskade|Blood cascade|1m_nahk:150|
Radarohren|Radar ears|1200|
Kristallelfe|Crystal elf|pl:8050|
Mondsichelpaar|Lunar drops|pl:6020|
Zirkuslichter|Marquee lights|party:300|
Plasmaringe|Plasma rings|pl:17020|
Höllentore|Hellgates|mk_napalm:4500|
Seelenlaternen|Soul lanterns|km_g:2|
Phönixfedern|Phoenix feathers|pl:24015|
Eisdrachenohren|Ice dragon ears|kk_9:45000|
Drachenschwingen|Dragon wing ears|zg_10_zspuck:1800|
Tesla-Spulen|Tesla coils|uk_p_strobe:15000|
Supernova-Hörer|Supernova phones|pl:18035|
Höllenhörer|Hellfire phones|pl:13015|
Eiskönigshörer|Frost king phones|1m_mk_frost:220|
Reaktorhörer|Reactor phones|pl:19050|
Tentakelhörer|Tentacle phones|pl:22040|
Discokugelhörer|Mirrorball phones|pl:23000|
Lichtschwingen|Light wing ears|pl:14030|
Engelsohren|Angel wing ears|pl:20010|
Blutmondhänger|Blood moon drops|g_zfett:1000|
Goldene Schädel|Golden skulls|uk_p_kasse:22000|
Galaxiekugeln|Galaxy orbs|km_d:3|
Neonhasen|Neon bunny ears|pl:21025|
Kronjuwelen|Crown jewels|kk_6:25000|
Giftspinnen|Venom spiders|pl:15045|
Stimme der Tiefe|Voice of the deep|mk_schlund:4500|
Alarmhörer|Red alert phones|km_g:1|
Laserkreuze|Laser crosses|pl:16005|
Codefluss|Code stream|mk_werk:4000|
Herren der Hölle|Lords of hell|mi_zboeller:75|
Schädelthronhörer|Skull throne phones|pl:26045|
Zeusohren|Ears of thunder|pl:28020|
Flammenschwingen|Blazing wing ears|pl:25030|
Schwarze Löcher|Black holes|pl:30050|
Königin der Nacht|Queen of night|zg_8_zschrei:1800|
Kryo-Imperator|Cryo emperor|kr_9:36|
Urzeitdrache|Elder dragon|km_j:2|
Gottstimme|Voice of god|pl:27005|
Verseuchte Krone|Plague regalia|km_a:3|
Sternenstaub|Stardust veil|kk_6:80000|
Kraken-Kaiser|Kraken kaiser|pl:29035|
Kugelschreiber|Ballpoint pens|55|
Zwiebelringe|Onion rings|35|
Eichelhänger|Acorns|55|
Kordelknoten|Cord knots|50|
Blechsterne|Tin stars|10|
Lose Drähte|Loose wires|20|
Türklopfer|Door knockers|uk_c_geist:180|
Tarot-Asse|Lucky aces|p_glueck:5|
Lippenstifte|Red lips|p_kasse:9|
Kassettenspieler|Tape players|190|
Affenfäuste|Tiny fists|100|
Sonnenbrecher|Sun breakers|kk_10:5500|
Zeitbomben|Time bombs|bodenk:60|
Dolchstoß|Dagger pierce|520|
Papierkraniche|Flying ravens|320|
Spielautomat|Triple dice|420|
Voodoopuppen|Hexed teddies|geheim:6|
Totenwache|Grave keepers|1450|
Sternschnuppen|Shooting stars|pl:5005|
Flugabwehr|Flak crew phones|pl:9010|
Ewiges Auge|Eternal eye|serie:190|`,
schmuck:`Dünnes Kettchen|Thin chain|25|
Goldkettchen|Fine gold chain|55|
Lederband|Leather cord|45|
Schwarze Schnur|Black cord|45|
Rote Kordel|Red cord|0|
Hanfseil|Hemp rope|10|
Paketschnur|Parcel string|50|
Schnürsenkel|Shoelace|35|
Samtband|Velvet choker|35|
Breites Halsband|Wide choker|35|
Spitzenband|Lace choker|50|
Weißer Kragenreif|White collar band|20|
Holzperlen|Wooden beads chain|20|
Glasperlen|Glass beads|15|
Bunte Perlen|Candy beads|15|
Schwarze Perlen|Black beads|20|
Schwarzweiß-Perlen|Domino beads|55|
Perlen mit Abstand|Spaced beads|5|
Große Holzkugeln|Chunky wood beads|30|
Verlaufsperlen|Graduated pearls|50|
Kugelkette|Ball chain|25|
Gliederkette grob|Hardware chain|35|
Fahrradkette|Bike chain|20|
Büroklammernkette|Paper clip chain|0|
Wäscheklammern|Clothes pegs|55|
Knopfkette|Button chain|45|
Mutternkette|Hex nut chain|0|
Korken am Band|Cork necklace|20|
Einfacher Ring|Ring pendant|40|
Holzkreuz|Wooden cross|20|
Silberherz|Silver heart|35|
Goldstern|Gold star|10|
Kleiner Mond|Small moon|15|
Sonnenscheibe|Sun charm|40|
Blattanhänger|Leaf pendant|0|
Federanhänger|Feather pendant|50|
Kieselstein|Pebble pendant|0|
Glasmurmel|Marble pendant|0|
Wassertropfen|Water drop|15|
Pillendose|Pill pendant|35|
Pfeife am Band|Coach whistle|25|
Hausschlüssel|House key|0|
Ausweisband|Lanyard|15|
Tannenzapfen|Pine cone|35|
Rostscheibe|Rusty washer|5|
Angelhaken|Fish hook|10|
Drei Ringe|Three rings|40|
Doppelherz|Double heart|40|
Bleistiftkette|Pencil necklace|60|
Muschelkette|Shell necklace|30|
Nudelkette|Pasta necklace|55|
Gummiband|Rubber band|40|
Kragen aus Filz|Felt collar|50|
Kordel mit Quasten|Tassel cord|25|
Schwarzer Reif|Black torque|25|
Kupferreif|Copper torque|40|
Drahtkragen|Wire collar|0|
Zwei Farben|Two-tone rope|20|
Totenkopf klein|Little skull chain|180|
Knochenanhänger|Bone pendant|1m_zk:150|
Haifischzahn|Shark tooth|zg_12_zkrabb:180|
Bärenkralle|Bear claw|130|
Rabenfuß|Raven charm|90|
Fledermausanhänger|Bat pendant|160|
Spinnenanhänger|Spider pendant|mk_streu:250|
Skarabäus|Scarab|zg_10_zkrabb:80|
Schlangenring|Snake circle|90|
Wolfskopf|Wolf pendant|kk_8:1800|
Adlerbrosche|Eagle pendant|150|
Löwenhaupt|Lion pendant|perk:22|
Drachenanhänger|Dragon pendant|110|
Kraken klein|Octopus pendant|zg_12_zspuck:150|
Fischgräte|Fishbone pendant|kk_12:2200|
Affenfaust|Fist pendant|70|
Schlagring|Knuckle pendant|gran:180|
Rasierklinge|Razor pendant|170|
Patronenanhänger|Bullet pendant|110|
Drei Patronen|Three bullets|schuesse:9000|
Dolch an Kette|Dagger pendant|120|
Schwertanhänger|Sword pendant|80|
Streitaxt|Battle axe pendant|kk_11:2200|
Hammeranhänger|Hammer pendant|160|
Kompass|Compass|190|
Sanduhr|Hourglass|geheim:1|
Zahnradkette|Cog necklace|110|
Schraubenschlüssel|Wrench pendant|160|
Glühbirne|Bulb pendant|kk_3:2000|
Kerzenanhänger|Candle pendant|140|
Kleine Laterne|Lantern pendant|lv:35|
Glöckchenband|Bell collar|100|
Notenschlüssel|Music pendant|100|
Kopfhörerkette|Headphone pendant|1m_mk_blitz:25|
Spraydose|Spray can pendant|70|
Kassettenkette|Cassette chain|90|
Spielkarte|Ace pendant|120|
Todespik|Death spade|kiste:25|
Pizza am Band|Pizza pendant|170|
Eis am Band|Ice cream pendant|zg_4_zfett:60|
Ananaskette|Pineapple pendant|lv:49|
Pilzanhänger|Mushroom pendant|190|
Kaktuskette|Cactus pendant|190|
Rosenanhänger|Rose pendant|140|
Regenbogenkette|Rainbow pendant|160|
Alienkette|Alien pendant|mk_plasma:220|
Ufokette|UFO pendant|1m_k_spezial:80|
Robotkopf|Robot pendant|190|
Spritzenkette|Syringe pendant|180|
Rotes Kreuz|Medic pendant|150|
Augenkette|Eye pendant|1m_k_sniper:80|
Pentagramm|Pentacle|1m_mk_kult:25|
Runenstein|Rune stone|kb_11:5|
Liebeslied|Love song pendant|110|
Kronenanhänger|Crown pendant|ausg:180000|
Nietenhalsband|Studded choker|120|
Ringhalsband|O-ring choker|lv:13|
Schleifenband|Bow choker|120|
Fliege|Bow tie|180|
Perlen und Kreuz|Rosary|160|
Dreifachkette|Triple bead strand|lv:23|
Seemannsknoten|Sailor knot|190|
Zitronenscheiben|Citrus slices|110|
Popcornkette|Popcorn string|kk_4:1200|
Federkranz|Feather collar|160|
Blätterkragen|Leaf collar|190|
Tannengirlande|Pine garland|70|
Stoffblumen|Hippie flowers|80|
Schädelkranz|Skull strand|520|
Fingerknochen|Finger bones|pl:2020|
Zahnkragen|Tooth collar|440|
Krallenkragen|Claw collar|pu_insta:18|
Stachelhalsband|Spiked choker|pl:3035|
Doppelstachelband|Double spike collar|1m_messer:30|
Dornenranke|Thorn vine|580|
Stacheldrahtkette|Barbed wire chain|mi_zsperr:6|
Munitionskragen|Ammo belt chain|pu_muni:25|
Granatenkette|Grenade necklace|520|
Bombenkette|Bomb necklace|280|
Dynamitkette|Dynamite necklace|bodenk:80|
Augenkranz|Eyeball strand|serie:85|
Zombiehändchen|Little hands|g_zgreif:50|
Spinnennetzkragen|Web collar|480|
Schlangenkette|Coiled snake|280|
Krakenarme|Tentacle collar|520|
Käfersammlung|Beetle set|zg_10_zkrabb:450|
Mondphasen|Moon phases|220|
Planetenbahn|Planet orbit|mk_plasma:750|
Uhrwerk|Clockwork necklace|200|
Taschenuhr|Pocket watch|360|
Plattenteller|Record on chain|580|
Mini-Boxen|Speaker pair|540|
Mic Drop|Mic drop chain|mk_bass:600|
Schlüsselbund|Key ring|pl:1005|
Vorhängeschloss|Big padlock|240|
Handschellenkette|Cuffs necklace|360|
Sträflingskugel|Ball and chain|460|
Glücksbringer|Lucky charms|540|
Ritterorden|Order of knights|pk_mg:150|
Lorbeermedaille|Laurel medal|spr:350|
Schädelorden|Skull medal|mi_zhalten:9|
Drei Schädel|Three skulls|460|
Sensenmann|Reaper pendant|1m_dunkk:50|
Grabsteinkette|Tombstone chain|kb_8:12|
Sargkette|Coffin pendant|380|
Voodookette|Voodoo doll|uk_c_zeit:550|
Zuckerschädelkette|Sugar skull chain|perk:60|
Kürbiskette|Pumpkin chain|240|
Entenkette XL|Rubber duck chain|340|
Frühstückskette|Breakfast chain|p_mate:25|
Lollikette|Lollipop chain|220|
Kristallkette|Crystal shard chain|mk_eis:650|
Druse|Geode pendant|280|
Sägeblattkette|Saw necklace|220|
Biogefahr-Kette|Biohazard pendant|300|
Flaschenpost|Message bottle|kb_12:15|
Gasmaskenkette|Gas mask pendant|320|
Neonkragen|Neon choker|drop:280|
Leuchtperlen|Glow beads|pu_tempo:45|
Zwei Neonringe|Twin neon rings|p_mate:60|
Glühkohlen|Hot coals|zg_9_zkrabb:900|
Batteriekette|Battery pack|1650|
Platinenkette|Motherboard chain|mi_zrepa:22|
Leiterbahnkragen|Circuit collar|mi_zrepa:18|
Laserzielkette|Crosshair chain|pl:8000|
Radarkette|Radar pendant|pist:16|
Pegelkette|Equalizer chain|mk_bass:1000|
Lava im Glas|Lava vial|zg_9_zpanzer:250|
Giftampulle|Poison vial|pl:12005|
Seelenglas|Soul jar|pl:7040|
Blutphiole|Blood vial|pl:5010|
Eiszapfenkragen|Icicle collar|uk_c_frost:1500|
Eiskristallkette|Frost pendant|kk_9:22000|
Rosen am Dorn|Rose and thorns|pl:10030|
Herz in Ketten|Chained heart|1400|
Pumpendes Herz|Organ heart|1250|
Gehirn am Haken|Brain on a hook|rett:65|
Sirenenkette|Siren pendant|mi_zschutz:22|
Ampelkette|Traffic light chain|1600|
Atomkette|Atom pendant|pu_bombe:45|
Strahlenwarnung|Radioactive chain|mi_kteil:12|
Hexenspiegel|Third eye amulet|p_glueck:50|
Drachenauge|Dragon eye|mk_streu:1800|
Medusenhaupt|Hydra pendant|950|
Kriegstrophäen|War trophies|pl:9015|
Diamantregen|Diamond drip|pl:6025|
Goldbarren|Gold bars chain|ausg:750000|
Geldregen|Cash chain|pl:11045|
Gekreuzte Pistolen|Crossed pistols|1m_k_pistole:280|
Panzerfahrer|Tank pendant|kk_2:18000|
Helikopterkette|Chopper pendant|1800|
Kettensägenkette|Chainsaw pendant|1750|
Pestdoktorkette|Plague doctor chain|b_giftbauch:8|
Ghettoblasterkette|Boombox chain|kk_0:10000|
Zirkuskette|Marquee chain|zg_7_zgreif:180|
Weltraumkette|Rocket launch chain|spr:1200|
Tiefseeperlen|Deep sea pearls|pl:4050|
Plasmakragen|Plasma collar|pl:19000|
Feuerkragen|Collar of fire|mi_zboeller:60|
Laserpanzer|Laser cuban|1m_k_sniper:450|
Neonpanzer|Neon cuban|pl:14035|
Goldene Sonne|Golden sun|pl:23005|
Ereigniskette|Event horizon chain|pl:15050|
Kronkleinod|Royal regalia|verd:4000000|
Schädelthron|Skull throne chain|pu_insta:90|
Eisherz|Heart of ice|pl:18040|
Drachenfeuer|Dragonfire|pl:24020|
Reaktorkern-Kette|Reactor core|mbau:400|
Blitzkragen|Storm collar|pl:22045|
Galaxiekette|Galaxy chain|zg_1_zschrei:500|
Blutmondkette|Blood moon chain|1m_mk_blut:220|
Giftspinne|Venom widow chain|pl:13020|
Discokugelkette|Mirrorball chain|perk:500|
Codekette|Binary choker|pl:20015|
Tentakelherz|Heart of the deep|pl:21030|
Phönixkette|Phoenix chain|pl:17025|
Diamantschädel|Diamond skull chain|pl:16010|
Seelensammler|Soul collector|1m_dunkk:140|
Giftkrone|Toxic crest|mk_chemie:4500|
Sägewerk|Sawmill collar|1m_mk_fraese:220|
Alarmstufe Rot|Code red collar|mi_zschutz:35|
Wunderkerzen|Sparkler chain|km_b:3|
Kette der Verdammten|Chain of the damned|pl:26050|
Weltenfresser|World eater|1m_mk_loch:400|
Sonnenkönig|Sun king chain|uk_p_kasse:50000|
Eiskönig|Ice king chain|1m_mk_frost:400|
Donnerkette|Chain of thunder|pl:27010|
Hydra-Kragen|Hydra gorget|pl:25035|
Kaiser der Toten|Emperor of bones|pl:29040|
Neongott|Neon god|pl:30000|
Phönixherz|Heart of the phoenix|mk_napalm:6000|
Auge des Kraken|Eye of the kraken|g_zgreif:1200|
Kernschmelze|Meltdown chain|pl:28025|
Sternenherrscher|Star sovereign|mk_loch:9000|
Zahnradreif|Gear choker|mi_zrepa:2|
Kompassrose|North star|140|
Steuerrad|Barbed sun|mi_zsperr:4|
Pestfläschchen|Potion pendant|1m_mk_hirn:25|
Türsteherkette|Bouncer chain|pk_pistole:70|
Kastenkette|Box link chain|120|
Goldseil|Gold rope|160|
Silberseil doppelt|Silver braid|p_kasse:7|
Bunte Glieder|Toy links|190|
Schwarzgold|Black and gold links|verd:700000|
Zuckerketten|Candy links|kk_4:7000|
Froschprinz|Frog prince chain|kk_12:7000|
Teddykette|Teddy chain|kiste:22|
Katzenkette|Black cat chain|160|
Eulenkette|Owl chain|110|
Teufelskette|Devil chain|kk_5:6000|
Geisterkette|Ghost chain|440|
Virenkette|Virus chain|500|
Rattenkette|Rat chain|460|
Propellerkette|Propeller chain|420|
Tarotkette|Tarot moon|580|
Skorpionkette|Scorpion chain|340|
Goldzähne|Gold teeth chain|1m_k_schrot:280|
Ohm sweet Ohm|Coil necklace|mk_blitz:1800|
Zepterkette|Winged emblem|1250|
Hexenkessel|Bubbling flask|360|
Bügelperlen|Pixel beads|1m_modk:50|
Wimpelkette|Pennant string|zg_11_zschrei:80|`,
ruecken:`Schulrucksack|School bag|60|p
Turnbeutel|Drawstring bag|55|p
Runder Daypack|Round daypack|25|p
Rolltop-Rucksack|Roll-top pack|50|p
Lederranzen|Leather satchel|20|p
Reisekoffer|Strapped suitcase|50|p
Weidenkorb|Wicker basket|10|p
Mülltonne|Trash can|40|p
Holzkiste|Wooden crate|20|p
Kleines Fass|Small keg|50|p
Schlafsack|Sleeping bag roll|45|p
Besen|Broom|25|f
Wischmopp|Mop|0|f
Schaufel|Shovel|55|f
Paddel|Paddle|50|f
Baseballkeule|Wooden club|50|f
Bambusstab|Bamboo pole|15|f
Angelrute|Fishing rod|0|f
Bodyboard|Bodyboard|50|f
Gerades Brett|Plain plank|0|f
Cape kurz|Short cape|20|
Regencape|Rain cape|55|
Tischtuch|Tablecloth cape|50|
Bettlaken|Bedsheet cape|25|
Lumpenumhang|Rag cloak|15|
Runder Holzschild|Round wood shield|0|f
Topfdeckel|Pot lid shield|55|f
Kissen|Pillow|30|
Holzschild eckig|Kite board|15|f
Stopschild leer|Blank sign|20|f
Dreiecksschild|Yield sign|50|f
Kleine Flagge|Little flag|45|f
Weiße Fahne|Surrender flag|25|f
Papierflügel|Paper wings|50|f
Blattflügel klein|Little leaf wings|10|f
Wassersack|Water bladder|40|p
Gasflasche|Gas bottle|45|p
Zwei Flaschen|Twin tanks|40|p
Hasenschwanz|Bunny tail|10|f
Katzenschwanz|Cat tail|10|f
Mäuseschwanz|Mouse tail|5|f
Handtuch Schulter|Shoulder towel|30|a@hals
Feldflasche|Canteen|30|a@huefte
Taschenlampe Hüfte|Hip torch|40|a@huefte
Schwamm|Bath sponge|5|a@huefte
Kleine Ente Schulter|Shoulder duckling|30|a@schulter
Wollknäuel|Yarn ball|0|a@huefte
Notizzettel|Kick me note|5|f
Zielscheibe Rücken|Target back|10|f
Regenschirm zu|Folded umbrella|45|f
Tragegestell|Bare pack frame|25|p
Seesack|Sailor duffel|0|p
Teigrolle|Rolling pin|40|f
Trekkingrucksack|Trekking pack|70|p
Schatztruhe|Treasure chest|110|p
Käferpanzer|Beetle shell pack|170|p
Glas mit Fisch|Fish tank pack|kk_12:1800|p
Glas mit Käfer|Bug jar pack|140|p
Bienenkorb-Pack|Beehive pack|zg_10_zkrabb:120|p
Korb voller Äpfel|Fruit basket|drop:70|p
Pilzsammler|Forager basket|lv:36|p
Brotkorb|Bread basket|p_mate:12|p
Rucksack mit Teddy|Teddy backpack|hund5:3|p
Feldfunk|Field radio pack|150|p
Sanitätskiste|Medic crate|kk_1:1800|p
Bierfass mit Hahn|Tapped keg|90|p
Giftmülltonne|Toxic trash can|80|p
Gitarrenkoffer|Guitar case|lv:14|p
Banjo|Banjo|70|f
Trommel|Snare drum|60|p
Tuba|Tuba|80|
Alter Fernseher|Old TV pack|180|p
Riesenkassette|Giant cassette|60|p
Riesenwürfel|Giant die|160|p
Donut XL|Giant donut|p_mate:7|p
Pizzastück XL|Giant pizza slice|g_zfett:35|p
Riesenburger|Giant burger|180|p
Eistüte XL|Giant ice cream|140|p
Ananas XL|Giant pineapple|kk_12:2500|p
Kaktus im Topf|Potted cactus|mi_zlauf:3|p
Riesenschlüssel|Giant key|100|f
Riesenschrauber|Giant wrench|turm:500|f
Zahnrad XL|Giant gear|160|f
Tennisschläger|Racket|p_wind:10|f
Skier|Skis|110|f
Bogen und Pfeile|Hunting bow|190|f
Speerträger|Spear carrier|70|f
Dreizack|Trident|70|f
Zweihänder|Greatsword|g_zpanzer:40|f
Krummsäbel|Scimitar|100|f
Doppelaxt|Double axe|120|f
Morgenstern|Morning star|p_klinge:9|f
Sense|Scythe|kk_8:4000|f
Bischofsstab|Wizard staff|1m_uk_c_klon:15|f
Buntes Surfbrett|Retro surfboard|170|f
Snowboard|Snowboard|lv:24|f
Longboard|Longboard|160|f
Ritterschild|Heater shield|90|f
Drachenschild|Kite shield|80|f
Rundschild Wolf|Wolf round shield|110|f
Turmschild|Tower shield|120|f
Warnschild Zombie|Zombie crossing|nukk:30|f
Strahlenschild|Fallout sign|70|f
Verbotsschild|Dead end sign|160|f
Totenkopfflagge|Jolly flag|140|f
Regenbogenflagge|Colour stripe flag|spr:180|f
Zielflagge|Checkered flag|190|f
Banner des Raben|Raven banner|90|f
Superheldencape|Hero cape|190|
Fledermauscape|Batwing cape|170|
Königsmantel|Royal mantle|ausg:200000|
Streifencape|Carnival cape|140|
Sternencape|Starry cape|170|
Tarncape|Camo cloak|k_mg:1800|
Schmetterling klein|Monarch wings|160|f
Mottenflügel|Moth wings|zg_8_zschrei:22|f
Libellenflügel|Dragonfly wings|kk_12:4000|f
Cartoonflügel|Cartoon wings|lv:50|f
Ahornflügel|Maple wings|mi_zjagd:4|f
Taubenflügel|Dove wings|zk:4000|f
Fuchsrute|Fox tail|80|f
Teufelsschwanz|Devil tail|kk_5:1800|f
Löwenschwanz|Lion tail|80|f
Echsenschwanz|Lizard tail|60|f
Papageienfreund|Shoulder parrot|80|a@schulter
Schulterkatze|Shoulder cat|90|a@schulter
Schultereule|Shoulder owl|kb_8:6|a@schulter
Schulterratte|Shoulder rat|tuer:45|a@schulter
Schulterfrosch|Shoulder frog|170|a@schulter
Schulterspinne|Shoulder spider|190|a@schulter
Kürbis am Gürtel|Hip pumpkin|110|a@huefte
Totenkopf Hüfte|Hip skull|150|a@huefte
Granatenbündel|Grenade bundle|kk_2:4000|a@huefte
Trankflasche|Hip flask|160|a@huefte
Megafon|Megaphone|100|a@huefte
Hüftbeil|Belt hatchet|kk_10:2800|a@huefte
Wecker-Rucksack|Alarm clock pack|360|p
Zeitbombe|Time bomb pack|320|p
Raketenbündel|Missile rack|400|p
Funkmast|Radio tower|240|p
Satellitenanlage|Dish array|uk_c_zeit:500|p
Laborrucksack|Mad lab pack|280|p
Zuckerwattemaschine|Cotton candy cloud|pl:2025|p
Goldfass|Cash barrel|verd:550000|p
Grabsteinträger|Tombstone bearer|520|f
Kerzenaltar|Candle altar|1m_mk_hirn:55|p
Vogelkäfig|Bird cage|dunkk:450|p
Lautsprecherturm|Speaker tower|260|p
Plattenspieler|Turntable pack|560|p
Teddybär groß|Clinging teddy|260|p
Riesenspinne|Giant spider|420|
Grabschhände|Clinging hands|220|f
Krake am Rücken|Octopus hug|zg_12_zgreif:90|
Riesenschnecke|Snail shell|meter:45000|
Igelstacheln|Hedgehog back|pl:1010|
Marienkäfer|Ladybug shell|b_mutter:4|
Goldschildkröte|Golden tortoise|zg_12_zgreif:80|
Rabenschwingen|Raven wings|1m_sauber:4|f
Falkenflügel|Falcon wings|460|f
Pfauenrad|Peacock fan|kk_6:9000|
Lederschwingen|Leather bat wings|320|f
Zerfetzte Schwingen|Tattered wings|360|f
Pfauenfalter|Peacock butterfly|kk_10:5000|f
Schwalbenschwanz|Swallowtail|360|f
Totenkopfmotte|Death moth|instk:600|f
Herzflügel|Heart wings|380|f
Drachenflügel Papier|Kite dragon wings|drop:80|f
Knochenhände|Skeletal hands|380|f
Messerflügel|Knife wings|mk_saege:350|f
Schraubenflügel|Wrench wings|540|f
Astflügel|Branch wings|260|f
Klingenkreuz|Crossed katanas|mk_saege:750|f
Kreuzäxte|Crossed axes|kk_11:9000|f
Zackenschwert|Jagged blade|440|f
Flammenschwert kalt|Wavy blade|240|f
Sägeschwert|Saw sword|messer:900|f
Henkersaxt|Executioner axe|280|f
Riesengabel|Giant fork|kr_4:15|f
Riesenlutscher|Giant lollipop|kk_4:9000|f
Zeusblitz|Bolt spear|300|f
Kreuz des Pilgers|Carried cross|240|f
Anker der Tiefe|Rusty anchor|zg_12_zkrabb:450|f
Banner der Toten|Undead banner|pl:3040|f
Kriegsbanner|War banner|520|f
Schädelcape|Skull cape|560|
Spinnennetzcape|Web cape|500|
Rabenfedercape|Feather mantle|340|
Kettenmantel|Gold chain mantle|uk_p_kasse:2500|
Zirkuszelt|Big top cape|540|
Skorpionschwanz|Scorpion tail|560|f
Drachenschwanz|Dragon tail|mk_streu:800|f
Fünfschweif|Five tail fan|500|f
Totenkopf-Schulter|Skull pauldron|440|a@schulter
Stachelschulter|Spike pauldron|420|a@schulter
Laternenträger|Hip soul lantern|240|a@huefte
Schulterteufel|Shoulder devil|uk_c_feuer:350|a@schulter
Schultergeist|Shoulder ghost|uk_c_geist:280|a@schulter
Pilzschulter|Mushroom shoulder|280|a@schulter
Buch der Flüche|Cursed tome|mk_hirn:500|a@huefte
Hüftschädel-Trio|Skull trio|b_brecher:4|a@huefte
Blechflügel|Riveted wings|km_b:1|f
Totenflügel|Bone wings|b_brecher:8|f
Eisscherbenflügel|Ice shard wings|uk_p_doppel:12000|f
Dornenflügel|Bramble wings|nahk:4500|f
Patronenflügel|Bullet wings|schuesse:65000|f
Dolchflügel|Dagger wings|1150|f
Neonschwingen|Neon outline wings|pl:11050|f
Neonfalter|Neon butterfly|pl:12010|f
Neonzacken-Flügel|Neon shard wings|kk_0:22000|f
Leuchtrippen|Neon ribs|b_brecher:15|f
Leiterbahnflügel|Circuit wings|mi_zrepa:25|f
Düsenrucksack Retro|Retro jet pack|kk_6:12000|p
Dampfkessel|Steam boiler|900|p
Teslarucksack|Tesla pack|strom:20|p
Atommüll|Waste hauler|pl:10035|p
Giftrucksack|Bio tank|mk_gas:2000|p
Flammenwerfertank|Pyro tanks|mi_zboeller:15|p
Discorucksack|Disco pack|alleperk:12|p
DJ-Pult|DJ deck pack|pl:6030|p
Spielhalle|Arcade cabinet|p_echo:65|p
Pixelherz-Tafel|LED heart board|alleperk:15|p
Pixelschädel-Tafel|LED skull board|zk:20000|p
Pixelflamme-Tafel|LED fire board|pl:9020|p
Pixelkatze-Tafel|LED cat board|pl:7045|p
Pixelgeist-Tafel|LED ghost board|1950|p
Schwarzmarktwagen|Black market pack|pl:5015|p
Sargträger|Glowing coffin|1050|f
Zauberspiegel|Portal frame|pl:4000|f
Runenklinge|Rune blade|kk_1:18000|f
Giftklinge|Venom blade|1300|f
Zwillingslichter|Crossed light blades|1m_weit:120|f
Sägeträger|Chainsaw carry|uk_p_klinge:9000|f
Minigun|Minigun carry|munik:65|f
Riesenhand|Zombie hand rising|pl:8005|
Augenrucksack|Watcher pack|1m_letzk:20|p
Bienenschwarmmantel|Swarm cape|1m_g_zkrabb:45|
Neoncape|Neon trim cape|p_mate:35|
Flammencape|Flame hem cape|mk_napalm:1200|
Gewittercape|Storm cape|kk_11:10000|
Kraken-Arme|Kraken arms|b_krake:7|
Robotergreifer|Claw arms|mi_zrepa:15|
Kristallrücken|Crystal back|p_glueck:40|
Drachenbaby|Baby dragon|1m_mk_streu:120|a@schulter
Schulterkanone|Shoulder cannon|k_mg:12000|a@schulter
Roboterbegleiter|Shoulder robot|1m_mk_werk:150|a@schulter
Plasmafackel|Hip plasma torch|1m_k5:150|a@huefte
Flammenflügel|Blazing wings|pl:18045|f
Plasmaschwingen|Plasma wings|1m_mk_plasma:220|f
Laserklingenflügel|Laser blade wings|pl:20020|f
Drachenlord|Dragon lord wings|km_c:1|f
Engel des Lichts|Angel of light|zg_5_zschrei:550|f
Eisdrachenflügel|Frost dragon wings|pl:15000|f
Goldene Schwingen|Golden wings|pl:17030|f
Neon-Phönix|Neon phoenix|km_a:1|f
Nachtfalterkönigin|Moth queen|pl:16015|f
Galaxiefalter|Galaxy butterfly|kk_6:30000|f
Kristallschwingen|Crystal wings|k5:5000|f
Sägeflügel|Buzzsaw wings|km_i:3|f
Raketenstation|Rocket station|zg_2_zknall:1000|p
Ionenantrieb|Ion thruster|pu_bombe:90|p
Vulkanpack|Volcano pack|zg_5_zknall:2000|p
Seelenreaktor|Soul reactor|pl:21035|p
Reaktorturm|Reactor pack|pl:14040|p
Blutmondsense|Blood moon scythe|1m_g_zfett:22|f
Donnerhammer|Thunder hammer|1m_mk_blitz:220|f
Höllenklinge|Hellblade|gran:4500|f
Disco-Engel|Mirror angel wings|pl:13025|f
Mechaspinne|Mecha spider legs|pl:22050|
Totenkaiserbanner|Banner of bones|pl:24025|f
Netzwerkkern|Server core pack|pl:23010|p
Feuergeist Schulter|Fire spirit|zg_3_zfett:1000|a@schulter
Kristallkrähe|Crystal raven|pl:19005|a@schulter
Phönix|Phoenix wings|pl:28030|f
Erzdämon|Archdemon|1m_mk_napalm:400|f
Seraphenschwingen|Six seraph wings|1m_uk_c_zeit:180|f
Eiszeitdrache|Ice age dragon|pl:25040|f
Leerenschwingen|Void wings|km_g:5|f
Totenreich|Wings of the dead|pl:26000|f
Supernova|Supernova wings|pl:27015|f
Mechagott|Mecha god wings|pl:30005|f
Krakenthron|Kraken throne|pl:29045|
Donnerengel|Angel of storms|mi_zgen:75|f
Neon-Imperator|Neon emperor wings|perk:900|f
Weltenbrand|World ablaze cape|bodenk:900|
Windmühle|Windmill|360|
Schneemann|Snowman buddy|mk_frost:500|p
Ballonstrauß|Balloon bunch|kk_0:4000|
Hundehütte|Doghouse|320|p
Ersatzrad|Spare wheel|70|p
Rettungsinsel|Life raft roll|180|p
Schwingen des Schöpfers|Wings of the Creator|macher:1|f`};
const KZ={haar:'nha',top:'nto',hose:'nho',guertel:'ngu',schuh:'nsc',hand:'nhd',hut:'nhu',brille:'nge',ohr:'noh',schmuck:'nsm',ruecken:'nru'};
export const NEU={},NAMEN_N={},PREIS_N={},INFO={},ANB=[];
for(const s in TEXT){const l=NEU[s]=[];TEXT[s].split('\n').forEach((q,i)=>{const[de,en,p,f='']=q.split('|'),k=KZ[s]+(i+1),n=s==='hand'?'h_'+k:k,a=s==='ruecken'&&f.includes('a');NAMEN_N[n]=[de,en];const c=p.split(':');PREIS_N[n]=c[1]?[c[0],+c[1]]:+p;INFO[n]=INFO[k]={s:a?'anbau':s,k,f,o:(/@(\w+)/.exec(f)||[])[1]||''};if(a)ANB.push(n);else l.push(n)})}
import{haenge}from'./kleidzom.js?v=e07f95d6';haenge(TEXT,KZ,NEU,NAMEN_N,PREIS_N,INFO);import{haengeD}from'./kleiddev.js?v=e07f95d6';export{nurFuer}from'./kleiddev.js?v=e07f95d6';haengeD(KZ,NEU,NAMEN_N,PREIS_N,INFO,ANB);import{haengeP}from'./prestige.js?v=e07f95d6';haengeP(KZ,NEU,NAMEN_N,PREIS_N,INFO,ANB,TEXT);
export const istNeu=n=>n in INFO,merk=(n,c)=>n in INFO&&INFO[n].f.split('@')[0].includes(c),platz=n=>INFO[n]?.o;
export const PREISE_NACH={};for(const n in PREIS_N){const p=PREIS_N[n];if(Array.isArray(p))(PREISE_NACH[p[0]]??=[]).push(n)}
/* Alle neuen Teile hinten an die Garderobe haengen. Netz und Bild entstehen erst, wenn man sie braucht */
export function erweitere(J){for(const g of['m','w'])for(const k in INFO){const{s,f}=INFO[k];if(s==='schmuck'||s==='guertel'||k.startsWith('h_'))continue;const T=J.teile[g][s];if(T[k]?.neu)continue;const e=T[k]={d:'*'+k+'_'+g,neu:1};if(['haar','top','hose','schuh','hand'].includes(s)||f.split('@')[0].includes('t'))e.t='*'+k+'_'+g;if(s==='top'&&f.includes('g'))e.z=1}return J}
let MOD=null,mp=null;export const modul=()=>MOD;
export const lade=()=>MOD?Promise.resolve(MOD):mp??=import(new URL('./kleidbau.js'+new URL(import.meta.url).search,import.meta.url)).then(async m=>{await m.bereite();return MOD=m}).catch(f=>{mp=null;throw f});
const teil=(J,d)=>{const i=d.lastIndexOf('_'),k=d.slice(1,i),g=d.slice(i+1);return{k,g,s:INFO[k].s,e:J.teile[g][INFO[k].s][k]}};
export async function netz(d,J,bin){const m=await lade(),q=teil(J,d),r=await m.netz(q.k,q.g,q.s,J,bin);Object.assign(q.e,r.e);return r.dv}
export async function stoff(d,J,bin,bild){const m=await lade(),q=teil(J,d);return m.stoff(q.k,q.g,q.s,J,bin,bild)}
/* Vorschaubild: Bogen und Platz darin, 64 Kacheln je Bild, 8 Spalten */
const NACHG=['haar','top','hose'];export function kachel(bogen,n){const q=INFO[n];if(!q)return null;if(q.pset!==undefined){const i=q.platz&63;return{url:`figuren/bilder/n_prest_${bogen[0]}_${q.platz>>6}.webp`,x:i%8/7*100,y:(i>>3)/7*100}}if(q.dev){const i=q.platz;return{url:`figuren/bilder/n_dev_${bogen[0]}.webp`,x:i%8/7*100,y:(i>>3)/7*100}}const g=bogen[0],s=q.s==='anbau'?'ruecken':q.s,i=+(q.basis||q.k).slice(3)-1,b=i>>6,p=i&63;return{url:`figuren/bilder/n_${s}${NACHG.includes(s)?'_'+g:''}_${b}.webp?v=e07f95d6`,x:p%8/7*100,y:(p>>3)/7*100}}
