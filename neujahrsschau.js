// Der grosse Moment zum Jahreswechsel: Aus einem einzigen Knall wird ein riesiger Totenkopf mit Partyhut. Er lacht, stuerzt in sich zusammen,
// platzt noch einmal und seine Funken schreiben das neue Jahr an den Himmel, bevor alles als Goldregen herunterkommt.
// Alle Funken liegen fest im Speicher, ihre ganze Bewegung rechnet die Grafikkarte. Hier: Funken, Ablauf und Toene. Ausloeser: wunder.js
import*as T from'./lib/three.module.min.js';
export const DAUER=18.5,KNALL2=7.3;
const VS=`attribute vec4 d;attribute vec4 k;attribute vec4 z;attribute vec3 ck;attribute vec3 cz;uniform float t,g,alt;uniform vec2 um;varying vec2 u;varying vec3 c;
#define SS smoothstep
vec3 ort(float t){float s=d.w;vec3 v=normalize(d.xyz),p=v*(2.2+3.4*s)*(1.-exp(-3.2*t));p.y-=.5*t*t*.35;
 /* Totenkopf: gewoelbt, dreht sich, Kiefer klappt beim Lachen */
 float la=SS(2.7,3.,t)*(1.-SS(5.9,6.3,t)),ki=k.w*la*(.30+.30*abs(sin(t*9.5)));vec3 q=vec3(k.x,k.y-ki+la*.07*sin(t*19.),k.z);float w=.62*sin((t-2.)*1.15),cw=cos(w),sw=sin(w);q=vec3(q.x*cw+q.z*sw,q.y,-q.x*sw+q.z*cw);q.xy+=.018*vec2(sin(t*7.+s*60.),cos(t*8.+s*90.));
 float a=SS(.75+s*.5,1.9+s*.6,t);p=mix(p,q*2.75,a);
 /* Wirbel nach innen */float e=SS(6.35,7.25,t);if(e>0.){float r=e*e*7.,cr=cos(r),sr=sin(r);p.xy=mat2(cr,-sr,sr,cr)*p.xy;p*=1.-e*.985;}
 if(t>7.3){float x=t-7.3;vec3 b=v*(3.2+4.6*s)*(1.-exp(-4.2*x));b.y-=.25*x*x;vec3 j=vec3(z.xy*2.55,z.z*.25);j.y+=.10*sin(t*2.2+j.x*.9);j.xy+=.012*vec2(sin(t*9.+s*50.),cos(t*7.+s*80.));p=mix(b,j,SS(8.1+s*.5,9.3+s*.5,t));
  float f=max(0.,t-13.6-s*1.5);p+=vec3(v.x*.5*f,-.95*f*f+v.y*.3*f,v.z*.4*f);}
 return p;}
void main(){float s=d.w,L=g;vec3 A=ort(t),B=ort(max(0.,t-.05));vec4 a=viewMatrix*vec4(0.,0.,0.,1.);
 /* um: Mitte auf dem Schirm, das Bild haengt fest vor der Kamera und schwingt weich nach (JS) */
 vec3 m=vec3(um,-11.);vec3 P=m+A*L,Q=m+B*L;vec2 r=P.xy-Q.xy;float l=length(r);r=l>.0005?r/l:vec2(0.,1.);vec2 n=vec2(-r.y,r.x);
 float gr=(.024+.028*fract(s*17.))*(1.+1.6*exp(-6.*t)+1.6*exp(-7.*abs(t-7.35)))*alt,st=min(.9,l*1.25);u=position.xy*2.;P.xy+=n*position.x*2.*gr+r*(position.y*(2.*gr+st)-st*.5);
 vec3 gl=vec3(1.5,1.05,.45);float ph=SS(1.,2.2,t),j=SS(8.2,9.4,t);vec3 rb=.55+.55*cos(6.283*(z.x*.16-t*.22+vec3(0.,.33,.67)));
 c=mix(.5+.7*cos(6.283*(s*3.+vec3(0.,.33,.67))),ck,ph);c=mix(c,mix(cz,rb,.55),j);c=mix(c,gl,SS(13.2,14.2,t));
 float fl=.62+.38*sin(t*(9.+20.*fract(s*7.))+s*99.),au=1.-SS(14.8+s*1.8,16.3+s*2.,t),mi=1.+1.3*exp(-9.*abs(t-7.3));c*=fl*au*mi*SS(0.,.05,t)*1.35;
 gl_Position=au<.01?vec4(2.,2.,2.,1.):projectionMatrix*vec4(P,1.);}`;
