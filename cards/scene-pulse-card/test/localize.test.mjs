import { test } from "node:test";
import assert from "node:assert/strict";

import { localize, relativeTime } from "../src/localize.ts";

const hass = (language) => ({ language, locale: { language } });

test("placeholders and fallbacks", () => {
  assert.equal(localize(hass("en"), "for_mode", { mode: "Night" }), "For Night");
  assert.equal(localize(hass("el"), "for_mode", { mode: "Νύχτα" }), "Για Νύχτα");
  assert.equal(localize(hass("de"), "title"), "Scenes"); // a language without a dictionary falls back to English
});

// Every language uses only English keys, with the same {placeholders}; a missing key falls back to English.
// French is complete (issue #29). See docs/translations.md.
test("every language matches English: no extra keys, same placeholders, French complete", async () => {
  const fs = await import("node:fs");
  const src = fs.readFileSync(new URL("../src/localize.ts", import.meta.url), "utf8");
  const langs = [...src.matchAll(/^const (\w+): Dict = \{/gm)].map((m) => m[1]);
  const block = (name) => src.split(`const ${name}: Dict = {`)[1].split("\n};")[0];
  const keys = (b) =>
    Object.fromEntries(
      [...b.matchAll(/^\s+(\w+): "((?:[^"\\]|\\.)*)",?\s*$/gm)].map((m) => [m[1], [...m[2].matchAll(/\{(\w+)\}/g)].map((x) => x[1]).sort().join()])
    );
  const en = keys(block("en"));
  assert.ok(langs.includes("fr") && langs.includes("el"), `languages found: ${langs}`);
  for (const lang of langs) {
    const other = keys(block(lang));
    assert.deepEqual(Object.keys(other).filter((k) => !(k in en)), [], `keys of ${lang} that English doesn't have`);
    for (const k of Object.keys(other)) assert.equal(other[k], en[k], `placeholders of ${lang}.${k}`);
    if (lang === "fr") assert.deepEqual(Object.keys(en).filter((k) => !(k in other)), [], "French is complete");
  }
});

test("relative time", () => {
  const now = Date.parse("2026-10-10T12:00:00Z");
  assert.equal(relativeTime(hass("en"), "2026-10-10T11:59:50Z", now), "just now");
  assert.equal(relativeTime(hass("en"), "2026-10-08T12:00:00Z", now), "2 days ago");
});
