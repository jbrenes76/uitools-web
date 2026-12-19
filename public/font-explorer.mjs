import {bundledFontCSS,bundledNotice} from "./open-typefaces.mjs";
import {CATEGORIES, SCRIPT_NAMES, ROLES, SYSTEM, SAME, PAIRS, fontLibrary,
        stackFor, resolved, cssUrlsFor, matchFonts, normalizeText} from "./typography.mjs";

const sources=[
 ["all","All fonts","M3 4h18M12 4v16m-4 0h8M3 4v4m18-4v4"],
 ["saved","Favorites","M12 21 3.7 12.6C-3 5 6-1 12 6c6-7 15-1 8.3 6.6Z"],
 ["pairs","Pairings","M3 5h10M8 5v14m-3 0h6m2-9h8m-4 0v9m-2 0h4"],
 ["local","Local fonts","M2 4h20v13H2zM9 21h6m-3-4v4"],
 ["open","More open fonts","M4 7l8-4 8 4v10l-8 4-8-4V7zm0 0l8 4 8-4m-8 4v10"]
];
const icons = {
 search:"M16 16l5 5M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0",
 heart:sources[1][2], arrow:"M3 12h17m-7-7 7 7-7 7",
 copy:"M9 8h12v13H9zM5 16H3V3h12v2", edit:"M4 20l4-1L21 6l-3-3L5 16zM15 6l3 3",
 reset:"M4 5v6h6M4 11A8 8 0 1 1 6 18", moon:"M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
 filter:"M2 7h5m4 0h11M2 17h11m4 0h5M7 5h4v4H7zm6 10h4v4h-4z",
 load:"M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
 previous:"M15 5l-7 7 7 7", next:"M9 5l7 7-7 7", check:"M4 12l5 5L20 6"
};
const icon=name=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.7"><path d="'+(icons[name]||name)+'"/></svg>';
const categories=CATEGORIES.map((name,i)=>[String(i),name]);
const groups=[...sources,...categories];
const options=items=>items.map(([value,name])=>'<option value="'+value+'">'+name+'</option>').join("");
const favoriteKey="uitools.font-favorites.v1";
const samples={head:"The art of slowing down",body:"At the edge of the city, a quiet street opens to the sea. The last light falls across the old stone walls.",inline:"FIELD NOTES   /   Nº 07"};
const featured=["Georgia","Inter","Playfair Display","System Mono","Manrope","Caveat","DM Sans","Source Serif 4","JetBrains Mono","Abril Fatface","Outfit","Lora","Figtree","Fraunces","Pacifico","Bebas Neue","Source Sans 3","System Sans"];
const rank=new Map(featured.map((name,i)=>[name,i]));
const countLabel=n=>n.toLocaleString("en-US");
const weights=f=>f.system?"Local":(f.regular||f.italic).replace("..","–").split(";").join(", ");
const multi=f=>[f.head,f.body,f.inline.same?f.body:f.inline];
export function filterFontLibrary(entries,{group="all",saved=new Set(),query="",script="",style="",sort="featured"}={}){
 const q=normalizeText(query);
 const found=matchFonts(entries,{query,script,category:categories.some(([id])=>id===group)?group:""});
 return found.filter(f=>(group!=="saved"||saved.has(f.name)) && (group!=="local"||f.system) && (group!=="open"||f.bundled)
  &&(style!=="variable"||(f.regular||f.italic).includes("..")) && (style!=="italic"||f.italic))
 .sort((a,b)=>Number(normalizeText(b.name)===q)-Number(normalizeText(a.name)===q)
  ||(q?Number(normalizeText(b.name).startsWith(q))-Number(normalizeText(a.name).startsWith(q)):0)
  ||(sort==="featured"?(rank.get(a.name)??999)-(rank.get(b.name)??999):0)
  ||a.name.localeCompare(b.name,"en")*(sort==="reverse"?-1:1));
}
export function fontSelectionCSS(picks){
 const f=resolved(picks);
 return [...f.fontCssUrls.map(url=>'@import url("'+url+'");'),
  bundledFontCSS(f.fontBundled,{absolute:true}),
  'body { font-family: '+f.fontBody+'; }',
  'h1, h2, h3, h4, h5, h6 { font-family: '+f.fontHeading+'; }',
  'code, .inline { font-family: '+f.fontInline+'; }'].filter(Boolean).join("\n");
}
export function mountFontExplorer(root,{typography,onApply}){
 const doc=root.ownerDocument, win=doc.defaultView;
 const panel=doc.createElement("div");panel.className="fx-workspace";root.replaceChildren(panel);
 const make=(tag,cls,value)=>{const e=doc.createElement(tag);e.className=cls;if(value!=null)e.textContent=value;return e};
 const $=s=>panel.querySelector(s), all=s=>panel.querySelectorAll(s);
 const action=(name,title,image,text="")=>'<button type="button" data-fx="'+name+'" title="'+title+'" aria-label="'+title+'">'+icon(image)+(text?'<span>'+text+'</span>':'')+'</button>';
 const side=items=>items.map(([id,name,image])=>'<button type="button" data-group="'+id+'">'+(image?icon(image):'<b class="fx-glyph fx-type-'+id+'">A</b>')+name+'<small></small></button>').join("");
 const heart=action("save","Save font","heart");
 const filters='<select aria-label="Writing system" class="fx-script">'+options([["","Any writing system"],...SCRIPT_NAMES.map((n,i)=>[i,n])])+'</select><select aria-label="Font features" class="fx-style">'+options([["","All styles"],["variable","Variable fonts"],["italic","With italics"]])+'</select>';
 panel.innerHTML=`
  <aside class="fx-rail" aria-label="Font library">
   <section><h4>Library</h4>${side(sources)}</section>
   <section><h4>Categories</h4>${side(categories)}</section>
   <section><h4>Filters</h4></section>
  </aside>
  <section class="fx-browser" aria-label="Explore fonts">
   <div class="fx-search">
    <label>${icon("search")}<input type="search" placeholder="Search fonts…" aria-label="Search fonts" autocomplete="off"><kbd>/</kbd></label>
    ${action("filters","Filter fonts","filter")}
    ${action("load","Load visible font samples","load","Load samples")}
   </div>
   <div class="fx-subhead"><h3>All fonts</h3><select class="fx-mobile" aria-label="Font collection">${options(groups)}</select><span class="fx-count" aria-live="polite"></span>
    <select class="fx-sort" aria-label="Sort fonts"><option value="featured">Featured</option><option value="az">A to Z</option><option value="reverse">Z to A</option></select>
   </div>
   <div class="fx-filterbar" hidden>${filters}</div>
   <div class="fx-scroll" tabindex="0"><div class="fx-results"></div><button type="button" data-fx="more" hidden>Show more fonts</button></div>
  </section>
  <aside class="fx-inspector" aria-label="Typography preview">
   <div class="fx-top"><h4>Preview</h4><span>Click text to edit</span>
    ${action("previous","Previous result","previous")}${action("next","Next result","next")}${action("dark","Dark preview","moon")}</div>
   <div class="fx-sheet">
    <div contenteditable="plaintext-only" role="textbox" spellcheck="false" aria-label="Inline preview text" data-text="inline"></div>
    <div contenteditable="plaintext-only" role="textbox" spellcheck="false" aria-label="Heading preview text" data-text="head"></div>
    <div contenteditable="plaintext-only" role="textbox" spellcheck="false" aria-label="Body preview text" data-text="body"></div>
   </div>
   <div class="fx-info"><div><h3></h3><small></small></div>${heart}
    ${action("tune","Edit pairing","edit","Edit")}</div>
   <div class="fx-detail">
    <div class="fx-row"><strong>Font pairing</strong>${action("reset","Restore current Composer fonts and text","reset","Reset")}</div>
    <div class="fx-choices">${ROLES.map(([key,label])=>'<button type="button" data-role="'+key+'"><span>'+label+'</span><strong></strong>'+icon("check")+'</button>').join("")}</div>
    <div class="fx-row fx-tie"><label><input type="checkbox"> Match inline to body</label><a target="_blank" rel="noopener noreferrer">Font details &#8599;&#xfe0e;</a><a class="fx-license" hidden target="_blank" rel="noopener noreferrer"></a></div>
    <div class="fx-note" role="status"></div>
    <textarea class="fx-code" aria-label="Font CSS" readonly hidden></textarea>
    <div class="fx-actions">${action("copy","Copy CSS","copy","Copy CSS")}${action("apply","Apply to Composer","arrow","Apply to Composer")}</div>
   </div>
  </aside>`;
 const query=$('input[type=search]'), scroll=$(".fx-scroll"), cards=$(".fx-results"), note=$(".fx-note"), loader=$('[data-fx=load]');
 const mobile=$(".fx-mobile"), order=$(".fx-sort"), script=$(".fx-script"), style=$(".fx-style"), filterbar=$(".fx-filterbar");
 const original=typography.getActive();
 let picks={...original},role="head",entries=SYSTEM,pairs=[],results=[],group="all",limit=30,showFonts=false,dead=false,complete=true,loading=true;
 let favorites=new Set();
 try{ favorites=new Set(JSON.parse(win.localStorage.getItem(favoriteKey)||"[]")); }catch{}
 const current=()=>picks[role].same?picks.body:picks[role];
 const setPressed=(node,active)=>node.setAttribute("aria-pressed",String(active));
 const notify=message=>note.textContent=message;
 const requested=new Map(), failed=new Set();
 const texts={...samples};
 const fontOf=(font)=>stackFor(font);
 const editing=n=>n.matches("input,textarea,select,[contenteditable]");
 // Only user-selected previews and explicit sample loading contact Google.
 function request(font){
  if(font.system||requested.has(font.name)||dead)return;
  const link=make(font.bundled?"style":"link","fx-font");
  if(font.bundled)link.textContent=bundledFontCSS([font.bundled]);
  else{link.rel="stylesheet";link.href=cssUrlsFor([font])[0];}
  link.onerror=()=>{if(dead)return;failed.add(font.name);if(multi(picks).includes(font))updateNote()};
  requested.set(font.name,link);doc.head.append(link);
 }
 function updateNote(){
  const unavailable=multi(picks).some(f=>failed.has(f.name));
  notify(!complete?"Full catalog unavailable. Showing starter, open library, and local fonts.":unavailable?"Google Fonts unavailable. Showing local fallback fonts.":showFonts?"Visible samples load from Google Fonts or the open library.":"Select a font to preview it. Unloaded samples use local fonts.");
 }
 const observer=new win.IntersectionObserver(items=>{
  for(const item of items)if(showFonts&&item.isIntersecting){
   item.target.fxSamples.forEach(request);observer.unobserve(item.target);
  }
 },{root:scroll,rootMargin:"80px"});
 function save(button,font){
  button.dataset.name=font.name;
  const yes=favorites.has(font.name);setPressed(button,yes);
  const name=yes?"Remove "+font.name+" from favorites":"Favorite "+font.name;
  button.title=name;button.setAttribute("aria-label",name);
 }
 function updateRail(){
  for(const button of all("[data-group]")){
   const id=button.dataset.group;setPressed(button,id===group);
   const total=id==="all"?entries.length:id==="local"?SYSTEM.length:id==="saved"?favorites.size:id==="pairs"?pairs.length:id==="open"?entries.filter(f=>f.bundled).length:entries.filter(f=>f.category===Number(id)).length;
   button.querySelector("small").textContent=countLabel(total);
  }
  mobile.value=group;
  $(".fx-subhead h3").textContent=groups.find(([id])=>id===group)[1];
 }
 function isSelected(item){return item.picks?ROLES.every(([k])=>item.picks[k].name===picks[k].name):item.name===current().name}
 function renderSelection(){
  const f=current();
  for(const [key] of ROLES){
   const b=$('[data-role="'+key+'"]');setPressed(b,key===role);
   b.querySelector("strong").textContent=picks[key].name;
   const font=key==="inline"&&picks.inline.same?picks.body:picks[key];
   $('[data-text="'+key+'"]').style.fontFamily=fontOf(font);
  }
  for(const b of all(".fx-sample"))setPressed(b,isSelected(results[+b.dataset.idx]));
  $(".fx-info h3").textContent=f.name;
  $(".fx-info small").textContent=ROLES.find(([key])=>key===role)[1]+" · "+CATEGORIES[f.category]+" · "+weights(f)+(f.italic?" · Italic":"");
  save($('.fx-info [data-fx=save]'),f);
  $(".fx-tie input").checked=Boolean(picks.inline.same);
  const details=$(".fx-tie a");details.hidden=!!f.system;
  if(!f.system)details.href=f.source??("https://fonts.google.com/specimen/"+encodeURIComponent(f.name).replaceAll("%20","+"));
  details.textContent=f.bundled?"Upstream source ↗":"Font details ↗";
  const license=$(".fx-license");license.hidden=!f.bundled;
  if(f.bundled){license.href=bundledNotice(f);license.textContent=f.license+" ↗";}
  $(".fx-code").hidden=true;updateNote();
 }
 function choose(item){
  if(!item)return;
  if(item.picks){picks={...item.picks};role="head";multi(picks).forEach(request)}
  else{picks[role]=item;request(item)}
  renderSelection();
 }
 function renderCard(item,index){
  const card=make("div","fx-card");
  const b=make("button","fx-sample");b.type="button";b.dataset.idx=index;
  const pair=!!item.picks, font=pair?item.picks.head:item;
  b.fxSamples=pair?multi(item.picks):[item];
  b.setAttribute("aria-label",pair?"Preview pairing "+item.name:"Preview "+font.name);
  const preview=make("span","fx-art fx-type-"+font.category);
  preview.dataset.tone=String(index%8);
  const main=make("span","fx-main",pair?texts.head:texts.head===samples.head?"Aa":texts.head);
  main.style.fontFamily=fontOf(font);preview.append(main);
  if(pair){
   const body=make("span","fx-paragraph",texts.body);
   body.style.fontFamily=fontOf(item.picks.body);preview.append(body);
  }else{
   const tag=make("small","fx-weight",font.system?"Local":font.bundled?"Open library":font.regular.includes("..")?"Variable":font.italic?"Italic":"Regular");
   preview.append(tag);
  }
  b.append(preview,make("strong","",item.name),make("small","fx-caption",pair?[...new Set(b.fxSamples.map(f=>f.name))].join(" + "):CATEGORIES[font.category]));
  setPressed(b,isSelected(item));card.append(b);
  if(!pair){
   card.insertAdjacentHTML("beforeend",heart);save(card.lastElementChild,font);
  }
  cards.append(card);if(showFonts)observer.observe(b);
 }
 function draw(append=false){
  if(!append){observer.disconnect();cards.replaceChildren();scroll.scrollTop=0;limit=30}
  const pair=group==="pairs";
  cards.classList.toggle("fx-pairs",pair);
  cards.classList.toggle("fx-custom",texts.head!==samples.head);
  const q=normalizeText(query.value);
  if(pair){
   results=pairs.filter(x=>normalizeText(x.name+" "+multi(x.picks).map(f=>f.name).join(" ")).includes(q));
   if(order.value!=="featured")results.sort((a,b)=>a.name.localeCompare(b.name,"en")*(order.value==="reverse"?-1:1));
  }else{
   results=filterFontLibrary(entries,{group,query:q,script:script.value,style:style.value,saved:favorites,sort:order.value});
  }
  updateRail();
  $(".fx-count").textContent=countLabel(results.length);
  for(const n of all('[data-fx=next],[data-fx=previous]'))n.disabled=!results.length;
  for(let i=cards.children.length;i<Math.min(results.length,limit);i++)renderCard(results[i],i);
  $('[data-fx=more]').hidden=results.length<=limit;
  if(!results.length){
   const empty=make("div","fx-empty");
   empty.append(make("strong","",loading?"Loading fonts…":group==="saved"&&!favorites.size?"Save fonts with the heart button.":"No matching fonts."));
   const reset=make("button","","Show all fonts");reset.type="button";reset.dataset.fx="clear";empty.append(reset);cards.append(empty);
  }
 }
 function selectGroup(id){
  group=id;
  if(id==="pairs"||id==="local"){script.value=style.value=""}
  const disable=id==="pairs";
  script.disabled=style.disabled=disable;
  $('[data-fx=filters]').disabled=disable;
  if(disable)toggleFilters(false);
  query.placeholder=disable?"Search pairings…":"Search fonts…";
  draw();
 }
 function toggleFilters(state){
  filterbar.hidden=!state;setPressed($('[data-fx=filters]'),state);
 }
 function syncFilterPanel(){
  const wide=win.matchMedia("(min-width:1051px)").matches;
  const destination=wide?$(".fx-rail section:last-child"):filterbar;
  destination.append(script,style);toggleFilters(false);
 }
 const mq=win.matchMedia("(min-width:1051px)");
 mq.addEventListener("change",syncFilterPanel);syncFilterPanel();
 function syncText(){
  for(const field of all("[data-text]"))field.textContent=texts[field.dataset.text];
 }
 function updateSamples(key){
  if(key==="inline")return;
  const heading=key==="head";
  cards.classList.toggle("fx-custom",texts.head!==samples.head);
  const value=heading&&group!=="pairs"&&texts.head===samples.head?"Aa":texts[key];
  for(const item of all(heading?".fx-main":".fx-paragraph"))item.textContent=value;
 }
 function setTuning(open){
  panel.classList.toggle("fx-tuning",open);
  const btn=$('[data-fx=tune]');
  btn.querySelector("span").textContent=open?"Browse":"Edit";
  btn.setAttribute("aria-expanded",String(open));
  btn.title=open?"Browse fonts":"Edit pairing";
  btn.setAttribute("aria-label",btn.title);
 }
 for(const field of all("[data-text]")){
  const key=field.dataset.text;
  field.addEventListener("focus",()=>{role=key;renderSelection()});
  field.addEventListener("input",()=>{
   texts[key]=field.innerText.slice(0,500);
   updateSamples(key);
  });
  field.addEventListener("blur",()=>{if(!texts[key].trim())texts[key]=samples[key];field.textContent=texts[key];updateSamples(key)});
 }
 query.addEventListener("input",()=>draw());
 for(const control of [script,style,order])control.addEventListener("change",()=>draw());
 mobile.addEventListener("change",()=>selectGroup(mobile.value));
 $(".fx-tie input").addEventListener("change",e=>{picks.inline=e.target.checked?SAME:picks.body;renderSelection()});
 panel.addEventListener("click",async e=>{
  const b=e.target.closest("button");if(!b)return;
  const {group:id,idx,role:key,fx}=b.dataset;
  if(id!==undefined){selectGroup(id);return}
  if(idx!==undefined){choose(results[+idx]);return}
  if(key){role=key;renderSelection();setTuning(false);return}
  switch(fx){
   case "save":{
    const name=b.dataset.name;
    if(favorites.has(name))favorites.delete(name);else favorites.add(name);
    try{win.localStorage.setItem(favoriteKey,JSON.stringify([...favorites]))}catch{}
    if(group==="saved")draw();else updateRail();
    for(const btn of all('[data-fx=save]'))if(btn.dataset.name===name)save(btn,{name});
    break;
   }
   case "next":case "previous":{
    const i=results.findIndex(isSelected),dir=fx==="next"?1:-1;
    const at=i<0?(dir===1?0:results.length-1):(i+dir+results.length)%results.length;
    choose(results[at]);
    if(at<limit)cards.children[at]?.scrollIntoView({block:"nearest"});
    break;
   }
   case "filters":toggleFilters(filterbar.hidden);break;
   case "clear":query.value=script.value=style.value="";selectGroup("all");break;
   case "load":
    showFonts=!showFonts;
    setPressed(loader,showFonts);loader.querySelector("span").textContent=showFonts?"Samples on":"Load samples";
    loader.title=showFonts?"Stop loading new samples":"Load visible font samples";loader.setAttribute("aria-label",loader.title);
    if(showFonts){for(const card of all(".fx-sample"))observer.observe(card)}else observer.disconnect();
    updateNote();break;
   case "dark":setPressed(b,$(".fx-sheet").classList.toggle("fx-dark"));break;
   case "more":limit+=30;draw(true);break;
   case "reset":picks={...original};role="head";Object.assign(texts,samples);syncText();draw();renderSelection();break;
   case "tune":setTuning(!panel.classList.contains("fx-tuning"));break;
   case "copy":{
    const css=fontSelectionCSS(picks);
    try{await win.navigator.clipboard.writeText(css);notify("Font CSS copied.")}
    catch{const out=$(".fx-code");out.value=css;out.hidden=false;out.select();notify("Select and copy the CSS below.")}
    break;
   }
   case "apply":typography.applySelection(picks,role);onApply();break;
  }
 });
 function shortcut(e){
  if(e.key==="/"&&!editing(e.target)&&!e.metaKey&&!e.ctrlKey&&!e.altKey){
   e.preventDefault();setTuning(false);query.focus();
  }
 }
 doc.addEventListener("keydown",shortcut);
 syncText();draw();renderSelection();
 fontLibrary().then(data=>{
  if(dead)return;
  loading=false;entries=data.entries;complete=data.complete;
  const lookup=new Map([...entries,SAME].map(f=>[f.name,f]));
  pairs=PAIRS.map(([name,head,body,inline])=>({name,picks:{head:lookup.get(head),body:lookup.get(body),inline:lookup.get(inline)}}));
  draw();renderSelection();
 });
 return ()=>{
  dead=true;observer.disconnect();mq.removeEventListener("change",syncFilterPanel);
  doc.removeEventListener("keydown",shortcut);
  for(const link of requested.values())link.remove();
  panel.remove();
 };
}
