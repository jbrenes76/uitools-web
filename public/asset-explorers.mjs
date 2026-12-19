// UI Tools: independent assets dialog, no runtime CDN or executable SVG.
import {emojiRegion,emojiFacets} from "./emoji-design.mjs";
const SVG = "http://www.w3.org/2000/svg";
const PAGE_SIZE = 32;
export const CATALOG_URLS = {
  icons: new URL("./asset-catalogs/icons.json", import.meta.url),
  emoji: new URL("./asset-catalogs/emoji.json", import.meta.url),
};
const SHAPES = new Set(["g", "path", "circle", "rect", "ellipse", "line", "polyline", "polygon"]);
const NUMERIC = /^(?:-?(?:\d+(?:\.\d+)?|\.\d+))$/;
const NUMERIC_FIELDS = new Set(["cx","cy","r","x","y","rx","ry","width","height","x1","y1","x2","y2"]);
const DEFAULT_ICONS = "menu search x check plus minus arrow-left arrow-right arrow-up arrow-down chevron-down chevron-right circle-info triangle-alert house settings heart star mail image camera link external-link download upload copy pencil trash filter calendar clock map-pin eye folder".split(" ");
const ICON_CATEGORIES = {
  Navigation: /^(?:arrow|chevron|corner|move|navigation|compass|map|route|signpost|waypoints|locate|panel|sidebar|house|menu)|(?:arrow|chevron)/,
  Interface: /^(?:a-arrow|a-large|circle-(?:check|x|help|info|plus|minus)|square-(?:check|x|plus|minus)|accessibility|align|badge|bell|blend|book-open|check|circle|columns|command|contrast|cursor|focus|grip|hash|layers|layout|list|loader|lock|maximize|minimize|menu|minus|moon|mouse|palette|paint|pen|pencil|plus|scan|search|settings|sliders|sun|toggle|triangle|type|unlock|x|zoom)/,
  "Files & work": /^(?:archive|award|book|bookmark|briefcase|calendar|chart|clipboard|clock|cloud|code|copy|database|download|file|flag|folder|hard-drive|history|inbox|kanban|keyboard|laptop|monitor|notebook|paperclip|printer|receipt|save|server|sheet|table|terminal|upload)/,
  "Media & social": /^(?:airplay|audio|camera|captions|chat|circle-play|clapperboard|contact|ear|film|headphones|image|mail|message|mic|music|pause|phone|play|podcast|radio|send|share|skip|smartphone|speaker|subtitles|tv|user|video|volume|webcam)/,
};
const QUICK_SEARCH={
  x:"close dismiss cross cancel",search:"magnify magnifying glass find lookup",menu:"hamburger bars navigation",house:"home dashboard",
  settings:"gear cog preferences configuration",trash:"delete remove bin garbage", "trash-2":"delete remove bin garbage",
  "square-pen":"edit compose write", pencil:"edit change", image:"photo picture gallery", camera:"photo picture snapshot",
  "external-link":"new tab outbound website","arrow-up-right":"external outbound open link", "circle-info":"information info about help",
  "circle-question-mark":"help question information", heart:"favorite like love", star:"favorite rating bookmark",
  mail:"email envelope inbox", plus:"add new create", minus:"subtract remove", check:"tick done confirm success",
  eye:"show visible reveal", "eye-off":"hide hidden private", "chevron-down":"dropdown expand select", "chevron-up":"collapse",
  "panel-left":"sidebar navigation drawer","cloud-download":"download save","cloud-upload":"upload send"
};
const normalize = (value) => String(value).normalize("NFKD").toLowerCase()
  .replace(/\p{M}/gu, "").replace(/[’']/g, "").replace(/[-_+]+/g, " ").trim();
const humanize = (value) => value.replace(/-/g," ").replace(/^\w/, (x)=>x.toUpperCase());
const codepoints = (glyph) => Array.from(glyph, (c)=>c.codePointAt(0).toString(16).toUpperCase());
const xml = (v) => String(v).replace(/[&<>"']/g, (c)=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]));
function safeAttr(key, value, weight) {
  if(NUMERIC_FIELDS.has(key) && NUMERIC.test(value)) return value;
  if(key==="d" && /^[MmZzLlHhVvCcSsQqTtAaEe0-9+.,\s-]+$/.test(value)) return value;
  if(key==="points" && /^[Ee0-9+.,\s-]+$/.test(value)) return value;
  if(["fill","stroke"].includes(key) && ["none","currentColor"].includes(value)) return value;
  if(["fill-rule","clip-rule"].includes(key) && ["evenodd","nonzero"].includes(value)) return value;
  if(["stroke-linecap","stroke-linejoin"].includes(key) && ["round","square","miter","butt","bevel"].includes(value)) return value;
  if(key==="stroke-width" && NUMERIC.test(value)) return Number(value)===2 ? String(weight) : value;
  return null;
}
function validateGeometry(markup, weight) {
  // Accept only the finite set of simple geometry tags and paint attributes.
  // No href, script, event, foreignObject, CSS, remote URL, or arbitrary XML is rendered.
  const tokens=markup.match(/<[^<>]+>[^<>]*/g)??[];
  if(tokens.join("")!==markup || tokens.length===0 || tokens.length>100) return null;
  const stack=[], safe=[];
  for(const token of tokens) {
    const end=token.match(/^<\/([a-z]+)>$/);
    if(end){
      if(stack.pop()!==end[1]) return null;
      safe.push(["end",end[1]]);
      continue;
    }
    const m=token.match(/^<([a-z]+)((?: [a-z][a-z0-9-]*="[^"<>]*")*)\s*(\/?)>$/);
    if(!m || !SHAPES.has(m[1]) || (m[3]!=="/" && m[1]!=="g")) return null;
    const attrs=[];
    for(const a of m[2].matchAll(/ ([a-z][a-z0-9-]*)="([^"]*)"/g)){
      const next=safeAttr(a[1],a[2],weight);
      if(next===null||attrs.some(([k])=>k===a[1])) return null;
      attrs.push([a[1],next]);
    }
    safe.push([m[3]?"leaf":"start",m[1],attrs]);
    if(!m[3])stack.push(m[1]);
  }
  return stack.length ? null : safe;
}
export function makeIconSvg(entry, {size=24,weight=2,decorative=true,notice=""} = {}) {
  const w=entry?.width??24,h=entry?.height??24;
  const n=Math.min(128,Math.max(12,Number(size)||24));
  const line=Math.min(4,Math.max(.5,Number(weight)||2));
  if(!Number.isFinite(w)||!Number.isFinite(h)||w<1||h<1||w>128||h>128) return null;
  const tokens=validateGeometry(entry?.body??"",line);
  if(!tokens)return null;
  const attributes=decorative?'aria-hidden="true" focusable="false"':`role="img" aria-label="${xml(humanize(entry.name))}"`;
  const geometry=tokens.map(([mode,type,attrs])=>mode==="end" ? `</${type}>` :
    `<${type}${attrs.map(([k,v])=>` ${k}="${xml(v)}"`).join("")}${mode==="leaf"?"/>":">"}`).join("");
  const memo=notice?`\n<!--\n${String(notice).replaceAll("--","—")}\n-->\n`:"";
  return `<svg xmlns="${SVG}" width="${n}" height="${n}" viewBox="0 0 ${w} ${h}" ${attributes}>${memo}${geometry}</svg>`;
}
export function previewIcon(entry, weight, size){
  const shell=document.createElementNS(SVG,"svg");
  const w=entry.width??24,h=entry.height??24;
  if(!Number.isFinite(w)||!Number.isFinite(h)||w<1||h<1||w>128||h>128) return null;
  const tokens=validateGeometry(entry.body,weight);
  if(!tokens)return null;
  for(const [k,v] of Object.entries({width:size,height:size,viewBox:`0 0 ${w} ${h}`,"aria-hidden":"true",focusable:"false"}))shell.setAttribute(k,v);
  const stack=[shell];
  for(const [mode,type,attrs] of tokens){
    if(mode==="end"){stack.pop();continue;}
    const node=document.createElementNS(SVG,type);
    for(const [k,v] of attrs)node.setAttribute(k,v);
    stack.at(-1).append(node);
    if(mode==="start")stack.push(node);
  }
  return shell;
}
export function buildEntries(kind,data){
  if(kind==="icons"){
    if(!Array.isArray(data?.items))throw new Error("Invalid icon catalog");
    const items=data.items.map(([name,body,aliases,feather,width,height])=>{
      const label=humanize(name);
      const category=Object.entries(ICON_CATEGORIES).find(([,re])=>re.test(name))?.[0]??"Other";
      return {name,label,body,aliases,feather,width,height,category,find:normalize([label,...aliases,QUICK_SEARCH[name]??""].join(" "))};
    });
    const priority = new Map(DEFAULT_ICONS.map((name,index)=>[name,index]));
    items.sort((a,b)=>{
      const rank=(e)=>Math.min(...[e.name,...e.aliases].map((k)=>priority.get(k)??99));
      return rank(a)-rank(b)||a.name.localeCompare(b.name);
    });
    return {items,notices:data.notices};
  }
  if(!Array.isArray(data?.items)||!Array.isArray(data?.groups))throw new Error("Invalid emoji catalog");
  const items=data.items.map(([glyph,label,group,sub])=>{
    const subgroup=data.subgroups[sub];
    const codes=codepoints(glyph),region=emojiRegion(glyph);
    return {glyph,label,category:data.groups[group],subgroup,codes,region,skinTone:/[\u{1F3FB}-\u{1F3FF}]/u.test(glyph),
      find:normalize([label,subgroup,data.groups[group],region??"",codes.join(" "),glyph].join(" "))};
  });
  return {items,version:data.version};
}
export function searchEntries(items, query, {category="",hideSkinTones=false}={}){
  const words=normalize(query).split(/\s+/).filter(Boolean);
  const code=String(query).trim().match(/^(?:U\+)?([0-9A-F]{4,6})$/i);
  const inCategory=item=>!category || (Object.hasOwn(emojiFacets,category)?emojiFacets[category](item):item.category===category);
  const region=String(query).trim().toLowerCase();
  if(/^[a-z]{2}(?:-[a-z]{3})?$/.test(region)){
    const exact=items.find(item=>item.region===region&&inCategory(item));
    if(exact)return [exact];
  }
  return items.filter(item=>{
    if(!inCategory(item))return false;
    if(hideSkinTones&&!String(query).includes(item.glyph??"\u0000")&&item.skinTone)return false;
    if(code&&item.codes?.includes(code[1].toUpperCase()))return true;
    return words.every(word=>item.find.includes(word));
  });
}
const mk=(tag,text)=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;return node;};
function selectLabel(text,options){
  const label=mk("label",text),select=mk("select");
  for(const [val,title] of options){const opt=mk("option",title);opt.value=val;select.append(opt);}
  label.append(select);return {label,select};
}
function anchor(label,url){
  const link=mk("a",label);
  link.href=url;link.target="_blank";link.rel="noopener noreferrer";
  return link;
}
function makeStatus(){
  const el=mk("p");el.className="asset-status";el.setAttribute("role","status");return el;
}
export function initAssetExplorers({container,copyText}){
  const cache=new Map();
  let serial=0;
  const loadCatalog=(kind)=>{
    if(!cache.has(kind)){
      const promise=fetch(CATALOG_URLS[kind]).then(r=>{
        if(!r.ok)throw new Error("Missing catalog");return r.json();
      }).then(data=>buildEntries(kind,data)).catch(error=>{cache.delete(kind);throw error;});
      cache.set(kind,promise);
    }
    return cache.get(kind);
  };
  async function open(kind){
    if(!Object.hasOwn(CATALOG_URLS,kind))throw new TypeError("Unknown asset explorer");
    const ticket=++serial,isIcon=kind==="icons",kindTitle=isIcon?"icons":"emoji";
    const root=mk("section");root.className="asset-explorer";root.setAttribute("aria-label",isIcon?"Icon explorer":"Emoji explorer");
    if(!document.querySelector("link[data-ui-asset-explorer]")){
      const link=mk("link");link.rel="stylesheet";link.href=new URL("./asset-explorers.css",import.meta.url);
      link.setAttribute("data-ui-asset-explorer","");document.head.append(link);
    }
    const summary=mk("p",isIcon?"Find a Lucide icon and copy a clean, editable SVG.": "Find an emoji by name or code point and copy it as text.");
    summary.className="asset-summary";
    const toolbar=mk("div");toolbar.className="asset-toolbar";
    const label=mk("label","Search "+kindTitle),search=mk("input");
    search.type="search";search.placeholder=isIcon?"Search, arrow, settings…":"Heart, flag, U+1F600…";
    search.autocomplete="off";search.spellcheck=false;
    label.append(search);toolbar.append(label);
    const status=makeStatus();status.textContent="Loading "+kindTitle+"…";
    const feedback=makeStatus();feedback.classList.add("asset-copy-status");
    const grid=mk("ul");grid.className="asset-grid";grid.setAttribute("aria-label","Results");
    root.append(summary,toolbar,status,grid,feedback);
    container.replaceChildren(root);
    queueMicrotask(()=>{if(ticket===serial&&container.isConnected)search.focus({preventScroll:true});});
    let catalog;
    try{catalog=await loadCatalog(kind);}
    catch {
      if(ticket!==serial)return;
      status.textContent="The catalog could not load.";
      const retry=mk("button","Try again");retry.type="button";retry.addEventListener("click",()=>open(kind));
      grid.hidden=true;root.append(retry);return;
    }
    if(ticket!==serial)return;
    const categories=[...new Set(catalog.items.map(i=>i.category))].filter(Boolean);
    const group=selectLabel("Category",[["","All categories"],...categories.map(x=>[x,x])]);
    toolbar.append(group.label);
    let size,weight,decorative,skin;
    const checkbox=(text,checked)=>{
      const l=mk("label"),control=mk("input");
      l.className="asset-checkbox";control.type="checkbox";control.checked=checked;l.append(control,text);return [l,control];
    };
    const options=mk("div");options.className="asset-options";
    if(isIcon){
      size=selectLabel("SVG size",[[16,"16 px"],[20,"20 px"],[24,"24 px"],[32,"32 px"],[48,"48 px"],[64,"64 px"]]);
      size.select.value="24";
      weight=selectLabel("Stroke",[[1,"1 px"],[1.5,"1.5 px"],[2,"2 px"],[2.5,"2.5 px"],[3,"3 px"]]);
      weight.select.value="2";
      const [l,val]=checkbox("Decorative SVG",true);decorative=val;options.append(size.label,weight.label,l);
    } else {
      const [l,val]=checkbox("Include skin-tone variants",false);skin=val;options.append(l);
    }
    toolbar.after(options);
    const manual=mk("textarea");manual.rows=3;manual.readOnly=true;manual.hidden=true;
    manual.setAttribute("aria-label","Text to copy manually");
    const pagination=mk("div");pagination.className="asset-pagination";
    const prev=mk("button","Previous"), next=mk("button","Next"), pageLabel=mk("span");
    prev.type=next.type="button";pagination.append(prev,pageLabel,next);
    grid.after(pagination);
    root.append(manual);
    const credit=mk("p");credit.className="asset-credit";
    if(isIcon)credit.append("Designs: ",anchor("Lucide","https://lucide.dev/")," · ",
      anchor("ISC / Feather notices",new URL("./asset-catalogs/LICENSE-lucide.txt",import.meta.url)),
      ". Adjusting size or stroke changes only the copied SVG.");
    else credit.append("Names and sequences: ",anchor("Unicode Emoji "+catalog.version,"https://unicode.org/reports/tr51/")," · ",
      anchor("Unicode license",new URL("./asset-catalogs/LICENSE-unicode.txt",import.meta.url)),
      ". Appearance varies by device.");
    root.append(credit);
    let page=0;
    function draw(){
      const results=searchEntries(catalog.items,search.value,{category:group.select.value,hideSkinTones:!isIcon&&!skin.checked});
      const last=Math.max(0,Math.ceil(results.length/PAGE_SIZE)-1);
      page=Math.max(0,Math.min(page,last));
      const start=page*PAGE_SIZE, end=Math.min(start+PAGE_SIZE,results.length);
      status.textContent=results.length ? `${start+1}–${end} of ${results.length.toLocaleString("en")}`:"No matching results.";
      pageLabel.textContent=results.length?`Page ${page+1} of ${last+1}`:"";
      prev.disabled=!page;next.disabled=page>=last;
      pagination.hidden=results.length<=PAGE_SIZE;
      const items=[];
      for(const entry of results.slice(start,end)){
        const listItem=mk("li"),button=mk("button");
        button.type="button";button.title=isIcon?entry.name:`${entry.label} · ${entry.codes.map(c=>"U+"+c).join(" ")}`;
        button.setAttribute("aria-label",`Copy ${entry.label}${isIcon?" SVG":""}`);
        const art=mk("span");art.className="asset-art";art.setAttribute("aria-hidden","true");
        if(isIcon){
          const p=previewIcon(entry,Number(weight.select.value),Math.min(Number(size.select.value),38));if(!p)continue;art.append(p);
        } else art.textContent=entry.glyph;
        const name=mk("span",entry.label);name.className="asset-name";
        button.append(art,name);listItem.append(button);items.push(listItem);
        button.addEventListener("click",async ()=>{
          const notice=isIcon ? catalog.notices[0]+(entry.feather?"\n\n"+catalog.notices[1]:"") : "";
          const value=isIcon ? makeIconSvg(entry,{size:size.select.value,weight:weight.select.value,decorative:decorative.checked,notice}) : entry.glyph;
          if(!value)return;
          try{
            const outcome=copyText?await copyText(value,entry.label):await navigator.clipboard.writeText(value);
            if(ticket!==serial)return;
            if(outcome===false){feedback.textContent="Clipboard unavailable. Copy the selected text manually.";return;}
            manual.hidden=true;feedback.textContent=`Copied ${entry.label}${isIcon?" SVG":""}.`;
          }catch{
            if(ticket!==serial)return;
            manual.hidden=false;manual.value=value;manual.focus();manual.select();
            feedback.textContent="Clipboard unavailable. Copy the selected text manually.";
          }
        });
      }
      grid.replaceChildren(...items);
    }
    function resetPage(){page=0;feedback.textContent="";draw();}
    search.addEventListener("input",resetPage);group.select.addEventListener("change",resetPage);
    if(isIcon){size.select.addEventListener("change",draw);weight.select.addEventListener("change",draw);}
    else skin.addEventListener("change",resetPage);
    prev.addEventListener("click",()=>{page--;draw();if(prev.disabled)grid.querySelector("button")?.focus();});
    next.addEventListener("click",()=>{page++;draw();if(next.disabled)grid.querySelector("button")?.focus();});
    draw();
  }
  return {open};
}
