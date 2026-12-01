/* End-to-end test for the voice-translator tab.
   Starts a mock OpenAI-compatible endpoint, drives headless Chrome, writes screenshots.
   Usage: node tools/test-translate.mjs [appPort] */
import { spawn } from "node:child_process";
import fs from "node:fs";
import http from "node:http";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, ".shots");
fs.mkdirSync(OUT, { recursive: true });

const APP_PORT = process.argv[2] || "8199";
const BASE = `http://127.0.0.1:${APP_PORT}/`;
const MOCK_PORT = 8300;
const DEBUG_PORT = 9334;

const problems = [];
const check = (ok, msg) => { if (!ok) problems.push(msg); console.log((ok ? "ok   " : "FAIL ") + msg); };

/* ---------- mock OpenAI-compatible server ---------- */
const mock = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "content-type, authorization");
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") { res.writeHead(204); res.end(); return; }
  if (!req.url.endsWith("/chat/completions")) { res.writeHead(404); res.end(); return; }
  let body = "";
  req.on("data", (c) => { body += c; });
  req.on("end", () => {
    const out = { zh: "你好，请问洗手间在哪里？", pinyin: "nǐ hǎo, qǐng wèn xǐ shǒu jiān zài nǎ lǐ?" };
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({
      id: "mock-1",
      choices: [{ index: 0, message: { role: "assistant", content: JSON.stringify(out) } }]
    }));
  });
});
await new Promise((r) => mock.listen(MOCK_PORT, "127.0.0.1", r));
console.log("mock AI listening on", MOCK_PORT);

/* ---------- chrome + CDP ---------- */
const CHROME = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
].find((p) => fs.existsSync(p));
if (!CHROME) { console.error("Chrome/Edge not found"); process.exit(1); }

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "nihao-tr-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-crash-reporter",
  "--hide-scrollbars", "--no-first-run", "--no-default-browser-check",
  "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
  `--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${profile}`, "about:blank"
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function devtools() {
  for (let i = 0; i < 60; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
      if (res.ok) return res.json();
    } catch { /* retry */ }
    await sleep(250);
  }
  throw new Error("DevTools endpoint did not start");
}

const version = await devtools();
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
      consoleErrors.push("exception: " + (msg.params.exceptionDetails.exception?.description || msg.params.exceptionDetails.text));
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
      listeners.set(method, (listeners.get(method) || []).filter((x) => x !== fn));
      resolve(params);
    };
    listeners.set(method, [...(listeners.get(method) || []), fn]);
  });
}

const target = await send("Target.createTarget", { url: "about:blank" });
const { sessionId: session } = await send("Target.attachToTarget", { targetId: target.targetId, flatten: true });
await send("Page.enable", {}, session);
await send("Runtime.enable", {}, session);
await send("Emulation.setDeviceMetricsOverride", {
  width: 390, height: 844, deviceScaleFactor: 2, mobile: true,
  screenOrientation: { type: "portraitPrimary", angle: 0 }
}, session);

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
  const res = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, session);
  if (res.exceptionDetails) {
    throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
  }
  return res.result?.value;
}

async function shot(name) {
  const { data } = await send("Page.captureScreenshot", { format: "png", fromSurface: true }, session);
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(data, "base64"));
  console.log("shot", name);
}

async function typeAndSubmit(text) {
  await evaluate(`(() => {
    const input = document.querySelector("#trInput");
    input.value = ${JSON.stringify(text)};
    document.querySelector("#trForm").requestSubmit();
  })()`);
}

