/* Data + asset integrity checks. Run: node tools/check-data.mjs */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const warnings = [];

function fail(msg) { errors.push(msg); }
function warn(msg) { warnings.push(msg); }

/* ---------- load data files the same way the browser does ---------- */
const sandbox = { window: {} };
vm.createContext(sandbox);
for (const rel of [
  "assets/js/data/i18n.js",
  "assets/js/data/phrases.js",
  "assets/js/data/cities.js",
  "assets/js/data/cities-extra.js",
  "assets/js/data/cities-extra2.js",
  "assets/js/data/cities-extra3.js",
  "assets/js/data/cities-extra4.js",
  "assets/js/data/cities-extra5.js",
  "assets/js/data/cities-extra6.js",
  "assets/js/data/cities-extra7.js",
  "assets/js/data/cities-extra8.js",
  "assets/js/data/cities-extra9.js",
  "assets/js/data/cities-extra10.js",
  "assets/js/data/cities-extra11.js",
  "assets/js/data/cities-extra12.js",
  "assets/js/data/cities-extra13.js",
  "assets/js/data/cities-extra14.js",
  "assets/js/data/cities-extra15.js",
  "assets/js/data/cities-extra16.js",
  "assets/js/data/cities-extra17.js",
  "assets/js/data/cities-extra18.js",
  "assets/js/data/cities-extra19.js",
  "assets/js/data/cities-extra20.js",
  "assets/js/data/cities-extra21.js",
  "assets/js/data/cities-extra22.js",
  "assets/js/data/cities-extra23.js",
  "assets/js/data/cities-extra24.js",
  "assets/js/data/cities-extra25.js",
  "assets/js/data/cities-extra26.js",
  "assets/js/data/cities-extra27.js",
  "assets/js/data/cities-extra28.js",
  "assets/js/data/cities-extra29.js",
  "assets/js/data/cities-extra30.js",
  "assets/js/data/cities-extra31.js",
  "assets/js/data/cities-extra32.js",
  "assets/js/data/cities-extra33.js",
  "assets/js/data/cities-extra34.js",
  "assets/js/data/cities-extra35.js",
  "assets/js/data/cities-extra36.js",
  "assets/js/data/cities-extra37.js",
  "assets/js/data/cities-extra38.js",
  "assets/js/data/cities-extra39.js",
  "assets/js/data/cities-extra40.js",
  "assets/js/data/cities-extra41.js",
  "assets/js/data/cities-extra42.js",
  "assets/js/data/cities-extra43.js",
  "assets/js/data/cities-extra44.js",
  "assets/js/data/cities-extra45.js",
  "assets/js/data/cities-extra46.js",
  "assets/js/data/cities-extra47.js",
  "assets/js/data/cities-extra48.js",
  "assets/js/data/cities-extra49.js",
  "assets/js/data/cities-extra50.js",
  "assets/js/data/cities-extra51.js",
  "assets/js/data/cities-extra52.js",
  "assets/js/data/cities-extra53.js",
  "assets/js/data/cities-extra54.js",
  "assets/js/data/cities-extra55.js",
  "assets/js/data/cities-extra56.js",
  "assets/js/data/cities-extra57.js",
  "assets/js/data/cities-extra58.js",
  "assets/js/data/cities-extra59.js",
  "assets/js/data/cities-extra60.js",
  "assets/js/data/cities-extra61.js",
  "assets/js/data/cities-extra62.js",
  "assets/js/data/cities-extra63.js",
  "assets/js/data/cities-extra64.js",
  "assets/js/data/cities-extra65.js",
  "assets/js/data/cities-extra66.js",
  "assets/js/data/cities-extra67.js",
  "assets/js/data/cities-extra68.js",
  "assets/js/data/cities-extra69.js",
  "assets/js/data/cities-extra70.js",
  "assets/js/data/cities-extra71.js",
  "assets/js/data/cities-extra72.js",
  "assets/js/data/cities-extra73.js",
  "assets/js/data/cities-extra74.js",
  "assets/js/data/cities-extra75.js",
  "assets/js/data/cities-extra76.js",
  "assets/js/data/cities-extra77.js",
  "assets/js/data/cities-extra78.js",
  "assets/js/data/cities-extra79.js",
  "assets/js/data/cities-extra80.js",
  "assets/js/data/cities-extra81.js",
  "assets/js/data/cities-extra82.js",
  "assets/js/data/cities-extra83.js",
  "assets/js/data/cities-extra84.js",
  "assets/js/data/cities-extra85.js",
  "assets/js/data/cities-extra86.js",
  "assets/js/data/cities-extra87.js",
  "assets/js/data/cities-extra88.js",
  "assets/js/data/cities-extra89.js",
  "assets/js/data/cities-extra90.js",
  "assets/js/data/cities-extra91.js",
  "assets/js/data/cities-extra92.js",
  "assets/js/data/cities-extra93.js",
  "assets/js/data/cities-extra94.js",
  "assets/js/data/city-foods.js",
  "assets/js/data/city-photos.js",
  "assets/js/data/city-photos-extra.js",
  "assets/js/data/city-photos-extra2.js",
  "assets/js/data/city-photos-extra3.js",
  "assets/js/art.js"
]) {
  const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
  try {
    vm.runInContext(src, sandbox, { filename: rel });
  } catch (err) {
    fail(`${rel} failed to evaluate: ${err.message}`);
  }
}

