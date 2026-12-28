// Sprechblasen der Bots: kurze Sprueche passend zum Geschehen und ab und zu ein kleines Gespraech.
// Der Gastgeber waehlt aus und schreibt m.sb=[nr,thema,satz,name]. Das reist mit der Sendung, jedes Geraet zeigt den Satz in seiner eigenen Sprache.
import{W}from'./sprache.js?v=371aa125';
// {n} = Name eines Mitspielers, {r} = Runde
export const T={
komme:[['Bin unterwegs!','On my way!'],['Halt durch, {n}!','Hang on, {n}!'],['Ich hol dich da raus!','I am getting you out!'],['Nicht einschlafen, {n}!','Do not fall asleep, {n}!'],['Liegen bleiben! Na ja, was auch sonst.','Stay down! Well, what else.'],['Erste Hilfe kommt. Zertifikat auch, irgendwann.','First aid incoming. Certificate too, someday.'],['Moment, ich muss noch durch zehn von denen durch.','One sec, ten of them in the way.'],['Ich komme! Rühr nichts an!','Coming! Do not touch anything!'],['Ich seh dich, {n}!','I see you, {n}!'],['Der Boden ist kalt, ich beeil mich.','The floor is cold, I will hurry.']],
mission:[['Ich mach mit!','I am in!'],['Bin gleich da.','Be right there.'],['Alles klar, Auftrag läuft.','Alright, job is on.'],['Wer hat eigentlich diese Aufgaben erfunden?','Who comes up with these tasks?'],['Steht das in meinem Vertrag?','Is this in my contract?'],['Ich übernehme das hier.','I will take this one.'],['Zusammen geht das schneller.','Faster if we do it together.'],['Ich drück mal irgendwo drauf.','I will just press something.'],['Endlich mal eine sinnvolle Aufgabe.','Finally something useful to do.']],
lade:[['Lade nach!','Reloading!'],['Magazin leer, Moment!','Mag empty, one moment!'],['Deckt mich kurz!','Cover me for a second!'],['Klick, klick. Das war nichts.','Click, click. Well, that is empty.'],['Nachladen ist auch Sport.','Reloading is a sport too.'],['Wo hab ich das andere Magazin?','Where did I put the other mag?'],['Zwei Sekunden, bitte nicht beißen!','Two seconds, please no biting!']],
danke:[['Danke dir!','Thank you!'],['Bin wieder da!','Back in it!'],['Ich hab das Licht gesehen. War nur der Laser.','I saw the light. It was just the laser.'],['Das bleibt unter uns, ja?','That stays between us, okay?'],['Ich wollte mich nur kurz hinlegen.','I was only lying down for a bit.'],['Ich schulde dir ein Getränk.','I owe you a drink.'],['Alles noch dran? Alles noch dran.','Everything still attached? Good.']],
hilfe:[['Zu viele hier!','Too many here!'],['Ich brauch Hilfe!','I need help!'],['Leute? Hallo? LEUTE!','Guys? Hello? GUYS!'],['Die mögen mich ein bisschen zu sehr!','They like me a bit too much!'],['Das wird eng!','This is getting tight!'],['Ich bin kein Buffet!','I am not a buffet!'],['Kann die mal jemand übernehmen?','Can somebody take these?']],
pause:[['Durchatmen. Kurz.','Breathe. Briefly.'],['Das war Runde {r}? Fühlt sich an wie zwanzig.','That was round {r}? Felt like twenty.'],['Jetzt schnell einkaufen!','Quick, go shopping!'],['Hat noch jemand Kleingeld?','Anyone got spare change?'],['Pause! Wer holt was zu trinken?','Break! Who gets the drinks?'],['Fenster zunageln, Leute!','Board up those windows!'],['Mein Rücken. Ernsthaft.','My back. Seriously.'],['Sauber gearbeitet!','Clean work!'],['Kurz sitzen? Nein? Okay.','Sit for a minute? No? Okay.'],['Ich rieche nach Zombie. Riecht ihr das auch?','I smell like zombie. Do you smell it too?'],['Runde {r} abgehakt.','Round {r} done.'],['Ich zähle noch zehn Finger. Gut.','Still counting ten fingers. Good.']],
runde:[['Da kommen sie wieder.','Here they come again.'],['Runde {r}. Los gehts!','Round {r}. Let us go!'],['Nächste Schicht!','Next shift!'],['Einlass ist offen. Leider.','Doors are open. Sadly.'],['Ohne Stempel kommt hier keiner rein!','Nobody gets in without a stamp!'],['Zusammenbleiben!','Stick together!'],['Ich nehm die linke Seite!','I take the left side!'],['Heute steht keiner auf der Gästeliste.','Nobody is on the guest list tonight.']],
boss:[['Der ist aber groß.','That one is big.'],['Den hat doch der Türsteher durchgelassen!','The bouncer let THAT in?'],['Alle auf den Dicken!','Everyone on the big one!'],['Bleibt in Bewegung!','Keep moving!'],['Ich nehm die kleinen. Nur die kleinen.','I take the small ones. Only the small ones.'],['Das ist kein normaler Gast!','That is no regular guest!'],['Wer hat den denn eingeladen?','Who invited him?']],
bossTot:[['Und Feierabend!','And good night!'],['Timber!','Timber!'],['Das Trinkgeld nehm ich!','I will take the tip!'],['Den kehrt aber jemand anders weg.','Somebody else sweeps that up.'],['Je größer, desto lauter der Rums.','The bigger they are, the louder the thud.'],['Sah schlimmer aus, als es war. Fast.','Looked worse than it was. Almost.']],
waffe:[['Neue Waffe, neues Glück!','New gun, new luck!'],['Oh, die ist schwer. Gefällt mir.','Oh, that is heavy. I like it.'],['Schau mal, {n}, was ich hab!','Look what I got, {n}!'],['Die behalte ich nach Feierabend.','I am keeping this after work.'],['Damit rede ich jetzt mit denen.','This will do the talking now.']],
perk:[['Schmeckt nach Batterie.','Tastes like batteries.'],['Uff. Das kribbelt.','Whoa. That tingles.'],['Einmal nachschenken, bitte!','One more, please!'],['Ich spür meine Zähne nicht mehr. Super!','I cannot feel my teeth. Great!'],['Prost!','Cheers!'],['Ist da Pfand drauf?','Is there a deposit on this?']],
kiste:[['Komm schon, was Gutes!','Come on, something good!'],['Ich hab ein gutes Gefühl!','I have a good feeling!'],['Fundkiste, sei nett zu mir.','Lost and found, be nice to me.'],['Letztes Mal war es eine Socke.','Last time it was a sock.']],
verst:[['Mehr Bumm! Danke.','More boom! Thanks.'],['Jetzt leuchtet sie auch noch.','Now it glows too.'],['Aufgemotzt!','Pimped out!']],
teddy:[['Ein Teddy?! Mein Geld!','A teddy?! My money!'],['Der Bär lacht mich aus.','That bear is laughing at me.'],['Süß. Aber NEIN.','Cute. But NO.']],
strom:[['Es werde Licht!','Let there be light!'],['Endlich Strom!','Power at last!'],['Jetzt brummen die Automaten wieder.','The machines are humming again.'],['Na bitte, die Stromrechnung zahlt der Club.','Nice. The club pays the bill.']],
tuer:[['Oh, noch ein Raum voller Probleme.','Oh, another room full of trouble.'],['Nach dir, {n}.','After you, {n}.'],['Hier war ich noch nie.','Never been in here.'],['Riecht komisch hier drin.','Smells weird in here.'],['Mehr Platz zum Weglaufen!','More room to run away!']],
drop:[['Da liegt was!','Something dropped!'],['Schnapp dir das!','Grab that!'],['Das nehm ich mit!','I will take that!'],['Geschenke! Von Zombies!','Gifts! From zombies!']],
gejagt:[['Warum immer ich?!','Why is it always me?!'],['Die wollen alle ein Autogramm!','They all want an autograph!'],['Schießt doch mal auf die hinter mir!','Shoot the ones behind me!'],['Ich bin wohl zu gut!','I guess I am too good!'],['Nicht gucken, schießen!','Do not watch, shoot!']],
dujagd:[['Lauf, {n}, lauf!','Run, {n}, run!'],['Alle hinter {n} her! Praktisch.','All after {n}! Convenient.'],['{n}, im Kreis laufen! Ich räume auf!','Run in circles, {n}! I clean up!'],['Du bist wohl berühmt, {n}.','You must be famous, {n}.']],
unten:[['{n} liegt!','{n} is down!'],['Mann am Boden!','Player down!'],['{n}, das ist kein Schlafplatz!','{n}, this is no place to sleep!'],['Deckt {n}!','Cover {n}!']],
serie:[['Stark, {n}!','Nice one, {n}!'],['{n} hat heute gute Laune!','{n} is in a good mood today!'],['Lass uns auch welche übrig, {n}!','Leave some for us, {n}!'],['Das war wie aus dem Film!','Straight out of a movie!'],['Ich hab das gesehen! Hat das noch wer gesehen?','I saw that! Did anyone else see that?']],
granate:[['Achtung, Granate!','Grenade out!'],['Fang!','Catch!'],['Ohren zu!','Cover your ears!'],['Einmal Rums, bitte!','One boom coming up!'],['Extra Bass für euch!','Extra bass for you!']],
idle:[['Bist du eingeschlafen, {n}?','Did you fall asleep, {n}?'],['{n}? Erde an {n}!','{n}? Earth to {n}!'],['Schöne Aussicht da, {n}?','Nice view over there, {n}?'],['Steht {n} noch oder ist das Deko?','Is {n} still playing or is that decoration?']],
allein:[['Hört ihr das auch? Ach so, die Musik.','Do you hear that? Oh, the music.'],['Ich glaub, einer hat mir auf den Schuh gespuckt.','I think one spat on my shoe.'],['Der Track ist gut. Die Gäste nicht so.','Good track. Bad crowd.'],['Einer von denen trägt mein Shirt!','One of them is wearing my shirt!'],['Hat hier jemand die Heizung an?','Did someone turn on the heating?'],['Früher war hier mal eine Schlange. Jetzt das.','There used to be a queue here. Now this.'],['Meine Mutter denkt, ich arbeite im Büro.','My mom thinks I work in an office.'],['Wenn das vorbei ist, mach ich Urlaub.','When this is over I am going on holiday.'],['Ich hab den Rhythmus im Blut. Und Blut im Schuh.','I have rhythm in my blood. And blood in my shoe.'],['Kopfschüsse zählen doppelt. In meinem Kopf.','Headshots count double. In my head.'],['Tanzen die oder ist das der Hunger?','Are they dancing or just hungry?'],['Ich hab noch nie so viele Verehrer gehabt.','Never had this many admirers.'],['Wer putzt das eigentlich alles?','Who cleans all this up?'],['Nicht ausrutschen, es ist nass.','Mind your step, it is wet.'],['Ich vermisse den Kebab von gegenüber.','I miss the kebab place across the street.'],['Links sieht es gut aus. Rechts nicht so.','Left looks good. Right, not so much.'],['Zähl mal einer mit, ich bin raus.','Someone else count, I lost track.'],['Der da hinten schuldet mir noch Geld.','The one back there owes me money.'],['Das ist die schlechteste Afterhour aller Zeiten.','Worst after-hours party ever.'],['Bleibt weg von den Fenstern!','Stay away from the windows!']],
endlos:[['Mehr Bass, weniger Zähne!','More bass, less teeth!'],['Ich lade gleich über!','I am about to overload!'],['Hinter dir, {n}!','Behind you, {n}!'],['Wer hat die Tür offen gelassen?','Who left the door open?'],['Nicht stehen bleiben!','Do not stand still!'],['Die Tanzfläche gehört uns!','The dance floor is ours!'],['Das ist mein Lieblingslied!','This is my favourite song!'],['Noch einen Track, dann geh ich.','One more track, then I leave.']],
treffer:[['Erwischt!','Got you!'],['Nichts für ungut, {n}!','No hard feelings, {n}!'],['Der war für letzte Runde!','That was for last round!'],['Setzen, sechs!','Sit down!'],['Zu langsam!','Too slow!'],['Nächster bitte!','Next, please!']],
verlor:[['Glückstreffer!','Lucky shot!'],['Das war Lag!','That was lag!'],['Meine Batterie war leer!','My battery was dead!'],['Merk ich mir, {n}.','I will remember that, {n}.'],['Ich war noch nicht so weit!','I was not ready!']]};
// Gespraeche: wer (0/1), Deutsch, Englisch
export const G=[
[[0,'Was machst du eigentlich beruflich?','What do you do for a living?'],[1,'Das hier.','This.'],[0,'Und davor?','And before?'],[1,'Auch das hier. Nur ohne Zombies.','Also this. Just without zombies.']],
[[0,'Glaubst du, die waren mal Stammgäste?','Think they used to be regulars?'],[1,'Der da vorne hat mir mal ein Bier ausgegeben.','The one in front once bought me a beer.'],[0,'Und du schießt auf ihn?!','And you shoot at him?!'],[1,'Es war alkoholfrei.','It was alcohol-free.']],
[[0,'Ich hab Hunger.','I am hungry.'],[1,'Die auch.','So are they.']],
[[0,'Wie viele hast du schon?','How many have you got?'],[1,'Vierzig. Du?','Forty. You?'],[0,'Einundvierzig.','Forty-one.'],[1,'Du hast doch gar nicht gezählt!','You did not even count!']],
[[0,'Warum rennen manche von denen und manche nicht?','Why do some of them run and some do not?'],[1,'Manche hatten Kaffee.','Some had coffee.']],
[[0,'Hast du die Tür abgeschlossen?','Did you lock the door?'],[1,'Welche Tür?','Which door?'],[0,'Ach, egal.','Never mind.']],
[[0,'Mein Therapeut sagt, ich soll Probleme angehen.','My therapist says I should face my problems.'],[1,'Und?','And?'],[0,'Da kommen gerade zwanzig.','Twenty of them are coming right now.']],
[[0,'Wenn ich gebissen werde, sag meiner Katze Bescheid.','If I get bitten, tell my cat.'],[1,'Du hast eine Katze?','You have a cat?'],[0,'Nein. Aber ich wollte immer eine.','No. But I always wanted one.']],
[[0,'Ist das noch Techno?','Is this still techno?'],[1,'Hör auf den Bass.','Listen to the bass.'],[0,'Das war ein Zombie an der Wand.','That was a zombie hitting the wall.'],[1,'Sag ich doch. Techno.','Like I said. Techno.']],
[[0,'Ich glaub, der hat mich angezwinkert.','I think that one winked at me.'],[1,'Dem fehlt ein Auge.','He is missing an eye.'],[0,'Ach so.','Oh.']],
[[0,'Was würdest du als Letztes essen?','What would your last meal be?'],[1,'Pizza. Und du?','Pizza. You?'],[0,'Hauptsache, ich bin es nicht selbst.','Anything, as long as it is not me.']],
[[0,'Brauchst du Munition?','Need ammo?'],[1,'Hast du welche?','Do you have some?'],[0,'Nein, ich wollte nur nett sein.','No, just being polite.']],
[[0,'Ich hab einen Plan.','I have a plan.'],[1,'Besser als der letzte?','Better than the last one?'],[0,'Es ist der letzte. Nur lauter.','It is the last one. Just louder.']],
[[0,'Siehst du müde aus oder ist das das Licht?','Do you look tired or is it the light?'],[1,'Beides.','Both.']],
[[0,'Bist du ein Bot?','Are you a bot?'],[1,'Nein. Du?','No. You?'],[0,'Nein.','No.'],[1,'Gut, dass wir das geklärt haben.','Glad we cleared that up.']],
[[0,'Der Türsteher hätte die nie reingelassen.','The bouncer would never have let them in.'],[1,'Der Türsteher ist der Dicke da.','The bouncer is that big one there.']],
[[0,'Kennst du den Witz mit dem Zombie an der Bar?','Know the one about the zombie at the bar?'],[1,'Nein.','No.'],[0,'Ich auch nicht. Er hat den Barkeeper gefressen.','Me neither. He ate the bartender.']],
[[0,'Ich vermisse Montage.','I miss Mondays.'],[1,'Niemand vermisst Montage.','Nobody misses Mondays.'],[0,'So schlimm steht es schon.','That is how bad it is.']],
[[0,'Wieso liegen hier überall Waffen an der Wand?','Why are there guns on every wall?'],[1,'Brandschutz.','Fire safety.']],
[[0,'Wer von uns ist eigentlich der Chef?','Who is in charge here?'],[1,'{n}, glaub ich.','{n}, I think.'],[0,'Oh. Na dann.','Oh. Well then.']],
[[0,'{n} schießt ganz gut, oder?','{n} is a decent shot, right?'],[1,'Sag das nicht zu laut.','Do not say that too loud.']],
[[0,'Hast du auch Angst im Dunkeln?','Are you afraid of the dark?'],[1,'Nur vor dem, was drin steht.','Only of what is standing in it.']],
[[0,'Was machst du nach Runde hundert?','What will you do after round one hundred?'],[1,'Schlafen.','Sleep.'],[0,'Und dann?','And then?'],[1,'Runde hunderteins.','Round one hundred and one.']],
[[0,'Mein Schuh ist offen.','My shoelace is untied.'],[1,'Jetzt?!','Now?!'],[0,'Ich wollte es nur gesagt haben.','I just wanted to mention it.']],
[[0,'Trinkgeld bekommt man hier auch nicht mehr.','Nobody tips around here anymore.'],[1,'Der eine hat mir seinen Arm dagelassen.','One of them left me his arm.']],
[[0,'Sollten wir nicht weglaufen?','Should we not run away?'],[1,'Wohin?','Where to?'],[0,'Guter Punkt.','Good point.']]];
const TK=Object.keys(T);
// Kein Satz zweimal, bevor alle dran waren. Auch ueber die Runden hinweg
let B={};try{B=JSON.parse(localStorage.getItem('sr-blasen')||'{}')||{}}catch{}
function zieh(k,n){let l=Array.isArray(B[k])?B[k].filter(i=>i>=0&&i<n):[];if(!l.length){const alt=B[k+'!'];l=[...Array(n).keys()].map(i=>[Math.random(),i]).sort((a,b)=>a[0]-b[0]).map(q=>q[1]);if(n>1&&l[0]===alt)l.push(l.shift())}const i=l.shift();B[k]=l;B[k+'!']=i;try{localStorage.setItem('sr-blasen',JSON.stringify(B))}catch{}return i}
let akt=null,frei_=0,Q=[],naT=30,gsT=55,still=[0,0,0];export const start=()=>{frei_=4;Q=[];naT=18+Math.random()*14;gsT=35+Math.random()*30;still=[0,0,0];HOER.length=0};
const HOER=[];const lebt=m=>m&&!m.unten&&!m.geist;const nam=n=>(n||'').replace(/ \(BOT\)$/,'').slice(0,16);
const setz=(s,m,t,i,n)=>{m.sb=[(m.sb?.[0]||0)+1,t,i,nam(n),s.z?.runde||0];return 2+text(m.sb).length*.055};
// Ein Satz zum Thema. ab = so lange muss es vorher still gewesen sein
export function sag(s,m,k,n='',ch=1,ab=6){if(!m||!T[k]||m.geist||Math.random()>ch||frei_>12-ab||Q.length)return false;let i=zieh(k,T[k].length);if(!n&&T[k][i][0].includes('{n}')){const j=T[k].findIndex(q=>!q[0].includes('{n}'));i=j<0?-1:j}if(i<0)return false;frei_=12;setz(s,m,TK.indexOf(k),i,n);return true}
const einer=(s,um)=>{const l=Object.values(s.bots||{}).filter(m=>lebt(m)&&m!==um);return l[Math.random()*l.length|0]};
export const text=q=>{const t=q[1]>=1000?G[q[1]-1000]?.[q[2]]:T[TK[q[1]]]?.[q[2]];return t?W(...(q[1]>=1000?t.slice(1):t)).replaceAll('{n}',q[3]||W('du','you')).replaceAll('{r}',String(q[4]??'')):''};
// Was gerade passiert ist, nur beim Gastgeber
export function ereignis(s,e,ich){if(!s.bots||s.lern)return;const a=e.art,b=()=>einer(s);
 if(a==='botSagt'){const m=Object.values(s.bots).find(m=>Math.abs(m.x-e.x)+Math.abs(m.z-e.z)<.9);const wer=e.k==='komme'?Object.entries(s.koop?.mit||{}).map(q=>q[1]).concat(s.unten?[{...s.h,name:ich,unten:1}]:[]).filter(q=>q.unten&&q!==m).sort((p,q)=>Math.hypot(p.x-e.x,p.z-e.z)-Math.hypot(q.x-e.x,q.z-e.z))[0]?.name:'';sag(s,m,e.k,wer,e.k==='danke'||e.k==='komme'?1:.55,7)}
 else if(a==='rundeEnde')HOER.push([1.6,()=>sag(s,b(),'pause','',.55)]);
 else if(a==='runde')e.boss?0:HOER.push([1.4,()=>sag(s,b(),'runde','',.4)]);
 else if(a==='boss')HOER.push([1.5,()=>sag(s,b(),'boss','',.9,10)]);
 else if(a==='bossTot')HOER.push([1.8,()=>sag(s,b(),'bossTot','',.9,10)]);
 else if(a==='botKauft'){const m=Object.values(s.bots).find(m=>m.name===e.k);if(T[e.art_]&&e.art_!=='tuer')HOER.push([.7,()=>sag(s,m,e.art_,ich,.6)])}
 else if(a==='teddy')HOER.push([.6,()=>sag(s,b(),'teddy','',.6)]);
 else if(a==='strom')HOER.push([1,()=>sag(s,b(),'strom','',.8)]);
 else if(a==='tuerAuf')HOER.push([2.2,()=>sag(s,b(),'tuer',ich,.35)]);
 else if(a==='drop'&&!e.fremd)HOER.push([.4,()=>sag(s,b(),'drop','',.2)]);
 else if(a==='jagd'){const m=s.bots[e.k];HOER.push([1,()=>m?sag(s,m,'gejagt','',.9,9):sag(s,b(),'dujagd',e.k===(s.ichId||'host')?ich:s.koop?.mit[e.k]?.name,.8,9)])}
 else if(a==='unten'&&!e.bot)HOER.push([.5,()=>sag(s,b(),'unten',ich,.6,9)]);
 else if(a==='serie')HOER.push([.8,()=>sag(s,b(),'serie',ich,.4)]);
 else if(a==='botWurf'){const m=Object.values(s.bots).find(m=>Math.abs(m.x-e.x)+Math.abs(m.z-e.z)<.9);sag(s,m,'granate','',.4)}
 else if(a==='raus'){const m=s.bots[e.von];if(m)HOER.push([.5,()=>sag(s,m,'treffer',e.bot?s.bots[e.bot]?.name:ich,.5)]);else if(e.bot)HOER.push([.5,()=>{const m=s.bots?.[e.bot];if(m)sag(s,m,'verlor',ich,.4)}])}}
