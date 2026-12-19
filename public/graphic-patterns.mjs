// All drawings below are original, single-ink SVG tiles. Shapes are authored in
// integer design units. Translating edge motifs into neighboring cells keeps
// clipped curves continuous when the user changes the background scale.
export const graphicPatterns = {};
const repeat = (n, fn) => Array.from({length:n}, (_,i) => fn(i)).join("");
const path = (d,w=1.5) => '<path stroke-width="'+w+'" d="'+d+'"/>';
const fill = (d,a=1) => '<path stroke="none" fill="currentColor" fill-rule="evenodd" opacity="'+a+'" d="'+d+'"/>';
const dot = (x,y,r) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="currentColor" stroke="none"/>';
const ring = (x,y,r,w=1.5) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke-width="'+w+'"/>';
const place = (x,y,m,angle=0) => '<g transform="translate('+x+' '+y+')'+(angle?' rotate('+angle+')':'')+'">'+m+'</g>';
const spin = (n,m) => repeat(n,i => place(0,0,m,i*360/n));
const stagger = (size,m) => place(size/2,size/2,m)+[0,size].map(x=>[0,size].map(y=>place(x,y,m)).join("")).join("");
const add = (category,name,size,shape) => {
 const id = "gp-"+name.toLowerCase().replaceAll(" ","-");
 graphicPatterns[id] = [name,size,shape,category];
};
const geo = (name,n,m)=>add("Geometric",name,n,m);
const deco = (name,n,m)=>add("Deco",name,n,m);
const arch = (name,n,m)=>add("Architectural",name,n,m);

// Each unit connects to its neighbors at four fixed ports. Codes select a
// quarter turn, crossing, bridge, junction or loop independently at each port.
const tracks = [
 "M-12 0A12 12 0 0 1 0 12M0-12A12 12 0 0 0 12 0",
 "M-12 0A12 12 0 0 0 0-12M0 12A12 12 0 0 1 12 0",
 "M-12 0H12M0-12V-5M0 5V12",
 "M0-12V12M-12 0H-5M5 0H12",
 "M-12 0H12M0-12V12",
 "M-12 0H-6L0-6 6 0 0 6-6 0M6 0H12M0-12V-6M0 6V12",
 "M-12 0H-5Q0 0 0-5V-12M12 0H5Q0 0 0 5V12",
 "M-12 0H-5Q0 0 0 5V12M12 0H5Q0 0 0-5V-12"
];
for (const [name,map,w] of [
 ["Crescent knot","0011101011000101",3],["Subway loop","0201313210203031",2.5],
 ["Leaded web","0511540550141015",1.4],["Tanglewood","6707217372767373",3.5],
 ["Switchyard","4455677672676376",1.7],["Rolling links","0011011011001001",5],
 ["Periscope","7263726217633021",2.8],["Pearl matrix","5566755725536756",2],
 ["Loop circuit","0101076116701010",1.6],["Bow tie","0341233223321430",4]
]) geo(name,96,repeat(16,i=>place(12+24*(i%4),12+24*Math.floor(i/4),path(tracks[map[i]],w))));

for (const [name,n,m,center] of [
 ["Kite flight",4,fill("M0-3L0-30 13-14Z")+path("M4-29L17-14"),dot(0,0,1.6)],
 ["Comet trail",6,path("M0-7Q-12-18 0-29Q-8-19 2-13")+dot(3,-25,2),ring(0,0,5)],
 ["Rotary prism",8,fill("M0-6L-4-22 0-30 6-14Z",.6)+path("M0-6V-29"),ring(0,0,3)],
 ["Split compass",4,fill("M0-5L0-32 9-8Z")+path("M-9-8L0-32M-8-8L-19-19 0-10"),dot(0,0,3)],
 ["Paper shuriken",5,fill("M0-4L-13-24 0-17 11-24Z")+path("M4-4L14-20"),""],
 ["Octant",8,path("M-3-10L0-26 3-10ZM0-27V-32",2),ring(0,0,6,3)],
 ["Solar spindle",12,fill("M-2-8Q-6-19 0-25Q6-19 2-8Z")+dot(0,-29,1.5),dot(0,0,4)],
 ["Orbit drop",3,path("M0-4C-30-24 8-46 17-14C11-28-10-21 0-4",2)+dot(0,-11,3),""],
 ["Folding iris",6,path("M0-5L-13-22 0-28 13-22Z")+fill("M0-5V-28L13-22Z",.75),ring(0,0,3)],
 ["Diamond flare",4,path("M-7-10L0-34 7-10 0-4Z")+fill("M-3-13L0-24 3-13 0-8Z")+dot(13,-13,2),dot(0,0,2)]
]) geo(name,92,stagger(92,spin(n,m)+center));

