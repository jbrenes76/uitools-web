// Original cement tile compositions. A quarter includes an axis, an inset
// and a corner. Four turns meet on the center of a 96-unit square.
export const mosaicPatterns = {};
const ink = d => '<path fill="currentColor" stroke="none" fill-rule="evenodd" d="'+d+'"/>';
const line = d => '<path stroke-width="1.65" d="'+d+'"/>';
const circle = (x,y,r) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="none" fill="currentColor"/>';
const arms = [
 ink("M0-6Q-23-25 0-40Q23-25 0-6ZM0-12Q12-25 0-35Q-12-25 0-12Z"),
 ink("M1-3 20-34 0-44Z")+line("M-4-10-17-33-4-40"),
 ink("M0-4 5-16 0-32-5-16ZM0-30 8-38 0-46-8-38Z")+circle(10,-25,2.2),
 line("M0-5C-25-32 12-44 9-22S-8-5-11-21Q-12-38 0-43Q15-38 15-21")+circle(0,-23,4),
 ink("M-4-4V-17H-16V-24H-4V-41H4V-24H16V-17H4V-4Z"),
 line("M-5-6V-33H5V-12H0V-28M-13-14V-41H13V-16"),
 ink("M-2-6C-2-25-20-15-13-31Q0-25 0-14Q0-25 13-31C20-15 2-25 2-6ZM0-27Q-10-34 0-43Q10-34 0-27Z"),
 ink("M0-4Q-20-23 0-43Q20-23 0-4ZM0-7 2-24 0-37-2-24Z"),
 ink("M0-4 8-16 0-26-8-16ZM-14-32 0-20 14-32 0-44ZM0-27 6-32 0-37-6-32Z"),
 line("M-14-24Q0-46 14-24Q0-2-14-24ZM-10-33Q0-50 10-33M-10-15Q0 2 10-15")+circle(0,-24,4)
];
const insets = [
 ink("M9-9Q12-25 29-29Q25-12 9-9Z"),
 line("M12-12 31-23 23-31ZM21-29 10-13 29-21"),
 circle(20,-20,3)+circle(26,-26,1.6)+circle(14,-14,1.6),
 ink("M9-9 30-19 30-30 19-30ZM16-16 22-26 26-26 26-22Z"),
 line("M10-10Q30-10 30-30Q10-30 10-10ZM14-14 25-25")
];
const corners = [
 ink("M48-48V-22Q22-22 22-48ZM48-48H29Q29-29 48-29Z")+circle(41,-41,3),
 ink("M48-48H21L48-21ZM48-42H33L48-27Z")+line("M21-41 41-21"),
 line("M15-48Q45-46 48-15M24-48Q46-44 48-24")+ink("M48-48H31Q33-33 48-31Z"),
 ink("M48-48H18Q43-43 48-18ZM48-48H36L48-36Z")+circle(34,-34,3),
 line("M48-22V-33H33V-48H23M40-48V-40H48")+circle(27,-39,2.5)+circle(39,-27,2.5)
];
const layouts = [
 ["Coral court","Flamboyan","Coral stone","Cibao sun","Balcony lace","Malecón","Guava blossom","Cane fields","River pebble","Amapola"],
 ["Samaná","Colonnade","Cacao","Arcade window","Catedral","Veranda","Palm court","Baní mango","Cibao lantern","Sea grapes"],
 ["Santo Domingo","Higüey","Coastal star","Courtyard pool","Bonao","Baluster","Sierra garden","Almond grove","Clay medallion","Villa gate"],
 ["Ozama","Barahona","Caribbean pearl","Cabrera","Calle del Sol","Mountain inn","Gardenia","Island breeze","Bayahíbe","Lagoon"]
];
for(const [row,names] of layouts.entries()){
 names.forEach((name,i)=>{
  const part=arms[i]+insets[(row+i)%5]+corners[(i+row*2)%5];
  const four=[0,90,180,270].map(a=>'<g transform="rotate('+a+')">'+part+'</g>').join("");
  const middle = [circle(0,0,3.5),ink("M0-7 7 0 0 7-7 0Z"),line("M5 0A5 5 0 1 0-5 0A5 5 0 1 0 5 0"),circle(0,0,1.8)][row];
  const key="tile-"+name.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replaceAll(" ","-");
  mosaicPatterns[key]=[name,96,'<g transform="translate(48 48)" stroke-linejoin="round">'+four+middle+'</g>',"Mosaic"];
 });
}
