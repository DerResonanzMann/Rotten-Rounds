// Posen fuer Menue, Lobby und Profil. Jede Pose ist ein kleiner Bauplan aus Armen, Beinen und Oberkoerper; daraus entstehen 15 Gelenkpunkte,
// aus denen ragdoll.js dieselben 20 Knochen rechnet wie bei einem fallenden Koerper. 1 bis 250 stehen, 251 bis 500 bewegen sich.
import*as Rag from'./ragdoll.js?v=c2b680d2';import{TAENZE}from'./taenze.js?v=c2b680d2';
/* Richtungen: nach aussen, nach oben, nach vorn. Oberarm, Unterarm */
const ARM={0:[.15,-1,0,.08,-1,.12],1:[.75,-.65,-.15,-.8,-.45,.35],2:[.12,-.85,.45,-.9,.12,.32],3:[.25,1,0,.1,1,0],4:[.95,.12,.1,0,1,.1],5:[1,0,0,1,0,0],6:[.1,0,1,0,.05,1],7:[.85,.45,.1,.15,1,.1],8:[.9,.2,.35,-.85,.45,.12],9:[.75,.75,-.1,-.85,-.05,-.5],a:[.3,-.85,.35,-.5,.6,.65],b:[.15,-.8,.55,.1,.15,1],c:[.7,.6,.35,.7,.65,.3],d:[.35,-.9,-.35,-.7,-.35,-.5],e:[.15,-.75,.65,-.35,.95,.2],f:[.1,.1,1,.05,-.12,1],g:[-.15,-.3,.9,-.35,.12,1],h:[-.5,.35,.8,-.8,.5,.25],i:[.75,-.65,0,.7,-.7,.1],j:[.6,-.7,.4,-.6,-.3,.75],k:[.25,.1,.95,-.45,.65,-.45],l:[.35,-.6,.6,-.1,.5,.85],m:[.25,-.75,.6,-.65,.6,.45],n:[.35,-.85,.1,.85,.25,.45],o:[.55,-.45,.4,-.25,1,-.05],p:[.55,-.6,.45,-.7,-.5,.55],q:[.35,-.8,.45,-.9,.2,.38],r:[.55,-.2,-.8,.45,-.1,-.85],s:[.7,.7,0,.75,.7,0],t:[.7,.4,.6,-.55,.8,-.05]};
/* Beine: links Oberschenkel, links Unterschenkel, rechts beides, wie hoch er schwebt */
const y2=(a,b)=>[...a,...b,...a,...b],BEIN={/* schwebt, ein Knie angezogen */9:[.12,-.62,.72,.04,-.95,-.42,.16,-.98,-.06,.06,-.86,-.52,.40],a:[...y2([.1,-1,0],[.05,-1,0]),0],b:[...y2([.4,-1,0],[.33,-1,0]),0],c:[.04,-1,-.03,.02,-1,0,.28,-1,.28,.18,-1,-.12,0],d:[.1,-.5,.85,0,-1,-.08,.15,-.8,-.6,.1,-.65,-.75,0],e:[.9,-.6,.2,.15,-1,0,.75,-.75,0,.75,-.75,0,0],f:[...y2([.6,-.25,.75],[.1,-1,-.3]),0],g:[.12,-.05,1,0,-1,0,.1,-1,-.1,.05,-.12,-1,0],h:[...y2([.2,-1,.15],[.05,-.1,-1]),0],i:[.02,-1,0,.02,-1,0,.3,-.2,.9,-.3,-1,-.25,0],j:[.08,-1,-.12,.05,-1,-.1,.2,.12,1,.1,.15,1,0],k:[...y2([.85,-.12,.5],[-.85,-.1,.42]),0],l:[...y2([.25,-.08,1],[.08,-1,0]),0],m:[-.1,-1,.14,-.05,-1,.05,.02,-1,-.08,.02,-1,-.05,0],n:[...y2([.22,-.4,.85],[.1,-.55,-.8]),.5],o:[...y2([.7,-.75,0],[.7,-.75,0]),.34],p:[.1,-.35,.95,.05,-1,-.2,.1,-.85,-.5,.05,-.1,-1,.06],q:[.03,-1,0,.03,-1,0,.15,-.12,-1,.1,.05,-1,0],r:[.02,-.06,1,0,-.04,1,.02,-.06,-1,0,-.04,-1,0],s:[...y2([.85,-.12,.5],[-.85,-.1,.42]),.55],t:[.03,-1,0,.03,-1,0,.1,-1,-.12,.05,.05,-1,0],u:[...y2([-.05,-.95,.28],[.32,-1,-.2]),0],v:[.15,-.72,.7,.05,-.9,-.5,.12,-.55,.35,.1,-.75,-.75,0],/* neu: Seitkick, Kosak, tiefer Ausfallschritt, Beine hoch, Fuesse aufgestellt, Graetsche, Knoechel aufs Knie, Schritt vor, Schritt seitlich, Luftspagat, Tritt nach hinten, Knie hoch */
 w:[.02,-1,0,.02,-1,0,.95,.3,.1,.9,.38,.1,0],x:[.2,-.25,.75,-.05,-1,-.35,.92,-.38,.25,.95,-.2,.15,0],y:[.05,-.3,.95,0,-1,.05,.08,-.72,-.68,.05,-.3,-.95,0],z:[...y2([.12,.05,1],[.05,.08,1]),0],1:[...y2([.18,.55,.8],[.05,-.85,.5]),0],2:[...y2([.85,-.5,.1],[.85,-.5,0]),0],3:[.05,-.25,1,.05,-1,0,.62,-.2,.75,-.9,-.05,.25,0],4:[.05,-.92,.4,.02,-.98,.12,.08,-.93,-.35,.04,-.9,-.45,0],5:[.03,-1,0,.03,-1,0,.55,-.82,.05,.4,-.9,0,0],6:[.95,-.2,.15,.9,-.1,0,.95,-.2,-.1,.9,-.1,-.2,.6],7:[.03,-1,.05,.03,-1,0,.12,-.75,-.6,.1,.2,-1,0],8:[.04,-1,0,.03,-1,0,.08,.05,1,.05,-1,-.1,0]};
