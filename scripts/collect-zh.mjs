// Collects every Chinese text the site can speak → scripts/zh-texts.json
// Run with: npm run audio (then gen-audio.py records the new ones).
import { readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { zhOf, zhRuns } from "../lib/zh.ts";

const ROOTS = ["lib", "app", "components"];
const files = [];
const walk = (d) => {
  for (const f of readdirSync(d)) {
    const p = join(d, f);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(f) && !/audio-manifest|[\\/]zh\.ts$/.test(p)) files.push(p);
  }
};
ROOTS.forEach(walk);

// Same transform as speakable() in lib/pinyin.ts
const speakable = (t) => t.replace(/…/g, "，").trim();
const out = new Set();
const add = (t) => t && out.add(speakable(t));
for (const f of files) {
  const src = readFileSync(f, "utf8");
  // 1) Every Chinese piece anywhere (data, French explanations, JSX text).
  zhRuns(src).forEach(add);
  // 2) Whole strings passed to say() and shown in .zh elements.
  for (const m of src.matchAll(/"((?:[^"\\\n]|\\.)*)"/g)) {
    const s = m[1];
    if (!zhRuns(s).length) continue;
    add(zhOf(s));
    if (!/[a-zà-ÿ0-9=+]/.test(s)) for (const v of [s, s.replace(/ · /g, "，"), s.replace(/ \/ /g, "，")]) add(v);
  }
}
// 3) Every single character (game tiles split words into characters).
for (const t of [...out]) for (const c of t) if (/[\u3400-\u9fff\uf900-\ufaff]/.test(c)) add(c);
const list = [...out].sort();
writeFileSync(new URL("./zh-texts.json", import.meta.url), JSON.stringify(list, null, 1));
console.log(list.length, "texts");
