// UI Tools: decision-only color workbench. No site state changes until Apply.
const FULL = 360;
const hue = (n) => ((n % FULL) + FULL) % FULL;
const clamp = (n) => Math.round(Math.min(1, Math.max(0, n)) * 255);
const byte = (n) => clamp(n).toString(16).padStart(2, "0");

export function normalizeHex(value) {
  const text = String(value ?? "").trim().replace(/^#/, "");
  if (/^[a-f0-9]{3}$/i.test(text)) return "#" + [...text.toLowerCase()].map((n) => n + n).join("");
  return /^[a-f0-9]{6}$/i.test(text) ? "#" + text.toLowerCase() : null;
}

function channels(hex) {
  const value = normalizeHex(hex);
  if (!value) throw new TypeError("Expected a 3- or 6-digit hex color.");
  return [1, 3, 5].map((at) => parseInt(value.slice(at, at + 2), 16) / 255);
}

export function hexToHsl(hex) {
  const [r, g, b] = channels(hex);
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  const d = max - min, l = (max + min) / 2;
  if (!d) return [0, 0, l];
  const angle = max === r ? (g - b) / d : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [hue(angle * 60), d / (1 - Math.abs(2 * l - 1)), l];
}

export function hslToHex(h, s, l) {
  const chroma = (1 - Math.abs(2 * l - 1)) * s;
  const sector = hue(h) / 60;
  const cross = chroma * (1 - Math.abs(sector % 2 - 1));
  const match = l - chroma / 2;
  const rgb = [[chroma, cross, 0], [cross, chroma, 0], [0, chroma, cross],
    [0, cross, chroma], [cross, 0, chroma], [chroma, 0, cross]][Math.floor(sector)];
  return "#" + rgb.map((n) => byte(n + match)).join("");
}

const harmonies = {
  complementary: { label: "Complementary", angles: [180], description: "Opposite hues give a strong visual contrast. Let one lead and use the other sparingly." },
  analogous: { label: "Analogous", angles: [-30, 30], description: "Neighboring hues feel related. Differences in lightness keep the page from looking flat." },
  triadic: { label: "Triadic", angles: [120, 240], description: "Three evenly spaced hues give variety. Pick one lead color before assigning the other two." },
  split: { label: "Split complementary", angles: [150, 210], description: "The neighbors of the opposite hue offer contrast without a single direct rival." },
  tetradic: { label: "Tetradic", angles: [60, 180, 240], description: "Two complementary pairs give you range. A neutral surface can help the brighter colors coexist." }
};

export function harmonyPalette(color, mode = "complementary", hueOverride) {
  const seed = normalizeHex(color);
  if (!seed) throw new TypeError("Invalid harmony seed.");
  const [sourceHue, sourceSat, sourceLight] = hexToHsl(seed);
  const h = Number.isFinite(hueOverride) ? hue(hueOverride) : sourceHue;
  const s = sourceSat > .001 ? sourceSat : .68;
  const l = sourceSat > .001 ? sourceLight : .48;
  if (!Object.hasOwn(harmonies, mode)) throw new RangeError("Unknown harmony.");
  return [{ name: "Base", hex: seed, angle: h }, ...harmonies[mode].angles.map((offset, index) => ({
    name: "Color " + (index + 2), hex: hslToHex(h + offset, s, l), angle: hue(h + offset)
  }))];
}

export function tonePalette(color) {
  const seed = normalizeHex(color);
  if (!seed) throw new TypeError("Invalid tone seed.");
  const rgb = channels(seed);
  return [
    ["Tint 66%", 1, .66], ["Tint 33%", 1, .33], ["Base", 0, 0], ["Shade 25%", 0, .25], ["Shade 50%", 0, .50]
  ].map(([name, mix, amount]) => ({
    name, hex: "#" + rgb.map((n) => byte(n * (1 - amount) + mix * amount)).join("")
  }));
}

const style = [
  ".uit-colordecider{min-width:0;color:var(--text,#251e18)}",
  ".uit-cd-subnav,.uit-cd-seed,.uit-cd-actions{display:flex;gap:.45rem;flex-wrap:wrap;align-items:center}",
  ".uit-cd-subnav{margin:0 0 .75rem}",
  ".uit-cd-subnav button,.uit-cd-actions button{font-size:.8rem;line-height:1.3}",
  ".uit-colordecider h3{margin:0 0 .3rem;font-size:1rem}",
  ".uit-cd-pane p{color:var(--muted,#66574b);font-size:.85rem;line-height:1.45;margin:.45rem 0 .7rem}",
  ".uit-cd-seed label{display:grid;gap:.25rem;font-size:.78rem;font-weight:700}",
  ".uit-cd-seed input[type=color]{width:3.1rem;min-height:2.55rem;border:1px solid var(--line,#d9d0c3);border-radius:.45rem;background:var(--sheet,#fffdf8);padding:3px}",
  ".uit-cd-seed input[type=text]{width:6.2rem;min-height:2.55rem;border:1px solid var(--line,#d9d0c3);border-radius:.45rem;background:var(--sheet,#fffdf8);color:inherit;padding:.35rem;font: .85rem ui-monospace, monospace}",
  ".uit-cd-seed input[aria-invalid=true]{border-color:var(--red,#a33520);box-shadow:0 0 0 1px var(--red,#a33520)}",
  ".uit-cd-sync{align-self:end;min-height:2.55rem!important;font-size:.73rem!important;line-height:1.3}",
  ".uit-cd-row{display:grid;gap:.25rem;margin:.8rem 0;font-size:.82rem;font-weight:700}",
  ".uit-cd-row output{font-size:.78rem;font-weight:400;margin-left:.3rem}",
  ".uit-cd-row select{font:inherit}",
  ".uit-cd-wheel{position:relative;width: min(100%,10.5rem);aspect-ratio:1;margin:.55rem auto .3rem;border-radius:50%;cursor:crosshair;background:conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);touch-action:manipulation}",
  ".uit-cd-wheel:before{content:'';position:absolute;inset:26%;border-radius:50%;background:var(--sheet,#fffdf8);opacity:.94}",
  ".uit-cd-wheelmark{position:absolute;width:1rem;height:1rem;border-radius:50%;border:2px solid #fff;box-shadow:0 0 0 1.5px #1e1a17;transform:translate(-50%,-50%);pointer-events:none}",
  ".uit-cd-wheelmark[data-selected=true]{box-shadow:0 0 0 2px #1e1a17,0 0 0 4px #fff}",
  ".uit-cd-palette{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,4.4rem),1fr));gap:.35rem;margin:.55rem 0 .7rem}",
  ".uit-cd-palette button{display:grid;text-align:start;gap:.2rem;min-width:0;padding:.27rem .32rem;font:inherit;line-height:1.22}",
  ".uit-cd-palette small,.uit-cd-palette code{font-size:.69rem;overflow-wrap:anywhere}",
  ".uit-cd-chip{width:100%;height:1.75rem;border-radius:.28rem;border:1px solid #6e665d}",
  ".uit-cd-actions{justify-content:space-between}",
  ".uit-cd-actions output{font: .76rem ui-monospace,monospace}",
  ".uit-cd-pane textarea{width:100%;padding:.35rem;border:1px solid var(--line,#d9d0c3);border-radius:6px;background:var(--sheet,#fffdf8);color:var(--text,#251e18)}",
  ".uit-cd-guide dl{margin:.25rem 0;font-size:.84rem}",
  ".uit-cd-guide dt{font-weight:760;margin:.65rem 0 .12rem}",
  ".uit-cd-guide dd{margin:0;color:var(--muted,#66574b);line-height:1.4}",
  ".uit-cd-status{min-height:1.25em;margin:.35rem 0 0!important;font-size:.77rem!important;color:var(--muted,#66574b)}",
  ".uit-cd-pane[hidden],.uit-cd-wheel[hidden],.uit-cd-row[hidden]{display:none!important}"
].join("\n");

let instance = 0;
function installStyle(doc) {
  if (doc.getElementById("uit-color-decider-style")) return;
  const el = doc.createElement("style");
  el.id = "uit-color-decider-style";
  el.textContent = style;
  doc.head.append(el);
}

export function initColorTools({ container, getAccent, onApply, externalNavigation=false }) {
  if (!container) throw new TypeError("Color tools need a container.");
  const doc = container.ownerDocument;
  installStyle(doc);
  const key = "uit-cd-" + (++instance);
  const root = doc.createElement("section");
  root.className = "uit-colordecider";
  root.setAttribute("aria-label", "Color decisions");
  root.innerHTML = [
    '<div class="uit-cd-subnav" role="group" aria-label="Color decision views">',
    '<button type="button" data-view="harmony">Color wheel</button>',
    '<button type="button" data-view="tones">Tints &amp; shades</button>',
    '<button type="button" data-view="guide">Design guide</button></div>',
    '<div class="uit-cd-pane" data-pane="build">',
    '<h3 data-cd="heading">Color wheel</h3>',
    '<p data-cd="intro">Explore related colors without editing the page.</p>',
    '<div class="uit-cd-seed"><label>Base color <input type="color" data-cd="picker"></label>',
    '<label>Hex <input type="text" autocomplete="off" spellcheck="false" data-cd="text" aria-describedby="' + key + '-hint"></label>',
    '<button type="button" class="uit-cd-sync" data-cd="sync">Use current accent</button></div>',
    '<p id="' + key + '-hint" data-cd="hint">Enter #RGB or #RRGGBB.</p>',
    '<label class="uit-cd-row" data-cd="harmonies">Harmony <select data-cd="mode"></select></label>',
    '<div data-cd="wheel" class="uit-cd-wheel" aria-hidden="true"></div>',
    '<label class="uit-cd-row" data-cd="hue-label"><span>Base hue <output data-cd="angle"></output></span><input type="range" min="0" max="359" step="1" data-cd="hue"></label>',
    '<p data-cd="explain"></p>',
    '<div class="uit-cd-palette" role="group" aria-label="Suggested colors" data-cd="palette"></div>',
    '<div class="uit-cd-actions"><output data-cd="selected"></output>',
    '<button type="button" data-cd="copy-hex">Copy HEX</button><button type="button" data-cd="copy-palette">Copy palette</button><button type="button" class="primary" data-cd="apply">Apply as accent</button></div>',
    '<textarea rows="3" data-cd="manual" aria-label="Palette text to copy manually" readonly hidden></textarea>',
    '<p class="uit-cd-status" role="status" data-cd="status"></p></div>',
    '<div class="uit-cd-pane uit-cd-guide" data-pane="guide" hidden>',
    '<h3>Give colors jobs</h3>',
    '<dl><dt>Surface</dt><dd>Start neutral and leave enough quiet space behind text.</dd>',
    '<dt>Accent</dt><dd>Reserve one standout color for primary actions, links or focus.</dd>',
    '<dt>Support</dt><dd>Use related hues to organize cards and sections. Keep critical meaning readable without relying on color alone.</dd>',
    '<dt>Check contrast</dt><dd>Hue relationships do not guarantee readable text. Use the Contrast tools to test the actual foreground and background in both themes.</dd></dl>',
    '</div>'
  ].join("");
  container.replaceChildren(root);
  if(externalNavigation)root.querySelector(".uit-cd-subnav").hidden=true;
  const q = (name) => root.querySelector('[data-cd="' + name + '"]');
  const views = [...root.querySelectorAll("[data-view]")], build = root.querySelector('[data-pane="build"]'), guide = root.querySelector('[data-pane="guide"]');
  const picker = q("picker"), field = q("text"), wheel = q("wheel"), angle = q("angle"), slider = q("hue"),
    modes = q("mode"), palette = q("palette"), selected = q("selected"), status = q("status"),
    apply = q("apply"), hint = q("hint");
  const currentAccent = () => normalizeHex(typeof getAccent === "function" ? getAccent() : null);
  let original = currentAccent() || "#a33520", seed = original, baseHue = hexToHsl(seed)[0];
  let mode = "complementary", view = "harmony", active = 0, items = [];
  for (const [id, entry] of Object.entries(harmonies)) {
    const option = doc.createElement("option");
    option.value = id;
    option.textContent = entry.label;
    modes.append(option);
  }
  const writeStatus = (message) => { status.textContent = message; };

  function updateSelection(index) {
    active = index;
    for (const [i, button] of [...palette.children].entries()) button.setAttribute("aria-pressed", String(i === active));
    for (const [i, marker] of [...wheel.children].entries()) marker.dataset.selected = String(i === active);
    const hex = items[active]?.hex;
    selected.textContent = hex ? "Selected " + hex.toUpperCase() : "";
    const invalid=Boolean(field.getAttribute("aria-invalid")==="true");
    apply.disabled=!hex||typeof onApply!=="function"||invalid;
    q("copy-hex").disabled=!hex||invalid;q("copy-palette").disabled=!items.length||invalid;
  }

  function paintSwatches() {
    const tones = view === "tones";
    items = tones ? tonePalette(seed) : harmonyPalette(seed, mode, baseHue);
    palette.replaceChildren();
    wheel.replaceChildren();
    for (const [index, item] of items.entries()) {
      const button = doc.createElement("button");
      button.type = "button";
      const swatch = doc.createElement("span");
      swatch.className = "uit-cd-chip";
      swatch.style.backgroundColor = item.hex;
      swatch.setAttribute("aria-hidden", "true");
      const label = doc.createElement("small"), hex = doc.createElement("code");
      label.textContent = item.name;
      hex.textContent = item.hex.toUpperCase();
      button.append(swatch, label, hex);
      button.addEventListener("click", () => {
        updateSelection(index);
        writeStatus("Selected " + item.hex.toUpperCase() + ". The page is unchanged.");
      });
      palette.append(button);
      if (!tones) {
        const marker = doc.createElement("span"), rad = item.angle * Math.PI / 180;
        marker.className = "uit-cd-wheelmark";
        marker.style.backgroundColor = item.hex;
        marker.style.left = (50 + Math.sin(rad) * 37) + "%";
        marker.style.top = (50 - Math.cos(rad) * 37) + "%";
        wheel.append(marker);
      }
    }
    q("explain").textContent = tones ? "Mix the base with white for tints or with black for shades. Test the result against the surface before using it for text." : harmonies[mode].description;
    updateSelection(tones ? 2 : 0);
  }

  function chooseSeed(next, newHue = null, normalizeField = true) {
    const normalized = normalizeHex(next);
    if (!normalized) return false;
    seed = normalized;
    const [h, saturation] = hexToHsl(seed);
    if (newHue !== null) baseHue = hue(newHue);
    else if (saturation) baseHue = h;
    picker.value = seed;
    if (normalizeField) field.value = seed.toUpperCase();
    field.removeAttribute("aria-invalid");
    hint.textContent = "Enter #RGB or #RRGGBB.";
    slider.value = String(hue(Math.round(baseHue)));
    angle.textContent = slider.value + "°";
    paintSwatches();
    return true;
  }

  function changeHue(value) {
    const [, s, l] = hexToHsl(seed);
    chooseSeed(hslToHex(value, s || .68, s ? l : .48), value);
    writeStatus("");
  }

  function setView(next) {
    q("manual").hidden=true;view = next;
    for (const button of views) button.setAttribute("aria-pressed", String(button.dataset.view === view));
    const tones = view === "tones";
    guide.hidden = view !== "guide";
    build.hidden = !guide.hidden;
    q("heading").textContent = tones ? "Tints & shades" : "Color wheel";
    q("intro").textContent = tones ? "Explore lighter and darker versions of a color without editing the page." : "Explore related colors without editing the page.";
    q("harmonies").hidden = tones;
    q("hue-label").hidden = tones;
    wheel.hidden = tones;
    writeStatus("");
    if (view !== "guide") paintSwatches();
  }

  for (const button of views) button.addEventListener("click", () => setView(button.dataset.view));
  picker.addEventListener("input", () => { chooseSeed(picker.value); writeStatus(""); });
  field.addEventListener("input", () => {
    if (chooseSeed(field.value, null, false)) writeStatus("");
    else {
      field.setAttribute("aria-invalid", "true");
      hint.textContent = "Use 3 or 6 hex digits, for example #A33520.";
      writeStatus("");
      updateSelection(active);
    }
  });
  field.addEventListener("change", () => {
    const value=normalizeHex(field.value);
    if(value===seed)field.value=value.toUpperCase();
    else if(value)chooseSeed(value);
  });
  slider.addEventListener("input", () => changeHue(Number(slider.value)));
  wheel.addEventListener("click", (event) => {
    const box = wheel.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const dx = (event.clientX - box.left) / box.width - .5;
    const dy = (event.clientY - box.top) / box.height - .5;
    if (Math.hypot(dx, dy) < .22 || Math.hypot(dx, dy) > .51) return;
    changeHue(hue(Math.round(Math.atan2(dx, -dy) * 180 / Math.PI)));
  });
  modes.addEventListener("change", () => {
    if (!Object.hasOwn(harmonies, modes.value)) return;
    mode = modes.value;
    paintSwatches();
    writeStatus("");
  });
  async function copyColor(value,label){
    const manual=q("manual");
    try{await navigator.clipboard.writeText(value);manual.hidden=true;writeStatus(label+" copied. The page is unchanged.")}
    catch{manual.value=value;manual.hidden=false;manual.focus();manual.select();writeStatus("Select and copy the text manually. The page is unchanged.")}
  }
  q("copy-hex").addEventListener("click",()=>{if(items[active])void copyColor(items[active].hex.toUpperCase(),"HEX color")});
  q("copy-palette").addEventListener("click",()=>{if(items.length)void copyColor(items.map(item=>item.hex.toUpperCase()).join(", "),"Palette")});
  function refreshFromAccent() {
    const latest = currentAccent();
    if (!latest) return false;
    original = latest;
    chooseSeed(original);
    writeStatus("Loaded the current accent. The page is unchanged.");
    return true;
  }
  q("sync").addEventListener("click", refreshFromAccent);
  apply.addEventListener("click", () => {
    const picked = items[active]?.hex;
    if (!picked || typeof onApply !== "function" || apply.disabled) return;
    onApply(picked);
    writeStatus("Applied " + picked.toUpperCase() + " to the current theme’s accent.");
  });
  chooseSeed(seed);
  setView("harmony");
  return { refreshFromAccent, show(view){if(["harmony","tones","guide"].includes(view))setView(view)} };
}
