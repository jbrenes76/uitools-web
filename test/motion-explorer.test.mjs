import test from "node:test";
import assert from "node:assert/strict";
import {motionCatalog, motions, motionTiming, motionCSS} from "../public/engine.mjs";
import {findMotions} from "../public/motion-explorer.mjs";

test("Motion search combines collection, keyword and saved effects", () => {
  const all = findMotions();
  assert.equal(all.length, 25);
  assert.deepEqual(findMotions("", "No motion"), ["still"]);
  assert.deepEqual(findMotions("  ROCK  tap ", "Press"), ["pressRock"]);
  assert.deepEqual(findMotions("focus", "Press"), []);
  assert.deepEqual(findMotions("hover", "Favorites", new Set(["lift", "pressRock"])), ["lift"]);
  const grouped = ["Translate", "Scale", "Rotate", "Spring", "Press"].flatMap(group => findMotions("", group));
  assert.deepEqual(grouped.sort(), all.sort());
});

test("Exported CSS matches every Composer effect and respects reduced motion", () => {
  for (const id of findMotions()) {
    const [, group, transform] = motionCatalog[id];
    const css = motionCSS(id, 400);
    assert.equal(motions[id], transform);
    assert.match(css, /^@media \(prefers-reduced-motion: no-preference\) \{/);
    assert.ok(css.includes("transition: transform 400ms " + motionTiming(id)));
    const trigger = group === "Press" ? ":active" : ":is(:hover, :focus-visible)";
    assert.ok(css.includes(".demo-button" + trigger + " { transform: " + transform + "; }"));
  }
  assert.match(motionCSS("still"), /transition: none; transform: none/);
  assert.equal(motionCSS("missing"), motionCSS("still"));
  assert.match(motionCSS("spring", Infinity), /250ms/);
  assert.match(motionCSS("spring", -1), /100ms/);
  assert.match(motionCSS("spring", 900), /650ms/);
});
