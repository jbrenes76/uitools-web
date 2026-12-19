import { readFileSync } from "node:fs";
import test from "node:test";
import assert from "node:assert/strict";
import { makeIconSvg, searchEntries } from "../public/asset-explorers.mjs";

const json=(p)=>JSON.parse(readFileSync(new URL(p,import.meta.url),"utf8"));
const icons=json("../public/asset-catalogs/icons.json");
const emoji=json("../public/asset-catalogs/emoji.json");

test("all published icons serialize as editable SVG",()=>{
  assert.equal(icons.items.length,2199);
  for(const [name,body,_aliases,_feather,width,height] of icons.items){
    const actual=makeIconSvg({name,body,width,height},{size:32,weight:1.5});
    assert.match(actual,/^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="32"/,name);
    assert.match(actual,/aria-hidden="true"/,name);
    assert.doesNotMatch(actual,/<script|<foreignObject|\bonload=/,name);
  }
});
test("accessible and licensed SVG export",()=>{
  const svg=makeIconSvg({name:"search",body:'<path stroke="currentColor" stroke-width="2" d="M0 0"/>'},{decorative:false,weight:1.5,notice:icons.notices[0]});
  assert.match(svg,/role="img" aria-label="Search"/);
  assert.match(svg,/stroke-width="1\.5"/);
  assert.match(svg,/ISC License/);
});
test("arbitrary markup and external SVG use are rejected",()=>{
  for(const body of ['<script/>','<path onload="alert(1)" d="M0 0"/>','<path fill="url(test)"/>','<use href="x"/>','<g><path d="M0 0"/>','<path d="M0 0"/>text']){
    assert.equal(makeIconSvg({name:"unsafe",body}),null);
  }
});
test("emoji covers all Unicode 17.0 fully-qualified sequences",()=>{
  assert.equal(emoji.version,"17.0");
  assert.equal(emoji.items.length,3944);
  const [glyph,label]=emoji.items[0];
  const codes=Array.from(glyph,c=>c.codePointAt(0).toString(16).toUpperCase());
  const entry={glyph,label,codes,find:label,category:emoji.groups[0]};
  assert.equal(searchEntries([entry],"U+1F600")[0].glyph,"😀");
  assert.equal(searchEntries([entry],"grinning face")[0].glyph,"😀");
  assert.equal(searchEntries([entry],"grinning",{category:"Flags"}).length,0);
});
