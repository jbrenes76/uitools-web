import {art} from "./postcard.mjs";
// Paired theme palettes. Order: paper, surface, accent, pattern, ink.
import {normalizeHex, harmonyPalette, tonePalette, hexToHsl, hslToHex} from "./color-tools.mjs";
import {ratio, buttonText} from "./engine.mjs";

const collections={
 Coastal:[
  "Samaná Bay fff5e1 f8cf96 f06a3d 2f9191 153e48",
  "Sea glass f0faf4 c7e8da 208783 80b8a5 143134",
  "Yacht club f6f6ed b8cfea dc5548 34619d 122747",
  "Lagoon eaf9f7 b0e4ed 217bca 1cb2ab 173351",
  "Lighthouse f8f4ea ead9c2 c33a2b 6c8b9c 19283c",
  "Salt air f5f8fd cfd9ee 6977c6 779da6 212449",
  "Sandbar fef9e9 e5e2c4 d8902f 4a9894 1a4d50",
  "Deep dive f0f6ff b0d7df 1c62a0 335175 081d34"
 ],
 Botanical:[
  "Palm house f4f4db d5daa4 e79731 63945a 163e39",
  "Fern frond ecf3e9 b7d2ad 227559 759760 173221",
  "Wild mint f4fff5 c8e9d3 28a179 76bfab 173e38",
  "Olive grove f6f4e6 dad9b5 8f4e32 77803b 30351e",
  "Tea garden f3f6ea dbe4c2 789f31 42917f 1c392e",
  "Cactus bloom f9f1db eac095 c34b61 41988a 143f38",
  "Eucalyptus f5f9f5 cce3df 337968 819c93 283e3c",
  "Canopy f8f5dc bed59e 43834b 316660 112c2b"
 ],
 Pastel:[
  "Lilac milk fdf7ff e4ccf8 8258c0 e998b1 39264f",
  "Peach fizz fff7f1 ffd4ba ef8066 e5a466 502e3b",
  "Gelato fff3f6 efc4db 799de5 82c5ba 383052",
  "Daydream f8faff cddaf5 8a72dc b99cdc 322952",
  "Rosewater fff8f8 f3d2d4 c0768d df96a2 4f2736",
  "Soft lemon fffce2 f1e99c 79a29d aec4a8 37402e",
  "Periwinkle f4f2ff d8d9ff 6376ca 91b8cf 2c2d52",
  "Cotton candy fff4f9 f5cde0 d9689f 8fa8ed 45265e"
 ],
 Vivid:[
  "Electric blue f5f9ff b7d8ff 004bed 7c4fff 101638",
  "Tropical punch fff4db ffd33d f5315c 8425cc 301450",
  "Signal orange f6f6ef e5e1d9 ff5418 6f7b9a 191c27",
  "Lime light f6ffe8 d8f98c 53d177 3c51e5 16152b",
  "Ultraviolet f5f4ff d5affa 6323e7 e34dd3 220c44",
  "Candy apple fff1ed ffbbac d40535 7421ae 320c33",
  "Acid wash f4ffe9 b6ed56 007a7e 59cdce 022835",
  "Pop art fefbe9 fdda35 ff4834 1058d8 12162c"
 ],
 Earth:[
  "Adobe walls fcf3e2 eac493 b34729 8d644b 42261d",
  "Ochre hill fff9ef ebd6ac c1832d 955932 402a23",
  "Red canyon f9ede2 dfac94 ac3a28 5c5b67 431d1b",
  "Coffee house f7f0e5 e5d1b3 8c4a32 ab9569 351f16",
  "Volcanic ash f1eeeb d7ceca d36943 706461 2c2524",
  "River stone f8f5f0 ddd3c8 4d756c b38870 332d27",
  "Cinnamon fff2de ecb98b bd6830 853c2e 3c2021",
  "Clay kiln f9f5e9 deb992 bd5840 798e7b 302c23"
 ],
 Dusk:[
  "Afterglow fff0de f8bc90 e55865 8253aa 31204c",
  "Blue hour f1f4ff b8c9f1 5755b6 384981 101b44",
  "Mulberry fbf0f3 e6bdd1 93235c 6c497b 311734",
  "Twilight f7f0ff e1c0f2 c75b93 635caf 221c49",
  "Golden hour fff4cd ffc575 ed7539 b24249 4b2631",
  "Northern sky effafe b9dcf3 019399 4e6baf 1b234a",
  "Evening mist f7f4fa d6cfdf 826d9f 5b7586 222435",
  "Last light ffefe7 e5b0aa b93658 664c81 292244"
 ],
 Neutral:[
  "Newsroom faf9f6 e2dfd7 55524c 9c9890 1d1e1c",
  "Graphite f6f7f8 e3e6eb 393f4a 8b929e 171b24",
  "Parchment fcf7ea eadfc5 806342 a3977c 383020",
  "Black and white ffffff e6e6e6 050505 959595 181818",
  "Silver mist f1f6f7 d3dfe2 546a71 9aa9af 203238",
  "Cocoa dust f8f3ec ebddcf 796256 ab907c 352720",
  "Soft charcoal f5f3f4 ddd7da 6b5c66 9c8e94 33272c",
  "Stoneware f6f6ec e4e3d4 656756 989886 2e3029"
 ]
};
const roles={paper:"Paper",surface:"Surface",accent:"Accent","tile-ink":"Pattern",ink:"Text"};
const keys=Object.keys(roles);
const themes=["light","dark"];
const expand=c=>({...c,surface:c.surface??c.paper,"tile-ink":c["tile-ink"]??c.ink});
const pair=colors=>Object.fromEntries(themes.map(t=>[t,expand(colors[t])]));
export const colorLibrary=Array.from({length:8},(_,i)=>Object.entries(collections).map(([collection,rows])=>{
 const row=rows[i].split(" "),codes=row.splice(-5),name=row.join(" ");
 const light=Object.fromEntries(keys.map((k,index)=>[k,"#"+codes[index]]));
 const dark={paper:light.ink,surface:tonePalette(light.ink)[3].hex,ink:light.paper,
  accent:tonePalette(light.accent)[1].hex,"tile-ink":tonePalette(light["tile-ink"])[1].hex};
 return {name,collection,colors:{light,dark}};
})).flat();

