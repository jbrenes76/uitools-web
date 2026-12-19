import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {filterFontLibrary,fontSelectionCSS} from "../public/font-explorer.mjs";
import {SYSTEM,SAME,PAIRS} from "../public/typography.mjs";

const catalog=JSON.parse(readFileSync(new URL("../public/fonts-catalog.json",import.meta.url)));
const entries=[...SYSTEM,...catalog.families.map(([name,category,regular,italic,coverage])=>({name,category,regular,italic,coverage}))];
const byName=new Map([...entries,SAME].map(f=>[f.name,f]));
test("Font Explorer filters combine collections, script and styles",()=>{
 const saved=new Set(["Inter","Georgia","Noto Sans JP"]);
 assert.deepEqual(filterFontLibrary(entries,{saved,group:"saved",style:"italic",script:"0"}).map(f=>f.name),["Inter"]);
 assert.equal(filterFontLibrary(entries,{query:"ínter",style:"variable"})[0].name,"Inter");
 assert.equal(filterFontLibrary(entries,{group:"local"}).length,SYSTEM.length);
 const serif=filterFontLibrary(entries,{group:"1",sort:"az"});
 assert.ok(serif.length>100 && serif.every(f=>f.category===1));
});
test("All curated pairings reference shipped families and export exactly the selected faces",()=>{
 for(const [,heading,body,inline] of PAIRS){
  const selection={head:byName.get(heading),body:byName.get(body),inline:byName.get(inline)};
  for(const f of Object.values(selection))assert.ok(f);
  const css=fontSelectionCSS(selection);
  const names=new Set(Object.values(selection).filter(f=>!f.system).map(f=>f.name));
  assert.equal((css.match(/family=/g)||[]).length,names.size);
  if(selection.inline.same)assert.equal(css.match(/body \{ (.*?) \}/)[1],css.match(/\.inline \{ (.*?) \}/)[1]);
  if(!names.size)assert.ok(!css.includes("googleapis.com"));
 }
});
