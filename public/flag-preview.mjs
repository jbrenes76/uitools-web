import {flags,flagCols,flagRows} from "./asset-catalogs/flag-atlas.mjs";
export function editorFlag(item){
 const index=flags.get(item.region);
 if(index===undefined)return null;
 const shape=document.createElement("span");
 shape.className="lex-flag";
 shape.style.setProperty("--flag-cols",flagCols*100+"%");
 shape.style.setProperty("--flag-rows",flagRows*100+"%");
 shape.style.setProperty("--flag-x",(index%flagCols)/(flagCols-1)*100+"%");
 shape.style.setProperty("--flag-y",Math.floor(index/flagCols)/(flagRows-1)*100+"%");
 return shape;
}
