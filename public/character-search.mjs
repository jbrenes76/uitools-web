export const normalized=s=>String(s).normalize("NFKD").replace(/\p{M}/gu,"").toLowerCase().trim();
export const prettyCode=raw=>Number.parseInt(raw,16).toString(16).toUpperCase().padStart(4,"0");
export function matchCharacters(characters,q,group=""){
 const items=group?characters.filter(x=>x.group===group):characters;
 const exact=items.find(x=>x.glyph===q);
 if(exact)return [exact];
 const n=normalized(q).replace(/\b(circulo|cuadrado|triangulo)\b/g,w=>({circulo:"circle",cuadrado:"square",triangulo:"triangle"}[w]));
 const hex=n.match(/^(?:u\+|0x|&#x)?([0-9a-f]{4,6});?$/i);
 const decimal=n.match(/^&#([0-9]{1,7});?$/);
 if(hex||decimal){
  const raw=decimal?Number(decimal[1]).toString(16):hex[1];
  const found=items.find(x=>x.hex===prettyCode(raw));
  if(found)return [found];
  if(decimal||/^(?:u\+|0x|&#x)/.test(n))return [];
 }
 return n?items.filter(x=>n.split(/\s+/).every(w=>x.find.includes(w))):items;
}
