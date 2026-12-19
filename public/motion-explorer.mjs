import {motionCatalog, motionTiming, motionCSS, motionCurves, buttonText} from "./engine.mjs";

const paths={
  all:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  heart:"M12 21 3.7 12.8C-2 6.6 6-1 12 6c6-7 14 .6 8.3 6.8Z",
  Static:"M8 4v16M16 4v16",
  Translate:"M3 12h18m-6-6 6 6-6 6M9 6l-6 6 6 6",
  Scale:"M3 10V3h7m4 0h7v7m0 4v7h-7m-4 0H3v-7M7 7l10 10M17 7 7 17",
  Rotate:"M3 12a9 9 0 1 0 3-7L3 8m0-6v6h6",
  Spring:"M2 14c6-20 8 18 13-4 2-6 3 6 7 0",
  Press:"m5 3 15 8-7 2-3 7Z M14 14l6 6",
  search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  shuffle:"M3 6h3c5 0 7 12 12 12h3m-4-4 4 4-4 4M3 18h3q2 0 4-3m4-6q2-3 4-3h3m-4-4 4 4-4 4",
  prev:"m14 5-7 7 7 7",next:"m10 5 7 7-7 7",
  apply:"M3 12h18m-7-7 7 7-7 7",code:"M7 6 1 12l6 6m10 0 6-6-6-6m-3-3-4 18",
  replay:"M4 9a8 8 0 1 1 1 9M4 3v6h6",loop:"M4 11V8a3 3 0 0 1 3-3h12l-3 3m0-6 3 3M20 13v3a3 3 0 0 1-3 3H5l3-3m0 6-3-3",
  tune:"M2 6h5m5 0h10M2 18h10m5 0h5M7 4h5v4H7zM12 16h5v4h-5z",
  sparkle:"M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z"
};
const icon=key=>'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[key]+'"/></svg>';
const actions=(action,label,graphic,text=false)=>'<button type="button" data-mx="'+action+'" title="'+label+'" aria-label="'+label+'">'+icon(graphic)+(text?'<span>'+label+'</span>':'')+'</button>';
const keys=Object.keys(motionCatalog).filter(x=>x!=="still");
const collections=["Translate","Scale","Rotate","Spring","Press"];
const colors=[
 ["#f5e1cd","#b83f23"],["#1d3346","#a1d7e3"],["#d5e7df","#1a5b4c"],
 ["#e9e0f3","#644879"],["#f5cb73","#813916"],["#e9ecdf","#434e32"],
 ["#f4d4d2","#a03643"],["#e5e2d6","#393831"],["#144e48","#ffde8c"],
 ["#d4e4fa","#31558f"],["#2e2747","#d5bee6"],["#f9ecc3","#6b4c19"]
];
const storage="uitools.motion.favorites.v1";
function favorites(){
 try{const saved=JSON.parse(localStorage.getItem(storage));if(Array.isArray(saved))return new Set(saved.filter(id=>keys.includes(id)))}catch{}
 return new Set();
}
export function findMotions(query="",collection="All effects",saved=new Set()){
 const words=query.trim().toLowerCase().split(/\s+/);
 return (collection==="No motion"?["still"]:keys).filter(id=>{
  const [label,group,transform,curve]=motionCatalog[id];
  if(collection==="Favorites"?!saved.has(id):!["All effects","No motion",group].includes(collection))return false;
  const context=[label,group,transform,curve,group==="Press"?"tap click active":id==="still"?"reduced static":"hover focus"].join(" ").toLowerCase();
  return words.every(word=>context.includes(word));
 });
}
// A vector trail illustrates the direction even when reduced motion is active.
function illustration(id){
 const i=keys.indexOf(id),group=motionCatalog[id][1];
 if(i===-1)return '<span class="mx-art" style="--paper:#eeeae3;--ink:#857e73">'+icon("Static")+'</span>';
 const [paper,ink]=colors[i%colors.length];
 const placements={
  lift:[0,-40,0,1],spring:[0,0,0,1.85],press:[0,0,0,.6],tilt:[0,0,-38,1],
  forward:[58,0,0,1],pulse:[0,0,0,1.65],pop:[0,-34,0,1.45],pressDown:[0,31,0,1],
  lean:[28,0,27,1],zoom:[0,0,0,1.7],rise:[0,-47,0,1],recoil:[-49,0,0,1],
  pressSqueeze:[0,0,0,1.4,.55],perspective:[0,0,29,.62,1],compact:[0,0,0,.5],
  drift:[46,-36,0,1],twirl:[0,0,-46,1.3],pressRock:[0,0,22,.7],fold:[0,0,-25,1,.65],
  wide:[0,0,0,1.95,1],retreat:[-50,0,0,1],rubber:[0,0,0,.75,1.65],pressInset:[0,22,0,.7],
  bank:[14,-20,35,1],tall:[0,0,0,1,1.9]
 };
 const [x,y,rotation,sx,sy=sx]=placements[id]??[0,0,0,1];
 const shape= [
  '<rect x="-23" y="-16" width="46" height="32" rx="9"/>',
  '<circle r="18"/>',
  '<path d="M0-20Q1-1 22 0Q1 1 0 20Q-1 1-22 0Q-1-1 0-20Z"/>',
  '<path d="M-18-19H5L19-5V19H-18Z"/>',
  '<rect x="-26" y="-14" width="52" height="28" rx="14"/>'
 ][i%5];
 let marks="";
 for(let j=0;j<=4;j++){
  const t=j/4,ss=sx>=1&&sy>=1?1.8-1.8*t:t;
  const transform='translate('+(x*(t-.5))+' '+(y*(t-.5))+') rotate('+(rotation*(t-.2))+') scale('+(1+(sx-1)*ss)+' '+(1+(sy-1)*ss)+')';
  marks+='<g transform="'+transform+'" opacity="'+[.22,.35,.5,.69,1][j]+'" stroke="currentColor" stroke-width="1.7" fill="'+(j===4?'currentColor':'none')+'">'+shape+'</g>';
 }
 const detail=group==="Press"?'<g transform="translate(12 5)" fill="var(--paper)" stroke="currentColor" stroke-width="2"><path d="M0 0 5 24l5-7 7 9 4-3-7-9 9-2Z"/></g>':"";
 return '<span class="mx-art" style="--paper:'+paper+';--ink:'+ink+'"><svg viewBox="-100 -65 200 130" aria-hidden="true"><g class="mx-token">'+marks+detail+'</g></svg></span>';
}
function timingPlot(id){
 if(id==="still")return "";
 const [x1,y1,x2,y2]=motionCurves[motionCatalog[id][3]];
 const path='M6 46C'+[6+x1*98,46-y1*32,6+x2*98,46-y2*32,104,14].join(" ");
 return '<svg width="110" height="62" viewBox="0 0 110 62" fill="none" aria-hidden="true"><path d="M6 46H104M6 14H104M6 30H104M6 14V46M55 14V46M104 14V46" stroke="#ddd9d1"/><path d="'+path+'" stroke="currentColor" stroke-linecap="round" stroke-width="2.4"/><circle cx="6" cy="46" r="3" fill="currentColor"/><circle cx="104" cy="14" r="3" fill="currentColor"/></svg>';
}
export function mountMotionExplorer(root,{state={},onApply}){
 const view=document.createElement("div");view.className="mx-space";
 const reduced=matchMedia("(prefers-reduced-motion: reduce)");
 let selected=keys.includes(state.motion)?state.motion:"lift",speed=Number(state.speed)||250;
 let group="All effects",shown=[],sample="Button",loop=false,slow=false;
 let active,timer,message,targets=[];
 const saved=favorites(),theme=state.colors?.[state.theme]??{};
 const accent=/^#[a-f0-9]{6}$/i.test(theme.accent)?theme.accent:"#ac371f";
 view.style.setProperty("--mx-accent",accent);
 view.style.setProperty("--mx-label",buttonText(accent));
 const nav=["All effects","Favorites","No motion",...collections];
 const filterBtn=(label,i)=>'<button type="button" data-cat="'+label+'">'+icon(["all","heart","Static"][i]||label)+label+'<small></small></button>';
 view.innerHTML=`
 <nav class="mx-rail" aria-label="Motion library">
  <h4>Library</h4>${nav.slice(0,3).map(filterBtn).join("")}<hr>
  <h4>Collections</h4>${collections.map(c=>filterBtn(c,3)).join("")}
 </nav>
 <section class="mx-list" aria-label="Effect gallery">
  <div class="mx-find"><label>${icon("search")}<input aria-label="Search effects" type="search" placeholder="Search effects…"><kbd>/</kbd></label>
   ${actions("shuffle","Shuffle","shuffle",true)}
  </div>
  <div class="mx-row mx-bar"><h3>All effects</h3><select aria-label="Motion collection" class="mx-filter">${nav.map(x=>'<option>'+x+'</option>').join("")}</select><output></output>
   <select aria-label="Sort effects" class="mx-order"><option>Featured</option><option>A–Z</option></select>
  </div>
  <div class="mx-scroll"><div class="mx-grid"></div>
   <div class="mx-empty" hidden><strong></strong><p></p><button type="button" data-mx="clear">Show all effects</button></div>
  </div>
 </section>
 <section class="mx-inspector" aria-label="Motion preview">
  <div class="mx-row mx-top"><h4>Preview</h4><span></span>${actions("prev","Previous effect","prev")}${actions("next","Next effect","next")}</div>
  <div class="mx-stage">
   <div class="mx-options" role="group" aria-label="Preview element">${["Button","Card","Icon"].map(s=>'<button type="button" data-sample="'+s+'">'+s+'</button>').join("")}</div>
   <div class="mx-center"><button class="mx-subject" type="button" aria-label="Play sample"></button></div>
   <div class="mx-play">${actions("replay","Replay","replay",true)}${actions("loop","Loop","loop")}<button type="button" data-mx="slow" aria-label="Slow preview" title="Half speed preview">½×</button></div>
  </div>
  <div class="mx-row mx-meta"><div><h3></h3><small></small></div>${actions("favorite","Favorite","heart")}${actions("edit","Edit","tune",true)}</div>
  <div class="mx-detail">
   <div class="mx-settings">
    <div class="mx-row mx-duration"><label for="mx-time">Duration</label><output for="mx-time"></output></div>
    <input type="range" id="mx-time" min="100" max="650" step="25">
    <div class="mx-presets">${[[150,"Quick"],[250,"Standard"],[400,"Relaxed"]].map(([ms,text])=>'<button type="button" data-time="'+ms+'">'+text+'</button>').join("")}</div>
    <div class="mx-row mx-timing"><div><strong></strong><code></code></div><span></span></div>
   </div>
   <p class="mx-reduced"></p>
   <div class="mx-actions">${actions("copy","Copy CSS","code",true)}<button type="button" data-mx="apply">Apply to Composer ${icon("apply")}</button></div>
  </div>
 </section>
 <div class="mx-notice" hidden role="status"></div>
 <div class="mx-fallback" hidden><label>Copy CSS manually<textarea rows="5" readonly></textarea></label><button type="button" data-mx="done">Done</button></div>`;
 root.replaceChildren(view);
 const $=sel=>view.querySelector(sel),all=sel=>view.querySelectorAll(sel);
 const control=id=>$('[data-mx="'+id+'"]');
 const search=$(".mx-find input"),grid=$(".mx-grid"),subject=$(".mx-subject"),duration=$("#mx-time");
 const setPressed=(el,b)=>el.setAttribute("aria-pressed",String(b));
 const show=txt=>{const toast=$(".mx-notice");clearTimeout(message);toast.textContent=txt;toast.hidden=false;message=setTimeout(()=>toast.hidden=true,2200)};
 function stop(){active?.cancel();clearTimeout(timer)}
 function play(){
  stop();
  if(reduced.matches||selected==="still")return;
  const ease=motionTiming(selected),to=motionCatalog[selected][2],ms=speed*(slow?2:1);
  active=subject.animate([{transform:"none",offset:0,easing:ease},{transform:to,offset:.42},{transform:to,offset:.58,easing:ease},{transform:"none",offset:1}],{duration:ms/.42});
  if(loop)timer=setTimeout(play,ms/.42+450);
 }
 function updateSpeed(){
  duration.value=speed;$(".mx-duration output").textContent=speed+" ms";
  for(const el of all("[data-time]"))setPressed(el,+el.dataset.time===speed);
 }
 function renderSample(){
  subject.dataset.sampleType=sample;
  subject.innerHTML=sample==="Button"?'Try it out '+icon("apply"):sample==="Card"?icon("sparkle")+'<span>Project notes<small>View collection</small></span>'+icon("next"):icon("heart");
  for(const el of all("[data-sample]"))setPressed(el,el.dataset.sample===sample);
 }
 function renderFavorites(){
  all("[data-cat]").forEach(b=>{
   const k=b.dataset.cat;
   setPressed(b,k===group);
   b.querySelector("small").textContent=k==="No motion"?"":findMotions("",k,saved).length;
  });
  for(const el of all("[data-save]"))setPressed(el,saved.has(el.dataset.save));
  setPressed(control("favorite"),saved.has(selected));
 }
 function renderPreview(){
  const [title,category,transform,curve]=motionCatalog[selected],still=selected==="still";
  subject.toggleAttribute("data-press",category==="Press");
  subject.style.setProperty("--mx-speed",speed*(slow?2:1)+"ms");
  subject.style.setProperty("--mx-effect",transform);
  subject.style.setProperty("--mx-ease",motionTiming(selected));
  $(".mx-top span").textContent=still?"Static":category==="Press"?"Press & hold":"Hover or focus";
  $(".mx-meta h3").textContent=title;
  $(".mx-meta small").textContent=still?"Static":category+"  ·  "+speed+" ms";
  $(".mx-settings").hidden=still;
  $(".mx-timing strong").textContent=curve;
  $(".mx-timing code").textContent=motionTiming(selected);
  $(".mx-timing span").innerHTML=timingPlot(selected);
  if(reduced.matches||still)loop=false;
  $(".mx-reduced").textContent=reduced.matches?"Reduced motion is enabled on this device. Preview animations are paused.":"Respects reduced motion";
  for(const name of ["replay","loop","slow"])control(name).disabled=still||reduced.matches;
  setPressed(control("loop"),loop);setPressed(control("slow"),slow);
  control("favorite").hidden=still;
  control("prev").disabled=control("next").disabled=shown.length<2;
  for(const b of targets)setPressed(b,b.dataset.key===selected);
  renderFavorites();updateSpeed();
 }
 function choose(id,scroll=false){
  selected=id;renderPreview();play();
  if(scroll)targets.find(b=>b.dataset.key===id)?.scrollIntoView({block:"nearest"});
 }
 function animateCard(card){
  const id=card.dataset.key,shape=card.querySelector(".mx-token");
  if(reduced.matches||!shape)return;
  shape.getAnimations().forEach(a=>a.cancel());
  const effect=motionCatalog[id][2],ease=motionTiming(id);
  shape.animate([{transform:"none",easing:ease},{transform:effect,easing:ease},{transform:"none"}],{duration:Math.max(speed*2,420)});
 }
 function draw(){
  shown=findMotions(search.value,group,saved);
  if($(".mx-order").selectedIndex)shown.sort((a,b)=>motionCatalog[a][0].localeCompare(motionCatalog[b][0]));
  $(".mx-bar h3").textContent=group;$(".mx-filter").value=group;
  $(".mx-bar output").textContent=shown.length;
  grid.innerHTML=shown.map(id=>{
   const name=motionCatalog[id][0];
   return '<div class="mx-card"><button type="button" data-key="'+id+'">'+illustration(id)+'<strong>'+name+'</strong></button>'+
    (id==="still"?"":'<button type="button" data-save="'+id+'" aria-label="Favorite '+name+'">'+icon("heart")+'</button>')+'</div>';
  }).join("");
  targets=Array.from(all("[data-key]"));
  for(const b of targets){b.onpointerenter=()=>animateCard(b);b.onfocus=()=>animateCard(b)}
  $(".mx-scroll").scrollTop=0;$(".mx-empty").hidden=!!shown.length;
  const noSaved=group==="Favorites"&&!saved.size;
  $(".mx-empty strong").textContent=noSaved?"No favorites yet":"No matching effects";
  $(".mx-empty p").textContent=noSaved?"Use the heart to save an effect here.":"Try a shorter search or another collection.";
  control("shuffle").disabled=shown.length<2;
  if(shown.length&&!shown.includes(selected))choose(shown[0]);else renderPreview();
 }
 function setCategory(value){group=value;search.value="";draw()}
 function save(id){
  if(saved.has(id))saved.delete(id);else saved.add(id);
  try{localStorage.setItem(storage,JSON.stringify([...saved]))}catch{show("Favorites are available in this tab only.")}
  if(group==="Favorites")draw();else renderFavorites();
 }
 function step(dir){
  if(!shown.length)return;
  choose(shown[(shown.indexOf(selected)+dir+shown.length)%shown.length],true);
 }
 async function copy(){
  const value=motionCSS(selected,speed);
  try{await navigator.clipboard.writeText(value);show("CSS copied")}
  catch{const area=$(".mx-fallback textarea");$(".mx-fallback").hidden=false;area.value=value;area.focus();area.select()}
 }
 const commands={
  clear:()=>setCategory("All effects"),shuffle:()=>step(1+Math.floor(Math.random()*(shown.length-1))),
  favorite:()=>save(selected),prev:()=>step(-1),next:()=>step(1),replay:play,
  edit:()=>{const open=view.classList.toggle("mx-editing");control("edit").querySelector("span").textContent=open?"Browse":"Edit";control("edit").setAttribute("aria-expanded",String(open));control("edit").setAttribute("aria-label",open?"Browse":"Edit")},
  slow:()=>{slow=!slow;renderPreview();play()},
  loop:()=>{loop=!loop;setPressed(control("loop"),loop);if(loop)play();else stop()},
  copy,done:()=>{$(".mx-fallback").hidden=true;control("copy").focus()},
  apply:()=>{stop();onApply({motion:selected,speed})}
 };
 view.onclick=event=>{
  const b=event.target.closest("button");if(!b)return;
  const {mx,key,save:id,cat,sample:kind,time}=b.dataset;
  if(mx)commands[mx]();
  else if(key)choose(key);
  else if(id)save(id);
  else if(cat)setCategory(cat);
  else if(kind){sample=kind;renderSample();play()}
  else if(time){speed=+time;renderPreview();play()}
 };
 subject.onpointerdown=()=>{if(subject.hasAttribute("data-press")&&!loop)stop()};
 subject.onclick=event=>{if(!event.detail||!subject.hasAttribute("data-press"))play()};
 subject.onpointerenter=e=>{if(e.pointerType==="mouse"&&motionCatalog[selected][1]!=="Press"&&!loop)play()};
 subject.onfocus=()=>{if(subject.matches(":focus-visible")&&motionCatalog[selected][1]!=="Press")play()};
 search.oninput=draw;$(".mx-filter").onchange=e=>setCategory(e.target.value);$(".mx-order").onchange=draw;
 duration.oninput=()=>{speed=+duration.value;renderPreview()};duration.onchange=play;
 function shortcuts(event){
  if(event.ctrlKey||event.altKey||event.metaKey||event.target.closest("input,select,textarea"))return;
  if(event.key==="/"){event.preventDefault();search.focus()}
  if(event.key==="ArrowRight"||event.key==="ArrowLeft"){event.preventDefault();step(event.key==="ArrowLeft"?-1:1)}
 }
 const preference=()=>{stop();renderPreview()};
 const visibility=()=>{if(document.hidden)stop();else if(loop)play()};
 document.addEventListener("keydown",shortcuts);
 document.addEventListener("visibilitychange",visibility);
 reduced.addEventListener("change",preference);
 renderSample();draw();
 return ()=>{stop();clearTimeout(message);reduced.removeEventListener("change",preference);document.removeEventListener("keydown",shortcuts);document.removeEventListener("visibilitychange",visibility)};
}
