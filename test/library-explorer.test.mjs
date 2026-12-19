import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {buildEntries,CATALOG_URLS} from "../public/asset-explorers.mjs";
import {characters} from "../public/explorer-additions.mjs";
import {libraryMatches,libraryValue} from "../public/library-explorer.mjs";
const load=kind=>buildEntries(kind,JSON.parse(readFileSync(CATALOG_URLS[kind],"utf8")));

test("Library uses known aliases, export settings and both SVG attribution notices",()=>{
 const {items,notices}=load("icons");
 assert.ok(libraryMatches("icons",items,"hamburger",{category:"Navigation"}).some(e=>e.name==="menu"));
 const icon=items.find(e=>e.feather);
 const svg=libraryValue(icon,"copy",{size:40,weight:1.25,decorative:false},notices);
 for(const part of ['width="40"','stroke-width="1.25"','role="img"','ISC License','MIT License'])assert.ok(svg.includes(part));
});
test("Emoji keeps exact flag sequences and supports optional skin tones",()=>{
 const {items}=load("emoji");
 const [flag]=libraryMatches("emoji",items,"dominican republic",{category:"Flags"});
 assert.equal(libraryValue(flag,"copy"),"🇩🇴");
 assert.equal(libraryValue(flag,"unicode"),"U+1F1E9 U+1F1F4");
 assert.equal(libraryValue(flag,"html"),"&#x1F1E9;&#x1F1F4;");
 assert.equal(libraryMatches("emoji",items,"",{tones:true}).length,3944);
 assert.ok(libraryMatches("emoji",items,"").every(e=>!e.skinTone));
});
test("Character search works within favorites and copies whitespace faithfully",()=>{
 const [dash]=libraryMatches("characters",characters,"U+2014");
 assert.equal(dash.glyph,"—");
 assert.equal(libraryMatches("characters",[dash],"ellipsis").length,0);
 const [space]=libraryMatches("characters",characters,"&#x00A0;");
 assert.equal(libraryValue(space,"copy"),"\u00a0");
 assert.equal(libraryValue(space,"html"),"&#x00A0;");
});
test("The UI symbol collection has complete box, bar, and Braille primitives",()=>{
 const counts=new Map();
 for(const {group} of characters)counts.set(group,(counts.get(group)??0)+1);
 assert.equal(counts.size,13);
 assert.ok(characters.length>3500);
 assert.equal(new Set(characters.map(c=>c.glyph)).size,characters.length);
 assert.equal(counts.get("Box drawing"),128);
 assert.equal(counts.get("Braille patterns"),256);
 assert.ok(counts.get("Blocks, bars & shades")>=32);
 assert.equal(libraryMatches("characters",characters,"&#9484;")[0].glyph,"┌");
 assert.ok(libraryMatches("characters",characters,"triangulo",{category:"Geometric shapes"}).every(c=>c.name.includes("triangle")));
});
import {flags} from "../public/asset-catalogs/flag-atlas.mjs";
test("Flag atlas covers every regional Unicode emoji, including subdivisions",()=>{
 const {items}=load("emoji");
 const regions=libraryMatches("emoji",items,"",{category:"Country & region flags"});
 assert.equal(regions.length,262);
 assert.equal(flags.size,262);
 assert.ok(regions.every(item=>flags.has(item.region)));
 for(const [q,e] of [["DO","🇩🇴"],["AR","🇦🇷"],["AU","🇦🇺"],["BF","🇧🇫"]])
  assert.equal(libraryMatches("emoji",items,q)[0].glyph,e);
 assert.deepEqual(libraryMatches("emoji",items,"gb-sct").map(e=>e.region),["gb-sct"]);
 assert.ok(libraryMatches("emoji",items,"",{category:"Geometric shapes"}).every(e=>e.subgroup==="geometric"));
});
