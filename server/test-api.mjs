/* End-to-end API tests: accounts, verification, quotas, subscriptions, admin, webhooks. */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { addDays, localDay } from "./core.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = 8791;
const BASE = `http://127.0.0.1:${PORT}`;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "hc-test-"));
const dbPath = path.join(tmp, "test.db");
const ADMIN_PASS = "ops-test-pass"; // 13 chars, strong enough for the policy
const WEBHOOK_SECRET = "test-webhook-secret";

let passed = 0, failed = 0;
function check(ok, label, extra) {
  if (ok) { passed++; console.log("ok   " + label); }
  else { failed++; console.log("FAIL " + label + (extra ? " :: " + JSON.stringify(extra) : "")); }
}

const child = spawn(process.execPath, ["server/server.mjs"], {
  cwd: ROOT,
  env: {
    ...process.env,
    PORT: String(PORT),
    DB_PATH: dbPath,
    ADMIN_EMAIL: "ops@test.local",
    ADMIN_PASSWORD: ADMIN_PASS,
    ALLOW_MOCK_BILLING: "1",
    WEBHOOK_SECRET,
    APP_URL: BASE,
    GUEST_IP_DAILY: "50",
    AI_BASE_URL: "",
    AI_API_KEY: "",
    REQUIRE_REGISTRATION_CODE: "0"
  },
  stdio: "ignore"
});

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitUp() {
  for (let i = 0; i < 60; i++) {
    try {
      const r = await fetch(BASE + "/api/health");
      if (r.ok) return;
    } catch { /* retry */ }
    await sleep(200);
  }
  throw new Error("server did not start");
}

async function api(pathname, { method = "GET", token, device, body, headers } = {}) {
  const h = { ...(headers || {}) };
  if (body) h["Content-Type"] = "application/json";
  if (token) h.Authorization = "Bearer " + token;
  if (device) h["x-device-id"] = device;
  const res = await fetch(BASE + pathname, {
    method, headers: h, body: body ? JSON.stringify(body) : undefined
  });
  let data = null;
  try { data = await res.json(); } catch { /* empty */ }
  return { status: res.status, data };
}

const today = localDay();
let adminToken = "";
async function adminEmails(kind, to) {
  const r = await api("/api/admin/emails", { token: adminToken });
  return (r.data.emails || []).find((e) => e.kind === kind && (!to || e.to_email === to)) || null;
}
function tokenFrom(body, kind) {
  const m = String(body || "").match(new RegExp("\\?" + kind + "=([^\\s]+)"));
  return m ? decodeURIComponent(m[1]) : "";
}
async function verifyUser(email) {
  const mail = await adminEmails("verify", email);
  const token = tokenFrom(mail && mail.body, "verify");
  return api("/api/auth/verify", { method: "POST", body: { token } });
}

