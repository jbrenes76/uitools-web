import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {cssUrlsFor,matchFonts,normalizeText} from "../public/typography.mjs";
import {normalizeHex,hexToHsl,hslToHex,harmonyPalette,tonePalette} from "../public/color-tools.mjs";

const fontIndex=JSON.parse(fs.readFileSync(new URL("../public/fonts-catalog.json",import.meta.url),"utf8"));
const families=fontIndex.families.map(([name,category,regular,italic,coverage])=>({name,category,regular,italic,coverage}));
const fontsByName=new Map(families.map(f=>[f.name,f]));
test("metadata index includes the complete shipped directory without duplicate families",()=>{
 assert.equal(families.length,fontsByName.size);
 assert.ok(families.length>=1900);
 for(const f of families){assert.ok(f.name&&Number.isInteger(f.category)&&Number.isInteger(f.coverage));assert.ok(f.category>=0&&f.category<fontIndex.categories.length);}
 const jp=fontIndex.scripts.indexOf("japanese");
 assert.ok(matchFonts(families,{query:"noto sans",script:String(jp)}).some(f=>f.name==="Noto Sans JP"));
 assert.equal(normalizeText("   Éditorial "),"editorial");
 assert.ok(matchFonts(families,{query:"source serif",category:"1"}).length>=1);
});
test("Google CSS query deduplicates selected families and omits system fonts",()=>{
 const family=fontsByName.get("Inter");
 const [url]=cssUrlsFor([family,family,{name:"Georgia",system:true},fontsByName.get("IBM Plex Mono")]);
 assert.equal(new URL(url).hostname,"fonts.googleapis.com");
 assert.equal(new URL(url).searchParams.getAll("family").length,2);
 assert.match(url,/family=Inter:ital,wght@/);
 assert.ok(!url.includes("Georgia"));
 assert.deepEqual(cssUrlsFor([{system:true}]),[]);
});
test("harmonies and tones are deterministic and preserve the seed",()=>{
 assert.equal(normalizeHex("F80"),"#ff8800");
 assert.equal(normalizeHex("not-a-color"),null);
 assert.deepEqual(harmonyPalette("#ff0000","complementary").map(x=>x.hex),["#ff0000","#00ffff"]);
 assert.equal(harmonyPalette("#123456","triadic").length,3);
 assert.equal(tonePalette("#123456")[2].hex,"#123456");
 for(const x of ["#f7ebdc","#151210","#00ff00","#445566","#ff00ff","#484848"])assert.equal(hslToHex(...hexToHsl(x)),x);
});
