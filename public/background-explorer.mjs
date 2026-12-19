// The studio owns the live design. This explorer holds only a temporary draft.
import {patterns,patternKeys,categoryOf,categories,matchPatterns,image,tile} from "./engine.mjs";

const picks = [
 "tile-santo-domingo","op-water-silk","gp-isometric-blocks","op-ginkgo-fans","gp-savoy-fan","mp-paper-sunset",
 "gp-crescent-knot","op-lunar-garden","mp-herringbone","mp-axonometric","op-meadow-daisy","tile-malecon",
 "gp-opal-setting","op-harbor-fans","gp-eclipse-club","mp-solder-mask","op-ringed-planet","tile-samana",
 "mp-gingham","gp-palm-fronds","op-ivy-hearts","mp-clockwork","gp-lancet-window","op-surf-break",
 "gp-folding-iris","op-solar-wind","mp-cinema-lights","tile-guava-blossom","op-dahlia-lace","gp-silk-canopy"
];
// Keep the first screen varied and interleave the rest of the collections.
const byGroup = categories.map(group=>patternKeys.filter(k=>categoryOf(k)===group));
const interleaved=Array.from({length:Math.max(...byGroup.map(a=>a.length))},(_,i)=>byGroup.map(a=>a[i])).flat().filter(Boolean);
export const browsingOrder=[...new Set([...picks.filter(k=>patternKeys.includes(k)),...interleaved])];
const inks=[
 ["#f9ebd6","#ad391d"],["#192e43","#a0d4dc"],["#d2e5db","#154f45"],
 ["#eee2f2","#633768"],["#154c48","#ffdb94"],["#ffbe62","#822812"],
 ["#f2d5cf","#962838"],["#252441","#e6caef"],["#eae6d8","#373d34"],
 ["#d4e3f5","#294780"],["#fff0ab","#564121"],["#a94127","#fff0bd"]
];
const paletteOf = key=>inks[Math.max(0,browsingOrder.indexOf(key))%inks.length];
const storageKey="uitools.patterns.saved.v1";
const symbols={
 All:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
 Saved:"M12 20.5 3.6 12C-1.4 6 6 .2 12 6c6-5.8 13.4 0 8.4 6Z",
 Architectural:"M3 21V11a9 9 0 0 1 18 0v10h-4V11a5 5 0 0 0-10 0v10Z",
 Botanical:"M4 19C0 5 13 4 21 3c-1 14-7 20-17 16ZM3 21l12-12",
 Celestial:"M12 2Q12 12 22 12Q12 12 12 22Q12 12 2 12Q12 12 12 2ZM19 2v5m-2.5-2.5h5",
 Deco:"M12 21 2 8 7 7 6 4 12 3 18 4 17 7 22 8Z M12 21 7 7M12 21 17 7M12 21V3",
 Essentials:"M4 5h16M4 12h16M4 19h16M8 2v20m8-20v20",
 Geometric:"M12 2 22 12 12 22 2 12ZM2 12h20M12 2v20",
 Halftone:"M5 5h.1M12 5h.1M19 5h.1M5 12h.1M12 12h.1M19 12h.1M5 19h.1M12 19h.1M19 19h.1",
 Mosaic:"M12 12Q-4 12 4 4Q12-4 12 12Q12-4 20 4Q28 12 12 12Q28 12 20 20Q12 28 12 12Q12 28 4 20Q-4 12 12 12Z",
 Technical:"M3 5h7l4 4h6M21 19h-7l-4-4H3M3 10h5m8 4h5M5 3v4m14 10v4",
 Textile:"M2 5 5 2m-3 10L12 2m-10 17L19 2M5 22 22 5M12 22l10-10m-3 10 3-3M4 4l16 16",
 Waves:"M2 6q5-5 10 0t10 0M2 12q5-5 10 0t10 0M2 18q5-5 10 0t10 0",
 Search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
 Expand:"M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",
 Close:"M5 5l14 14M5 19 19 5",
 Previous:"M15 5 8 12l7 7",Next:"M9 5l7 7-7 7",
 Shuffle:"M3 6h3c6 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-4-4 4 4-4 4",
 Swap:"M3 8h18l-5-5M21 16H3l5 5",Download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
 Code:"m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18", Check:"M4 12l5 5L20 6",
 Tune:"M3 7h3m4 0h11M3 17h11m4 0h3M6 5h4v4H6zM14 15h4v4h-4z",
 Arrow:"M3 12h18m-6-6 6 6-6 6"
};
const icon=name=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${name==="Halftone"?3.8:1.8}" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${symbols[name]}"/></svg>`;
const action=(id,label,sym,text="")=>`<button type="button" data-do="${id}" aria-label="${label}" title="${label}">${icon(sym)}${text}</button>`;
const slider=(id,title,min,max,step)=>`<label class="bg-range">${title}<output for="bg-${id}"></output><input id="bg-${id}" type="range" min="${min}" max="${max}" step="${step}"></label>`;
const colorInput=(id,title)=>`<label class="bg-color"><input id="bg-${id}" type="color" aria-label="${title} color"><span>${title}<output for="bg-${id}"></output></span></label>`;
const saveButton=()=>action("save","Save pattern","Saved");
const directionButtons=()=>action("prev","Previous pattern","Previous")+action("next","Next pattern","Next");
const template=`
<nav class="bg-rail" aria-label="Pattern collections">
 <div class="bg-mini">Library</div><div class="bg-library"></div>
 <div class="bg-mini">Collections</div><div class="bg-cats"></div>
