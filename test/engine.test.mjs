import assert from "node:assert/strict";
import test from "node:test";
import {patterns,groups,preset,tile,image,ratio,buttonText,sheet,contrastSummary,typeScale} from "../public/engine.mjs";
test("506 distinct SVG patterns, including the original 20 families, plus solid fill",()=>{
 assert.equal(groups.length,20);
 const keys=Object.keys(patterns).filter(v=>v!=="none");
 assert.equal(keys.length,506);
 assert.equal(new Set(keys.map(k=>patterns[k][0])).size,keys.length);
 assert.equal(new Set(keys.map(k=>tile(k,"#442211",100,13))).size,keys.length);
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

test("example export applies role fonts, independent layout, and press feedback",()=>{
 const css=sheet({colors:preset("clay"),pattern:"linen",size:100,strength:13,body:17,heading:47,font:"editorial",fontRoles:{fontBody:'"DM Sans", sans-serif',fontHeading:'"Fraunces", serif',fontInline:'"IBM Plex Mono", monospace',fontCssUrls:["https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&display=swap","https://example.com/style.css"]},leading:155,tracking:1,weight:600,radius:10,width:56,frame:"narrow",align:"center",gutter:28,spacing:18,motion:"press",speed:175});
 assert.ok(css.startsWith("@import "));
 for(const x of ['fonts.googleapis.com','font: 17px/1.55 "DM Sans"','font-family: "Fraunces"','font-family:"IBM Plex Mono"','max-width: 680px','max-width: 56ch','padding: min(28px,5vw)','gap:18px','button:active','scale(.965)','data:image/svg+xml'])assert.ok(css.includes(x),x);
 assert.ok(!css.includes("example.com"));
});
test("font fields cannot inject CSS",()=>{
 const css=sheet({colors:preset("clay"),pattern:"none",font:"editorial",body:17,heading:47,radius:10,width:56,motion:"still",fontRoles:{fontHeading:"serif;} body{display:none",fontCssUrls:["https://fonts.googleapis.com/css2?x=</style>"]}});
 assert.ok(!css.includes("display:none")&&!css.includes("</style>"));
});

test("design decisions use unrounded contrast and predictable type steps",()=>{
 assert.match(contrastSummary("#000000","#ffffff"),/Passes AA for normal text/);
 assert.match(contrastSummary("#888888","#ffffff"),/large text only/);
 assert.match(contrastSummary("#aaaaaa","#ffffff"),/Below AA/);
 assert.deepEqual(typeScale(16,1.25),[16,20,25,31]);
 assert.throws(()=>typeScale(16,0));
});

test("exported component radius respects the per-block custom property",()=>{
 const css=sheet({colors:preset("clay"),pattern:"none",font:"editorial",body:17,heading:47,radius:10,width:56,motion:"still"});
 assert.ok(css.includes("border-radius: var(--radius, 10px)"));
 assert.ok(css.includes("border-radius:var(--radius, .6rem)"));
});
