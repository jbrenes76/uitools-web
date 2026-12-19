// All motifs are built at their final repeat size. Multiple strokes of the
// same weight share a path so the SVG remains compact when copied into CSS.
export const materialPatterns = {};
const add = (category) => (name,size,svg) => {
  const id = 'mp-' + name.toLowerCase().replaceAll(' ','-');
  materialPatterns[id] = [name,size,svg,category];
};
const tech=add('Technical'), cloth=add('Textile'), print=add('Halftone');
const run=(n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('');
const line=(d,w=1,a=1)=>'<path stroke-width="'+w+'" opacity="'+a+'" d="'+d+'"/>';
const fill=(d,a=1)=>'<path fill="currentColor" stroke="none" opacity="'+a+'" d="'+d+'"/>';
const ring=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
const polar=(x,y,r,t)=>[x+r*Math.sin(t),y-r*Math.cos(t)].map(v=>+v.toFixed(1)).join(' ');
const tau=Math.PI*2;

// Drafting, printed circuits and industrial surfaces.
const diagram=(name,n,base,detail='',nodes='')=>tech(name,n,line(base,1.4)+(detail?line(detail,1,.52):'')+nodes);
diagram('Axonometric',56,'M0 20 28 4 56 20 28 36 0 20M28 36V68M28-4V4M0 52 28 36 56 52','M0 20V52M56 20V52M28 4V36');
diagram('Cantilever',64,'M0 20 32 4 64 20 32 36 0 20M32 36v10l32-16M0 30l32 16M16 38v18l16 8 16-8V38','M32 28 8 16m48 0L32 28M32 46v18',fill('M32 36 64 20v10L32 46ZM16 38l16 8v18l-16-8Z',.26));
diagram('Split level',64,'M0 16 24 4 40 12 16 24 0 16M40 12v12L16 36V24M0 28l16 8M64 16l-16 8v12l16-8M0 36l8-4m-8 16 8-4V32M64 48 40 60 24 52 48 40 64 48M24 52V40L48 28v12M64 36 48 28','M8 20 32 8M56 44 32 56',fill('M16 24 40 12v12L16 36ZM24 40l24-12v12L24 52Z',.42));
diagram('Folded sheet',48,'M0 12 12 4 24 12 36 4 48 12M12 0V4M36 0V4M12 28V48M36 28V48M0 36l12-8 12 8 12-8 12 8M12 4v24m24-24v24M24 12v24','M0 12l12 16 12-16 12 16 12-16',fill('M12 4l12 8v24l-12-8ZM36 4l12 8v24l-12-8Z',.25));
diagram('Open truss',60,'M0 6h60M0 24h60M0 36h60M0 54h60M0 24 15 6 30 24 45 6 60 24M0 36l15 18 15-18 15 18 15-18','M15 6v48M45 6v48M30 24v12M0 30h60');
diagram('I beam',48,'M4 5h16v4h-6v30h6v4H4v-4h6V9H4ZM28 5h16v4h-6v30h6v4H28v-4h6V9h-6Z','M0 24H10m4 0h20m4 0h10M24 0v48');
diagram('Rebar',48,'M0 8h48M0 16h48M0 32h48M0 40h48M8 0v6m0 12v12m0 12v6M16 0v6m0 12v12m0 12v6M32 0v6m0 12v12m0 12v6M40 0v6m0 12v12m0 12v6',run(8,i=>'M'+(i*6)+' 9l5 6m-5 18 5 6'));
diagram('Steel tread',36,'M4 4l10 10m8 0L32 4M4 32l10-10m8 0 10 10','M3 7l8 8m14 0 8-8M3 29l8-8m14 0 8 8');
diagram('Rivet plate',52,'M0 2h52M2 2v50M0 28h52M28 2v26','M5 25h44M5 49h44',run(4,i=>ring(8+i*12,9,2)+ring(8+i*12,35,2)));
diagram('Graph paper',60,'M.75 0v60M0 .75h60',run(5,i=>'M'+(i*10+10)+' 0v60M0 '+(i*10+10)+'h60'));
diagram('Survey points',52,'M16 26h20M26 16v20M0 1h6M1 0v6M46 1h6M1 46v6','M0 26h12M40 26h12M26 0v12M26 40v12',ring(26,26,6));
diagram('Plotter',56,'M4 16V4h12M40 4h12v12M52 40v12H40M16 52H4V40M4 28h48M28 4v48',run(9,i=>'M'+(8+5*i)+' 26v4M26 '+(8+5*i)+'h4'));
diagram('Construction lines',64,'M0 16H64M16 0V64M48 0V64M0 48H64','M0 0l64 64M0 64 64 0',ring(32,32,22.6));
diagram('Drafting compass',68,'M34 0v18M34 50v18M0 34h18M50 34h18M34 14l5 20-5 20-5-20Z','M8 8l52 52M8 60 60 8',ring(34,34,23)+ring(34,34,26)+fill('M34 14v20h5Z'));
diagram('Solder mask',68,'M0 10h20l8 8h12M0 18h15l19 19h18l10-10h6M0 27h8l21 21v20M0 54h9l7-7M29 0v7l5 5M68 10H55l-5 5M68 18h-8L48 30M68 54H40','M0 61h20v-8M68 61H46l-4 4',[ [43,18],[18,45],[46,32],[37,54],[36,14],[48,17] ].map(([x,y])=>ring(x,y,2.7)).join(''));
diagram('Microprocessor',64,'M16 16h32v32H16ZM20 20h24v24H20Z'+run(5,i=>'M'+(20+6*i)+' 0v16m0 32v16M0 '+(20+6*i)+'h16m32 0h16'),'M7 0v7H0M57 64v-7h7',ring(25,25,2)+fill('M29 29h12v12H29Z',.3));
diagram('Bus lanes',64,run(4,i=>'M0 '+(6+i*5)+'h'+(24-i*4)+'l12 12h'+(12+i*8)+'l12-12H64M0 '+(36+i*5)+'h'+(24-i*4)+'l12 12h'+(12+i*8)+'l12-12H64'), 'M0 62h64M0 2h64');
diagram('Patch bay',48,'M0 12h6m12 0h12m12 0h6M0 36h6m12 0h12m12 0h6M12 18v12M36 0v6m0 36v6','M20 24h8M24 20v8',run(4,i=>ring(12+i%2*24,12+Math.floor(i/2)*24,6)+ring(12+i%2*24,12+Math.floor(i/2)*24,2)));
diagram('Relay logic',64,'M0 16h10m0-8v16m6-16v16m0-8h32l8 8h8M0 24h4v24h16l24-10m0 10h16v-8h4M0 40h4M64 16h-3L45 0M45 64V48','M24 8v16M30 8v16M53 44l6-6',ring(20,48,2)+ring(44,48,2));
diagram('Signal trace',72,'M0 36h10l6-9 6 16 8-32 10 50 7-29 5 9 6-5h14','M0 18h72M0 54h72M18 0v72M54 0v72');
diagram('Square pulse',48,'M0 16h6V6h12v10h12V6h12v10h6M0 32h6v10h12V32h12v10h12V32h6','M0 24h48M24 0v48');
diagram('Signal chain',48,'M0 12h14l6-6v12l-6-6M20 12h28M0 36h28v-6l6 6-6 6v-6m6 0h14','M12 12V0m0 48V36M36 12v24',ring(12,36,3)+ring(36,12,3));
diagram('Pipe elbows',60,'M0 12h18q12 0 12 12v12q0 12 12 12h18M0 48h6q12 0 12-12v-4M60 12h-6q-12 0-12 12v4M30 0v12M30 48v12','M0 6h18q18 0 18 18v12q0 6 6 6h18M0 18h18q6 0 6 6v12q0 18 18 18h18',ring(18,29,3)+ring(42,31,3));
diagram('Flange joints',52,'M0 21h12v10H0M52 21H40v10h12M21 0v12h10V0M21 52V40h10v12','M0 26h52M26 0v52',ring(26,26,14)+ring(26,26,7));
diagram('Hex socket',48,'M24 3 42 13.5v21L24 45 6 34.5v-21ZM24 16l7 4v8l-7 4-7-4v-8Z','M6 13.5 0 10m42 3.5 6-3.5M6 34.5 0 38m42-3.5 6 3.5',ring(24,24,13));
diagram('Press fit',42,'M0 7h15V3h12v4h15M0 35h15v4h12v-4h15M7 0v15H3v12h4v15M35 0v15h4v12h-4v15','M11 11h20v20H11Z',ring(21,21,6));
diagram('Spring coil',44,'M0 11h5l4-8 6 16 6-16 6 16 6-16 6 8h5M0 33h5l4 8 6-16 6 16 6-16 6 16 6-8h5','M0 22h44');
diagram('Hinge pin',48,'M0 4h19v12h10v12H19v16H0M48 4H29v9M48 44H29V31M24 0v48','M14 4v40M34 4v40',run(4,i=>ring(7+34*(i%2),12+24*Math.floor(i/2),2.4)));
diagram('Cable tray',56,'M0 10h56M0 46h56'+run(4,i=>'M'+(3+i*14)+' 10v36h8V10'),'M0 7h56M0 49h56');
diagram('Punch card',56,'M0 4h56M0 52h56','M0 12h56M0 44h56',fill(run(6,i=>run(4,j=>((i**2+3*j*i+j)%7<3?'M'+(3+9*i)+' '+(15+8*j)+'h5v5h-5Z':'')))));
diagram('Wireframe tunnel',64,run(4,i=>'M'+(4+i*7)+' '+(4+i*7)+'h'+(56-i*14)+'v'+(56-i*14)+'H'+(4+i*7)+'Z'),'M0 0l64 64M0 64 64 0');
diagram('Scanner',56,'M16 5H5v11M51 16V5H40M40 51h11V40M5 40v11h11M28 11v34M11 28h34','M8 8l40 40M48 8 8 48',ring(28,28,15)+ring(28,28,5));
diagram('Contour gauge',64,'M0 32h64M32 0v64',run(15,i=>'M'+(4+i*4)+' 30v'+(i%4===3?9:5)+'M30 '+(4+i*4)+'h'+(i%4===3?9:5)),ring(32,32,22));
diagram('Air vent',48,'M7 5h34l2 2v34l-2 2H7l-2-2V7Z','M5 24H0M43 24h5M24 0v5M24 43v5',line(run(6,i=>'M12 '+(12+5*i)+'h24'),2.2));
diagram('Chain drive',64,'M0 16h12l16 8h8l16-8h12M0 48h12l16-8h8l16 8h12M0 24h10l16 8h12l16-8h10M0 40h10l16-8h12l16 8h10','M32 0v8M32 56v8',ring(7,20,2)+ring(57,44,2)+ring(32,28,2)+ring(32,36,2));
diagram('Channel locks',48,'M0 8h8v24h8V8h8v32h8V16h8v24h8M0 40h20M28 8h20','M0 4h48M0 44h48');
for(const [name,count,style] of [['Clockwork',12,0],['Turbine',7,1],['Roller bearing',10,2],['Aperture',8,3],['Flywheel',6,4],['Dial face',20,5]]){
 const point=(i,r)=>polar(36,36,r,tau*i/count);
 const sector=i=>'M'+point(i,style===5?25:11);
 let motif;
 switch(style){
  case 0: motif=line('M'+run(count,i=>[point(i,26),point(i+.15,32),point(i+.55,32),point(i+.7,26)].join(' ')+' ')+'Z',1.6)+ring(36,36,21)+line(run(6,i=>sector(2*i)+'L'+point(2*i,21)),3); break;
  case 1: motif=fill(run(count,i=>sector(i)+'Q'+point(i-.6,25)+' '+point(i+.8,31)+'L'+point(i+1.45,28)+'Q'+point(i+.36,24)+' '+point(i+.65,11)+'Z'),.75); break;
  case 2: motif=ring(36,36,30)+ring(36,36,14)+run(count,i=>ring(...point(i,22).split(' '),5.6)); break;
  case 3: motif=ring(36,36,27)+line(run(count,i=>sector(i)+'L'+point(i+1.45,27)),1.7); break;
  case 4: motif=ring(36,36,27)+line(run(count,i=>sector(i)+'Q'+point(i+.45,18)+' '+point(i,27)),4)+run(count,i=>ring(...point(i+.63,21).split(' '),2)); break;
  case 5: motif=line(run(count,i=>'M'+point(i,i%5?26:21)+'L'+point(i,30)),1.4)+line('M30 42 51 21',2);
 }
 tech(name,72,ring(36,36,33)+ring(36,36,style===5?4:9)+motif);
}

// Weave drafts. Each bit decides whether the warp or weft passes over.
const matrix=(n,cell)=>run(n,y=>run(n,x=>cell(x,y)));
for(const [name,draft] of [
 ['Birdseye twill',[1,10,4,10]],['Denim',[3,6,12,9]],['Huck lace',[5,5,15,5]],['Satin stitch',[1,4,16,2,8]],
 ['Broken twill',[3,6,12,6]],['Waffle knit',[0,6,6,0]],['Tweed',[19,38,13,38,25,44]],
 ['Pinwheel cloth',[3,7,14,12]],['Herringbone',[129,66,36,24,129,66,36,24]],['Damask',[24,60,102,195,195,102,60,24]],
 ['Windowpane cloth',[63,33,45,45,33,63]],['Hopsack',[7,7,7,56,56,56]]
]){
 const n=draft.length;
 const strands=matrix(n,(x,y)=>'M'+(8*x+4)+' '+(8*y+4)+(draft[y]&(1<<x)?'m0-3v6':'m-3 0h6'));
 cloth(name,8*n,line(strands,3)+line(run(n,i=>'M'+(8*i+4)+' 0V'+(8*n)+'M0 '+(8*i+4)+'H'+(8*n)),.8,.35));
}
// Turn a miniature stitch chart into embroidery on an evenly spaced grid.
for(const [name,rows] of [
 ['Alpine star',[129,90,60,231,231,60,90,129]],['Nordic pine',[8,28,8,28,62,127,8]],
 ['Chain of hearts',[54,127,127,62,28,8,0]],['Tulip sampler',[73,107,127,62,8,42,28]],
 ['Fair isle',[8,20,42,85,42,20,8]],['Eyelet bloom',[24,36,66,129,129,66,36,24]],
 ['Diamond border',[129,66,36,24,24,36,66,129]],['Snowbird',[34,65,73,93,62,28,8]],
 ['Nine patch',[119,85,119,0,119,85,119]],['Arrow braid',[24,60,102,195,195,129,129,0]],
 ['Embroidered leaf',[64,112,88,108,118,62,1]],['Folk crown',[73,42,93,42,127,0,42]]
]){
 cloth(name,rows.length*7,line(matrix(rows.length,(x,y)=>rows[y]&(1<<x)?'M'+(7*x+1)+' '+(7*y+1)+'l5 5m0-5-5 5':''),1.45));
}
for(const [name,n,bands] of [
 ['Oxford plaid',48,[[7,10,.31],[16,2,.9],[29,4,.67],[36,1,.8],[40,1,.8]]],
 ['Gingham',32,[[9,16,.47]]],['Dress tartan',72,[[15,22,.5],[15,3,1],[36,4,.75],[45,3,.6],[57,10,.3]]],
 ['Country check',48,[[3,2,.9],[9,2,.9],[30,13,.42]]],['Glen plaid',64,[[6,3,.8],[14,3,.8],[22,3,.8],[43,21,.32],[43,1,1]]],
 ['Madras stripe',64,[[12,20,.3],[32,5,.8],[48,11,.5],[58,2,.9]]]
]){
 cloth(name,n,bands.map(([pos,w,a])=>line('M'+pos+' 0v'+n,w,a)+line('M0 '+pos+'h'+n,w,a)).join(''));
}
cloth('Argyle socks',56,fill('M14 0 28 28 14 56 0 28ZM28 0h28L42 28ZM28 56l14-28 14 28Z',.45)+'<path d="M0 0 28 56 56 0M0 56 28 0 56 56" stroke-dasharray="3 2"/>');
cloth('Cable knit',32,line('M4 0C4 8 20 8 20 16S4 24 4 32M20 0C20 3 17 5 14 6M10 10Q4 12 4 16T10 22M14 26Q20 28 20 32',3)+line('M26 0v32M30 0v32'));
cloth('Stockinette',24,fill(run(2,i=>'M1 '+(i*12+1)+'q9 0 10 10Q2 '+(i*12+11)+' 1 '+(i*12+1)+'ZM23 '+(i*12+1)+'q-9 0-10 10q9 0 10-10Z'),.8));
cloth('Zipper',32,fill(run(4,i=>'M'+(i%2?14:5)+' '+(2+i*8)+'h13v5H'+(i%2?14:5)+'Z'))+line('M3 0v32M29 0v32',2));
cloth('Basting thread',36,'<path d="M0 9h36M0 27h36" stroke-width="2" stroke-dasharray="6 3"/>'+line('M0 18 9 12 27 24 36 18'));
cloth('Honeycomb lace',40,line('M0 10Q10 10 10 0M0 30Q10 30 10 40M30 40Q30 30 40 30M40 10Q30 10 30 0M10 20Q20 0 30 20Q20 40 10 20Z',1.6)+ring(20,20,4));
cloth('Button box',40,ring(20,20,17)+ring(20,20,14)+line('M15 15l10 10M15 25l10-10',2)+run(4,i=>ring(15+i%2*10,15+10*Math.floor(i/2),2.2)));
cloth('Quilted stars',64,fill('M0 0l16 16H0ZM64 0v16H48ZM0 64V48h16ZM64 64 48 48h16ZM16 16l16 16 16-16-16 4ZM16 48l16-16 16 16-16-4ZM16 16l4 16-4 16 16-16ZM48 16 32 32 48 48l-4-16Z')+line('M0 32 32 0 64 32 32 64Z'));
cloth('Bias tape',40,line('M-4 8 8-4M-4 28 28-4M0 44 44 0M20 44 44 20',5)+line('M-1 12 12-1M-1 32 32-1M10 41 41 10M30 41 41 30'));
cloth('Fringe',36,line('M0 4h36M0 8h36'+run(6,i=>'M'+(3+i*6)+' 8v'+(i%2?18:24)),2));
cloth('Bobbin loops',32,line('M0 16C22 16 8-6 5 8S27 38 27 24 10 16 32 16',1.8)+ring(16,16,13));
cloth('Braided cord',32,line('M0 6Q8 6 16 16T32 26M0 26Q6 26 12 20M20 12Q26 6 32 6',3)+line('M0 2H32M0 30H32'));

// Tone screens, sampled on periodic fields. Short round or square strokes
// represent dots. Group them by diameter instead of writing hundreds of tags.
const {sin,cos,hypot,abs,max,atan2}=Math;
const screens=[
 ['Sine tide',(x,y)=>sin(x+1.5*sin(y))],
 ['Paper sunset',(x,y)=>cos(y)+.45*sin(x)],
 ['Bent bands',(x,y)=>cos(y*2+2*sin(x))],
 ['Diagonal fade',(x,y)=>cos(x+y)],
 ['Pinch point',(x,y)=>cos(x)*cos(y)],
 ['Cinema lights',(x,y)=>cos(x)+cos(y)-.5],
 ['Dotted halo',(x,y,r)=>-cos(2*r)],
 ['Nested target',(x,y,r)=>cos(4*r)*max(0,1.4-r/3)],
 ['Print bloom',(x,y,r,t)=>cos(6*t)*max(0,1-r/4)+.4*cos(r*2)],
 ['Spinning ink',(x,y,r,t)=>sin(3*t+r*3)*max(0,1.6-r/2)],
 ['Diamond screen',(x,y)=>cos(2*(abs(x)+abs(y)))],
 ['Checker fade',(x,y)=>sin(2*x)*cos(y)*1.5],
 ['Darkroom',(x,y)=>cos(2*max(abs(x),abs(y)))],
 ['Pixel dome',(x,y,r)=>1.2-r*r/3],
 ['Ribbon screen',(x,y)=>cos(x-y+1.25*cos(y+x))],
 ['Offset press',(x,y)=>cos(2*x+y)+.45*sin(x-y)],
 ['Luminous X',(x,y)=>cos(x-y)+cos(x+y)-.25],
 ['Pulse grid',(x,y)=>cos(3*x)*.4+sin(y+2*cos(x))],
 ['Woven light',(x,y)=>cos(x)*cos(3*y)+sin(y)*sin(3*x)],
 ['Binary dusk',(x,y)=>sin(x+y)+sin(y-x)*.6],
 ['Dot lattice',(x,y)=>cos(x)+cos(y)+cos(x+y)],
 ['Hourglass fade',(x,y)=>cos(x)*2-cos(y)],
 ['Echo field',(x,y)=>cos(x+sin(y)*2)*sin(2*y)],
 ['Ink cloud',(x,y)=>sin(x+2*y)*.58+sin(x-y)*.7+cos(3*x+y)*.42],
 ['Copper mesh',(x,y)=>sin(x*2)*cos(y*2)*1.5],
 ['Tidal print',(x,y)=>sin(2*y+sin(x*2)+cos(x)*2)],
 ['Paper dunes',(x,y)=>sin(x-sin(y))+cos(2*x+y)*.68],
 ['Dot spectrum',(x,y)=>cos(y)*.55+sin(3*x)*.46+sin(4*y)*.25],
 ['Prism trail',(x,y)=>sin(x-abs(y)*2)],
 ['Counterflow',(x,y)=>sin(y+x*2)+cos(x-y*2)],
 ['Radio shadows',(x,y)=>cos(x-y)*sin(x+y+sin(x))],
 ['Pinstripe fade',(x,y)=>cos(x*3)-cos(y)],
 ['Velvet noise',(x,y)=>sin(43*x+7*y+cos(x*y)*73)],
 ['Lenticular',(x,y)=>sin(x*3+cos(y)*2)],
 ['Light cones',(x,y)=>cos(x-abs(y))*.7+sin(x+abs(y))*.74],
 ['Screen flare',(x,y,r,t)=>cos(t*4+r)*max(0,1.4-r/3)],
 ['Half moon print',(x,y,r)=>cos(r)-sin(x)],
 ['Newsprint',(x,y)=>cos(y*2)*sin(x+cos(y))*.75+sin(3*x)*.5],
 ['Glitch blocks',(x,y)=>cos(x+y*3)+cos(x*2-y*3)],
 ['Screen beads',(x,y)=>cos(x*3)+cos(y*3)-.7],
 ['Pointillist',(x,y)=>sin(x+2*sin(y))*.45+cos(6*x-7*y)*.58],
 ['Phase shift',(x,y)=>cos(y+cos(x+y)*2)]
];
screens.forEach(([name,sample],i)=>{
 const groups=Array(8).fill(''), n=i%3===0?12:14;
 for(let row=0;row<n;row++)for(let col=0;col<n;col++){
  const x=tau*((col+.5)/n-.5),y=tau*((row+.5)/n-.5);
  const tone=sample(x,y,hypot(x,y),atan2(y,x));
  const k=Math.min(7,max(0,Math.round(3.5+tone*3.6)));
  const dx=i%6===3?2:.1;
  groups[k]+='M'+(4+col*8-Math.floor(dx/2))+' '+(4+row*8)+'h'+dx;
 }
 const cap=i%6===1||i%6===4?'square':'round';
 print(name,n*8,'<g stroke-linecap="'+cap+'">'+groups.map((d,k)=>d?line(d,(k+1)*(i%6===3?.7:.91)):'').join('')+'</g>');
});
