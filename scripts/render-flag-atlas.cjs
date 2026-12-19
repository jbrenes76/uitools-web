// Usage: node scripts/render-flag-atlas.cjs /path/to/flag-icons/flags/4x3 /tmp/pngs
// Requires @resvg/resvg-js in NODE_PATH. Compose the PNGs with compose-flag-atlas.py.
const fs=require("node:fs");
const path=require("node:path");
const {Resvg}=require("@resvg/resvg-js");
const source=process.argv[2], target=process.argv[3], sark=process.argv[4];
const aliases={ac:"sh-ac",ta:"sh-ta",ea:"es"};
const emoji=require("../public/asset-catalogs/emoji.json");
(async()=>{
 const {emojiRegion}=await import("../public/emoji-design.mjs");
 const entries=emoji.items.map(([glyph])=>emojiRegion(glyph)).filter(Boolean);
 fs.mkdirSync(target,{recursive:true});
 for(const code of entries){
  const svg=fs.readFileSync(code==="cq"?sark:path.join(source,(aliases[code]??code)+".svg"));
  fs.writeFileSync(path.join(target,code+".png"),new Resvg(svg,{fitTo:{mode:"width",value:72},font:{loadSystemFonts:false}}).render().asPng());
 }
 fs.writeFileSync(path.join(target,"regions.json"),JSON.stringify(entries));
})().catch(error=>{console.error(error);process.exit(1)});