/* Oberkoerper: vor, seitlich, gedreht, Kopf vor, Kopf gedreht, Kopf geneigt */
const RUMPF={'.':[0,0,0,0,0,0],f:[.26,0,0,-.12,0,0],F:[.72,0,0,-.2,0,0],b:[-.18,0,0,.08,0,0],B:[-.42,0,0,-.22,0,0],l:[0,.24,0,0,0,.14],r:[0,-.24,0,0,0,-.14],t:[0,0,.5,0,-.35,0],T:[0,0,-.5,0,.35,0],n:[.05,0,0,.42,0,0],u:[-.05,0,0,-.34,0,0],L:[0,0,.1,0,.65,0],R:[0,0,-.1,0,-.65,0],h:[0,.05,0,.05,0,.34],s:[.02,.55,0,0,0,.1],S:[.02,-.55,0,0,0,-.1],x:[-.8,0,0,-.35,0,0],c:[.48,0,0,-.42,0,0],g:[.12,.12,.85,0,.5,0],G:[.12,-.12,-.85,0,-.5,0]};
/* Lage des ganzen Koerpers: Drehung um hoch, quer, nach vorn (Grad) und wie hoch er schwebt */
const LAGE={'>':[78,0,0],'<':[-78,0,0],'/':[42,0,0],'\\':[-42,0,0],'^':[180,0,0],'`':[140,0,0],'_':[62,-90,0],'-':[62,90,0],'~':[0,0,84],'=':[0,0,-84],'!':[0,0,180],'%':[0,0,42],'&':[0,0,-42],'v':[180,0,180,.35],'o':[70,-48,0],'O':[70,38,0],'*':[60,-125,0],'+':[60,72,0,.75],'"':[60,-80,0,.7],'k':[78,-150,0,.45],'?':[74,40,0],'q':[62,-13,0]};const NULL_=[0,0,0,0];
const S=Math.sin,C=Math.cos,no=v=>{const l=Math.hypot(...v)||1;return v.map(q=>q/l)},ZEILE=(a,c,sp)=>{const l=c.split('|'),k=l[2].split(',');return{n:[l[0],l[1]],k,/* ruhiges Tempo: jede Station dauert 1,1 bis 4 Sekunden, Drehungen etwas mehr */s:l[4]==='d'?+l[3]:Math.min(4,Math.max(1.1,(+l[3]||1)*2)),x:l[4]==='d'?'':l[4]||''}};
/* ---------- Taenze: eigene Bausteine, jedes Bein einzeln. Station: Arm links, Arm rechts, Bein links, Bein rechts, Oberkoerper, [Lage], :Drehung, #Huefte in cm, $Sprung in cm, @Drehung um die eigene Laengsachse */
const ARM2={A:[.3,-.92,.05,.1,-.45,.85],B:[.2,-.75,-.65,.05,-.35,.95],C:[.12,-.65,.75,-.1,.7,.7],D:[.9,.02,.35,.5,.5,.72],E:[.8,-.2,.55,-.6,-.05,.8],F:[.1,-.75,.65,.05,-.55,.83],G:[.15,-.75,-.65,.1,-.7,-.7],H:[.45,.85,.25,-.45,.85,.2],I:[.5,-.8,.35,-.45,-.5,.75],J:[.95,-.08,.25,.9,-.05,.4],K:[.6,-.75,-.1,-.6,-.6,.5],L:[.3,-.5,.8,-.6,.15,.8],M:[.35,.9,.2,-.4,.9,.12],N:[-.2,-.7,.68,-.5,-.65,.55],O:[-.12,-.85,.5,-.62,-.72,.3],P:[.62,-.78,-.1,.62,-.78,-.05],Q:[.95,.1,.1,.5,.85,.1],R:[1,.02,.1,.02,-1,.1],S:[.12,-1,.05,.05,.02,1],T:[.2,.05,1,.02,1,.15],U:[-.3,-.15,.95,-.85,.1,.45],V:[.86,-.08,.25,-.8,-.25,.4],W:[.45,-.85,.1,-.55,.1,.65],X:[.02,-.35,.95,-.9,.35,.15],Y:[.5,.72,.2,.02,1,.15],Z:[.22,-.82,.52,.12,-.92,.38]};
const BE={s:[.09,-1,.03,.07,-1,0],b:[.13,-.94,.32,.08,-.95,-.26],B:[.28,-.72,.62,.08,-.82,-.55],o:[.48,-.87,.06,.46,-.88,0],O:[.9,-.42,.15,.9,-.4,.1],k:[.1,.08,1,.04,-1,-.05],h:[.1,-.58,.8,.05,-1,-.22],f:[.06,-.8,.6,.05,-.76,.65],F:[.06,.12,1,.05,.2,1],r:[.08,-.9,-.42,.05,-.8,-.6],q:[.08,-.96,-.12,.05,-.15,-1],Q:[.1,-.2,-1,.08,-.05,-1],x:[-.3,-.93,.24,-.24,-.96,.06],X:[-.3,-.92,-.26,-.24,-.94,-.22],w:[.95,.25,.1,.95,.3,.1],W:[.8,-.58,.12,.8,-.55,.08],p:[.78,-.48,.42,-.72,-.66,-.22],v:[.08,-.86,.5,.06,-.92,.38],d:[.42,-.2,.88,.1,-1,-.12],D:[.45,.08,.9,.06,-.88,-.48],t:[.46,-.82,.34,-.28,-.92,-.24],i:[-.2,-.92,.34,.3,-.92,-.24],g:[.12,-1,.12,.06,-.12,-1],j:[.15,.55,.82,.06,-.35,.92],y:[.35,-.75,.55,-.3,-.95,-.05]};
const SPIEG={s:'S',S:'s',l:'r',r:'l',t:'T',T:'t',g:'G',G:'g',L:'R',R:'L'};
const tanzV=c=>{const m=/^(.)(.)(.)(.)(.)([><\/\\^`_\-~=!%&voO*+"k?q]?)(.*)$/.exec(c),z=k=>{const q=new RegExp('\\'+k+'(-?[\\d.]+)').exec(m[7]);return q?+q[1]:0},A=k=>ARM2[k]||ARM[k],a=A(m[1]),b=A(m[2]),L=LAGE[m[6]]||NULL_;return[...no(a.slice(0,3)),...no(a.slice(3)),...no(b.slice(0,3)),...no(b.slice(3)),...BE[m[3]],...BE[m[4]],0,...RUMPF[m[5]],(L[0]+z(':'))*Math.PI/180,L[1]*Math.PI/180,L[2]*Math.PI/180,(L[3]||0)+z('$')/100,z('#')/100,z('@')*Math.PI/180]};
const spiegel=v=>{const o=v.slice();for(let j=0;j<6;j++){o[j]=v[j+6];o[j+6]=v[j];o[j+12]=v[j+18];o[j+18]=v[j+12]}for(const j of[26,27,29,30,31,33,35,36])o[j]=-v[j];return o};
/* 250 stehende, 250 bewegte (davon ueber 100 Taenze), ausgesucht nach groesstem Abstand der Gelenke, damit sich keine zwei aehneln. Nr. 501 gehoert dem Macher.
   Name|Name|Stationen|Dauer je Station|s dreht sich, d genaue Dauer. Station: Arm links, Arm rechts, Beine, Oberkoerper, Lage */
const PL=`Locker|At Ease|00c.||
Handstand|Handstand|33a.!||
Weggeschleudert|Blown Away|ffpF"||
Bauchlage|Face Down|cca.-||
Rückenlage|Flat on Back|cca._||
Hechtsprung|Diving Catch|33pF+||
Crowdsurfer|Crowd Surfer|ss1."||
Beine hoch|Legs Up|11z._||
Radschlag|Cartwheel|332.%||
Fallschirmsprung|Skydive|77n.+||
Zombie kriecht|Crawling Zombie|f0hc-||
Schulterzeigen|Thumbs Back|44b.^||
Aufgehängt|Hung Up|00a.v||
Popstar|Pop Star|3qwS||
Waage|Standing Scale|33qF>||
Ringer|Grappler|ffyc<||
Erschossen|Shot|qb4xo||
Meditation|Meditation|iik.||
Sonnengruß|Sun Salute|33yx>||
Siegessprung|Victory Leap|33nu||
Vierfüßler|On All Fours|bbhF>||
Luftspagat|Split Leap|556u||
Seitfallzieher|Side Volley|5iwL&||
Akrobat|Aerialist|55r.v||
Bodypump|Overhead Press|33fc>||
Dropkick|Drop Kick|33z.o||
Fliegender Held|Flying Hero|30au+||
Eingeschlafen|Fast Asleep|e01h~||
Fahne im Wind|Human Flag|35a.=||
Kopfstand gekreuzt|Crossed Headstand|44k.!||
Mikro schräg|Mic Tilt|e36.%||
Marionette schief|Crooked Puppet|4iuh%||
Katzenbuckel|Cat Back|00hF<||
Heuschrecke|Locust|rr7u-||
Schwan|Swan|cdqu||
Aufwärtshaken|Uppercut|031x/||
Speer aus der Hocke|Spear Crouch|69yF/||
Profil links|Profile Left|006.<||
Seitstütz|Side Plank|53a.~||
Storchenbein|Stork Leg|55i.>||
Exorzist|Spider Walk|33fx^||
Schatzsucher|Treasure Hunter|kbgF||
Spinkick|Spin Kick|b2wt/||
Bodyslam|Body Slam|33b.O||
Handstand gespreizt|Straddle Handstand|332.!||
Sofa|Couch Potato|931b_||
Kniend jubeln|Kneeling Cheer|sshx/||
Freiheitsstatue|Statue of Liberty|q3a.||
Plumpsack|Belly Flop|55o.+||
Betrunken|Drunk|5iuS&||
Speedskater|Skater Lean|r67c>||
Denkersitz|Seated Thinker|a13c/||
Embryo|Curled Up|aan.~||
Windschief|Blown Sideways|55es%||
Weggang|Walking Away|004.^||
Breakdance|Breakdance|i3eB||
Stagediving|Stage Dive|33bu"||
Schräglage|Tilted|00a.&||
Flugkick|Flying Kick|l66.>||
Flamingo|Flamingo|55iu||
Kopf voran|Headfirst|ffaF+||
Kniefall|On Your Knees|sshu||
Tänzer im Profil|Dancer Profile|357u>||
Startblock|Sprint Start|00yF>||
Letzter Mann|Last One Standing|03gn||
Spagat|Splits|s5ru||
Seitenlage|Side Lie|a0a.~||
Geist|Ghost|ffoh||
Tot umgefallen|Dropped Dead|50cR_||
Knie an Knie|Knee Up|268.<||
Schwebender Mönch|Floating Monk|mms.||
Buddha|Buddha|mmk./||
Bogen|Bow Pose|rr7x>||
Zielen liegend|Prone Aim|gga.-||
Kosak links|Cossack Arms Out|55xf||
Rockstar|Rock Star|3pbB||
Anbetung|Worship|33hF/||
Samurai kniend|Kneeling Samurai|iih./||
Torkeln|Stagger|ib4s%||
Chef im Sessel|Boss in the Chair|963b/||
Liegestütz halten|Plank|ffa.O||
Pirat|Pirate|31gu||
Kanonenkugel|Cannonball|aanF*||
Fechtausfall|Fencing Lunge|d5yT>||
Rücken an Rücken|Back to Back|662n>||
Superman|Superman|33au+||
Kreuzheben|Deadlift|jjfF>||
Zombie von unten|Out of the Grave|7ffu_||
Rolltreppe|Escalator|0b4.<||
Chillen|Chilling|99kb||
Dunking|Slam Dunk|3inu||
Bockspringer|Leapfrog|ppoF||
Rock im Liegen|Floor Solo|6p1u_||
Thron|Throne|iilb||
Brücke|Bridge|33fx/||
Doppelt gezogen|Double Draw|ffcf/||
Rückwärtssalto|Backflip|33n.*||
Gitarre auf Knien|Kneeling Solo|6phx/||
Hantelcurl|Dumbbell Curl|b05n<||
Bananenschale|Banana Peel|5cpBo||
Auf Zehenspitzen|On Tiptoe|lltn||
Rettungsschwimmer|Lifeguard|rrau-||
Riesenschritt|Giant Step|9b4u>||
Hoher Seitkick|High Side Kick|6lws||
Engel|Angel|sssu||
Freeze|Freeze|3bv.!||
Unsichtbarer Stuhl|Invisible Chair|22l.||
Kopfnuss|Headbutt|dd4F>||
Taucher|Diver|33fF||
Zielen kniend|Kneeling Aim|gggf>||
Ellenbogen|Elbow Drop|e9au=||
Hoher Tritt|High Kick|lljb||
Torwart|Goalkeeper|sseL||
Kniesitz seitlich|Side Kneel|aahn>||
Eistänzer|Ice Dancer|357c/||
Krake|Kraken|nbet||
Zieleinlauf|Photo Finish|55pB||
Rakete|Rocket|00a.%||
Hampelmann|Star Jump|sso.||
Reckturner|Gymnast|33qu||
Über Kopf feuern|Firing Overhead|33bu/||
Speerwerfer|Javelin|69dB||
Picknick|Picnic|3ikh||
Werwolf|Werewolf|44fB||
Seilspringen|Jump Rope|iinu||
Sitzend anlehnen|Leaning Back|rr1b/||
Umfallen|Falling Over|77dxo||
Vorwärtssalto|Front Flip|aan.*||
Türöffner|After You|d5cF||
Wrestler|Wrestler|77fc/||
Kosak|Cossack|22x.||
Ausgerutscht|Slipped|77zxo||
Vordrängler|Pushing In|bfdf||
Vogue|Vogue|9ket||
Schattenboxer|Shadow Boxer|l64c<||
Kletterer|Climber|3bif||
Eiskunstsprung|Axel Jump|228./||
Skorpion|Scorpion|337B!||
Gebet|Prayer|mmhn||
Anschleichen|Creeping Up|aa4F>||
Hinterhalt|Ambush|brgn||
Nachladen im Knien|Kneeling Reload|jlgn<||
Torwartparade|Diving Save|33iL=||
Gangsta hockend|Gangster Squat|bbfh/||
Luftgrätsche|Straddle Leap|336f||
Kunstspringer|Swan Dive|55aB+||
Hexenflug|Broom Flight|bblF||
Schwur|Oath|0qgn/||
Ballett|Ballet|c5q.||
Bogenschütze|Archer|61bT||
Schwimmer|Swimmer|3raf||
Diskuswerfer|Discus Thrower|5reT||
Zigarettenpause|Smoke Break|0e5h/||
Pause|Break|09lb||
Känguru|Kangaroo|aanf||
Zauberer|Wizard|c6dn||
Teufel|Devilish|41fn||
Lässig sitzen|Sitting Easy|b13b||
Ausfallschritt tief|Deep Lunge|13yu/||
Verkehrspolizist|Traffic Cop|53a.||
Dab|Dab|hcbL||
Gekreuzigt|Outstretched|55aF||
Regisseur|Director|hhaf||
Ergeben|Beaten|00hF||
Werwolf kauert|Crouched Werewolf|44yc/||
Yoga Hund|Downward Dog|33aF/||
Held landet|Superhero Landing|r0yF||
Golfer|Golfer|ihbf||
Kaputte Puppe|Broken Doll|4iuh||
Sitzstreik|Sit-In|22kn||
Kriechgang|Crawling|bbyF>||
Scharfschütze|Sharpshooter|gggT||
Schwebend|Levitating|iioB||
Bodyguard|Bodyguard|dobL||
Mumie im Sarg|Mummy in a Coffin|aaa._||
Storch|Stork|11iu||
Model|Model|91mt||
Selfie|Selfie|1cth||
Lenkrad|At the Wheel|fflB||
Aufschlag|Tennis Serve|c9cB||
Toilette|On the Loo|eelc>||
Reiter|Rider|b7fu||
Handy im Bett|Phone in Bed|kk1._||
Scherenschlag|Scissor Legs|55z._||
Tiefe Hocke|Deep Squat|llff||
Tanzfläche|Dancefloor Lean|1cel%||
Mumie|Mummy Walk|ffbh||
Ratlos|Puzzled|n9uh||
Torjubel|Goal Celebration|ssdB||
Verbeugung|Bow|dqmF||
Skateboarder|Skateboarder|i5ff||
Vollsprint|Full Sprint|brpF||
Baum|Tree Pose|33i.||
Antrag|Proposal|dbgu||
Atlas|Atlas|sslF||
Olympisch|Olympic Torch|13pu||
Priester|Preacher|nnbu||
Seitkick|Side Kick|l2w.||
Schneeengel|Snow Angel|55b._||
Hände hinten|Cuffed|ddbn^||
Vampir|Vampire|22aB||
Gewichtheber|Weightlifter|33f.||
Weltraum|Zero G|7bnB||
Große Verbeugung|Grand Bow|rrmF||
Kniehebel|Knee Strike|448f>||
Fotograf|Photographer|kkgn||
Sturzflug|Nosedive|rroF||
Faust hoch|Fist Up|03bu||
Fledermaus kopfüber|Bat Hang|22a.v||
Kobra|Cobra Pose|iihB||
Stier|Bull|ppdF||
Eisläufer|Speed Skater|rlvf||
Messerkampf|Knife Fighter|lb4c/||
Hüftschuss|From the Hip|bb5f>||
Hürde|Hurdler|56jf||
Bleib weg|Stay Back|ffcB||
Cowboy|Cowboy|11ef||
Handgranate|Grenade Throw|f9yb>||
Basketballwurf|Jump Shot|39ou||
Hofknicks|Curtsy|iivn||
Anlauf|Run-Up|lrpn||
Twist|Twist|llut||
Matrix|Bullet Dodge|55dxo||
Pin-up|Pin-up|91th||
Charmeur|Charmer|tbcf||
Tango|Tango|5bdB||
Halbmond|Half Moon|3iqL||
Schurke|Villain|2evL||
Lehnend|Leaning|1c5l||
Schatten|Shadow|hrgn||
Kapitän|Captain|8dbu||
Dirigent|Conductor|c7bu||
Handstand mit Knick|Bent Handstand|33i.!||
Limbo|Limbo|55fB||
Vogelscheuche|Scarecrow|55bh||
Herabschauend|Folded Over|00bF||
Affe|Ape|iifF||
Boxer|Prizefighter|6lcT||
Stolz|Proud|11du||
Kung-Fu|Kung Fu|s6i.||
Rückendehnung|Back Stretch|ddbB||
Lotse|Marshaller|35bL||
Auf dem Boden|On the Floor|rrkb||
Abfahrt|Downhill|rrfF||
Pin-up liegend|Lounging|e1i.~||
Kranich|Crane|rriu||
Schwebeheld|Hovering Hero|11mu^||
Tablettträger|Tray Up|7dmu||
Venus|Venus|qith||
Schmied|At the Anvil|b9bf||
Hip-Hop Bounce|Hip-Hop Bounce|jjfc,bb5S,jjfc,bb5s|.42|d
Toprock|Toprock|224f/,554b\\,224f\\,554b/|.45|d
Six-Step|Six-Step|r0xb,0ryb,r0zb,0rxb|.4|d
Windmill|Windmill|222._,222.~,222.-,222.=|.5|d
Backspin|Backspin|aan._,aan._|.5|s
Headspin|Headspin|442.!,442.!|.55|s
Airflare|Airflare|332.%,332.!,332.&,332.!|.5|d
Baby Freeze|Baby Freeze|3bv.!,3ax.!|1.1|d
Up-Rock|Uprock|l25f/,24fc\\,6l8b/,jjfc|.5|d
Popping und Locking|Pop and Lock|4ibT,44bu,i4bt,jjbf|.55|d
Arm-Tutting|Tutting|4pa.,p4a.,44a.,t4a.,4ta.|.5|d
Robo-Shuffle|Robo Shuffle|4ba.,b44.,bba.,bb4.|.5|d
Krumping|Krumping|44fc,jjfF,ssfB,jjfF|.45|d
Vogue Fever|Vogue Fever|9ket,t1mb,5tyu/,9e8.|.7|d
Vogue Dip|Vogue Dip|tceu,5cyx,33fxo,5cyx|.75|d
Waacking|Waacking|3ebS,e3bs,ttbu,55bu|.42|d
House-Schritt|House Step|1b4f/,b14f\\,1b8n/,b18n\\|.4|d
Shuffle|Shuffle|ac4.,ca8.,ac5.,ca8.|.35|d
Running Man|Running Man|bl8f,lb4f,bl8f/,lb4f/|.36|d
Jumpstyle|Jumpstyle|008.,007.,00w.,008.|.36|d
Hakken|Gabber Stomp|ll8f,bb4c,ll7f,bb5c|.28|d
Tecktonik|Electro Dance|9eb.,e9b.,t3bu,3tbu,9eb.|.33|d
Rave-Hände|Rave Hands|33bn,7sbu,s7bu,33bn|.36|d
Liquid|Liquid Hands|5ga.,g5a.,bga.,gba.|.5|d
Moshpit|Moshpit Run|lb8F,bl4F,77pB,jjfF|.36|d
Headbang-Kreis|Windmill Headbang|11yF/,11ys,11yx/,11yS|.4|d
Wall of Death|Wall of Death|77p.,ffpF,jj4F|.5|d
Stagedive-Tanz|Stage Dive Loop|33nu,33bu",77o.",33fu|.8|d
Schunkeln|Swaying|55bs,55bS|.8|d
Festzelt|Beer Tent|13bs,31bS,33nu,33bu|.6|d
Polka|Polka|b58f/,5b8f\\,b54./,5b4.\\|.4|d
Ländler|Landler|31i.<,13i.>,33a.^,33a.|.7|d
Schuhplattler-Sprung|Thigh Slap Jump|b3x.,3bxf,33nu,bb8F|.42|d
Kasatschok|Kazachok|22x.,22ff,22xS,22ff|.36|d
Kasatschok-Sprung|Kazachok Jump|22ff,336u,22ff,55xu|.5|d
Sirtaki-Kette|Greek Line|55m.,558.,55m.,557f|.55|d
Irischer Sprung|Irish Leap|006.,00i.,00p.,008.|.38|d
Flamenco-Drehung|Flamenco Turn|3db./,d3bT\\,t1m.^,1tmb|.65|d
Paso doble|Paso Doble|t14u/,d5yT>,3diB/,5dyT<|.65|d
Langsamer Walzer|Slow Waltz|5b4.<,5b5b,5b4.,5b5b^|.8|d
Wiener Drehung|Viennese Turn|5bm.,5bm.|.95|s
Salsa|Salsa|bl5S,lb5s,3b8.,bl5S|.38|d
Salsa-Drehung|Salsa Spin|3ba.,3ba.|.55|s
Rumba|Rumba|5e5S,e55s,3qeu,53es|.7|d
Samba-Rio|Rio Samba|ccuS,7cus,c7uS,77bu|.3|d
Cha-Cha-Cha|Cha-Cha-Cha|1c4S,1c5s,c14S,c15s|.36|d
Jive|Jive|b58f,5b8f,bb7f,55i.|.32|d
Rock 'n' Roll|Rock 'n' Roll|b1w.,1b8f,33nu,5b7.|.4|d
Lindy Hop|Lindy Hop|5b8F/,b57F\\,55uc,335u|.38|d
Boogie|Boogie|44uF,i4uS,4ius,44uF|.35|d
Charleston-Kick|Charleston Kick|bi8f,ib7f,biuc,ibuc|.34|d
Twist and Fall|Twist Down|bbuT,bbut,bbfT,bbft|.33|d
Discofox|Disco Fox|5b4.,b55.,3b8.,5bm.|.5|d
Disco-Zeiger|Disco Point|1cbS,1jbs,1cbS,1jbs|.4|d
Disco-Rolle|Disco Roll|jjb.,bbbf,jjbS,bbbs|.33|d
Hustle|The Hustle|0a4.,0a7.,3c5.,1j5.|.45|d
Limbo-Lauf|Limbo Walk|55fB,55fx,55yx,55fB|.6|d
Hula-Hoop|Hula Hoop|77bS,77bB,77bs,77bF|.28|d
Bauchtanz|Belly Dance|tcuS,ctus,55uB,ttuS|.42|d
Bollywood|Bollywood|n3iu,3niu,mmfc,ttbS|.45|d
Bhangra|Bhangra|33iu,77xu,33i.,778u|.36|d
Tempeltanz|Temple Dance|tix.,itxT,44f.,nnf.|.7|d
Haka|Haka|jjfc,bbfB,44fu,66fn|.5|d
Haka-Stampfer|Haka Stomp|448B,jjfF,558B,jjfF|.45|d
Capoeira-Ginga|Capoeira Ginga|l5yc/,5lyc\\,llfF,l5yc/|.45|d
Capoeira-Kick|Capoeira Kick|30w.%,332.%,03wS,llfF|.5|d
Ballett-Sprung|Ballet Leap|bb4.,556u,335.,55qu|.6|d
Pirouettenreihe|Fouettes|ttiu,ttiu|.5|s
Sterbender Schwan|Dying Swan|rrqF,55gF/,rrgF/,aagF/|1.1|d
Stepptanz|Tap Dance|ii8.,ii7.,iit.,iiu.|.24|d
Broadway|Broadway|c18u,1c8u,55wu,1cmS|.45|d
Can-Can Rad|Can-Can Wheel|11w.,118.,11wu,332.%|.45|d
Pantomime|Mime Wall|ff5.,f75.,7f4.,77b.|.8|d
Marsch|Marching Band|b08.,0b4.,b08.,0b4.|.4|d
Ententanz-Runde|Duck Round|44un,44fn,rrfF,mmf.|.42|d
Vogelflug-Tanz|Bird Flight|55bF,rrfF,55bu,33bu|.4|d
Schwanensee|Swan Lake|55t.,tt5.,rrqF,tt5u|.75|d
Gorilla-Tanz|Gorilla Groove|jjfs,qqfS,jjfs,44fu|.42|d
Känguru-Hüpfer|Kangaroo Groove|aafc,aanu,aafT,aanu|.4|d
Krebs-Tanz|Crab Dance|44eS,44es,44xS,44xs|.4|d
Schlangentanz|Snake Dance|3mbS,m3bs,33fS,mmfs|.55|d
Zombie-Tanz|Zombie Dance|77cS,fbcs,bfcS,77uB|.5|d
Zombie-Klatschen|Undead Clap|ttbS,ttbs,ffcF,77cu|.45|d
Friedhofs-Boogie|Graveyard Boogie|4iuh,i4uL,44xB,f0ch|.4|d
Skelett-Tanz|Skeleton Dance|4iu.,i4u.,bbuT,bbut|.3|d
Hexensabbat|Witches' Sabbath|33iS,33is,77nu,ccfF|.45|d
Voodoo|Voodoo|77fB,jjfF,7ifS,i7fs|.42|d
Besessener Tanz|Possessed Dance|44fx,55fF,i4uh,7cux|.34|d
Vampir-Walzer|Vampire Waltz|2h5./,h25.\\,rrt.,221.^|.75|d
Geistertanz-Schweben|Floating Phantom|ffo.,77ou,rro.,55oB|.7|d
Blutrausch-Tanz|Bloodlust Dance|44yc/,77fB,jjyF\\,ssfx|.4|d
Feuertänzer|Fire Dancer|3cxu,c3xu,55yB,ttbu|.45|d
Regentanz-Runde|Rain Circle|33iF,bb8F,33iu,rr8F|.4|d
Kriegstanz|War Dance|94fF,49iu,33yB,94iF|.45|d
Siegestanz-Dab|Dab Combo|hcbL,chbR,33nu,hcfL|.5|d
Floss-Turbo|Turbo Floss|liaS,ilas,liaS,ilas|.22|d
Pferdchen-Tanz|Horse Dance|jjfS,jjfs,13f.,jj8.|.32|d
Affen-Swing|Monkey Swing|3bfS,b3fs,3bfS,b3fs|.3|d
Lasso-Tanz|Lasso Dance|13f./,1tfs,1cf.\\,13nu|.4|d
Line Dance|Line Dance|jj8.,jj5l,jj7.,jjmr|.42|d
Squaredance|Square Dance|d5m.,5dm.,558./,558.\\|.45|d
Einkaufswagen|Shopping Cart|bb4c,b54c,bb4c,5b4c|.42|d
Rasensprenger|The Sprinkler|94bs,94bT,94bt,94bS|.33|d
Fischfang|Reel It In|bbyx/,jlyF/,gbyx/,jlyF/|.42|d
Hampel-Rave|Jumping Rave|ssou,006.,33nu,77b.|.42|d
Moonwalk rückwärts|Backslide|004.<,007.<,0a4.<,0a7.<|.45|d
Anti-Schwerkraft|Gravity Lean|00a.%,00aF%,00a.,00aF|.9|d
Kick und Drehung|Kick and Spin|108.<,1cw.,1ci.^,1cbu|.42|d
Poledance|Pole Dance|34i.%,43z.%,34x.&,33i.!|.75|d
Lapdance|Chair Dance|99fx,11fS,99yB,11fs|.55|d
Popowackler|Booty Shake|bbfF^,bbfc^|.24|d
Twerk|Twerk|jjfF/,jjfc/|.2|d
Schulterroller|Shoulder Roll|iibs,iibF,iibS,iibB|.36|d
Brust raus|Chest Pop|iibB,iibF|.28|d
Welle durch den Körper|Body Wave|11bn,11bx,11fc,11fF|.4|d
Pogo auf der Stelle|Pogo Stick|jjnn,jja.|.24|d
Luftgeige|Air Violin|tjb.,5jbS,tj5.,5jbs|.4|d
Saxofon-Solo|Sax Solo|jbyx/,bjfF/,jbyx\\,bj5.|.5|d
Trommelwirbel-Tanz|Drum Groove|4bfc,b4fS,4bfs,33fu|.28|d
DJ-Ausraster|DJ Freakout|bo5c,3o5S,bobs,33nu|.4|d
Bass-Drop|Bass Drop|33bu,33nu,jjfF,bbfc|.45|d
Strobo-Tanz|Strobe Dance|77bu,i4uT,cceB,jjfF|.26|d
Neonläufer|Neon Runner|bl8c>,lb4c>,bl8c<,lb4c<|.32|d
Endzeit-Tanz|Doomsday Dance|33fx,jjhF,sshx,44bu|.6|d
Toter Mann|Playing Dead|cca._,5caR_|2.5|d
Zombie-Kriecher|Zombie Crawl|f07u-,0fyu-|0.875|d
Fledermaus erwacht|Bat Wakes Up|22a.v,55b.v|1.5|d
Turmsprung|Platform Dive|33au,33n.*,33a.!|1.125|d
Fallschirmflug|Skydiving|77n.+,55ob+|1.125|d
Radschläge|Cartwheels|33b.,332.%,332.!,332.&|0.75|d
Beinscheren|Leg Scissors|11z._,116._|0.625|d
Salto|Somersault|33bu,aan.*,aan.v,bbfF|0.75|d
Explodiert|Blown Up|aafF,77o.",55b._|0.875|d
Levitation|Levitation|cca.",77o."|2|d
Torwartsprung|Goalkeeper Dive|77f.,33iL=|1|d
Superman-Flug|Superhero Flight|30au+,03aS+|1.25|d
Rückwärtssalto-Kombi|Backflip Combo|bbfF,33n.o,aan.*,33bu|0.75|d
Wecker|Alarm Clock|e01h~,33b._,33fB|1.25|d
Schlafen|Sleeping|e01h~,e0nh~|2.5|d
Sit-up|Sit-Ups|991._,aa1F/|0.75|d
Käfer auf dem Rücken|Beetle on Its Back|77n._,33z._|0.4375|d
Atemübung|Breathing|iiku,nnkb|3|
Aus dem Grab|Rising From the Grave|qqa._,ff1n/,ffcF|1.375|d
Totlachen|Dying of Laughter|qqbB,qq1._,77z._|0.875|d
Ringkampf|Wrestling|ffyc/,jjhF,77nu,33b.O|1|d
Achterbahn|Rollercoaster|33lx/,ff3F/,33lS/|0.75|d
Drunken Master|Drunken Master|1eoS,6e5s%,lbfB,e1w.&|0.75|d
Tentakelgriff|Tentacle Grab|77nh,5cos%,c5oS&|0.75|d
Burpee|Burpees|00a.,bbfF,ffa.O,33ou|0.5625|d
Bowling|Bowling|9r4F>,3byF>|1.125|d
Liegend feuern|Prone Fire|gga.-,g6a.-|0.625|d
Umkippen|Topple Over|00a.,77a.o,cca._|1.375|d
Dartwurf|Dart Throw|1h4.>,1f4f>|0.875|d
Leiter hoch|Ladder Climb|3b8.^,b34.^|0.625|d
Handstand-Liegestütz|Handstand Push-Up|33a.!,44a.!|1|d
Rundumkick|Roundhouse|6l4T,l2ws,l27.^,6l4.|0.75|d
Rückwärts laufen|Walking Backwards|b04.^,0b7.^|0.75|d
Robben|Army Crawl|3ax.-,a3y.-|0.875|d
Ausweichen|Bullet Dodging|77f.,55fxo|1.125|d
Auf den Boden trommeln|Pounding the Floor|33hF,bbhF|0.4375|d
Angeln|Fishing|ggyB/,33yx/|1.25|d
Capoeira|Capoeira|h3eF,3hju|1.2|
Anbeten|Bowing Down|33hu,33hF|1.625|d
Fallrückzieher|Overhead Kick|55jB,rrnB|1.1|
Paddeln|Paddling|hbkt,bhkT|1.2|
Schwebeyoga|Hover Yoga|mms.,nnsu|3.2|
Müde umfallen|Falling Asleep|22an,e0uS,e01h~|2|d
Treppensteigen|Climbing Stairs|b08f<,0b4f<|0.75|d
Volleyball-Schmetterball|Volleyball Spike|394B,936u,iinF|0.625|d
Granate werfen|Throwing a Grenade|j94B/,f3yF/|0.875|d
Bankdrücken|Bench Press|661._,331._|1|d
Kopfüber pendeln|Upside Down Swing|33a.v,55asv|1.25|d
Schleichlauf|Tiptoe Sneak|aa8c>,aa4c>|0.75|d
Hocktanz|Squat Dance|22ff,55ju|.55|
Snowboard|Snowboarding|c5f.%,5cf.&|1.125|d
Billard|Pool Shot|fj4F/,fb4F/|1|d
Wellenreiten|Wave Ride|c5yS/,5cyF/|1.25|d
Schwertwirbel|Sword Whirl|32yT,5iyt,9dfB,63cT|0.75|d
Duschen|Showering|99bu,3iaS|0.875|d
Beinheben|Leg Raise|55w.,55a.|1|d
Korbleger|Layup|1bpn,13ou|1.1|
Selfieserie|Selfie Spree|1cth,dcuh,ictl|2.1|
Trampolin|Trampoline|rrau,336u,33nu|0.75|d
Beschwörung|Summoning|iihn,sshB|2|
Kung-Fu-Kranich|Crane Kick|rriu,rr8u,33nu|1|d
Im Knien feuern|Kneeling Fire|gggT,gggt|0.625|d
Dirigent außer sich|Mad Conductor|c7yB,7cfF,33bu,jjbF|0.5|d
Cheerleader|Cheerleader|sswu,1c8.,33nu,55y.|0.5625|d
Graben|Digging|bbgF,cigf|1.1|
Kick-Kombo|Kick Combo|l68f,l2wS,b2q.,l64f|0.75|d
Seelenraub|Soul Rip|ffaB,77ox,bbhF|1.25|d
Aufschlag-Ass|Ace Serve|c9cB,30nu,i6yF|0.75|d
Schwimmzug|Front Crawl|3ra.+,r3a.+|0.75|d
Selfie-Marathon|Selfie Marathon|1c8h,3e5s/,scyL|1.125|d
Pirouette|Pirouette|bbi.,bbi.|1.1|s
Schuhplattler|Thigh Slapper|3iiu,i3iu|.6|
Elektrisiert|Electrified|55ox,44uB|0.2|d
Zielen|Taking Aim|ggaT,gggT|1.6|
Torschuss|Shooting|rlpB,lrjf|.9|
Aufwärtshaken-Kombo|Uppercut Combo|bl4F,l3yx,lb4F,3lyx|0.625|d
Torjubel-Rutscher|Knee Slide Party|33pu,sshx,13hx|1|d
Tennisduell|Tennis Rally|52yT,25xt|0.75|d
Motorrad|Motorbike|ff3F/,ffyF/|0.75|d
Ballettprobe|Ballet Rehearsal|33iu,55qu|2|
Säbelhieb|Sabre Slash|13dT,1ddt|.8|
Schlittschuh|Ice Skating|r67F,6r5c|1|d
Wutanfall|Tantrum|448F,jj8F,337F|0.35000000000000003|d
Geistertanz|Ghost Dance|ffol,ffor|1.6|
Spinnenlauf|Spider Crawl|45fF,54fF|.7|
Speerwurf-Anlauf|Javelin Run|694T/,69yx/,f0yF/|0.75|d
Seil hochklettern|Rope Climb|36n.,63b.|0.75|d
Gewichtheben|Clean and Jerk|jjfF,66fc,33y.|1.25|d
Knie und Ellenbogen|Knee and Elbow|448f,he4T,l68.,4e5t|0.6875|d
Kosakentanz|Cossack Dance|22jn,22fu|.5|
Pogo|Mosh Pit|44nu,44ff|.45|
Helikopter|Helicopter|55t.,55t.|.5|s
Aufschlagen|Serving|c9cB,i6df|1.2|
Tippen|Typing|bblf,ablf|.3|
Hampeln|Jumping Jacks|ssou,00a.|.7|
Flamenco Fuego|Flamenco Fire|3dtt,d3tT|1.2|
Kreisel|Spinning Top|33mu,33mu|.7|s
Kosaken-Kniebeuge|Cossack Squats|bbxS,bbes|1|d
Charleston|Charleston|liif,ilju|.55|
Kniefall-Drama|Dramatic Collapse|qb4u,qchx,cchF|1.5|d
Breakbeat|Breakbeat|i3eB,3ieB|.8|
Drachenatmen|Dragon Roar|rrfB,ffdF|1.3|
Anfeuern|Cheering|33iu,bbf.,335u|0.5|d
Hammerfaust|Ground Pound|33fu,jjyF|0.625|d
Dips|Dips|iin.,rrn.|0.875|d
Hüpfburg|Bouncy Castle|77ou,aafF|0.5|d
Kettensäge|Chainsaw Rampage|bj5F,jb5S,bbyT|0.5|d
Schneeengel machen|Making a Snow Angel|55b._,33o._|0.875|d
Niesanfall|Sneezing|0kaB,0kaF|1|
Schwerttanz|Sword Dance|cidt,icdT|1.2|
Heulender Wolf|Howling|11hn,oohB|1.8|
Kampfschrei|War Cry|44fn,ssfB|1|
Deckung und Schuss|Cover and Fire|aafF,gg5T|1.125|d
Regentanz|Rain Dance|ssiB,bbtF|.8|
Lassowurf|Lasso Swing|13bL,1cbR,15bu|.9|
Daumenkino|Flip Book|0ca.,c0a.,cca.,00a.|1.6|
Karatekombo|Karate Combo|6ldT,l6dt,llju|1.8|
Panikrennen|Panic Run|778f,337f|0.2|d
Verwandlung|Transformation|jjhF,44fx,77fu|1.125|d
Surfen|Surfing|5bel,b5er|1.6|
Rodeo|Rodeo|b3fB,b7fF|.5|
Flügelschlag|Wing Beat|ssau,iiau|.7|
Zaubershow|Magic Show|3nb.,n35.,7cfu|1|d
Auto fahren|Road Rage|fflS,bblF,f3lu|0.75|d
Laufstegdrehung|Runway Turn|10mt,91mT|1.6|
Bogenschuss|Bow Shot|6lbT,69bT|1.5|
Allmacht|Almighty|ii9u,779b,ss9u,779b|1.5|
Fuchsgeist|Fox Spirit|cc9b,aa9f,779u,bb9f|1.2|`.split('\n');
/* Taenze aus taenze.js an ihre Plaetze: [Nummer, Name, Name, Stationen, Sekunden je Station, M gespiegelt wiederholen, w weich, h hart] */
const TANZ=(l=>{const q=l.split('|'),v=q[3].split(',').map(tanzV);return[+q[0],{n:[q[1],q[2]],k:q[5].includes('M')?[...q[3].split(','),...q[3].split(',')]:q[3].split(','),v:q[5].includes('M')?[...v,...v.map(spiegel)]:v,s:+q[4],x:'',tanz:1,art:q[5].includes('h')?'h':q[5].includes('w')?'w':'m'}]});
export const PO=PL.map(l=>ZEILE(0,l));for(const l of TAENZE.split('\n')){const[n,p]=TANZ(l);PO[n-1]=p}
export const _zeile=c=>ZEILE(0,c);
const VEK=new Map(),vek=c=>{let v=VEK.get(c);if(!v){const a=ARM[c[0]],b=ARM[c[1]];v=[...no(a.slice(0,3)),...no(a.slice(3)),...no(b.slice(0,3)),...no(b.slice(3)),...BEIN[c[2]],...RUMPF[c[3]],...((q)=>[q[0]*Math.PI/180,q[1]*Math.PI/180,q[2]*Math.PI/180,q[3]||0])(LAGE[c[4]]||NULL_)];VEK.set(c,v)}return v};
/* Haltung zur Zeit t. Zwischen je zwei Stationen liegt ein Zwischenpunkt auf dem Bogen, darueber laeuft eine Kurve ohne Knick, die am Ende genau in den Anfang uebergeht.
   Drehungen gehen immer den kurzen Weg und duerfen sich ueber die Runde hinaus aufaddieren */
const WINK=[31,32,33,36],rund=x=>x-Math.round(x/(2*Math.PI))*2*Math.PI;
function kurve(p){const V=(p.v||p.k.map(vek)).map(v=>{const o=v.slice();while(o.length<37)o.push(0);return o}),N=V.length;for(let i=1;i<N;i++)for(const w of WINK)V[i][w]=V[i-1][w]+rund(V[i][w]-V[i-1][w]);const off=new Float64Array(37);for(const w of WINK)off[w]=V[N-1][w]+rund(V[0][w]-V[N-1][w])-V[0][w];
 const K=[];for(let i=0;i<N;i++){const a=V[i],b=V[(i+1)%N],l=i===N-1?1:0,m=new Array(37);for(let j=0;j<37;j++)m[j]=(a[j]+b[j]+off[j]*l)/2;for(let o=0;o<24;o+=3){const u=a.slice(o,o+3),w=b.slice(o,o+3);let c=u[0]*w[0]+u[1]*w[1]+u[2]*w[2],s=[u[0]+w[0],u[1]+w[1],u[2]+w[2]];if(c<-.3){const k=(-c-.3)*1.1;s=o<12?[s[0]+k*.8,s[1],s[2]+k*.6]:[s[0]+k*.25,s[1],s[2]+k]}s=no(s);for(let j=0;j<3;j++)m[o+j]=s[j]}K.push(a,m)}
 return p.kur={K,off,N:2*N}}
const holen=(q,i)=>{const r_=Math.floor(i/q.N),v=q.K[i-r_*q.N];return[v,r_]};
export function haltung(p,t){if((p.v||p.k).length<2)return p.v?p.v[0]:vek(p.k[0]);const q=p.kur||kurve(p),S2=q.N/2,z=((t/p.s)%S2+S2)%S2,i=Math.floor(z);let f=z-i;const art=p.art||'m';/* weich fliesst durch, mittel betont den Schlag, hart springt hin und haelt */if(art==='h'){f=Math.min(1,f/.62);f=f*f*(3-2*f)}else if(art==='m')f-=.42*S(2*Math.PI*f)/(2*Math.PI);
 const x=2*(i+f),n=Math.floor(x),e=x-n,o=new Array(37),[a,ra]=holen(q,n-1),[b,rb]=holen(q,n),[c,rc]=holen(q,n+1),[d,rd]=holen(q,n+2),e2=e*e,e3=e2*e;for(let j=0;j<37;j++){const O=q.off[j],A=a[j]+ra*O,B=b[j]+rb*O,Z=c[j]+rc*O,E=d[j]+rd*O;o[j]=.5*(2*B+(Z-A)*e+(2*A-5*B+4*Z-E)*e2+(3*B-A-3*Z+E)*e3)}o[24]=Math.max(0,o[24]);if(o[34]<.012)o[34]=Math.max(0,o[34]);return o}
const mm=(A,B)=>B.map(v=>[0,1,2].map(r=>A[0][r]*v[0]+A[1][r]*v[1]+A[2][r]*v[2])),sp=(M,v)=>[0,1,2].map(r=>M[0][r]*v[0]+M[1][r]*v[1]+M[2][r]*v[2]),RX=a=>[[1,0,0],[0,C(a),S(a)],[0,-S(a),C(a)]],RY=a=>[[C(a),0,-S(a)],[0,1,0],[S(a),0,C(a)]],RZ=a=>[[C(a),S(a),0],[-S(a),C(a),0],[0,0,1]],zu=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k],len=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
/* Schreibt die Pose in Reihe i der Knochentafel. k: Koerperbau (2 Mann, 3 Frau). Gibt die rechte Hand zurueck: Ort und Richtung des Unterarms */
/* weit: breite Figuren halten haengende Arme weiter vom Koerper weg */export const STEH={n:['',''],k:['00c.'],s:1,x:''};
function punkte(G,p,t=0,atem=0,weit=0){const P=G.P,v=haltung(p,t).slice(),dreh=p.x==='s'?t/p.s*Math.PI:0,si=P[2][0]>0?1:-1,D=(o,s)=>no([v[o]*s,v[o+1],v[o+2]]),b=12,r=25;let[vor,sei,tw,kv,kd,kn]=v.slice(r,r+6);vor+=atem;if(weit)for(const o of[0,6]){const h=Math.max(0,-v[o+1]);v[o]+=weit*h;v[o+3]+=weit*.8*Math.max(0,-v[o+4]);if(v[o+3]<-.3)v[o+5]+=weit*.9}
 const M=mm(RY(tw),mm(RX(vor),RZ(-sei*si*si))),B=mm(RY(tw*.25),RX(vor*.25)),Q=Array(15),hm=[0,(P[0][1]+P[1][1])/2,(P[0][2]+P[1][2])/2],hz=-S(vor)*.24;
 for(const j of[0,1])Q[j]=zu(hm,sp(B,zu(P[j],hm,-1)));for(const j of[2,3,13])Q[j]=zu(hm,sp(M,zu(P[j],hm,-1)));Q[14]=zu(hm,sp(mm(B,RX(vor*.3)),zu(P[14],hm,-1)));
 const KO=mm(M,mm(RY(kd),mm(RX(kv),RZ(-kn))));Q[4]=zu(Q[13],sp(KO,zu(P[4],P[13],-1)));
 const arm=(s,e,h,o,q)=>{const a=sp(M,D(o,q)),f=sp(M,D(o+3,q));Q[e]=zu(Q[s],a,len(P[s],P[e]));Q[h]=zu(Q[e],f,len(P[e],P[h]));return f};arm(2,5,6,0,si);const fR=arm(3,7,8,6,-si);
 const bein=(s,e,h,o,q)=>{Q[e]=zu(Q[s],D(o,q),len(P[s],P[e]));Q[h]=zu(Q[e],D(o+3,q),len(P[e],P[h]))};const s0=P[0][0]>0?1:-1;bein(0,9,10,b,s0);bein(1,11,12,b+6,-s0);
 /* Huefte schwingt zur Seite: Fuesse und Schultern bleiben, das Becken wandert */const hx=(v[35]||0)*1.75;if(hx){const e=P[0][0]>0?1:-1,g=hx*e;for(const j of[9,11])Q[j][0]-=g*.5;for(const j of[10,12])Q[j][0]-=g;for(const j of[2,3,13,4,5,6,7,8])Q[j][0]-=g*.75;Q[14][0]-=g*.35;Q[0][1]+=hx*e*.30*Math.sign(P[0][0]);Q[1][1]-=hx*e*.30*Math.sign(P[0][0])}
 /* ganzer Koerper gedreht, um die Huefte */const L=v.slice(31,35),lag=Math.abs(L[0])+Math.abs(L[1])+Math.abs(L[2])>.02,eig=v[36]||0,LM=lag||eig?mm(RY(L[0]),mm(RX(L[1]),mm(RZ(L[2]),RY(eig)))):null;let KP=KO,fRr=fR;if(LM){const m=[(Q[0][0]+Q[1][0])/2,(Q[0][1]+Q[1][1])/2,(Q[0][2]+Q[1][2])/2];for(let j=0;j<15;j++)Q[j]=zu(m,sp(LM,zu(Q[j],m,-1)));KP=mm(LM,KO);fRr=sp(LM,fR)}const steil=!LM||Math.abs(L[1])+Math.abs(L[2])<.3;const luft=v[24]+L[3],an=P[10][1],R_={0:.13,1:.13,4:.12,6:.05,8:.05,9:.065,10:an,11:.065,12:an,14:.12,2:.12,3:.12};let tief=9;for(const j in R_)tief=Math.min(tief,Q[j][1]-R_[j]);const dy=luft-tief,ez=(Q[10][2]+Q[12][2])/2,vz=luft>.1?-(Q[0][2]+Q[14][2])/2:-(ez*.5+(Q[0][2])*.5);const bew_=p.k.length>1&&Math.abs(L[1])+Math.abs(L[2])<.9;if(bew_){/* Gewicht liegt auf dem Fuss am Boden: Der bleibt stehen, der Koerper wandert darueber */const w1=Math.exp(-(Q[10][1]-an-tief)*16),w2=Math.exp(-(Q[12][1]-an-tief)*16),k=1/(w1+w2+1e-6),fx=(Q[10][0]*w1+Q[12][0]*w2)*k,fz=(Q[10][2]*w1+Q[12][2]*w2)*k,l=luft>.02?.6:.88;for(const q of Q){q[0]-=fx*l;q[1]+=dy;q[2]-=fz*l}}else for(const q of Q){q[1]+=dy;q[2]+=vz}
 if(!steil&&!bew_){const mx=(Q[4][0]+(Q[10][0]+Q[12][0])/2)/2,mz=(Q[4][2]+(Q[10][2]+Q[12][2])/2)/2;for(const q of Q){q[0]-=mx;q[2]-=mz-vz*0}}const flach=j=>steil&&luft<.1&&Q[j][1]<an+.05,gier=(j,kn_)=>{const x=Q[j][0]-Q[kn_][0],h=Q[kn_===9?0:1],a=Math.atan2(Q[kn_][0]-h[0],Math.abs(Q[kn_][2]-h[2])+.35);return a*.7};
 if(p.fix){/* Der Kopf bleibt ueber dem Punkt, an dem die Figur steht */const a=Q[4][0]-P[4][0],b=Q[4][2]-P[4][2];for(const q of Q){q[0]-=a;q[2]-=b}}
 if(dreh){const R=RY(dreh);for(let j=0;j<15;j++)Q[j]=sp(R,Q[j])}
 return{Q,KP:dreh?mm(RY(dreh),KP):KP,fuss:[[10,9],[12,11]].map(([j,q])=>flach(j)?RY(gier(j,q)+dreh+(steil?L[0]:0)):null),f:dreh?sp(RY(dreh),fRr):fRr}}
export function stelle(i,k,p,t=0,atem=0,weit=0){const G=Rag.gestell(k),q=punkte(G,p,t,atem,weit);Rag.baue(q.Q,G,(Rag.PLATZ+i)*240,{kopf:q.KP,fuss:q.fuss});return{p:q.Q[8],f:q.f}}
/* Wie weit die Kamera fuer das Bild aufziehen muss und auf welche Hoehe sie schaut, damit nichts abgeschnitten ist */
export function ausschnitt(p,k=2){if(p.aus)return p.aus;const G=Rag.gestell(k);let x=0,o=0,u=9;const N=p.x==='s'?8:Math.min(64,p.k.length*4);for(let i=0;i<N;i++){const Q=punkte(G,p,p.x==='s'?i/N*p.s*2:i/N*p.k.length*p.s).Q;for(let j=0;j<15;j++){const X=Q[j][0]*.95+Q[j][2]*.31;x=Math.max(x,Math.abs(X));o=Math.max(o,Q[j][1]);u=Math.min(u,Q[j][1])}}return p.aus={b:x*1.14+.13,o:o*1.14+.14,u:Math.max(0,u*1.14-.1)}}
/* Kennzahl einer Pose zum Vergleichen: Gelenke, wie man sie von vorn sieht */
export function kenn(p,k=2,G=Rag.gestell(k)){if(p==="G")return G.P;const l=[];for(let i=0;i<4;i++){const Q=punkte(G,p,p.k.length>1||p.x?i/4*(p.x==='s'?2:p.k.length)*p.s:0).Q;for(const j of[4,5,6,7,8,9,10,11,12,14])l.push(Q[j][0],Q[j][1],Q[j][2]*.5)}return l}
/* 16 Zahlen (spaltenweise) fuer die Waffe in der rechten Hand, im Raum der Figur */
export function griff(h,g=1){const d=no(h.f),c=[0,1-d[1]**4,-d[1]],kr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],x=no(kr(c,d)),y=kr(d,x),p=zu(h.p,d,.085);return[x[0]*g,x[1]*g,x[2]*g,0,y[0]*g,y[1]*g,y[2]*g,0,d[0]*g,d[1]*g,d[2]*g,0,p[0],p[1],p[2],1]}

/* Bewegungen im Spiel, die an einem Wert von 0 bis 1 haengen: Rueckwaerts-Hechten, Klettern, Springen.
   Je Halt: Zeit, Arm L (6), Arm R (6), Bein L (6), Bein R (6), Hoehe, Rumpf (vor, seitlich, gedreht, Kopf vor, gedreht, geneigt), Lage (hoch, quer, nach vorn) in Grad */
const ZW=[-.35,-.55,.75,-.45,.10,.90],ZR=[.42,-.70,.45,-.28,.12,.95],LA=[-.40,-.62,.62,-.42,-.72,.50],LR=[.42,-.55,.55,-.30,-.82,.42];
const BAHN={rueck:[[0,ZW,ZR,[.10,-1,.05,.08,-1,-.04],[.12,-1,.02,.08,-1,-.05],0,.10,0,0,-.05,0,0,0,0,0],
 [.14,ZW,ZR,[.18,-.80,.60,.08,-.85,-.55],[.20,-.80,.60,.10,-.85,-.55],0,.22,0,0,-.10,0,0,0,-12,0],
 [.42,LA,LR,[.16,-.62,.78,.06,-.96,.22],[.20,-.86,.50,.10,-.98,.12],0,.30,0,0,.28,0,0,0,-50,0],
 [.75,LA,LR,[.20,-.66,.75,.08,-.98,.05],[.24,-.84,.52,.10,-.98,-.05],0,.34,0,0,.42,0,0,0,-72,0],
 [1,LA,LR,[.26,-.80,.60,.10,-.80,-.60],[.30,-.88,.42,.12,-.90,-.40],0,.42,0,0,.52,0,0,0,-80,0]],
klett:[[0,ZW,ZR,[.10,-1,.12,.06,-1,-.12],[.14,-1,-.05,.08,-1,-.12],0,.20,0,0,0,0,0,0,0,0],
 [.22,[.30,-.75,.62,.02,-1,.10],ZR,[.16,-.45,.90,.05,-1,-.35],[.16,-.92,-.25,.06,-.85,-.55],0,.42,.10,0,-.15,0,0,0,0,0],
 [.52,[.42,-.95,.12,.05,-1,0],ZR,[-.55,-.30,.78,-.72,-.42,.30],[.72,-.22,.62,.70,-.40,.20],0,.30,.32,0,-.10,0,-.10,0,0,-14],
 [.80,[.55,-.80,-.10,.30,-.80,.40],ZR,[.06,-.62,.75,.04,-1,.10],[.30,-.55,.70,.12,-1,-.05],0,.22,.10,0,0,0,0,0,0,-4],
 [1,ZW,ZR,[.14,-.86,.45,.06,-.92,-.36],[.16,-.92,.20,.08,-.90,-.42],0,.18,0,0,0,0,0,0,0,0]],
sprung:[[0,ZW,ZR,[.12,-.90,.35,.07,-.93,-.35],[.14,-.92,.25,.08,-.92,-.38],0,.14,0,0,0,0,0,0,0,0],
 [.28,ZW,ZR,[.10,-.78,.60,.06,-.92,-.40],[.14,-.97,-.16,.07,-.88,-.48],0,.06,0,0,0,0,0,0,0,0],
 [.60,ZW,ZR,[.12,-.72,.66,.06,-.95,-.32],[.16,-.90,.28,.08,-.84,-.55],0,.12,0,0,0,0,0,0,0,0],
 [1,ZW,ZR,[.13,-.92,.32,.07,-.95,-.30],[.15,-.94,.18,.08,-.94,-.30],0,.14,0,0,0,0,0,0,0,0]]};
const BV={};const flachV=q=>[...q[1],...q[2],...q[3],...q[4],q[5],...q.slice(6,12),...q.slice(12,15).map(a=>a*Math.PI/180),0,0,0];for(const n in BAHN)BV[n]={z:BAHN[n].map(q=>q[0]),v:BAHN[n].map(flachV)};
/* art: rueck, klett oder sprung. q: 0 bis 1, ph: kriecht auf dem Ruecken (Takt), kr: wie stark. Liefert beide Haende und die Kopfhoehe */
export function ablauf(i,k,art,q,ph=0,kr=0,weit=0){const B=BV[art],n=B.z.length;q=Math.max(0,Math.min(1,q));let a=0;while(a<n-2&&q>B.z[a+1])a++;const f=(q-B.z[a])/(B.z[a+1]-B.z[a]),A=B.v[Math.max(0,a-1)],X=B.v[a],Y=B.v[a+1],Z=B.v[Math.min(n-1,a+2)],v=X.map((x,j)=>.5*(2*x+(Y[j]-A[j])*f+(2*A[j]-5*x+4*Y[j]-Z[j])*f*f+(3*x-A[j]-3*Y[j]+Z[j])*f*f*f));
 if(kr>.01){const s=Math.sin(ph*6.28319)*kr;v[13]+=.22*s;v[14]+=.30*s;v[17]-=.35*s;v[19]-=.22*s;v[20]-=.30*s;v[23]+=.35*s;v[27]+=.12*s}
 const G=Rag.gestell(k),o=punkte(G,{k:[0],v:[v],s:1,fix:1},0,0,weit);Rag.baue(o.Q,G,(Rag.PLATZ+i)*240,{kopf:o.KP,fuss:o.fuss});return{p:o.Q[8],l:o.Q[6],f:o.f,kopf:o.Q[4][1],steh:G.P[4][1]}}

/* Liegen in alle Richtungen (0.147.0): Der Koerper bleibt liegen, wie er gelandet ist, und rollt mit dem Ziel mit: vorn auf dem Bauch, zur Seite auf der Flanke, nach hinten auf dem Ruecken.
   Die Figur schaut immer nach +z (zum Ziel). b: wohin der Kopf zeigt, ro: gerollt (0 Bauch, 90 Grad Seite, 180 Ruecken), q: 0 steht bis 1 liegt, du: geht vorher in die Hocke */
const KRZ=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],SKP=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],quer=(v,h)=>no(zu(v,h,-SKP(v,h))),HOCH=[0,1,0];
export function liegen(i,k,o,weit=0){const G=Rag.gestell(k),P=G.P,q=Math.max(0,Math.min(1,o.q)),{b,ro}=o,kr=o.kr||0,ph=(o.ph||0)*6.28319,h0=[S(b),0,C(b)],r0=[C(b),0,-S(b)],cr=C(ro),sr=S(ro),w=q*Math.PI/2,gl=q*q*(3-2*q),bell=(o.du||0)*S(Math.PI*q)*(1-.3*q),wb=cr<0?cr*cr:0,wf=cr>0?cr*cr:0,ws=sr*sr;
 const h=no(zu([0,C(w),0],h0,S(w)+1e-6)),cl=[r0[0]*sr,-cr,r0[2]*sr],c=quer(zu([cl[0]*gl,cl[1]*gl,cl[2]*gl],[0,0,1],1.02-gl),h),x=KRZ(h,c),um=(m,v)=>[0,1,2].map(j=>m[0][j]*v[0]+m[1][j]*v[1]+m[2][j]*v[2]),B=[x,h,c],Q=Array(15),hm=[0,(P[0][1]+P[1][1])/2,(P[0][2]+P[1][2])/2],ab=(a,b)=>zu(a,b,-1);
 for(const j of[0,1,14])Q[j]=um(B,ab(P[j],hm));
 /* Oberkoerper angehoben und zum Ziel gedreht */const th=(o.ego?.10:.34*wf+.42*ws+.40*wb)*gl,hu=no(zu(h,HOCH,Math.tan(th))),cu=quer(zu(c,[0,0,1],(.30*wf+.45*ws+.10*wb)*gl),hu),O=[KRZ(hu,cu),hu,cu];
 for(const j of[2,3,13])Q[j]=zu(Q[14],um(O,ab(P[j],P[14])));
 const z=no([0,-.04*gl,1]),yk=quer(zu(hu,HOCH,.25+.75*gl),z),K=[KRZ(yk,z),yk,z];Q[4]=zu(Q[13],um(K,ab(P[4],P[13])));
 const li=P[0][0]>0?1:-1,oben=x[1]>0?1:-1,D=(s,l)=>{const v=[0,0,0];for(const[g,a]of l)for(let j=0;j<3;j++)v[j]+=a[j]*g;v[0]*=1;return no(um(B,v))};
 for(const[a,e,f,s]of[[0,9,10,li],[1,11,12,-li]]){const up=s===oben,g=S(ph+(s>0?0:Math.PI)),z_=Math.max(0,g)*kr,st=1-gl,u=s>0?1:0;
  const T1=D(s,[[st,[.09*s,-1,.02]],[wf*gl,[(.17+.55*z_)*s,-1+.35*z_,-.02]],[ws*gl,up?[.12*s,-.72+.2*g*kr,.62+.25*g*kr]:[.03*s,-1,.20]],[wb*gl,u?[.20*s,-.60,.70+.25*g*kr]:[.24*s,-.88,.42+.25*g*kr]],[bell,[.25*s,0,u?1.15:.45]]]),
   T2=D(s,[[st,[.05*s,-1,-.05]],[wf*gl,[(.10-.35*z_)*s,-1,-.05]],[ws*gl,up?[-.02*s,-.80,-.58]:[0,-1,-.20]],[wb*gl,u?[.05*s,-.42,-.90]:[.08*s,-.80,-.55]],[bell,[0,0,u?-.75:-1.6]]]);
  Q[e]=zu(Q[a],T1,len(P[a],P[e]));Q[f]=zu(Q[e],T2,len(P[e],P[f]))}
 const R_={0:.13,1:.13,2:.13,3:.13,4:.12,14:.13,9:.075,11:.075,10:P[10][1],12:P[12][1]};let t=9;for(const j in R_)t=Math.min(t,Q[j][1]-(j==10||j==12?R_[j]*(1-.35*gl):R_[j]));const mx=Q[4][0]-P[4][0],mz=Q[4][2]-P[4][2];for(const j of[0,1,2,3,4,9,10,11,12,13,14]){Q[j][0]-=mx;Q[j][1]-=t;Q[j][2]-=mz}
 /* Beide Haende an die Waffe, die zum Ziel zeigt. Ellbogen nach unten */const H=Q[4],lp=P[2][0]>0?1:-1,wip=.05*S(ph)*kr,zr=[-.09,H[1]-.40+.27*gl+.04*wb*gl,H[2]+.30+wip],arm=(a,e,f,T,s)=>{const l1=len(P[a],P[e]),l2=len(P[e],P[f]);T=[T[0],Math.max(.09,T[1]),T[2]];let v=zu(T,Q[a],-1),d=Math.hypot(...v);const u=no(v);d=Math.max(.12,Math.min(d,(l1+l2)*.985));const n=(l1*l1-l2*l2+d*d)/(2*d),y=Math.sqrt(Math.max(0,l1*l1-n*n)),p=quer([s*(.55+weit),-1,-.15],u);Q[f]=zu(Q[a],u,d);Q[e]=zu(zu(Q[a],u,n),p,y);if(Q[e][1]<.055)Q[e][1]=.055;return no(zu(Q[f],Q[e],-1))};
 const fr=arm(3,7,8,zr,-1);arm(2,5,6,o.pi?[.03,zr[1]-.03,zr[2]+.015]:[.02,zr[1]+.01,zr[2]+.27-2*wip],1);void lp;
 Rag.baue(Q,G,(Rag.PLATZ+i)*240,{kopf:K});return{p:Q[8],l:Q[6],f:fr,kopf:Q[4][1],steh:P[4][1]}}