const UI = sandbox.window.HELLO_CHINA_UI;
const DATA = sandbox.window.HELLO_CHINA_DATA;
const CITY_DATA = sandbox.window.HELLO_CHINA_CITIES;
const ART = sandbox.window.HELLO_CHINA_ART;
let cities = [];
let spotCount = 0;
if (!UI || !DATA) {
  fail("Global data objects missing");
  report();
}

const LANGS = UI.langs.map((l) => l.code);
const EXPECTED = ["en", "es", "ja", "ko", "fr", "de", "ru", "ar"];
if (JSON.stringify(LANGS) !== JSON.stringify(EXPECTED)) {
  fail(`Language list is ${LANGS.join(",")}; expected ${EXPECTED.join(",")}`);
}

/* ---------- UI copy parity ---------- */
const baseKeys = Object.keys(UI.strings.en).sort();
for (const code of LANGS) {
  const pack = UI.strings[code];
  if (!pack) { fail(`UI strings missing for "${code}"`); continue; }
  const keys = Object.keys(pack).sort();
  const missing = baseKeys.filter((k) => !(k in pack));
  const extra = keys.filter((k) => !baseKeys.includes(k));
  if (missing.length) fail(`[${code}] missing UI keys: ${missing.join(", ")}`);
  if (extra.length) fail(`[${code}] unknown UI keys: ${extra.join(", ")}`);
  for (const [k, v] of Object.entries(pack)) {
    if (typeof v !== "string" || !v.trim()) fail(`[${code}] empty UI string: ${k}`);
  }
}

/* ---------- scenes & phrases ---------- */
const scenes = DATA.scenes;
if (scenes.length !== 7) fail(`Expected 7 scenes, found ${scenes.length}`);

const ids = new Set();
const zhSet = new Set();
let phraseCount = 0;

