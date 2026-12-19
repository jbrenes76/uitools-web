// The gallery diagrams and the real page are generated from these same grids.
// i intro, v visual, a/b cards, t text feature, f form, x user's inserted blocks.
const story="Editorial", launch="Landing pages", portfolio="Portfolios", work="Dashboards";
function layout(id,name,category,rows,guide,frame="contained",width=58,gutter=28,spacing=20,align="left"){
 const grid=rows.split("/");
 return {id,name,category,grid,guide,settings:{layoutId:id,frame,width,gutter,spacing,align}};
}
export const layoutPresets=[
 layout("split","Split hero",launch,"iv/ab/tt/ff/xx","Lead with a headline and a visual of equal weight. Use the two cards for supporting points.","fluid",46,36,26),
 layout("journal","Journal",story,"ii/vv/tt/ab/ff/xx","Keep a single reading column. A wide illustration separates the introduction from the story.","narrow",58,24,24),
 layout("bento","Bento grid",work,"iiv/iiv/abt/ffx","Use one large introduction and three smaller modules for quick comparisons.","fluid",54,24,16),
 layout("showcase","Gallery wall",portfolio,"vvv/iii/atb/fff/xxx","Put the work first. Use a wide cover image, then introduce the collection.","fluid",62,28,24,"center"),
 layout("margin","Margin notes",story,"iia/iib/vvt/fff/xxx","Keep related links in a right rail beside the article. The illustration shares a row with its caption.","contained",54,30,20),
 layout("center","Centered pitch",launch,"ii/ab/tv/ff/xx","Make a single promise above two benefits. Place a supporting detail next to a visual example.","contained",56,42,28,"center"),
 layout("poster","Poster",portfolio,"vi/va/vb/tt/ff/xx","Let a tall artwork anchor the left side. Pair it with a short introduction and project notes.","fluid",44,32,22),
 layout("focus","Focus panel",work,"iii/vva/vvb/ttt/ffx","Give the primary chart two thirds of the grid. Reserve the side rail for summary metrics.","contained",65,20,16),
 layout("column","Single column",story,"i/t/v/a/b/f/x","Read straight down with no changes in column width. Use this for personal essays or newsletters.","narrow",62,32,20),
 layout("signup","Early signup",launch,"ii/ff/xx/vt/ab","Place the form and action directly under the introduction. Explain the offer below.","contained",54,44,24,"center"),
 layout("spread","Book spread",portfolio,"vi/ta/tb/ff/xx","Pair the cover with the title, then let the description run beside two project details.","contained",48,24,22),
 layout("digest","Daily digest",work,"ii/ab/vt/fx","Place two equal status cards above a detail row. Compact spacing keeps actions close to their labels.","fluid",64,16,14),
 layout("feature","Cover feature",story,"vv/ii/ta/tb/ff/xx","Open with an image and headline. Give the main story and its supporting notes parallel columns.","contained",60,30,26),
 layout("product","Product tour",launch,"iiv/iiv/abv/ttt/fff/xxx","Keep the product in view beside the pitch and two benefits. Add details beneath the tour.","fluid",56,38,24),
 layout("case","Case study",portfolio,"ii/tv/ab/ff/xx","Introduce the problem, pair an explanation with the solution, then summarize two outcomes.","contained",62,30,28),
 layout("overview","Overview",work,"iii/avb/ttt/fff/xxx","Center a graphic between two comparable summaries and leave room for analysis below.","fluid",62,18,16),
 layout("rail","Left sidebar",story,"aii/bii/tvv/fff/xxx","Put context in a left rail and keep the title and media in the wider reading column.","contained",56,28,20),
 layout("banner","Wide banner",launch,"ii/vv/ab/tt/ff/xx","Follow the headline with a full-width banner. Two cards then offer different ways to get started.","fluid",64,36,26,"center"),
 layout("folio","Compact folio",portfolio,"iv/tv/ab/fx","Introduce the artist beside a vertical piece. Keep the form and next step together.","contained",48,24,18),
 layout("metrics","Metrics row",work,"iii/tab/vvv/ffx","Use a summary and two metrics as a compact row, with space below for a wider chart.","fluid",66,16,12),
 layout("dispatch","Dispatch",story,"ii/tt/ab/vv/ff/xx","Start with the story, follow it with two highlights and close with a panoramic visual.","narrow",55,26,20),
 layout("offer","Offer and action",launch,"if/ix/vv/tt/ab","Keep the signup form and action next to the pitch, before the supporting proof.","contained",42,34,22),
 layout("exhibit","Exhibition",portfolio,"vvi/vvt/aaa/bbb/fff/xxx","Give the artwork two columns and keep the commentary in a narrower right column.","fluid",40,24,24),
 layout("workspace","Workspace",work,"iiv/tav/tbv/ffx","Set aside a tall visual panel alongside the main workspace and its supporting details.","fluid",60,18,16)
];
const slots={i:"intro",v:"visual",a:"first",b:"second",t:"feature",f:"form",x:"blocks"};
const selectors={
 i:".demo-intro",v:".demo-builtins > .ui-split > .ui-art",
 a:".demo-builtins > .ui-block-grid > :first-child",b:".demo-builtins > .ui-block-grid > :nth-child(2)",
 t:".demo-builtins > .ui-split > :first-child",f:".demo-builtins > .demo-field",x:".canvas-components"
};
const areas=rows=>rows.map(row=>'"'+[...row].map(ch=>slots[ch]).join(" ")+'"').join("\n    ");
const pixels=(value,fallback)=>Number.isFinite(value)?Math.max(0,Math.min(value,128)):fallback;
export function layoutCSS(state,scope=".ui-page"){
 const preset=layoutPresets.find(item=>item.id===state.layoutId);
 if(!preset)return "";
 const {grid}=preset,cols=grid[0].length, gap=pixels(state.spacing,20), size=pixels(state.heading,54);
 const body=scope+" .demo-body";
 const mapping=Object.entries(selectors).map(([key,selector])=>body+" > "+selector+" { grid-area: "+slots[key]+"; min-width: 0; }");
 // Keep the intro first on phones, and every inserted control after the signup form.
 const phone=[...new Set("i"+grid.join("").replace(/[fx]/g,"")+"fx")];
 const tablet=cols===3?["ii","vv","ab","tt","ff","xx"]:phone;
 function rules(rows){
  return 'grid-template-columns: repeat('+rows[0].length+', minmax(0, 1fr));\n    grid-template-areas: '+areas(rows)+';';
 }
 return [
  '/* '+preset.name+' */',
  scope+' .demo { container: composition / inline-size; overflow-wrap: anywhere; padding: 0; border: 1px solid currentColor; }',
  scope+' .demo-nav { font-size:.78em; padding:.65rem .9rem; align-items: center; }',
  scope+' .demo-kicker { font-size:.65em; font-weight:700; letter-spacing:.1em; }',
  body+' > .demo-builtins h3 { margin-block: .2em; font-size: 1.05em; line-height:1.25; }',
  body+' > .demo-builtins .demo-field label { font-size: .85em; }',
  body+' { display: grid; gap: '+gap+'px; padding: clamp(14px, 4cqi, 40px); '+rules(phone)+' }',
  body+' > .demo-builtins, '+body+' > .demo-builtins > :is(.ui-split, .ui-block-grid) { display: contents; }',
  ...mapping,
  body+' > .demo-intro { container-type: inline-size; align-self: center; }',
  body+' > .demo-intro :is(h1,h2) { font-size: clamp(1.35em, 10cqi, '+size+'px); line-height: 1.06; margin-block: .22em; }',
  body+' > .demo-intro p, '+body+' > .canvas-components { margin-block: 0; }',
  body+' > .canvas-components:empty { display:none; }',
  body+' > .demo-builtins > .ui-split > .ui-art { min-height: clamp(96px, 20cqi, 230px); background: radial-gradient(circle at 56% 26%,var(--accent) 0 6%, transparent 6.3%),linear-gradient(145deg, transparent 61%,var(--accent) 61.2%),linear-gradient(35deg,color-mix(in srgb,var(--ink) 72%,var(--accent)) 0 31%, transparent 31.2%), color-mix(in srgb,var(--surface) 80%,var(--accent)); }',
  body+' > .demo-builtins > .ui-split > :first-child { align-self:center; }',
  body+' > .demo-builtins > .demo-field { align-self:center; }',
  body+' > .demo-builtins > .demo-field input { max-width: 100%; }',
  body+' > .canvas-components { align-self:center; }',
  body+' > .canvas-components > .insert-row { flex-wrap: wrap; }',
  body+' > .canvas-components > .insert-row > div { min-width: min(100%, 10rem); }',
  cols===3?'@container composition (min-width: 600px) { '+body+' { '+rules(tablet)+' } }':'',
  '@container composition (min-width: '+(cols===3?820:600)+'px) { '+body+' { '+rules(grid)+' } }'
 ].filter(Boolean).join("\n");
}
