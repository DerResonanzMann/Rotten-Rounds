// Kopf jedes Menues: eine kleine LED-Wand wie auf der Buehne. Links laeuft ein Pegel im Takt, rechts leuchtet das Bild zum Menue
const BILD={
 geldb:['....#....','...###...','..#####..','.#######.','#########','.#######.','..#####..','...###...','....#....'],bonus:['..##.##..','.#..#..#.','..#####..','#########','####.####','.........','####.####','####.####','####.####'],feedb:['#########','#.......#','#.##.##.#','#.......#','#.####..#','#.......#','#########','..##.....','.#.......'],erfolge:['.#######.','##.###.##','#..###..#','##.###.##','.#######.','...###...','....#....','...###...','..#####..'],
 besten:['....#....','...##....','....#....','...###...','##.###...','.#.###...','#..###.##','######..#','#########'],
 freunde:['..##.....','.####.##.','.########','..##.####','######.##','#######..','#######..','######.##','######.##'],
 profil_:['...###...','..#####..','..#.#.#..','..#####..','...###...','.#######.','#########','#########','.........'],
 optionen:['..#...#..','..#...#..','.###..#..','.###..#..','..#..###.','..#..###.','..#...#..','..#...#..','.........'],
 wie:['.##......','.####....','.######..','.########','.######..','.####....','.##......','.........','.........'],
 runde:['..#####..','.#######.','#########','#..###..#','#..###..#','####.####','.#######.','.#.#.#.#.','.#.#.#.#.'],
 lobby:['..#####..','.#..#..#.','#..#.#..#','#########','#..#.#..#','.#..#..#.','..#####..','.........','.........'],
 shop:['.....##..','....##...','...##....','..######.','....##...','...##....','..##.....','..#......','.........'],
 kaempfer:['##.....##','.##...##.','..##.##..','...###...','..##.##..','#.#...#.#','.#.....#.','#.#...#.#','.........'],
 neues:['....#....','#...#...#','.#.....#.','...###...','##.###.##','...###...','.#.....#.','#...#...#','....#....'],
 messung:['..#####..','.#.....#.','#....#..#','#...#...#','#..#....#','#.......#','.#.....#.','.........','.........']};
const Z=6,cv=new Map();let t=0,ph=0;
export function anlegen(){for(const id in BILD){const h=document.querySelector('#'+id+'>header');if(!h||cv.has(id))continue;const c=document.createElement('canvas');c.className='led';c.setAttribute('aria-hidden','true');h.prepend(c);cv.set(id,c)}}
// ruhig: keine Bewegung (Blitze aus oder im System abgestellt)
export function male(dt,takt,ruhig){let id='';for(const[k,c]of cv)if(!c.parentNode.parentNode.hidden){id=k;break}if(!id)return;const c=cv.get(id),neu=c.dataset.b!==String(c.clientWidth);t+=dt;if(!neu&&(ruhig||t<.085))return;ph+=ruhig?0:t;t=0;
 const w=c.clientWidth,h=c.clientHeight;if(!w||!h)return;const d=Math.min(2,devicePixelRatio||1);if(neu){c.dataset.b=w;c.width=w*d;c.height=h*d}const g=c.getContext('2d'),nx=Math.floor(w/Z),ny=Math.floor(h/Z),f=getComputedStyle(c).color,B=BILD[id],zu=c.parentNode.querySelector('.zu'),bx=Math.round((zu?zu.offsetLeft:w-66)/Z)-12,by=Math.max(0,Math.floor((ny-9)/2));g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h);g.fillStyle=f;
 for(let x=0;x<nx;x++){const e=.5+.5*Math.sin(x*.55+ph*3.1)*Math.sin(x*.21-ph*2.3+1),hoch=Math.round(ny*(.12+e*(ruhig?.45:.3+.45*takt)));for(let y=0;y<ny;y++){const u=ny-1-y,q=B[y-by]?.[x-bx]==='#',nah=x>=bx-1&&x<=bx+9;let a=.05;if(q)a=.95;else if(!nah&&u<hoch)a=.10+.16*(x/nx)+(u===hoch-1?.16:0);g.globalAlpha=a;g.fillRect(x*Z,y*Z,Z-1.5,Z-1.5)}}
 g.globalAlpha=1}