export function paletteCSS(colors){
 return themes.map(t=>{
  const c=expand(colors[t]);
  return (t==="light"?":root, ":"")+'[data-theme="'+t+'"] {\n'+
   [...keys,"button-text"].map(k=>'  --'+k+': '+(k==="button-text"?buttonText(c.accent):c[k])+';').join('\n')+'\n}';
 }).join("\n\n");
}
const paths={
 all:"M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
 heart:"M12 20.5 3.6 12C-1.4 6 6 .2 12 6c6-5.8 13.4 0 8.4 6Z",
 search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",
 shuffle:"M3 6h3c6 0 6 12 12 12h3m-4-4 4 4-4 4M3 18h3q2 0 4-3M14 9q2-3 4-3h3m-4-4 4 4-4 4",
 mix:"M12 4a6 6 0 1 1-.01 0M7 10a6 6 0 1 1-.01 0M17 10a6 6 0 1 1-.01 0",
 sample:"m14 5 5 5m-7-3 5 5-10 10H2v-5zM15 6l3-3a2 2 0 0 1 3 3l-3 3",
 undo:"M4 5v6h6m-6 0a8 8 0 1 1 2 7",copy:"M8 8h12v13H8zM4 16V3h12",
 code:"m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18",arrow:"M3 12h18m-6-6 6 6-6 6",
 edit:"m3 17 14-14 4 4-14 14H3zm11-11 4 4",sun:"M12 7a5 5 0 1 1-.01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1",
 moon:"M20 14A9 9 0 0 1 10 4a9 9 0 1 0 10 10Z"
};
const icon=k=>'<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const modes={all:"All palettes",heart:"Favorites",mix:"Harmonies",sample:"Image sampler",...Object.fromEntries(Object.keys(collections).map(k=>[k,k]))};
const options=obj=>Object.entries(obj).map(([v,l])=>'<option value="'+v+'">'+l+'</option>').join("");
const template=`
<nav class="ce-nav" aria-label="Color library"></nav>
<section class="ce-browser" aria-label="Color palettes and tools">
 <div class="ce-find"><label>${icon("search")}<input type="search" aria-label="Search palettes" placeholder="Search palettes, colors or hex…"><kbd>/</kbd></label>
 <button data-ce="shuffle" aria-label="Shuffle palettes">${icon("shuffle")}<span>Shuffle</span></button></div>
 <div class="ce-head"><h3></h3><select aria-label="Palette collection" class="ce-choice">${options(modes)}</select><span class="ce-count" role="status"></span>
 <select aria-label="Sort palettes" class="ce-sort">${options({featured:"Featured",name:"Name A–Z",contrast:"Contrast"})}</select></div>
 <div class="ce-scroll" tabindex="0" aria-label="Palette results">
  <div class="ce-library"></div>
  <section class="ce-tool" hidden>
   <div class="ce-harmony">
    <label>Base color <input type="color" aria-label="Harmony base color"></label><button data-ce="accent">Use accent</button>
    <label>Harmony<select aria-label="Harmony mode">${options({complementary:"Complementary",analogous:"Analogous",triadic:"Triadic",split:"Split complementary",tetradic:"Tetradic"})}</select></label>
    <div class="ce-wheel" aria-hidden="true"></div>
    <label>Hue <input type="range" min="0" max="359" aria-label="Base hue"></label>
   </div>
   <div class="ce-image">
    <label>Choose an image <input type="file" accept="image/png,image/jpeg,image/webp,image/avif"></label>
    <p>Sample a pixel by clicking the image. Use the arrow keys to fine-tune the position. Your image stays on this device.</p>
    <canvas tabindex="0" aria-label="Image color sampler" hidden></canvas>
    <output></output>
   </div>
   <div class="ce-role"><label>Assign a swatch to<select aria-label="Assign swatch to">${options(roles)}</select></label></div>
   <div class="ce-swatches"></div><h4>Tints &amp; shades</h4><div class="ce-shades"></div>
  </section>
 </div>
</section>
<aside class="ce-editor" aria-label="Palette preview">
 <div class="ce-mode"><span class="ce-label">Preview</span><div>${themes.map(t=>'<button data-ce="'+t+'">'+icon(t==="light"?"sun":"moon")+(t==="light"?"Light":"Dark")+'</button>').join("")}</div></div>
 <div class="ce-postcard">${art}<div><strong>Bahía de Samaná</strong><span>Explore ${icon("arrow")}</span></div></div>
 <div class="ce-title"><h3></h3><button data-ce="edit">${icon("edit")}<span>Edit</span></button></div>
 <div class="ce-details"><div class="ce-row"><b>Palette colors</b><button data-ce="reset" title="Restore the original Composer colors">${icon("undo")}Reset</button></div>
 <div class="ce-inputs">${keys.map(k=>'<div data-role="'+k+'"><input type="color" aria-label="'+roles[k]+' color"><label>'+roles[k]+'<input type="text" aria-label="'+roles[k]+' hex" spellcheck="false" autocomplete="off" maxlength="7"></label><button data-ce="hex" aria-label="Copy '+roles[k]+' hex" title="Copy hex">'+icon("copy")+'</button></div>').join("")}</div>
 <p class="ce-error" role="alert" hidden>Enter a 3- or 6-digit hex color.</p>
 <div class="ce-checks"><div class="ce-row"><b>Contrast</b><small>WCAG AA · Normal text</small></div><div></div></div>
 <div class="ce-actions"><button data-ce="css">${icon("code")}Copy CSS</button><button data-ce="apply">Apply to Composer ${icon("arrow")}</button></div>
 <textarea readonly hidden aria-label="Copy palette manually" rows="3"></textarea>
 </div>
</aside>
<div class="ce-toast" hidden role="status"></div>`;

