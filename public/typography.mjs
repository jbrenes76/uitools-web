// UI Tools typography studio. Catalog metadata is a compact snapshot of the
// public Google Fonts directory plus a small separate set of open web fonts.
import {OPEN_TYPEFACES, bundledFontCSS} from "./open-typefaces.mjs";
const catalogs=new URL("./fonts-catalog.json",import.meta.url);
const CATEGORIES=["Sans Serif","Serif","Display","Handwriting","Monospace"];
const SCRIPT_NAMES=["Latin","Extended Latin","Cyrillic","Greek","Arabic","Hebrew","Devanagari","Japanese","Korean","Simplified Chinese","Traditional Chinese","Vietnamese","Thai","Bengali"];
const ROLES=[["head","Heading"],["body","Body"],["inline","Inline"]];
const FALLBACKS=["system-ui, sans-serif","Georgia, 'Times New Roman', serif","system-ui, sans-serif","cursive","ui-monospace, Consolas, monospace"];
const SYSTEM=[
 {name:"System Sans",stack:FALLBACKS[0],category:0,system:true},
 {name:"Georgia",stack:FALLBACKS[1],category:1,system:true},
 {name:"System Mono",stack:FALLBACKS[4],category:4,system:true},
];
const SAME={name:"Same as body",same:true,system:true};
const STARTER=[
 ["Inter",0,"100..900","100..900",3],["DM Sans",0,"100..1000","100..1000",3],
 ["Source Sans 3",0,"200..900","200..900",3],["Source Serif 4",1,"200..900","200..900",3],
 ["Playfair Display",1,"400..900","400..900",3],["IBM Plex Mono",4,"100;200;300;400;500;600;700","100;200;300;400;500;600;700",3],
 ["Manrope",0,"200..800","",3],["Lora",1,"400..700","400..700",3],
 ["Figtree",0,"300..900","300..900",3],["JetBrains Mono",4,"100..800","100..800",3],
 ["Noto Sans",0,"100..900","100..900",3],["Merriweather",1,"300..900","300..900",3],
];
const FEATURED=new Map(STARTER.map(([name],i)=>[name,i]));
const PAIRS=[
 ["Editorial & clear","Playfair Display","Source Sans 3","Same as body","A contrasting serif headline and calm humanist body. Good for essays and portfolios."],
 ["Quiet newsroom","Source Serif 4","Source Sans 3","Same as body","Two companion designs with a consistent tone. A good starting point for articles."],
 ["Modern product","Manrope","Inter","Same as body","Subtle contrast between a geometric heading and a neutral, highly legible body."],
 ["Technical notes","DM Sans","Inter","IBM Plex Mono","Keep code, numbers or small labels visually distinct with a monospaced third role."],
 ["One family, three roles","Inter","Inter","Same as body","Try a different weight and size for each level."],
 ["Field journal","Lora","Figtree","Same as body","A warm serif and an open sans for field notes and travel writing."],
 ["Developer handbook","Manrope","Source Sans 3","JetBrains Mono","A compact headline paired with readable text and distinct code samples."],
 ["Book club","Merriweather","Lora","Same as body","A strong headline and a softer serif for long reads."],
 ["Local edition","Georgia","System Sans","System Mono","A classic hierarchy using only fonts on this device."],
];
const STYLE=`
.tt-root{padding-bottom:.25rem}.tt-root .tt-tabs{display:flex;gap:4px;flex-wrap:wrap;margin:0 0 .65rem}
.tt-root .tt-tabs button{min-height:34px;padding:.28rem .48rem;font-size:.77rem}
.tt-root .tt-layout{display:grid;gap:.6rem;min-width:0}
.tt-root .tt-stack{display:grid;gap:.35rem;padding:.65rem;border:1px solid var(--line,#d9d0c3);border-radius:8px}
.tt-root .tt-role{display:grid;grid-template-columns:4.25rem minmax(0,1fr);gap:.4rem;align-items:baseline;font-size:.82rem}
.tt-root .tt-role strong{overflow-wrap:anywhere}.tt-root .tt-controls{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,8rem),1fr));gap:.5rem}
.tt-root label{display:block;font-size:.83rem;font-weight:700}.tt-root input,.tt-root select{display:block;width:100%;margin-top:.22rem;border-radius:7px;border:1px solid var(--line,#d9d0c3);background:var(--sheet,#fffdf8);padding:.35rem .45rem;color:var(--text,#251e18);font:inherit;font-weight:400;min-height:37px}
.tt-root .tt-results{display:grid;gap:3px;max-height:15rem;overflow:auto;border:1px solid var(--line,#d9d0c3);border-radius:8px;padding:.24rem}
.tt-root .tt-font{display:flex;justify-content:space-between;align-items:baseline;gap:.32rem;width:100%;padding:.24rem .4rem;min-height:34px;text-align:left;overflow-wrap:anywhere;font-size:.85rem}
.tt-root .tt-font small{font-size:.68rem;font-weight:500;white-space:nowrap}
.tt-root .tt-results-empty{padding:.45rem;margin:0;font-size:.82rem;color:var(--muted,#66574b)}
.tt-root .tt-pair{border:1px solid var(--line,#d9d0c3);border-radius:8px;padding:.58rem}
.tt-root .tt-pair strong{font-size:.93rem}.tt-root .tt-pair p,.tt-root .tt-help,.tt-root .tt-status{margin:.25rem 0;font-size:.8rem;color:var(--muted,#66574b);overflow-wrap:anywhere}
.tt-root .tt-pair button,.tt-root .tt-actions button,.tt-root .tt-more{font-size:.76rem;min-height:34px;padding:.29rem .55rem}
.tt-root .tt-actions{display:flex;flex-wrap:wrap;gap:.36rem}.tt-root .tt-primary{background:var(--text,#251e18);color:white}
.tt-root .tt-guide{padding-inline-start:1.2rem;font-size:.85rem;margin:.2rem 0}
.tt-root .tt-guide li{padding-block:.25rem}.tt-root .tt-status{min-height:1.2em}
.tt-root .tt-specimen{width:100%;height:180px;border:1px solid var(--line,#d9d0c3);border-radius:8px;background:var(--sheet,#fffdf8)}.tt-root .tt-specimen[hidden]{display:none}.tt-root .tt-source{font-size:.77rem}.tt-root p{line-height:1.45}
`;
let catalogPromise;
let mountCount=0;
function rowsToEntries(rows){return rows.map(([name,category,regular,italic,coverage])=>({name,category,regular,italic,coverage}));}
export function normalizeText(value){
 return String(value??"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
}
export function matchFonts(entries,{query="",category="",script=""}={}){
 const q=normalizeText(query);
 return entries.filter(x=>(!q||normalizeText(x.name).includes(q))
  &&(category===""||(!x.same&&x.category===Number(category)))
  &&(script===""||(!x.system&&Boolean(x.coverage&(1<<Number(script))))));
}
async function loadCatalog(){
 if(!catalogPromise)catalogPromise=fetch(catalogs).then(r=>{
  if(!r.ok)throw new Error("Catalog unavailable");
  return r.json();
 }).then(x=>{
  if(!Array.isArray(x.families)||x.families.length<1000)throw new Error("Incomplete catalog");
  return rowsToEntries(x.families);
 });
 return catalogPromise;
}
function googleFamily(entry){
 const {name,regular,italic}=entry;
 const base=encodeURIComponent(name).replace(/%20/g,"+");
 if(!regular&&!italic||regular==="400"&&!italic)return base;
 if(!italic)return base+":wght@"+regular;
 const weights=(value,flag)=>value?value.split(";").map(w=>flag+","+w):[];
 return base+":ital,wght@"+[...weights(regular,0),...weights(italic,1)].join(";");
}
/** Return one CSS2 request URL for the selected families (no network request). */
export function cssUrlsFor(entries){
 const unique=[...new Map(entries.filter(f=>f&&!f.system&&!f.same&&!f.bundled).map(f=>[f.name,f])).values()];
 if(!unique.length)return [];
 return ["https://fonts.googleapis.com/css2?"+unique.map(f=>"family="+googleFamily(f)).join("&")+"&display=swap"];
}
function stackFor(font){
 return font.stack??JSON.stringify(font.name)+", "+(FALLBACKS[font.category]??FALLBACKS[0]);
}
function resolved(picks){
 const inline=picks.inline.same?picks.body:picks.inline;
 const entries=[picks.head,picks.body,inline];
 return {fontHeading:stackFor(picks.head),fontBody:stackFor(picks.body),fontInline:stackFor(inline),
  fontCssUrls:cssUrlsFor(entries),fontBundled:[...new Set(entries.map(f=>f.bundled).filter(Boolean))]};
}
// The two surfaces share catalog metadata, pairing recipes and the export logic.
export {CATEGORIES, SCRIPT_NAMES, ROLES, SYSTEM, SAME, PAIRS, stackFor, resolved};
export async function fontLibrary(){
 try {return {entries:[...SYSTEM,...await loadCatalog(),...OPEN_TYPEFACES],complete:true};}
 catch {return {entries:[...SYSTEM,...rowsToEntries(STARTER),...OPEN_TYPEFACES],complete:false};}
}
const build=(doc,tag,text,classes)=>{
 const n=doc.createElement(tag);if(text!=null)n.textContent=text;if(classes)n.className=classes;return n;
};
function option(doc,label,value){
 const o=build(doc,"option",label);o.value=value;return o;
}
export function initTypography({container,onChange,scalePanel}){
 if(!container||typeof onChange!=="function")throw new TypeError("Typography needs a container and onChange callback");
 const doc=container.ownerDocument;
 const node=(tag,text,classes)=>build(doc,tag,text,classes);
 const button=(text,classes)=>Object.assign(node("button",text,classes),{type:"button"});
 const defaults=()=>({head:SYSTEM[1],body:SYSTEM[1],inline:SAME});
 const mountId=++mountCount;
 let role="head", staged=defaults(), active=defaults(), link=null, pendingLink=null, browserFontURL="", needsRetry=false;
 let families=[...rowsToEntries(STARTER),...OPEN_TYPEFACES], count=18, requested=false;
 let sourceState="Starter and system fonts are ready.";
 let tabName="search";
 const root=node("div",null,"tt-root");
 const style=node("style",STYLE);root.append(style);
 const bundledStyle=node("style");doc.head.append(bundledStyle);
 const tabs=node("div",null,"tt-tabs");tabs.setAttribute("role","group");tabs.setAttribute("aria-label","Typography options");root.append(tabs);
 const panels={};
 const names=[["search","Font search"],["pair","Pairings"],...(scalePanel?[["scale","Type scale"]]:[]),["guide","Guide"]];
 const tabButtons={};
 for(const [key,name] of names){
  const b=button(name);b.setAttribute("aria-controls","tt-panel-"+mountId+"-"+key);
  b.addEventListener("click",()=>setTab(key));tabs.append(b);tabButtons[key]=b;
  const region=node("div",null,"tt-layout");region.id="tt-panel-"+mountId+"-"+key;panels[key]=region;
 }
 for(const [key] of names)root.append(panels[key]);
 if(scalePanel)panels.scale.append(scalePanel);
 const status=node("p","No Google Fonts are loaded yet.","tt-status");status.setAttribute("role","status");root.append(status);
 const label=(text,input)=>{const n=node("label",text);n.append(input);return n};
 const rolePicker=node("select");for(const [key,name] of ROLES)rolePicker.append(option(doc,name,key));
 rolePicker.value=role;rolePicker.addEventListener("change",()=>{role=rolePicker.value;count=18;renderResults()});
 const search=node("input");search.type="search";search.placeholder="e.g. Inter or Lora";search.autocomplete="off";
 const cat=node("select");cat.append(option(doc,"Any category",""));CATEGORIES.forEach((name,i)=>cat.append(option(doc,name,String(i))));
 const script=node("select");script.append(option(doc,"Any writing system",""));SCRIPT_NAMES.forEach((name,i)=>script.append(option(doc,name,String(i))));
 const filters=node("div",null,"tt-controls");filters.append(label("Assign to",rolePicker),label("Search fonts",search),label("Category",cat),label("Writing system",script));
 const countLabel=node("p",sourceState,"tt-help");countLabel.setAttribute("aria-live","polite");
 const results=node("div",null,"tt-results");results.setAttribute("role","group");results.setAttribute("aria-label","Matching fonts");
 const more=button("Show more fonts","tt-more");
 const stack=node("div",null,"tt-stack");
 const actions=node("div",null,"tt-actions");
 const apply=button("Apply to page","tt-primary");
 const clear=button("Use system defaults");
 const inspect=button("Preview font pairing");
 const specimen=node("iframe",null,"tt-specimen");
 specimen.title="Independent preview of selected fonts";specimen.setAttribute("sandbox","allow-same-origin");specimen.hidden=true;
 actions.append(apply,inspect,clear);
 const foot=node("p","The font preview is separate from the sample page. Font files are requested only when you preview or apply a font; fallback fonts remain available.","tt-help");
 const linkNote=node("a","View Google Fonts and licenses","tt-source");linkNote.href="https://fonts.google.com/";linkNote.target="_blank";linkNote.rel="noopener noreferrer";
 panels.search.append(filters,countLabel,results,more,stack,actions,specimen,foot,linkNote);
 function beginnings(){
  if(requested)return;
  requested=true;sourceState="Loading the Google Fonts catalog…";renderResults();
  loadCatalog().then(full=>{
   families=[...full,...OPEN_TYPEFACES];sourceState=full.length.toLocaleString("en-US")+" Google Fonts families + "+OPEN_TYPEFACES.length+" more open families";renderResults();
  }).catch(()=>{
   sourceState="Full catalog unavailable. Starter and system fonts are still available.";renderResults();
  });
 }
 function list(){
  const entries=[...(role==="inline"?[SAME]:[]),...SYSTEM,...families];
  const found=matchFonts(entries,{query:search.value,category:cat.value,script:script.value});
  if(search.value.trim()){
   const q=normalizeText(search.value);
   return found.sort((a,b)=>Number(normalizeText(b.name)===q)-Number(normalizeText(a.name)===q)
    ||Number(normalizeText(b.name).startsWith(q))-Number(normalizeText(a.name).startsWith(q))
    ||a.name.localeCompare(b.name,"en"));
  }
  return found.sort((a,b)=>Number(Boolean(b.same))-Number(Boolean(a.same))
   ||Number(Boolean(b.system))-Number(Boolean(a.system))
   ||(FEATURED.get(a.name)??999)-(FEATURED.get(b.name)??999)||a.name.localeCompare(b.name,"en"));
 }
 function renderResults(){
  const found=list();results.replaceChildren();
  for(const f of found.slice(0,count)){
   const b=button(f.name,"tt-font");
   b.setAttribute("aria-pressed",String(staged[role].name===f.name));
   const description=f.same?"Inherit":f.system?"Local":f.bundled?"Open library":CATEGORIES[f.category];
   b.append(node("small",description));
   b.addEventListener("click",()=>{
    staged[role]=f;renderPicks();
    for(const x of results.children)x.setAttribute("aria-pressed",String(x===b));
    status.textContent=f.name+" selected for "+ROLES.find(([key])=>key===role)[1].toLowerCase()+". Apply to update the page.";
   });
   results.append(b);
  }
  if(!found.length)results.append(node("p","No matching fonts. Try a different search or filter.","tt-results-empty"));
  more.hidden=found.length<=count;
  countLabel.textContent=sourceState+(found.length?" · Showing "+Math.min(count,found.length)+" of "+found.length+" matches":"");
 }
 function renderPicks(){
  specimen.hidden=true;specimen.removeAttribute("srcdoc");
  const pending=ROLES.some(([key])=>staged[key].name!==active[key].name);
  stack.replaceChildren(node("strong",pending?"Selected, not yet applied":"Current page fonts"));
  for(const [key,caption] of ROLES){
   const line=node("div",null,"tt-role");line.append(node("span",caption),node("strong",staged[key].name));stack.append(line);
  }
  apply.textContent=!pending&&needsRetry?"Retry font download":"Apply to page";
  apply.disabled=!pending&&!needsRetry;
 }
 function setTab(key){
  tabName=key;for(const [x] of names){panels[x].hidden=x!==key;tabButtons[x].setAttribute("aria-pressed",String(x===key))}
  if(key==="search")beginnings();
 }
 for(const control of [search,cat,script])control.addEventListener(control===search?"input":"change",()=>{count=18;beginnings();renderResults()});
 more.addEventListener("click",()=>{count+=18;renderResults()});
 function syncFontLink(url){
  if(browserFontURL===url)return;
  browserFontURL=url;
  if(pendingLink){pendingLink.remove();pendingLink=null;}
  if(!url){if(link){link.remove();link=null;}return;}
  if(link?.href===url)return;
  const next=node("link");next.rel="stylesheet";next.href=url;pendingLink=next;
  next.addEventListener("load",()=>{
   if(pendingLink!==next)return;
   if(link)link.remove();
   link=next;pendingLink=null;
  });
  next.addEventListener("error",()=>{
   if(pendingLink!==next)return;
   pendingLink=null;browserFontURL="";needsRetry=true;next.remove();renderPicks();
   status.textContent="Google Fonts could not load. The page will use local fallbacks where needed.";
  });
  doc.head.append(next);
 }
 function showSpecimen(){
  const props=resolved(staged);
  const safeStack=(value)=>/^[\p{L}\p{N} ,'"_-]+$/u.test(value)?value:"system-ui, sans-serif";
  const url=props.fontCssUrls[0]??"";
  const styleLink=/^https:\/\/fonts\.googleapis\.com\/css2\?[a-z0-9%&=+:;@.,_-]+$/i.test(url)?'<link rel="stylesheet" href="'+url.replaceAll("&","&amp;")+'">':"";
  specimen.srcdoc='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'+styleLink+'<style>'+bundledFontCSS(props.fontBundled)+'\nbody{margin:.75rem;color:#251e18;background:#fffdf8;font:15px/1.45 '+safeStack(props.fontBody)+'}h1{margin:.3rem 0;font:650 1.65rem/1.08 '+safeStack(props.fontHeading)+'}p{margin:.4rem 0}.inline{font-family:'+safeStack(props.fontInline)+';border:1px solid #d9d0c3;border-radius:4px;padding:.1em .3em}</style></head><body><h1>Good ideas need room.</h1><p>A short paragraph shows the rhythm of this pairing. Try reading it at a normal pace.</p><p><span class="inline">Inline label · 123</span></p></body></html>';
  specimen.hidden=false;status.textContent="Previewing the staged fonts here. The sample page is unchanged.";
 }
 inspect.addEventListener("click",showSpecimen);
 function commit(){
  active={...staged};needsRetry=false;const props=resolved(active);
  status.textContent="Applied to the sample page.";
  syncFontLink(props.fontCssUrls[0]??"");bundledStyle.textContent=bundledFontCSS(props.fontBundled);onChange(props);renderPicks();
 }
 apply.addEventListener("click",commit);
 clear.addEventListener("click",()=>{staged=defaults();commit();renderResults()});
 panels.pair.append(node("p","Choose a starting point. A pairing only stages the fonts; nothing changes on the page until you apply it.","tt-help"));
 for(const [name,head,body,inline,tip] of PAIRS){
  const card=node("div",null,"tt-pair");
  card.append(node("strong",name),node("p",head+" + "+body+(inline===SAME.name?"":" + "+inline)),node("p",tip));
  const pick=button("Stage this pairing");
  pick.addEventListener("click",()=>{
   const local=[SAME,...SYSTEM,...families,...rowsToEntries(STARTER)];
   const find=n=>local.find(f=>f.name===n);
   staged={head:find(head),body:find(body),inline:find(inline)};search.value="";cat.value="";script.value="";role="head";rolePicker.value=role;count=18;
   setTab("search");renderPicks();renderResults();if(apply.disabled)rolePicker.focus();else apply.focus();
   status.textContent=name+" staged. Apply it to see the combination on the page.";
  });
  card.append(pick);panels.pair.append(card);
 }
 const guide=node("ol",null,"tt-guide");
 for(const t of [
  "Choose the body first. It must be comfortable for paragraphs at the smallest phone size you expect to support.",
  "Start with one or two families. Establish hierarchy with size, weight and spacing before adding a third family.",
  "Contrast with intent. A strong serif heading can pair with a plain sans body; two very similar voices can look accidental.",
  "Use the inline role for short labels, technical terms, or code. Keep it simple for long passages.",
  "Check a real sample in both color themes. Try accented words, numbers and any other writing systems your audience uses.",
  "Choose only the families the design needs. Google Fonts requests are lazy here; review each family’s license for reuse."
 ])guide.append(node("li",t));
 panels.guide.append(guide);container.append(root);
 renderPicks();renderResults();
 // The catalog is local and lightweight; loading it on first Typography initialization
 // does not load Google-hosted stylesheets or make third-party requests.
 setTab(tabName);
 return {
  getActive(){return {...active}},
  applySelection(picks,key="head"){
   const available = new Map([...rowsToEntries(STARTER),...families,...SYSTEM].map(f=>[f.name,f]));
   const selected = {};
   for(const [k] of ROLES){
    const name=picks[k]?.name;
    selected[k]=k==="inline"&&name===SAME.name?SAME:available.get(name);
    if(!selected[k])throw new TypeError("Unknown font selection");
   }
   staged=selected;role=ROLES.some(([k])=>k===key)?key:"head";rolePicker.value=role;
   search.value="";cat.value="";script.value="";count=18;
   setTab("search");commit();renderResults();
  },
  reset({notify=false}={}){
   staged=defaults();active=defaults();needsRetry=false;role="head";rolePicker.value=role;search.value="";cat.value="";script.value="";count=18;
   syncFontLink("");bundledStyle.textContent="";specimen.hidden=true;specimen.removeAttribute("srcdoc");status.textContent="System fonts restored.";renderResults();renderPicks();
   if(notify)onChange(resolved(active));
  },
  destroy(){if(pendingLink)pendingLink.remove();if(link)link.remove();bundledStyle.remove();root.remove()},
 };
}
