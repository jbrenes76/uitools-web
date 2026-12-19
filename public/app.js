import {art} from "./postcard.mjs";
import {layoutCSS} from "./layout-presets.mjs";
import {patterns,patternKeys,matchPatterns,categoryOf,categories,fonts,palettes,preset,buttonText,tile,image,parts,sheet,motions,motionNames,motionTiming,groups,contrastSummary,typeScale} from "./engine.mjs";
const get=(id)=>document.getElementById(id);
const defaults=()=>({pattern:"linen",size:100,strength:13,colors:preset("clay"),palette:"clay",theme:"light",font:"editorial",body:17,heading:54,leading:150,tracking:-4,weight:600,part:"button",radius:10,motion:"still",speed:250,width:62,frame:"fluid",gutter:32,spacing:16,align:"left",device:matchMedia("(max-width: 700px)").matches?"phone":"desktop",fontRoles:null});
let s=defaults();
const status=get("status"), manual=get("manual-copy"), component=get("component");
let inserted=[{kind:"button",id:0,radius:null}], nextId=1, sampleKind="";
const sample=get("part-sample");
const make=(parent,key,label,bg,live)=>{
 const n=document.createElement("button");n.type="button";n.dataset.choice=key;n.setAttribute("aria-pressed","false");
 const chip=document.createElement("span");chip.className=live?"pattern-chip":"color-chip";chip.setAttribute("aria-hidden","true");chip.style.backgroundImage=bg;
 n.append(chip,label);parent.append(n);return n;
};
const groupKeys=["none",...groups,...patternKeys.filter(k=>!groups.includes(k))];
get("pattern-total").textContent=patternKeys.length+" patterns in "+categories.length+" collections";
get("open-background-panel").querySelector(".bg-launch-sample").style.backgroundImage=image("tile-santo-domingo","#fff3dc",50,93);
for(const slot of ["a","b"]){
 const select=get("compare-"+slot);
 select.add(new Option("Solid","none"));
 for(const name of categories){
  const group=Object.assign(document.createElement("optgroup"),{label:name});
  for(const key of patternKeys.filter(k=>categoryOf(k)===name))group.append(new Option(patterns[key][0],key));
  select.append(group);
 }
 select.value=slot==="a"?"linen":"contour";
 select.addEventListener("change",drawPatternComparison);
}
get("compare-theme").addEventListener("change",drawPatternComparison);
get("compare-strength").addEventListener("input",drawPatternComparison);
for(const b of document.querySelectorAll("[data-apply-pattern]"))b.addEventListener("click",()=>{
 const selected=get("compare-"+b.dataset.applyPattern).value;
 s.pattern=selected;s.strength=Number(get("compare-strength").value);render();
 get("comparison-status").textContent=patterns[selected][0]+" applied to the live page.";
});
function drawPatternComparison(){
 const p=s.colors[get("compare-theme").value], strength=Number(get("compare-strength").value);
 get("compare-strength-value").textContent=strength+"%";
 for(const slot of ["a","b"]){
   const panel=get("compare-"+slot+"-preview"), key=get("compare-"+slot).value;
   panel.style.backgroundColor=p.paper;panel.style.backgroundImage=image(key,p["tile-ink"]??p.ink,s.size,strength);
   panel.style.setProperty("--sample-ink",p.ink);panel.style.setProperty("--sample-paper",p.paper);
 }
}
const normalize=(str)=>str.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const pageSize=15;let page=0;
function refreshCatalog(){
 const q=normalize(get("search").value), keys=matchPatterns(groupKeys,q);
 const start=page*pageSize;
 get("swatches").replaceChildren();
 for(const key of keys.slice(start,start+pageSize)){
  const b=make(get("swatches"),key,patterns[key][0],image(key,"#442a19",Math.min(100,3600/patterns[key][1]),62),true);
  b.setAttribute("aria-pressed",String(key===s.pattern));
  b.addEventListener("click",()=>{s.pattern=key;render()});
 }
 get("results").textContent=keys.length?(start+1)+"–"+Math.min(start+pageSize,keys.length)+" of "+keys.length:"No results";
 get("prev").disabled=page===0;get("next").disabled=start+pageSize>=keys.length;
}
get("search").addEventListener("input",()=>{page=0;refreshCatalog()});
get("prev").addEventListener("click",()=>{if(page>0){page--;refreshCatalog()}});
get("next").addEventListener("click",()=>{page++;refreshCatalog()});
const sizes={desktop:1120,tablet:768,phone:390};
const frameLimits={fluid:"100%",contained:"960px",narrow:"680px"};
const canvas=get("preview"), shell=get("preview-shell");
canvas.querySelector(".demo-builtins .ui-art").innerHTML=art;
let fitFrame=0;
function fitPreview(){
 if(fitFrame)cancelAnimationFrame(fitFrame);
 fitFrame=requestAnimationFrame(()=>{
   const width=sizes[s.device], actual=shell.clientWidth;
   if(!actual)return;
   const scale=Math.min(1,actual/width);
   canvas.style.transform="scale("+scale+")";
   shell.style.height=Math.ceil(canvas.offsetHeight*scale)+"px";
   const info=width+" px"+(scale<.995?" · displayed at "+Math.round(scale*100)+"%":" · actual size");
   if(get("device-readout").textContent!==info)get("device-readout").textContent=info;
 });
}
const resizePreview=new ResizeObserver(fitPreview);
resizePreview.observe(canvas);resizePreview.observe(shell);
for(const b of document.querySelectorAll("#composer [data-device]"))b.addEventListener("click",()=>{s.device=b.dataset.device;render()});
get("motion-choice").replaceChildren(...Object.entries(motionNames).map(([k,v])=>new Option(v,k)));
get("motion-choice").addEventListener("change",()=>{s.motion=get("motion-choice").value;render()});
for(const [key,[label,paper,ink,accent]] of Object.entries(palettes))make(get("palettes"),key,label,"linear-gradient(90deg,"+paper+" 33%,"+ink+" 33% 66%,"+accent+" 66%)",false).addEventListener("click",()=>{s.palette=key;s.colors=preset(key);render()});
const aliases={fondos:"backgrounds",colores:"colors",tipografia:"typography",componentes:"components",animacion:"motion",composicion:"layout"};
const routes={backgrounds:["patterns","Backgrounds","Design a lightweight background and try it on a page."],colors:["colors","Colors","Build a palette and check readability."],typography:["type","Typography","Adjust headings and body text in context."],components:["parts","Components","Preview an element, then insert it when it’s ready."],motion:["motion","Motion","Give the button a small motion effect and try it."],layout:["layout","Layout","Tune the reading width and compare desktop and phone."]};
let navOpen=!matchMedia("(max-width: 700px)").matches, editorOpen=true, expanded=false;
const studio=document.querySelector(".studio");
function viewLayout(){
 studio.classList.toggle("no-tools",!navOpen);
 studio.classList.toggle("no-editor",!editorOpen);
 document.body.classList.toggle("preview-only",expanded);
 get("tools-nav").hidden=!navOpen||expanded;get("editor").hidden=!editorOpen||expanded;
 get("show-tools").setAttribute("aria-expanded",String(navOpen&&!expanded));
 get("toggle-editor").setAttribute("aria-expanded",String(editorOpen&&!expanded));
 get("toggle-editor").title=editorOpen?"Hide editor":"Show editor";
 get("show-tools").title=navOpen?"Hide design tools":"Show design tools";
 get("expand-preview").setAttribute("aria-pressed",String(expanded));
 get("expand-preview").querySelector("span").textContent=expanded?"Restore panels":"Preview only";
 get("show-tools").hidden=expanded;get("toggle-editor").hidden=expanded;fitPreview();
}
function togglePatternPreview(enabled){
 get("live-view").classList.toggle("pattern-alone",enabled);
 get("pattern-only").textContent=enabled?"Show page":"Pattern only";
 get("pattern-only").setAttribute("aria-pressed",String(enabled));
 fitPreview();
}
get("pattern-only").addEventListener("click",()=>togglePatternPreview(!get("live-view").classList.contains("pattern-alone")));
function selectTool(slug){
 if(Object.hasOwn(aliases,slug))slug=aliases[slug];
 const key=Object.hasOwn(routes,slug)?slug:"typography",[panel,title,desc]=routes[key];
 for(const tab of document.querySelectorAll("#composer [data-panel]")){const selected=tab.dataset.panel===panel;tab.setAttribute("aria-pressed",String(selected));get(tab.dataset.panel).hidden=!selected}
 get("pattern-only").hidden=key!=="backgrounds";
 if(key!=="backgrounds")togglePatternPreview(false);
 get("editor").setAttribute("aria-label",title+": settings");
 if(key==="typography")queueMicrotask(loadTypography);
}
for(const b of document.querySelectorAll("#composer [data-panel]"))b.addEventListener("click",()=>{
 const slug=Object.keys(routes).find(k=>routes[k][0]===b.dataset.panel),url=new URL(location.href);url.searchParams.delete("herramienta");url.searchParams.set("tool",slug);url.hash="";
 if(url.href!==location.href)history.pushState(null,"",url);
 editorOpen=true;if(matchMedia("(max-width: 700px)").matches)navOpen=false;
 selectTool(slug);viewLayout();get("editor").scrollTop=0;get("composer").scrollTop=0;
 if(!navOpen){const heading=get(routes[slug][0]).querySelector("h2");heading.tabIndex=-1;heading.focus({preventScroll:true})}
});
get("show-tools").addEventListener("click",()=>{navOpen=!navOpen;viewLayout();composer.scrollTop=0});
get("toggle-editor").addEventListener("click",()=>{editorOpen=!editorOpen;viewLayout();composer.scrollTop=0});
get("expand-preview").addEventListener("click",()=>{expanded=!expanded;viewLayout();composer.scrollTop=0});
for(const b of document.querySelectorAll("#composer [data-theme]"))b.addEventListener("click",()=>{s.theme=b.dataset.theme;render()});
const pagePresets={editorial:{frame:"narrow",width:58,gutter:30,spacing:20,align:"left"},landing:{frame:"fluid",width:68,gutter:42,spacing:26,align:"center"},compact:{frame:"contained",width:64,gutter:16,spacing:10,align:"left"}};
for(const b of document.querySelectorAll("[data-layout-preset]"))b.addEventListener("click",()=>{s.layoutId="";Object.assign(s,pagePresets[b.dataset.layoutPreset]);render()});
function drawTrial(){
 const front=get("trial-front").value, back=get("trial-back").value, el=get("trial-sample");
 if(!/^#[a-f0-9]{6}$/i.test(front)||!/^#[a-f0-9]{6}$/i.test(back))return;
 el.style.color=front;el.style.backgroundColor=back;get("trial-score").textContent=contrastSummary(front,back);
}
for(const key of ["trial-front","trial-back"])get(key).addEventListener("input",drawTrial);
get("trial-current").addEventListener("click",()=>{const c=s.colors[s.theme];get("trial-front").value=c.ink;get("trial-back").value=c.paper;drawTrial()});
get("trial-apply").addEventListener("click",()=>{const c=s.colors[s.theme];c.ink=get("trial-front").value;c.paper=get("trial-back").value;s.palette="";render()});
let scaleKey="";
function drawTypeScale(){
 const multiplier=Number(get("scale-ratio").value);
 if(!(multiplier>=1))return;
 const key=s.body+":"+multiplier;if(key===scaleKey)return;scaleKey=key;
 const list=get("scale-steps");list.replaceChildren();
 for(const [i,size] of typeScale(s.body,multiplier).entries()){
  const li=document.createElement("li"), spec=document.createElement("span");
  spec.className="type-swatch";spec.style.fontSize=size+"px";spec.textContent=["Body","Label","Subhead","Title"][i];
  li.append(spec,document.createTextNode(size+" px"));list.append(li);
 }
}
get("scale-ratio").addEventListener("change",drawTypeScale);
get("scale-use").addEventListener("click",()=>{const end=typeScale(s.body,Number(get("scale-ratio").value)).at(-1);s.heading=Math.min(68,Math.max(24,end));render()});
const ranges={gutter:["gutter"," px"],spacing:["spacing"," px"],size:["size","%"],strength:["strength","%"],"body-size":["body"," px"],"title-size":["heading"," px"],radius:["radius"," px"],speed:["speed"," ms"],width:["width"," ch"],"line-height":["leading","%"],tracking:["tracking",""],weight:["weight",""]};
for(const [id,[key]] of Object.entries(ranges))get(id).addEventListener("input",()=>{s[key]=Number(get(id).value);render()});
for(const key of ["part","frame","align"])get(key).addEventListener("change",()=>{s[key]=get(key).value;render()});
get("block-part").addEventListener("change",()=>{s.part=get("block-part").value;render()});
const blockKinds=["single","pair","split"];
const hasBlock=()=>blockKinds.includes(s.part);
const panelMode=(trigger)=>{
 for(const button of trigger.parentElement.querySelectorAll("[data-mode]")){
   const selected=button===trigger;
   button.setAttribute("aria-pressed",String(selected));get(button.dataset.mode).hidden=button.dataset.mode!==trigger.dataset.mode;
 }
 if(trigger.dataset.mode==="elements"&&hasBlock())s.part=get("part").value||"button";
 if(trigger.dataset.mode==="blocks"&&!hasBlock())s.part=get("block-part").value||"single";
 if(trigger.dataset.mode==="colors-guide"){const view=trigger.dataset.colorView;void loadColor().then(tool=>{if(trigger.getAttribute("aria-pressed")==="true")tool?.show(view)})}
 render();
};
for(const b of document.querySelectorAll("[data-mode]"))b.addEventListener("click",()=>panelMode(b));
for(const key of ["paper","ink","accent","tile-ink","surface"])get(key).addEventListener("input",()=>{s.colors[s.theme][key]=get(key).value;s.palette="";render()});
function piece(kind,key){return parts[kind].replaceAll("ui-tools-email","ui-tools-email-"+key)}
function drawCanvas(){
 component.replaceChildren();
 for(const item of inserted){
  const row=document.createElement("div");row.className="insert-row";
  if(item.radius!==null)row.style.setProperty("--radius",item.radius+"px");
  const body=document.createElement("div");body.innerHTML=piece(item.kind,item.id);
  const remove=document.createElement("button");remove.type="button";remove.className="remove-part";remove.textContent="Remove";remove.setAttribute("aria-label","Remove "+({button:"button",card:"card",field:"email field",single:"one panel",pair:"two panels",split:"text and visual"}[item.kind]));
  remove.addEventListener("click",()=>{inserted=inserted.filter(x=>x.id!==item.id);drawCanvas();get("insert-status").textContent="Element removed.";get("expand-preview").focus()});
  row.append(body,remove);component.append(row);
 }
}
get("insert-part").addEventListener("click",()=>{
 if(inserted.length>=12){get("insert-status").textContent="You can preview up to 12 inserted elements at a time.";return}
 inserted.push({kind:s.part,id:nextId++,radius:s.radius});drawCanvas();get("insert-status").textContent="Element inserted.";
});
const layoutStyle=document.createElement("style");document.head.append(layoutStyle);
function render(){
 const layoutRules=layoutCSS(s,"#preview");
 if(layoutRules!==layoutStyle.textContent)layoutStyle.textContent=layoutRules;
 const c=s.colors[s.theme], v=get("preview"), baseFont=fonts[s.font], t=s.fontRoles??{};
 v.style.setProperty("--tile-ink",c["tile-ink"]??"color-mix(in srgb, var(--ink) 48%, var(--paper))");
 shell.style.backgroundColor=c.paper;v.style.backgroundColor=c.paper;v.style.backgroundImage=image(s.pattern,c["tile-ink"]??c.ink,s.size,s.strength);
 for(const [k,x] of Object.entries({...c,"button-text":buttonText(c.accent),font:t.fontBody??baseFont,"heading-font":t.fontHeading??baseFont,"inline-font":t.fontInline??baseFont,gutter:s.gutter+"px",spacing:s.spacing+"px","frame-max":frameLimits[s.frame],"content-align":s.align,body:s.body+"px",heading:s.heading+"px",leading:s.leading/100,tracking:s.tracking/100+"em",weight:s.weight,surface:c.surface??c.paper,radius:s.radius+"px", width:s.width+"ch", motion:motions[s.motion]||"none", speed:s.speed+"ms"}))v.style.setProperty("--"+k,x);
 if(sampleKind!==s.part){sample.innerHTML=piece(s.part,"muestra");sampleKind=s.part}
 for(const [k,x] of Object.entries({...c,surface:c.surface??c.paper,"button-text":buttonText(c.accent),radius:s.radius+"px"}))sample.style.setProperty("--"+k,x);
 for(const key of ["paper","ink","accent","tile-ink","surface"])get(key).value=c[key]??(key==="tile-ink"?c.ink:c.paper);
 for(const [id,[key,unit]] of Object.entries(ranges)){get(id).value=s[key];get(id+"-value").textContent=s[key]+unit}
 if(hasBlock())get("block-part").value=s.part;else get("part").value=s.part;
 get("frame").value=s.frame;get("align").value=s.align;get("motion-choice").value=s.motion;
 shell.style.setProperty("--canvas-width",sizes[s.device]+"px");v.style.width=sizes[s.device]+"px";v.dataset.viewport=s.device;v.dataset.align=s.align;
 const motionDemo=get("motion-demo");
 for(const n of [v,motionDemo]){n.dataset.motion=s.motion;n.style.setProperty("--motion-ease",motionTiming(s.motion))}
 for(const [k,x] of Object.entries({...c,"button-text":buttonText(c.accent),radius:s.radius+"px",motion:motions[s.motion]||"none",speed:s.speed+"ms"}))motionDemo.style.setProperty("--"+k,x);
 for(const b of document.querySelectorAll("#composer [data-device]"))b.setAttribute("aria-pressed",String(b.dataset.device===s.device));
 fitPreview();drawTypeScale();if(!get("bg-compare").hidden)drawPatternComparison();
 for(const b of document.querySelectorAll("#composer [data-theme]"))b.setAttribute("aria-pressed",String(b.dataset.theme===s.theme));
 for(const [id,key] of [["swatches",s.pattern],["palettes",s.palette]])for(const b of get(id).querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.choice===key));
 get("contrast").textContent="Text on page: "+contrastSummary(c.paper,c.ink);
 get("surface-contrast").textContent="Cards: "+contrastSummary(c.surface??c.paper,c.ink);
 get("button-contrast").textContent="Button: "+contrastSummary(c.accent,buttonText(c.accent));
 get("download").disabled=s.pattern==="none";
}
async function copy(value,what){
 try {await navigator.clipboard.writeText(value);manual.hidden=true;status.textContent=what+" copied."}
 catch{manual.hidden=false;manual.value=value;manual.focus();manual.select();status.textContent="Select and copy the code."}
}
get("copy-css").addEventListener("click",()=>copy(sheet(s),"CSS"));
get("copy-part").addEventListener("click",()=>copy(parts[s.part],"HTML"));
function downloadFile(value,type,name){
 const url=URL.createObjectURL(new Blob([value],{type})),link=document.createElement("a");
 link.href=url;link.download=name;document.body.append(link);link.click();link.remove();
 setTimeout(()=>URL.revokeObjectURL(url),1000);
}
get("download-page").addEventListener("click",()=>{
 const frame=get("preview").querySelector(".demo").cloneNode(true);
 frame.querySelectorAll(".remove-part").forEach(button=>button.remove());
 for(const element of frame.querySelectorAll("input"))element.removeAttribute("value");
 frame.classList.add("ui-panel");
 const heading=frame.querySelector("h2");
 if(heading){const h1=document.createElement("h1");h1.textContent=heading.textContent;heading.replaceWith(h1)}
 const starter='<!doctype html>\n<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>UI Tools sample</title><style>\n'+sheet(s)+'\nbody { margin: 0; }\n</style></head><body><main class="ui-page" data-theme="'+s.theme+'">'+frame.outerHTML+'</main></body></html>';
 downloadFile(starter,"text/html","ui-tools-example.html");status.textContent="Example HTML ready.";
});
get("download").addEventListener("click",()=>{
 if(s.pattern==="none")return;
 const c=s.colors[s.theme],url=URL.createObjectURL(new Blob([tile(s.pattern,c["tile-ink"]??c.ink,s.size,s.strength,c.paper)],{type:"image/svg+xml"})),a=document.createElement("a");
 a.href=url;a.download="ui-tools-"+s.pattern+"-"+s.theme+".svg";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent="SVG ready."
});
get("reset").addEventListener("click",()=>{togglePatternPreview(false);s=defaults();if(!get("blocks").hidden)s.part="single";get("trial-front").value=s.colors[s.theme].ink;get("trial-back").value=s.colors[s.theme].paper;get("scale-ratio").value="1.2";get("compare-a").value="linen";get("compare-b").value="contour";get("compare-theme").value="light";get("compare-strength").value="18";get("comparison-status").textContent="";drawTrial();inserted=[{kind:"button",id:0,radius:null}];nextId=1;typography?.reset?.();drawCanvas();get("insert-status").textContent="";page=0;get("search").value="";refreshCatalog();manual.hidden=true;status.textContent="Defaults restored.";render()});
drawCanvas();refreshCatalog();render();drawTrial();

