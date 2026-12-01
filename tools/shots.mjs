/* Headless UI snapshots + console check via Chrome DevTools Protocol.
   Usage: node tools/shots.mjs [port]
   Requires a local Chrome/Edge and network access to 127.0.0.1 only. */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, ".shots");
fs.mkdirSync(OUT, { recursive: true });

const APP_PORT = process.argv[2] || "8199";
const BASE = `http://127.0.0.1:${APP_PORT}/`;
const DEBUG_PORT = 9333;

const CHROME = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
].find((p) => fs.existsSync(p));
if (!CHROME) {
  console.error("Chrome/Edge not found");
  process.exit(1);
}

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "nihao-shots-"));
const chrome = spawn(CHROME, [
  "--headless=new",
  "--no-sandbox",
  "--disable-gpu",
  "--disable-crash-reporter",
  "--hide-scrollbars",
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-extensions",
  `--remote-debugging-port=${DEBUG_PORT}`,
  `--user-data-dir=${profile}`,
  "about:blank"
], { stdio: "ignore", detached: false });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForDevtools() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
      if (res.ok) return await res.json();
    } catch { /* not up yet */ }
    await sleep(250);
  }
  throw new Error("DevTools endpoint did not start");
}

const version = await waitForDevtools();
const ws = new WebSocket(version.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  ws.addEventListener("open", resolve, { once: true });
  ws.addEventListener("error", reject, { once: true });
});

let seq = 0;
const pending = new Map();
const listeners = new Map();
const consoleErrors = [];

ws.addEventListener("message", (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    if (msg.error) reject(new Error(msg.error.message));
    else resolve(msg.result);
    return;
  }
  if (msg.method) {
    for (const fn of listeners.get(msg.method) || []) fn(msg.params);
    if (msg.method === "Runtime.exceptionThrown") {
      const d = msg.params.exceptionDetails;
      consoleErrors.push("exception: " + (d.exception?.description || d.text));
    }
    if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
      consoleErrors.push("console.error: " + msg.params.args.map((a) => a.value ?? a.description).join(" "));
    }
    if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") {
      consoleErrors.push("log: " + msg.params.entry.text);
    }
  }
});

function send(method, params = {}, sessionId) {
  const id = ++seq;
  return new Promise((resolve, reject) => {
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
}

function once(method, timeout = 15000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout waiting for " + method)), timeout);
    const fn = (params) => {
      clearTimeout(timer);
      const arr = listeners.get(method) || [];
      listeners.set(method, arr.filter((x) => x !== fn));
      resolve(params);
    };
    listeners.set(method, [...(listeners.get(method) || []), fn]);
  });
}

const target = await send("Target.createTarget", { url: "about:blank" });
const attached = await send("Target.attachToTarget", { targetId: target.targetId, flatten: true });
const session = attached.sessionId;

await send("Page.enable", {}, session);
await send("Runtime.enable", {}, session);
await send("Log.enable", {}, session);

async function viewport(width, height, mobile = true) {
  await send("Emulation.setDeviceMetricsOverride", {
    width, height, deviceScaleFactor: 2, mobile,
    screenOrientation: { type: "portraitPrimary", angle: 0 }
  }, session);
}

let lastBase = "";
async function goTo(url) {
  const [base, hash = ""] = url.split("#");
  if (base === lastBase) {
    await evaluate(`location.hash = ${JSON.stringify("#" + hash)}`);
    await sleep(500);
    return;
  }
  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url }, session);
  await loaded;
  lastBase = base;
  await sleep(700);
}

async function evaluate(expression) {
  const res = await send("Runtime.evaluate", {
    expression, awaitPromise: true, returnByValue: true
  }, session);
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.text);
  return res.result?.value;
}

async function shot(name, fullPage = false) {
  const params = { format: "png", fromSurface: true, captureBeyondViewport: fullPage };
  if (fullPage) {
    const metrics = await send("Page.getLayoutMetrics", {}, session);
    const size = metrics.cssContentSize || metrics.contentSize;
    params.clip = { x: 0, y: 0, width: size.width, height: Math.min(size.height, 4000), scale: 1 };
  }
  const { data } = await send("Page.captureScreenshot", params, session);
  const file = path.join(OUT, name + ".png");
  fs.writeFileSync(file, Buffer.from(data, "base64"));
  console.log("shot", name, fs.statSync(file).size + "b");
}