</nav>
<section class="bg-browser" aria-label="Pattern library">
 <div class="bg-mobile-cats"><select aria-label="Collection"></select></div>
 <div class="bg-find"><label>${icon("Search")}<input type="search" placeholder="Search patterns…" aria-label="Search patterns"><kbd>/</kbd></label>
 ${action("random","Shuffle patterns","Shuffle","<span>Shuffle</span>")}</div>
 <div class="bg-sort"><h3></h3><span class="bg-count" role="status"></span>
 <select aria-label="Sort patterns"><option value="featured">Featured</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></div>
 <div class="bg-scroll" tabindex="0" aria-label="Pattern results">
   <div class="bg-results"></div>
   <div class="bg-empty" hidden><strong></strong><p></p><button type="button" data-do="clear">Browse all patterns</button></div>
   <button type="button" data-do="more" hidden>Show more</button>
 </div>
</section>
<aside class="bg-editor" aria-label="Selected background">
 <div class="bg-preview-head"><span class="bg-mini">Preview</span><span class="bg-dim"></span>${directionButtons()}${action("expand","Full screen preview","Expand")}</div>
 <button type="button" class="bg-stage" data-do="expand" aria-label="Expand pattern preview"></button>
 <div class="bg-meta"><div><h3></h3><small></small></div>${saveButton()}${action("tune","Customize pattern","Tune","<span>Edit</span>")}</div>
 <div class="bg-adjust">
  <div class="bg-tones"><span>Colors</span><select aria-label="Color preset"><option value="art">Original</option><option value="light">Studio light</option><option value="dark">Studio dark</option><option value="custom" hidden>Custom</option></select></div>
  <div class="bg-inks">${colorInput("paper","Background")}${action("swap","Swap colors","Swap")}${colorInput("ink","Pattern")}</div>
  <div class="bg-sliders">${slider("size","Scale",50,200,5)}${slider("strength","Intensity",3,100,1)}</div>
 </div>
 <div class="bg-exports">${action("copy","Copy CSS","Code","Copy CSS")}${action("svg","Download SVG","Download","<span>Download SVG</span>")}
 <button type="button" data-do="apply">Apply to studio ${icon("Arrow")}</button></div>
 <div class="bg-alert" role="status" hidden></div>
 <div class="bg-fallback" hidden><label>Copy this CSS<textarea readonly rows="3"></textarea></label><button type="button" data-do="done">Done</button></div>
