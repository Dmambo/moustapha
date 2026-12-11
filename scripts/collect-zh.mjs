// Collects every Chinese string the app can speak → scripts/zh-texts.json
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOTS = ["lib", "app", "components"];
const CJK = /[㐀-鿿]/;
const files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(f) && !/audio-manifest/.test(f)) files.push(p);
  }
};
ROOTS.forEach(walk);

// Same transform as speakable() in lib/pinyin.ts
const speakable = (t) => t.replace(/…/g, "，");
const out = new Set();
for (const f of files) {
  const src = readFileSync(f, "utf8");
  for (const m of src.matchAll(/"((?:[^"\\\n]|\\.)*)"/g)) {
    const s = m[1];
    if (!CJK.test(s) || /[a-zà-ÿ0-9=+]/.test(s)) continue; // French prose is never spoken
    // Variants used at call sites (sons page)
    for (const v of [s, s.replace(/ · /g, "，"), s.replace(/ \/ /g, "，")]) out.add(speakable(v).trim());
  }
}
const list = [...out].sort();
writeFileSync(new URL("./zh-texts.json", import.meta.url), JSON.stringify(list, null, 1));
console.log(list.length, "texts");