try {
  await goTo(BASE + "#/translate");
  const tabs = await evaluate("document.querySelectorAll('.tab').length");
  const firstTab = await evaluate("document.querySelector('.tab span').textContent");
  const translateTab = await evaluate("document.querySelectorAll('.tab')[2].textContent.trim()");
  check(tabs === 5, "bottom nav has 5 tabs (got " + tabs + ")");
  check(firstTab === "Learn", "first tab label is Learn (got " + JSON.stringify(firstTab) + ")");
  check(translateTab === "Translate", "third tab is Translate (got " + JSON.stringify(translateTab) + ")");
  check(await evaluate("!!document.querySelector('.mic-btn')"), "mic button rendered");
  await shot("tr-01-default");

  // built-in phrasebook path
  await typeAndSubmit("How much is it?");
  await sleep(700);
  const zh1 = await evaluate("document.querySelector('.tr-zh')?.textContent || ''");
  check(zh1 === "多少钱？", "typed English phrase matched 多少钱？ (got " + JSON.stringify(zh1) + ")");
  check(await evaluate("!!document.querySelector('.tr-badge')"), "result shows a source badge");
  check(await evaluate("document.querySelectorAll('.tr-hist').length === 1"), "history gained one entry");
  await shot("tr-02-builtin-result");

  // no-match path
  await typeAndSubmit("zzzz qqqq wwww");
  await sleep(500);
  check(await evaluate("!!document.querySelector('.tr-error')"), "unmatched text shows an error card");
  await shot("tr-03-no-match");

  // speech recognition path (fake media stream; may still be unavailable headless)
  await evaluate("document.querySelector('.mic-btn').click()");
  await sleep(1600);
  const micState = await evaluate(`(() => ({
    status: document.querySelector("#trStatus")?.textContent || "",
    error: !!document.querySelector(".tr-error"),
    toast: document.querySelector("#toast")?.hidden === false
  }))()`);
  console.log("mic path:", JSON.stringify(micState));
  await evaluate("document.querySelector('.mic-btn')?.click()");

  // configure the mock AI provider through the settings sheet
  await evaluate("document.querySelector('[data-action=open-ai]').click()");
  await sleep(400);
  await shot("tr-04-settings");
  await evaluate(`(() => {
    document.querySelector("#aiBase").value = "http://127.0.0.1:${MOCK_PORT}/v1";
    document.querySelector("#aiModel").value = "mock-model";
    document.querySelector("#aiKey").value = "test-key";
    document.querySelector("[data-action=ai-mode][data-mode=ai]").click();
  })()`);
  await sleep(200);
  await evaluate("document.querySelector('[data-action=save-ai]').click()");
  await sleep(400);
  check(await evaluate("document.querySelector('.tr-hint') === null"), "built-in hint disappears once AI is configured");

  await typeAndSubmit("Where is the restroom?");
  await sleep(1200);
  const zh2 = await evaluate("document.querySelector('.tr-zh')?.textContent || ''");
  check(zh2 === "你好，请问洗手间在哪里？", "AI path returned the mock translation (got " + JSON.stringify(zh2) + ")");
  const badge = await evaluate("document.querySelector('.tr-badge')?.textContent || ''");
  check(badge.includes("AI"), "AI result is badged (got " + JSON.stringify(badge) + ")");
  check(await evaluate("document.querySelectorAll('.tr-hist').length === 2"), "history grew to two entries");
  await shot("tr-05-ai-result");

  // history replay rewrites the result card
  await evaluate("document.querySelectorAll('[data-action=tr-history]')[1].click()");
  await sleep(400);
  const zh3 = await evaluate("document.querySelector('.tr-zh')?.textContent || ''");
  check(zh3 === "多少钱？", "history replay restores the earlier translation");

  // RTL layout
  await goTo(BASE + "?lang=ar#/translate");
  check(await evaluate("document.documentElement.dir") === "rtl", "Arabic switches to RTL");
  await shot("tr-06-arabic");

  // other languages render without leaked keys
  for (const code of ["es", "ja", "ko", "fr", "de", "ru"]) {
    await goTo(`${BASE}?lang=${code}#/translate`);
    const label = await evaluate("document.querySelector('.tab span').textContent");
    const leaked = await evaluate("/(?:^|\\s)(tr|nav)\\.[a-z]/.test(document.body.innerText)");
    check(!leaked && label && label !== "nav.translate", code + " translator renders (" + label + ")");
  }

  // persistence of AI config after reload
  await goTo(BASE + "?lang=en#/translate");
  const reloaded = once("Page.loadEventFired");
  await send("Page.reload", {}, session);
  await reloaded;
  lastBase = BASE;
  await sleep(800);
  check(await evaluate("document.querySelector('.tr-hint') === null"), "AI config persists after reload");
} catch (err) {
  problems.push("exception: " + err.message);
  console.error(err);
} finally {
  console.log("\nconsole errors:", consoleErrors.length ? "\n" + consoleErrors.join("\n") : "none");
  if (problems.length) {
    console.error("\n" + problems.length + " problem(s):\n" + problems.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("\nall translator checks passed");
  }
  try { await send("Browser.close"); } catch {}
  ws.close();
  chrome.kill();
  mock.close();
  await sleep(300);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
