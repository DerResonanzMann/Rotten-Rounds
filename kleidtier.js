// Der neunschwaenzige Sonnenfuchs (0.148.0): ganzer Kostuemkopf und der Faecher aus neun Schweifen
import{TAU,PI,sin,cos,mix,zier,lage}from'./kleidform.js?v=c2b680d2';import{schweif}from'./kleiddev.js?v=c2b680d2';
/* Zotteln: spitze Fellbueschel, die vom Koerper abstehen. p Punkt, d Richtung (Laenge = Laenge), r Dicke */
const zot=(n,p,d,r,m,k=5)=>n.rohr([p,[p[0]+d[0]*.55,p[1]+d[1]*.55+.004,p[2]+d[2]*.55],[p[0]+d[0],p[1]+d[1]-.006,p[2]+d[2]]],[r,r*.72,.0008],m,k);
export function fuchskopf(n,x,o){const g=o.gl||'c',C=o.c||'4';
 /* Schaedel, Backen, Schnauze, Unterkiefer */
 n.kugel([0,.020,-.004],[.150,.138,.146],'H',24,16);for(const s of[-1,1]){n.kugel([s*.082,-.045,.060],[.074,.058,.066],C,14,9);n.kugel([s*.052,.082,.100],[.050,.022,.036],'H',10,7)}
 n.rohr([[0,-.006,.085],[0,-.012,.155],[0,-.026,.215],[0,-.032,.250]],[.072,.056,.040,.026],'H',16,{fl:.78,hoch:[0,1,0]});n.kugel([0,-.032,.250],[.027,.021,.014],'H',12,8);n.rohr([[0,-.034,.100],[0,-.044,.175],[0,-.050,.238]],[.064,.046,.026],C,14,{fl:.42,hoch:[0,1,0]});
 n.rohr([[0,-.078,.080],[0,-.090,.150],[0,-.094,.206]],[.052,.036,.018],C,12,{fl:.50,hoch:[0,1,0]});n.kugel([0,-.066,.140],[.034,.012,.062],g,10,6);
 n.kugel([0,-.014,.262],[.021,.016,.015],'S',12,8);
 /* Faenge */for(const s of[-1,1]){for(const[X,Z,l]of[[.026,.208,.034],[.034,.178,.020],[.039,.150,.018]])n.rohr([[s*X,-.050,Z],[s*X*.96,-.050-l,Z+.004]],[.0065,.0006],'w',6);n.rohr([[s*.018,-.086,.196],[s*.019,-.060,.202]],[.005,.0006],'w',5)}
 /* Augen: schwarz eingefasst, leuchtende Iris, Schlitz, Glanzpunkt, dunkle boese Braue */
 for(const s of[-1,1]){n.mit(lage(s*.062,.040,.116,s*.42,-.12,s*.30),()=>{n.kugel([0,0,0],[.039,.029,.022],'K',16,10);n.kugel([0,-.001,.010],[.030,.021,.018],g,16,10);n.kugel([0,-.001,.021],[.0055,.018,.010],'K',8,8);n.kugel([s*-.009,.009,.026],[.0055,.0055,.004],'W',6,5)});n.rohr([[s*.018,.052,.150],[s*.060,.082,.140],[s*.112,.096,.098]],[.006,.013,.001],'E',7)}
 /* Goldschmuck auf der Stirn */n.mit(lage(0,.112,.118,0,-.62),()=>zier(n,'sonne',.088,'gY'));n.mit(lage(0,.104,.136,0,-.50),()=>zier(n,'kristall',.040,g));
 /* Riesige Ohren mit Leuchten innen, dunklen Spitzen und Goldring */
 for(const s of[-1,1]){const P=[[s*.080,.110,-.010],[s*.118,.200,-.016],[s*.150,.330,-.036]];n.rohr(P,[.064,.050,.0015],'H',14,{fl:.50,hoch:[0,0,1]});n.rohr([[s*.140,.288,-.030],[s*.153,.342,-.038]],[.0195,.001],'E',10,{fl:.56,hoch:[0,0,1]});n.rohr([[s*.082,.122,.018],[s*.116,.200,.010],[s*.143,.292,-.016]],[.042,.031,.001],C,10,{fl:.34,hoch:[0,0,1]});n.rohr([[s*.085,.134,.029],[s*.114,.196,.020],[s*.134,.256,.003]],[.020,.014,.001],g,8,{fl:.34,hoch:[0,0,1]});
  n.mit(lage(s*.160,.225,-.014,s*1.2),()=>zier(n,'ring',.034,'g'));for(let i=0;i<4;i++)zot(n,[s*(.050+i*.018),.128,.030],[s*.012,.050+i*.006,.022],.011,C)}
 /* Fell: Backenbart, Stirnschopf, Maehne um den Hals */
 for(const s of[-1,1])for(let i=0;i<7;i++){const t=i/6;zot(n,[s*(.118+.012*sin(t*PI)),.030-.125*t,.050-.020*t],[s*(.072+.020*sin(t*PI)),-.022-.030*t,-.030],.021,i%2?'H':C,6)}
 for(let i=0;i<7;i++){const a=(i/6-.5)*1.5;zot(n,[sin(a)*.040,.140,.050-Math.abs(a)*.02],[sin(a)*.055,.052,.030-.02*i%2],.014,i%2?C:'H')}
 for(const[y,r,l,N,m,v]of[[-.088,.108,.100,17,'H',0],[-.112,.104,.116,19,C,.5],[-.128,.096,.086,15,'H',.25]])for(let i=0;i<N;i++){const a=(i+v)/N*TAU;zot(n,[sin(a)*r,y,cos(a)*r*.96],[sin(a)*l*.62,-l*.66,cos(a)*l*.60],.025,m,6)}
 /* Flammenkamm aus Fuchsfeuer und ein Strahlenkranz hinter dem Kopf */
 for(let i=0;i<6;i++){const f=-.35+i*.36,r=.145;n.mit(lage(0,.020+cos(f)*r*.94+.045,-.004-sin(f)*r*1.35,PI/2,0,0),()=>zier(n,'flamme',.150-.008*i,o.fl||'cBW'))}
 n.mit(lage(0,.075,-.205),()=>{n.rohr(Array.from({length:40},(_,i)=>[sin(i/40*TAU)*.245,cos(i/40*TAU)*.245,0]),.0075,'g',6,{zu:1});n.rohr(Array.from({length:40},(_,i)=>[sin(i/40*TAU)*.225,cos(i/40*TAU)*.225,0]),.0032,g,5,{zu:1});for(let i=0;i<15;i++){const a=i/15*TAU,l=i%2?.070:.125;n.mit(lage(sin(a)*.245,cos(a)*.245,0,0,0,-a),()=>n.rohr([[0,0,0],[0,l,0]],[.020,.0008],i%2?g:'g',4,{fl:.4,hoch:[0,0,1]}))}})}