</aside>
<section class="bg-focus" hidden aria-label="Full screen preview">
 <button type="button" class="bg-wall" data-do="wall" title="Show or hide controls" aria-label="Show or hide preview controls"></button><div class="bg-dock">${directionButtons()}<strong></strong>${saveButton()}${action("exit","Exit full screen","Close")}</div>
</section>`;

export function openBackgroundExplorer(holder,{colors,theme,pattern,size,strength,onApply,onDownload}){
 const root=document.createElement("div");
 root.className="bg-workspace";
 root.innerHTML=template;
 holder.replaceChildren(root);
 const dialog=root.closest("dialog"),$=selector=>root.querySelector(selector),$$=selector=>root.querySelectorAll(selector);
 const grid=$(".bg-results"),scroll=$(".bg-scroll"),search=$('[type="search"]'),order=$(".bg-sort select");
 const collection=$(".bg-mobile-cats select"),mode=$(".bg-tones select"),paper=$("#bg-paper"),ink=$("#bg-ink");
 const scale=$("#bg-size"),power=$("#bg-strength"),focus=$(".bg-focus"),more=$('[data-do="more"]');
 const starter=pattern==="linen"&&strength===13&&size===100&&theme==="light"&&colors.light.paper==="#faf8f1";
 let selected=starter?browsingOrder[0]:pattern,filter="All",matches=[],limit=0,timer,saved=new Set(),lastFocus;
 let target=theme;
 try{const keys=JSON.parse(localStorage.getItem(storageKey));if(Array.isArray(keys))saved=new Set(keys.filter(k=>patternKeys.includes(k)))}catch{}
 const counts={All:patternKeys.length,Saved:saved.size};
 const labels={All:"All patterns",Saved:"Favorites",Mosaic:"Mosaics",Solid:"Solid fill"};
 for(const key of patternKeys)counts[categoryOf(key)]=(counts[categoryOf(key)]||0)+1;
 for(const key of ["All","Saved",...categories]){
  const nav=document.createElement("button");
  nav.type="button";nav.dataset.filter=key;
  nav.innerHTML=icon(key)+'<span>'+(labels[key]||key)+'</span><small>'+counts[key]+'</small>';
  $(["All","Saved"].includes(key)?".bg-library":".bg-cats").append(nav);
  collection.add(new Option(labels[key]||key,key));
 }
 const solid=document.createElement("button");
 solid.type="button";solid.dataset.filter="Solid";solid.innerHTML='<span class="bg-solid"></span>Solid fill';
 $(".bg-library").append(solid);collection.add(new Option("Solid fill","Solid"));
 function toast(message){
  const notice=$(".bg-alert");notice.textContent=message;notice.hidden=false;
  clearTimeout(timer);timer=setTimeout(()=>notice.hidden=true,2000);
 }
 function applyPalette(){
  if(mode.value==="art"){
   [paper.value,ink.value]=paletteOf(selected);target=theme;
  }else if(mode.value!=="custom"){
   target=mode.value;const c=colors[target];paper.value=c.paper;ink.value=c["tile-ink"]??c.ink;
  }
 }
 function indicateSaved(){
  $('[data-filter="Saved"] small').textContent=saved.size;
  for(const button of $$('[data-do="save"]')){
   const key=button.closest("[data-key]")?.dataset.key||selected;
   const liked=saved.has(key);
   button.setAttribute("aria-pressed",String(liked));
   button.title=(liked?"Remove from favorites":"Add to favorites");
   button.setAttribute("aria-label",button.title+" · "+patterns[key][0]);
   button.disabled=key==="none";
  }
 }
 function paint(){
  const [title,n]=patterns[selected],solid=selected==="none";
  for(const el of [$(".bg-stage"),$(".bg-wall")]){
   el.style.backgroundColor=paper.value;
   el.style.backgroundImage=image(selected,ink.value,+scale.value,+power.value);
  }
  $(".bg-meta h3").textContent=$(".bg-dock strong").textContent=title;
  $(".bg-meta small").textContent=labels[categoryOf(selected)]||categoryOf(selected);
  $(".bg-dim").textContent=solid?"":Math.round(n*scale.value/100)+" px tile";
  for(const el of [paper,ink,scale,power])el.closest("label").querySelector("output").textContent=el.type==="color"?el.value.toUpperCase():el.value+"%";
  for(const el of [scale,power,ink,$('[data-do="svg"]')])el.disabled=solid;
 }
 function mark(){
  for(const card of grid.children)card.querySelector(".bg-swatch").setAttribute("aria-pressed",String(card.dataset.key===selected));
  indicateSaved();
 }
 function choose(key,reveal=false){
  if(!key)return;
  selected=key;applyPalette();paint();
  if(reveal){
   const index=matches.indexOf(key);
   if(index>=limit)appendBatch(index+1);
   const card=grid.children[index];
   if(card){
    const r=card.getBoundingClientRect(),s=scroll.getBoundingClientRect();
    if(r.top<s.top||r.bottom>s.bottom)scroll.scrollTop+=r.top-s.top-(s.height-r.height)/2;
   }
  }
  mark();
 }
 function step(delta){
  if(!matches.length)return;
  const i=matches.indexOf(selected);
  choose(matches[i===-1?(delta>0?0:matches.length-1):(i+delta+matches.length)%matches.length],true);
 }
 function appendBatch(to=limit+36){
  const fragment=document.createDocumentFragment();
  for(const key of matches.slice(limit,to)){
   const item=document.createElement("div"),[title,n]=patterns[key], [bg,color]=paletteOf(key);
   item.dataset.key=key;item.className="bg-card";
   item.innerHTML='<button type="button" class="bg-swatch" data-do="choose"><span></span><strong></strong></button>'+saveButton();
   const swatch=item.querySelector("span");
   swatch.style.backgroundColor=bg;
   swatch.style.backgroundImage=image(key,color,Math.min(100,5600/n),88);
   item.querySelector("strong").textContent=title;
   if(key==="none")item.querySelector("[data-do=save]").hidden=true;
   item.querySelector(".bg-swatch").title=title+" · "+categoryOf(key);
   fragment.append(item);
  }
  grid.append(fragment);limit=grid.children.length;
  more.hidden=limit>=matches.length;
  if(!more.hidden)more.textContent="Show more ("+(matches.length-limit)+" left)";
  mark();
 }
 function draw(){
  const base=filter==="Solid"?["none"]:browsingOrder.filter(k=>filter==="All"||(filter==="Saved"?saved.has(k):filter===categoryOf(k)));
  matches=matchPatterns(base,search.value);
  if(order.value!=="featured")matches.sort((a,b)=>patterns[a][0].localeCompare(patterns[b][0],"en")*(order.value==="az"?1:-1));
  for(const button of $$("[data-filter]"))button.setAttribute("aria-pressed",String(button.dataset.filter===filter));
  for(const button of $$('[data-do="next"],[data-do="prev"],[data-do="random"]'))button.disabled=!matches.length;
  $(".bg-sort h3").textContent=labels[filter]||filter;
  $(".bg-count").textContent=String(matches.length);
  const empty=$(".bg-empty"),favorites=filter==="Saved"&&!saved.size;
  empty.hidden=Boolean(matches.length);
  empty.querySelector("strong").textContent=favorites?"No favorites yet":"No matching patterns";
  empty.querySelector("p").textContent=favorites?"Use the heart to save a design on this device.":"Try a different name or collection.";
  grid.replaceChildren();limit=0;appendBatch();scroll.scrollTop=0;
 }
 function setFilter(key){
  filter=collection.value=key;search.value="";draw();
  if(matches.length&&!matches.includes(selected))choose(matches[0]);
 }
 function toggleSaved(key){
  if(saved.has(key))saved.delete(key);else saved.add(key);
  try{localStorage.setItem(storageKey,JSON.stringify([...saved]))}catch{toast("Favorites are available for this session only.")}
  if(filter==="Saved")draw();else indicateSaved();
 }
 function expand(open){
  focus.hidden=!open;$(".bg-dock").hidden=false;
  if(open)lastFocus=document.activeElement;
  for(const el of [dialog.querySelector(".asset-top"),...root.children])if(el!==focus)el.inert=open;
  if(open)focus.querySelector('[data-do="exit"]').focus({preventScroll:true});
  else lastFocus?.focus({preventScroll:true});
 }
 async function copyCss(){
  const css='background-color: '+paper.value+';\nbackground-image: '+image(selected,ink.value,+scale.value,+power.value)+';\nbackground-repeat: repeat;';
  try{await navigator.clipboard.writeText(css);toast("CSS copied")}
  catch{const field=$("textarea");$(".bg-fallback").hidden=false;field.value=css;field.focus();field.select()}
 }
 root.addEventListener("click",event=>{
  const b=event.target.closest("button");if(!b)return;
  const key=b.closest("[data-key]")?.dataset.key;
  if(b.dataset.filter)return setFilter(b.dataset.filter);
  switch(b.dataset.do){
   case "choose":choose(key);break;
   case "save":toggleSaved(key||selected);break;
   case "clear":setFilter("All");break;
   case "random":{
    const pool=matches.filter(k=>k!==selected);
    choose(pool[Math.floor(Math.random()*pool.length)]||matches[0],true);break;
   }
   case "prev":step(-1);break;
   case "next":step(1);break;
   case "more":appendBatch();break;
   case "expand":expand(true);break;
   case "exit":expand(false);break;
   case "wall":$(".bg-dock").hidden=!$(".bg-dock").hidden;break;
   case "tune":{
    const editing=root.classList.toggle("bg-tuning");b.setAttribute("aria-expanded",String(editing));
    b.querySelector("span").textContent=editing?"Done":"Edit";
    b.setAttribute("aria-label",editing?"Back to patterns":"Customize pattern");break;
   }
   case "swap":[paper.value,ink.value]=[ink.value,paper.value];mode.value="custom";paint();break;
   case "copy":copyCss();break;
   case "done":$(".bg-fallback").hidden=true;$('[data-do="copy"]').focus();break;
   case "apply":onApply(selected,+scale.value,+power.value,target,paper.value,ink.value);break;
   case "svg":onDownload(tile(selected,ink.value,+scale.value,+power.value,paper.value),"ui-tools-"+selected+".svg");toast("SVG ready");break;
  }
 });
 search.addEventListener("input",draw);order.addEventListener("change",draw);
 collection.addEventListener("change",()=>setFilter(collection.value));
 mode.addEventListener("change",()=>{applyPalette();paint()});
 for(const el of [scale,power])el.addEventListener("input",paint);
 for(const el of [ink,paper])el.addEventListener("input",()=>{mode.value="custom";paint()});
 scroll.addEventListener("scroll",()=>{if(!more.hidden&&scroll.scrollTop+scroll.clientHeight>scroll.scrollHeight-200)appendBatch()},{passive:true});
 const keys=event=>{
  if(event.altKey||event.ctrlKey||event.metaKey)return;
  if(event.key==="Escape"){
   if(!focus.hidden)expand(false);
   else if(!$(".bg-fallback").hidden)$('[data-do="done"]').click();
   else if(root.classList.contains("bg-tuning"))$('[data-do="tune"]').click();
   else if(event.target===search&&search.value){search.value="";draw()}
   else return;
  }else if(event.target.matches("input,select,textarea"))return;
  else if(event.key==="ArrowLeft")step(-1);
  else if(event.key==="ArrowRight")step(1);
  else if(event.key==="/"&&focus.hidden)search.focus();
  else if(event.key==="f")expand(focus.hidden);
  else return;
  event.preventDefault();
 };
 dialog.addEventListener("keydown",keys,true);
 dialog.addEventListener("close",()=>{dialog.removeEventListener("keydown",keys,true);dialog.querySelector(".asset-top").inert=false;clearTimeout(timer)},{once:true});
 mode.value=starter?"art":theme;scale.value=size;power.value=starter?85:strength;
 draw();choose(selected,true);
 root.tabIndex=-1;root.focus({preventScroll:true});
}