// Nested polygons and straightedge constructions.
const polar = (r,a) => [Math.round(r*Math.sin(a)*10)/10,Math.round(-r*Math.cos(a)*10)/10].join(" ");
const poly = (n,r,k=1,offset=0) => "M"+Array.from({length:n},(_,i)=>polar(r,(i*k+offset)*2*Math.PI/n)).join("L")+"Z";
for (const [name,n,step,detail] of [
 ["Pentagram mesh",5,2,0],["Seven bridges",7,2,1],["Triplicate star",7,3,2],
 ["Eight gates",8,3,3],["Sapphire cut",9,2,4],["Aperture nine",9,4,1],
 ["Tenfold crossing",10,3,2],["Eleven points",11,4,0],["Meridian wheel",13,5,3],
 ["Dodecagon lace",12,5,4]
]){
 const extra = [path(poly(n,25,1,.5))+dot(0,0,3),
  path(poly(n,17,step,.5))+ring(0,0,5), fill(poly(n,20,step,.5),.7),
  ring(0,0,29,1)+path(poly(n,10,1,.5)), fill(poly(n,28)+poly(n,23),.55)+path(poly(n,14,1,.5))][detail];
 geo(name,84,stagger(84,path(poly(n,27,step),1.7)+extra));
}

// Bold four-part, rotatable modular prints. All motifs fit a 32-unit square.
const wedges = [
 "M0 0H32A32 32 0 0 1 0 32Z","M0 0H32L0 32Z","M0 0A32 32 0 0 1 32 32A32 32 0 0 1 0 0Z",
 "M0 0H32A32 32 0 0 0 0 32Z","M0 0H32V32H0ZM4 4V28L28 4Z",
 "M0 0H32A16 16 0 0 1 0 0ZM0 32H32A16 16 0 0 0 0 32Z",
 "M0 0H32A32 32 0 0 1 0 32V24A24 24 0 0 0 24 0ZM0 0H16A16 16 0 0 1 0 16Z",
 "M0 0H16V16H32V32H0Z","M16 0L32 16 16 32 0 16Z","M0 0H32L16 16 32 32H0L16 16Z"
];
for(const [name,code] of [
 ["Roundabout","0022"],["Scissor cut","1818"],["Lunar blocks","5030"],["Stacked confetti","2728"],["Paper dancer","4249"],
 ["Billet print","1734"],["Eclipse club","6235"],["Signal flags","9719"],["Domino turn","6046"],["Bevel stamp","3482"]
]) geo(name,64,repeat(4,i=>place([0,64,64,0][i],[0,0,64,64][i],fill(wedges[code[i]],i%2?.6:1),i*90)));