/* Ein Fellbueschel: schmale Pyramide mit Knick, liegt am Koerper an und steht an der Spitze ab. p Ansatz, d Laengsrichtung, e nach aussen, l Laenge, b Breite, h wie weit die Spitze absteht */
const buesch=(n,p,d,e,l,b,h,m,kn=.5)=>{const q=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]],V=(x,y,z)=>[0,1,2].map(i=>p[i]+d[i]*x+e[i]*y+q[i]*z);
 n.dazu([V(0,-b*.15,-b),V(0,b*.42,0),V(0,-b*.15,b),V(l*kn,h*.42,-b*.82),V(l*kn,h*.42+b*.50,0),V(l*kn,h*.42,b*.82),V(l,h,0)],[0,3,1,1,3,4,1,4,2,2,4,5,3,6,4,4,6,5,0,2,5,0,5,3,3,5,6],m)};
const einh=v=>{const l=Math.hypot(...v)||1;return v.map(x=>x/l)},kr=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
/* Neun Schweife als Faecher: jeder aus rund hundert Fellbuescheln in mehreren Toenen, creme auslaufend, die Spitze glueht */
export function schweife(n,x,o){const T=n.T;n.T=p=>[-p[0],p[1]+x.hy-.585,-p[2]-.10];n.kn=()=>[0,0,255];const N=9,G=o.g||1,g=o.gl||'c',C=o.c||'4',R=.0365*G,B=14,rr=s=>R*(.42+2.05*Math.pow(Math.max(0,sin(PI*Math.min(1,Math.pow(s,1.45)*.84+.07))),1.05));n.wind=p=>Math.round(Math.max(0,Math.min(1,(Math.hypot(p[0],p[1]+.2)-.35)/1.2))*22);
 for(let i=0;i<N;i++){const P=Array.from({length:B+1},(_,j)=>schweif(i,j/B,N,G)),ri=j=>einh([0,1,2].map(k=>P[Math.min(B,j+1)][k]-P[Math.max(0,j-1)][k]));
  n.rohr(P.slice(0,10),s=>rr(s*9/B)*.90,'H',7);n.rohr(P.slice(8),s=>rr(mix(8/B,1,s))*.84+.001,C,7);
  for(let j=1;j<B;j++){const t=j/B,d=ri(j),u=einh(kr(d,[0,0,1])),v=kr(u,d),r=rr(t),K=j<3?6:8;for(let k=0;k<K;k++){const w=(k+(j%2)*.5)/K*TAU+i*.7,z=((i*31+j*17+k*7)%13)/13,e=[0,1,2].map(c=>u[c]*cos(w)+v[c]*sin(w)),y=t+(z-.5)*.09,m=y>.86?(z>.45?g:'W'):y>.70?(z<.16?'e':C):y>.62?(z>.5?C:'7'):z<.18?'u':z<.42?'o':z<.50?'q':'H';
   buesch(n,[0,1,2].map(c=>P[j][c]+e[c]*r*.80),d,e,(.120+.050*z)*G*(t<.2?.75:1),r*(2.5/K)*1.9,(.022+.034*z)*G,m)}}
  /* Spitze: ein Pinsel aus gluehenden Buescheln */const d=ri(B),u=einh(kr(d,[0,0,1])),v=kr(u,d),e=P[B];for(let k=0;k<6;k++){const w=k/6*TAU,a=[0,1,2].map(c=>u[c]*cos(w)+v[c]*sin(w));buesch(n,[0,1,2].map(c=>e[c]-d[c]*.05+a[c]*.010),d,a,(.17+.05*(k%2))*G,.017*G,(k%2?.030:.012)*G,k%2?g:'W')}
  {const a=P[2],q=ri(2);n.mit(lage(a[0],a[1],a[2],Math.atan2(q[0],q[2]),-Math.asin(Math.max(-1,Math.min(1,q[1])))),()=>zier(n,'ring',rr(2/B)*2.6,'g'))}}
 n.kugel([0,-.01,.02],[.060,.070,.040],'H',10,7);n.wind=0;n.T=T;n.kn=()=>[3,0,255]}