let typography=null, typographyTask;
function loadTypography(){
 if(!typographyTask)typographyTask=import("./typography.mjs").then(({initTypography})=>{
  get("typography-tools").replaceChildren();
  typography=initTypography({container:get("typography-tools"),scalePanel:get("type-scale"),onChange:(value)=>{s.fontRoles=value;render()}});
 }).catch(error=>{
  console.error(error);get("typography-tools").textContent="Font finder could not load. Type scale is still available.";typographyTask=null;
 });
 return typographyTask;
}
let colorTask;
function loadColor(){
 if(!colorTask)colorTask=import("./color-tools.mjs").then(({initColorTools})=>initColorTools({
  container:get("color-tools"),externalNavigation:true,getAccent:()=>s.colors[s.theme].accent,onApply:(hex)=> {
   if(/^#[0-9a-f]{6}$/i.test(hex)){s.colors[s.theme].accent=hex;s.palette="";render()}
  }
 })).catch((error)=>{console.error(error);get("color-tools").textContent="Color wheel could not load.";colorTask=null});
 return colorTask;
}
// The Composer stays mounted so the design, panel controls and inserts survive navigation.
const composer=get("composer"), panel=get("tool-panel"), toolbar=get("workspace-bar");
const links=[...get("room-nav").querySelectorAll("a")];
const sourceMenu=toolbar.querySelector(".sources-menu"), toolMenu=get("all-tools");
const roomNames=new Map(links.map(link=>[link.dataset.room,link.title]));
const roomAliases={backgrounds:"patterns",layout:"layouts",typography:"fonts",animations:"motion"};
let currentRoom, revision=0, dispose;
function toggleMenu(open){
 toolMenu.setAttribute("aria-expanded",String(open));
 toolMenu.setAttribute("aria-label",open?"Close tools":"Show all tools");
 if(open)sourceMenu.open=false;
}
toolMenu.addEventListener("click",()=>toggleMenu(toolMenu.getAttribute("aria-expanded")!=="true"));
sourceMenu.addEventListener("toggle",()=>{if(sourceMenu.open)toggleMenu(false)});
document.addEventListener("pointerdown",e=>{
 if(!sourceMenu.contains(e.target))sourceMenu.open=false;
 if(!toolbar.contains(e.target))toggleMenu(false);
});
document.addEventListener("focusin",e=>{
 if(!toolbar.contains(e.target)){toggleMenu(false);sourceMenu.open=false}
});
document.addEventListener("keydown",e=>{
 if(e.key!=="Escape"||e.defaultPrevented)return;
 if(sourceMenu.open){sourceMenu.open=false;sourceMenu.querySelector("summary").focus()}
 else if(toolMenu.getAttribute("aria-expanded")==="true"){toggleMenu(false);toolMenu.focus()}
 else if(currentRoom==="composer"&&expanded){expanded=false;viewLayout();get("expand-preview").focus()}
});
get("jump-preview").addEventListener("click",()=>{
 const el=get("live-view");el.scrollIntoView({block:"start"});el.tabIndex=-1;el.focus({preventScroll:true});
});
function navigate(room,tool){
 const url=new URL(location.href);
 if(room==="composer")url.searchParams.delete("explore");else url.searchParams.set("explore",room);
 if(tool){url.searchParams.set("tool",tool);url.searchParams.delete("herramienta");url.hash=""}
 if(url.href!==location.href)history.pushState(null,"",url);
 fromUrl();
}
toolbar.addEventListener("click",e=>{
 const link=e.target.closest("a[data-room]");
 if(!link||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.button!==0)return;
 e.preventDefault();navigate(link.dataset.room);
});
get("open-background-panel").addEventListener("click",()=>navigate("patterns"));
function applyChoice(tool,description){
 expanded=false;editorOpen=true;
 togglePatternPreview(false);
 render();navigate("composer",tool);
 get("editor").scrollTop=0;composer.scrollTop=0;
 const title=get(routes[tool][0]).querySelector("h2");
 title.tabIndex=-1;title.focus({preventScroll:true});
 status.textContent=description+" applied.";
}
function applyPattern(pattern,size,strength,theme,paper,ink){
 Object.assign(s,{pattern,size,strength,theme});
 const c=s.colors[theme];
 if(c.paper!==paper||ink!==(c["tile-ink"]??c.ink)){
  if(c.paper!==paper)c.surface??=c.paper;
  c.paper=paper;c["tile-ink"]=ink;s.palette="";
 }
 get("search").value="";page=Math.floor(groupKeys.indexOf(pattern)/pageSize);refreshCatalog();
 applyChoice("backgrounds",patterns[pattern][0]);
}
const mounts={
 patterns:async()=>{const {openBackgroundExplorer}=await import("./background-explorer.mjs");
  return root=>openBackgroundExplorer(root,{...structuredClone(s),onApply:applyPattern,onDownload:(svg,file)=>downloadFile(svg,"image/svg+xml",file)})},
 fonts:async()=>{const [{mountFontExplorer}]=await Promise.all([import("./font-explorer.mjs"),loadTypography()]);
  if(!typography)throw Error("Could not initialize the font library");
  return root=>mountFontExplorer(root,{typography,onApply:()=>applyChoice("typography","Typography")})},
 colors:async()=>{const {mountColorExplorer}=await import("./color-explorer.mjs");
  return root=>mountColorExplorer(root,{colors:structuredClone(s.colors),theme:s.theme,onApply:(colors,theme)=>{
   Object.assign(s,{colors:structuredClone(colors),theme,palette:""});applyChoice("colors","Palette");
  }})},
 layouts:async()=>{const {mountLayoutExplorer}=await import("./layout-explorer.mjs");
  return root=>mountLayoutExplorer(root,{state:structuredClone(s),onApply:values=>{Object.assign(s,values);applyChoice("layout","Layout")}})},
 motion:async()=>{const {mountMotionExplorer}=await import("./motion-explorer.mjs");
  return root=>mountMotionExplorer(root,{state:structuredClone(s),onApply:values=>{Object.assign(s,values);applyChoice("motion","Motion")}})},
 library:async kind=>{const {mountLibraryExplorer}=await import("./library-explorer.mjs");
  return root=>mountLibraryExplorer(root,{kind,font:s.fontRoles?.fontInline??fonts[s.font]})}
};
async function fromUrl(){
 const url=new URL(location.href), slug=url.searchParams.get("explore");
 const key=Object.hasOwn(roomAliases,slug)?roomAliases[slug]:slug;
 const room=roomNames.has(key)?key:"composer", name=roomNames.get(room);
 const tool=url.searchParams.get("tool")||url.searchParams.get("herramienta")||url.hash.slice(1);
 const switching=currentRoom!==room;
 toggleMenu(false);sourceMenu.open=false;
 get("workspace-name").textContent=name;document.title="UI Tools: "+name;
 for(const link of links){
  if(link.dataset.room===room)link.setAttribute("aria-current","page");else link.removeAttribute("aria-current");
 }
 if(!switching&&room!=="composer")return;
 if(toolMenu.getClientRects().length&&get("room-nav").contains(document.activeElement))toolMenu.focus();
 const version=++revision;
 if(typeof dispose==="function")dispose();
 dispose=null;currentRoom=room;
 composer.hidden=room!=="composer";panel.hidden=!composer.hidden;
 panel.replaceChildren();panel.className=room==="patterns"?"bg-open":"";
 panel.setAttribute("aria-label",name);panel.setAttribute("role","region");
 if(!composer.hidden){selectTool(tool);viewLayout();return}
 panel.innerHTML='<div class="loading-room" role="status">Opening '+name+'…</div>';
 try{
  const mount=await (mounts[room]??mounts.library)(room);
  if(version!==revision)return;
  panel.replaceChildren();const release=await mount(panel);
  if(version===revision)dispose=release;
  else if(typeof release==="function")release();
 }catch(err){
  if(version!==revision)return;
  console.error(err);currentRoom=undefined;
  panel.innerHTML='<div class="loading-room" role="alert">This explorer could not load. <button type="button">Try again</button></div>';
  panel.querySelector("button").onclick=fromUrl;
 }
}
addEventListener("popstate",fromUrl);addEventListener("hashchange",fromUrl);fromUrl();
