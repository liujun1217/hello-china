/* End-to-end browser test for Hello,China: quotas, auth, subscription, admin.
   Requires the backend on :8787 and Chrome. Screenshots go to .shots/. */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(ROOT, ".shots");
fs.mkdirSync(OUT, { recursive: true });
const BASE = "http://127.0.0.1:8787/";
const ADMIN_PW = process.env.ADMIN_PASSWORD || "admin12345";
const DEBUG_PORT = 9335;
const PHOTO_A = path.join(ROOT, "docs", "preview", "city-beijing.png");
const PHOTO_B = path.join(ROOT, "docs", "preview", "home-en.png");

const problems = [];
const check = (ok, label, extra) => {
  if (!ok) problems.push(label + (extra ? " :: " + JSON.stringify(extra) : ""));
  console.log((ok ? "ok   " : "FAIL ") + label + (ok ? "" : " :: " + JSON.stringify(extra)));
};

const CHROME = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe"
].find((p) => fs.existsSync(p));
if (!CHROME) { console.error("Chrome/Edge not found"); process.exit(1); }

const profile = fs.mkdtempSync(path.join(os.tmpdir(), "hc-app-"));
const chrome = spawn(CHROME, [
  "--headless=new", "--no-sandbox", "--disable-gpu", "--disable-crash-reporter",
  "--hide-scrollbars", "--no-first-run", "--no-default-browser-check",
  "--use-fake-device-for-media-stream", "--use-fake-ui-for-media-stream",
  `--remote-debugging-port=${DEBUG_PORT}`, `--user-data-dir=${profile}`, "about:blank"
], { stdio: "ignore" });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitDevtools() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(`http://127.0.0.1:${DEBUG_PORT}/json/version`);
      if (r.ok) return r.json();
    } catch { /* retry */ }
    await sleep(250);
  }
  throw new Error("devtools did not start");
}

const version = await waitDevtools();
const ws = new WebSocket(version.webSocketDebuggerUrl);
await new Promise((res, rej) => {
  ws.addEventListener("open", res, { once: true });
  ws.addEventListener("error", rej, { once: true });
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
    if (msg.error) reject(new Error(msg.error.message)); else resolve(msg.result);
    return;
  }
  if (msg.method) {
    for (const fn of listeners.get(msg.method) || []) fn(msg.params);
    if (msg.method === "Runtime.exceptionThrown") {
      const d = msg.params.exceptionDetails;
      consoleErrors.push(d.exception?.description || d.text);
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
function once(method, timeout = 20000) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("timeout: " + method)), timeout);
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

async function goTo(url) {
  const loaded = once("Page.loadEventFired");
  await send("Page.navigate", { url }, session);
  await loaded;
  await sleep(800);
}
async function evaluate(expression) {
  const res = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true }, session);
  if (res.exceptionDetails) throw new Error(res.exceptionDetails.exception?.description || res.exceptionDetails.text);
  return res.result?.value;
}
async function shot(name) {
  const { data } = await send("Page.captureScreenshot", { format: "png", fromSurface: true }, session);
  fs.writeFileSync(path.join(OUT, name + ".png"), Buffer.from(data, "base64"));
  console.log("shot", name);
}
async function click(selector) {
  const ok = await evaluate(`(() => { const el = document.querySelector(${JSON.stringify(selector)});
    if (!el) return false; el.click(); return true; })()`);
  if (!ok) throw new Error("missing element: " + selector);
  await sleep(450);
}
async function text(selector) {
  return evaluate(`document.querySelector(${JSON.stringify(selector)})?.innerText || ""`);
}
async function translate(text) {
  await evaluate(`(() => {
    const i = document.querySelector("#trInput");
    if (!i) return false;
    i.value = ${JSON.stringify(text)};
    document.querySelector("#trForm").requestSubmit();
    return true;
  })()`);
  await sleep(700);
}

const email = "e2e_" + Date.now() + "@test.local";

