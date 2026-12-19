// Asset views are independent of the live design. All catalog data stays local.
import {CATALOG_URLS,buildEntries,searchEntries,previewIcon,makeIconSvg} from "./asset-explorers.mjs";
import {matchCharacters} from "./character-search.mjs";
import {editorFlag} from "./flag-preview.mjs";
import {emojiFacets} from "./emoji-design.mjs";

const paths={
 all:"M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z",
 heart:"M12 21 3 12C-1 6 6 0 12 6C18 0 25 6 21 12Z",
 search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
 shuffle:"M3 6h3c6 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-4-4 4 4-4 4",
 prev:"M15 5 8 12l7 7",next:"M9 5l7 7-7 7",
 copy:"M9 9h12v12H9ZM5 15H3V3h12v2",
 download:"M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
 edit:"M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zM13 15h4v4h-4z",
 dark:"M20 13A8.5 8.5 0 0 1 11 4a8.5 8.5 0 1 0 9 9Z",
 recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2"
};
const icon=k=>`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${paths[k]}"/></svg>`;
const button=(key,title,symbol,text="")=>`<button type="button" data-lex="${key}" title="${title}" aria-label="${title}">${icon(symbol)}${text?"<span>"+text+"</span>":""}</button>`;
const range=(key,label,min,max,step,initial)=>`<label class="lex-range">${label}<output></output><input type="range" data-value="${key}" min="${min}" max="${max}" step="${step}" value="${initial}"></label>`;
const amount=n=>n.toLocaleString("en");
const keyOf=item=>item.glyph??item.name;
const label=item=>item.label??item.name;
const caps=str=>str.charAt(0).toUpperCase()+str.slice(1);
const symbol=item=>/^(?:00A0|202F|2800|200[0-9A]|205F)$/.test(item.hex)?"␣":item.glyph;
const glyphArt=(holder,item)=>{
 const flag=editorFlag(item);
 if(flag)holder.replaceChildren(flag);else holder.textContent=symbol(item);
};
const code=(item,html=false)=>(item.codes??[item.hex]).map(s=>html?"&#x"+s+";":"U+"+s).join(html?"":" ");
const catalogCache=new Map();

async function catalogFor(kind){
 if(kind==="characters")return import("./character-data.mjs").then(module=>({items:module.characters}));
 if(!catalogCache.has(kind)){
  catalogCache.set(kind,fetch(CATALOG_URLS[kind]).then(res=>{
   if(!res.ok)throw new Error("Catalog unavailable");
   return res.json();
  }).then(data=>buildEntries(kind,data)).catch(e=>{catalogCache.delete(kind);throw e}));
 }
 return catalogCache.get(kind);
}
export function libraryMatches(kind,items,query,{category="",tones=false}={}){
 if(kind==="characters"){
  return matchCharacters(items,query,category);
 }
 return searchEntries(items,query,{category,hideSkinTones:kind==="emoji"&&!tones});
}
export function libraryValue(item,format,options={},notices=[]){
 if(format==="html"||format==="unicode")return code(item,format==="html");
 if(item.glyph!==undefined)return item.glyph;
 const notice=notices.slice(0,item.feather?2:1).join("\n\n");
 return makeIconSvg(item,{...options,notice});
}

