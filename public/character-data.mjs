import unicode from "./asset-catalogs/characters.mjs";
import {matchCharacters,normalized,prettyCode} from "./character-search.mjs";

// Featured items lead each collection. Old glyph keys remain unchanged for favorites.
const featured = {
 "Arrows":"2190 left arrow back|2192 right arrow forward|2191 up arrow|2193 down arrow|2194 left right arrow|2195 up down arrow|2197 up right arrow external outbound|2198 down right arrow|21A9 return arrow|21AA forward hook arrow|21D2 double right arrow implies|21BB clockwise arrow reload",
 "Punctuation & spaces":"2013 en dash|2014 em dash|2022 bullet|2026 ellipsis|2018 left single quotation mark|2019 right single quotation mark apostrophe|201C left double quotation mark|201D right double quotation mark|00AB left guillemet|00BB right guillemet|2032 prime feet minutes|2033 double prime inches seconds|00B7 middle dot|2020 dagger|2021 double dagger|00A7 section sign|00B6 paragraph pilcrow|202F narrow no break space|00A0 no break space|00BF inverted question mark spanish|00A1 inverted exclamation mark spanish",
 "Math & logic":"00B1 plus minus|00D7 multiplication cross|00F7 division|2212 minus|2260 not equal|2248 approximately equal|2264 less than or equal|2265 greater than or equal|221E infinity|221A square root|2211 summation|222B integral|2200 for all|2203 there exists|2205 empty set",
 "Science & units":"00B0 degree|2206 increment triangle delta|0394 capital delta|03C0 pi|03A9 omega ohm|00B5 micro|2030 per mille|00B2 squared superscript two|00B3 cubed superscript three|00BD one half fraction|00BC one quarter fraction|00BE three quarters fraction|2300 diameter sign",
 "Geometric shapes":"25A1 empty square|25A0 filled square|25CF filled circle|25CB empty circle|25C6 filled diamond|25C7 empty diamond|25B2 filled triangle up|25B3 empty triangle up|25B6 play triangle|25BC filled triangle down|25BD empty triangle down",
 "Box drawing":"2500 box drawings light horizontal line|2502 box drawings light vertical line|250C top left corner|2510 top right corner|2514 bottom left corner|2518 bottom right corner|251C tee right|2524 tee left|252C tee down|2534 tee up|253C four-way intersection|2550 double horizontal line|2551 double vertical line",
 "Blocks, bars & shades":"2588 full block|2591 light shade|2592 medium shade|2593 dark shade|2580 upper half block|2584 lower half block|258C left half block|2590 right half block|258F left one eighth block|2589 left seven eighths block",
 "UI marks & controls":"2713 check mark tick done|2717 ballot cross|2605 black star favorite|2606 white star|2318 command key|23F8 pause button|23F5 play button|232B backspace delete left|25CC dotted circle",
 "Accent marks & letters":"00F1 n tilde spanish|00D1 capital N tilde spanish|00E1 a acute|00E9 e acute|00ED i acute|00F3 o acute|00FA u acute|00FC u diaeresis|00E7 c cedilla|00E6 ae ligature|0153 oe ligature|00DF sharp s eszett|00E0 a grave|00E8 e grave|00EA e circumflex",
 "Currency & rights":"00A9 copyright|00AE registered trademark|2122 trademark|20AC euro|00A3 pound sterling|00A5 yen yuan|00A2 cent|20B9 rupee|20A9 won|20B1 peso|20BF bitcoin",
 "Enclosed letters & numbers":"2460 circled digit one|2461 circled digit two|24B6 circled capital a",
 "Braille patterns":"2801 braille pattern dots 1|283F braille pattern dots 123456|28FF braille pattern dots 12345678",
 "ASCII for terminals":"002B plus junction|002D hyphen minus horizontal|007C vertical bar pipe|005F underscore|003D equals double line|002A asterisk marker|0023 number sign hash|002F slash|005C backslash|005B left square bracket|005D right square bracket|0028 left parenthesis|0029 right parenthesis|003E greater than prompt|003C less than|002E full stop dot|003A colon separator|007E tilde wave|0040 at sign|0025 percent sign|0021 exclamation mark|003F question mark|005E caret",
};
const aliases={
 "Arrows":"flecha flechas arrows navigation pointer",
 "Punctuation & spaces":"puntuación typography whitespace punctuation",
 "Math & logic":"matemática math equation operator logic",
 "Science & units":"científico ciencia science greek griego measurement unit",
 "Geometric shapes":"formas shape geometry",
 "Box drawing":"marcos líneas frame border corner line layout tree terminal box drawing",
 "Blocks, bars & shades":"barra bloque barras progress meter bars blocks shading terminal",
 "UI marks & controls":"interface status control button icon",
 "Accent marks & letters":"letras accents accent typography latín latin diacritics",
 "Currency & rights":"moneda currency copyright trademark",
 "Enclosed letters & numbers":"circled enclosed numbered step",
 "Braille patterns":"braille dots pixel dots",
 "ASCII for terminals":"ascii terminal command line cli console",
};
const seen=new Set();
const appendChar=(group,[raw,name])=>{
 const hex=prettyCode(raw);
 if(seen.has(hex))return [];
 seen.add(hex);
 return [{group,hex,glyph:String.fromCodePoint(parseInt(hex,16)),name,
          find:normalized(name+" "+group+" "+aliases[group])}];
};
// Reserve featured characters for their chosen collections before filling the Unicode blocks.
const first=new Map(Object.entries(featured).map(([group,items])=>[group,items.split("|").flatMap(item=>{
 const [hex,...words]=item.split(" ");return appendChar(group,[hex,words.join(" ")]);
})]));
const collections=[...first].map(([group,head])=>[...head,...(unicode[group]??[]).flatMap(row=>appendChar(group,row))]);
export const characters = [
 ...collections.flatMap(col=>col.slice(0,5)),
 ...collections.flatMap(col=>col.slice(5)),
];
export const findCharacters=(q,group="")=>matchCharacters(characters,q,group);
export function displayCharacter(item){
 return /^(?:00A0|202F|2800|200[0-9A]|205F)$/.test(item.hex)?"␣":item.glyph;
}
