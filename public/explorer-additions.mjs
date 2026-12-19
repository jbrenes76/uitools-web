
import {patterns,image,tile} from "./engine.mjs";
const families={
 quiet:["linen","noise","dots","basket"],
 geometric:["grid","checks","crosses","diamonds","rings","diagonals","deco","tess"],
 organic:["contour","waves","scales","bubbles"],
 expressive:["zig","brick","circuit","stars"]
};
const norm=(s)=>String(s).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const from=(n)=>String.fromCodePoint(parseInt(n,16));
const catalog={
 "Type & punctuation":"2013 en dash|2014 em dash|2022 bullet|2026 ellipsis|2018 left single quotation mark|2019 right single quotation mark apostrophe|201C left double quotation mark|201D right double quotation mark|00AB left guillemet|00BB right guillemet|2032 prime feet minutes|2033 double prime inches seconds|00B7 middle dot|2020 dagger|2021 double dagger|00A7 section sign|00B6 paragraph pilcrow|202F narrow no break space|00A0 no break space",
 "Arrows & marks":"2190 left arrow|2192 right arrow|2191 up arrow|2193 down arrow|2194 left right arrow|2195 up down arrow|2197 up right arrow|2198 down right arrow|21A9 return arrow|21AA forward hook arrow|21D2 double right arrow implies|21BB clockwise arrow|2713 check mark tick|2717 ballot cross|25A1 empty square|25CF filled circle|25CB empty circle|2605 black star|2606 white star|25C6 filled diamond|25B6 play triangle",
 "Math & units":"00B0 degree|00B1 plus minus|00D7 multiplication cross|00F7 division|2212 minus|2260 not equal|2248 approximately equal|2264 less than or equal|2265 greater than or equal|221E infinity|221A square root|2211 summation|2206 increment triangle delta|03C0 pi|03A9 omega ohm|00B5 micro|2030 per mille|00B2 squared superscript two|00B3 cubed superscript three|00BD one half fraction|00BC one quarter fraction|00BE three quarters fraction|2300 diameter sign",
 "Currency & rights":"00A9 copyright|00AE registered trademark|2122 trademark|20AC euro|00A3 pound sterling|00A5 yen yuan|00A2 cent|20B9 rupee|20A9 won|20B1 peso|20BF bitcoin",
 "Accented letters":"00F1 n tilde spanish|00D1 capital N tilde spanish|00E1 a acute|00E9 e acute|00ED i acute|00F3 o acute|00FA u acute|00FC u diaeresis|00E7 c cedilla|00E6 ae ligature|0153 oe ligature|00DF sharp s eszett|00BF inverted question mark spanish|00A1 inverted exclamation mark spanish|00E0 a grave|00E8 e grave|00EA e circumflex",
};
export const characters=Object.entries(catalog).flatMap(([group,items])=>items.split("|").map(item=>{
 const [hex,...words]=item.split(" ");return {group,hex,glyph:from(hex),name:words.join(" ")};
}));
export function findCharacters(q,group=""){
 const exact=characters.filter(x=>(!group||x.group===group)&&x.glyph===q);if(exact.length)return exact;
 const n=norm(q), code=n.match(/^(?:u\+|0x|&#x)?([0-9a-f]{4,6});?$/);
 return characters.filter(x=>(!group||x.group===group)&&(!n||x.glyph===q||code?.[1]===x.hex.toLowerCase()||n.split(/\s+/).every(w=>norm(x.name+" "+x.group).includes(w))));
}
export function findPatterns(q,mood=""){
 const n=norm(q);return Object.entries(patterns).filter(([key,entry])=>{
  const family=entry[3]??key;
  return (!mood||families[mood]?.includes(family))&&(!n||norm(entry[0]+" "+family).includes(n));
 });
}
const el=(tag,text,cls)=>{const o=document.createElement(tag);if(text!==undefined)o.textContent=text;if(cls)o.className=cls;return o};
const button=(text,handler,cls)=>{const o=el("button",text,cls);o.type="button";o.addEventListener("click",handler);return o};
const select=(choices,value)=>{const x=el("select");for(const [k,v] of choices){const option=el("option",v);option.value=k;x.append(option)}x.value=value??"";return x};
const label=(name,input)=>{const l=el("label",name);l.append(input);return l};
const range=(min,max,value)=>Object.assign(el("input"),{type:"range",min,max,value});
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
 const group=select([["","All categories"],...Object.keys(catalog).map(x=>[x,x])]);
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
export function openBackgroundExplorer(container,{colors,theme,pattern,size,strength,onApply,onDownload}){
 const root=shell(container,"PATTERN GALLERY","Set the tone behind the page.","See the pattern on its own, with no page or text on top. Adjust the gallery preview without changing the live page.");
 const search=Object.assign(el("input"),{type:"search",placeholder:"e.g. linen, contours or tiles"});
 const mood=select([["","All patterns"],["quiet","Quiet & tactile"],["geometric","Geometric"],["organic","Organic"],["expressive","Expressive"]]);
 const mode=select([["light","Light"],["dark","Dark"]],theme);
 const scale=range(50,200,size), intensity=range(3,55,strength);
 const toolbar=el("div",undefined,"explorer-filter");toolbar.append(label("Search backgrounds",search),label("Style",mood),label("Gallery theme",mode),label("Scale",scale),label("Intensity",intensity));root.append(toolbar);
 const figure=el("figure",undefined,"pattern-stage"), feature=el("div",undefined,"pattern-feature"),featureTitle=el("figcaption");
 feature.setAttribute("aria-hidden","true");figure.append(feature,featureTitle);root.append(figure);
 const count=el("p",undefined,"explorer-count"),grid=el("div",undefined,"pattern-gallery");
 const controls=el("div",undefined,"explorer-actions gallery-actions");
 const status=el("p",undefined,"explorer-status");status.setAttribute("role","status");
 let selected=pattern,page=0;
 const apply=button("Apply to studio",()=>onApply(selected,Number(scale.value),Number(intensity.value)),"primary");
 const download=button("Download SVG",()=>{
  if(selected==="none")return;const c=colors[mode.value];onDownload(tile(selected,c["tile-ink"]??c.ink,Number(scale.value),Number(intensity.value),c.paper),"ui-tools-"+selected+"-"+mode.value+".svg");
  status.textContent="SVG ready. The live page is unchanged.";
 });
 const pageSize=12;
 const previous=button("Previous",()=>{page--;draw()}),next=button("Next",()=>{page++;draw()});
 controls.append(apply,download,previous,next);root.append(controls,status,count,grid);
 function style(o,key){
  const c=colors[mode.value];o.style.backgroundColor=c.paper;
  o.style.backgroundImage=image(key,c["tile-ink"]??c.ink,Number(scale.value),Number(intensity.value));
  o.style.setProperty("--explorer-paper",c.paper);o.style.setProperty("--explorer-ink",c.ink);
 }
 function draw(rebuild=true){
  const items=findPatterns(search.value,mood.value),start=page*pageSize;
  count.textContent=items.length?(start+1)+"–"+Math.min(items.length,start+pageSize)+" of "+items.length+" patterns":"No matching patterns";
  previous.disabled=page===0;next.disabled=start+pageSize>=items.length;download.disabled=selected==="none";
  featureTitle.textContent=patterns[selected][0];style(feature,selected);
  if(!rebuild){for(const b of grid.children)b.setAttribute("aria-pressed",String(b.dataset.key===selected));return;}
  grid.replaceChildren();
  for(const [key,[title]] of items.slice(start,start+pageSize)){
   const card=button(undefined,()=>{selected=key;draw(false)},"pattern-gallery-card"), swatch=el("span",undefined,"pattern-gallery-art");
   swatch.setAttribute("aria-hidden","true");style(swatch,key);card.dataset.key=key;card.setAttribute("aria-pressed",String(key===selected));
   card.append(swatch,el("strong",title));grid.append(card);
  }
 }
 for(const control of [search,mood])control.addEventListener(control===search?"input":"change",()=>{page=0;draw()});
 for(const control of [mode,scale,intensity])control.addEventListener(control===mode?"change":"input",draw);
 draw();search.focus({preventScroll:true});
}
