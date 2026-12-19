import {bundledFontCSS} from "./open-typefaces.mjs";
import {layoutCSS} from "./layout-presets.mjs";
import {graphicPatterns} from "./graphic-patterns.mjs";
import {organicPatterns} from "./organic-patterns.mjs";
import {materialPatterns} from "./material-patterns.mjs";
import {mosaicPatterns} from "./mosaic-patterns.mjs";

export const patterns={
linen:["Linen",24,'<path d="M2 0v24m6-24v24m8-24v24m6-24v24M0 3h24M0 11h24M0 15h24M0 21h24" stroke-width="1"/><path d="M5 0v24m7-24v24m7-24v24M0 7h24M0 18h24" opacity=".45" stroke-width="2"/>'],
dots:["Dots",24,'<circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none"/>'],
grid:["Grid",32,'<path d="M0 .5h32M.5 0v32" stroke-width="1"/><path d="M16.5 0v32M0 16.5h32" opacity=".55" stroke-width="1"/>'],
contour:["Contours",110,'<path d="M-10 74Q18 50 42 73t78 0m-130-16Q18 33 42 56t78 0m-130-17Q18 15 42 38t78 0m-130-16Q18-2 42 21t78 0m-130 69q28-24 52-1t78 0m-130 18q28-24 52-1t78 0" stroke-width="1.2"/>'],
zig:["Zigzag",48,'<path d="m-24 18 24 12 24-12 24 12 24-12M-24 6 0 18 24 6l24 12 24-12m-96 24L0 42l24-12 24 12 24-12" stroke-width="1.4"/>'],
none:["Solid",24,""]
};
// Original vector swatches. Each drawing is one repeatable tile.
const catalog={
  linen:patterns.linen,dots:patterns.dots,grid:patterns.grid,
  contour:["Contours",120,'<path d="M0 0c30 0 30 10 60 10s30-10 60-10M0 24c30 0 30-14 60-14s30 14 60 14M0 48c30 0 30 13 60 13s30-13 60-13M0 72c30 0 30 14 60 14s30-14 60-14M0 96c30 0 30-8 60-8s30 8 60 8M0 120c30 0 30 10 60 10s30-10 60-10" stroke-width="1.4"/><path d="M0-12c30 0 30 10 60 10s30-10 60-10M0 12c30 0 30 10 60 10s30-10 60-10M0 60c30 0 30 14 60 14s30-14 60-14M0 84c30 0 30-8 60-8s30 8 60 8M0 108c30 0 30 10 60 10s30-10 60-10" opacity=".55"/>'],
  zig:["Zigzag",48,'<path d="M0 6 24 18 48 6M0 18l24 12 24-12M0 30l24 12 24-12M0 42l24 12 24-12M0-6 24 6 48-6" stroke-width="1.4"/>'],
  diagonals:["Diagonals",24,'<path d="M-12 12 12-12m-12 36L24 0M12 36l24-24" stroke-width="1.3"/>'],
  checks:["Checks",32,'<path d="M0 0h16v16H0zm16 16h16v16H16z" fill="currentColor" stroke="none"/>'],
  crosses:["Crosses",24,'<path d="M12 7v10m-5-5h10" stroke-width="1.4"/>'],
  diamonds:["Diamonds",30,'<path d="m15 2 13 13-13 13L2 15Z" stroke-width="1.2"/>'],
  rings:["Rings",32,'<circle cx="16" cy="16" r="11"/><circle cx="16" cy="16" r="6" opacity=".55"/>'],
  brick:["Brick",48,'<path d="M0 .5h48M0 24.5h48m-24-24v24M.5 24v24" stroke-width="1.4"/>'],
  circuit:["Circuit",56,'<path d="M0 28h13l10-10h12m21 10H43L33 38H21M28 0v7l10 10m-10 39v-7L18 39"/><circle cx="38" cy="17" r="3"/><circle cx="18" cy="39" r="3"/>'],
  basket:["Basket weave",48,'<path d="M5 0v24m6-24v24m6-24v24M24 6h24m-24 6h24m-24 6h24M0 30h24M0 36h24M0 42h24m6-18v24m6-24v24m6-24v24" stroke-width="2"/>'],
  stars:["Stars",42,'<path d="m21 5 4 12 12 4-12 4-4 12-4-12L5 21l12-4z" stroke-width="1.3"/>'],
  noise:["Grain",46,'<path d="M2 4h1m16-2h2m17 4h1m-29 5h1m19 4h1m12 3h1m-41 1h1m13 4h1m8 5h1m12 3h2m-34 3h2m10 6h1m13 3h1m10-4h1M5 44h1" stroke-width="1.5" stroke-linecap="round"/>'],
  deco:["Art déco",56,'<path d="M0 56 28 2l28 54M9 56 28 19l19 37m-28 0 9-18 9 18" stroke-width="1.2"/>'],
  waves:["Waves",48,'<path d="M0 10c8 0 16-6 24-6s16 6 24 6M0 22c8 0 16-6 24-6s16 6 24 6M0 34c8 0 16-6 24-6s16 6 24 6M0 46c8 0 16-6 24-6s16 6 24 6" stroke-width="1.4"/>'],
  tess:["Tiles",48,'<path d="M0 0l48 48m0-48L0 48M0 24h48M24 0v48" stroke-width="1.1"/>'],
  scales:["Scales",48,'<path d="M0 0q12 24 24 0 12 24 24 0M-12 12q12 24 24 0 12 24 24 0 12 24 24 0M0 24q12 24 24 0 12 24 24 0M-12 36q12 24 24 0 12 24 24 0 12 24 24 0" stroke-width="1.15"/>'],
  bubbles:["Bubbles",50,'<circle cx="14" cy="13" r="8"/><circle cx="36" cy="36" r="10"/><circle cx="38" cy="10" r="3"/><circle cx="10" cy="37" r="4"/>']
};
const editions=[["",1,1,0],["fine",.7,.65,0],["wide",1.45,1,0],["duo",1,1,1],["with mesh",1,1,2]];
export const groups=Object.keys(catalog);
for(const [key,[label,n,shape]] of Object.entries(catalog)){
 for(const [suffix,scale,width,variant] of editions){
  const w=Math.round(n*scale);
  let drawing=shape.replace(/stroke-width="([\d.]+)"/g,(_,x)=>'stroke-width="'+(+x*width).toFixed(2)+'"');
  if(variant===1) drawing='<g opacity=".4"><g transform="translate('+n/2+' '+n/2+')">'+drawing+'</g><g transform="translate('+(-n/2)+' '+n/2+')">'+drawing+'</g><g transform="translate('+n/2+' '+(-n/2)+')">'+drawing+'</g><g transform="translate('+(-n/2)+' '+(-n/2)+')">'+drawing+'</g></g>'+drawing;
  if(variant===2) drawing='<path d="M0 .5H'+n+'M.5 0v'+n+'" stroke-width=".7" opacity=".45"/>'+'<g transform="translate('+n+' 0) scale(-1 1)">'+drawing+'</g>';
  if(w!==n) drawing='<g transform="scale('+w/n+')">'+drawing+'</g>';
  patterns[suffix?key+"-"+suffix.replaceAll(" ","-"):key]=[label+(suffix?" "+suffix:""),w,drawing,key];
 }
}
Object.assign(patterns, mosaicPatterns, graphicPatterns, organicPatterns, materialPatterns);
export const categoryOf = key => key==="none" ? "Solid" : groups.includes(patterns[key][3]) ? "Essentials" : patterns[key][3];
export const patternKeys = Object.keys(patterns).filter(key=>key!=="none");
export const categories = [...new Set(patternKeys.map(categoryOf))].sort();
const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const aliases = {
  Essentials:"basic subtle simple texture original", Geometric:"geometry shapes abstract truchet",
  Waves:"organic water lines sea", Deco:"art deco vintage retro", Technical:"engineering industrial blueprint",
  Architectural:"architecture building", Halftone:"print dots", Textile:"weave fabric", Botanical:"organic flower leaves nature plant",
  Celestial:"space astronomy star", Mosaic:"dominican tiles cement floor hydraulic mosaics mosaico baldosas caribbean"
};
const searchIndex = new Map(Object.keys(patterns).map(key=>{
 const group=categoryOf(key);
 return [key, normalize([patterns[key][0],group,aliases[group]].join(" "))];
}));
export function matchPatterns(keys, query){
 const words=normalize(query).split(/\s+/);
 return keys.filter(key=>words.every(word=>searchIndex.get(key).includes(word)));
}
// One motion token drives the Composer, the explorer, and standalone exports.
// [name, collection, target transform, timing profile]
export const motionCatalog = {
  still: ["No motion", "Static", "none", "Still"],
  lift: ["Lift", "Translate", "translateY(-4px)", "Ease"],
  spring: ["Spring", "Spring", "scale(1.09)", "Spring"],
  press: ["Press", "Press", "scale(.965)", "Snap"],
  tilt: ["Tilt", "Rotate", "rotate(-2deg)", "Ease"],
  forward: ["Step forward", "Translate", "translateX(7px)", "Glide"],
  pulse: ["Gentle pulse", "Scale", "scale(1.035)", "Ease"],
  pop: ["Pop up", "Spring", "translateY(-7px) scale(1.04)", "Elastic"],
  pressDown: ["Push down", "Press", "translateY(3px)", "Snap"],
  lean: ["Lean in", "Rotate", "translateX(4px) rotate(3deg)", "Glide"],
  zoom: ["Zoom", "Scale", "scale(1.12)", "Glide"],
  rise: ["Rise", "Translate", "translateY(-10px)", "Glide"],
  recoil: ["Recoil", "Spring", "translateX(-8px)", "Elastic"],
  pressSqueeze: ["Squeeze", "Press", "scale(1.04,.9)", "Snap"],
  perspective: ["Turn", "Rotate", "perspective(350px) rotateY(22deg)", "Glide"],
  compact: ["Contract", "Scale", "scale(.93)", "Ease"],
  drift: ["Drift", "Translate", "translate(6px,-6px)", "Glide"],
  twirl: ["Twist", "Spring", "rotate(-7deg) scale(1.04)", "Spring"],
  pressRock: ["Rock", "Press", "rotate(3deg) scale(.96)", "Snap"],
  fold: ["Hinge", "Rotate", "perspective(240px) rotateX(-26deg)", "Ease"],
  wide: ["Stretch", "Scale", "scaleX(1.12)", "Glide"],
  retreat: ["Step back", "Translate", "translateX(-6px)", "Ease"],
  rubber: ["Rubber band", "Spring", "scale(.94,1.14)", "Elastic"],
  pressInset: ["Sink", "Press", "translateY(2px) scale(.91)", "Ease"],
  bank: ["Bank", "Rotate", "translateY(-4px) rotate(5deg)", "Glide"],
  tall: ["Lengthen", "Scale", "scaleY(1.16)", "Ease"]
};
export const motions=Object.fromEntries(Object.entries(motionCatalog).map(([id,item])=>[id,id==="still"?"":item[2]]));
export const motionNames=Object.fromEntries(Object.entries(motionCatalog).map(([id,item])=>[id,item[0]]));
export const motionCurves={
  Ease:[.25,.1,.25,1], Glide:[.22,1,.36,1], Spring:[.34,1.56,.64,1],
  Elastic:[.5,-.45,.4,1.62], Snap:[.2,.85,.35,1], Still:[0,0,1,1]
};
export function motionTiming(id){
  const curve=motionCurves[motionCatalog[id]?.[3]]??motionCurves.Ease;
  return "cubic-bezier("+curve.join(", ")+")";
}
export function motionCSS(id,ms){
  if(!Object.hasOwn(motionCatalog,id)||id==="still") return ".demo-button { transition: none; transform: none; }";
  const speed=Number.isFinite(+ms)?Math.max(100,Math.min(650,Math.round(ms))):250;
  const trigger=motionCatalog[id][1]==="Press"?":active":":is(:hover, :focus-visible)";
  return [
    "@media (prefers-reduced-motion: no-preference) {",
    "  .demo-button { transition: transform "+speed+"ms "+motionTiming(id)+"; }",
    "  .demo-button"+trigger+" { transform: "+motions[id]+"; }",
    "}"
  ].join("\n");
}
export const fonts={
editorial:"Georgia, 'Times New Roman', serif",
clean:"system-ui, sans-serif",
mono:"ui-monospace, Consolas, monospace"
};
const dark={paper:"#201b1a",ink:"#f7ebdc",accent:"#ec9479"};
export const palettes={
clay:["Clay","#faf8f1","#201c17","#a33520",dark],
ocean:["Atlantic","#eff8fb","#132b37","#176580",{paper:"#142833",ink:"#e1f3fa",accent:"#72cbe4"}],
forest:["Pine","#f2f5e8","#202819","#426333",{paper:"#1e281c",ink:"#eaf1df",accent:"#acd28b"}],
 orange:["Bright orange","#fff7ed","#24160e","#fd7300",{paper:"#211812",ink:"#fff2e4",accent:"#fd7300"}]
};
export const preset=(key)=>{const [,paper,ink,accent,d]=palettes[key];return {light:{paper,ink,accent},dark:{...d}}};
const isHex=(s)=>/^#[\da-f]{6}$/i.test(s);
function lum(hex){
 if(!isHex(hex)) throw new TypeError("Invalid color");
 const c=hex.slice(1).match(/../g).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
 return c[0]*.2126+c[1]*.7152+c[2]*.0722
}
export function ratio(a,b){const u=lum(a),v=lum(b);return (Math.max(u,v)+.05)/(Math.min(u,v)+.05)}
export function contrastSummary(a,b){
 const value=ratio(a,b);
 return value.toFixed(2)+":1 · "+(value>=4.5?"Passes AA for normal text":value>=3?"Passes AA for large text only":"Below AA for normal and large text");
}
export function typeScale(base,factor){
 const n=Number(base),r=Number(factor);
 if(!(n>0)||!(r>=1)||!Number.isFinite(n)||!Number.isFinite(r))throw new TypeError("Invalid type scale");
 return Array.from({length:4},(_,i)=>Math.round(n*r**i));
}
export const buttonText=(bg)=>ratio(bg,"#ffffff")>=ratio(bg,"#000000")?"#ffffff":"#000000";
export function tile(key,ink,size,strength,paper){
 if(!patterns[key]||!isHex(ink)||!(Number(size)>0)||!(Number(strength)>=0&&Number(strength)<=100)||paper&&!isHex(paper))throw new TypeError("Invalid pattern settings");
 const [,n,shape]=patterns[key], px=Math.max(1,Math.round(n*size/100));
 return '<svg xmlns="http://www.w3.org/2000/svg" width="'+px+'" height="'+px+'" viewBox="0 0 '+n+' '+n+'">'+(paper?'<rect width="100%" height="100%" fill="'+paper+'"/>':'')+'<g color="'+ink+'" fill="none" stroke="currentColor" opacity="'+strength/100+'">'+shape+'</g></svg>';
}
export const image=(...args)=>args[0]==="none"?"none":'url("data:image/svg+xml,'+encodeURIComponent(tile(...args))+'")';
export const parts={
 button:'<button class="demo-button" type="button">Explore notes</button>',
 card:'<article class="demo-card"><strong>A field note</strong><p>Keep that small idea you don’t want to lose.</p></article>',
 single:'<section class="demo-card"><h3>One featured panel</h3><p>A key idea with enough room to make it clear.</p></section>',
 pair:'<div class="ui-block-grid"><article class="demo-card"><h3>First panel</h3><p>A short proposal.</p></article><article class="demo-card"><h3>Second panel</h3><p>A second idea for comparison.</p></article></div>',
 split:'<section class="ui-split"><div><h3>Text and visual</h3><p>An explanation next to a graphic.</p></div><div class="ui-art" aria-hidden="true"></div></section>',
 field:'<div class="demo-field"><label for="ui-tools-email">Email address</label><input id="ui-tools-email" type="email" placeholder="name@example.com"></div>'
};
export function sheet(s){
 const blocks=[];
 const roles=s.fontRoles??{};
 for(const url of new Set(roles.fontCssUrls??[])){
   // Export only the exact Google Fonts CSS endpoint. CSS quoting prevents code injection.
   if(typeof url==="string"&&/^https:\/\/fonts\.googleapis\.com\/css2\?[a-z0-9%&=+:;@.,_-]+$/i.test(url))blocks.push('@import url('+JSON.stringify(url)+');');
 }
 const bundled=bundledFontCSS(roles.fontBundled,{absolute:true});if(bundled)blocks.push(bundled);
 const stack=(value,fallback)=>typeof value==="string"&&/^[\p{L}\p{N} ,'"_-]+$/u.test(value)?value:fallback;
 const base=fonts[s.font]??fonts.editorial, body=stack(roles.fontBody,base), heading=stack(roles.fontHeading,base), inline=stack(roles.fontInline,base);
 const padding=s.gutter??32, spacing=s.spacing??16, frame=({fluid:"100%",contained:"960px",narrow:"680px"})[s.frame]??"100%", align=s.align==="center"?"center":"left";
 blocks.push("/* UI Tools · Add data-theme=\"dark\" to the container for dark mode. */");
 for(const theme of ["light","dark"]){
  const c=s.colors[theme];
  blocks.push((theme==="light"?':root, [data-theme="light"]':'[data-theme="dark"]')+' {\n  --paper: '+c.paper+';\n  --ink: '+c.ink+';\n  --surface: '+(c.surface??c.paper)+';\n  --accent: '+c.accent+';\n  --button-text: '+buttonText(c.accent)+';\n  --tile-ink: '+(c["tile-ink"]??"color-mix(in srgb, var(--ink) 48%, var(--paper))")+';\n  --ui-pattern: '+image(s.pattern,c["tile-ink"]??c.ink,s.size,s.strength)+';\n}');
 }
 blocks.push('.ui-page {\n  min-height: 100vh;\n  background: var(--paper) var(--ui-pattern) repeat;\n  color: var(--ink);\n  font: '+s.body+'px/'+((s.leading??150)/100)+' '+body+';\n}\n.ui-panel { background: var(--surface); padding: 1rem; }\n.ui-page h1 { font-size: '+s.heading+'px; line-height: 1.05; letter-spacing: '+((s.tracking??-4)/100)+'em; font-weight: '+(s.weight??600)+'; }\n.demo-button, .demo-card, .demo-field input { border: 1px solid currentColor; border-radius: var(--radius, '+s.radius+'px); padding: .55em .8em; font: inherit; }\n.demo-button { background: var(--accent); color: var(--button-text); border-color: var(--accent); }\n.demo-card p { margin: .25em 0; }\n.demo-field label { display: block; }\n.demo-field input { color: inherit; background: transparent; max-width: 100%; }');
 blocks.push('.demo-card { background: var(--surface, var(--paper)); }\n.ui-block-grid, .ui-split { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(100%,12rem),1fr)); gap:.75rem; }\n.ui-art { min-height:6rem; border-radius:var(--radius, .6rem); background:repeating-linear-gradient(135deg,var(--accent) 0 2px,var(--surface,var(--paper)) 2px 15px); }');
 blocks.push('.ui-page, .ui-page * { box-sizing: border-box; }\n.ui-page { padding: min('+padding+'px,5vw); }\n.ui-panel { max-width: '+frame+'; margin-inline:auto; color:var(--ink); border-radius:12px; text-align:'+align+'; }\n.ui-page :is(h1,h2,h3) { font-family: '+heading+'; }\n.demo-inline,.demo-kicker,.demo-nav span { font-family:'+inline+'; }\n.demo-copy { max-width: '+s.width+'ch; margin-inline:'+(align==="center"?"auto":"0")+'; }\n.ui-block-grid,.ui-split,.demo-builtins,.canvas-components { gap:'+spacing+'px; }\n.demo-builtins,.canvas-components { display:grid; margin-block:1em; }\n.demo-nav { display:flex; justify-content:space-between; gap:.65em; flex-wrap:wrap; border-bottom:1px solid currentColor; padding-block:.5em; }\n.demo-inline { border:1px solid currentColor; border-radius:.3em; padding:.05em .25em; }\n.demo-field input { width:min(100%,24ch); }');
 blocks.push(`.ui-page { container-type:inline-size; }
.ui-panel { padding:0; border:1px solid currentColor;overflow:hidden }
.demo-nav { padding:.65em 1em; align-items:center; font-size:.78em }
.demo-body { padding:clamp(18px,4cqi,42px);overflow-wrap:anywhere }
.demo-body h1 {margin:.25em 0;font-size:clamp(1.4em,7cqi,${s.heading}px)}
.demo-builtins .ui-art{overflow:hidden;position:relative;min-height:clamp(106px,17cqi,190px);background:var(--paper);--ce-paper:var(--paper);--ce-accent:var(--accent);--ce-ink:var(--ink);--ce-pattern:var(--tile-ink);--ce-surface:var(--surface)}
.demo-builtins .ui-art svg{position:absolute;inset:0;width:100%;height:100%}
.demo-builtins .ui-split>div:first-child{align-self:center}
.demo-intro .demo-kicker{font-size:.72em;letter-spacing:.13em;font-weight:600;color:var(--ink);margin:0}
.demo-nav strong{font-size:1.3em;letter-spacing:-.03em}
`);
 if(s.motion!=="still") blocks.push(motionCSS(s.motion,s.speed));
 const layout=layoutCSS(s);if(layout)blocks.push(layout);
 return blocks.join('\n\n');
}