try {
  await waitUp();
  console.log("today =", today);

  /* ---------- public config ---------- */
  let r = await api("/api/config");
  check(r.status === 200 && r.data.guestLimit === 5 && r.data.dailyLimit === 10,
    "config exposes guest=5 / daily=10", r.data);
  check(r.data.plans.week.cents === 1999 && r.data.plans.month.cents === 5999,
    "config exposes US$19.99 / US$59.99 plans", r.data.plans);

  /* ---------- guest device quota ---------- */
  const guest = "guest_device_0001";
  for (let i = 1; i <= 5; i++) {
    r = await api("/api/translate", { method: "POST", device: guest, body: { text: "How much is it?", lang: "en" } });
    check(r.status === 200 && r.data.zh === "多少钱？", `guest translation ${i} succeeds`);
  }
  r = await api("/api/translate", { method: "POST", device: guest, body: { text: "How much is it?", lang: "en" } });
  check(r.status === 402 && r.data.error === "quota_exhausted", "guest 6th translation blocked", r.status);

  /* ---------- register + email verification ---------- */
  r = await api("/api/auth/register", {
    method: "POST", body: { email: "traveler@test.com", password: "secret123", name: "Alex" }
  });
  check(r.status === 201 && r.data.token && r.data.verificationSent, "register sends verification");
  const userToken = r.data.token;
  const userId = r.data.user.id;
  check(r.data.user.email_verified === false, "new user starts unverified");

  r = await api("/api/billing/purchase", { method: "POST", token: userToken, body: { plan: "week", provider: "mock" } });
  check(r.status === 403 && r.data.error === "email_unverified", "unverified user cannot subscribe", r.status);

  r = await api("/api/admin/login", { method: "POST", body: { email: "ops@test.local", password: ADMIN_PASS } });
  check(r.status === 200 && r.data.user.role === "admin", "admin login", r.status);
  adminToken = r.data.token;

  /* ---------- city guides: public order + admin content/reorder ---------- */
  r = await api("/api/cities");
  check(r.status === 200 && r.data.cities.length === 62 &&
    r.data.cities[0].id === "beijing", "public city guides are seeded in order", r.data.cities.length);
  const originalCities = r.data.cities;
  const beijing = originalCities[0];

  r = await api("/api/admin/cities", { token: adminToken });
  check(r.status === 200 && r.data.cities.length === 62, "admin lists city guides", r.status);

  const editedIntro = { ...beijing.intro, en: beijing.intro.en + " Updated by test." };
  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: { zh: beijing.zh, name: beijing.name, tag: beijing.tag, intro: editedIntro }
  });
  check(r.status === 200 && r.data.city.intro.en.endsWith("Updated by test."),
    "admin updates city content", r.status);

  r = await api("/api/cities");
  check(r.data.cities[0].intro.en.endsWith("Updated by test."),
    "public city content reflects the edit", r.data.cities[0].intro.en);

  const tinyPng = Buffer.from(
    "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Z5ZkAAAAASUVORK5CYII=",
    "base64");
  let uploadRes = await fetch(BASE + "/api/admin/uploads", {
    method: "POST",
    headers: { "Content-Type": "image/png", Authorization: "Bearer " + adminToken },
    body: tinyPng
  });
  const uploaded = await uploadRes.json();
  check(uploadRes.status === 201 && /^\/uploads\//.test(uploaded.url), "admin uploads an attraction photo", uploaded);

  const served = await fetch(BASE + uploaded.url);
  check(served.status === 200 && served.headers.get("content-type") === "image/png",
    "uploaded photo is served with an image MIME", served.status);

  const unauthUpload = await fetch(BASE + "/api/admin/uploads", {
    method: "POST", headers: { "Content-Type": "image/png" }, body: tinyPng
  });
  check(unauthUpload.status === 401, "photo upload requires an admin token", unauthUpload.status);

  const badUpload = await fetch(BASE + "/api/admin/uploads", {
    method: "POST",
    headers: { "Content-Type": "image/png", Authorization: "Bearer " + adminToken },
    body: Buffer.from("not an image")
  });
  check(badUpload.status === 400, "non-image uploads are rejected", badUpload.status);

  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: {
      zh: beijing.zh, name: beijing.name, tag: beijing.tag, intro: editedIntro,
      attractions: beijing.attractions.map((a, i) => i === 0
        ? { ...a, photos: [uploaded.url], photoCredit: "Test credit" } : a)
    }
  });
  check(r.status === 200 && r.data.city.attractions[0].photos[0] === uploaded.url &&
    r.data.city.attractions[0].photoCredit === "Test credit",
    "admin attaches uploaded photos to an attraction", r.status);

  r = await api("/api/cities");
  check(r.data.cities[0].attractions[0].photos[0] === uploaded.url,
    "public attraction exposes uploaded photos", r.data.cities[0].attractions[0].photos);

  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: {
      zh: beijing.zh, name: beijing.name, tag: beijing.tag, intro: editedIntro,
      attractions: beijing.attractions.map((a, i) => i === 0 ? { ...a, photos: ["https://evil.test/x.jpg"] } : a)
    }
  });
  check(r.status === 400, "external or unsafe photo URLs are rejected", r.status);

  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: {
      zh: beijing.zh, name: beijing.name, tag: beijing.tag, intro: editedIntro,
      heroPhoto: uploaded.url, heroPhotoCredit: "Test cover credit"
    }
  });
  check(r.status === 200 && r.data.city.heroPhoto === uploaded.url &&
    r.data.city.heroPhotoCredit === "Test cover credit",
    "admin sets a city cover photo", r.status);

  r = await api("/api/cities");
  check(r.data.cities[0].heroPhoto === uploaded.url, "public city exposes the cover photo", r.data.cities[0].heroPhoto);

  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: {
      zh: beijing.zh, name: beijing.name, tag: beijing.tag, intro: editedIntro,
      heroPhoto: "https://evil.test/cover.jpg"
    }
  });
  check(r.status === 400, "external cover photo URLs are rejected", r.status);

  const richCity = {
    zh: beijing.zh, name: beijing.name, tag: beijing.tag, intro: editedIntro,
    attractions: beijing.attractions.map((a, i) =>
      i === 0 ? { ...a, blurb: { ...a.blurb, en: a.blurb.en + " Detail edit." } } : a),
    route: beijing.route.map((day, i) =>
      i === 0 ? { stops: day.stops.map((stop, j) => j === 0 ? { ...stop, hours: 5 } : stop) } : day),
    hotels: [
      ...beijing.hotels,
      { name: "Test Hotel", zh: "测试酒店", area: "Centre", areaZh: "市中心", stars: 4, price: "¥800", tags: ["foreign"] }
    ]
  };
  r = await api("/api/admin/cities/beijing", { method: "PUT", token: adminToken, body: richCity });
  check(r.status === 200 && r.data.city.hotels.length === 3 &&
    r.data.city.attractions[0].blurb.en.endsWith("Detail edit."),
    "admin updates attractions, itinerary and hotels", r.status);

  r = await api("/api/cities");
  check(r.data.cities[0].hotels.length === 3 && r.data.cities[0].route[0].stops[0].hours === 5,
    "public city details reflect the edit", r.data.cities[0].route[0].stops[0].hours);

  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: {
      zh: beijing.zh, name: beijing.name, tag: beijing.tag, intro: editedIntro,
      hotels: [{ ...richCity.hotels[0], stars: 9 }]
    }
  });
  check(r.status === 400, "invalid hotel stars are rejected", r.status);

  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: {
      zh: beijing.zh, name: beijing.name, tag: beijing.tag, intro: editedIntro,
      route: [{ stops: [{ id: "missing-attraction", hours: 2, transport: "walk" }] }]
    }
  });
  check(r.status === 400, "route stops must reference a maintained attraction", r.status);

  const eightLangs = (text) => Object.fromEntries(
    ["en", "es", "ja", "ko", "fr", "de", "ru", "ar"].map((lang) => [lang, text]));
  const newSpot = {
    id: "test-spot", zh: "测试景点", name: eightLangs("Test Spot"), kind: "palace", palette: "gold",
    hours: 2, ticket: "free", blurb: eightLangs("A test attraction.")
  };
  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: { ...richCity, attractions: [...richCity.attractions, newSpot] }
  });
  const baseSpotCount = richCity.attractions.length;
  check(r.status === 200 && r.data.city.attractions.length === baseSpotCount + 1, "admin adds a new attraction", r.status);

  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: { ...richCity, attractions: richCity.attractions }
  });
  check(r.status === 200 && r.data.city.attractions.length === baseSpotCount, "admin deletes an attraction", r.status);

  r = await api("/api/admin/cities/beijing", {
    method: "PUT", token: adminToken,
    body: { ...richCity, attractions: [] }
  });
  check(r.status === 400, "a city must keep at least one attraction", r.status);

  const reversed = originalCities.map((c) => c.id).reverse();
  const reversedFirst = originalCities[originalCities.length - 1].id;
  r = await api("/api/admin/cities/reorder", { method: "POST", token: adminToken, body: { ids: reversed } });
  check(r.status === 200 && r.data.cities[0].id === reversedFirst, "admin reorders cities", r.status);

  r = await api("/api/cities");
  check(r.data.cities[0].id === reversedFirst, "public city order reflects the reorder", r.data.cities[0].id);

  r = await api("/api/admin/cities/reorder", { method: "POST", token: adminToken, body: { ids: ["beijing"] } });
  check(r.status === 400, "invalid city order is rejected", r.status);
  await api("/api/admin/cities/reorder", {
    method: "POST", token: adminToken, body: { ids: originalCities.map((c) => c.id) }
  });

  let mail = await adminEmails("verify", "traveler@test.com");
  check(!!mail, "verification email stored in outbox", mail && mail.kind);
  let vtoken = tokenFrom(mail && mail.body, "verify");
  r = await api("/api/auth/verify", { method: "POST", body: { token: vtoken } });
  check(r.status === 200 && r.data.user.email_verified === true, "email verification succeeds", r.status);
  r = await api("/api/auth/verify", { method: "POST", body: { token: vtoken } });
  check(r.status === 400, "verification token cannot be reused", r.status);
  r = await api("/api/auth/verify", { method: "POST", body: { token: "bogus" } });
  check(r.status === 400, "bogus verification token rejected", r.status);

  /* ---------- member quota ---------- */
  for (let i = 0; i < 10; i++) {
    r = await api("/api/translate", { method: "POST", token: userToken, body: { text: "How much is it?", lang: "en" } });
  }
  check(r.status === 200, "member can use 10 translations", r.status);
  r = await api("/api/translate", { method: "POST", token: userToken, body: { text: "How much is it?", lang: "en" } });
  check(r.status === 402, "member 11th translation blocked", r.status);

  /* ---------- subscription + natural day ---------- */
  r = await api("/api/billing/purchase", { method: "POST", token: userToken, body: { plan: "week", provider: "mock" } });
  const weekLast = addDays(today, 6);
  check(r.status === 200 && r.data.subscription.lastDay === weekLast,
    `7-day plan covers ${today}..${weekLast}`, r.data);
  check(r.data.quota.unlimited === true, "subscriber is unlimited", r.data.quota);
  r = await api("/api/translate", { method: "POST", token: userToken, body: { text: "How much is it?", lang: "en" } });
  check(r.status === 200, "subscriber translates after quota exhausted", r.status);
  r = await api("/api/billing/purchase", { method: "POST", token: userToken, body: { plan: "month", provider: "mock" } });
  check(r.status === 200 && r.data.subscription.lastDay === addDays(today, 36),
    "renewal stacks from expiry", r.data.subscription);
  const subId = r.data.subscription.id;

  /* ---------- restore purchases ---------- */
  r = await api("/api/billing/restore", { method: "POST", token: userToken, body: { provider: "mock", receipts: [] } });
  check(r.status === 200 && r.data.subscription && r.data.subscription.daysLeft > 0,
    "restore returns the active subscription", r.data.subscription);

  /* ---------- guest IP risk control ---------- */
  r = await api("/api/admin/settings", { method: "PUT", token: adminToken, body: { guestIpDaily: 2 } });
  check(r.status === 200 && r.data.settings.guestIpDaily === 2, "admin can set per-IP guest cap", r.data.settings);
  const guest2 = "guest_device_0002";
  r = await api("/api/quota", { device: guest2 });
  check(r.status === 200 && r.data.quota.remaining === 0 && r.data.quota.ipLimited === true,
    "new device is blocked by the IP cap", r.data.quota);
  r = await api("/api/translate", { method: "POST", device: guest2, body: { text: "How much is it?", lang: "en" } });
  check(r.status === 402, "IP-capped guest cannot translate", r.status);
  await api("/api/admin/settings", { method: "PUT", token: adminToken, body: { guestIpDaily: 50 } });

  /* ---------- second member: reset quota, password reset ---------- */
  r = await api("/api/auth/register", { method: "POST", body: { email: "second@test.com", password: "secret123" } });
  const user2 = r.data.user.id, token2 = r.data.token;
  await verifyUser("second@test.com");
  for (let i = 0; i < 10; i++) {
    await api("/api/translate", { method: "POST", token: token2, body: { text: "How much is it?", lang: "en" } });
  }
  r = await api("/api/admin/reset-quota", { method: "POST", token: adminToken, body: { userId: user2 } });
  check(r.status === 200, "admin resets daily quota", r.status);
  r = await api("/api/translate", { method: "POST", token: token2, body: { text: "How much is it?", lang: "en" } });
  check(r.status === 200, "reset member translates again", r.status);

  r = await api("/api/auth/forgot", { method: "POST", body: { email: "second@test.com" } });
  check(r.status === 200, "forgot password always returns ok", r.status);
  mail = await adminEmails("reset", "second@test.com");
  check(!!mail, "reset email stored", mail && mail.kind);
  const rtoken = tokenFrom(mail && mail.body, "reset");
  r = await api("/api/auth/reset", { method: "POST", body: { token: rtoken, password: "new-secret-456" } });
  check(r.status === 200, "password reset succeeds", r.status);
  r = await api("/api/me", { token: token2 });
  check(r.status === 401, "old session invalid after password reset", r.status);
  r = await api("/api/auth/login", { method: "POST", body: { email: "second@test.com", password: "secret123" } });
  check(r.status === 401, "old password rejected", r.status);
  r = await api("/api/auth/login", { method: "POST", body: { email: "second@test.com", password: "new-secret-456" } });
  check(r.status === 200, "new password works", r.status);
  let token2b = r.data.token;

  /* ---------- account deletion ---------- */
  r = await api("/api/auth/register", { method: "POST", body: { email: "delete-me@test.com", password: "secret123" } });
  const token3 = r.data.token;
  await verifyUser("delete-me@test.com");
  r = await api("/api/account", { method: "DELETE", token: token3, body: { password: "wrong-pass" } });
  check(r.status === 401, "account deletion requires the password", r.status);
  r = await api("/api/account", { method: "DELETE", token: token3, body: { password: "secret123" } });
  check(r.status === 200, "account deletion succeeds", r.status);
  r = await api("/api/auth/login", { method: "POST", body: { email: "delete-me@test.com", password: "secret123" } });
  check(r.status === 401, "deleted account cannot log in", r.status);
  r = await api("/api/me", { token: token3 });
  check(r.status === 401, "deleted account token invalid", r.status);

  /* ---------- admin grant / refund / audit ---------- */
  r = await api("/api/admin/grant", { method: "POST", token: adminToken, body: { userId: user2, days: 1 } });
  const oneDaySub = r.data.subscription;
  check(r.status === 200 && oneDaySub.daysLeft <= 1 && oneDaySub.expiringSoon === true,
    "admin grant 1 day is expiring soon", oneDaySub);

  r = await api("/api/admin/refund", { method: "POST", token: adminToken, body: { subscriptionId: oneDaySub.id, reason: "test" } });
  check(r.status === 200 && r.data.subscription.status === "refunded", "admin refunds a subscription", r.status);
  r = await api("/api/me", { token: token2b });
  check(r.status === 200 && r.data.subscription === null, "refund removes entitlement", r.data.subscription);
  check(r.data.quota.mode === "free", "refunded user falls back to free quota", r.data.quota);

  r = await api("/api/admin/refund", { method: "POST", token: adminToken, body: { subscriptionId: oneDaySub.id } });
  check(r.status === 409, "duplicate refund is rejected", r.status);

  /* ---------- billing webhook ---------- */
  r = await api("/api/admin/grant", { method: "POST", token: adminToken, body: { userId: user2, days: 1 } });
  const webhookSub = r.data.subscription;
  r = await api("/api/webhooks/billing", {
    method: "POST", body: { subscriptionId: webhookSub.id, type: "refund" },
    headers: { "x-webhook-secret": "wrong" }
  });
  check(r.status === 401, "webhook rejects bad secret", r.status);
  r = await api("/api/webhooks/apple", {
    method: "POST", body: { notificationType: "REFUND", data: { transactionId: "x" }, subscriptionId: webhookSub.id, type: "refund" },
    headers: { "x-webhook-secret": WEBHOOK_SECRET }
  });
  check(r.status === 200, "apple refund webhook accepted", r.status);
  r = await api("/api/me", { token: token2b });
  check(r.status === 200 && r.data.subscription === null, "webhook revokes the entitlement", r.data.subscription);

  /* ---------- expiry reminder job ---------- */
  r = await api("/api/admin/grant", { method: "POST", token: adminToken, body: { userId: user2, days: 1 } });
  check(r.status === 200, "grant again for reminder test", r.status);
  r = await api("/api/admin/reminders/run", { method: "POST", token: adminToken });
  check(r.status === 200 && r.data.sent >= 1, "expiry reminder job sends mail", r.data);
  mail = await adminEmails("expiry", "second@test.com");
  check(!!mail, "expiry email stored", mail && mail.kind);
  r = await api("/api/admin/reminders/run", { method: "POST", token: adminToken });
  check(r.status === 200 && r.data.sent === 0, "reminders are not sent twice", r.data);

  r = await api("/api/admin/audit", { token: adminToken });
  check(r.status === 200 && r.data.audit.some((a) => a.action === "refund_subscription"),
    "audit log records refunds", r.data.audit.length);

  /* ---------- admin password change ---------- */
  r = await api("/api/admin/password", {
    method: "POST", token: adminToken,
    body: { current: ADMIN_PASS, newPassword: "new-ops-pass-12345" }
  });
  check(r.status === 200 && r.data.token, "admin changes password", r.status);
  const adminToken2 = r.data.token;
  r = await api("/api/admin/overview", { token: adminToken });
  check(r.status === 401, "old admin token invalid after password change", r.status);
  r = await api("/api/admin/login", { method: "POST", body: { email: "ops@test.local", password: ADMIN_PASS } });
  check(r.status === 401, "old admin password rejected", r.status);
  r = await api("/api/admin/login", { method: "POST", body: { email: "ops@test.local", password: "new-ops-pass-12345" } });
  check(r.status === 200, "new admin password works", r.status);
  r = await api("/api/admin/overview", { token: adminToken2 });
  check(r.status === 200 && r.data.overview.users >= 2, "admin session survives password change", r.status);

  /* ---------- permissions ---------- */
  r = await api("/api/admin/overview");
  check(r.status === 401, "admin API requires a token", r.status);
  r = await api("/api/admin/overview", { token: userToken });
  check(r.status === 401, "member token cannot access admin API", r.status);
} catch (err) {
  failed++;
  console.error("test crashed:", err);
} finally {
  child.kill();
  await sleep(300);
  try { fs.rmSync(tmp, { recursive: true, force: true }); } catch { /* ignore */ }
  console.log(`\n${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
}