const favoriteKey="ui-tools.palette-favorites.v1";
const colorNames=["red","orange","yellow","lime","green","mint","cyan teal","blue","blue","purple violet","magenta","pink"];
function keywords(hex){
 const [h,s,l]=hexToHsl(hex);
 return [hex,l<.17?"black":l>.89?"white":"",s<.14?"gray grey":colorNames[Math.round(h/30)%12]].join(" ");
}

export function mountColorExplorer(root,{colors,theme,onApply}){
 const el=document.createElement("div");
 el.className="ce-shell";
 el.innerHTML=template;
 root.replaceChildren(el);
 const $=q=>el.querySelector(q), all=q=>[...el.querySelectorAll(q)], action=k=>$('[data-ce="'+k+'"]');
 const grid=$(".ce-library"),search=$(".ce-find input"),nav=$(".ce-nav"),choice=$(".ce-choice"),sort=$(".ce-sort");
 const canvas=$("canvas"),file=$('[type="file"]'),readout=$(".ce-image output"),picker=$(".ce-harmony input"),hue=$('[type="range"]');
 let active=colors.light.paper==="#faf8f1"&&colors.light.accent==="#a33520"&&colors.light.ink==="#201c17"&&!colors.light.surface&&!colors.light["tile-ink"]&&colors.dark.paper==="#201b1a"&&colors.dark.ink==="#f7ebdc"&&colors.dark.accent==="#ec9479"&&!colors.dark.surface&&!colors.dark["tile-ink"]?colorLibrary[0]:null;
 let draft=pair(active?.colors??colors),mode="all",matches=[],timer,dirty=false,loaded=false,x=0,y=0,sample=draft[theme].accent,request=0;
 let saved=new Set();
 try{
  const values=JSON.parse(localStorage.getItem(favoriteKey));
  if(Array.isArray(values))saved=new Set(values.filter(name=>colorLibrary.some(p=>p.name===name)));
 }catch{}
 const toast=msg=>{
  const notice=$(".ce-toast");notice.textContent=msg;notice.hidden=false;
  clearTimeout(timer);timer=setTimeout(()=>notice.hidden=true,1900);
 };
 function copy(text){
  const manual=$("textarea");manual.hidden=true;
  (async()=>{
   try{await navigator.clipboard.writeText(text);toast("Copied to clipboard");}
   catch{manual.value=text;manual.hidden=false;manual.focus();manual.select();toast("Select and copy the text below");}
  })();
 }
 for(const [label,entries] of [["Library",["all","heart"]],["Tools",["mix","sample"]],["Collections",Object.keys(collections)]]){
  const group=document.createElement("div");
  group.innerHTML='<div class="ce-label">'+label+'</div>'+entries.map(k=>{
   const entry=colorLibrary.find(p=>p.collection===k);
   const glyph=entry?'<i style="background:'+entry.colors.light.accent+'"></i>':icon(k);
   return '<button data-group="'+k+'">'+glyph+modes[k]+'<small>'+(entry?collections[k].length:k==="all"?colorLibrary.length:"")+'</small></button>';
  }).join("");
  nav.append(group);
 }
 function drawList(){
  const isTool=mode==="mix"||mode==="sample";
  choice.value=mode;
  $(".ce-tool").hidden=!isTool;$(".ce-harmony").hidden=mode!=="mix";$(".ce-image").hidden=mode!=="sample";
  $(".ce-find").hidden=sort.hidden=$(".ce-count").hidden=grid.hidden=isTool;
  $(".ce-head h3").textContent=modes[mode];
  for(const b of all("[data-group]"))b.setAttribute("aria-pressed",b.dataset.group===mode);
  $('[data-group="heart"] small').textContent=saved.size;
  if(isTool){drawSuggestions();return}
  const query=search.value.toLowerCase().trim();
  matches=colorLibrary.filter(p=>(mode==="all"||p.collection===mode||mode==="heart"&&saved.has(p.name))&&
   [p.name,p.collection,...Object.values(p.colors[theme]).map(keywords)].join(" ").toLowerCase().includes(query));
  if(sort.value==="name")matches.sort((a,b)=>a.name.localeCompare(b.name));
  if(sort.value==="contrast"){
   const contrast=p=>ratio(p.colors[theme].paper,p.colors[theme].ink);
   matches.sort((a,b)=>contrast(b)-contrast(a));
  }
  $(".ce-count").textContent=matches.length;
  action("shuffle").disabled=matches.length===0;
  grid.innerHTML=matches.map((p,i)=>{
   const caption=saved.has(p.name)?"Remove favorite":"Add favorite";
   return '<div class="ce-tile"><button class="ce-pick" data-idx="'+i+'" aria-pressed="'+(active===p&&!dirty)+'"><span>'+
    keys.map(k=>'<i title="'+roles[k]+' '+p.colors[theme][k].toUpperCase()+'" style="background:'+p.colors[theme][k]+'"></i>').join("")+
    '</span><strong>'+p.name+'</strong></button><button class="ce-like" data-save="'+i+'" aria-label="'+caption+' '+p.name+'" aria-pressed="'+saved.has(p.name)+'">'+icon("heart")+'</button></div>';
  }).join("")||'<div class="ce-empty"><p>'+(mode==="heart"&&!saved.size?"Use the heart on a palette to save it here.":"No matching palettes.")+'</p><button data-ce="clear">Browse all palettes</button></div>';
 }
 function show(next){
  mode=next;search.value="";$(".ce-scroll").scrollTop=0;
  if(next==="mix")setSeed(draft[theme].accent);
  drawList();
 }
 function paint(){
  const c=draft[theme],fg=buttonText(c.accent),preview=$(".ce-postcard");
  for(const k of themes)action(k).setAttribute("aria-pressed",k===theme);
  $(".ce-title h3").textContent=(active?.name??"Composer")+(dirty?" · Edited":"");
  for(const row of all(".ce-inputs>div")){
   const k=row.dataset.role;
   preview.style.setProperty("--ce-"+(k==="tile-ink"?"pattern":k),c[k]);
   row.querySelector("[type=color]").value=c[k];
   const field=row.querySelector("[type=text]");
   if(field!==document.activeElement)field.value=c[k].toUpperCase();
   field.removeAttribute("aria-invalid");
  }
  preview.style.setProperty("--ce-fg",fg);
  $(".ce-checks>div:last-child").innerHTML=[["Text on paper",c.ink,c.paper],["Text on surface",c.ink,c.surface],["Button text",fg,c.accent]].map(([label,a,b])=>{
   const value=ratio(a,b);
   return '<div><span style="background:'+b+';color:'+a+'">Aa</span>'+label+'<strong>'+(Math.floor(value*100)/100).toFixed(2)+':1</strong><small class="'+(value>=4.5?"ce-pass":"ce-fail")+'">'+(value>=4.5?"Pass":"Fail")+'</small></div>';
  }).join("");
  for(const btn of all(".ce-pick"))btn.setAttribute("aria-pressed",matches[btn.dataset.idx]===active&&!dirty);
  action("apply").disabled=action("css").disabled=false;
  $(".ce-error").hidden=$("textarea").hidden=true;
 }
 function setRole(k,hex){draft[theme][k]=hex;dirty=true;paint()}
 function selectPalette(p){active=p;draft=pair(p.colors);dirty=false;paint()}
 function setSeed(hex){
  picker.value=hex;hue.value=Math.round(hexToHsl(hex)[0])%360;
  drawSuggestions();
 }
 function drawSuggestions(){
  const seed=mode==="sample"?sample:picker.value;
  const related=mode==="sample"?[{hex:seed}]:harmonyPalette(seed,$(".ce-harmony select").value);
  const colorsToButtons=items=>items.map(({hex})=>'<button data-swatch="'+hex+'"><i style="background:'+hex+'"></i>'+hex.toUpperCase()+'</button>').join("");
  $(".ce-swatches").innerHTML=colorsToButtons(related);
  $(".ce-shades").innerHTML=colorsToButtons(tonePalette(seed));
  $(".ce-wheel").innerHTML=related.map(({angle,hex})=>'<i style="background:'+hex+';transform:rotate('+angle+'deg) translateY(-72px)"></i>').join("");
  $(".ce-swatches").hidden=$(".ce-shades").hidden=$(".ce-tool h4").hidden=$(".ce-role").hidden=mode==="sample"&&!loaded;
 }
 $(".ce-role select").value="accent";
 picker.oninput=()=>setSeed(picker.value);
 $(".ce-harmony select").onchange=drawSuggestions;
 hue.oninput=()=>{
  const [,s,l]=hexToHsl(picker.value);
  picker.value=hslToHex(+hue.value,s||.68,s?l:.48);drawSuggestions();
 };
 $(".ce-wheel").onclick=e=>{
  const b=e.currentTarget.getBoundingClientRect(),dx=e.clientX-b.left-b.width/2,dy=e.clientY-b.top-b.height/2;
  hue.value=(360+Math.round(Math.atan2(dx,-dy)*180/Math.PI))%360;hue.oninput();
 };
 const samplePixel=()=>{
  x=Math.min(canvas.width-1,Math.max(0,x));y=Math.min(canvas.height-1,Math.max(0,y));
  const px=canvas.getContext("2d").getImageData(x,y,1,1).data;
  sample="#"+Array.from(px.slice(0,3),v=>v.toString(16).padStart(2,"0")).join("");
  readout.textContent=sample.toUpperCase()+" at ("+x+", "+y+")";
  drawSuggestions();
 };
 file.onchange=async()=>{
  const f=file.files[0];if(!f)return;
  const current=++request;
  try{
   const img=await createImageBitmap(f);
   if(current!==request){img.close();return}
   const scale=Math.min(1,2400/Math.max(img.width,img.height));
   canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
   const ctx=canvas.getContext("2d",{willReadFrequently:true});
   ctx.fillStyle="white";ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.drawImage(img,0,0,canvas.width,canvas.height);img.close();
   x=Math.floor(canvas.width/2);y=Math.floor(canvas.height/2);
   canvas.hidden=false;loaded=true;samplePixel();
  }catch{
   if(current!==request)return;
   loaded=false;canvas.hidden=true;readout.textContent="Choose a valid PNG, JPEG, WebP or AVIF image.";drawSuggestions();
  }
 };
 canvas.onclick=e=>{
  const box=canvas.getBoundingClientRect();
  x=Math.floor(canvas.width*(e.clientX-box.left)/box.width);
  y=Math.floor(canvas.height*(e.clientY-box.top)/box.height);
  samplePixel();
 };
 canvas.onkeydown=e=>{
  const step={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];
  if(step){e.preventDefault();x+=step[0];y+=step[1];samplePixel()}
 };
 for(const input of all(".ce-inputs input")){
  const key=input.parentElement.closest("[data-role]").dataset.role;
  input.oninput=()=>{
   const value=normalizeHex(input.value);
   if(!value){input.setAttribute("aria-invalid","true");$(".ce-error").hidden=false;action("apply").disabled=action("css").disabled=true;return}
   setRole(key,value);
  };
  if(input.type==="text")input.onblur=()=>{if(normalizeHex(input.value))input.value=draft[theme][key].toUpperCase()};
 }
 search.oninput=()=>{drawList();$(".ce-scroll").scrollTop=0};
 choice.onchange=()=>show(choice.value);
 sort.onchange=search.oninput;
 el.onclick=e=>{
  const b=e.target.closest("button");if(!b||!el.contains(b))return;
  const {group,idx,save,ce,swatch}=b.dataset;
  if(group)return show(group);
  if(idx!=null)return selectPalette(matches[idx]);
  if(swatch){const role=$(".ce-role select").value;setRole(role,swatch);toast(roles[role]+" set to "+swatch.toUpperCase());return}
  if(save!=null){
   const name=matches[save].name;
   if(saved.has(name))saved.delete(name);else saved.add(name);
   try{localStorage.setItem(favoriteKey,JSON.stringify([...saved]))}catch{toast("Favorites are available for this visit.")}
   drawList();(grid.querySelector('[data-save="'+save+'"]')??grid.querySelector("button"))?.focus({preventScroll:true});
   return;
  }
  if(themes.includes(ce)){theme=ce;drawList();paint();return}
  if(ce==="clear")show("all");
  if(ce==="shuffle"){
   const pool=matches.filter(p=>p!==active);
   selectPalette(pool[Math.floor(Math.random()*pool.length)]??matches[0]);
   grid.querySelector('[aria-pressed="true"].ce-pick')?.scrollIntoView({block:"nearest"});
  }
  if(ce==="reset"){active=null;draft=pair(colors);dirty=false;paint()}
  if(ce==="accent")setSeed(draft[theme].accent);
  if(ce==="apply")onApply(pair(draft),theme);
  if(ce==="css")copy(paletteCSS(draft));
  if(ce==="hex")copy(draft[theme][b.closest("[data-role]").dataset.role].toUpperCase());
  if(ce==="edit"){
   const editing=el.classList.toggle("ce-editing");
   b.querySelector("span").textContent=editing?"Browse":"Edit";
   $(".ce-editor").scrollTop=0;
  }
 };
 const shortcuts=e=>{
  if(!el.isConnected||e.key!=="/"||e.ctrlKey||e.altKey||e.metaKey||e.target.matches("input,select,textarea,[contenteditable]")||$(".ce-find").hidden)return;
  e.preventDefault();search.focus();
 };
 document.addEventListener("keydown",shortcuts);
 drawList();paint();
 return ()=>{request++;clearTimeout(timer);document.removeEventListener("keydown",shortcuts);canvas.width=0;el.remove()};
}
