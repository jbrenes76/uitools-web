// Original, two-tone repeat tiles. Each drawing uses the studio's ink color.
export const organicPatterns = {};
const ink = ' fill="currentColor" stroke="none"';
const path = (d, attrs = '') => '<path d="'+d+'"'+attrs+'/>';
const circle = (x,y,r,solid=true) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'"'+(solid?ink:'')+'/>';
const round = x => Math.round(10*x)/10;
const point = (x,y) => round(x)+' '+round(y);
const Polar = (a,r) => point(r*Math.sin(a), -r*Math.cos(a));
const repeat = (n,fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
const group = (x,y,d,a=0,k=1) => '<g transform="translate('+x+' '+y+')'+(a?' rotate('+a+')':'')+(k!==1?' scale('+k+')':'')+'">'+d+'</g>';
const define = kind => (name,n,d) => {
  const id = 'op-'+name.toLowerCase().replaceAll(' ','-');
  organicPatterns[id] = [name,n,'<g stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">'+d+'</g>',kind];
};
const plant = define('Botanical'), tide = define('Waves'), sky = define('Celestial');
// Two offsets keep small motifs on a diagonal lattice, leaving room for accents.
function scatter(a,b=a,n=88,c='',turn=0) {
  const q=n/4;
  return group(q,q,a,turn)+group(3*q,3*q,b,-turn)+
    (c?group(q,3*q,c)+group(3*q,q,c,90):'');
}
const tau=2*Math.PI;
const sparkle = (r=5) => path('M0 -'+r+'Q0 0 '+r+' 0Q0 0 0 '+r+'Q0 0 -'+r+' 0Q0 0 0 -'+r,ink);
const leaf = path('M-6 5Q-6 -6 6 -6Q6 6 -6 5Z',ink);
const tuft = path('M0 5Q-1 -2 -6 -3M0 5Q1 -2 5 -4M0 5V-6');
const buds = circle(-4,0,2)+circle(4,-3,1.6)+circle(1,4,1.1);
// Draw rosettes directly in polar coordinates. Petal tips may be round,
// lobed, folded or pointed. The control points govern the characteristic silhouette.
function flower(count,r0,r,w,form) {
  const step=tau/count;
  const d=repeat(count,i=>{
    const a=i*step, b=w*step, pos=(offset,rad)=>Polar(a+offset,rad);
    const root = pos(-step/2,r0), end=pos(step/2,r0);
    if(form===0) return 'M'+root+'C'+pos(-b,r*1.34)+' '+pos(b,r*1.34)+' '+end;
    if(form===1) return 'M'+root+'Q'+pos(-b,r*.72)+' '+pos(0,r)+'Q'+pos(b,r*.72)+' '+end;
    if(form===2) return 'M'+root+'Q'+pos(-b,r*1.45)+' '+pos(0,r*.78)+'Q'+pos(b,r*1.45)+' '+end;
    if(form===3) return 'M'+root+'Q'+pos(-b,r)+' '+pos(b/2,r)+'Q'+pos(-b/3,r*.63)+' '+end;
    return 'M'+root+'L'+pos(-b,r)+' '+pos(b,r)+' '+end;
  });
  return path(d,form===3?ink:'')+circle(0,0,r0*.62);
}
[
  ['Meadow daisy',9,4,16,.58,0,tuft], ['Anemones',5,5,18,.73,2,buds],
  ['Jasmine drift',5,2,15,.41,3,leaf], ['Wild roses',6,5,19,.42,2,tuft],
  ['Sunflower field',13,8,19,.42,1,buds], ['Buttercups',5,3,15,.74,0,leaf],
  ['White lotus',8,3,18,.65,1], ['Dahlia lace',12,3,17,.5,3,sparkle()],
  ['Night phlox',5,2.5,18,.75,1,sparkle(7)], ['Cornflowers',8,4,16,.25,4,leaf],
  ['Magnolia',4,4,19,.59,0,buds], ['Citrus bloom',6,6,17,.48,3,tuft],
  ['Chrysanthemum',13,3,18,.59,0], ['Pressed pansy',4,4,17,.55,2,leaf]
].forEach(([name,count,core,r,w,form,accent],i)=>{
  const bloom=flower(count,core,r,w,form);
  const companion=i%3===1?group(0,0,bloom,30,.7):bloom;
  plant(name,88,scatter(bloom,companion,88,accent,i%2?15:0));
});

const fronds = [
  ['Olive grove','M-10 17Q-7 0 8 -16M-6 5Q4 -3 15 1Q9 10 -6 5M-2 -3Q-12 -5 -8 -16Q-1 -12 -2 -3M4 -11Q9 -19 16 -17Q14 -10 4 -11',circle(7,11,3)],
  ['Ginkgo fans','M0 17Q1 8 0 5Q-5 -1 -17 -6Q-16 -15 -5 -16L0 -11L5 -16Q16 -15 17 -6Q6 -2 0 5ZM0 5L-11 -10M0 5L-4 -12M0 5L4 -12M0 5L11 -10',buds],
  ['Tropical almond','M0 18V-12M0 14C-18 8 -12 -9 0 -18C12 -9 18 8 0 14M-7 -6L0 0L7 -6M-7 2L0 8L7 2',tuft],
  ['Tulip row','M0 18V1M0 15Q-12 14 -14 3Q-3 4 0 15M0 10Q12 10 14 0Q2 1 0 10M-10 -15L-4 -9L0 -18L5 -9L10 -15Q13 1 0 1T-10 -15Z',leaf],
  ['Paper pine','M0 18V-17L-9 -3L-4 -4L-12 5L-5 4L-16 13L0 9L16 13L5 4L12 5L4 -4L9 -3L0 -17',sparkle()],
  ['Cactus garden','M-8 16H8M-4 16V-12A4 4 0 0 1 4 -12V0Q10 0 10 -5V-7A3 3 0 0 1 16 -7V-3Q16 6 4 6V16M-4 10Q-17 10 -17 0V-3A3 3 0 0 1 -11 -3V0Q-11 4 -4 4',tuft],
  ['Bamboo shoots','M2 19L-1 2L4 -17M-2 2H2M-1 2Q-6 -11 -17 -9Q-10 3 -1 2M2 -7Q14 -7 17 -16Q6 -16 2 -7M0 8Q9 6 17 12Q8 16 0 8',leaf],
  ['Acorn caps','M-11 -5C-11 -16 11 -16 11 -5ZM0 -13Q-1 -17 4 -19M-9 -5C-9 12 -5 10 0 16C5 10 9 12 9 -5M-5 0L-4 5M-6 -8L-4 -10M0 -8L2 -10',leaf],
  ['Desert agave','M0 15Q-15 8 -17 -3Q-7 -1 0 15Q-9 8 -10 -12Q-2 -8 0 15Q-5 -5 0 -18Q5 -5 0 15Q2 -8 10 -12Q9 8 0 15Q7 -1 17 -3Q15 8 0 15',sparkle()],
  ['Fern tip','M-3 18Q-4 0 4 -18M-3 12Q-11 11 -15 3M-3 6Q-9 3 -13 -4M-1 0Q-7 -4 -9 -11M1 -7Q-4 -10 -3 -17M-3 13Q8 10 13 4M-2 6Q9 2 15 -5M0 -1Q12 -8 13 -12M2 -8L9 -17',buds],
  ['Floating lily','M2 15A15 15 0 1 0 -5 14L0 0ZM0 0L-13 -4M0 0L-4 -13M0 0L11 -8M0 0L13 4',circle(0,0,4,false)],
  ['Mushroom walk','M-17 0C-17 -18 17 -18 17 0Q0 6 -17 0ZM-5 3L-7 14Q0 17 7 14L5 3M-10 -3L-8 -5M-2 -8L0 -9M5 -3L7 -5',tuft],
  ['Pear orchard','M0 -8C-9 -8 -5 -3 -11 4C-19 22 20 22 11 4C5 -3 9 -8 0 -8ZM0 -8Q-3 -16 3 -19M0 -10Q10 -8 11 -16Q3 -18 0 -10M-7 7L-6 10',leaf],
  ['Palm shade','M-4 18Q-1 0 0 -8M0 -8Q-12 -18 -18 -4Q-11 -8 0 -8Q-14 -6 -12 7Q-5 -6 0 -8Q11 -18 17 -6Q9 -9 0 -8Q17 -5 13 7Q8 -3 0 -8Q1 -18 -8 -18L0 -8',tuft]
];
fronds.forEach(([name,d,accent],i)=>{
  const sprig=path(d);
  plant(name,92,scatter(sprig,sprig,92,accent,[24,22,31,0,0,0,8,25,0,24,38,0,14,0][i]));
});

// Climbing vines, laid out in pairs. The first and last tangents match.
const berries = circle(4,-4,3)+circle(9,-10,2.7)+circle(13,-3,2);
const plume = path('M0 0Q4 -12 15 -14Q15 -5 0 0ZM0 0L11 -10');
const wheat = path('M0 0L5 -10M0 0L13 -8M0 0L14 -1');
const heart = path('M0 0C-2 -12 4 -16 8 -10C17 -14 18 -1 0 0Z',ink);
const pod = path('M0 0Q-1 -8 8 -14Q13 -5 0 0Z',ink);
const curl = path('M0 0C15 0 18 -14 10 -14S3 -5 8 -6Q11 -6 10 -9');
const twig = path('M0 0L11 -11')+circle(12,-12,3);
const knot = group(9,-8,flower(5,2,6,.7,0));
[
  ['Blackberry trail',berries,plume,3],['Vine scroll',curl,curl,5],['Wheat sheaves',wheat,wheat,0],
  ['Ivy hearts',heart,pod,4],['Sweet pea',knot,curl,5],['Honeysuckle',knot,plume,0],
  ['Willow arch',plume,plume,4],['Seed stems',twig,berries,2],['Blue sage',pod,pod,0],
  ['Bramble',wheat,heart,4],['Cherry twigs',twig,knot,3],['Garden tendrils',curl,pod,1]
].forEach(([name,a,b,w])=>{
  const row = path('M0 0q'+(2*w)+' 12 0 24t0 24t0 24t0 24')+
    repeat(4,j=>group(j%2?-w:w,16+j*24,j%2?b:a)+group(j%2?-w:w,16+j*24,'<g transform="scale(-1 1)">'+(j%2?a:b)+'</g>'));
  plant(name,96,group(24,0,row)+group(72,96,row,180));
});

// Match derivatives across x=0 and x=96. Adjacent rows above and below
// the viewBox let even the tallest wave cross a vertical tile boundary.
const rhythm=(rows,fn)=>repeat(rows+2,k=>group(0,(k-1)*96/rows,fn((k-1+rows)%rows)));
const crests=[
 ['Breezy swell','c16 -24 32 -24 48 0s32 24 48 0',4],
 ['Curling spray','q6 -14 24 0t24 0t24 0t24 0',6],
 ['Current loops','c32 -26 32 26 0 0M0 0c32 -26 64 26 96 0M96 0c-32 26 -32 -26 0 0',4],
 ['Sandy shoals','c12 0 12 -10 24 -10s12 24 24 24s12 -8 24 -8s12 -6 24 -6',4],
 ['Surf break','c22 0 21 -21 42 -18c-26 10 -2 35 13 15q-3 20 41 3',3],
 ['Whitecaps','q8 -14 16 0t16 0t16 0t16 0t16 0t16 0',4,'M4 6q4 -5 8 0m24 0q4 -5 8 0m24 0q4 -5 8 0'],
 ['Spring tides','c16 0 16 20 32 20s16 -40 32 -40s16 20 32 20',4],
 ['Delta streams','q24 -27 48 0t48 0M0 0q24 -11 48 0t48 0',3],
 ['Bubble chain','c15 0 14 -10 24 -10s9 10 24 10s14 10 24 10s9 -10 24 -10',3,'M17 2a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M67 -1a5 5 0 1 0 10 0a5 5 0 1 0 -10 0'],
 ['Ribbon crossing','q12 -18 24 0t24 0t24 0t24 0M0 0q12 18 24 0t24 0t24 0t24 0',4],
 ['Dune field','c35 0 18 -20 48 -20s13 20 48 20',3,'M11 3Q22 4 31 -7M36 -10Q54 -28 65 -6'],
 ['Squall line','q6 -6 12 0t12 0t12 0l12 -15l12 26l12 -11q6 -6 12 0t12 0',4],
 ['Foam scallops','a12 12 0 0 1 24 0a12 12 0 0 1 24 0a12 12 0 0 1 24 0a12 12 0 0 1 24 0',6,'M6 -1a6 6 0 0 1 12 0M54 -1a6 6 0 0 1 12 0'],
 ['Cloud line','c17 0 2 -14 19 -12c1 -16 23 -15 26 0q15 -6 16 4q7 0 11 8h24',3,'M22 5h14m4 0h12'],
 ['Tidal knots','c12 0 31 -25 17 -16s-7 16 7 16s30 25 16 16s-6 -16 8 -16s31 -25 17 -16s-7 16 7 16s30 25 16 16s-6 -16 8 -16',3],
 ['Cove','q24 0 24 -12t24 -12q24 0 24 12t24 12',3,'M32 -10q15 -16 32 0M39 -6h18']
];
crests.forEach(([name,d,rows,extra=''])=>tide(name,96,rhythm(rows,()=>path('M0 0'+d+extra))));

// Wave bundles: vary phase, frequency, offsets and the reflection of each band.
[
 ['River braid',1,11,3,5,4,0],['Tidal lace',2,8,4,3,2,0],
 ['Ocean floor',1,17,3,4,0,4],['Ship wake',3,5,4,3,0,4],
 ['Diffraction',2,14,2,8,2,2],['Channel bends',1,20,2,6,1,3],
 ['Windblown',2,5,3,4,3,5],['Quiet ripples',3,3,6,2,1,4],
 ['Acoustic loops',1,15,2,9,2,0],['Spring flood',2,11,3,5,0,4],
 ['Turbulence',3,12,3,4,1,4],['Water silk',1,10,2,5,5,3]
].forEach(([name,f,amp,rows,bands,shift,gap],index)=>{
 const w=96/f;
 tide(name,96,rhythm(rows,i=>path(repeat(bands,j=>{
   const start=-w+shift*j;
   const h=amp*(i%2&&rows%2===0?-1:1);
   const b=round(w/4*(1+.7*Math.sin(index+j*.3)));
   return 'M'+point(start,(j-(bands-1)/2)*gap)+
    ('c'+b+' '+h+' '+(w/2-b)+' '+h+' '+w/2+' 0s'+(w/2-b)+' '+(-h)+' '+w/2+' 0').repeat(f+1);
 }))));
});

// Fans, ripples, whorls and eddies on a staggered grid.
const fan=(r,k)=>path(repeat(k,i=>{
  const a=r-i*3;
  return 'M-'+a+' 7a'+a+' '+a+' 0 0 1 '+2*a+' 0';
}));
const whorl=path('M0 0c6 -5 8 8 0 7c-12 -1 -9 -21 4 -16c18 7 1 32 -13 20c-13 -11 2 -35 19 -24');
const drops=path('M0 -15C-4 -6 -17 4 -7 12Q0 18 7 12C17 4 4 -6 0 -15ZM-6 3Q-7 8 0 10');
const rib=path('M-15 0Q-8 -11 0 0T15 0M-12 6Q-6 -2 0 6T12 6');
const eye=path('M-18 0Q0 -19 18 0Q0 19 -18 0Z')+circle(0,0,5,false);
const eddy=path('M-18 3C-9 -18 12 -19 13 -3S-11 10 -3 -1Q0 -6 6 0M17 0Q14 15 -7 14');
const shells=path('M0 12Q-28 -6 -11 -12Q-5 -15 0 -13Q6 -16 11 -12Q28 -6 0 12ZM0 12L-10 -9M0 12V-11M0 12L10 -9');
const ripples=path('M-17 0a17 8 0 1 0 34 0a17 8 0 1 0 -34 0M-9 0a9 4 0 1 0 18 0a9 4 0 1 0 -18 0');
[
 ['Harbor fans',fan(17,5),fan(17,5)],['Water drops',drops,drops,buds],
 ['Whirlpool',whorl,whorl],['Seashells',shells,shells,buds],
 ['Blue lagoon',ripples,drops],['Lake breeze',rib,rib],['Storm eye',eye,whorl],
 ['Turtle bay',eddy,eddy,buds],['Pearl beach',shells,fan(14,3),circle(0,0,3)],
 ['Rippling pools',ripples,ripples,buds],['Ocean mist',rib,drops,tuft],
 ['Reef curl',eddy,fan(17,4),sparkle()]
].forEach(([name,a,b,c])=>tide(name,80,scatter(a,b,80,c)));

// Solar emblems and stars
const rays=(count,lo,hi,kind)=>{
  const step=tau/count;
  return path(repeat(count,i=>{
    const a=step*i;
    const tip=Polar(a,i%2&&kind>1?hi*.72:hi);
    if(kind===0||kind===2)return 'M'+Polar(a,lo)+'L'+tip;
    if(kind===1)return 'M'+Polar(a,lo)+'Q'+Polar(a+step*.35,hi*.75)+' '+tip;
    return 'M'+Polar(a-step*.35,lo)+'L'+tip+' '+Polar(a+step*.35,lo)+'Z';
  }), kind===4?ink:'');
};
const star=(n,r,a=.45,solid=true)=>path('M'+repeat(n*2,i=>Polar(i*Math.PI/n,r*(i%2?a:1))+' ')+'Z',solid?ink:'');
const dust=circle(-6,2,1.2)+circle(5,-5,1.7)+circle(2,7,1);
const luna=path('M5 -14A15 15 0 1 0 11 10A14 14 0 0 1 5 -14Z',ink)+group(8,-4,sparkle());
const ball=circle(0,0,8,false);
[
 ['Solstice',16,6,0,0,star(4,5)],['Solar wind',22,7,1,1,dust],
 ['Radio sun',24,4,2,1],['Golden dawn',12,7,3,0,star(6,4)],
 ['Sunstroke',18,5,4,1],['Helios',8,8,1,1,luna],
 ['Fire wheel',32,8,2,0,ball],['Solar crown',10,6,4,0,sparkle(5)],
 ['High noon',8,5,0,1,dust],['Nova flares',28,3,1,0,star(5,5)],
 ['Sunburst lace',20,4,3,0],['Solar twins',14,6,1,0,star(8,7)]
].forEach(([name,n,r,k,solid,c])=>{
  const sun=circle(0,0,r,solid)+rays(n,r+3,19,k);
  sky(name,88,scatter(sun,sun,88,c));
});
const planet=group(0,0,circle(0,0,11,false)+path('M-10 -4C-38 3 34 10 11 -4M-19 2Q1 13 19 2'),-27);
const comet=group(0,0,circle(-9,0,6,false)+path('M-9 -6L16 -4M-9 6L16 4M2 0H10'),-40);
const eclipse=circle(0,0,14,false)+path('M0 -14A14 14 0 0 1 0 14Z',ink);
const solar=path('M-17 5H17M-13 10H9M-7 15H1M-10 5A10 10 0 0 1 10 5M0 -10V-16M-10 -6L-14 -11M10 -6L14 -11M14 -1L18 -3M-14 -1L-18 -3');
const nebula=path('M-15 -4Q-7 -16 12 -11Q25 0 6 4T-6 -3Q0 -7 3 0M15 4Q8 16 -12 11Q-25 0 -6 -4T6 3Q0 7 -3 0');
const orbits=repeat(3,i=>'<ellipse rx="18" ry="7" transform="rotate('+i*60+')"/>')+circle(0,0,3);
const asteroid=circle(0,0,15,false)+circle(-5,-5,3,false)+circle(6,0,2)+circle(-1,7,4,false);
const north=star(4,18,.26,false)+group(0,0,star(4,12,.28),45);
const skyDots=group(6,-6,sparkle(8))+group(-8,8,sparkle(4))+circle(11,7,1.3)+circle(-11,-7,1.8);
[
 ['Ringed planet',planet,planet,star(4,6)],['Meteor shower',comet,comet,dust],
 ['Lunar garden',luna,luna,skyDots],['Half moon',eclipse,group(0,0,eclipse,180),dust],
 ['Sunset coast',solar,solar],['Nebula',nebula,nebula,sparkle(5)],
 ['Orbital dance',orbits,orbits],['Moon craters',asteroid,asteroid,dust],
 ['True north',north,north,sparkle(6)],['Star clusters',skyDots,skyDots,dust],
 ['Stargazer',star(5,16,.44,false),luna,dust],['Lunar transit',planet,eclipse,sparkle(6)],
 ['Daybreak',solar,luna,star(5,4)],['Milky way',nebula,planet,dust],
 ['Cosmic dust',comet,asteroid,skyDots],['Polaris',north,skyDots,dust],
 ['Astral compass',star(8,16,.52,false)+circle(0,0,5),star(4,15,.24),dust],
 ['Falling stars',star(5,11),comet,sparkle(4)]
].forEach(([name,a,b,c])=>sky(name,88,scatter(a,b,88,c)));

// Star maps are miniatures, with separate stars at each vertex.
const maps=[
 ['Kite constellation',[[11,37],[28,17],[47,28],[32,54],[11,37],[32,54],[61,65],[80,85]]],
 ['Crown of lights',[[10,66],[19,29],[35,55],[46,14],[59,50],[78,27],[87,70],[10,66]]],
 ['Archer stars',[[16,16],[40,26],[59,48],[70,82],[29,60],[59,48],[83,37]]],
 ['Balance of stars',[[12,64],[29,36],[46,15],[71,29],[83,55],[62,78],[71,29],[29,36],[38,85],[12,64]]],
 ['Southern cross',[[16,71],[43,43],[76,19],[43,43],[32,11],[43,43],[59,83]]],
 ['Swan in flight',[[13,51],[26,12],[48,43],[75,32],[88,60],[48,43],[46,73],[27,85]]],
 ['Northern lights',[[11,36],[27,58],[45,19],[64,65],[83,33]]],
 ['Seven wanderers',[[13,16],[27,24],[39,56],[66,42],[84,66],[57,76],[39,56],[24,82]]],
 ['Dragon in orbit',[[63,21],[80,11],[86,29],[63,21],[32,30],[12,56],[33,75],[61,67],[48,43]]],
 ['Stellar harbor',[[12,52],[50,42],[43,11],[69,44],[84,45],[69,71],[32,82],[12,52]]]
];
maps.forEach(([name,coords],i)=>{
  const trace=path('M'+coords.map(c=>c.join(' ')).join(' '),' stroke-width=".9"');
  const nodes=[...new Map(coords.map(c=>[c.join(),c])).values()];
  const lights=nodes.map(([x,y],j)=>(i+j)%3?circle(x,y,2):group(x,y,sparkle(6))).join('');
  const specks=repeat(17,j=>{
    const x=3+((j*29+i*41)%90), y=3+((j*j*11+i*13)%90);
    return nodes.every(([u,v])=>(x-u)**2+(y-v)**2>64)?circle(x,y,j%4===0?1.4:.8):'';
  });
  sky(name,96,trace+lights+specks);
});
