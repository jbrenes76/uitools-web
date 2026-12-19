import test from "node:test";
import assert from "node:assert/strict";
import {colorLibrary,paletteCSS} from "../public/color-explorer.mjs";
import {buttonText,preset,ratio} from "../public/engine.mjs";

test("every paired palette has distinct, complete and readable theme colors",()=>{
 assert.equal(new Set(colorLibrary.map(p=>p.name)).size,colorLibrary.length);
 assert.equal(new Set(colorLibrary.map(p=>JSON.stringify(p.colors))).size,colorLibrary.length);
 for(const p of colorLibrary)for(const theme of ["light","dark"]){
  const c=p.colors[theme];
  for(const k of ["paper","surface","accent","ink","tile-ink"])assert.match(c[k],/^#[0-9a-f]{6}$/);
  for(const bg of [c.paper,c.surface])assert.ok(ratio(c.ink,bg)>=4.5,p.name);
  assert.ok(ratio(buttonText(c.accent),c.accent)>=4.5,p.name);
 }
});

test("CSS exports both themes, including implicit surfaces from Composer",()=>{
 const colors=preset("clay"),original=structuredClone(colors),css=paletteCSS(colors);
 assert.deepEqual(colors,original);
 for(const theme of ["light","dark"]){
  assert.ok(css.includes('data-theme="'+theme+'"'));
  assert.ok(css.includes('--surface: '+colors[theme].paper+';'));
  assert.ok(css.includes('--tile-ink: '+colors[theme].ink+';'));
 }
});
