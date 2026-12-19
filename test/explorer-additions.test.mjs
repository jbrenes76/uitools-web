
import assert from "node:assert/strict";
import test from "node:test";
import {findCharacters,findPatterns} from "../public/explorer-additions.mjs";
test("characters are searchable by name, glyph, Unicode and HTML hex",()=>{
 for(const q of ["ellipsis","…","U+2026","&#x2026;"])assert.equal(findCharacters(q)[0]?.glyph,"…");
 assert.equal(findCharacters("ñ")[0]?.hex,"00F1");
 assert.equal(findCharacters("em dash","Currency & rights").length,0);
});
test("gallery retains the original family filters and includes all 506 patterns plus Solid",()=>{
 assert.equal(findPatterns("").length,507);
 assert.equal(findPatterns("linen","quiet").length,5);
 assert.equal(findPatterns("contours","quiet").length,0);
 assert.equal(findPatterns("contours","organic").length,5);
});

import {browsingOrder} from "../public/background-explorer.mjs";
import {patterns,categories,categoryOf,patternKeys,matchPatterns,image,tile} from "../public/engine.mjs";
test("the explorer includes every design once, and searches names and collections together",()=>{
 assert.equal(categories.length,11);
 assert.equal(browsingOrder.length,506);
 assert.deepEqual(new Set(browsingOrder),new Set(patternKeys));
 assert.equal(findPatterns("","Essentials").length,100);
 assert.equal(findPatterns("","Mosaic").length,40);
 assert.deepEqual(matchPatterns(patternKeys,"Mosaics malecon"),["tile-malecon"]);
 assert.deepEqual(matchPatterns(patternKeys,"engineering rebar"),["mp-rebar"]);
 assert.equal(categoryOf("tile-santo-domingo"),"Mosaic");
 assert.equal(categoryOf("none"),"Solid");
 assert.equal(matchPatterns(patternKeys,"unknown-pattern-x").length,0);
});
test("catalog entries remain local and export with the requested palette and scale",()=>{
 for(const key of patternKeys){
  const svg=tile(key,"#123456",175,80,"#fedcba");
  assert.ok(svg.includes('color="#123456"')&&svg.includes('opacity="0.8"')&&svg.includes('fill="#fedcba"'));
  assert.ok(svg.includes('width="'+Math.round(patterns[key][1]*1.75)+'"'));
  assert.doesNotMatch(svg,/<(?:script|image|style|foreignObject)\b|on\w+=|href=|NaN|undefined|Infinity/i);
  assert.ok(image(key,"#131313",100,60).startsWith('url("data:image/svg+xml,'));
 }
});
