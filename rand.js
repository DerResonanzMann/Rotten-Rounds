// Effekte am Bildschirmrand: Flammen, Eis, Blitze, Heilkreuze und so weiter, dazu die Tentakel, wenn der Greifer einen gepackt hat.
// Gemalt wird nur ein Rahmen, die Mitte des Bildes kostet nichts. Alles liegt ueber dem fertigen Bild und unter der Anzeige.
import*as T from'./lib/three.module.min.js';
const S1=new T.Scene(),K0=new T.Camera(),VOLL={value:new T.Vector2(1,1)},ZEIT={value:0},RAU={value:null},TIEFE_={value:.3};
/* Rahmen: acht Ecken, aussen der Bildrand, innen die Tiefe */
const rahmen=new T.BufferGeometry();rahmen.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1],3));rahmen.setIndex([0,1,5,0,5,4,1,2,6,1,6,5,2,3,7,2,7,6,3,0,4,3,4,7]);
const BLEND={transparent:true,depthTest:false,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,side:T.DoubleSide};
const KOPF=`uniform sampler2D rau;uniform vec2 gr;uniform float t,v,z,ein,beat,ruhig,tf;varying vec2 p;
float n(vec2 q){return texture2D(rau,q/64.).r;}float fb(vec2 q){return n(q)*.55+n(q*2.1+7.3)*.29+n(q*4.3+3.1)*.16;}
float h1(vec2 q){return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453);}vec2 h2(vec2 q){return vec2(h1(q),h1(q+19.19));}
/* steigende (oder fallende) Zeichen am Rand: Zelle, Platz darin, Zufall */
void main(){vec2 a=gr*.5-abs(p);float d=min(a.x,a.y),k=clamp(1.-d/tf,0.,1.);vec4 o=vec4(0.);`,FUSS=`gl_FragColor=o*v;}`;
const lage=(spalte,tempo,innen)=>`{float g=${spalte};vec2 q=vec2(p.x,p.y-t*${tempo});float sp=floor(q.x/g);q.y-=h1(vec2(sp,3.))*7.+t*.10*h1(vec2(sp,9.));vec2 id=vec2(sp,floor(q.y/g)),c=(q-(id+.5)*g),r=h2(id);${innen}}`;
const KREUZ=(g,tempo,s)=>lage(g,tempo,`float da=step(1.-dicht,r.x),gr_=g*(.24+.15*r.y);c.x-=sin(t*1.6+r.y*20.)*g*.09;vec2 b=abs(c)/gr_;float e=min(max(b.x-.34,b.y-1.),max(b.x-1.,b.y-.34)),w=fwidth(b.y)*1.2,f=1.-smoothstep(-w,w,e),ra=1.-smoothstep(-w,w,e-.16),gl=exp(-max(e,0.)*3.2)*.42;float ks=max(clamp(1.-a.x/tf,0.,1.)*1.15,clamp(1.-(p.y+gr.y*.5)/(tf*.55),0.,1.)*.8),le=ks*(1.25-.95*smoothstep(-.2,.5,p.y/gr.y))*da*${s};le=clamp(le*1.7,0.,1.);vec3 cc=mix(vec3(.10,.85,.36),vec3(.82,1.,.86),smoothstep(-.05,-.34,e));o+=vec4((cc*f+vec3(.01,.16,.06)*max(0.,ra-f)+vec3(.06,.75,.28)*gl)*le,max(ra*.95,gl*.25)*le)*(1.-o.a);`);
const ARTEN={
/* Flammen lecken von den Seiten und von unten hoch */
c_feuer:`float hoch=smoothstep(.55,-.5,p.y/gr.y);vec2 q=vec2(p.x*7.,p.y*3.1-t*3.0);float wa=n(vec2(p.x*3.+4.,p.y*2.-t*1.7))-.5;q.x+=wa*2.6;float f=fb(q),unten=a.y/(tf*(1.05+.5*n(vec2(p.x*5.,t*.9)))),seite=a.x/(tf*(.35+.75*hoch)),m=p.y<0.?min(unten,seite):seite;float zu=n(vec2(p.x*9.+3.,p.y*2.2-t*2.4));float e=.50-m*1.05+(f-.5)*2.3+(zu-.5)*.8+z*.30;e=min(e,.55+f*.75);e*=smoothstep(1.05,.55,d/tf);float g=smoothstep(.04,.34,e);vec3 c=mix(vec3(.62,.05,.0),vec3(1.,.36,.03),smoothstep(.15,.5,e));c=mix(c,vec3(1.,.80,.22),smoothstep(.45,.82,e));c=mix(c,vec3(1.,.97,.78),smoothstep(.85,1.25,e));o=vec4(c*g*.95,g*.62);
/* Funken */`+lage('.05','.62',`float an=step(.86,r.x),l=length((c-(r-.5)*g*.5)*vec2(1.,.55))/g;float s=an*smoothstep(.10,.02,l)*k*(.5+.5*sin(t*17.+r.y*40.));o+=vec4(vec3(1.,.62,.18)*s*1.5,s*.5);`)+`o+=vec4(vec3(1.,.28,.03)*k*k*.22,0.);`,
/* Eis waechst aus den Ecken */
c_frost:`vec2 q=p*9.;q+=(vec2(n(p*6.),n(p*6.+9.))-.5)*1.1;vec2 i=floor(q),f=fract(q);float a1=9.,a2=9.;vec2 zi=i;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 b=vec2(float(x),float(y)),r=b+h2(i+b)-f;float l=dot(r,r);if(l<a1){a2=a1;a1=l;zi=i+b;}else if(l<a2)a2=l;}float ka=sqrt(a2)-sqrt(a1),ri=smoothstep(.10,.0,ka),fl=h1(zi),ecke=1.-smoothstep(.1,.75,length(a)/(tf*2.2));float w=(k*.72+ecke*.50+(fb(p*5.)-.5)*.75+(fl-.5)*.30)*ein;float m=smoothstep(.42,.62,w),kern=smoothstep(.6,1.2,w),nad=smoothstep(.60,.95,abs(fract(dot(q,vec2(cos(fl*6.28),sin(fl*6.28)))*2.6)-.5)*2.);float gl=pow(max(0.,sin(t*1.3+fl*40.)),24.)*.7;vec3 c=mix(vec3(.30,.62,.88),vec3(.86,.97,1.),kern*.75+ri*.4+fl*.18)+gl*.35;float al=m*(.20+.40*kern+.35*ri+.12*nad+gl*.3);al=min(al,.85);o=vec4(c*al+vec3(.5,.9,1.)*smoothstep(.36,.45,w)*smoothstep(.56,.45,w)*.5,al);`,
/* Blitze springen am Rand entlang */
c_schock:`float tk=ruhig>.5?floor(t*1.5):floor(t*15.);vec3 c=vec3(0.);for(int i=0;i<3;i++){float j=float(i);vec2 q=p*(2.6+j*1.3)+vec2(h1(vec2(tk,j)),h1(vec2(j,tk)))*50.;float f=n(q)*.62+n(q*2.7)*.24+n(q*6.1)*.14,l=abs(f-.5);float an=step(ruhig>.5?.0:.28,h1(vec2(tk*1.7,j+5.)));c+=(vec3(.80,.93,1.)*smoothstep(.013,.0,l)*1.5+vec3(.18,.48,1.)*(.014/(l+.014))*.55)*an;}float m=smoothstep(.05,.8,k);c*=m;c+=vec3(.10,.30,.9)*k*k*(.35+z*.6);o=vec4(c,clamp(max(c.r,c.b)*.42,0.,.8));`,
/* Geisternebel */
c_geist:`vec2 q=p*2.6;vec2 w=vec2(fb(q+vec2(t*.13,-t*.22)),fb(q+vec2(-t*.17,t*.05)+5.));float f=fb(q*1.3+w*3.4-vec2(0.,t*.30)),st=smoothstep(.04,.0,abs(f-.52))*.8;float m=smoothstep(.28,1.05,k+(f-.5)*1.5);vec3 c=mix(vec3(.17,.12,.42),vec3(.74,.68,1.),smoothstep(.38,.72,f)*.75);o=vec4(c*m*.72+vec3(.80,.74,1.)*st*m,m*.66);`,
/* Heilkreuze steigen an den Seiten auf */
c_heil:`float dicht=.30+.28*z;o=vec4(0.);`+KREUZ('.105','.20','.95')+KREUZ('.066','.31','.8')+`float gl=k*k*(.30+.06*sin(t*3.))*(1.-o.a);o+=vec4(vec3(.05,.72,.27)*gl,gl*.35);`,
/* Zielgeraet der Drohne */
c_drohne:`vec2 q=p*17.;vec2 s=vec2(1.,1.732),u=mod(q,s)-s*.5,w=mod(q-s*.5,s)-s*.5,e=dot(u,u)<dot(w,w)?u:w,id=q-e;float he=max(dot(abs(e),vec2(.5,.866)),abs(e.x)),li=smoothstep(.43,.49,he),la=smoothstep(.16,.0,abs(fract(t*.22)*1.5-.25-(p.y/gr.y+.5)));float an=step(.90-la*.45,h1(id+floor(t*2.+h1(id)*3.)));float m=smoothstep(.12,1.,k);vec3 c=vec3(1.,.68,.16)*(li*(.40+la*1.1)+an*.38*(1.-li));/* Winkel in den Ecken */vec2 b=a-.045;float ec=step(0.,min(b.x,b.y))*step(max(b.x,b.y),.17)*step(min(b.x,b.y),.009);o=vec4(c*m+vec3(1.,.82,.35)*ec,(li*.35+an*.3)*m+ec*.9+k*k*.22);`,
/* Zeit: Strichkranz, der sich kaum bewegt, und ein Zeiger */
c_zeit:`float w=atan(p.x/gr.x,p.y/gr.y),r=k;float tw=w*60./6.28318+t*.35,id=floor(tw),st=abs(fract(tw)-.5),lang=mod(id,5.)<.5?1.:0.;float ti=smoothstep(.10+.07*lang,.05+.07*lang,st)*smoothstep(.70-.28*lang,.74-.28*lang,r);float zg=mod(w-t*.7+3.14159,6.28318)/6.28318,sw=pow(zg,7.);float ri=smoothstep(.10,.0,abs(fract(d/tf*2.2+t*.28)-.5))*k;float ne=fb(p*2.2+t*.05);vec3 c=vec3(.76,.62,1.)*ti*(.55+1.2*sw)+vec3(.42,.25,.95)*(ri*.45+k*k*(.35+.5*ne)+sw*k*.40);o=vec4(c,clamp(ti*.55+k*k*.38+ri*.15,0.,.85));`,
/* Bass: Pegel schlagen vom Rand herein */
c_box:`bool se=a.x<a.y;float s=(se?p.y:p.x)*24.,id=floor(s);float hl=.10+.95*smoothstep(.25,.80,h1(vec2(id,se?sign(p.x):sign(p.y)*3.))*.45+.55*n(vec2(id*5.3+(se?sign(p.x)*9.:0.),t*5.)));hl*=.38+.55*beat+.4*z;float x=d/tf,sg=step(.18,fract(d*46.)),ba=step(.16,abs(fract(s)-.5)*-1.+.5+.08),m=step(x,hl*.92)*sg*ba;vec3 c=mix(vec3(1.,.16,.50),vec3(1.,.72,.25),smoothstep(.35,.85,x));float gl=k*k*(.20+.35*beat);o=vec4(c*m*.80+vec3(1.,.15,.5)*gl,m*.55+gl*.3);`,
/* Abbild: gestoertes Hologramm */
c_klon:`float tk=ruhig>.5?floor(t*1.2):floor(t*9.);float zl=floor(p.y*26.),j=h1(vec2(zl,tk)),ve=step(.80,j)*(h1(vec2(tk,zl))-.5)*.30;vec2 q=vec2(p.x+ve,p.y);float dx=gr.x*.5-abs(q.x),kk=clamp(1.-min(dx,a.y)/tf,0.,1.);float sc=.55+.45*sin(p.y*520.-t*9.),bl=step(.60-.30*z,h1(floor(q*vec2(9.,26.))+tk*.37))*step(.22,kk);float ka=smoothstep(.30,.36,kk)*smoothstep(.44,.38,kk);vec3 c=vec3(.25,.92,1.)*(bl*.42*kk+ka*.45+kk*kk*.38)*sc+vec3(1.,.15,.6)*step(.93,j)*kk*.45;o=vec4(c,clamp(max(c.g,c.r)*.55,0.,.8));`,
/* Goldregen: Muenzen fallen und drehen sich */
c_regen:lage('.095','-.42',`float da=step(.52-.25*z,r.x),dr=cos(t*(3.+3.*r.y)+r.x*30.),gr_=g*(.22+.10*r.y);vec2 b=c-(r-.5)*g*.35;b.x/=max(abs(dr),.12);float l=length(b)/gr_,w=fwidth(l)*1.2,f=(1.-smoothstep(1.-w,1.+w,l))*da,ra=smoothstep(.66,.78,l),gl=pow(max(0.,1.-abs(b.x+b.y)/gr_*2.2),2.)*abs(dr);float le=clamp(k*1.7,0.,1.);vec3 cc=mix(vec3(1.,.74,.14),vec3(.78,.44,.04),ra)*(.55+.45*abs(dr))+gl*.6;o+=vec4(cc*f*le,f*le);`)+lage('.045','-.75',`float an=step(.84,r.x),l=abs(c.x)/g*9.+abs(c.y)/g*1.6,s=an*smoothstep(1.,.0,l)*k*(1.-o.a);o+=vec4(vec3(1.,.82,.35)*s*1.1,s*.4);`)+`float gl=k*k*.30*(1.-o.a);o+=vec4(vec3(1.,.62,.08)*gl,gl*.4);`,
/* Schleim am Rand, solange der Greifer einen haelt. ein sinkt beim Loslassen, dann laeuft er herunter */
greif:`float lo=1.-ein;vec2 q=p;q.y+=lo*lo*gr.y*.9;float tr=n(vec2(p.x*9.,1.))*.6+n(vec2(p.x*23.,4.))*.4,na=smoothstep(.30,.0,(gr.y*.5-p.y)/(tf*(.25+1.5*tr*(1.+lo*2.5)))-.75);float f=fb(q*vec2(6.,3.5)+vec2(t*.05,t*.09)),ad=smoothstep(.05,.0,abs(fb(q*3.4+3.)-.5));float w=k*1.15+(f-.5)*.9+.12*sin(t*7.)*k,m=max(smoothstep(.50,.80,w),na*.85)*smoothstep(.0,.22,k)*min(1.,ein*1.6);float gz=smoothstep(.58,.74,f)*m;vec3 c=mix(vec3(.10,.012,.045),vec3(.40,.05,.16),f)+vec3(.55,.05,.18)*ad*.45;o=vec4(c*m*.92+vec3(1.,.70,.80)*gz*.30,m*.90);`};
const MATS={},netz=new T.Mesh(rahmen);netz.frustumCulled=false;S1.add(netz);
const uni=()=>({rau:RAU,gr:VOLL,t:ZEIT,tf:TIEFE_,v:{value:1},z:{value:0},ein:{value:1},beat:{value:0},ruhig:{value:0}});
const mat=a=>MATS[a]??=new T.ShaderMaterial({...BLEND,uniforms:uni(),vertexShader:'uniform vec2 gr;uniform float tf;varying vec2 p;void main(){vec2 q=position.xy*gr*.5-position.xy*tf*position.z;p=q;gl_Position=vec4(q/gr*2.,0.,1.);}',fragmentShader:(KOPF+ARTEN[a]+FUSS)});
// ================= Tentakel: Baender, die sich von aussen ins Bild ringeln
const TN=11,TG=46,tg=new T.BufferGeometry();{const P=[],I=[];for(let i=0;i<TN;i++)for(let j=0;j<=TG;j++){for(const v of[-1.45,1.45])P.push(j/TG,v,i);if(j<TG){const m=(i*(TG+1)+j)*2;I.push(m,m+1,m+2,m+1,m+3,m+2)}}tg.setAttribute('position',new T.Float32BufferAttribute(P,3));tg.setIndex(I)}
/* A: Ansatz am Rand (-.5 bis .5), Richtung, Laenge. B: Biegung, Kringel, Dicke, Verzug */
const TA=Array.from({length:TN},()=>new T.Vector4()),TB=Array.from({length:TN},()=>new T.Vector4());
const TM=new T.ShaderMaterial({...BLEND,uniforms:{rau:RAU,gr:VOLL,t:ZEIT,g:{value:0},los:{value:0},dr:{value:0},A:{value:TA},B:{value:TB}},vertexShader:`uniform vec2 gr;uniform float t,g,los,dr;uniform vec4 A[${TN}],B[${TN}];varying vec4 w;varying vec2 o;
void main(){int i=int(position.z+.5);vec4 a=A[i],b=B[i];float u=position.x,s=position.z*2.399,e=clamp((g-b.w)/.34,0.,1.);e=1.-pow(1.-e,3.)*(1.-e*.0)+.10*sin(e*3.14159);/* Loslassen: erst haften, dann schlaff werden und herunterrutschen */float l=max(0.,los-b.w*2.2),sl=smoothstep(0.,.55,l),len=a.w*e;
vec2 q=a.xy*gr,di=vec2(0.);float du=u/16.;for(int k=0;k<16;k++){float x=(float(k)+.5)*du,wk=a.z+b.x*x+b.y*x*x*x*x*(1.-sl*.85)+sin(x*6.5-t*2.6+s)*(.30-.14*sl)*x*(1.+dr*.8)+sin(x*13.+t*3.7+s*3.)*.06*x;vec2 r=vec2(cos(wk),sin(wk));r=normalize(mix(r,vec2(sin(s*5.)*.35,-1.),sl*(.25+.55*x)));q+=r*len*du;di=r;}
float ru=l*.10+smoothstep(.12,1.,l)*l*l*1.05*max(1.,gr.y);q.y-=ru*(1.+.22*sin(s*7.));q.x+=sin(l*5.+u*3.+s)*.02*sl;
float en=mix(1.,smoothstep(0.,.10,u),sl),rd=b.z*(pow(max(0.,1.-u*.96),.85)+.035)*(1.+.10*dr*sin(u*22.-t*9.))*en*(.4+.6*min(e,1.));vec2 no=vec2(-di.y,di.x);vec2 z=q+no*rd*position.y;w=vec4(u,position.y,position.z,rd);o=vec2(len,atan(di.y,di.x));gl_Position=vec4(z/gr*2.,0.,e<=0.?2.:1.);if(e<=0.)gl_Position=vec4(3.,3.,0.,1.);}`,
fragmentShader:`uniform sampler2D rau;uniform float t,dr;varying vec4 w;varying vec2 o;float n(vec2 q){return texture2D(rau,q/64.).r;}
void main(){float u=w.x,v=w.y,a=abs(v),aa=fwidth(v)*1.3;float sch=(1.-smoothstep(.75,1.45,a))*.55*smoothstep(1.,.93,u);float k=1.-smoothstep(1.-aa,1.,a);k*=smoothstep(1.,.985,u);if(k<.004){gl_FragColor=vec4(0.,0.,0.,sch);return;}
float ph=-15.*log(1.-u*.95),cl=o.x*(1.-u*.95)/14.25/max(w.w,1e-4);vec3 N=vec3(0.,v,sqrt(max(0.,1.-v*v)));float ru=n(vec2(ph*3.1+w.z*17.,v*5.)),ru2=n(vec2(ph*9.+w.z*5.,v*13.));N.x+=(ru-.5)*.7;N.y+=(ru2-.5)*.45;/* Ringfalten */N.x+=sin(ph*12.566)*.16*(1.-smoothstep(.1,.5,v));
vec3 c=mix(vec3(.20,.022,.085),vec3(.46,.07,.17),ru*.8+.1);c=mix(c,vec3(.09,.012,.05),smoothstep(.62,.35,ru2)*.45);float un=smoothstep(.02,.34,v);c=mix(c,vec3(.80,.42,.46),un*.85);
/* Saugnaepfe auf der Unterseite */vec2 sp=vec2((fract(ph)-.5)*cl,(v-.46));sp.y/=max(N.z,.45);float r=length(sp),sg=.33,ri=smoothstep(sg,sg-.07,r),mu=smoothstep(.19,.11,r);c=mix(c,vec3(.96,.66,.64),ri);c=mix(c,vec3(.24,.02,.07),mu);if(r<sg)N.xy+=sp*(r>.19?2.4:-2.6);
N=normalize(N);float cs=cos(o.y),sn=sin(o.y);vec3 M=vec3(N.x*cs-N.y*sn,N.x*sn+N.y*cs,N.z);vec3 L=normalize(vec3(-.35,.62,.70)),H=normalize(L+vec3(0.,0.,1.));float di=max(0.,dot(M,L)),se=pow(max(0.,dot(M,H)),46.),s2=pow(max(0.,dot(M,H)),9.);
vec3 f=c*(.26+.95*di)+vec3(1.,.82,.86)*se*.85+vec3(.9,.35,.45)*s2*.13+vec3(1.,.16,.42)*pow(1.-max(0.,M.z),3.)*.42*(1.+dr*.6);f*=.82+.18*sin(ph*.9-t*6.)*dr;f*=mix(1.,.55,smoothstep(.72,1.,a));gl_FragColor=vec4(f*k,max(k,sch));}`});
const tn=new T.Mesh(tg,TM);tn.frustumCulled=false;tn.renderOrder=2;const S2=new T.Scene();S2.add(tn);
function wuerfel(){const R=Math.random,hoch=VOLL.value.y>VOLL.value.x*1.15,L=[/* links */[-.5,.34,-.35],[-.5,.02,.25],[-.5,-.34,.5],/* rechts */[.5,.30,3.4],[.5,-.05,2.9],[.5,-.38,2.6],/* oben */[-.27,.5,-1.2],[.24,.5,-1.95],/* unten */[-.20,-.5,1.95],[.27,-.5,1.25],/* einer quer */[R()<.5?-.5:.5,.18,0]];if(L[10][0]>0)L[10][2]=3.14;
 L.forEach(([x,y,w],i)=>{const q=i===10?1.25:i<6?.95:i<8?.85:.62,bi=(R()<.5?-1:1);if(Math.abs(x)===.5)x*=1.10;else y*=1.12;TA[i].set(x,y+(R()-.5)*.07,w+(R()-.5)*.35,q*(.88+R()*.3)*(hoch?.88:1));/* Die Mitte bleibt meist frei: vom Zentrum weg kringeln */TB[i].set(bi*(.35+R()*.65),bi*(3.2+R()*3.6),(i===10?.060:.050+R()*.022)*(hoch?.9:1),i===10?.16:R()*.13)})}
