/* Admin login brute-force protections: lockout, timing, headers, audit and unlock. */
import { spawn } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const PORT = 8792;
const BASE = `http://127.0.0.1:${PORT}`;
const ADMIN_EMAIL = "sec@test.local";
const ADMIN_PASSWORD = "sec-test-pass-123";
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "hc-sec-"));
const dbPath = path.join(tmp, "security.db");

let passed = 0, failed = 0;
function check(ok, label, extra) {
  if (ok) { passed++; console.log("ok   " + label); }
  else { failed++; console.log("FAIL " + label + (extra !== undefined ? " :: " + JSON.stringify(extra) : "")); }
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const child = spawn(process.execPath, ["server/server.mjs"], {
  cwd: ROOT,
  env: {
    ...process.env,
    PORT: String(PORT),
    DB_PATH: dbPath,
    ADMIN_EMAIL,
    ADMIN_PASSWORD,
    ADMIN_IP_MAX_FAILS: "5",
    ADMIN_IP_WINDOW_SECONDS: "60",
    ADMIN_LOCK_SECONDS: "2",
    ADMIN_ACCOUNT_MAX_FAILS: "8",
    ADMIN_LOGIN_RATE: "200",
    APP_URL: BASE,
    ALLOW_MOCK_BILLING: "1"
  },
  stdio: "ignore"
});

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

async function attempt(pathname, email, password, headers) {
  const res = await fetch(BASE + pathname, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...(headers || {}) },
    body: JSON.stringify({ email, password })
  });
  let data = null;
  try { data = await res.json(); } catch { /* empty */ }
  return { status: res.status, data, retryAfter: res.headers.get("retry-after") };
}

function median(values) {
  const s = [...values].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)];
}

try {
  await waitUp();

  /* timing: unknown accounts must cost the same as known accounts */
  const known = [], unknown = [];
  for (let i = 0; i < 4; i++) {
    let t = Date.now();
    await attempt("/api/auth/login", ADMIN_EMAIL, "wrong-timing");
    known.push(Date.now() - t);
    t = Date.now();
    await attempt("/api/auth/login", `ghost-${i}@invalid.test`, "wrong-timing");
    unknown.push(Date.now() - t);
  }
  const km = median(known), um = median(unknown);
  check(um >= 15, "unknown email still runs a dummy scrypt", { km, um });
  check(km / um < 3, "no obvious timing oracle between known and unknown email", { km, um });

  /* initial valid login */
  let r = await attempt("/api/admin/login", ADMIN_EMAIL, ADMIN_PASSWORD);
  check(r.status === 200 && r.data.token, "valid admin login", r.status);
  const token = r.data.token;
  const auth = { Authorization: "Bearer " + token };

  /* five failures then lock */
  const seq = [];
  for (let i = 1; i <= 5; i++) {
    r = await attempt("/api/admin/login", ADMIN_EMAIL, "wrong-" + i);
    seq.push(r.status);
  }
  check(seq.join(",") === "401,401,401,401,401", "failures are rejected before the threshold", seq);

  r = await attempt("/api/admin/login", ADMIN_EMAIL, "wrong-6");
  check(r.status === 429 && r.data.error === "login_locked", "threshold locks the IP", { status: r.status, body: r.data });
  check(!!r.retryAfter && Number(r.retryAfter) > 0, "429 includes Retry-After header", r.retryAfter);
  check(Number(r.data.retryAfter) > 0, "429 body includes retryAfter seconds", r.data);

  r = await attempt("/api/admin/login", ADMIN_EMAIL, ADMIN_PASSWORD);
  check(r.status === 429, "correct password is refused while locked", r.status);

  r = await attempt("/api/admin/login", ADMIN_EMAIL, "wrong-7", { "X-Forwarded-For": "203.0.113.9" });
  check(r.status === 429, "spoofed X-Forwarded-For does not bypass the lock", r.status);

  const sec = await fetch(BASE + "/api/admin/security", { headers: auth }).then((x) => x.json());
  check(sec.locks.length >= 1, "security API lists the active lock", sec.locks.length);
  check(sec.events.filter((e) => e.success === 0).length >= 5, "failed attempts are recorded", sec.events.length);
  check(sec.failed24h >= 5, "overview counts failed logins", sec.failed24h);

  /* unlock via API, then log in again */
  for (const lock of sec.locks) {
    await fetch(BASE + "/api/admin/security/unlock", {
      method: "POST", headers: { ...auth, "Content-Type": "application/json" },
      body: JSON.stringify({ key: lock.key })
    });
  }
  r = await attempt("/api/admin/login", ADMIN_EMAIL, ADMIN_PASSWORD);
  check(r.status === 200, "unlock endpoint restores access", r.status);
  const token2 = r.data.token;

  /* success resets the counter */
  for (let i = 0; i < 4; i++) await attempt("/api/admin/login", ADMIN_EMAIL, "wrong-a" + i);
  r = await attempt("/api/admin/login", ADMIN_EMAIL, ADMIN_PASSWORD);
  check(r.status === 200, "successful login clears the failure counter", r.status);
  for (let i = 0; i < 4; i++) await attempt("/api/admin/login", ADMIN_EMAIL, "wrong-b" + i);
  r = await attempt("/api/admin/login", ADMIN_EMAIL, ADMIN_PASSWORD);
  check(r.status === 200, "four more failures still do not lock after a success", r.status);

  /* lock expiry */
  for (let i = 0; i < 5; i++) await attempt("/api/admin/login", ADMIN_EMAIL, "wrong-c" + i);
  r = await attempt("/api/admin/login", ADMIN_EMAIL, ADMIN_PASSWORD);
  check(r.status === 429, "second lock is active", r.status);
  await sleep(2300);
  r = await attempt("/api/admin/login", ADMIN_EMAIL, "wrong-after-lock");
  check(r.status === 401, "counter resets after the lock expires", r.status);
  r = await attempt("/api/admin/login", ADMIN_EMAIL, ADMIN_PASSWORD);
  check(r.status === 200, "lock expires automatically", r.status);

  /* alert email */
  const emails = await fetch(BASE + "/api/admin/emails", { headers: { Authorization: "Bearer " + (r.data.token || token2) } })
    .then((x) => x.json());
  check((emails.emails || []).some((e) => e.kind === "security"), "lock sends a security email to the admin");

  /* audit trail of unlocks */
  const audit = await fetch(BASE + "/api/admin/audit", { headers: { Authorization: "Bearer " + (r.data.token || token2) } })
    .then((x) => x.json());
  check((audit.audit || []).some((a) => a.action === "unlock_login"), "unlock is written to the audit log");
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