// Laeuft jeden Moment beim Gastgeber: Pausen, Spruenge zwischendurch, Gespraeche
export function takt(s,dt,ich){if(!s.bots||s.lern||s.modus==='tot'){Q=[];return}if(akt!==s){akt=s;start()}frei_=Math.max(0,frei_-dt);
 for(let i=HOER.length;i--;)if((HOER[i][0]-=dt)<=0)HOER.splice(i,1)[0][1]();
 if(Q.length){const q=Q[0];if((q.t-=dt)<=0){Q.shift();if(!lebt(q.m)||!Object.values(s.bots).includes(q.m)){Q=[];return}const d=setz(s,q.m,1000+q.g,q.i,ich);if(Q[0])Q[0].t=d*.82;else frei_=12}return}
 if(s.art==='duell'||s.art==='pvp')return;
 const eng=s.g.filter(e=>e.hp>0&&e.art!=='boss').length>9||s.boss||s.unten||s.auftrag,l=Object.values(s.bots).filter(lebt);
 {const d=Math.hypot(s.h.x-still[0],s.h.z-still[1]);if(d>1.2)still=[s.h.x,s.h.z,0];else if((still[2]+=dt)>32&&!s.unten&&!s.geist){if(sag(s,l[0],'idle',ich))still[2]=-60}}
 if((gsT-=dt)<=0){if(eng||l.length<2||frei_>5){gsT=4;return}const[a,b]=[...l].sort(()=>Math.random()-.5);if(Math.hypot(a.x-b.x,a.z-b.z)>13){gsT=4;return}gsT=75+Math.random()*60;naT=Math.max(naT,28);const g=zieh('G',G.length);Q=G[g].map((z,i)=>({m:z[0]?b:a,g,i,t:0}));return}
 if((naT-=dt)<=0){naT=eng?10:26+Math.random()*26;if(!eng)sag(s,l[Math.random()*l.length|0],s.art==='zombie'?'allein':Math.random()<.5?'endlos':'allein',ich)}}