// Stepped, mirrored art deco friezes. The two half-width ribbons cross the
// repeat boundary and the middle ribbon offsets the next row by half a unit.
const mirror = m=>m+'<g transform="scale(-1 1)">'+m+'</g>';
const ribbon = m=>place(28,0,m)+place(0,28,m)+place(56,28,m)+place(28,56,m);
for(const [name,half,detail] of [
 ["Savoy fan",path("M0 0L28-19M0 0L20-24M0 0L11-27M0 0L4-28",1.7)+fill("M0 0L28-19V-14Z"),""],
 ["Scallop shell",path("M0 0Q0-24 28-27M0 0Q6-17 28-20M0 0Q14-13 28-14"),fill("M0-23L3-10 0-4-3-10Z")],
 ["Tuxedo pleat",fill("M0 0L28-28V-18ZM0-8L18-28H9Z"),path("M0-25V-12",3)],
 ["Grand marquee",path("M0-2H7V-8H14V-14H21V-20H28M7-13H10V-18H17V-24H28",2),dot(0,-17,3)],
 ["Sunset hall",repeat(4,i=>path("M0-"+(4+6*i)+"Q"+(6+4*i)+"-"+(4+6*i)+" 28-26")),dot(0,-1,1.6)],
 ["Pearl curtain",path("M0 0Q22-4 28-28M0-7Q12-8 17-28",1.8)+dot(15,-10,2.5),ring(0,-18,4)],
 ["Palm fronds",fill("M0 0Q3-17 27-21Q19-7 0 0M0-8Q0-23 14-27Z"),path("M0-15V-24")],
 ["Mountain steps",fill("M0-3H6V-9H12V-15H18V-21H24V-27H28L0 0Z")+path("M3-7L21-27"),dot(0,-16,2)],
 ["Triumph gate",path("M0-1C21-1 24-18 24-28M0-6C17-6 19-19 19-28M0-11C12-11 14-21 14-28",2),fill("M0-15L5-25H-5Z")],
 ["Radiant crown",path("M0 0L9-26 15-12 28-24M0 0L28-17")+fill("M5-6L10-18 12-10Z"),dot(0,-16,1.8)]
]) deco(name,56,ribbon(mirror(half)+detail));

// Jewel settings. Distinct central cuts and edging in each frame.
for(const [name,d,cut] of [
 ["Opal setting","M-15 0Q0-27 15 0Q0 27-15 0Z",ring(0,0,8,2)+dot(0,0,3)],
 ["Emerald clasp","M-6-16H6L11-11V11L6 16H-6L-11 11V-11Z",fill("M-6-10H6V10H-6Z")+path("M-6-10L-11-11M6-10L11-11M-6 10L-11 11M6 10L11 11")],
 ["Topaz tiara","M0-17L15 7 0 16-15 7Z",path("M0-17L7 7-7 7ZM-15 7H15L0 11-15 7")],
 ["Satin cameo","M-12 0C-12-22 12-22 12 0S-12 22-12 0Z",path("M-5 8C-15-8 5-16 5-7S-8 0-4 9",2)+dot(5,5,3)],
 ["Regal chain","M-15-9L-9-15H9L15-9V9L9 15H-9L-15 9Z",spin(4,fill("M0-3L-4-8 0-13 4-8Z"))],
 ["Lacquer drop","M0-18Q25 14 0 16Q-25 14 0-18Z",fill("M0-9Q14 11 0 11Q-14 11 0-9Z")],
 ["Abbey quatrefoil","M-7-7A7 7 0 0 1 7-7A7 7 0 0 1 7 7A7 7 0 0 1-7 7A7 7 0 0 1-7-7Z",spin(4,dot(0,-8,2.7))+ring(0,0,3)],
 ["Golden hour","M-11-14H11L4 0 11 14H-11L-4 0Z",fill("M-6-10H6L0-1ZM-6 10H6L0 1Z")],
 ["Prism locket","M0-17L14-6V6L0 17-14 6V-6Z",path("M0-17V17M-14-6L0 2 14-6M-14 6L0-2 14 6")],
 ["Onyx shield","M0-14L13-8Q13 11 0 16Q-13 11-13-8Z",fill("M0-10L8-6 0 10-8-6Z")]
]) deco(name,64,stagger(64,path(d,1.7)+cut)+path("M0 32L32 0 64 32 32 64Z",1));

