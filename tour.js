// Menuefuehrung: ein Kreis um das, worum es geht, dazu eine kleine Karte mit hoechstens zwei Saetzen
import{W}from'./sprache.js?v=2d22e617';
const $=i=>document.getElementById(i);let L=[],n=0,ende=null,e=null,t=0,lauf=0;
const bau=()=>{if(e)return;e=document.createElement('div');e.id='tour';e.hidden=true;e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.innerHTML='<i id="tourl"></i><div id="tourk"><small id="tourn"></small><h3 id="tourt"></h3><p id="tourx" aria-live="polite"></p><div><button id="tourz" class="leise"></button><button id="tourw" data-pad></button></div><button id="tours" class="leise"></button></div>';document.body.append(e);
 $('tourw').onclick=()=>geh(1);$('tourz').onclick=()=>geh(-1);$('tours').onclick=()=>zu();e.addEventListener('click',q=>{if(q.target===e||q.target.id==='tourl')geh(1)})};
export const offen=()=>!!e&&!e.hidden;
function zu(ganz){if(!offen())return;e.hidden=true;cancelAnimationFrame(lauf);clearInterval(t);const f=ende;ende=null;f?.(ganz===true)}
export const schliesse=()=>zu();
// Nur Schritte zeigen, deren Knopf es gerade gibt
const el=q=>{const a=typeof q.el==='function'?q.el():$(q.el);if(!a||a.hidden)return null;const r=a.getBoundingClientRect();return r.width>4&&r.height>4?a:null};
function geh(d){let i=n+d;while(i>=0&&i<L.length){L[i].vor?.();if(!L[i].el||el(L[i]))break;i+=d}if(i<0)return;if(i>=L.length)return zu(true);n=i;zeig()}
function zeig(){const q=L[n],l=n===L.length-1;$('tourn').textContent=(n+1)+' / '+L.length;$('tourt').textContent=q.t();$('tourx').textContent=q.x();$('tourw').textContent=l?W('Fertig','Done'):W('Weiter','Next');$('tourz').textContent=W('Zurück','Back');$('tourz').hidden=n===0;$('tours').textContent=W('Überspringen','Skip');$('tours').hidden=l;const a=q.el&&el(q);a?.scrollIntoView?.({block:'center',inline:'center'});setz();$('tourw').focus({preventScroll:true})}
// Kreis und Karte sitzen am Ziel, auch wenn sich etwas verschiebt oder das Handy gedreht wird
function setz(){if(!offen())return;const q=L[n],a=q.el&&el(q),l=$('tourl'),k=$('tourk');if(!a){l.style.cssText='left:50%;top:50%;width:0;height:0';k.style.cssText='left:50%;top:50%;translate:-50% -50%';return}
 const r=a.getBoundingClientRect(),p=6,x=Math.max(3,r.left-p),y=Math.max(3,r.top-p),x1=Math.min(innerWidth-3,r.right+p),y1=Math.min(innerHeight-3,r.bottom+p);l.style.cssText=`left:${x}px;top:${y}px;width:${x1-x}px;height:${y1-y}px`;
 const kw=k.offsetWidth,kh=k.offsetHeight,g=12;let kx=Math.min(Math.max(10,(x+x1)/2-kw/2),innerWidth-kw-10),ky;if(y1+g+kh<innerHeight-8)ky=y1+g;else if(y-g-kh>8)ky=y-g-kh;else if(x-g-kw>8){kx=x-g-kw;ky=Math.min(Math.max(8,(y+y1)/2-kh/2),innerHeight-kh-8)}else if(x1+g+kw<innerWidth-8){kx=x1+g;ky=Math.min(Math.max(8,(y+y1)/2-kh/2),innerHeight-kh-8)}else ky=(y+y1)/2>innerHeight/2?8:innerHeight-kh-8;k.style.cssText=`left:${kx}px;top:${ky}px`}
export function starte(schritte,f){bau();if(offen())return;L=schritte;n=-1;ende=f;e.hidden=false;clearInterval(t);t=setInterval(setz,200);geh(1)}
addEventListener('resize',setz);
addEventListener('keydown',q=>{if(!offen())return;if(q.key==='Escape')zu();else if(q.key==='ArrowRight'||q.key==='Enter'||q.key===' ')geh(1);else if(q.key==='ArrowLeft'||q.key==='Backspace')geh(-1);q.preventDefault();q.stopImmediatePropagation()},true);