function template(kind){
 const icons=kind==="icons",emoji=kind==="emoji";
 const copy=icons?"Copy SVG":emoji?"Copy emoji":"Copy character";
 const hexRow=(id,title)=>`<button type="button" class="lex-code" data-lex="${id}" aria-label="Copy ${title}"><span>${title}</span><code></code>${icon("copy")}</button>`;
 return `
 <nav class="lex-rail" aria-label="Library filters">
   <h4>Library</h4><div class="lex-library"></div>
   <h4>Collections</h4><div class="lex-cats"></div>
 </nav>
 <section class="lex-browser" aria-label="Browse ${kind}">
   <div class="lex-query"><label>${icon("search")}<input type="search" placeholder="${icons?"Search icons…":emoji?"Try Dominican Republic, DO, arrows…":"Try box drawing, ≈, or U+2192…"}" aria-label="Search ${kind}" autocomplete="off" spellcheck="false"><kbd>/</kbd></label>
    ${button("shuffle","Shuffle "+kind,"shuffle","Shuffle")}</div>
   <div class="lex-sort"><h3></h3><select aria-label="Collection" class="lex-mobile"></select><span role="status"></span>
     <select aria-label="Sort ${kind}" class="lex-order"><option value="featured">Featured</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></div>
   ${emoji?'<label class="lex-tones"><input type="checkbox"> Include skin-tone variants</label>':""}
   <div class="lex-scroll" tabindex="0" aria-label="Results">
     <div class="lex-grid"></div>
     <div class="lex-empty" hidden><strong></strong><p></p><button type="button" data-lex="clear">Browse all ${kind}</button></div>
     <button type="button" data-lex="more">Show more</button>
   </div>
 </section>
 <aside class="lex-editor" aria-label="Preview and export">
   <div class="lex-top"><h4>Preview</h4><span></span>${button("prev","Previous","prev")}${button("next","Next","next")}${button("dark","Dark preview","dark")}</div>
   <div class="lex-stage"><div aria-hidden="true"></div></div>
   <div class="lex-meta"><div><h3></h3><small></small></div>${button("heart","Add to favorites","heart")}${button("copy",copy,"copy")}${button("edit","Options","edit","Edit")}</div>
   <div class="lex-detail">
    ${icons?`<div class="lex-ranges">${range("size","SVG size",12,128,1,24)}${range("stroke","Stroke",0.5,4,0.25,2)}</div>
     <label class="lex-decorative"><input type="checkbox" checked> Decorative SVG</label>
     <div class="lex-example"><span>Actual size</span><div></div></div>`:
     `<div class="lex-ranges">${range("size","Preview size",24,144,1,100)}
      ${!emoji?'<label>Typeface<select aria-label="Preview font"><option value="symbols">Open symbol fonts</option><option value="studio">Composer inline</option><option value="system-ui">System sans</option><option value="Georgia, serif">Georgia</option><option value="ui-monospace, monospace">Monospace</option></select></label>':""}</div>
      ${hexRow("unicode","Unicode")}${hexRow("html","HTML")}`}
    <div class="lex-exports">${icons?button("download","Download SVG","download","Download SVG"):""}${button("copy",copy,"copy",copy)}</div>
    <p class="lex-credit">${icons?'<a href="https://lucide.dev/">Lucide</a> · <a href="./asset-catalogs/LICENSE-lucide.txt">ISC / Feather notices</a>':emoji?'<a href="https://unicode.org/reports/tr51/">Unicode Emoji</a> · <a href="./asset-catalogs/LICENSE-unicode.txt">Unicode license</a>. Country and region previews: <a href="https://github.com/lipis/flag-icons">Flag Icons</a> (<a href="./asset-catalogs/LICENSE-flags.txt">MIT</a>). Copy gives you the Unicode emoji; its appearance depends on where you paste it.':'Standard Unicode text, with local Noto web fonts for the preview (<a href="./asset-catalogs/fonts/OFL-Noto-Symbols2.txt">OFL</a>). Pasted text uses the destination’s font.'}</p>
   </div>
 </aside>
 <div class="lex-toast" role="status" hidden></div>
 <div class="lex-manual" hidden><label>Copy the selected text<textarea readonly rows="3"></textarea></label><button type="button" data-lex="done">Done</button></div>`;
}

export function mountLibraryExplorer(holder,{kind,font="system-ui"}){
 if(!["icons","emoji","characters"].includes(kind))throw new TypeError("Unknown library");
 const root=document.createElement("div");
 root.className="lex";root.dataset.kind=kind;root.tabIndex=-1;
 holder.replaceChildren(root);
 let disposed=false,timer;
 function notify(message){
  const toast=root.querySelector(".lex-toast");
  if(disposed||!toast)return;
  toast.textContent=message;toast.hidden=false;clearTimeout(timer);timer=setTimeout(()=>toast.hidden=true,1800);
 }
 async function load(){
  root.textContent="Loading "+kind+"…";
  try{
   const catalog=await catalogFor(kind);
   if(!disposed)renderLibrary(root,kind,font,catalog,notify);
  }catch(error){
   if(disposed)return;
   console.error(error);
   root.textContent="The catalog could not load. ";
   const retry=document.createElement("button");
   retry.type="button";retry.textContent="Try again";retry.onclick=load;root.append(retry);
  }
 }
 load();
 return ()=>{disposed=true;clearTimeout(timer);root.remove()};
}