for (const scene of scenes) {
  for (const field of ["name", "desc", "tip"]) {
    for (const code of LANGS) {
      const val = scene[field] && scene[field][code];
      if (!val || !String(val).trim()) fail(`Scene "${scene.id}" missing ${field}.${code}`);
    }
  }
  if (!scene.icon) warn(`Scene "${scene.id}" has no icon`);
  if (scene.phrases.length !== 8) fail(`Scene "${scene.id}" has ${scene.phrases.length} phrases (expected 8)`);

  for (const p of scene.phrases) {
    phraseCount++;
    if (ids.has(p.id)) fail(`Duplicate phrase id: ${p.id}`);
    ids.add(p.id);
    if (zhSet.has(p.zh)) warn(`Duplicate Chinese text: ${p.zh} (${p.id})`);
    zhSet.add(p.zh);
    if (!p.zh || !p.zh.trim()) fail(`Phrase ${p.id} missing zh`);
    if (!p.pinyin || !p.pinyin.trim()) fail(`Phrase ${p.id} missing pinyin`);
    else if (!/[āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(p.pinyin)) {
      warn(`Phrase ${p.id} pinyin has no tone marks: ${p.pinyin}`);
    }
    for (const code of LANGS) {
      const val = p.tr && p.tr[code];
      if (!val || !String(val).trim()) fail(`Phrase ${p.id} missing translation: ${code}`);
    }
    // English text should not still contain CJK (a copy/paste slip)
    if (p.tr.en && /[\u4e00-\u9fff]/.test(p.tr.en)) fail(`Phrase ${p.id} English still contains Chinese`);
  }
}

if (phraseCount !== 56) fail(`Expected 56 phrases, found ${phraseCount}`);

const html = fs.readFileSync(path.join(ROOT, "index.html"), "utf8");

/* every key referenced by the UI code or markup must exist */
const appSrc = fs.readFileSync(path.join(ROOT, "assets/js/app.js"), "utf8");
const usedKeys = new Set();
for (const m of appSrc.matchAll(/\bt\("([^"]+)"/g)) usedKeys.add(m[1]);
for (const m of html.matchAll(/data-i18n="([^"]+)"/g)) usedKeys.add(m[1]);
for (const m of appSrc.matchAll(/\[data-i18n="([^"]+)"\]/g)) usedKeys.add(m[1]);
for (const key of usedKeys) {
  if (!(key in UI.strings.en)) fail(`UI references a missing key: ${key}`);
}

/* ---------- city guides ---------- */
const cityList = (CITY_DATA && CITY_DATA.cities) || [];
cities = cityList;
if (cities.length < 6) fail(`Expected at least 6 cities, found ${cities.length}`);
const cityIds = new Set();
for (const c of cities) {
  if (cityIds.has(c.id)) fail(`Duplicate city id: ${c.id}`);
  cityIds.add(c.id);
  for (const field of ["name", "tag", "intro"]) {
    for (const code of LANGS) {
      if (!c[field] || !c[field][code]) fail(`City ${c.id} missing ${field}.${code}`);
    }
  }
  if (!ART) fail("Art module missing");
  else if (!String(ART.svg(c.kind, c.palette)).startsWith("<svg")) fail(`City ${c.id} art failed (${c.kind})`);
  if (!c.attractions || c.attractions.length < 3) fail(`City ${c.id} needs at least 3 attractions`);
  for (const a of c.attractions) {
    spotCount++;
    for (const code of LANGS) {
      if (!a.name || !a.name[code]) fail(`Attraction ${a.id} missing name.${code}`);
      if (!a.blurb || !a.blurb[code]) fail(`Attraction ${a.id} missing blurb.${code}`);
    }
    if (!(a.hours > 0)) fail(`Attraction ${a.id} has no duration`);
    if (!a.ticket) fail(`Attraction ${a.id} has no ticket info`);
    if (ART && !String(ART.svg(a.kind, a.palette)).startsWith("<svg")) fail(`Attraction ${a.id} art failed`);
    if (!a.photos || a.photos.length === 0) {
      if (!a.photosPending) warnings.push(`Attraction ${a.id}: illustrated fallback (photos pending)`);
      continue;
    }
    if (a.photos.length < 3 && !a.photosPending) fail(`Attraction ${a.id} needs at least 3 photos`);
    for (const p of a.photos || []) {
      if (!/^\/uploads\/(?:(?:gallery|real)\/)?[A-Za-z0-9._-]+$/.test(p)) fail(`Attraction ${a.id} has bad photo ${p}`);
    }
  }
  if (!c.hotels || c.hotels.length < 2) fail(`City ${c.id} needs at least 2 hotels`);
  for (const h of c.hotels) {
    if (!h.name || !h.zh || !h.area || !h.price) fail(`City ${c.id} hotel is incomplete`);
    if (!h.tags || !h.tags.includes("foreign")) fail(`City ${c.id} hotel "${h.name}" is not marked foreign-friendly`);
  }
  if (!c.route || !c.route.length) fail(`City ${c.id} has no route`);
  for (const day of c.route || []) {
    if (!day.stops || !day.stops.length) fail(`City ${c.id} has an empty route day`);
    for (const st of day.stops) {
      if (!c.attractions.some((a) => a.id === st.id)) fail(`City ${c.id} route references unknown stop ${st.id}`);
      if (["walk", "metro", "taxi"].indexOf(st.transport) === -1) fail(`City ${c.id} stop ${st.id} has bad transport`);
    }
  }
}

/* ---------- city food introductions ---------- */
const FOODS = (sandbox.window && sandbox.window.HELLO_CHINA_CITY_FOODS) || {};
for (const c of cities) {
  const list = FOODS[c.id];
  if (!Array.isArray(list) || !list.length) fail(`City ${c.id} has no food introductions`);
  for (const f of list || []) {
    if (!f.zh || !f.en || !f.desc) fail(`City ${c.id} has an incomplete food entry`);
  }
}

/* ---------- referenced local assets exist ---------- */
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
for (const ref of refs) {
  if (/^(https?:|data:|#)/.test(ref)) continue;
  const clean = ref.replace(/^\.\//, "").split("?")[0];
  const full = path.join(ROOT, clean);
  if (!fs.existsSync(full)) fail(`index.html references missing file: ${ref}`);
}

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, "manifest.webmanifest"), "utf8"));
for (const icon of manifest.icons) {
  const full = path.join(ROOT, icon.src.replace(/^\.\//, ""));
  if (!fs.existsSync(full)) fail(`manifest icon missing: ${icon.src}`);
}

/* ---------- report ---------- */
function report() {
  for (const w of warnings) console.warn("warn  " + w);
  for (const e of errors) console.error("error " + e);
  if (errors.length) {
    console.error(`\n${errors.length} error(s), ${warnings.length} warning(s)`);
    process.exit(1);
  }
  console.log(
    `OK · ${scenes.length} scenes · ${phraseCount} phrases · ${cities.length} cities · ${spotCount} city spots · ` +
      `${LANGS.length} languages · ${baseKeys.length} UI keys each · ${warnings.length} warning(s)`
  );
  process.exit(0);
}
report();
