import test from "node:test";
import assert from "node:assert/strict";
import {layoutCSS,layoutPresets} from "../public/layout-presets.mjs";
import {sheet,preset} from "../public/engine.mjs";

test("Each layout has a distinct, valid grid with all seven regions",()=>{
 const total=layoutPresets.length;
 assert.equal(total,24);
 assert.equal(new Set(layoutPresets.map(p=>p.id)).size,total);
 assert.equal(new Set(layoutPresets.map(p=>p.grid.join("/"))).size,total);
 for(const {name,grid,settings} of layoutPresets){
  assert.ok(grid.every(row=>row.length===grid[0].length),name);
  assert.deepEqual(new Set(grid.join("")),new Set("iabvtfx"),name);
  for(const slot of "iabvtfx"){
   const rows=grid.map(row=>[...row].map((char,x)=>char===slot?x:-1).filter(x=>x>=0));
   const start=rows.findIndex(xs=>xs.length),end=rows.findLastIndex(xs=>xs.length);
   for(const xs of rows.slice(start,end+1)){
    assert.deepEqual(xs,rows[start],name+" "+slot);
    assert.equal(xs.at(-1)-xs[0]+1,xs.length,name+" "+slot);
   }
  }
  assert.ok(settings.gutter>=0&&settings.gutter<=64&&settings.gutter%2===0);
  assert.ok(settings.width>=34&&settings.width<=72);
  assert.ok(settings.spacing>=8&&settings.spacing<=48&&settings.spacing%2===0);
 }
});

test("Layouts apply to Composer and exported CSS without restructuring the user's blocks",()=>{
 for(const {settings} of layoutPresets){
  const state={...settings,colors:preset("clay"),pattern:"none",size:100,strength:13,body:17,heading:54,font:"editorial",radius:10,motion:"still"};
  const css=layoutCSS(state);
  assert.ok(sheet(state).includes(css));
  assert.equal(layoutCSS(state,"#preview"),css.replaceAll(".ui-page","#preview"));
  assert.match(css,/@container composition/);
  assert.match(css,/grid-area: blocks/);
  assert.doesNotMatch(css,/\.insert-row .*grid-area/);
 }
 assert.equal(layoutCSS({}),"");
 assert.equal(layoutCSS({layoutId:"unknown"}),"");
});
