// Posen fuer Menue, Lobby und Profil. Jede Pose ist ein kleiner Bauplan aus Armen, Beinen und Oberkoerper; daraus entstehen 15 Gelenkpunkte,
// aus denen ragdoll.js dieselben 20 Knochen rechnet wie bei einem fallenden Koerper. 1 bis 250 stehen, 251 bis 400 bewegen sich.
import*as Rag from'./ragdoll.js?v=95e4ee1c';
/* Richtungen: nach aussen, nach oben, nach vorn. Oberarm, Unterarm */
const ARM={0:[.15,-1,0,.08,-1,.12],1:[.75,-.65,-.15,-.8,-.45,.35],2:[.12,-.85,.45,-.9,.12,.32],3:[.25,1,0,.1,1,0],4:[.95,.12,.1,0,1,.1],5:[1,0,0,1,0,0],6:[.1,0,1,0,.05,1],7:[.85,.45,.1,.15,1,.1],8:[.9,.2,.35,-.85,.45,.12],9:[.75,.75,-.1,-.85,-.05,-.5],a:[.3,-.85,.35,-.5,.6,.65],b:[.15,-.8,.55,.1,.15,1],c:[.7,.6,.35,.7,.65,.3],d:[.35,-.9,-.35,-.7,-.35,-.5],e:[.15,-.75,.65,-.35,.95,.2],f:[.1,.1,1,.05,-.12,1],g:[-.15,-.3,.9,-.35,.12,1],h:[-.5,.35,.8,-.8,.5,.25],i:[.75,-.65,0,.7,-.7,.1],j:[.6,-.7,.4,-.6,-.3,.75],k:[.25,.1,.95,-.45,.65,-.45],l:[.35,-.6,.6,-.1,.5,.85],m:[.25,-.75,.6,-.65,.6,.45],n:[.35,-.85,.1,.85,.25,.45],o:[.55,-.45,.4,-.25,1,-.05],p:[.55,-.6,.45,-.7,-.5,.55],q:[.35,-.8,.45,-.9,.2,.38],r:[.55,-.2,-.8,.45,-.1,-.85],s:[.7,.7,0,.75,.7,0],t:[.7,.4,.6,-.55,.8,-.05]};
/* Beine: links Oberschenkel, links Unterschenkel, rechts beides, wie hoch er schwebt */
const y2=(a,b)=>[...a,...b,...a,...b],BEIN={a:[...y2([.1,-1,0],[.05,-1,0]),0],b:[...y2([.4,-1,0],[.33,-1,0]),0],c:[.04,-1,-.03,.02,-1,0,.28,-1,.28,.18,-1,-.12,0],d:[.1,-.5,.85,0,-1,-.08,.15,-.8,-.6,.1,-.65,-.75,0],e:[.9,-.6,.2,.15,-1,0,.75,-.75,0,.75,-.75,0,0],f:[...y2([.6,-.25,.75],[.1,-1,-.3]),0],g:[.12,-.05,1,0,-1,0,.1,-1,-.1,.05,-.12,-1,0],h:[...y2([.2,-1,.15],[.05,-.1,-1]),0],i:[.02,-1,0,.02,-1,0,.3,-.2,.9,-.3,-1,-.25,0],j:[.08,-1,-.12,.05,-1,-.1,.2,.12,1,.1,.15,1,0],k:[...y2([.85,-.12,.5],[-.85,-.1,.42]),0],l:[...y2([.25,-.08,1],[.08,-1,0]),0],m:[-.1,-1,.14,-.05,-1,.05,.02,-1,-.08,.02,-1,-.05,0],n:[...y2([.22,-.4,.85],[.1,-.55,-.8]),.5],o:[...y2([.7,-.75,0],[.7,-.75,0]),.34],p:[.1,-.35,.95,.05,-1,-.2,.1,-.85,-.5,.05,-.1,-1,.06],q:[.03,-1,0,.03,-1,0,.15,-.12,-1,.1,.05,-1,0],r:[.02,-.06,1,0,-.04,1,.02,-.06,-1,0,-.04,-1,0],s:[...y2([.85,-.12,.5],[-.85,-.1,.42]),.55],t:[.03,-1,0,.03,-1,0,.1,-1,-.12,.05,.05,-1,0],u:[...y2([-.05,-.95,.28],[.32,-1,-.2]),0],v:[.15,-.72,.7,.05,-.9,-.5,.12,-.55,.35,.1,-.75,-.75,0]};
/* Oberkoerper: vor, seitlich, gedreht, Kopf vor, Kopf gedreht, Kopf geneigt */
const RUMPF={'.':[0,0,0,0,0,0],f:[.26,0,0,-.12,0,0],F:[.72,0,0,-.2,0,0],b:[-.18,0,0,.08,0,0],B:[-.42,0,0,-.22,0,0],l:[0,.24,0,0,0,.14],r:[0,-.24,0,0,0,-.14],t:[0,0,.5,0,-.35,0],T:[0,0,-.5,0,.35,0],n:[.05,0,0,.42,0,0],u:[-.05,0,0,-.34,0,0],L:[0,0,.1,0,.65,0],R:[0,0,-.1,0,-.65,0],h:[0,.05,0,.05,0,.34]};
const S=Math.sin,C=Math.cos,no=v=>{const l=Math.hypot(...v)||1;return v.map(q=>q/l)},ZEILE=(a,c,sp)=>{const l=c.split('|'),k=l[2].replace(/ /g,'').split('>');return{n:[l[0],l[1]],k,s:+l[3]||1,x:l[4]||''}};
const SR=`Locker|At Ease|00c.
Superheld|Superhero|11bu
Verschränkt|Arms Crossed|22b.
Sieger|Winner|ssbu
Bizeps|Biceps|44b.
Flugzeug|Aeroplane|55a.
Du da!|You There!|16cn
Hallo|Hello|07c.
Salut|Salute|08a.
Sonnenbad|Sunbathing|99cb
Treuherz|Loyal Heart|0qa.
Bitte sehr|Here You Go|bbaf
Himmelszeiger|Skyward|1cbu
Butler|Butler|dbaf
Denker|Thinker|2ech
Schlafwandler|Sleepwalker|ffan
Dab|Dab|hcbL
Bodybuilder|Bodybuilder|jjbf
Facepalm|Facepalm|0kcn
Deckung|Guard Up|llcf
Danke|Thank You|mmaf
Keine Ahnung|No Idea|nnah
Telefonat|Phone Call|1ocR
Disco|Disco|pcbu
Adler|Eagle|rrif
Hutgruß|Tip of the Hat|dtaf
Ausfallschritt|Lunge|11d.
Kung-Fu|Kung Fu|s6i.
Tiefe Hocke|Deep Squat|llff
Antrag|Proposal|dbgu
Ritterschlag|Knighted|0qgn
Kniefall|On Your Knees|sshu
Gebet|Prayer|mmhn
Flamingo|Flamingo|55iu
Hoher Tritt|High Kick|lljb
Lotussitz|Lotus|nnk.
Unsichtbarer Stuhl|Invisible Chair|22l.
Überkreuzt|Cross-Legged|dem.
Hocksprung|Tuck Jump|ssnu
Hampelmann|Star Jump|sso.
Sprinter|Sprinter|rlpf
Ballett|Ballet|c5q.
Spagat|Splits|s5ru
Schwebender Mönch|Floating Monk|mms.
Pin-up|Pin-up|91th
X-Beine|Knock-Kneed|qqun
Eisläufer|Speed Skater|rlvf
Schurke|Villain|2evL
Revolverheld|Gunslinger|iibn
Kapitulation|Surrender|77an
Freiheitsstatue|Statue of Liberty|q3a.
Bogenschütze|Archer|61bT
Fechter|Fencer|76dT
Boxer|Prizefighter|6lcT
Matador|Matador|1hmT
Golfer|Golfer|ihbf
Surfer|Surfer|5bef
Skateboarder|Skateboarder|i5ff
Kellner|Waiter|dba.
Dirigent|Conductor|c7bu
Rockstar|Rock Star|3pbB
Luftgitarre|Air Guitar|6pdB
Verbeugung|Bow|dqmF
Große Verbeugung|Grand Bow|rrmF
Hofknicks|Curtsy|iivn
Roboter|Robot|4ba.
Ägypter|Egyptian|4pat
Pharaonengang|Pharaoh Walk|7pdt
Vogelscheuche|Scarecrow|55bh
Scharfschütze|Sharpshooter|gggT
Doppelpistole|Dual Pistols|66b.
Agent|Secret Agent|2gc.
Türsteher|Doorman|ddb.
Bodyguard|Bodyguard|dobL
Chef|Boss|1dbu
Vordrängler|Pushing In|bfdf
Anführer|Leader|16du
Trommler|Drumming|bbff
Priester|Preacher|nnbu
Hypnotiseur|Hypnotist|f7bn
Zauberer|Wizard|c6dn
Magischer Kreis|Magic Circle|ccdu
Feuerball|Fireball Throw|ffdn
Kampfansage|Challenge|1abn
Faust hoch|Fist Up|03bu
Doppelfaust|Double Fists|33bu
Siegessprung|Victory Leap|33nu
Freudensprung|Jump for Joy|3snB
Anlauf|Run-Up|lrpn
Vollsprint|Full Sprint|brpF
Ausgebremst|Hard Stop|55dB
Rückwärtsgang|Backpedal|ffdB
Erschrocken|Startled|77cB
Panik|Panic|99pu
Verlegen|Shy|9dun
Schüchtern|Bashful|ddun
Nachdenklich|Pensive|dean
Gelangweilt|Bored|0elF
Müde|Tired|00cF
Kopfschmerz|Headache|kkan
Weinend|Crying|kkhn
Lachend|Laughing|qqbB
Auslachen|Mocking|q6cB
Zeigen und Lachen|Point and Laugh|q6mB
Schulterblick|Over the Shoulder|11cT
Laufsteg|Catwalk|10mt
Model|Model|91mt
Diva|Diva|t1mb
Kussmund|Blowing Kisses|1etf
Schmachtend|Yearning|bqtu
Tango|Tango|5bdB
Walzer|Waltz|b4ct
Flamenco|Flamenco|3dtt
Breakdance|Breakdance|i3eB
Moonwalk|Moonwalk|t0dn
Vogue|Vogue|9ket
Cancan|Can-Can|11jb
Limbo|Limbo|55fB
Twist|Twist|llut
Y-Pose|Y Pose|ssa.
Baum|Tree Pose|33i.
Krieger|Warrior|55dt
Kobra|Cobra Pose|iihB
Taucher|Diver|33fF
Skifahrer|Skier|ppff
Abfahrt|Downhill|rrfF
Schwimmer|Swimmer|3raf
Kletterer|Climber|3bif
Seiltänzer|Tightrope|55mf
Basketballwurf|Jump Shot|39ou
Dunking|Slam Dunk|3inu
Torwart|Goalkeeper|sseL
Torjubel|Goal Celebration|ssdB
Knierutscher|Knee Slide|sshB
Aufschlag|Tennis Serve|c9cB
Diskuswerfer|Discus Thrower|5reT
Speerwerfer|Javelin|69dB
Kugelstoßer|Shot Put|coeR
Gewichtheber|Weightlifter|33f.
Kniebeuge|Squat Rep|bbf.
Reckturner|Gymnast|33qu
Karate|Karate|l1dn
Kranich|Crane|rriu
Tritt nach vorn|Front Kick|1ljn
Sumo|Sumo|iifn
Ninja|Ninja|mmvn
Schatten|Shadow|hrgn
Meditation|Meditation|iik.
Lagerfeuer|By the Fire|bbkn
Picknick|Picnic|3ikh
Sitzstreik|Sit-In|22kn
Vorlesen|Story Time|bekn
Chillen|Chilling|99kb
Thron|Throne|iilb
Klavier|Piano|bblf
Lenkrad|At the Wheel|fflB
Wartezimmer|Waiting Room|2elh
Pause|Break|09lb
Hockersitz|Bar Stool|1eln
Schwebend|Levitating|iioB
Engel|Angel|sssu
Sturzflug|Nosedive|rroF
Hexenflug|Broom Flight|bblF
Fallschirm|Parachute|77nu
Weltraum|Zero G|7bnB
Marionette|Puppet|44uF
Kaputte Puppe|Broken Doll|4iuh
Zombie|Zombie|fbdh
Untote Wut|Undead Rage|f7fn
Mumie|Mummy Walk|ffbh
Vampir|Vampire|22aB
Werwolf|Werewolf|44fB
Teufel|Devilish|41fn
Geist|Ghost|ffoh
Krake|Kraken|nbet
Krabbe|Crab|44en
Huhn|Chicken|11un
Affe|Ape|iifF
Bär|Bear|77fn
Katze|Cat|lbmh
Hase|Bunny|aafu
Känguru|Kangaroo|aanf
Pinguin|Penguin|iian
Storch|Stork|11iu
Schwan|Swan|cdqu
Stier|Bull|ppdF
Reiter|Rider|b7fu
Lasso|Lasso|13fL
Cowboy|Cowboy|11ef
Sheriff|Lawman|1tb.
Duell|Showdown|i1bn
Schnellzieher|Quick Draw|1ben
Pirat|Pirate|31gu
Ausguck|Lookout|18gL
Kapitän|Captain|8dbu
Marschall|Marshal|d8gu
Wachsoldat|Sentry|0aau
Trompeter|Trumpeter|1lbu
Fahnenträger|Flag Bearer|3adu
Polizei|Police|15a.
Verkehrspolizist|Traffic Cop|53a.
Lotse|Marshaller|35bL
Halt!|Stop!|0fdn
Hier lang|This Way|15cR
Folgt mir|Follow Me|c1pR
Ruhe bitte|Quiet Please|decf
Geheimnis|Secret|demL
Lauscher|Eavesdropper|2otL
Selfie|Selfie|1cth
Fotograf|Photographer|kkgn
Filmstar|Film Star|17mh
Regisseur|Director|hhaf
Bildhauer|Sculpture|qcmt
Venus|Venus|qith
David|David|a0cL
Atlas|Atlas|sslF
Denkmal|Monument|q6gu
Reiterstandbild|Equestrian|a6lu
Galionsfigur|Figurehead|rrdu
Pokal|Trophy|33au
Olympisch|Olympic Torch|13pu
Marathonläufer|Marathon Finish|sspB
Zieleinlauf|Photo Finish|55pB
Staffel|Relay|rbpT
Hürde|Hurdler|56jf
Bockspringer|Leapfrog|ppoF
Seilspringen|Jump Rope|iinu
Yoga|Yoga|mmiu
Halbmond|Half Moon|3iqL
Herabschauend|Folded Over|00bF
Dehnen|Stretching|31bl
Seitbeuge|Side Bend|13br
Rückendehnung|Back Stretch|ddbB
Aufwärmen|Warm-Up|11bl
Muskelkater|Sore|d1uF
Triumphator|Conqueror|s1gu
Bescheiden|Humble|0qmn
Gentleman|Gentleman|dbmF
Charmeur|Charmer|tbcf
Türöffner|After You|d5cF
Umarmung|Hug|nndf
Komm her|Come Here|bbbu
Bleib weg|Stay Back|ffcB
Trotzig|Defiant|22dT
Stolz|Proud|11du
Beleidigt|Sulking|22cT
Eifersüchtig|Jealous|21mR
Ratlos|Puzzled|n9uh
Aha!|Aha!|13cL
Moment mal|Hold On|17bn
Prost|Cheers|1lcb
Barkeeper|Bartender|pbcf
Kaffeepause|Coffee Break|dlmh
Koch|Chef|1bcL
Tablettträger|Tray Up|7dmu
Handwerker|Handyman|1adf
Hammerschlag|Hammer Blow|09dF
Schmied|At the Anvil|b9bf
Gärtner|Gardener|bbgn
Angler|Angler|gglb
Schatzsucher|Treasure Hunter|kbgF
Detektiv|Detective|dbvn
Einbrecher|Burglar|bfvF
Schleicher|Sneaky|aavF
Auf Zehenspitzen|On Tiptoe|lltn
Hinterhalt|Ambush|brgn
Spion|Spy|h1vL
Letzter Mann|Last One Standing|03gn
Legende|Legend|sadB`.split('\n'),AR=`Winken|Waving|07a.>08ah|.7
Applaus|Applause|mma.>bba.|.35
Headbanger|Headbanger|44bF>44bu|.4
Bizepspumpe|Curl Pump|44b.>iibn|.9
Hampeln|Jumping Jacks|ssou>00a.|.7
Kniebeugen|Squats|bba.>bbf.|1.2
Robotertanz|Robot Dance|4ba.>b4a.>i4aL>4iaR|2.4
Discofieber|Disco Fever|1cbu>pcbn|.8
Schulterwurf|Shoulder Shake|nnah>00aL|.6
Boxtraining|Shadow Boxing|6lcT>l6ct|.7
Seilsprung|Rope Skipping|iia.>iinu|.5
Flossen|Floss|liat>ilaT|.5
Laola|Mexican Wave|bbfn>ssau|1.4
Zombiegang|Zombie Walk|ffcl>ffmr|1.4
Hühnertanz|Chicken Dance|11un>rrun|.5
Luftgitarrensolo|Guitar Solo|6pdB>6bdF|.6
Trommelsolo|Drum Solo|4bbf>b4bf|.35
Atemübung|Breathing|iiku>nnkb|3
Schwebeyoga|Hover Yoga|mms.>nnsu|3.2
Verneigung|Taking a Bow|ssbu>dqmF|2.2
Salutieren|Saluting|00a.>08a.|1.4
Kopfschütteln|Shaking Head|22aL>22aR|.7
Nicken|Nodding|11an>11au|.7
Lachkrampf|Laughing Fit|qqbB>qqcF|.5
Heulkrampf|Sobbing|kkhn>kkhF|.7
Tippen|Typing|bblf>ablf|.3
Fliegen|Flying|55of>rrof|1
Flügelschlag|Wing Beat|ssau>iiau|.7
Karatekombo|Karate Combo|6ldT>l6dt>llju|1.8
Hoher Kick|Kick Drill|llcf>llju|1
Moonwalker|Moonwalker|0pmb>p0ub|1
Breakbeat|Breakbeat|i3eB>3ieB|.8
Twisten|Twisting|lput>pluT|.5
Cancan-Reihe|Can-Can Line|11jb>11a.|.7
Ballettprobe|Ballet Rehearsal|33iu>55qu|2
Pirouette|Pirouette|bbi.>bbi.|1.1|s
Kreisel|Spinning Top|33mu>33mu|.7|s
Helikopter|Helicopter|55t.>55t.|.5|s
Lassowurf|Lasso Swing|13bL>1cbR>15bu|.9
Rodeo|Rodeo|b3fB>b7fF|.5
Reiten|Gallop|bbfn>bbfu|.4
Rudern|Rowing|ffkf>aakb|1.3
Schwimmen|Swimming|3raf>r3af|1.2
Klettern|Climbing|3bif>b3if|1.1
Paddeln|Paddling|hbkt>bhkT|1.2
Skilaufen|Skiing|ppfl>ppfr|.9
Surfen|Surfing|5bel>b5er|1.6
Skaten|Skating|rlvf>lrcf|1
Balancieren|Balancing|55ml>55mr|1.4
Seiltanz|Tightrope Act|cimr>icml|1.4
Hula|Hula|ibut>biuT|.9
Hüftschwung|Hip Swing|11ml>11cr|.8
Macarena|Macarena|ffa.>qqa.>99a.>11at|2.6
Ententanz|Duck Dance|mman>rrfn|.6
Polonaise|Conga|ffpl>ffcr|.7
Tango Nuevo|Tango Nuevo|5bdB>b5dF|1.8
Flamenco Fuego|Flamenco Fire|3dtt>d3tT|1.2
Volkstanz|Folk Dance|11jt>22cT|.8
Schuhplattler|Thigh Slapper|3iiu>i3iu|.6
Rave|Rave|3bbn>b3bu|.45
Hardstyle|Hardstyle|lbif>blcf|.4
Pogo|Mosh Pit|44nu>44ff|.45
Stampfer|Stomper|llif>llcn|.4
Wellenarm|Arm Wave|5ia.>c5ah>i5a.|1.6
Popping|Popping|4ibT>i4bt|.7
Lockerer Schritt|Two-Step|bacL>abcR|.7
Schnipsen|Finger Snap|l0ch>0lch|.7
DJ|DJ|b9bn>9bbn|.6
Scratchen|Scratching|bbaf>baaL|.35
Dirigieren|Conducting|c7bu>7cbn|1
Zauberspruch|Casting|ccbu>ffdn|1.4
Beschwörung|Summoning|iihn>sshB|2
Energieladung|Charging Up|jjfF>44fB|.8
Energiestrahl|Energy Beam|pabf>ffdf|1.3
Teleportieren|Teleporting|mman>ssou|1.2
Aufsteigen|Ascending|iiou>ssou|2.4
Kampfschrei|War Cry|44fn>ssfB|1
Brustklopfer|Chest Beater|q4fu>4qfu|.4
Gorilla|Gorilla|iiff>qqfB|.8
Schleichen|Sneaking|aavF>llcF|1.4
Umsehen|Looking Around|18gL>81gR|2
Ausschau|Scouting|08aL>08aR|2
Zielen|Taking Aim|ggaT>gggT|1.6
Schnellfeuer|Rapid Fire Pose|ggbf>ggbn|.2
Revolverdreh|Gun Spin|1bbn>1lbu|.6
Duellant bereit|Duel Ready|iibn>1ben|1.6
Säbelhieb|Sabre Slash|13dT>1ddt|.8
Schwerttanz|Sword Dance|cidt>icdT|1.2
Hammerwurf|Hammer Throw|33fu>bbfF|.9
Speerstoß|Spear Thrust|l9cb>6bdf|.9
Bogenschuss|Bow Shot|6lbT>69bT|1.5
Aufschlagen|Serving|c9cB>i6df|1.2
Dribbeln|Dribbling|1acf>1icf|.35
Korbleger|Layup|1bpn>13ou|1.1
Fallrückzieher|Overhead Kick|55jB>rrnB|1.1
Jonglieren|Juggling|blau>lbau|.4
Torschuss|Shooting|rlpB>lrjf|.9
Seilziehen|Tug of War|ggdB>ggdf|1
Sägen|Sawing|bidf>bdcf|.7
Hämmern|Hammering|b9bn>bbbf|.6
Graben|Digging|bbgF>cigf|1.1
Fegen|Sweeping|pbcl>bpcr|.8
Kochen|Cooking|1bcn>1lcn|.6
Servieren|Serving Up|d7mu>dbmF|1.8
Einschenken|Pouring|bbcn>lbch|1.6
Anstoßen|Raising a Toast|1lcu>13bu|1.4
Trinken|Drinking Up|1lcu>1ecB|1.4
Essen|Eating|belf>eelf|.8
Telefonieren|On the Phone|1ocL>nocR|1.6
Selfieserie|Selfie Spree|1cth>dcuh>ictl|2.1
Fotoshooting|Photo Shoot|91mt>1tcT>99cB|3
Laufstegdrehung|Runway Turn|10mt>91mT|1.6
Kusshand|Blown Kiss|1ecn>1bcu|1.4
Herz zeigen|Heart Hands|99au>mmau|1.4
Umwerben|Courting|qbhu>bqhu|1.8
Antragsteller|Will You?|dbgu>qbgn|1.8
Daumenkino|Flip Book|0ca.>c0a.>cca.>00a.|1.6
Marionettentanz|Puppet Dance|4iuh>i4uL|.7
Wackelpudding|Jelly|ibul>biur|.35
Schüttelfrost|The Shivers|qqun>qqan|.15
Stromstoß|Electric Shock|55bB>44bu|.12
Kitzelig|Ticklish|qqiF>qqmB|.35
Niesanfall|Sneezing|0kaB>0kaF|1
Gähnen|Yawning|0eaB>ceaB|2.2
Einnicken|Nodding Off|22an>22aF|2.4
Aufwachen|Waking Up|00aF>ssaB|2.4
Dehnübung|Stretch Routine|13bl>31br|2
Liegestütz|Push-Ups|bbhF>pphf|1
Hocktanz|Squat Dance|22ff>55ju|.55
Kosakentanz|Cossack Dance|22jn>22fu|.5
Sirtaki|Sirtaki|55mr>55iu|1
Irish Step|Irish Step|00iu>00tu|.35
Charleston|Charleston|liif>ilju|.55
Swing|Swing|b5cT>5bct|.7
Cha-Cha|Cha-Cha|llmL>llcR|.55
Samba|Samba|ccut>iiuT|.45
Capoeira|Capoeira|h3eF>3hju|1.2
Tai Chi|Tai Chi|bffR>fbeL|3
Qigong|Qigong|bbfn>ssfu|3
Kranichflug|Crane Flight|rriu>ssjb|1.4
Vogeltanz|Bird Dance|rrif>55tB|1
Spinnenlauf|Spider Crawl|45fF>54fF|.7
Krabbenlauf|Crab Walk|44el>44er|.6
Froschsprung|Frog Jump|bbff>ssou|.9
Hasenhüpfer|Bunny Hop|aafn>aanu|.6
Pinguinwatschel|Penguin Waddle|iial>iiar|.6
Bärentanz|Bear Dance|77cl>77cr|1
Drachenatmen|Dragon Roar|rrfB>ffdF|1.3
Geistertanz|Ghost Dance|ffol>ffor|1.6
Vampirauftritt|Vampire Entrance|h2an>ssaB|1.8
Heulender Wolf|Howling|11hn>oohB|1.8
Hexentanz|Witch Dance|n7jt>7niT|.8
Totentanz|Dance of the Dead|f0uL>0fuR|1
Friedhofsparty|Graveyard Party|f3ch>3fch|.7
Feuertanz|Fire Dance|cbiu>bciu|.6
Regentanz|Rain Dance|ssiB>bbtF|.8
Siegestanz|Victory Dance|3pcu>p3cu|.5
Pokalsieger|Trophy Lift|bbbn>33bB|1.4
Konfettiregen|Confetti Rain|sscB>nnau|1.4
Endgegner|Final Boss|jjfn>44bB|1.6`.split('\n');
/* aus 262 und 160 Entwuerfen bleiben die uebrig, die sich am deutlichsten unterscheiden */const WEG=new Set([244,169,206,233,58,139,142,196,133,232,253,162,163,249,236,96,119,91,203,1062,1118,1051,1104,1112,1124,1095,1119,1081,1106]);
export const PO=[...SR.filter((_,i)=>!WEG.has(i)).slice(0,250),...AR.filter((_,i)=>!WEG.has(1000+i)).slice(0,150)].map(l=>ZEILE(0,l));export const _alle=[SR,AR];
const VEK=new Map(),vek=c=>{let v=VEK.get(c);if(!v){const a=ARM[c[0]],b=ARM[c[1]];v=[...no(a.slice(0,3)),...no(a.slice(3)),...no(b.slice(0,3)),...no(b.slice(3)),...BEIN[c[2]],...RUMPF[c[3]]];VEK.set(c,v)}return v};
/* Haltung zur Zeit t: zwischen den Stationen weich hin und her */
export function haltung(p,t){const K=p.k;if(K.length<2)return vek(K[0]);const g=K.length===2?2:K.length,q=((t/p.s)%g+g)%g,i=Math.floor(q),f=q-i,e=f*f*(3-2*f),a=vek(K[i%K.length]),b=vek(K[(i+1)%K.length]);return a.map((v,j)=>v+(b[j]-v)*e)}
const mm=(A,B)=>B.map(v=>[0,1,2].map(r=>A[0][r]*v[0]+A[1][r]*v[1]+A[2][r]*v[2])),sp=(M,v)=>[0,1,2].map(r=>M[0][r]*v[0]+M[1][r]*v[1]+M[2][r]*v[2]),RX=a=>[[1,0,0],[0,C(a),S(a)],[0,-S(a),C(a)]],RY=a=>[[C(a),0,-S(a)],[0,1,0],[S(a),0,C(a)]],RZ=a=>[[C(a),S(a),0],[-S(a),C(a),0],[0,0,1]],zu=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
/* Schreibt die Pose in Reihe i der Knochentafel. k: Koerperbau (2 Mann, 3 Frau). Gibt die rechte Hand zurueck: Ort und Richtung des Unterarms */
/* weit: breite Figuren halten haengende Arme weiter vom Koerper weg */export const STEH={n:['',''],k:['00c.'],s:1,x:''};
export function stelle(i,k,p,t=0,atem=0,weit=0){const G=Rag.gestell(k),P=G.P,v=haltung(p,t).slice(),dreh=p.x==='s'?t/p.s*Math.PI:0,si=P[2][0]>0?1:-1,D=(o,s)=>no([v[o]*s,v[o+1],v[o+2]]),b=12,r=25;let[vor,sei,tw,kv,kd,kn]=v.slice(r,r+6);vor+=atem;if(weit)for(const o of[0,6]){const h=Math.max(0,-v[o+1]);v[o]+=weit*h;v[o+3]+=weit*.8*Math.max(0,-v[o+4]);if(v[o+3]<-.3)v[o+5]+=weit*.9}
 const M=mm(RY(tw),mm(RX(vor),RZ(-sei*si*si))),B=mm(RY(tw*.25),RX(vor*.25)),Q=Array(15),hm=[0,(P[0][1]+P[1][1])/2,(P[0][2]+P[1][2])/2],hz=-S(vor)*.24;
 for(const j of[0,1])Q[j]=zu(hm,sp(B,zu(P[j],hm,-1)));for(const j of[2,3,13])Q[j]=zu(hm,sp(M,zu(P[j],hm,-1)));Q[14]=zu(hm,sp(mm(B,RX(vor*.3)),zu(P[14],hm,-1)));
 const KO=mm(M,mm(RY(kd),mm(RX(kv),RZ(-kn))));Q[4]=zu(Q[13],sp(KO,zu(P[4],P[13],-1)));
 const arm=(s,e,h,o,q)=>{const a=sp(M,D(o,q)),f=sp(M,D(o+3,q));Q[e]=zu(Q[s],a,len(P[s],P[e]));Q[h]=zu(Q[e],f,len(P[e],P[h]));return f};arm(2,5,6,0,si);const fR=arm(3,7,8,6,-si);
 const bein=(s,e,h,o,q)=>{Q[e]=zu(Q[s],D(o,q),len(P[s],P[e]));Q[h]=zu(Q[e],D(o+3,q),len(P[e],P[h]))};const s0=P[0][0]>0?1:-1;bein(0,9,10,b,s0);bein(1,11,12,b+6,-s0);
 const luft=v[24],an=P[10][1],R_={0:.13,1:.13,4:.12,6:.05,8:.05,9:.065,10:an,11:.065,12:an,14:.12};let tief=9;for(const j in R_)tief=Math.min(tief,Q[j][1]-R_[j]);const dy=luft-tief,ez=(Q[10][2]+Q[12][2])/2,vz=luft>.1?-(Q[0][2]+Q[14][2])/2:-(ez*.5+(Q[0][2])*.5);for(const q of Q){q[1]+=dy;q[2]+=vz}
 const flach=j=>luft<.1&&Q[j][1]<an+.05,gier=(j,kn_)=>{const x=Q[j][0]-Q[kn_][0],h=Q[kn_===9?0:1],a=Math.atan2(Q[kn_][0]-h[0],Math.abs(Q[kn_][2]-h[2])+.35);return a*.7};
 if(dreh){const R=RY(dreh);for(let j=0;j<15;j++)Q[j]=sp(R,Q[j])}
 Rag.baue(Q,G,(Rag.PLATZ+i)*240,{kopf:dreh?mm(RY(dreh),KO):KO,fuss:[[10,9],[12,11]].map(([j,q])=>flach(j)?RY(gier(j,q)+dreh):null)});return{p:Q[8],f:dreh?sp(RY(dreh),fR):fR}}
/* 16 Zahlen (spaltenweise) fuer die Waffe in der rechten Hand, im Raum der Figur */
export function griff(h,g=1){const d=no(h.f),c=[0,1-d[1]**4,-d[1]],kr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],x=no(kr(c,d)),y=kr(d,x),p=zu(h.p,d,.085);return[x[0]*g,x[1]*g,x[2]*g,0,y[0]*g,y[1]*g,y[2]*g,0,d[0]*g,d[1]*g,d[2]*g,0,p[0],p[1],p[2],1]}