function renderLibrary(root,kind,font,{items,notices,version},notify){
 const icons=kind==="icons",emoji=kind==="emoji";
 const $=selector=>root.querySelector(selector);
 const action=k=>$('[data-lex="'+k+'"]');
 root.innerHTML=template(kind);
 root.style.setProperty("--lex-font",kind==="characters"?"var(--lex-symbol-font)":font);
 root.querySelectorAll("a").forEach(a=>{a.target="_blank";a.rel="noopener noreferrer"});
 if(emoji)$(".lex-credit a").textContent+=" "+version;
 const grid=$(".lex-grid"),scroll=$(".lex-scroll"),search=$("[type=search]"),order=$(".lex-order");
 const category=$(".lex-mobile"),skin=$(".lex-tones input"),stage=$(".lex-stage div");
 const size=$('[data-value=size]'),weight=$('[data-value=stroke]'),decorative=$(".lex-decorative input");
 const byKey=new Map(items.map(item=>[keyOf(item),item]));
 const storage="uitools."+kind+".v1.";
 function stored(id){
  try{const keys=JSON.parse(localStorage.getItem(storage+id));if(Array.isArray(keys))return keys.filter(key=>byKey.has(key))}catch{}
  return [];
 }
 const saved=new Set(stored("saved"));
 let recent=stored("recent"),selected,results=[],offset=0;
 const persist=(id,values)=>{
  try{localStorage.setItem(storage+id,JSON.stringify([...values]))}
  catch{notify("Saved for this session only.")}
 };
 const categories=new Map();
 for(const item of items){
  const key=item.category??item.group;
  if(!categories.has(key))categories.set(key,item);
 }
 const facets=emoji?Object.entries(emojiFacets):[];
 for(const [name,predicate] of facets)categories.set(name,items.find(predicate));
 const names=emoji?[...facets.map(([name])=>name),...Array.from(categories.keys()).filter(k=>!Object.hasOwn(emojiFacets,k))]:Array.from(categories.keys());
 const filters=new Map([["all","All "+kind],["saved","Favorites"],["recent","Recently copied"],...names.map(k=>[k,k])]);
 const nav=new Map();
 for(const [id,text] of filters){
  const b=document.createElement("button");
  b.type="button";b.dataset.collection=id;
  const sample=categories.get(id);
  if(sample){
   const art=document.createElement("i");art.setAttribute("aria-hidden","true");
   if(icons)art.append(previewIcon(sample,2,17));else glyphArt(art,sample);
   b.append(art);
  } else b.innerHTML=icon(id==="saved"?"heart":id);
  const name=document.createElement("span");name.textContent=text;
  b.append(name,document.createElement("small"));
  $(sample?".lex-cats":".lex-library").append(b);
  category.add(new Option(text,id));nav.set(id,b);
 }
 function counts(){
  const totals=new Map();
  for(const item of items){
   if(emoji&&!skin.checked&&item.skinTone)continue;
   for(const id of ["all",item.category??item.group,...facets.filter(([,has])=>has(item)).map(([id])=>id)])totals.set(id,(totals.get(id)||0)+1);
  }
  totals.set("saved",saved.size);totals.set("recent",recent.length);
  for(const [id,b] of nav)b.querySelector("small").textContent=amount(totals.get(id)||0);
 }
 function paint(){
  if(!selected)return;
  const item=selected;
  const n=+size.value;
  const title=caps(label(item));
  $(".lex-meta h3").textContent=title;
  $(".lex-meta h3").title=title;
  $(".lex-meta small").textContent=item.category??item.group;
  $(".lex-top span").textContent=icons?n+" × "+n+" px":emoji?(item.region?item.region.toUpperCase()+" · ":"")+item.subgroup.replaceAll("-"," "):code(item);
  for(const input of root.querySelectorAll("[type=range]"))input.parentElement.querySelector("output").textContent=input.value+" px";
  if(icons){
   stage.replaceChildren(previewIcon(item,+weight.value,Math.min(192,n*5)));
   $(".lex-example div").replaceChildren(previewIcon(item,+weight.value,n));
  }else{
   glyphArt(stage,item);stage.style.fontSize=n+"px";
   action("unicode").querySelector("code").textContent=code(item);
   action("html").querySelector("code").textContent=code(item,true);
   if(!emoji){
    const face=$(".lex-ranges select").value;
    root.style.setProperty("--lex-font",face==="symbols"?"var(--lex-symbol-font)":face==="studio"?font:face);
   }
  }
  const liked=saved.has(keyOf(item));
  action("heart").setAttribute("aria-pressed",String(liked));
  action("heart").title=liked?"Remove from favorites":"Add to favorites";
  action("heart").setAttribute("aria-label",action("heart").title);
 }
 function pick(item,reveal=false){
  if(!item)return;
  selected=item;
  const index=results.indexOf(item);
  if(reveal&&index>=0&&(index<offset||index>=offset+grid.children.length))fill(Math.floor(index/96)*96);
  grid.querySelector('[aria-pressed=true]')?.setAttribute("aria-pressed","false");
  const current=grid.children[index-offset]?.querySelector(".lex-sample");
  current?.setAttribute("aria-pressed","true");
  if(reveal)current?.scrollIntoView({block:"nearest"});
  paint();
 }
 function fill(start){
  offset=start;
  const cards=results.slice(start,start+96).map((item,i)=>{
   const cell=document.createElement("div");
   cell.className="lex-card";cell.dataset.index=String(start+i);
   cell.innerHTML='<button type="button" class="lex-sample" data-lex="pick"><span aria-hidden="true"></span><strong></strong></button>'+button("quick","Copy","copy");
   const b=cell.firstChild,art=b.firstChild;
   if(icons)art.append(previewIcon(item,2,29));else glyphArt(art,item);
   b.lastChild.textContent=caps(label(item));
   b.title=caps(label(item))+(icons?"":" · "+code(item));
   b.setAttribute("aria-pressed",String(item===selected));
   const quick=cell.lastChild;
   quick.title="Copy "+label(item)+(icons?" SVG":"");
   quick.setAttribute("aria-label",quick.title);
   return cell;
  });
  grid.replaceChildren(...cards);
  scroll.scrollTop=0;
  const pager=$(".lex-pager");
  pager.hidden=results.length<=96;
  pager.querySelector(":scope > span").textContent=(start+1)+"–"+(start+cards.length)+" of "+amount(results.length);
  action("back").disabled=!offset;
  action("more").disabled=offset+96>=results.length;
 }
 const pager=document.createElement("div");
 pager.className="lex-pager";
 pager.innerHTML=button("back","Previous page","prev","Previous")+"<span></span>"+button("more","Next page","next","Next");
 action("more").replaceWith(pager);
 function draw(){
  const key=category.value,list=key==="saved"?[...saved]:key==="recent"?recent:null;
  const base=list?list.map(id=>byKey.get(id)):items;
  results=libraryMatches(kind,base,search.value,{category:categories.has(key)?key:"",tones:Boolean(skin?.checked||list)});
  if(order.value!=="featured")results.sort((a,b)=>label(a).localeCompare(label(b),"en")*(order.value==="az"?1:-1));
  for(const [id,b] of nav)b.setAttribute("aria-pressed",String(id===key));
  $(".lex-sort h3").textContent=filters.get(key);
  $(".lex-sort span").textContent=amount(results.length);
  const empty=$(".lex-empty");
  empty.hidden=!!results.length;
  empty.querySelector("strong").textContent=list&&!list.length?"Nothing here yet":"No matching "+kind;
  empty.querySelector("p").textContent=list&&!list.length?(key==="saved"?"Use the heart to save a favorite.":"Your recent copies will appear here."):"Try a different name or collection.";
  for(const key of ["prev","next","shuffle"])action(key).disabled=results.length<2;
  for(const key of ["heart","copy","unicode","html","download"])for(const b of root.querySelectorAll(`[data-lex="${key}"]`))b.disabled=!results.length;
  fill(0);
  if(results.length)pick(results[0]);else{selected=undefined;stage.replaceChildren();$(".lex-meta h3").textContent="Select a result";$(".lex-meta small").textContent="";$(".lex-top span").textContent="";for(const node of root.querySelectorAll(".lex-code code,.lex-example div"))node.replaceChildren();}
 }
 function change(id){
  category.value=id;search.value="";draw();
 }
 function step(delta){
  if(results.length)pick(results[(results.indexOf(selected)+results.length+delta)%results.length],true);
 }
 function value(item,format){
  return libraryValue(item,format,icons?{size:+size.value,weight:+weight.value,decorative:decorative.checked}:{},notices);
 }
 async function copy(item,format){
  const text=value(item,format);if(!text)return;
  try{
   await navigator.clipboard.writeText(text);
   if(!root.isConnected)return;
   const id=keyOf(item);
   recent=[id,...recent.filter(k=>k!==id)].slice(0,32);
   persist("recent",recent);counts();
   notify((format==="html"?"HTML":format==="unicode"?"Unicode":icons?"SVG":caps(label(item)))+" copied");
  }catch{
   if(!root.isConnected)return;
   const field=$(".lex-manual textarea");
   $(".lex-manual").hidden=false;field.value=text;field.focus();field.select();
  }
 }
 function download(){
  const text=value(selected);if(!text)return;
  const link=document.createElement("a");
  link.download=selected.name+".svg";
  link.href=URL.createObjectURL(new Blob([text],{type:"image/svg+xml"}));
  root.append(link);link.click();link.remove();
  setTimeout(()=>URL.revokeObjectURL(link.href),1000);
 }
 function tune(){
  const editing=root.classList.toggle("lex-tuning"),b=action("edit");
  b.querySelector("span").textContent=editing?"Done":"Edit";b.setAttribute("aria-expanded",String(editing));
  b.setAttribute("aria-label",editing?"Back to results":"Options");
 }
 root.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;
  if(b.dataset.collection)return change(b.dataset.collection);
  switch(b.dataset.lex){
   case "pick":case "quick":{
    pick(results[+b.parentElement.dataset.index]);
    if(b.dataset.lex==="quick")copy(selected);
    break;
   }
   case "dark":b.setAttribute("aria-pressed",String(root.classList.toggle("lex-dark")));break;
   case "prev":step(-1);break;
   case "next":step(1);break;
   case "shuffle":step(1+Math.floor(Math.random()*(results.length-1)));break;
   case "back":case "more":{
    fill(offset+(b.dataset.lex==="more"?96:-96));
    pick(results[offset]);grid.querySelector("button")?.focus({preventScroll:true});break;
   }
   case "clear":change("all");break;
   case "heart":{
    const key=keyOf(selected);
    if(saved.has(key))saved.delete(key);else saved.add(key);
    persist("saved",saved);counts();
    if(category.value==="saved")draw();else paint();
    break;
   }
   case "edit":tune();break;
   case "download":download();break;
   case "unicode":case "html":case "copy":copy(selected,b.dataset.lex);break;
   case "done":$(".lex-manual").hidden=true;root.focus({preventScroll:true});break;
  }
 });
 search.oninput=draw;order.onchange=draw;category.onchange=()=>change(category.value);
 if(skin)skin.onchange=()=>{counts();draw()};
 $(".lex-detail").oninput=paint;
 root.addEventListener("keydown",e=>{
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  if(e.key==="Escape"){
   if(!$(".lex-manual").hidden)action("done").click();
   else if(root.classList.contains("lex-tuning"))tune();
   else if(e.target===search&&search.value){search.value="";draw()}
   else return;
  }else if(e.target.matches("input,select,textarea"))return;
  else if(e.key==="ArrowLeft"||e.key==="ArrowRight")step(e.key==="ArrowLeft"?-1:1);
  else if(e.key==="/"&&!root.classList.contains("lex-tuning"))search.focus();
  else return;
  e.preventDefault();
 });
 counts();draw();root.focus({preventScroll:true});
}