/* admin API helpers (used to fetch verification / reset links) */
let adminToken = "";
async function adminLogin() {
  if (adminToken) return adminToken;
  const res = await fetch(BASE + "api/admin/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "admin@hellochina.app", password: ADMIN_PW })
  });
  const data = await res.json();
  adminToken = data.token;
  return adminToken;
}
async function emailToken(kind, to) {
  const token = await adminLogin();
  const res = await fetch(BASE + "api/admin/emails", { headers: { Authorization: "Bearer " + token } });
  const data = await res.json();
  const mail = (data.emails || []).find((e) => e.kind === kind && e.to_email === to);
  const m = mail && String(mail.body).match(new RegExp("\\?" + kind + "=([^\\s]+)"));
  return m ? decodeURIComponent(m[1]) : "";
}

try {
  // The test hits the same IP repeatedly; lift the per-IP guest cap first.
  const preToken = await adminLogin();
  await fetch(BASE + "api/admin/settings", {
    method: "PUT",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + preToken },
    body: JSON.stringify({ guestIpDaily: 999 })
  });

  await goTo(BASE + "#/translate");
  await sleep(600);
  let pill = await text(".quota-pill");
  check(/Guest trial/i.test(pill) && /0 \/ 5/.test(pill), "guest starts at 0/5", pill);
  await shot("ac-01-guest");

  // hold-to-talk: fake SpeechRecognition so the countdown can be checked headlessly
  await evaluate(`(() => {
    window.SpeechRecognition = class {
      constructor() { this.onstart = null; this.onresult = null; this.onerror = null; this.onend = null; }
      start() { setTimeout(() => { if (this.onstart) this.onstart(); }, 10); }
      stop() { setTimeout(() => { if (this.onend) this.onend(); }, 30); }
      abort() { setTimeout(() => { if (this.onend) this.onend(); }, 0); }
    };
    const btn = document.querySelector("#micBtn");
    btn.dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerId: 7, button: 0 }));
  })()`);
  await sleep(1200);
  const countdown = await text("#micCountdown");
  check(Number(countdown) >= 27 && Number(countdown) <= 30, "voice countdown starts at 30s while holding", countdown);
  check(!(await evaluate("document.querySelector('#micTimer').hidden")), "countdown is visible while holding");
  const progress = await evaluate("document.querySelector('#micProgress').style.width");
  check(/%$/.test(progress) && parseFloat(progress) < 100, "countdown progress advances", progress);
  await shot("ac-18-voice-countdown");
  await evaluate(`document.querySelector("#micBtn").dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 7, button: 0 }))`);
  await sleep(500);
  check(await evaluate("document.querySelector('#micTimer').hidden"), "countdown hides after release");

  // simulate the 30s deadline by fast-forwarding the clock
  await evaluate(`(() => {
    const realNow = Date.now;
    window.__realNow = realNow;
    document.querySelector("#micBtn").dispatchEvent(new PointerEvent("pointerdown", { bubbles: true, pointerId: 8, button: 0 }));
    Date.now = () => realNow() + 31000;
  })()`);
  await sleep(600);
  const limitToast = await text("#toast");
  check(/30-second limit/i.test(limitToast), "voice stops at the 30s limit", limitToast);
  check(await evaluate("document.querySelector('#micTimer').hidden"), "countdown hides at the 30s limit");
  await evaluate(`(() => {
    Date.now = window.__realNow;
    delete window.__realNow;
    document.querySelector("#micBtn").dispatchEvent(new PointerEvent("pointerup", { bubbles: true, pointerId: 8, button: 0 }));
  })()`);
  await sleep(200);

  for (let i = 1; i <= 5; i++) {
    await translate("How much is it?");
    const zh = await text(".tr-zh");
    if (zh !== "多少钱？") { check(false, "translation " + i + " returns Chinese", zh); break; }
  }
  pill = await text(".quota-pill");
  check(/5 \/ 5/.test(pill), "guest quota reaches 5/5", pill);
  check(await evaluate("!!document.querySelector('.paywall')"), "paywall appears when guest quota is empty");
  check(await evaluate("!document.querySelector('.mic-btn')"), "mic is hidden on paywall");
  await shot("ac-02-paywall");

  // register from the paywall
  await click("[data-action='open-auth']");
  check(await evaluate("!document.querySelector('#authSheet').hidden"), "auth sheet opens");
  await click("[data-action='auth-mode'][data-mode='register']");
  await evaluate(`(() => {
    document.querySelector("#authName").value = "E2E Traveler";
    document.querySelector("#authEmail").value = ${JSON.stringify(email)};
    document.querySelector("#authPassword").value = "secret123";
    document.querySelector("#authForm").requestSubmit();
  })()`);
  await sleep(1200);
  const sheetHidden = await evaluate("document.querySelector('#authSheet').hidden");
  check(sheetHidden, "auth sheet closes after signup");
  pill = await text(".quota-pill");
  check(/Daily free/i.test(pill) && /0 \/ 10/.test(pill), "member quota becomes 0/10", pill);
  check(!(await evaluate("!!document.querySelector('.paywall')")), "paywall removed after login");
  await shot("ac-03-member");
  await click("[data-nav='me']");
  await sleep(600);
  await shot("ac-14-unverified");
  await click("[data-nav='translate']");
  await sleep(300);

  // verify email through the link in the email
  const vt = await emailToken("verify", email);
  check(!!vt, "verification email link captured");
  await goTo(BASE + "?verify=" + encodeURIComponent(vt) + "#/me");
  await sleep(1500);
  const vdbg = await evaluate(`({
    url: location.href,
    banner: document.querySelector(".banner")?.innerText || "",
    account: document.querySelector(".account-card")?.innerText || ""
  })`);
  console.log("verify debug:", JSON.stringify(vdbg));
  check(!(await evaluate("!!document.querySelector('.banner.warn')")), "email verified via link");
  check((await text(".account-card")).includes(email), "still signed in after verification");
  await click("[data-nav='translate']");
  await sleep(400);

  // member translation
  await translate("How much is it?");
  const zh = await text(".tr-zh");
  check(zh.length > 0, "member translation works", zh);
  pill = await text(".quota-pill");
  check(/1 \/ 10/.test(pill), "member usage increments to 1/10", pill);

  // me page
  await click("[data-nav='me']");
  await sleep(2500);
  await shot("ac-04-me");
  const accountText = await text(".account-card");
  check(accountText.includes(email), "account card shows the signed-in email", accountText);
  check(/Free plan/i.test(await text(".sub-status")), "subscription panel shows free plan");

  // subscribe
  await click(".sub-plan[data-plan='week']");
  check(await evaluate("document.querySelectorAll('.plan-card').length === 2"), "subscription sheet lists 2 plans");
  const planText = await text("#subSheet");
  check(/19\.90/.test(planText) && /59\.90/.test(planText), "subscription sheet shows the new prices", planText);
  await shot("ac-05-plans");
  await click("#subBuy");
  await sleep(1400);
  const subStatus = await text(".sub-status");
  check(/Active until/.test(subStatus), "subscription becomes active", subStatus);
  await shot("ac-06-subscribed");

  // unlimited translation
  await click("[data-nav='translate']");
  await sleep(500);
  pill = await text(".quota-pill");
  check(/Unlimited/i.test(pill), "translate page shows unlimited", pill);
  await translate("How much is it?");
  check(await evaluate("!!document.querySelector('.tr-zh')"), "subscriber can translate");
  await shot("ac-07-unlimited");

  /* ---------- password reset + account deletion ---------- */
  await click("[data-nav='me']");
  await sleep(500);
  await click("[data-action='logout']");
  await sleep(900);
  check((await text(".account-card")).includes("Guest"), "logged out to guest");

  await click("[data-action='open-auth']");
  await evaluate(`document.querySelector("#authEmail").value = ${JSON.stringify(email)}`);
  await click("[data-action='forgot']");
  await sleep(800);
  const rt = await emailToken("reset", email);
  check(!!rt, "reset email link captured");

  await goTo(BASE + "?reset=" + encodeURIComponent(rt) + "#/me");
  await sleep(900);
  check(!(await evaluate("document.querySelector('#resetSheet').hidden")), "reset sheet opens from link");
  await shot("ac-15-reset-sheet");
  await evaluate(`(() => {
    document.querySelector("#resetPassword").value = "brand-new-789";
    document.querySelector("#resetConfirm").value = "brand-new-789";
    document.querySelector("#resetForm").requestSubmit();
  })()`);
  await sleep(900);
  check(!(await evaluate("document.querySelector('#authSheet').hidden")), "login sheet opens after reset");
  await evaluate(`(() => {
    document.querySelector("#authEmail").value = ${JSON.stringify(email)};
    document.querySelector("#authPassword").value = "brand-new-789";
    document.querySelector("#authForm").requestSubmit();
  })()`);
  await sleep(1200);
  check((await text(".account-card")).includes(email), "login with the new password");

  await click("[data-action='open-delete']");
  await shot("ac-16-delete-sheet");
  await evaluate(`(() => {
    document.querySelector("#deletePassword").value = "brand-new-789";
    document.querySelector("[data-action='confirm-delete']").click();
  })()`);
  await sleep(1400);
  check((await text(".account-card")).includes("Guest"), "account deletion returns to guest");
  check(!(await text(".account-card")).includes(email), "deleted email is gone");

  // admin console
  await goTo(BASE + "admin");
  await sleep(600);
  check((await evaluate("location.pathname")).endsWith("/admin/"), "admin URL redirects to trailing slash");
  await sleep(600);
  await evaluate(`(() => {
    document.querySelector("#loginEmail").value = "admin@hellochina.app";
    document.querySelector("#loginPassword").value = ${JSON.stringify(ADMIN_PW)};
    document.querySelector("#loginForm").requestSubmit();
  })()`);
  await sleep(1200);
  const loginDbg = await evaluate(`({
    tokenLen: (localStorage.getItem("hello-china.admin.token") || "").length,
    appHidden: document.querySelector("#appView").hidden,
    loginHidden: document.querySelector("#loginView").hidden,
    error: document.querySelector("#loginError").textContent,
    errHidden: document.querySelector("#loginError").hidden
  })`);
  console.log("admin login debug:", JSON.stringify(loginDbg));
  check(await evaluate("!document.querySelector('#appView').hidden"), "admin login succeeds");
  check(await evaluate("document.querySelectorAll('.stat').length === 4"), "overview shows 4 stat cards");
  const bars = await evaluate(`[...document.querySelectorAll('.chart .bar')].map((b) => ({
    inline: b.style.height, px: b.clientHeight, count: b.textContent
  })).slice(-4)`);
  console.log("chart bars:", JSON.stringify(bars));
  await shot("ac-08-admin-overview");
  await click("[data-view='users']");
  await sleep(900);
  const rows = await evaluate("document.querySelectorAll('#userRows tr').length");
  check(rows > 0, "admin users table renders", rows);
  await shot("ac-09-admin-users");
  await click("[data-view='subscriptions']");
  await sleep(800);
  check(await evaluate("document.querySelectorAll('tbody tr').length > 0"), "admin subscriptions table renders");
  await shot("ac-10-admin-subs");

  await click("[data-view='emails']");
  await sleep(800);
  check(await evaluate("document.querySelectorAll('.mail').length > 0"), "admin email outbox renders");
  await shot("ac-12-admin-emails");

  await click("[data-view='audit']");
  await sleep(800);
  check(await evaluate("document.querySelectorAll('tbody tr').length > 0"), "admin audit log renders");
  await shot("ac-13-admin-audit");

  await click("[data-view='security']");
  await sleep(800);
  check(await evaluate("document.querySelectorAll('.panel').length >= 2"), "admin security view renders");
  await shot("ac-17-admin-security");

  await click("[data-view='cities']");
  await sleep(800);
  check(await evaluate("document.querySelectorAll('.city-row').length === 47"), "admin city list renders");
  await shot("ac-19-admin-cities");
  const firstCity = await text(".city-row .city-copy b");
  await click("[data-act='city-edit']");
  await sleep(300);
  check(!(await evaluate("document.querySelector('#cityModal').hidden")), "city editor opens");
  await evaluate(`document.querySelector("#cityIntro").value += " Updated in browser."`);

  await click("[data-city-section='attractions']");
  await sleep(300);
  check(await evaluate("!!document.querySelector('#attrName')"), "attraction editor renders");
  await click("[data-add-attraction]");
  await sleep(300);
  check(await evaluate("document.querySelectorAll('#attrPick option').length === 4"), "admin can add an attraction");
  await evaluate(`(() => {
    document.querySelector("#attrName").value = "E2E New Spot";
    document.querySelector("#attrZh").value = "测试景点";
    document.querySelector("#attrBlurb").value = "A brand new spot for E2E.";
  })()`);
  await send("DOM.enable", {}, session);
  const domDoc = await send("DOM.getDocument", { depth: -1 }, session);
  const photoInput = await send("DOM.querySelector", {
    nodeId: domDoc.root.nodeId, selector: "#attrPhotos"
  }, session);
  await send("DOM.setFileInputFiles", {
    files: [PHOTO_A, PHOTO_B], nodeId: photoInput.nodeId
  }, session);
  await sleep(1400);
  check(await evaluate("document.querySelectorAll('.photo-thumb').length === 2"), "admin uploads two attraction photos");
  await evaluate(`document.querySelector("#cityModal .modal-card").scrollTop = 99999`);
  await sleep(300);
  await shot("ac-23-city-photos");
  await evaluate(`(() => {
    const sel = document.querySelector("#attrPick");
    sel.value = "0";
    sel.dispatchEvent(new Event("change", { bubbles: true }));
  })()`);
  await sleep(300);
  await evaluate(`document.querySelector("#attrBlurb").value += " Attraction update."`);
  await shot("ac-21-city-attractions");

  await click("[data-city-section='itinerary']");
  await sleep(300);
  check(await evaluate("document.querySelectorAll('.day-edit').length >= 2"), "itinerary editor renders");
  await evaluate(`document.querySelector("[data-stop-field='hours']").value = "5"`);
  await shot("ac-22-city-itinerary");

  await click("[data-city-section='hotels']");
  await sleep(300);
  check(await evaluate("document.querySelectorAll('.hotel-edit').length >= 2"), "hotel editor renders");
  await click("[data-add-hotel]");
  await sleep(300);
  await evaluate(`(() => {
    const cards = document.querySelectorAll(".hotel-edit");
    cards[cards.length - 1].querySelector('[data-hotel-field="name"]').value = "E2E Grand Hotel";
  })()`);
  await shot("ac-20-city-editor");
  await evaluate(`document.querySelector("#cityForm").requestSubmit()`);
  await sleep(1000);
  check(await evaluate("document.querySelector('#cityModal').hidden"), "city editor saves and closes");
  check((await text("#content")).includes("Updated in browser."), "edited city content appears in admin list");

  await click("[data-act='city-down']");
  await sleep(900);
  check((await text(".city-row .city-copy b")) !== firstCity, "city can be moved down");
  await evaluate(`document.querySelectorAll("[data-act='city-up']")[1].click()`);
  await sleep(900);
  check((await text(".city-row .city-copy b")) === firstCity, "city order can be restored");

  // desktop admin
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280, height: 900, deviceScaleFactor: 1, mobile: false
  }, session);
  await click("[data-view='overview']");
  await sleep(900);
  await shot("ac-11-admin-desktop");

  await send("Emulation.setDeviceMetricsOverride", {
    width: 390, height: 844, deviceScaleFactor: 2, mobile: true
  }, session);
  await goTo(BASE + "#/city/beijing");
  await sleep(1000);
  check((await text(".city-intro p")).includes("Updated in browser."), "app shows the edited city intro");
  check((await text(".spot-grid")).includes("E2E New Spot"), "app shows the added attraction");
  check(await evaluate("document.querySelectorAll('.spot-card').length === 4"), "app lists all four attractions");
  check(await evaluate(`(() => {
    const c = [...document.querySelectorAll('.spot-card')].find((x) => x.textContent.includes('E2E New Spot'));
    return !!c && c.querySelectorAll('.spot-carousel img').length === 2;
  })()`), "app shows two uploaded photos");
  check(await evaluate(`(() => {
    const c = [...document.querySelectorAll('.spot-card')].find((x) => x.textContent.includes('E2E New Spot'));
    return !!c && c.querySelectorAll('.spot-dot').length === 2;
  })()`), "app shows carousel dots");
  await evaluate(`(() => {
    const c = [...document.querySelectorAll('.spot-card')].find((x) => x.textContent.includes('E2E New Spot'));
    c.querySelector("[data-action='photo-next']").click();
  })()`);
  await sleep(600);
  check(await evaluate(`(() => {
    const c = [...document.querySelectorAll('.spot-card')].find((x) => x.textContent.includes('E2E New Spot'));
    return c.querySelectorAll('.spot-dot')[1].classList.contains('active');
  })()`), "carousel advances to the next photo");
  await evaluate(`(() => {
    const c = [...document.querySelectorAll('.spot-card')].find((x) => x.textContent.includes('E2E New Spot'));
    c.querySelector(".spot-carousel").scrollIntoView({ block: "center" });
  })()`);
  await sleep(400);
  await shot("ac-24-app-carousel");
  check((await text(".spot-blurb")).includes("Attraction update."), "app shows the edited attraction intro");
  check((await text(".hotel-grid")).includes("E2E Grand Hotel"), "app shows the newly added hotel");
  check((await text(".route-stop small")).includes("5"), "app shows the edited itinerary hours");

  await goTo(BASE + "admin/");
  await sleep(900);
  await click("[data-view='cities']");
  await sleep(800);
  await click("[data-act='city-edit']");
  await sleep(300);
  await click("[data-city-section='attractions']");
  await sleep(300);
  await evaluate(`(() => {
    const sel = document.querySelector("#attrPick");
    sel.value = String(sel.options.length - 1);
    sel.dispatchEvent(new Event("change", { bubbles: true }));
    window.confirm = () => true;
  })()`);
  await sleep(300);
  await click("[data-remove-attraction]");
  await sleep(300);
  check(await evaluate("document.querySelectorAll('#attrPick option').length === 3"), "admin can delete an attraction");
  await evaluate(`document.querySelector("#cityForm").requestSubmit()`);
  await sleep(1000);
  await goTo(BASE + "#/city/beijing");
  await sleep(900);
  check(await evaluate("document.querySelectorAll('.spot-card').length === 3"), "deleted attraction disappears from the app");
  check(!(await text(".spot-grid")).includes("E2E New Spot"), "deleted attraction content is gone");
} catch (err) {
  problems.push("exception: " + err.message);
  console.error(err);
} finally {
  console.log("\nconsole errors:", consoleErrors.length ? "\n" + consoleErrors.join("\n") : "none");
  if (problems.length) {
    console.error("\n" + problems.length + " problem(s):\n" + problems.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("\nall app checks passed");
  }
  try { await send("Browser.close"); } catch {}
  ws.close();
  chrome.kill();
  await sleep(300);
  try { fs.rmSync(profile, { recursive: true, force: true }); } catch {}
}
