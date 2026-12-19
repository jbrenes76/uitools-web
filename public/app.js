import {patterns,fonts,palettes,preset,ratio,buttonText,tile,image,parts,sheet,motions,groups} from "./engine.mjs";
const get=(id)=>document.getElementById(id);
const defaults=()=>({pattern:"linen",size:100,strength:13,colors:preset("clay"),palette:"clay",theme:"light",font:"editorial",body:17,heading:54,leading:150,tracking:-4,weight:600,part:"button",radius:10,motion:"still",speed:250,width:62,phone:false});
let s=defaults();
const status=get("status"), manual=get("manual-copy"), component=get("component");
let inserted=[{kind:"button",id:0,radius:null}], nextId=1, sampleKind="";
const sample=get("part-sample");
const make=(parent,key,label,bg,live)=>{
 const n=document.createElement("button");n.type="button";n.dataset.choice=key;n.setAttribute("aria-pressed","false");
 const chip=document.createElement("span");chip.className=live?"pattern-chip":"color-chip";chip.setAttribute("aria-hidden","true");chip.style.backgroundImage=bg;
 n.append(chip,label);parent.append(n);return n;
};
const groupKeys=["none",...groups,...Object.keys(patterns).filter(k=>k!=="none"&&!groups.includes(k))];
const normalize=(str)=>str.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
const pageSize=15;let page=0;
function refreshCatalog(){
 const q=normalize(get("search").value), keys=groupKeys.filter(k=>normalize(patterns[k][0]).includes(q));
 const start=page*pageSize;
 get("swatches").replaceChildren();
 for(const key of keys.slice(start,start+pageSize)){
  const b=make(get("swatches"),key,patterns[key][0],image(key,"#442a19",100,38),true);
  b.setAttribute("aria-pressed",String(key===s.pattern));
  b.addEventListener("click",()=>{s.pattern=key;render()});
 }
 get("results").textContent=keys.length?(start+1)+"–"+Math.min(start+pageSize,keys.length)+" of "+keys.length:"No results";
 get("prev").disabled=page===0;get("next").disabled=start+pageSize>=keys.length;
}
get("search").addEventListener("input",()=>{page=0;refreshCatalog()});
get("prev").addEventListener("click",()=>{if(page>0){page--;refreshCatalog()}});
get("next").addEventListener("click",()=>{page++;refreshCatalog()});
get("phone").addEventListener("click",()=>{s.phone=!s.phone;render()});
get("motion-choice").addEventListener("change",()=>{s.motion=get("motion-choice").value;s.part="button";render()});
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
 get("toggle-editor").textContent=editorOpen?"Hide editor":"Show editor";
 get("expand-preview").setAttribute("aria-pressed",String(expanded));
 get("expand-preview").textContent=expanded?"Back to studio":"View full page";
 get("show-tools").hidden=expanded;get("toggle-editor").hidden=expanded;
}
function selectTool(slug){
 if(Object.hasOwn(aliases,slug))slug=aliases[slug];
 const key=Object.hasOwn(routes,slug)?slug:"typography",[panel,title,desc]=routes[key];
 for(const tab of document.querySelectorAll("[data-panel]")){const selected=tab.dataset.panel===panel;tab.setAttribute("aria-pressed",String(selected));get(tab.dataset.panel).hidden=!selected}
 document.title=title+" · UI Tools";get("editor").setAttribute("aria-label",title+": settings");
}
for(const b of document.querySelectorAll("[data-panel]"))b.addEventListener("click",()=>{
 const slug=Object.keys(routes).find(k=>routes[k][0]===b.dataset.panel),url=new URL(location.href);url.searchParams.delete("herramienta");url.searchParams.set("tool",slug);url.hash="";
 if(url.href!==location.href)history.pushState(null,"",url);
 editorOpen=true;if(matchMedia("(max-width: 700px)").matches)navOpen=false;
 selectTool(slug);viewLayout();
});
function fromUrl(){const url=new URL(location.href);selectTool(url.searchParams.get("tool")||url.searchParams.get("herramienta")||url.hash.slice(1))}
addEventListener("popstate",fromUrl);addEventListener("hashchange",fromUrl);fromUrl();viewLayout();
get("show-tools").addEventListener("click",()=>{navOpen=!navOpen;viewLayout()});
get("toggle-editor").addEventListener("click",()=>{editorOpen=!editorOpen;viewLayout()});
get("expand-preview").addEventListener("click",()=>{expanded=!expanded;viewLayout()});
for(const b of document.querySelectorAll("[data-theme]"))b.addEventListener("click",()=>{s.theme=b.dataset.theme;render()});
const ranges={size:["size","%"],strength:["strength","%"],"body-size":["body"," px"],"title-size":["heading"," px"],radius:["radius"," px"],speed:["speed"," ms"],width:["width"," characters"],"line-height":["leading","%"],tracking:["tracking",""],weight:["weight",""]};
for(const [id,[key]] of Object.entries(ranges))get(id).addEventListener("input",()=>{s[key]=Number(get(id).value);render()});
for(const key of ["font","part"])get(key).addEventListener("change",()=>{s[key]=get(key).value;render()});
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
function render(){
 const c=s.colors[s.theme], v=get("preview");
 v.style.backgroundColor=c.paper;v.style.backgroundImage=image(s.pattern,c["tile-ink"]??c.ink,s.size,s.strength);
 for(const [k,x] of Object.entries({...c,"button-text":buttonText(c.accent),font:fonts[s.font],body:s.body+"px",heading:s.heading+"px",leading:s.leading/100,tracking:s.tracking/100+"em",weight:s.weight,surface:c.surface??c.paper,radius:s.radius+"px", width:s.width+"ch", motion:motions[s.motion]||"none", speed:s.speed+"ms"}))v.style.setProperty("--"+k,x);
 if(sampleKind!==s.part){sample.innerHTML=piece(s.part,"muestra");sampleKind=s.part}
 for(const [k,x] of Object.entries({...c,surface:c.surface??c.paper,"button-text":buttonText(c.accent),radius:s.radius+"px"}))sample.style.setProperty("--"+k,x);
 for(const key of ["paper","ink","accent","tile-ink","surface"])get(key).value=c[key]??(key==="tile-ink"?c.ink:c.paper);
 for(const [id,[key,unit]] of Object.entries(ranges)){get(id).value=s[key];get(id+"-value").textContent=s[key]+unit}
 get("font").value=s.font;get("part").value=s.part;get("motion-choice").value=s.motion;get("phone").setAttribute("aria-pressed",String(s.phone));v.classList.toggle("phone",s.phone);
 for(const b of document.querySelectorAll("[data-theme]"))b.setAttribute("aria-pressed",String(b.dataset.theme===s.theme));
 for(const [id,key] of [["swatches",s.pattern],["palettes",s.palette]])for(const b of get(id).querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.choice===key));
 const r=ratio(c.paper,c.ink);get("contrast").textContent="Text on page: "+r.toFixed(2)+":1 · "+(r>=4.5?"Passes AA for normal text":"Below AA for normal text");
 const score=(x)=>x.toFixed(2)+":1 · "+(x>=4.5?"Passes AA for normal text":"Below AA for normal text");
 get("surface-contrast").textContent="Cards: "+score(ratio(c.surface??c.paper,c.ink));
 get("button-contrast").textContent="Button: "+score(ratio(c.accent,buttonText(c.accent)));
 get("download").disabled=s.pattern==="none";
}
async function copy(value,what){
 try {await navigator.clipboard.writeText(value);manual.hidden=true;status.textContent=what+" copied."}
 catch{manual.hidden=false;manual.value=value;manual.focus();manual.select();status.textContent="Select and copy the code."}
}
get("copy-css").addEventListener("click",()=>copy(sheet(s),"CSS"));
get("copy-part").addEventListener("click",()=>copy(parts[s.part],"HTML"));
get("download").addEventListener("click",()=>{
 if(s.pattern==="none")return;
 const c=s.colors[s.theme],url=URL.createObjectURL(new Blob([tile(s.pattern,c["tile-ink"]??c.ink,s.size,s.strength,c.paper)],{type:"image/svg+xml"})),a=document.createElement("a");
 a.href=url;a.download="ui-tools-"+s.pattern+"-"+s.theme+".svg";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent="SVG ready."
});
get("reset").addEventListener("click",()=>{s=defaults();inserted=[{kind:"button",id:0,radius:null}];nextId=1;drawCanvas();get("insert-status").textContent="";page=0;get("search").value="";refreshCatalog();manual.hidden=true;status.textContent="Defaults restored.";render()});
drawCanvas();refreshCatalog();render();
