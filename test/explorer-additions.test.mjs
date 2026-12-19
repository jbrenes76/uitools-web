
import assert from "node:assert/strict";
import test from "node:test";
import {findCharacters,findPatterns} from "../public/explorer-additions.mjs";
test("characters are searchable by name, glyph, Unicode and HTML hex",()=>{
 for(const q of ["ellipsis","…","U+2026","&#x2026;"])assert.equal(findCharacters(q)[0]?.glyph,"…");
 assert.equal(findCharacters("ñ")[0]?.hex,"00F1");
 assert.equal(findCharacters("em dash","Currency & rights").length,0);
});
test("gallery keeps the original 100 patterns plus Solid, with style filtering",()=>{
 assert.equal(findPatterns("").length,101);
 assert.equal(findPatterns("linen","quiet").length,5);
 assert.equal(findPatterns("contours","quiet").length,0);
 assert.equal(findPatterns("contours","organic").length,5);
});