// Glazed medallions framed by a lattice of curves at the repeat edges.
for(const [name,n,m] of [
 ["Chrysler rays",12,fill("M-1-6L-3-20 0-26 3-20 1-6Z")],
 ["Pompeii mosaic",4,fill("M-3-3L-9-18 0-24 9-18 3-3 0-16Z")+dot(13,-13,2)],
 ["Swan plume",6,path("M0-4C-18-17 8-34 8-15C8-4-5-12 1-17",1.8)],
 ["Silk canopy",8,path("M0-5Q-9-18 0-25Q9-18 0-5Z")+dot(0,-16,2)],
 ["Torch song",5,fill("M0-4C-17-17 2-19 0-26Q14-16 0-4Z",.6)+path("M0-5Q-6-13 0-19")],
 ["Lily glass",4,path("M-3-3Q-3-18-14-18Q-6-21 0-10Q6-21 14-18Q3-18 3-3",1.6)+dot(0,-20,3)],
 ["Opera house",10,path("M0-6L-5-19 0-23 5-19Z")+fill("M0-9L-3-18 0-21Z")],
 ["Atlas dial",16,path("M0-8V-17",2)+dot(0,-22,1.8)],
 ["Cairo scroll",4,path("M-4-4V-16H8V-9H2M0-20H12V-6H6",2)],
 ["Seashell pin",6,fill("M0-6Q-16-22 0-23Q7-21 0-6Z")+path("M4-8L8-22")]
]) deco(name,62,place(31,31,spin(n,m)+ring(0,0,3,2)+ring(0,0,28,1.4))+stagger(62,dot(0,0,1.6)));

// Repeating vertical inlays, with a different pendant and cap in each bay.
for(const [name,d,ornament] of [
 ["Spire","M0 22V-19L8-10V8L0 16M12 14V-15",fill("M0-14L4-9V0H0Z")],
 ["Hotel lobby","M0-23H6V-18H10V-12H14V16H10V21H0",path("M0-14H5V12H0M9-7V9")],
 ["Gilded feather","M0-21Q21 0 0 21M13-21V21",repeat(5,i=>path("M0 "+(i*5-6)+"l8-7"))],
 ["Tiffany panel","M0-20A9 9 0 0 1 9-11V11A9 9 0 0 1 0 20M13-15V15",fill("M0-13L5 0 0 13Z")],
 ["West end","M0-24L8-14V-6L13 0 8 6V14L0 24",path("M0-18V-6L6 0 0 6V18")+dot(0,0,1.5)],
 ["Fluted column","M0-21H13V-17H8V17H13V21H0M4-12V12",dot(0,-17,1.5)+dot(0,17,1.5)],
 ["Solstice lantern","M0-20L12-10V10L0 20M0-15L7-8V8L0 15",fill("M0-7L4 0 0 7Z")],
 ["Bell tower","M0-21Q7-21 7-10V6L14 15H0M13-18V5",path("M0-12V8H6")+dot(0,20,2)],
 ["Jazz tempo","M0-21V-8H5V0H11V21M11-21V-7H9",fill("M0 0H5V17H0Z")],
 ["Gatsby stripe","M0-17L12-4 0 8M0-6L12 7 0 20",path("M12-18V-10M12 14V22",3)]
]) deco(name,72,stagger(72,mirror(path(d,1.6)+ornament))+path("M18 0V72M54 0V72"));