// ---------- Anzeige: Die Blase haengt am Namensschild ueber dem Kopf
let an=true;try{an=localStorage.getItem('sr-blase')!=='0'}catch{}
export const ist=()=>an,setzAn=v=>{an=v;try{localStorage.setItem('sr-blase',v?'1':'0')}catch{}};
export function zeig(o,m,dt,X,B_){const q=m.sb;if(o.bN===undefined){o.bN=q?q[0]:0;if(!q)o.bN=0}
 if(q&&q[0]!==o.bN){o.bN=q[0];const t=text(q);if(an&&t){if(!o.bl){o.bl=document.createElement('div');o.bl.className='bls';o.bl.innerHTML='<span></span><i></i>';o.e.append(o.bl)}o.bl.firstChild.textContent=t;o.bT=2+t.length*.055;o.bl.hidden=false;o.bl.style.animation='none';void o.bl.offsetWidth;o.bl.style.animation='';o.bW=o.bl.firstChild.offsetWidth/2}}
 if(o.bT>0){o.bT-=dt;const w=(o.bW||60)+8,sx=o.ra_?0:Math.round(Math.max(0,w-X)-Math.max(0,X+w-B_));if(o.bX!==sx){o.bX=sx;o.bl.firstChild.style.marginLeft=sx*2+'px'}const zu=o.bT<=0||m.geist||!!o.ra_||!an;if(o.bZ!==zu){o.bZ=zu;o.bl.style.visibility=zu?'hidden':''}if(o.bT<=0)o.bl.hidden=true}}
