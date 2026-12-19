
import {patterns,categoryOf,matchPatterns} from "./engine.mjs";
export {openBackgroundExplorer} from "./background-explorer.mjs";
const families={
 quiet:["linen","noise","dots","basket"],
 geometric:["grid","checks","crosses","diamonds","rings","diagonals","deco","tess"],
 organic:["contour","waves","scales","bubbles"],
 expressive:["zig","brick","circuit","stars"]
};
import {characters,findCharacters} from "./character-data.mjs";
export {characters,findCharacters};
export function findPatterns(q,mood=""){
 const keys=Object.keys(patterns).filter(key=>!mood||families[mood]?.includes(patterns[key][3])||categoryOf(key)===mood);
 return matchPatterns(keys,q).map(key=>[key,patterns[key]]);
}
const el=(tag,text,cls)=>{const o=document.createElement(tag);if(text!==undefined)o.textContent=text;if(cls)o.className=cls;return o};
const button=(text,handler,cls)=>{const o=el("button",text,cls);o.type="button";o.addEventListener("click",handler);return o};
const select=(choices,value)=>{const x=el("select");for(const [k,v] of choices){const option=el("option",v);option.value=k;x.append(option)}x.value=value??"";return x};
const label=(name,input)=>{const l=el("label",name);l.append(input);return l};
function shell(container,kicker,title,description){
 const root=el("section",undefined,"studio-explorer");const intro=el("header",undefined,"explorer-hero");
 intro.append(el("p",kicker,"eyebrow"),el("h3",title),el("p",description));root.append(intro);container.replaceChildren(root);return root;
}
function copyArea(root){
 const status=el("p",undefined,"explorer-status");status.setAttribute("role","status");
 const manual=el("textarea");manual.rows=3;manual.readOnly=true;manual.hidden=true;manual.setAttribute("aria-label","Text to copy manually");
 return {status,manual,async copy(value,label){
  try{await navigator.clipboard.writeText(value);manual.hidden=true;status.textContent=label+" copied."}
  catch{manual.hidden=false;manual.value=value;manual.focus();manual.select();status.textContent="Select and copy "+label.toLowerCase()+" manually."}
 }};
}
export function openCharacterExplorer(container,font){
 const root=shell(container,"TYPE DETAILS","Find the right character.","Search by name, character, or Unicode code point. Samples use your current inline font, with system fallback when needed.");
 root.style.setProperty("--glyph-font",font);
 const search=Object.assign(el("input"),{type:"search",placeholder:"e.g. em dash, ñ or U+2026"});
 const group=select([["","All categories"],...[...new Set(characters.map(x=>x.group))].map(x=>[x,x])]);
 const toolbar=el("div",undefined,"explorer-filter");toolbar.append(label("Search characters",search),label("Category",group));root.append(toolbar);
 const count=el("p",undefined,"explorer-count"), grid=el("div",undefined,"glyph-grid");
 const {status,manual,copy}=copyArea(root);root.append(count,grid,status,manual);
 function draw(){
  const entries=findCharacters(search.value,group.value);count.textContent=entries.length+" characters";grid.replaceChildren();
  for(const x of entries){
   const item=el("article",undefined,"glyph-card"), glyph=el("span",x.hex==="00A0"||x.hex==="202F"?"␣":x.glyph,"glyph-art");
   glyph.setAttribute("aria-hidden","true");
   item.append(glyph,el("strong",x.name),el("code","U+"+x.hex));
   const tools=el("div",undefined,"explorer-actions");
   const copyGlyph=button("Copy",()=>copy(x.glyph,x.name));copyGlyph.setAttribute("aria-label","Copy "+x.name);
   const copyHtml=button("HTML",()=>copy("&#x"+x.hex+";","HTML entity"));copyHtml.setAttribute("aria-label","Copy HTML entity for "+x.name);tools.append(copyGlyph,copyHtml);
   item.append(tools);grid.append(item);
  }
 }
 search.addEventListener("input",draw);group.addEventListener("change",draw);draw();search.focus({preventScroll:true});
}