// Axonometric volumes. The shared vertices join at center and corner cells.
for(const [name,faces,lines] of [
 ["Isometric blocks","M0 0L24-12V12L0 24Z","M0 0L-24-12M0 0V24"],
 ["Crystal vault","M0-24L0 0-24-12ZM0 0L24 12 0 24Z","M0-24V24M-24-12L24 12M-24 12L24-12"],
 ["Open atrium","M-14-11L0-18 14-11 0-4Z","M-24-12L0 0 24-12M0 0V24M-14-11L0-4 14-11 0-18ZM0-18V-11L8-8"],
 ["Cut stone","M-24-12L-8-4V20L-24 12ZM0-24L24-12 8-4-16-16Z","M-24-12L0 0 24-12M0 0V24M8-4V20"],
 ["Glass pavilion","M0-24L24-12 0 0-24-12Z","M-24-12L0 0 24-12M-24 12L0 0 24 12M-12-6V6M12-6V6"],
 ["Cantilever canopy","M-24-12L0 0V8L-24-4ZM24-4L0 8V16L24 4Z","M-24-12L0 0 24-12M-24-4L0 8 24-4M-24 4L0 16 24 4M0 0V24"],
 ["Folded roof","M-24 12L0-24V0L24 12 0 24Z","M-24 12L0-24 24 12M-24 12L0 0 24 12"],
 ["City skyline","M-18 9L-18-9 0 0V18ZM6 3L18-3V9L6 15Z","M-18-9L0-18 18-9 0 0ZM0 0V18L18 9V-9"],
 ["Brise soleil","M0-24L24-12 0 0-24-12Z","M-24-12L0 0 24-12M0 0V24M-6-3V21M-12-6V18M-18-9V15M6-3V21M12-6V18M18-9V15"],
 ["Floating slab","M-24-12L0 0V8L-24-4ZM0 16L24 4V12L0 24Z","M-24-12L0 0 24-12M-24-4L0 8 24-4M-24 4L0 16 24 4M-12 2L0 8 12 2"]
]){
 // Trapezoidal half-height cells make the rhombi fit a square tile.
 const cell='<g transform="scale(1 .666667)">'+fill(faces,.6)+path("M-24-12L0-24 24-12V12L0 24-24 12Z"+lines,1.35)+'</g>';
 arch(name,96,repeat(9,i=>place((i%3)*48,Math.floor(i/3)*32,cell))+
  repeat(6,i=>place(24+i%2*48,16+Math.floor(i/2)*32,cell))+
  repeat(3,i=>place(i*48,96,cell)));
}

// Doorways, window tracery and clerestories. The row offsets put the
// crown of each arch between the sills of the preceding row.
for(const [name,frame,detail] of [
 ["Roman arcade","M-15 13V0A15 15 0 0 1 15 0V13Z",path("M-11 13V0A11 11 0 0 1 11 0V13M-15 0H-9M9 0H15")],
 ["Lancet window","M-11 14V0Q-11-11 0-18Q11-11 11 0V14Z",path("M-11 1Q-5-11 0 1Q5-11 11 1M0 1V14")+ring(0,-9,2.5)],
 ["Courtyard","M-14 12V-11H14V12Z",fill("M-10 12V0A10 10 0 0 1 10 0V12Z",.8)],
 ["Rose window","M-14 14V0A14 14 0 0 1 14 0V14Z",ring(0,-3,8)+place(0,-3,spin(6,ring(0,-5,2.4,1)))+path("M-14 7H14M0 7V14")],
 ["Belfry","M-15 14V-10L0-17 15-10V14Z",mirror(fill("M2 11V-2A5 5 0 0 1 12-2V11Z"))+dot(0,-11,2)],
 ["Shutters","M-12 14V-14H12V14Z",repeat(6,i=>path("M-9 "+(i*4-9)+"h18",2))+path("M0-14V14")],
 ["Oculus","M-14 14H14V0A14 14 0 0 0-14 0Z",ring(0,-1,10)+ring(0,-1,6)+path("M-14 12H14M0-11V9M-10-1H10")],
 ["Mullion","M-14 13V-13H14V13Z",path("M-6-13V13M6-13V13M-14-6H14M-14 7H14")+fill("M-6-6H6V7H-6Z",.5)],
 ["Portico","M-16-7L0-16 16-7ZM-16 13H16",repeat(4,i=>path("M"+(i*8-12)+"-5V11",3))+dot(0,-11,1.5)],
 ["Jalousie","M-14 14V-14H14V14Z",repeat(4,i=>fill("M-11 "+(i*6-11)+"h22l-5 4h-17Z",.85))]
]) arch(name,72,stagger(72,path(frame,1.5)+detail));