const FS=`varying vec2 u;varying vec3 c;void main(){float d=length(u);if(d>1.)discard;float a=(1.-d)*(1.-d);gl_FragColor=vec4(c*a*1.5+vec3(1.)*max(c.r,max(c.g,c.b))*pow(max(0.,1.-d*2.2),2.)*.55,0.);}`;
/* Vorlage malen und Punkte daraus ziehen: [x,y,Farbe], gleichmaessig verteilt */
function punkte(w,h,mal,n){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});mal(g,w,h);const D=g.getImageData(0,0,w,h).data,l=[];for(let y=0;y<h;y+=2)for(let x=0;x<w;x+=2){const i=(y*w+x)*4;if(D[i+3]>140)l.push([x,y,D[i]/255,D[i+1]/255,D[i+2]/255])}for(let i=l.length;i>1;){const j=Math.random()*i--|0;[l[i],l[j]]=[l[j],l[i]]}return Array.from({length:n},(_,i)=>l[i%l.length])}
function kopf(g,w){const s=w/200;g.scale(s,s);const E=(x,y,a,b,f,r=0)=>{g.fillStyle=f;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
 /* Schaedel */E(100,112,58,54,'#e9f4ff');g.fillStyle='#e9f4ff';g.fillRect(64,130,72,38);
 /* Hut: Streifen und Bommel */g.save();g.beginPath();g.moveTo(66,70);g.lineTo(112,2);g.lineTo(136,72);g.closePath();g.clip();for(let i=0;i<9;i++){g.fillStyle=['#ff3d6e','#ffd23c','#39c8ff'][i%3];g.save();g.translate(100,70);g.rotate(-.35);g.fillRect(-70,-90+i*12,150,7.5);g.restore()}g.restore();E(112,5,9,9,'#fff3b0');
 g.globalCompositeOperation='destination-out';E(77,116,19,20,'#000',.15);E(123,116,19,20,'#000',-.15);g.beginPath();g.moveTo(100,132);g.lineTo(91,150);g.lineTo(109,150);g.fill();for(let i=0;i<5;i++)g.fillRect(70.500+i*13.500,154,3.500,15);g.fillRect(60,168.500,80,5);g.globalCompositeOperation='source-over';
 /* Gluehende Augen */E(78,118,8,8.500,'#ff2a1a');E(122,118,8,8.500,'#ff2a1a');
 /* Unterkiefer */g.fillStyle='#d5e8ff';g.beginPath();g.moveTo(63,174);g.lineTo(137,174);g.lineTo(128,196);g.quadraticCurveTo(100,206,72,196);g.closePath();g.fill();g.globalCompositeOperation='destination-out';for(let i=0;i<5;i++)g.fillRect(70.500+i*13.500,173,3.500,11);g.globalCompositeOperation='source-over'}
export function bau(Z){let N=null,t=-1,an=0,mx=0,my=0,jahr_='',ev=[],tun=()=>{},wx=null;
 const mach=(jahr,hoch,n)=>{const q=new T.PlaneGeometry(1,1),g=new T.InstancedBufferGeometry();g.index=q.index;g.setAttribute('position',q.attributes.position);const A={d:4,k:4,z:4,ck:3,cz:3},a={};for(const k in A)g.setAttribute(k,new T.InstancedBufferAttribute(a[k]=new Float32Array(n*A[k]),A[k]));
  const K=punkte(200,210,kopf,n),J=punkte(320,110,(g,w,h)=>{g.font=`900 ${h*.98}px 'Exo 2',Impact,sans-serif`;g.textAlign='center';g.textBaseline='middle';const v=g.createLinearGradient(0,10,0,h-10);v.addColorStop(0,'#fff2b0');v.addColorStop(.55,'#ffc22a');v.addColorStop(1,'#ff5a1a');g.fillStyle=v;g.fillText(jahr,w/2,h*.54,w*.96)},n);
  for(let i=0;i<n;i++){const u=1-2*(i+.5)/n,w=i*2.39996,r=Math.sqrt(1-u*u),s=Math.random();a.d.set([Math.cos(w)*r,u,Math.sin(w)*r,s],i*4);const[x,y,R,G,B]=K[i],X=(x-100)/100,Y=(104-y)/100,hut=y<72,z=Math.sqrt(Math.max(0,.42-X*X-Math.min(.3,(Y+.05)**2)*.6))*(Math.random()<.78?1:-.7);a.k.set([X,Y,hut?z*.6:R>.95&&G<.3?z*.75:z,y>172?1:0],i*4);{const w=R>.8&&B>.85?.6:1.1;a.ck.set([R**2*w*.75,G**2*w*.95,B**2*w*1.35],i*3)};const[jx,jy,JR,JG,JB]=J[i];a.z.set([(jx-160)/ (hoch?136:104),(55-jy)/(hoch?136:104),Math.random()-.5,0],i*4);a.cz.set([JR**2*1.3,JG**2*1.3,JB**2*1.3],i*3)}
  g.instanceCount=n;const M=new T.Mesh(g,new T.ShaderMaterial({uniforms:{t:{value:0},g:{value:1},alt:{value:1},um:{value:new T.Vector2}},vertexShader:VS,fragmentShader:FS,transparent:true,depthTest:false,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendEquation:T.AddEquation}));M.frustumCulled=false;M.renderOrder=60;M.visible=false;return M};
 return{/* los: tu(name) spielt Toene und Effekte zum passenden Zeitpunkt */los(jahr,o){if(N&&jahr_!==String(jahr)+o.hoch){Z.remove(N);N.geometry.dispose();N.material.dispose();N=null}if(!N){N=mach(String(jahr),o.hoch,o.n);jahr_=String(jahr)+o.hoch;Z.add(N)}t=o.ab||0;an=1;mx=my=0;/* Im Menue macht die Anzeige Platz, ein Tipp oder Tastendruck holt sie sofort zurueck */if(o.frei){document.body.classList.add('njs');const zu=()=>{document.body.classList.remove('njs');for(const k of['pointerdown','keydown'])removeEventListener(k,zu,true);clearTimeout(z_)},z_=setTimeout(zu,16500);setTimeout(()=>{for(const k of['pointerdown','keydown'])addEventListener(k,zu,true)},500)}wx=null;tun=o.tu||(()=>{});ev=[[0,'knall'],[1.05,'formt'],[2.7,'lacht'],[4.3,'lacht2'],[6.3,'sog'],[7.3,'knall2'],[8.9,'jahr'],[10.4,'salve'],[11.6,'salve'],[12.8,'salve'],[13.7,'regen']].filter(e=>e[0]>=t)},
 get an(){return!!an},get t(){return t},
 /* yaw: Blickrichtung, damit das Bild beim Drehen nachschwingt */
 takt(dt,cam,yaw=0){if(!an)return;t+=dt;while(ev.length&&ev[0][0]<=t)tun(ev.shift()[1]);if(t>DAUER){an=0;N.visible=false;return}N.visible=true;let dy=wx===null?0:yaw-wx;dy=Math.atan2(Math.sin(dy),Math.cos(dy));wx=yaw;mx=Math.max(-5,Math.min(5,mx+dy*7))*Math.exp(-dt*2.2);
  const H=2*11*Math.tan(cam.fov*Math.PI/360)/(cam.zoom||1),B=H*cam.aspect,g=Math.min(H/7.4,B/6.6),U_=N.material.uniforms;U_.t.value=t;U_.g.value=g;U_.alt.value=g*1.05;U_.um.value.set(mx*g,H*(B<H?.17:.13)+my)},
 weg(){an=0;if(N)N.visible=false}}}
