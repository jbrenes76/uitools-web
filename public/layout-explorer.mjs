import {layoutPresets} from "./layout-presets.mjs";
import {sheet} from "./engine.mjs";

const icons={
 "All layouts":"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
 Favorites:"M12 20.5 3.6 12C-1.4 6 6 .2 12 6c6-5.8 13.4 0 8.4 6Z",
 Editorial:"M3 4h18v16H3zM7 8h10M7 12h10M7 16h6",
 "Landing pages":"M3 4h18v16H3zM3 9h18M3 14h18M12 14v6",
 Portfolios:"M3 4h18v16H3zM4 18l6-7 5 5 3-4 3 4M15 8a1 1 0 1 0 2 0a1 1 0 1 0-2 0",
 Dashboards:"M3 4h7v16H3zM14 4h7v7h-7zM14 15h7v5h-7z",
 search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
 shuffle:"M3 6h3c6 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-4-4 4 4-4 4",
 desktop:"M2 4h20v13H2zM12 17v4m-5 0h10",tablet:"M5 2h14v20H5zM11 19h2",phone:"M7 2h10v20H7zM11 19h2",
 edit:"M3 7h3m4 0h11M3 17h11m4 0h3M6 5h4v4H6zM14 15h4v4h-4z",
 arrow:"M3 12h18m-6-6 6 6-6 6"
};
const icon=key=>'<svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"><path d="'+icons[key]+'"/></svg>';
const filters=["All layouts","Favorites","Landing pages","Editorial","Portfolios","Dashboards"];
const sizes={desktop:1120,tablet:768,phone:390};
const storage="uitools.layouts.favorites.v1";
const schemes=[
 ["#fae9da","#a83822","#35251b"],["#dcebe7","#237467","#143b34"],["#e5e6f3","#5f5796","#242951"],
 ["#f7e7cd","#b86726","#483020"],["#dce9f7","#346795","#18324b"],["#f9e3e5","#b34262","#522c37"]
];
// Draw miniature editorial page mockups from the same areas used by the export.
function diagram(preset){
 const [paper,ink,text]=schemes[layoutPresets.indexOf(preset)%schemes.length];
 const {grid,settings}=preset,w=settings.frame==="narrow"?126:settings.frame==="fluid"?184:162;
 const dots=(x,y,r,color)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
 const rect=(x,y,w,h,c,r=1,a=1)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" opacity="'+a+'" fill="'+c+'"/>';
 const origin=110-w/2, cols=grid[0].length, gap=4, col=(w+gap)/cols;
 const weights=grid.map(row=>row.includes("i")?1.85:row.includes("v")?1.45:(row.includes("f")||row.includes("x")) ? .65 : 1.1);
 const step=(98-gap*(grid.length-1))/weights.reduce((a,b)=>a+b,0);
 const areas={};
 let y=36;
 for(const [index,row] of grid.entries()){
  const h=step*weights[index];
  [...row].forEach((ch,j)=>{
   const x=origin+col*j;
   const box=areas[ch]??={x,y};
   box.w=x+col-gap-box.x;
   box.h=y+h-box.y;
  });
  y+=h+gap;
 }
 let svg=rect(0,0,220,152,paper,0)+rect(origin-8,10,w+16,132,"#fff",4)+dots(origin+3,22,3,ink)+rect(origin+9,21,22,2.4,text)+rect(origin+w-39,21,10,2,text)+rect(origin+w-25,21,10,2,text)+rect(origin+w-11,21,10,2,ink)+rect(origin,29,w,.9,text,0,.19);
 for(const [key,{x,y,w,h}] of Object.entries(areas)){
  if(key==="v"){
   svg+=rect(x,y,w,h,ink,2,.19)+dots(x+w*.7,y+h*.33,Math.min(w*.11,h*.2),ink)+
    '<path d="M'+x+' '+(y+h)+'l'+w*.36+' '+(-h*.67)+' '+w*.27+' '+(h*.37)+' '+w*.18+' '+(-h*.18)+' '+w*.19+' '+(h*.48)+'Z" fill="'+ink+'"/>';
  }else if(key==="a"||key==="b"){
   svg+=rect(x,y,w,h,ink,2,key==="a" ? .18 : .1)+rect(x+4,y+h*.25,w*.44,h*.16,text)+rect(x+4,y+h*.57,w*.74,h*.11,text,1,.46);
  }else if(key==="f"||key==="x"){
   const bw=key==="f"?w:Math.min(w,38);
   svg+=rect(x+(settings.align==="center"?(w-bw)/2:0),y,bw,h,ink,Math.min(h/2,3),key==="f" ? .15 : 1);
  }else{
   const start=ratio=>x+(settings.align==="center"?w*(1-ratio)/2:0);
   svg+=rect(start(.72),y+h*.15,w*.72,h*.23,text)+rect(start(.88),y+h*.55,w*.88,h*.095,text,1,.42)+rect(start(.58),y+h*.77,w*.58,h*.095,text,1,.42);
  }
 }
 return '<svg aria-hidden="true" viewBox="0 0 220 152">'+svg+'</svg>';
}
const heart='<button type="button" data-lx="save">'+icon("Favorites")+'</button>';
function slider(id,label,min,max,step=2){
 return '<label>'+label+'<output for="lx-'+id+'"></output><input type="range" id="lx-'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" data-setting="'+id+'"></label>';
}
const markup=`
<nav class="lx-rail" aria-label="Layout collections">
 <div class="lx-small">Library</div><div class="lx-groups"></div>
 <div class="lx-small">Collections</div><div class="lx-types"></div>
 <div class="lx-note"><strong>Responsive grids</strong><p>Switch device sizes to see how columns stack. Your own blocks stay together in every layout.</p></div>
</nav>
<section class="lx-browser" aria-label="Layout gallery">
 <div class="lx-find"><label>${icon("search")}<input type="search" placeholder="Search layouts…" aria-label="Search layouts"><kbd>/</kbd></label>
 <button type="button" data-lx="shuffle" aria-label="Shuffle layouts">${icon("shuffle")}<span>Shuffle</span></button></div>
 <div class="lx-sort"><h3></h3><select class="lx-filter" aria-label="Layout collection"></select>
 <span class="lx-count" role="status"></span><select class="lx-order" aria-label="Sort layouts"><option>Featured</option><option>Name A–Z</option><option>Name Z–A</option></select></div>
 <div class="lx-scroll" tabindex="0" aria-label="Layout results">
  <div class="lx-cards"></div>
  <div hidden class="lx-empty"><h3></h3><p></p><button type="button" data-lx="clear">Browse all layouts</button></div>
 </div>
</section>
<aside class="lx-editor" aria-label="Layout preview and controls">
 <div class="lx-head"><span class="lx-small">Preview</span><span class="lx-size"></span>
 ${Object.keys(sizes).map(device=>'<button type="button" data-lx="device" value="'+device+'" title="Preview '+device+'" aria-label="Preview '+device+'">'+icon(device)+'</button>').join("")}</div>
 <div class="lx-window" tabindex="0" aria-label="Scrollable page preview"><div class="lx-height"><div class="lx-shadow" inert></div></div></div>
 <div class="lx-meta"><h3 aria-live="polite"></h3>${heart}<button type="button" data-lx="edit" aria-expanded="false">${icon("edit")}<span>Edit</span></button></div>
 <p class="lx-guide"></p>
 <div class="lx-adjust">
 <div class="lx-row"><strong>Page settings</strong><button type="button" data-lx="reset">Reset</button></div>
 <div class="lx-options">
  <label>Page width<select data-setting="frame"><option value="fluid">Fluid</option><option value="contained">Max 960 px</option><option value="narrow">Max 680 px</option></select></label>
  <label>Alignment<select data-setting="align"><option value="left">Left</option><option value="center">Center</option></select></label>
  ${slider("gutter","Padding",0,64)}${slider("spacing","Gap",8,48)}${slider("width","Reading width",34,72,1)}
 </div></div>
 <button type="button" data-lx="apply">Apply to Composer ${icon("arrow")}</button>
</aside>`;

