// Presentation independent of OS emoji coverage; clipboard always uses the original sequence.
const REGION_START=0x1F1E6;
const SUBDIVISIONS={gbeng:"gb-eng",gbsct:"gb-sct",gbwls:"gb-wls"};
export function emojiRegion(glyph){
 const cps=Array.from(glyph,c=>c.codePointAt(0));
 if(cps.length===2 && cps.every(x=>x>=REGION_START&&x<REGION_START+26))
  return cps.map(x=>String.fromCharCode(97+x-REGION_START)).join("");
 if(cps[0]===0x1F3F4 && cps.at(-1)===0xE007F && cps.length===7
     && cps.slice(1,-1).every(x=>x>=0xE0061&&x<=0xE007A)){
  const code=cps.slice(1,-1).map(x=>String.fromCharCode(x-0xE0000)).join("");
  return SUBDIVISIONS[code]??null;
 }
 return null;
}
export const emojiFacets={
 "Arrows & directions": item=>item.subgroup==="arrow",
 "Geometric shapes": item=>item.subgroup==="geometric",
 "Buttons & controls": item=>["av-symbol","keycap"].includes(item.subgroup),
 "Status & signs": item=>["transport-sign","warning","punctuation"].includes(item.subgroup)
    || /^(?:check mark|cross mark|prohibited|question mark|exclamation mark|information|recycling symbol)/i.test(item.label),
 "Math & currency": item=>["math","currency"].includes(item.subgroup),
 "Country & region flags": item=>Boolean(item.region),
};