// Masonry, pavers and floor finishes.
for(const [name,joints,inset] of [
 ["French bond","M0 12H48M0 24H48M0 36H48M12 0V12M24 0V24M36 12V24M6 24V36M30 24V36M18 36V48M42 36V48","M0 0H12V12H0ZM24 12H36V24H24Z"],
 ["Broken ashlar","M0 22H48M17 0V22M17 11H48M28 11V22M33 22V48M0 33H33M11 33V48","M17 11H28V22H17ZM33 22H48V48H33Z"],
 ["Parquet","M0 24H48M24 0V48M8 0V24M16 0V24M24 32H48M24 40H48M0 32H24M0 40H24M24 8H48M24 16H48","M8 0H16V24H8ZM0 32H24V40H0ZM24 8H48V16H24Z"],
 ["Pinwheel pavers","M16 0V32H0M48 16H16M32 16V48M16 32H32","M16 16H32V32H16Z"],
 ["Inlaid octagon","M14 0H34L48 14V34L34 48H14L0 34V14ZM16 5H32L43 16V32L32 43H16L5 32V16Z","M24 11L37 24 24 37 11 24Z"],
 ["Plaza stone","M0 0L48 48M0 48L48 0M0 24L24 0 48 24 24 48Z","M0 24L12 12 24 24 12 36ZM48 24L36 12 24 24 36 36Z"],
 ["Mitered joint","M7 7H41V41H7ZM0 0L7 7M48 0L41 7M48 48L41 41M0 48L7 41","M7 7H41L48 0H0ZM7 7V41L0 48V0Z"],
 ["Courtyard cross","M16 0V16H0M32 0V16H48M0 32H16V48M32 48V32H48","M16 16H32V32H16Z"],
 ["Stack bond","M0 12H48M0 24H48M0 36H48M24 0V48","M2 2H22V4H2ZM26 26H46V28H26Z"],
 ["Herring blocks","M12 0V36H48M36 48V12H12M24 12V24H36M0 24H12M24 36V48","M12 0H48V12H12ZM0 36H36V48H0Z"]
]) arch(name,48,fill(inset,.52)+path("M0 0H48V48H0Z"+joints,1.2));

// Working drawings, mechanical joints and plan symbols.
for(const [name,mark] of [
 ["Survey point",ring(0,0,9)+path("M-16 0H16M0-16V16")+dot(0,0,2)],
 ["Door swing",path("M-12 11V-13A24 24 0 0 1 12 11M-17 11H-11M12 11H17",2)],
 ["Elevation mark",path("M-16 8H16M0 8L-10-6H10Z")+fill("M0 8V-6H10Z")],
 ["Truss plate",path("M-16 0H16M0 16V-16M-11-11H11V11H-11Z")+spin(4,dot(6,6,2))],
 ["Spiral stair",ring(0,0,15)+spin(10,path("M0-3V-15",1))+dot(0,0,2.5)],
 ["Roof plan",path("M-16-11H16V11H-16ZM-16-11L-5 0-16 11M16-11L5 0 16 11M-5 0H5")+fill("M-16 11L-5 0H5L16 11Z",.6)],
 ["I beam section",fill("M-13-13H13V-9H2V9H13V13H-13V9H-2V-9H-13Z")],
 ["Anchor bolt",path(poly(6,15,1,.5),2)+ring(0,0,7,3)+dot(0,0,1.5)],
 ["Sight line",spin(4,path("M-9-15H-15V-9M0-13V-5",2))+ring(0,0,3)],
 ["Load arrow",path("M-15 14H15M0-14V6M-6 0L0 6 6 0",2)+repeat(4,i=>path("M"+(i*7-13)+" 14l5-4",1))]
]) arch(name,68,stagger(68,mark));