export function mountLayoutExplorer(root,{state,onApply}){
 const el=document.createElement("div");
 el.className="lx-workspace";
 el.innerHTML=markup;root.replaceChildren(el);
 const $=sel=>el.querySelector(sel), $$=sel=>el.querySelectorAll(sel);
 const search=$(".lx-find input"),order=$(".lx-order"),filter=$(".lx-filter"),cards=$(".lx-cards");
 const host=$(".lx-shadow"),stage=$(".lx-window"),shadow=host.attachShadow({mode:"open"});
 const css=document.createElement("style"),page=document.createElement("main");
 const frame=document.querySelector("#preview .demo").cloneNode(true);
 frame.querySelectorAll(".remove-part").forEach(n=>n.remove());
 frame.classList.add("ui-panel");
 const h=frame.querySelector(".demo-intro h2");
 if(h){const heading=document.createElement("h1");heading.textContent=h.textContent;h.replaceWith(heading)}
 page.className="ui-page";page.dataset.theme=state.theme;page.append(frame);shadow.append(css,page);
 let selected=layoutPresets.find(p=>p.id===state.layoutId)??layoutPresets[0], settings={...selected.settings};
 if(state.layoutId===selected.id)for(const key in settings)settings[key]=state[key]??settings[key];
 let saved=new Set(),results=[],device="desktop";
 try{const ids=JSON.parse(localStorage.getItem(storage));if(Array.isArray(ids))saved=new Set(ids.filter(id=>layoutPresets.some(p=>p.id===id)))}catch{}
 for(const [index,key] of filters.entries()){
  const b=document.createElement("button");
  b.type="button";b.value=key;b.dataset.lx="filter";b.innerHTML=icon(key)+key+'<small></small>';
  $(index<2?".lx-groups":".lx-types").append(b);
  filter.add(new Option(key,key));
 }
 function fit(){
  const scale=Math.min(1,stage.clientWidth/sizes[device]);
  host.style.transform='scale('+scale+')';
  $(".lx-height").style.height=Math.ceil(host.offsetHeight*scale)+"px";
 }
 const observer=new ResizeObserver(fit);
 observer.observe(host);observer.observe(stage);
 function paint(){
  css.textContent=sheet({...state,...settings})+'\n.ui-page{min-height:0;padding:'+settings.gutter+'px}';
  host.style.width=sizes[device]+"px";fit();
  $(".lx-size").textContent=sizes[device]+" px";
  for(const b of $$('[data-lx="device"]'))b.setAttribute("aria-pressed",b.value===device);
  for(const output of $$(".lx-options output")){
   const key=output.nextElementSibling.dataset.setting;
   output.textContent=settings[key]+(key==="width"?" ch":" px");
  }
 }
 function heartState(b,p){
  const label=(saved.has(p.id)?"Remove from favorites, ":"Add to favorites, ")+p.name;
  b.setAttribute("aria-pressed",saved.has(p.id));b.setAttribute("aria-label",label);b.title=label;
 }
 function highlight(){
  for(const b of $$("[data-lx=card]"))b.setAttribute("aria-pressed",b.value===selected.id);
  heartState($(".lx-meta [data-lx=save]"),selected);
 }
 function select(p,reset=true){
  selected=p;if(reset)settings={...p.settings};
  $(".lx-meta h3").textContent=p.name;$(".lx-guide").textContent=p.guide;
  for(const control of $$("[data-setting]"))control.value=settings[control.dataset.setting];
  highlight();paint();stage.scrollTop=0;
 }
 function browse(reset=true){
  const words=search.value.trim().toLowerCase().split(/\s+/);
  const includes=(p,key)=>key==="All layouts"||p.category===key||key==="Favorites"&&saved.has(p.id);
  for(const b of $$("[data-lx=filter]")){
   b.querySelector("small").textContent=layoutPresets.filter(p=>includes(p,b.value)).length;
   b.setAttribute("aria-pressed",b.value===filter.value);
  }
  results=layoutPresets.filter(p=>includes(p,filter.value)&&words.every(word=>[p.name,p.guide,p.category,p.settings.frame,p.grid[0].length+" columns"].join(" ").toLowerCase().includes(word)));
  if(order.selectedIndex)results.sort((a,b)=>a.name.localeCompare(b.name)*(order.selectedIndex===1?1:-1));
  $(".lx-sort h3").textContent=filter.value;
  $(".lx-count").textContent=results.length;
  cards.replaceChildren();
  for(const p of results){
   const div=document.createElement("div");
   div.innerHTML='<button type="button" data-lx="card" value="'+p.id+'">'+diagram(p)+'<strong>'+p.name+'</strong></button>'+heart;
   const save=div.lastElementChild;save.value=p.id;
   heartState(save,p);cards.append(div);
  }
  $(".lx-empty").hidden=!!results.length;
  const noSaved=filter.value==="Favorites"&&!saved.size;
  $(".lx-empty h3").textContent=noSaved?"No favorites yet":"No matching layouts";
  $(".lx-empty p").textContent=noSaved?"Select a heart to save a layout in this browser.":"Try another search or collection.";
  $('[data-lx="shuffle"]').disabled=!results.length;
  if(reset)$(".lx-scroll").scrollTop=0;
  highlight();
 }
 search.addEventListener("input",()=>browse());order.onchange=()=>browse();
 filter.onchange=()=>{search.value="";browse()};
 for(const c of $$("[data-setting]"))c.addEventListener("input",()=>{
  settings[c.dataset.setting]=c.type==="range"?Number(c.value):c.value;paint();
 });
 el.addEventListener("click",e=>{
  const b=e.target.closest("[data-lx]");if(!b)return;
  const p=layoutPresets.find(p=>p.id===b.value)??selected;
  switch(b.dataset.lx){
   case "apply": onApply({...settings});break;
   case "card": select(p);break;
   case "reset": select(selected);break;
   case "device":device=b.value;paint();stage.scrollTop=0;break;
   case "filter":filter.value=b.value;filter.onchange();break;
   case "clear":filter.selectedIndex=0;filter.onchange();search.focus();break;
   case "save":{
    if(saved.has(p.id))saved.delete(p.id);else saved.add(p.id);
    try{localStorage.setItem(storage,JSON.stringify([...saved]))}catch{}
    browse(false);
    if(b.value)(cards.querySelector('[data-lx=save][value="'+p.id+'"]')??search).focus({preventScroll:true});
    break;
   }
   case "shuffle":{
    const pool=results.filter(x=>x!==selected);
    const choice=pool[Math.floor(Math.random()*pool.length)]??results[0];
    select(choice);
    cards.querySelector('[value="'+choice.id+'"]').scrollIntoView({block:"nearest"});break;
   }
   case "edit":{
    const edit=el.classList.toggle("lx-tune");
    b.setAttribute("aria-expanded",edit);b.querySelector("span").textContent=edit?"Browse":"Edit";break;
   }
  }
 });
 const shortcut=e=>{
  if(e.key==="/"&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.closest("input,textarea,select,[contenteditable]")&&search.getClientRects().length){
   e.preventDefault();search.focus();
  }
 };
 document.addEventListener("keydown",shortcut);
 browse();select(selected,false);
 return ()=>{observer.disconnect();document.removeEventListener("keydown",shortcut)};
}
