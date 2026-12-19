import {readFileSync} from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import {OPEN_TYPEFACES,bundledFontCSS} from "../public/open-typefaces.mjs";
import {resolved,SAME,SYSTEM} from "../public/typography.mjs";
import {filterFontLibrary,fontSelectionCSS} from "../public/font-explorer.mjs";
import {preset,sheet} from "../public/engine.mjs";
const catalog=JSON.parse(readFileSync(new URL("../public/fonts-catalog.json",import.meta.url)));
const google=catalog.families.map(([name,category,regular,italic,coverage])=>({name,category,regular,italic,coverage}));

test("The six more open families are separate, licensed, searchable, and have WOFF data",()=>{
 const all=[...SYSTEM,...OPEN_TYPEFACES,...google];
 assert.equal(new Set(all.map(x=>x.name)).size,all.length);
 assert.equal(filterFontLibrary(all,{group:"open"}).length,6);
 assert.equal(filterFontLibrary(all,{group:"open",query:"Liberation"}).length,3);
 assert.equal(filterFontLibrary(all,{group:"open",query:"DejaVu Sans Mono",script:"4"})[0].name,"DejaVu Sans Mono");
 assert.equal(filterFontLibrary(all,{group:"open",style:"italic"}).length,0);
 for(const family of OPEN_TYPEFACES){
  const bytes=readFileSync(new URL("../public/open-typefaces/"+family.bundled+".woff",import.meta.url));
  assert.equal(bytes.subarray(0,4).toString(),"wOFF");
  assert.ok(readFileSync(new URL("../public/open-typefaces/"+family.notice,import.meta.url),"utf8").includes("Copyright"));
 }
});

test("Mixed Google and bundled families retain both font sources in previews and exports",()=>{
 const bundled=OPEN_TYPEFACES[0], inter=google.find(f=>f.name==="Inter");
 const picks={head:bundled,body:inter,inline:SAME};
 const roles=resolved(picks);
 assert.deepEqual(roles.fontBundled,[bundled.bundled]);
 assert.equal(roles.fontCssUrls.length,1);
 assert.ok(roles.fontCssUrls.every(url=>url.includes("family=Inter")&&!url.includes("DejaVu")));
 assert.match(bundledFontCSS([bundled.bundled,bundled.bundled]),/@font-face \{ font-family: "DejaVu Sans"/);
 assert.equal(bundledFontCSS(['__proto__','../a.js']),"");
 for(const css of [fontSelectionCSS(picks),sheet({fontRoles:roles,colors:preset("clay"),pattern:"linen",size:100,strength:10,body:17,heading:40,radius:9,width:55,motion:"still"})]){
  assert.match(css,/fonts\.googleapis\.com\/css2/);
  assert.match(css,/https:\/\/uitools-web\.juvenal-brenes\.workers\.dev\/open-typefaces\/dejavu-sans\.woff/);
  assert.ok(css.indexOf("@import")<css.indexOf("@font-face"),"CSS imports must precede other rules");
 }
});