// ================= Zustand
let griff=0,los=0,heilT=0,heilV=0,hilf=0,lastArt='',ein=0,druck=0,hatte=false;const LAGEN=[];
export const heile=()=>{heilT=2.4};
export const druecke=()=>{druck=1};
export const st=()=>({griff,los,heilT,heilV,hilf,LAGEN:LAGEN.map(l=>l[0])});
export const still=()=>{griff=los=heilT=heilV=hilf=ein=0;hatte=false;LAGEN.length=0};
/* art: laufende Faehigkeit, v: Staerke, z: frisch gezuendet (1 bis 0), hilfe: wie sehr einem gerade aufgeholfen wird, gepackt: vom Greifer gehalten */
export function takt(dt,{art='',v=0,z=0,hilfe=0,gepackt=false,ruhig=false,beat=0,zeit=0,B=1,H=1}){const m=Math.min(B,H);VOLL.value.set(B/m,H/m);TIEFE_.value=H>B*1.15?.235:.27;ZEIT.value=ruhig?zeit*.35%200:zeit%200;LAGEN.length=0;
 if(art!==lastArt){lastArt=art;ein=0}ein=Math.min(1,ein+dt*1.6);if(art&&v>.01&&ARTEN[art])LAGEN.push([art,Math.min(1,v*1.25),z,art==='c_frost'?ein*(2-ein):1,beat,ruhig]);
 heilT=Math.max(0,heilT-dt);const hz=heilT>0?Math.min(1,heilT/.9):0;hilf+=(hilfe-hilf)*Math.min(1,dt*6);heilV=Math.max(hz,hilf*.75);if(heilV>.02&&art!=='c_heil')LAGEN.push(['c_heil',heilV,hz,1,beat,ruhig]);
 druck=Math.max(0,druck-dt*2.2);if(gepackt){if(!hatte){wuerfel();griff=0;los=0}griff+=dt;hatte=true;los=0}else if(hatte){los+=dt;if(los>2.7){hatte=false;griff=los=0}}
 if(hatte)LAGEN.push(['greif',Math.min(1,griff*3.5),0,Math.max(0,1-Math.max(0,los-.1)/2.1),beat,ruhig]);return LAGEN.length}
export const mitTentakeln=()=>hatte;
export const setzRauschen=t=>{RAU.value=t};
export function male(R){if(!LAGEN.length)return;const ac=R.autoClear;R.autoClear=false;R.setRenderTarget(null);for(const[a,v,z,e,b,ru]of LAGEN){const u=(netz.material=mat(a)).uniforms;u.v.value=v;u.z.value=z;u.ein.value=e;u.beat.value=b;u.ruhig.value=ru?1:0;R.render(S1,K0)}if(hatte){const u=TM.uniforms;u.g.value=griff;u.los.value=los;u.dr.value=druck+.35;R.render(S2,K0)}R.autoClear=ac}
/* Vor der Runde uebersetzen, damit beim ersten Einsatz nichts ruckelt */
export function vorbereiten(R,art,greifer){try{for(const a of new Set([art,'c_heil',greifer?'greif':''])){if(!ARTEN[a])continue;netz.material=mat(a);R.compile(S1,K0)}if(greifer)R.compile(S2,K0)}catch{}}
export const NAMEN=Object.keys(ARTEN);
