import assert from "node:assert/strict";
import test from "node:test";
import {patterns,groups,preset,tile,image,ratio,buttonText,sheet} from "../public/engine.mjs";
test("100 distinct vector options across 20 pattern families, plus plain",()=>{
 assert.equal(groups.length,20);
 const keys=Object.keys(patterns).filter(v=>v!=="none");
 assert.equal(keys.length,100);
 assert.equal(new Set(keys.map(k=>tile(k,"#442211",100,13))).size,100);
 for(const p of keys)assert.match(tile(p,"#442211",100,13,"#ffccaa"),/^<svg.*<rect.*<\/svg>$/);
 assert.equal(image("none","#442211",100,13),"none");
 assert.throws(()=>tile("dots","bad",100,13));
});
test("known contrast endpoints and palettes",()=>{
 assert.equal(ratio("#ffffff","#000000"),21);
 assert.equal(ratio("#ffffff","#ffffff"),1);
 for(const k of ["clay","forest","ocean","orange"])for(const c of Object.values(preset(k))) {
  assert.ok(ratio(c.paper,c.ink)>=4.5);
  assert.ok(ratio(c.accent,buttonText(c.accent))>=4.5);
 }
});
test("export includes both themes, vector, layout, and reduced-motion guard",()=>{
 const css=sheet({colors:preset("forest"),pattern:"dots",size:100,strength:20,body:16,heading:40,font:"clean",radius:8,width:52,motion:"lift",speed:200});
 for(const x of ['data-theme="light"','data-theme="dark"','data:image/svg+xml','max-width: 52ch','prefers-reduced-motion','translateY(-4px)'])assert.ok(css.includes(x),x);
});
