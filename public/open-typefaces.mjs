// Verified upstream families outside our Google Fonts snapshot. Each ships an
// unchanged Regular face in a WOFF container. Other weights/styles can fall back.
const sources={
 dejavu:{source:"https://github.com/dejavu-fonts/dejavu-fonts",license:"Bitstream Vera license",notice:"LICENSE-dejavu.txt"},
 liberation:{source:"https://github.com/liberationfonts/liberation-fonts",license:"SIL Open Font License 1.1",notice:"LICENSE-liberation.txt"}
};
const ids=[
 ["dejavu-sans","DejaVu Sans",0,2111,"dejavu"],
 ["dejavu-serif","DejaVu Serif",1,2063,"dejavu"],
 ["dejavu-sans-mono","DejaVu Sans Mono",4,31,"dejavu"],
 ["liberation-sans","Liberation Sans",0,2095,"liberation"],
 ["liberation-serif","Liberation Serif",1,2095,"liberation"],
 ["liberation-mono","Liberation Mono",4,2095,"liberation"]
];
export const OPEN_TYPEFACES=Object.freeze(ids.map(([bundled,name,category,coverage,key])=>Object.freeze({
 bundled,name,category,coverage,regular:"400",italic:"",...sources[key]
})));
const map=new Map(OPEN_TYPEFACES.map(font=>[font.bundled,font]));
const localRoot=new URL("./open-typefaces/",import.meta.url);
const publicRoot=new URL("https://uitools-web.juvenal-brenes.workers.dev/open-typefaces/");
export const bundledNotice=font=>new URL(font.notice,localRoot).href;
export function bundledFontCSS(keys=[],{absolute=false}={}){
 return [...new Set(keys)].map(id=>map.get(id)).filter(Boolean).map(font=>{
  const url=new URL(font.bundled+".woff",absolute?publicRoot:localRoot);
  return "@font-face { font-family: "+JSON.stringify(font.name)+"; src: url("+JSON.stringify(url.href)+") format(\"woff\"); font-style: normal; font-weight: 400; font-display: swap; }";
 }).join("\n");
}