async function click(selector) {
  await evaluate(`document.querySelector(${JSON.stringify(selector)})?.click()`);
  await sleep(450);
}

try {
  await viewport(390, 844);

  await goTo(BASE + "#/home");
  await shot("01-home-mobile");
  await shot("02-home-mobile-full", true);

  await goTo(BASE + "#/scene/food");
  await shot("03-scene-food");
  await shot("04-scene-food-full", true);

  await goTo(BASE + "#/practice");
  await shot("05-practice");

  await goTo(BASE + "#/me");
  await shot("06-me");

  // city guides
  await goTo(BASE + "#/spots");
  await shot("21-spots");
  await shot("22-spots-full", true);
  await click(".city-card");
  await sleep(500);
  await shot("23-city-beijing");
  await shot("24-city-beijing-full", true);

  // flashcard, flipped
  await goTo(BASE + "#/practice");
  await click("[data-action='start-session']");
  await sleep(400);
  await shot("07-flash-front");
  await click("#flipCard");
  await shot("08-flash-back");

  // quiz, answered
  await goTo(BASE + "#/practice");
  await click("[data-action='pick-mode'][data-mode='quiz']");
  await click("[data-action='start-session']");
  await sleep(500);
  await shot("09-quiz");
  await evaluate("document.querySelector('.option')?.click()");
  await sleep(450);
  await shot("10-quiz-answered");

  // run through the remaining questions to reach the result screen
  for (let i = 0; i < 11; i++) {
    await evaluate("document.querySelector('[data-action=next]')?.click()");
    await sleep(140);
    await evaluate("document.querySelector('.option')?.click()");
    await sleep(140);
  }
  await evaluate("document.querySelector('[data-action=next]')?.click()");
  await sleep(400);
  await shot("16-result");

  // language sheet
  await goTo(BASE + "#/home");
  await click("#langBtn");
  await shot("17-lang-sheet");
  await evaluate("document.querySelector('#sheetClose')?.click()");

  // Arabic RTL
  await goTo(BASE + "?lang=ar#/home");
  await shot("11-home-ar");
  await goTo(BASE + "?lang=ar#/scene/transport");
  await shot("12-scene-ar");
  await goTo(BASE + "?lang=ar#/practice");
  await click("[data-action='pick-mode'][data-mode='quiz']");
  await click("[data-action='start-session']");
  await sleep(400);
  await shot("18-quiz-ar");

  // Arabic city guides
  await goTo(BASE + "?lang=ar#/spots");
  await shot("25-spots-ar");
  await click(".city-card");
  await sleep(500);
  await shot("26-city-ar");

  // Japanese + Korean UI
  await goTo(BASE + "?lang=ja#/practice");
  await shot("13-practice-ja");

  // desktop
  await viewport(1280, 900, false);
  await goTo(BASE + "#/home");
  await shot("14-home-desktop");

  // live language switch through the sheet
  await viewport(390, 844);
  await goTo(BASE + "#/home");
  await click("#langBtn");
  await click("[data-lang='ko']");
  await shot("20-home-ko");

  // search
  await goTo(BASE + "#/home");
  await evaluate(`(() => { const i = document.querySelector('#searchInput');
    i.value = "多少钱"; i.dispatchEvent(new Event("input", { bubbles: true })); })()`);
  await sleep(500);
  await shot("19-search");

  const swCount = await evaluate("navigator.serviceWorker.getRegistrations().then(r => r.length)");
  const man = await evaluate("fetch('./manifest.webmanifest').then(r => r.status + ' ' + r.headers.get('content-type'))");
  console.log("service worker registrations:", swCount, "| manifest:", man);

  // ---- smoke: every language renders cleanly
  const problems = [];
  for (const code of ["en", "es", "ja", "ko", "fr", "de", "ru", "ar"]) {
    await goTo(`${BASE}?lang=${code}#/home`);
    const info = await evaluate(`(() => {
      const text = document.body.innerText;
      const raw = text.match(/\\b(?:nav|common|practice|me|home|learn|quiz|toast|spots|tr)\\.[a-zA-Z][\\w.]*/g) || [];
      return {
        scenes: document.querySelectorAll('.scene-card').length,
        raw: [...new Set(raw)].slice(0, 4),
        dir: document.documentElement.dir,
        tab: document.querySelector('.tab span')?.textContent || ''
      };
    })()`);
    const wantDir = code === "ar" ? "rtl" : "ltr";
    if (info.scenes !== 7) problems.push(`${code}: ${info.scenes} scene cards`);
    if (info.raw.length) problems.push(`${code}: raw i18n keys ${info.raw.join(", ")}`);
    if (info.dir !== wantDir) problems.push(`${code}: dir=${info.dir}`);
    console.log("smoke", code, "|", info.tab, "|", info.dir, "|", info.scenes);
  }

  // city guides: navigation order, city list, city detail
  await goTo(BASE + "?lang=en#/spots");
  const cityList = await evaluate(`(() => ({
    cities: document.querySelectorAll('.city-card').length,
    covers: document.querySelectorAll('.city-art img').length,
    firstCover: (document.querySelector('.city-art img') || {}).getAttribute ? document.querySelector('.city-art img').getAttribute('src') : '',
    tabs: [...document.querySelectorAll('.tab span')].map((e) => e.textContent),
    leaked: /\\b(?:spots|nav)\\.[a-z]/.test(document.body.innerText)
  }))()`);
  if (cityList.cities !== 47) problems.push(`spots: ${cityList.cities} city cards`);
  if (cityList.covers !== 47) problems.push(`spots: ${cityList.covers} cover photos`);
  if (!/\/uploads\//.test(cityList.firstCover)) problems.push(`spots: bad cover ${cityList.firstCover}`);
  if (cityList.tabs.join(",") !== "Learn,Practise,Translate,Spots,Me") {
    problems.push(`nav order: ${cityList.tabs.join(",")}`);
  }
  if (cityList.leaked) problems.push("spots: leaked i18n key");
  console.log("nav order:", cityList.tabs.join(" | "));

  await click(".city-card");
  await sleep(600);
  const cityDetail = await evaluate(`(() => ({
    title: document.querySelector('.page-title')?.textContent || '',
    spots: document.querySelectorAll('.spot-card').length,
    days: document.querySelectorAll('.route-day').length,
    hotels: document.querySelectorAll('.hotel-card').length,
    foreign: document.querySelectorAll('.tag-jade').length,
    art: document.querySelectorAll('svg.art').length,
    photos: document.querySelectorAll('.spot-carousel img').length
  }))()`);
  if (cityDetail.title !== "Beijing") problems.push(`city title: ${cityDetail.title}`);
  if (cityDetail.spots !== 3) problems.push(`city spots: ${cityDetail.spots}`);
  if (cityDetail.days < 1) problems.push(`city route days: ${cityDetail.days}`);
  if (cityDetail.hotels !== 2) problems.push(`city hotels: ${cityDetail.hotels}`);
  if (cityDetail.foreign < 2) problems.push(`foreign-friendly tags: ${cityDetail.foreign}`);
  if (cityDetail.art + cityDetail.photos < 4) problems.push(`city media count: ${cityDetail.art + cityDetail.photos}`);
  console.log("city detail:", JSON.stringify(cityDetail));

  // pinyin toggle
  await goTo(BASE + "?lang=en#/me");
  await click("[data-key='pinyin']");
  await goTo(BASE + "#/scene/food");
  const pinyinOff = await evaluate("document.querySelectorAll('.phrase-pinyin').length");
  await goTo(BASE + "#/me");
  await click("[data-key='pinyin']");
  await goTo(BASE + "#/scene/food");
  const pinyinOn = await evaluate("document.querySelectorAll('.phrase-pinyin').length");
  if (pinyinOff !== 0 || pinyinOn !== 8) {
    problems.push(`pinyin toggle: off=${pinyinOff}, on=${pinyinOn}`);
  }
  console.log("pinyin toggle:", pinyinOff, "->", pinyinOn);
  await goTo(BASE + "#/home");

  // dark mode
  await viewport(390, 844);
  await evaluate("localStorage.setItem('hello-china.v1', JSON.stringify({lang:'en',theme:'dark',pinyin:true,slow:false,mastered:{},streak:{count:0,last:''}}))");
  const reloaded = once("Page.loadEventFired");
  await send("Page.reload", { ignoreCache: true }, session);
  await reloaded;
  lastBase = BASE;
  await sleep(900);
  await shot("15-home-dark");

  console.log("\nConsole errors:", consoleErrors.length ? "\n" + consoleErrors.join("\n") : "none");
  if (problems.length) {
    console.error("Smoke problems:\n" + problems.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("Smoke checks: all passed");
  }
} finally {
  try { await send("Browser.close"); } catch {}
  ws.close();
  chrome.kill();
  await sleep(300);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
