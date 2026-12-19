import {patterns,fonts,palettes,preset,ratio,buttonText,tile,image,parts,sheet,motions,groups} from "./engine.mjs";
const get=(id)=>document.getElementById(id);
const defaults=()=>({pattern:"linen",size:100,strength:13,colors:preset("clay"),palette:"clay",theme:"light",font:"editorial",body:17,heading:54,part:"button",radius:10,motion:"still",speed:250,width:62,phone:false});
let s=defaults();
const status=get("status"), manual=get("manual-copy"), component=get("component");
let shownPart="";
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
 get("results").textContent=keys.length?(start+1)+"–"+Math.min(start+pageSize,keys.length)+" de "+keys.length:"Sin resultados";
 get("prev").disabled=page===0;get("next").disabled=start+pageSize>=keys.length;
}
get("search").addEventListener("input",()=>{page=0;refreshCatalog()});
get("prev").addEventListener("click",()=>{if(page>0){page--;refreshCatalog()}});
get("next").addEventListener("click",()=>{page++;refreshCatalog()});
get("phone").addEventListener("click",()=>{s.phone=!s.phone;render()});
get("motion-choice").addEventListener("change",()=>{s.motion=get("motion-choice").value;s.part="button";render()});
for(const [key,[label,paper,ink,accent]] of Object.entries(palettes))make(get("palettes"),key,label,"linear-gradient(90deg,"+paper+" 33%,"+ink+" 33% 66%,"+accent+" 66%)",false).addEventListener("click",()=>{s.palette=key;s.colors=preset(key);render()});
const routes={fondos:"patterns",colores:"colors",tipografia:"type",componentes:"parts",animacion:"motion",composicion:"layout"};
function selectPanel(key){for(const tab of document.querySelectorAll("[data-panel]")){const selected=tab.dataset.panel===key;tab.setAttribute("aria-pressed",String(selected));get(tab.dataset.panel).hidden=!selected}}
for(const b of document.querySelectorAll("[data-panel]"))b.addEventListener("click",()=>{const slug=Object.keys(routes).find(k=>routes[k]===b.dataset.panel);history.replaceState(null,"","#"+slug);selectPanel(b.dataset.panel)});
function fromHash(){const key=Object.hasOwn(routes,location.hash.slice(1))?routes[location.hash.slice(1)]:null;if(key)selectPanel(key)}
addEventListener("hashchange",fromHash);fromHash();
for(const b of document.querySelectorAll("[data-theme]"))b.addEventListener("click",()=>{s.theme=b.dataset.theme;render()});
const ranges={size:["size","%"],strength:["strength","%"],"body-size":["body"," px"],"title-size":["heading"," px"],radius:["radius"," px"],speed:["speed"," ms"],width:["width"," caracteres"]};
for(const [id,[key]] of Object.entries(ranges))get(id).addEventListener("input",()=>{s[key]=Number(get(id).value);render()});
for(const key of ["font","part"])get(key).addEventListener("change",()=>{s[key]=get(key).value;render()});
for(const key of ["paper","ink","accent"])get(key).addEventListener("input",()=>{s.colors[s.theme][key]=get(key).value;s.palette="";render()});
function render(){
 const c=s.colors[s.theme], v=get("preview");
 v.style.backgroundColor=c.paper;v.style.backgroundImage=image(s.pattern,c.ink,s.size,s.strength);
 for(const [k,x] of Object.entries({...c,"button-text":buttonText(c.accent),font:fonts[s.font],body:s.body+"px",heading:s.heading+"px",radius:s.radius+"px", width:s.width+"ch", motion:motions[s.motion]||"none", speed:s.speed+"ms"}))v.style.setProperty("--"+k,x);
 if(shownPart!==s.part){component.innerHTML=parts[s.part];shownPart=s.part}
 for(const key of ["paper","ink","accent"])get(key).value=c[key];
 for(const [id,[key,unit]] of Object.entries(ranges)){get(id).value=s[key];get(id+"-value").textContent=s[key]+unit}
 get("font").value=s.font;get("part").value=s.part;get("motion-choice").value=s.motion;get("phone").setAttribute("aria-pressed",String(s.phone));v.classList.toggle("phone",s.phone);
 for(const b of document.querySelectorAll("[data-theme]"))b.setAttribute("aria-pressed",String(b.dataset.theme===s.theme));
 for(const [id,key] of [["swatches",s.pattern],["palettes",s.palette]])for(const b of get(id).querySelectorAll("button"))b.setAttribute("aria-pressed",String(b.dataset.choice===key));
 const r=ratio(c.paper,c.ink);get("contrast").textContent="Texto sobre papel: "+r.toFixed(2).replace(".",",")+" a 1 · "+(r>=4.5?"Cumple AA para texto normal":"Por debajo de AA para texto normal");
 get("download").disabled=s.pattern==="none";
}
async function copy(value,what){
 try {await navigator.clipboard.writeText(value);manual.hidden=true;status.textContent=what+" copiado."}
 catch{manual.hidden=false;manual.value=value;manual.focus();manual.select();status.textContent="Selecciona y copia el código."}
}
get("copy-css").addEventListener("click",()=>copy(sheet(s),"CSS"));
get("copy-part").addEventListener("click",()=>copy(parts[s.part],"HTML"));
get("download").addEventListener("click",()=>{
 if(s.pattern==="none")return;
 const c=s.colors[s.theme],url=URL.createObjectURL(new Blob([tile(s.pattern,c.ink,s.size,s.strength,c.paper)],{type:"image/svg+xml"})),a=document.createElement("a");
 a.href=url;a.download="ui-tools-"+s.pattern+"-"+s.theme+".svg";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);status.textContent="SVG generado."
});
get("reset").addEventListener("click",()=>{s=defaults();page=0;get("search").value="";refreshCatalog();manual.hidden=true;status.textContent="Ajustes restablecidos.";render()});
refreshCatalog();render();
