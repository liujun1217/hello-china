/* Authorized security probe for the admin login (run against your own instance).
   Usage: node tools/security-probe.mjs [baseUrl]
   It measures: response-time enumeration, rate limiting, lockout and header spoofing. */
const BASE = (process.argv[2] || "http://127.0.0.1:8787").replace(/\/+$/, "");
const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@hellochina.app";
const WRONG = "definitely-not-the-password";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function attempt(path, email, password, headers) {
  const started = performance.now();
  const res = await fetch(BASE + path, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(headers || {}) },
    body: JSON.stringify({ email, password })
  });
  const ms = Math.round(performance.now() - started);
  let body = null;
  try { body = await res.json(); } catch { /* empty */ }
  return { status: res.status, ms, body, retryAfter: res.headers.get("retry-after") };
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

console.log("target:", BASE);
const health = await fetch(BASE + "/api/health").then((r) => r.json()).catch(() => null);
console.log("health:", health ? health.ok : "unreachable");
if (!health) process.exit(1);

/* 1. timing: existing account vs unknown account (both wrong password) */
const knownTimes = [];
const unknownTimes = [];
for (let i = 0; i < 6; i++) {
  knownTimes.push((await attempt("/api/auth/login", ADMIN_EMAIL, WRONG)).ms);
  unknownTimes.push((await attempt("/api/auth/login", "nobody-" + i + "@invalid.test", WRONG)).ms);
}
console.log("\n[timing] wrong password, existing admin email: median", median(knownTimes), "ms", knownTimes);
console.log("[timing] wrong password, unknown email:        median", median(unknownTimes), "ms", unknownTimes);

/* 2. admin login burst */
console.log("\n[lockout] 25 wrong-password attempts against /api/admin/login");
const results = [];
for (let i = 1; i <= 25; i++) {
  const r = await attempt("/api/admin/login", ADMIN_EMAIL, WRONG + i);
  results.push(r.status);
  console.log(`  #${String(i).padStart(2)} ${r.status}${r.retryAfter ? " retry-after=" + r.retryAfter : ""}`);
  await sleep(80);
}
const counts = results.reduce((acc, s) => { acc[s] = (acc[s] || 0) + 1; return acc; }, {});
console.log("  status summary:", counts);

/* 3. valid password after the burst */
const valid = await attempt("/api/admin/login", ADMIN_EMAIL, process.env.ADMIN_PASSWORD || "HelloChina-Demo-2026");
console.log("\n[valid after burst]", valid.status, valid.retryAfter ? "retry-after=" + valid.retryAfter : "", valid.body && valid.body.error);

/* 4. spoofed forwarding headers must not bypass the limiter */
console.log("\n[header spoof] attempts with different X-Forwarded-For values");
for (let i = 0; i < 3; i++) {
  const r = await attempt("/api/admin/login", ADMIN_EMAIL, WRONG + i, { "X-Forwarded-For": "10.0.0." + (i + 1) });
  console.log(`  ${r.status}${r.retryAfter ? " retry-after=" + r.retryAfter : ""}`);
}

console.log("\nDone. This probe only makes login requests; no data is changed.");
