/* Hello,China — backend core: SQLite, accounts, quotas, subscriptions, translation. */
import { DatabaseSync } from "node:sqlite";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import tls from "node:tls";
import readline from "node:readline";
import vm from "node:vm";

const DAY = 86400000;
const TZ = process.env.APP_TZ || "Asia/Shanghai";
const TZ_OFFSET = process.env.APP_TZ_OFFSET || "+08:00";
const APP_URL = (process.env.APP_URL || "http://127.0.0.1:8787").replace(/\/+$/, "");
const ADMIN_SESSION_SECONDS = 12 * 3600;
const REGISTRATION_CODE_REQUIRED = process.env.REQUIRE_REGISTRATION_CODE !== "0";

export const PLANS = {
  day: { id: "day", days: 1, cents: 399, currency: "USD", label: "1 day" },
  week: { id: "week", days: 7, cents: 1999, currency: "USD", label: "7 days" },
  month: { id: "month", days: 30, cents: 5999, currency: "USD", label: "30 days" }
};

export const APPLE_PRODUCT_IDS = {
  day: "com.hellochina.app.pass.day1.v2",
  week: "com.hellochina.app.pass.day7.v2",
  month: "com.hellochina.app.pass.day30.v2"
};

export class AppError extends Error {
  constructor(status, code, message, extra) {
    super(message || code);
    this.status = status;
    this.code = code;
    this.extra = extra || null;
  }
}

/* ------------------------------------------------------------ dates */
export function localDay(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit"
  }).formatToParts(date);
  const get = (t) => parts.find((p) => p.type === t).value;
  return `${get("year")}-${get("month")}-${get("day")}`;
}

export function addDays(day, n) {
  const d = new Date(day + "T12:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function dayStart(day) {
  return new Date(day + "T00:00:00" + TZ_OFFSET);
}

export function nextResetIso() {
  return dayStart(addDays(localDay(), 1)).toISOString();
}

export function lastValidDay(expiresAt) {
  const d = new Date(expiresAt);
  const day = localDay(new Date(d.getTime() - 1000));
  return day;
}

/* ------------------------------------------------------------ helpers */
const b64 = (buf) => Buffer.from(buf).toString("base64url");
const nowIso = () => new Date().toISOString();
const id = (prefix) => prefix + crypto.randomBytes(9).toString("hex");

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  return { salt, hash: crypto.scryptSync(String(password), salt, 64).toString("hex") };
}

function verifyPassword(password, salt, hash) {
  const test = crypto.scryptSync(String(password), salt, 64);
  const known = Buffer.from(hash, "hex");
  return test.length === known.length && crypto.timingSafeEqual(test, known);
}

function normalize(s) {
  return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u064B-\u0652\u0670]/g, "").toLowerCase();
}
function normText(s) {
  return normalize(s).replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
}
function bigrams(s) {
  const out = [];
  for (let i = 0; i < s.length - 1; i++) out.push(s.slice(i, i + 2));
  return out;
}
function similarity(a, b) {
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (a.length > 2 && b.length > 2 && (a.includes(b) || b.includes(a))) {
    return 0.7 + 0.28 * (Math.min(a.length, b.length) / Math.max(a.length, b.length));
  }
  const ta = a.split(" "), tb = b.split(" ");
  if (ta.length > 1 && tb.length > 1) {
    const pool = tb.slice();
    let overlap = 0;
    ta.forEach((w) => {
      const at = pool.indexOf(w);
      if (at !== -1) { overlap++; pool.splice(at, 1); }
    });
    return 0.9 * (overlap / Math.min(ta.length, tb.length));
  }
  const ga = bigrams(a), gb = bigrams(b);
  if (!ga.length || !gb.length) return 0;
  const pool = gb.slice();
  let hits = 0;
  ga.forEach((g) => {
    const at = pool.indexOf(g);
    if (at !== -1) { hits++; pool.splice(at, 1); }
  });
  return 0.85 * (hits / Math.max(ga.length, gb.length));
}

/* ------------------------------------------------------------ core */
export function createCore(options = {}) {
  const root = options.root || process.cwd();
  const dbPath = options.dbPath || path.join(root, "server", "data", "hello-china.db");
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);
  db.exec("PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;");

  // Used to equalize login timing when the account does not exist.
  const dummy = hashPassword(crypto.randomBytes(16).toString("hex"));
  const SECURITY = {
    ipMaxFails: parseInt(process.env.ADMIN_IP_MAX_FAILS || "8", 10),
    ipWindowSeconds: parseInt(process.env.ADMIN_IP_WINDOW_SECONDS || "900", 10),
    lockSeconds: parseInt(process.env.ADMIN_LOCK_SECONDS || "900", 10),
    accountMaxFails: parseInt(process.env.ADMIN_ACCOUNT_MAX_FAILS || "25", 10)
  };

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      salt TEXT NOT NULL,
      name TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL,
      last_login_at TEXT
    );
    CREATE TABLE IF NOT EXISTS guest_quota (
      device_id TEXT PRIMARY KEY,
      used INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS daily_usage (
      user_id TEXT NOT NULL,
      day TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (user_id, day)
    );
    CREATE TABLE IF NOT EXISTS translations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id TEXT,
      device_id TEXT,
      source TEXT NOT NULL,
      zh TEXT NOT NULL,
      pinyin TEXT,
      engine TEXT NOT NULL,
      plan TEXT NOT NULL,
      day TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS subscriptions (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      plan TEXT NOT NULL,
      days INTEGER NOT NULL,
      provider TEXT NOT NULL,
      transaction_id TEXT UNIQUE,
      amount_cents INTEGER NOT NULL DEFAULT 0,
      currency TEXT NOT NULL DEFAULT 'USD',
      started_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS settings (key TEXT PRIMARY KEY, value TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS admin_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      admin_id TEXT,
      action TEXT NOT NULL,
      target TEXT,
      meta TEXT,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_translations_created ON translations(created_at);
    CREATE INDEX IF NOT EXISTS idx_translations_user ON translations(user_id);
    CREATE INDEX IF NOT EXISTS idx_subs_user ON subscriptions(user_id);
    CREATE INDEX IF NOT EXISTS idx_subs_expires ON subscriptions(expires_at);
    CREATE TABLE IF NOT EXISTS email_tokens (
      id TEXT PRIMARY KEY,
      user_id TEXT NOT NULL,
      type TEXT NOT NULL,
      token_hash TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      used_at TEXT,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS registration_codes (
      email TEXT PRIMARY KEY,
      code_hash TEXT NOT NULL,
      attempts INTEGER NOT NULL DEFAULT 0,
      expires_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS emails (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      to_email TEXT NOT NULL,
      subject TEXT NOT NULL,
      body TEXT NOT NULL,
      kind TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS guest_ip_usage (
      ip TEXT NOT NULL,
      day TEXT NOT NULL,
      used INTEGER NOT NULL DEFAULT 0,
      PRIMARY KEY (ip, day)
    );
    CREATE INDEX IF NOT EXISTS idx_email_tokens_hash ON email_tokens(token_hash);
    CREATE TABLE IF NOT EXISTS login_attempts (
      key TEXT PRIMARY KEY,
      fails INTEGER NOT NULL DEFAULT 0,
      window_start TEXT NOT NULL,
      last_at TEXT NOT NULL,
      locked_until TEXT
    );
    CREATE TABLE IF NOT EXISTS auth_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      kind TEXT NOT NULL,
      email TEXT,
      ip TEXT,
      success INTEGER NOT NULL,
      reason TEXT,
      created_at TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS idx_auth_events_created ON auth_events(created_at);
    CREATE TABLE IF NOT EXISTS cities (
      id TEXT PRIMARY KEY,
      sort_order INTEGER NOT NULL DEFAULT 0,
      data TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `);

  /* Lightweight migrations for databases created by earlier versions. */
  const ensureColumn = (table, column, ddl) => {
    const cols = db.prepare(`PRAGMA table_info(${table})`).all().map((c) => c.name);
    if (!cols.includes(column)) db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${ddl}`);
  };
  ensureColumn("users", "email_verified", "INTEGER NOT NULL DEFAULT 0");
  ensureColumn("users", "token_version", "INTEGER NOT NULL DEFAULT 0");
  ensureColumn("users", "deleted_at", "TEXT");
  ensureColumn("subscriptions", "reminder_sent_at", "TEXT");

  /* Keep authentication tables bounded. */
  db.prepare("DELETE FROM auth_events WHERE created_at < ?")
    .run(new Date(Date.now() - 90 * DAY).toISOString());
  db.prepare("DELETE FROM login_attempts WHERE last_at < ?")
    .run(new Date(Date.now() - 30 * DAY).toISOString());
  ensureColumn("subscriptions", "refunded_at", "TEXT");

  const getSetting = (key, fallback) => {
    const row = db.prepare("SELECT value FROM settings WHERE key = ?").get(key);
    return row ? row.value : fallback;
  };
  const setSetting = (key, value) => {
    db.prepare("INSERT INTO settings(key,value) VALUES(?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value")
      .run(key, String(value));
  };

  if (!getSetting("jwt_secret")) setSetting("jwt_secret", crypto.randomBytes(32).toString("hex"));
  if (!getSetting("guest_limit")) setSetting("guest_limit", "5");
  if (!getSetting("daily_limit")) setSetting("daily_limit", "10");
  if (!getSetting("guest_ip_daily")) setSetting("guest_ip_daily", process.env.GUEST_IP_DAILY || "10");
  if (!getSetting("mock_billing")) setSetting("mock_billing", options.allowMockBilling === false ? "0" : "1");

  const secret = () => getSetting("jwt_secret");
  const mockHardDisabled = options.allowMockBilling === false;
  const mockEnabled = () => !mockHardDisabled && getSetting("mock_billing", "1") === "1";

  /* ---------- tokens ---------- */
  function signToken(user, ttlSeconds) {
    const header = b64(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = b64(JSON.stringify({
      sub: user.id, role: user.role, email: user.email,
      ver: user.token_version || 0,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + (ttlSeconds || 30 * 86400)
    }));
    const sig = crypto.createHmac("sha256", secret()).update(header + "." + payload).digest("base64url");
    return header + "." + payload + "." + sig;
  }

  function verifyToken(token) {
    if (!token || token.split(".").length !== 3) return null;
    const [h, p, s] = token.split(".");
    const expect = crypto.createHmac("sha256", secret()).update(h + "." + p).digest("base64url");
    if (s.length !== expect.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(expect))) return null;
    let payload;
    try { payload = JSON.parse(Buffer.from(p, "base64url").toString("utf8")); } catch { return null; }
    if (!payload.exp || payload.exp * 1000 < Date.now()) return null;
    return payload;
  }

  /* ---------- users ---------- */
  function publicUser(row) {
    if (!row) return null;
    return {
      id: row.id, email: row.email, name: row.name || "",
      role: row.role, status: row.status,
      email_verified: !!row.email_verified,
      token_version: row.token_version || 0,
      created_at: row.created_at, last_login_at: row.last_login_at
    };
  }

  function getUserRow(userId) {
    return db.prepare("SELECT * FROM users WHERE id = ?").get(userId) || null;
  }

  function hashToken(raw) {
    return crypto.createHash("sha256").update(String(raw)).digest("hex");
  }

  function issueEmailToken(userId, type, ttlMs) {
    const raw = crypto.randomBytes(32).toString("base64url");
    const now = nowIso();
    db.prepare("UPDATE email_tokens SET used_at = ? WHERE user_id = ? AND type = ? AND used_at IS NULL")
      .run(now, userId, type);
    db.prepare(`INSERT INTO email_tokens(id,user_id,type,token_hash,expires_at,used_at,created_at)
      VALUES(?,?,?,?,?,NULL,?)`)
      .run(id("tok_"), userId, type, hashToken(raw), new Date(Date.now() + ttlMs).toISOString(), now);
    return raw;
  }

  async function smtpSendMail({ to, subject, body }) {
    const host = process.env.MAIL_SMTP_HOST;
    const port = parseInt(process.env.MAIL_SMTP_PORT || "465", 10);
    const user = process.env.MAIL_SMTP_USER;
    const pass = process.env.MAIL_SMTP_PASS;
    const from = process.env.MAIL_FROM || ("China Travel <" + user + ">");
    if (!host || !user || !pass) throw new Error("smtp_not_configured");

    const socket = tls.connect({ host, port, servername: host, timeout: 20000 });
    await new Promise((resolve, reject) => {
      socket.once("secureConnect", resolve);
      socket.once("error", reject);
      socket.once("timeout", () => reject(new Error("smtp_timeout")));
    });
    socket.setTimeout(20000, () => socket.destroy(new Error("smtp_timeout")));

    const rl = readline.createInterface({ input: socket });
    const iterator = rl[Symbol.asyncIterator]();
    async function readResponse() {
      const lines = [];
      while (true) {
        const { value, done } = await iterator.next();
        if (done) throw new Error("smtp_closed");
        lines.push(value);
        if (/^\d{3} /.test(value)) {
          return { code: parseInt(value.slice(0, 3), 10), text: lines.join("\n") };
        }
      }
    }
    async function command(line) {
      socket.write(line + "\r\n");
      return readResponse();
    }
    function expect(res, code, step) {
      if (res.code !== code) throw new Error("smtp_" + step + "_" + res.code);
    }

    try {
      expect(await readResponse(), 220, "greeting");
      expect(await command("EHLO china-travel.local"), 250, "ehlo");
      expect(await command("AUTH LOGIN"), 334, "auth");
      expect(await command(Buffer.from(user).toString("base64")), 334, "user");
      expect(await command(Buffer.from(pass).toString("base64")), 235, "password");
      expect(await command("MAIL FROM:<" + user + ">"), 250, "from");
      expect(await command("RCPT TO:<" + to + ">"), 250, "to");
      expect(await command("DATA"), 354, "data");

      const subjectEncoded = "=?UTF-8?B?" + Buffer.from(subject, "utf8").toString("base64") + "?=";
      const bodyEncoded = Buffer.from(body, "utf8").toString("base64").replace(/(.{76})/g, "$1\r\n");
      const message = [
        "From: " + from,
        "To: <" + to + ">",
        "Subject: " + subjectEncoded,
        "MIME-Version: 1.0",
        "Content-Type: text/plain; charset=UTF-8",
        "Content-Transfer-Encoding: base64",
        "Date: " + new Date().toUTCString(),
        "Message-ID: <" + crypto.randomUUID() + "@chinatravel.local>",
        "",
        bodyEncoded
      ].join("\r\n");
      socket.write(message + "\r\n.\r\n");
      expect(await readResponse(), 250, "sent");
      await command("QUIT").catch(() => {});
    } finally {
      rl.close();
      socket.end();
    }
  }

  async function sendMail({ to, subject, body, kind }) {
    db.prepare("INSERT INTO emails(to_email,subject,body,kind,created_at) VALUES(?,?,?,?,?)")
      .run(to, subject, body, kind, nowIso());
    if (process.env.MAIL_SMTP_HOST) {
      await smtpSendMail({ to, subject, body });
      return;
    }
    const apiUrl = process.env.MAIL_API_URL || "";
    const apiKey = process.env.MAIL_API_KEY || "";
    if (apiUrl) {
      try {
        const res = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json", Authorization: "Bearer " + apiKey },
          body: JSON.stringify({
            from: process.env.MAIL_FROM || "Hello,China <no-reply@hellochina.app>",
            to: [to],
            subject,
            text: body
          })
        });
        if (!res.ok) console.error("[mail] provider returned", res.status);
      } catch (err) {
        console.error("[mail] send failed:", err.message);
      }
    } else {
      console.log("[mail:" + kind + "] to " + to + "\n" + body + "\n");
    }
  }

  function issueVerificationCode(userId) {
    const code = String(crypto.randomInt(100000, 1000000));
    const now = nowIso();
    db.prepare("UPDATE email_tokens SET used_at = ? WHERE user_id = ? AND type IN ('verify','verify_code') AND used_at IS NULL")
      .run(now, userId);
    db.prepare(`INSERT INTO email_tokens(id,user_id,type,token_hash,expires_at,used_at,created_at)
      VALUES(?,?,?,?,?,NULL,?)`)
      .run(id("tok_"), userId, "verify_code", hashToken(code), new Date(Date.now() + 15 * 60 * 1000).toISOString(), now);
    return code;
  }

  async function sendVerificationEmail(user) {
    const code = issueVerificationCode(user.id);
    const token = issueEmailToken(user.id, "verify", 24 * 3600 * 1000);
    const link = APP_URL + "/?verify=" + encodeURIComponent(token);
    await sendMail({
      to: user.email,
      subject: "Your China Travel verification code",
      body: "Your China Travel verification code is:\n\n" + code +
        "\n\nOr confirm with this link:\n" + link +
        "\n\nThe code expires in 15 minutes; the link expires in 24 hours.",
      kind: "verify"
    });
  }

  async function sendPasswordResetEmail(user) {
    const token = issueEmailToken(user.id, "reset", 60 * 60 * 1000);
    const link = APP_URL + "/?reset=" + encodeURIComponent(token);
    await sendMail({
      to: user.email,
      subject: "Reset your Hello,China password",
      body: "We received a request to reset your password.\n\nSet a new password:\n" + link +
        "\n\nThis link expires in 1 hour. If you didn't ask for this, ignore the email.",
      kind: "reset"
    });
  }

  function findEmailToken(raw, type) {
    if (!raw) return null;
    const row = db.prepare(`SELECT * FROM email_tokens
      WHERE token_hash = ? AND type = ? AND used_at IS NULL AND expires_at > ?`)
      .get(hashToken(raw), type, nowIso());
    return row || null;
  }

  async function sendRegistrationCode(email) {
    email = String(email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new AppError(400, "invalid_email");
    if (db.prepare("SELECT id FROM users WHERE email = ?").get(email)) {
      throw new AppError(409, "email_exists");
    }
    const code = String(crypto.randomInt(100000, 1000000));
    const now = nowIso();
    db.prepare(`INSERT INTO registration_codes(email,code_hash,attempts,expires_at,created_at)
      VALUES(?,?,0,?,?)
      ON CONFLICT(email) DO UPDATE SET code_hash=excluded.code_hash, attempts=0, expires_at=excluded.expires_at, created_at=excluded.created_at`)
      .run(email, hashToken(code), new Date(Date.now() + 10 * 60 * 1000).toISOString(), now);
    await sendMail({
      to: email,
      subject: "Your China Travel verification code",
      body: "Your China Travel verification code is:\n\n" + code +
        "\n\nIt expires in 10 minutes. Enter it on the registration screen to finish creating your account.",
      kind: "register"
    }).catch((err) => {
      console.error("[register-code] mail failed:", err.message);
      throw new AppError(400, "email_unreachable");
    });
    return { ok: true, expiresIn: 600 };
  }

  function consumeRegistrationCode(email, rawCode) {
    const code = String(rawCode || "").trim();
    if (!/^\d{6}$/.test(code)) throw new AppError(400, "invalid_code");
    const row = db.prepare("SELECT * FROM registration_codes WHERE email = ?").get(email);
    if (!row || row.expires_at <= nowIso()) throw new AppError(400, "invalid_code");
    if (row.attempts >= 5) throw new AppError(429, "too_many_attempts");
    const a = Buffer.from(hashToken(code), "hex");
    const b = Buffer.from(row.code_hash, "hex");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      db.prepare("UPDATE registration_codes SET attempts = attempts + 1 WHERE email = ?").run(email);
      throw new AppError(400, "invalid_code");
    }
    db.prepare("DELETE FROM registration_codes WHERE email = ?").run(email);
  }

  function register({ email, password, name, code }) {
    email = String(email || "").trim().toLowerCase();
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new AppError(400, "invalid_email");
    if (!password || String(password).length < 6) throw new AppError(400, "invalid_password");
    if (db.prepare("SELECT id FROM users WHERE email = ?").get(email)) {
      throw new AppError(409, "email_exists");
    }
    if (REGISTRATION_CODE_REQUIRED) consumeRegistrationCode(email, code);
    const { salt, hash } = hashPassword(password);
    const user = {
      id: id("usr_"), email, name: String(name || "").trim().slice(0, 60),
      role: "user", status: "active", created_at: nowIso(),
      email_verified: REGISTRATION_CODE_REQUIRED ? 1 : 0, token_version: 0
    };
    db.prepare(`INSERT INTO users(id,email,password_hash,salt,name,role,status,created_at,email_verified,token_version)
      VALUES(?,?,?,?,?,?,?,?,?,?)`)
      .run(user.id, email, hash, salt, user.name, user.role, user.status, user.created_at, user.email_verified, 0);
    const row = getUserRow(user.id);
    if (!REGISTRATION_CODE_REQUIRED) {
      sendVerificationEmail(row).catch((err) => console.error("[mail] verification failed:", err.message));
    }
    return { user: publicUser(row), token: signToken(row), verificationSent: !REGISTRATION_CODE_REQUIRED };
  }

  function login({ email, password }) {
    email = String(email || "").trim().toLowerCase();
    const row = db.prepare("SELECT * FROM users WHERE email = ?").get(email);
    // Always run one scrypt operation so unknown emails are not distinguishable by timing.
    if (!row) {
      verifyPassword(String(password || ""), dummy.salt, dummy.hash);
      throw new AppError(401, "invalid_credentials");
    }
    if (!verifyPassword(password, row.salt, row.password_hash)) {
      throw new AppError(401, "invalid_credentials");
    }
    if (row.status === "blocked") throw new AppError(403, "account_blocked");
    if (row.status === "deleted") throw new AppError(401, "invalid_credentials");
    db.prepare("UPDATE users SET last_login_at = ? WHERE id = ?").run(nowIso(), row.id);
    return { user: publicUser(row), token: signToken(row) };
  }

  /* ---------- login brute-force protection ---------- */
  function lockSecondsLeft(key) {
    const row = db.prepare("SELECT locked_until FROM login_attempts WHERE key = ?").get(key);
    if (!row || !row.locked_until) return 0;
    const diff = new Date(row.locked_until).getTime() - Date.now();
    return diff > 0 ? Math.ceil(diff / 1000) : 0;
  }

  function recordFailure(key, maxFails, windowSeconds, lockSeconds) {
    const now = Date.now();
    const at = new Date(now).toISOString();
    const row = db.prepare("SELECT * FROM login_attempts WHERE key = ?").get(key);
    if (!row) {
      const lockedUntil = maxFails <= 1 ? new Date(now + lockSeconds * 1000).toISOString() : null;
      db.prepare("INSERT INTO login_attempts(key,fails,window_start,last_at,locked_until) VALUES(?,1,?,?,?)")
        .run(key, at, at, lockedUntil);
      return { fails: 1, lockedUntil, lockedNow: !!lockedUntil };
    }
    const windowExpired = new Date(row.window_start).getTime() + windowSeconds * 1000 < now;
    const lockExpired = !!(row.locked_until && new Date(row.locked_until).getTime() <= now);
    const expired = windowExpired || lockExpired;
    const fails = expired ? 1 : row.fails + 1;
    const windowStart = expired ? at : row.window_start;
    let lockedUntil = row.locked_until && new Date(row.locked_until).getTime() > now ? row.locked_until : null;
    let lockedNow = false;
    if (!lockedUntil && fails >= maxFails) {
      lockedUntil = new Date(now + lockSeconds * 1000).toISOString();
      lockedNow = true;
    }
    db.prepare("UPDATE login_attempts SET fails=?, window_start=?, last_at=?, locked_until=? WHERE key=?")
      .run(fails, windowStart, at, lockedUntil, key);
    return { fails, lockedUntil, lockedNow };
  }

  function clearAttempts(keys) {
    const stmt = db.prepare("DELETE FROM login_attempts WHERE key = ?");
    keys.forEach((key) => stmt.run(key));
  }

  function authEvent(kind, email, ip, success, reason) {
    db.prepare("INSERT INTO auth_events(kind,email,ip,success,reason,created_at) VALUES(?,?,?,?,?,?)")
      .run(kind, email || null, ip || null, success ? 1 : 0, reason || null, nowIso());
  }

  function alertLoginLock({ email, ip, seconds }) {
    const admin = db.prepare("SELECT email FROM users WHERE role = 'admin' LIMIT 1").get();
    console.warn(`[security] admin login locked ip=${ip} email=${email} seconds=${seconds}`);
    if (!admin) return;
    const body = [
      "Hello,China security alert",
      "",
      "Admin login was locked after repeated failed attempts.",
      "Account: " + email,
      "IP: " + ip,
      "Locked for: " + seconds + " seconds",
      "Time: " + nowIso(),
      "",
      "If this wasn't you, reset the admin password with:",
      "  node server/admin-password.mjs 'NewStrongPassword123'"
    ].join("\n");
    sendMail({ to: admin.email, subject: "[Hello,China] Admin login locked", body, kind: "security" })
      .catch((err) => console.error("[security] alert mail failed:", err.message));
  }

  function adminLogin({ email, password, ip }) {
    email = String(email || "").trim().toLowerCase();
    ip = ip || "unknown";
    const ipKey = "ip:" + ip;
    const acctKey = "acct:" + email;
    const left = Math.max(lockSecondsLeft(ipKey), lockSecondsLeft(acctKey));
    if (left > 0) {
      console.warn("[admin-login] blocked by lock", { email, ip, left });
      throw new AppError(429, "login_locked",
        "Too many attempts. Try again in " + left + " seconds.", { retryAfter: left });
    }

    let result;
    try {
      result = login({ email, password });
      if (result.user.role !== "admin") throw new AppError(403, "not_admin");
    } catch (err) {
      console.warn("[admin-login] failed", { email, ip, reason: err.code || "error" });
      const ipRec = recordFailure(ipKey, SECURITY.ipMaxFails, SECURITY.ipWindowSeconds, SECURITY.lockSeconds);
      const acctRec = recordFailure(acctKey, SECURITY.accountMaxFails, SECURITY.ipWindowSeconds, SECURITY.lockSeconds);
      authEvent("admin_login", email, ip, 0, err.code || "error");
      if (ipRec.lockedNow || acctRec.lockedNow) {
        const until = ipRec.lockedNow ? ipRec.lockedUntil : acctRec.lockedUntil;
        const seconds = Math.max(1, Math.ceil((new Date(until).getTime() - Date.now()) / 1000));
        alertLoginLock({ email, ip, seconds });
      }
      throw err;
    }

    clearAttempts([ipKey, acctKey]);
    authEvent("admin_login", email, ip, 1, "ok");
    console.log("[admin-login] ok", { email, ip });
    return { user: result.user, token: signToken(result.user, 12 * 3600) };
  }

  function adminSecurity() {
    const now = nowIso();
    return {
      events: db.prepare("SELECT * FROM auth_events ORDER BY id DESC LIMIT 100").all(),
      locks: db.prepare("SELECT * FROM login_attempts WHERE locked_until > ? ORDER BY locked_until DESC").all(now),
      failed24h: db.prepare(`SELECT COUNT(*) n FROM auth_events
        WHERE kind = 'admin_login' AND success = 0 AND created_at >= ?`)
        .get(new Date(Date.now() - DAY).toISOString()).n,
      policy: SECURITY
    };
  }

  function adminUnlock({ key, adminId }) {
    if (!key) throw new AppError(400, "key_required");
    db.prepare("DELETE FROM login_attempts WHERE key = ?").run(key);
    logAdmin(adminId || null, "unlock_login", key, null);
    return adminSecurity();
  }

  function userFromToken(token) {
    const payload = verifyToken(token);
    if (!payload) return null;
    const row = getUserRow(payload.sub);
    if (!row || row.status !== "active") return null;
    if ((payload.ver || 0) !== (row.token_version || 0)) return null;
    return publicUser(row);
  }

  function verifyEmail(raw) {
    const tok = findEmailToken(raw, "verify");
    if (!tok) throw new AppError(400, "invalid_token");
    db.prepare("UPDATE users SET email_verified = 1 WHERE id = ?").run(tok.user_id);
    db.prepare("UPDATE email_tokens SET used_at = ? WHERE id = ?").run(nowIso(), tok.id);
    return publicUser(getUserRow(tok.user_id));
  }

  function verifyEmailCode(user, rawCode) {
    const row = getUserRow(user.id);
    if (!row || row.status !== "active") throw new AppError(401, "invalid_credentials");
    return verifyCodeForRow(row, rawCode);
  }

  function verifyEmailCodeFor(email, rawCode) {
    email = String(email || "").trim().toLowerCase();
    const row = db.prepare("SELECT * FROM users WHERE email = ? AND status = 'active'").get(email);
    if (!row) throw new AppError(400, "invalid_code");
    return verifyCodeForRow(row, rawCode);
  }

  function verifyCodeForRow(row, rawCode) {
    if (row.email_verified) return { user: publicUser(row), token: signToken(row) };
    const code = String(rawCode || "").trim();
    if (!/^\d{6}$/.test(code)) throw new AppError(400, "invalid_code");
    const tok = db.prepare(`SELECT * FROM email_tokens
      WHERE user_id = ? AND type = 'verify_code' AND used_at IS NULL AND expires_at > ?`)
      .get(row.id, nowIso());
    if (!tok) throw new AppError(400, "invalid_code");
    const a = Buffer.from(hashToken(code), "hex");
    const b = Buffer.from(tok.token_hash, "hex");
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
      throw new AppError(400, "invalid_code");
    }
    db.prepare("UPDATE users SET email_verified = 1 WHERE id = ?").run(row.id);
    db.prepare("UPDATE email_tokens SET used_at = ? WHERE id = ?").run(nowIso(), tok.id);
    const updated = getUserRow(row.id);
    return { user: publicUser(updated), token: signToken(updated) };
  }

  async function resendVerification(user) {
    const row = getUserRow(user.id);
    if (row.email_verified) return { ok: true, already: true };
    await sendVerificationEmail(row);
    return { ok: true };
  }

  async function resendVerificationFor(email) {
    email = String(email || "").trim().toLowerCase();
    const row = db.prepare("SELECT * FROM users WHERE email = ? AND status = 'active'").get(email);
    if (row && !row.email_verified) await sendVerificationEmail(row);
    return { ok: true };
  }

  async function forgotPassword(email) {
    email = String(email || "").trim().toLowerCase();
    const row = db.prepare("SELECT * FROM users WHERE email = ? AND status = 'active'").get(email);
    if (row) {
      await sendPasswordResetEmail(row);
    }
    return { ok: true };
  }

  function resetPassword(raw, password) {
    if (!password || String(password).length < 6) throw new AppError(400, "invalid_password");
    const tok = findEmailToken(raw, "reset");
    if (!tok) throw new AppError(400, "invalid_token");
    const { salt, hash } = hashPassword(password);
    db.prepare("UPDATE users SET password_hash = ?, salt = ?, token_version = token_version + 1 WHERE id = ?")
      .run(hash, salt, tok.user_id);
    db.prepare("UPDATE email_tokens SET used_at = ? WHERE user_id = ? AND type = 'reset' AND used_at IS NULL")
      .run(nowIso(), tok.user_id);
    return { ok: true };
  }

  function changePassword(user, current, next) {
    const row = getUserRow(user.id);
    if (!row || !verifyPassword(current, row.salt, row.password_hash)) {
      throw new AppError(401, "invalid_credentials");
    }
    if (!next || String(next).length < 6) throw new AppError(400, "invalid_password");
    const { salt, hash } = hashPassword(next);
    db.prepare("UPDATE users SET password_hash = ?, salt = ?, token_version = token_version + 1 WHERE id = ?")
      .run(hash, salt, user.id);
    return { token: signToken(getUserRow(user.id)) };
  }

  function deleteAccount(user, password) {
    const row = getUserRow(user.id);
    if (!row || !verifyPassword(password, row.salt, row.password_hash)) {
      throw new AppError(401, "invalid_credentials");
    }
    const anonEmail = "deleted+" + user.id + "@deleted.local";
    const random = crypto.randomBytes(24).toString("hex");
    const { salt, hash } = hashPassword(random);
    db.prepare(`UPDATE users SET email = ?, name = '', password_hash = ?, salt = ?,
      status = 'deleted', deleted_at = ?, token_version = token_version + 1 WHERE id = ?`)
      .run(anonEmail, hash, salt, nowIso(), user.id);
    db.prepare("UPDATE subscriptions SET status = 'canceled' WHERE user_id = ? AND status = 'active'")
      .run(user.id);
    db.prepare("DELETE FROM daily_usage WHERE user_id = ?").run(user.id);
    db.prepare("UPDATE email_tokens SET used_at = ? WHERE user_id = ? AND used_at IS NULL")
      .run(nowIso(), user.id);
    return { ok: true };
  }

  /* ---------- quotas ---------- */
  function guestUsed(deviceId) {
    if (!deviceId) return 0;
    const row = db.prepare("SELECT used FROM guest_quota WHERE device_id = ?").get(deviceId);
    return row ? row.used : 0;
  }

  function dailyUsed(userId, day = localDay()) {
    const row = db.prepare("SELECT used FROM daily_usage WHERE user_id = ? AND day = ?").get(userId, day);
    return row ? row.used : 0;
  }

  function guestIpUsed(ip) {
    if (!ip) return 0;
    const row = db.prepare("SELECT used FROM guest_ip_usage WHERE ip = ? AND day = ?").get(ip, localDay());
    return row ? row.used : 0;
  }

  function activeSubscription(userId) {
    return db.prepare(`SELECT * FROM subscriptions
      WHERE user_id = ? AND status = 'active' AND expires_at > ?
      ORDER BY expires_at DESC LIMIT 1`).get(userId, nowIso()) || null;
  }

  function quotaFor(user, deviceId, ip) {
    const guestLimit = parseInt(getSetting("guest_limit", "5"), 10);
    const dailyLimit = parseInt(getSetting("daily_limit", "10"), 10);
    if (user) {
      const sub = activeSubscription(user.id);
      if (sub) {
        return {
          mode: "subscriber", unlimited: true, limit: null, used: 0, remaining: null,
          expiresAt: sub.expires_at, lastDay: lastValidDay(sub.expires_at), plan: sub.plan
        };
      }
      const used = dailyUsed(user.id);
      return {
        mode: "free", unlimited: false, limit: dailyLimit, used,
        remaining: Math.max(0, dailyLimit - used), resetAt: nextResetIso()
      };
    }
    const used = guestUsed(deviceId);
    const ipLimit = parseInt(getSetting("guest_ip_daily", "10"), 10);
    const ipUsed = guestIpUsed(ip);
    const remaining = Math.max(0, Math.min(guestLimit - used, ipLimit - ipUsed));
    return {
      mode: "guest", unlimited: false, limit: guestLimit, used,
      remaining,
      ipLimited: ipUsed >= ipLimit,
      resetAt: null
    };
  }

  function consumeQuota(user, deviceId, ip) {
    const now = nowIso();
    if (user) {
      if (activeSubscription(user.id)) return;
      const day = localDay();
      db.prepare(`INSERT INTO daily_usage(user_id, day, used) VALUES(?,?,1)
        ON CONFLICT(user_id, day) DO UPDATE SET used = used + 1`).run(user.id, day);
    } else {
      db.prepare(`INSERT INTO guest_quota(device_id, used, created_at, updated_at) VALUES(?,1,?,?)
        ON CONFLICT(device_id) DO UPDATE SET used = used + 1, updated_at = excluded.updated_at`)
        .run(deviceId, now, now);
      if (ip) {
        const day = localDay();
        db.prepare(`INSERT INTO guest_ip_usage(ip, day, used) VALUES(?,?,1)
          ON CONFLICT(ip, day) DO UPDATE SET used = used + 1`).run(ip, day);
      }
    }
  }

  /* ---------- phrasebook ---------- */
  let PHRASES = [];
  try {
    const src = fs.readFileSync(path.join(root, "assets/js/data/phrases.js"), "utf8");
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    vm.runInContext(src, sandbox, { filename: "phrases.js" });
    (sandbox.window.HELLO_CHINA_DATA.scenes || []).forEach((scene) => {
      scene.phrases.forEach((p) => {
        PHRASES.push({ zh: p.zh, pinyin: p.pinyin, tr: p.tr });
      });
    });
  } catch (err) {
    console.error("phrasebook load failed:", err.message);
  }

  /* ---------- city guides ---------- */
  const CITY_LANGS = ["en", "es", "ja", "ko", "fr", "de", "ru", "ar"];
  let CITY_DEFAULTS = [];
  try {
    const sandbox = { window: {} };
    vm.createContext(sandbox);
    for (const file of ["cities.js", "cities-extra.js", "cities-extra2.js", "cities-extra3.js", "cities-extra4.js", "cities-extra5.js", "cities-extra6.js", "cities-extra7.js", "cities-extra8.js", "cities-extra9.js", "cities-extra10.js", "cities-extra11.js", "cities-extra12.js", "cities-extra13.js", "cities-extra14.js", "cities-extra15.js", "cities-extra16.js", "cities-extra17.js", "cities-extra18.js", "cities-extra19.js", "cities-extra20.js", "cities-extra21.js", "cities-extra22.js", "cities-extra23.js", "cities-extra24.js", "cities-extra25.js", "cities-extra26.js", "cities-extra27.js", "cities-extra28.js", "cities-extra29.js", "cities-extra30.js", "cities-extra31.js", "cities-extra32.js", "cities-extra33.js", "cities-extra34.js", "cities-extra35.js", "cities-extra36.js", "cities-extra37.js", "cities-extra38.js", "cities-extra39.js", "cities-extra40.js", "cities-extra41.js", "cities-extra42.js", "cities-extra43.js", "cities-extra44.js", "cities-extra45.js", "cities-extra46.js", "cities-extra47.js", "cities-extra48.js", "cities-extra49.js", "cities-extra50.js", "cities-extra51.js", "cities-extra52.js", "cities-extra53.js", "cities-extra54.js", "cities-extra55.js", "cities-extra56.js", "cities-extra57.js", "cities-extra58.js", "cities-extra59.js", "cities-extra60.js", "cities-extra61.js", "cities-extra62.js", "cities-extra63.js", "cities-extra64.js", "cities-extra65.js", "cities-extra66.js", "cities-extra67.js", "cities-extra68.js", "cities-extra69.js", "cities-extra70.js", "cities-extra71.js", "cities-extra72.js", "cities-extra73.js", "cities-extra74.js", "cities-extra75.js", "cities-extra76.js", "cities-extra77.js", "cities-extra78.js", "cities-extra79.js", "cities-extra80.js", "cities-extra81.js", "cities-extra82.js", "cities-extra83.js", "cities-extra84.js", "cities-extra85.js", "cities-extra86.js", "cities-extra87.js", "cities-extra88.js", "cities-extra89.js", "cities-extra90.js", "cities-extra91.js", "cities-extra92.js", "cities-extra93.js", "cities-extra94.js", "city-foods.js", "city-photos.js", "city-photos-extra.js", "city-photos-extra2.js", "city-photos-extra3.js"]) {
      const src = fs.readFileSync(path.join(root, "assets/js/data", file), "utf8");
      vm.runInContext(src, sandbox, { filename: file });
    }
    CITY_DEFAULTS = (sandbox.window.HELLO_CHINA_CITIES || {}).cities || [];
    const FOOD_DEFAULTS = (sandbox.window.HELLO_CHINA_CITY_FOODS || {});
    for (const city of CITY_DEFAULTS) {
      if (city && !city.foods && FOOD_DEFAULTS[city.id]) city.foods = FOOD_DEFAULTS[city.id];
    }
  } catch (err) {
    console.error("city guides load failed:", err.message);
  }

  (function seedCities() {
    const ids = new Set(db.prepare("SELECT id FROM cities").all().map((r) => r.id));
    const max = db.prepare("SELECT COALESCE(MAX(sort_order), -1) n FROM cities").get().n;
    let order = max + 1;
    for (const city of CITY_DEFAULTS) {
      if (!city || !city.id) continue;
      if (!ids.has(city.id)) {
        db.prepare("INSERT INTO cities(id,sort_order,data,updated_at) VALUES(?,?,?,?)")
          .run(city.id, order++, JSON.stringify(city), nowIso());
        continue;
      }
      // Fill photo fields for already-seeded cities without overwriting
      // content that an administrator has edited.
      const row = db.prepare("SELECT data FROM cities WHERE id = ?").get(city.id);
      if (!row) continue;
      const existing = JSON.parse(row.data);
      let changed = false;
      if (!existing.heroPhoto && city.heroPhoto) {
        existing.heroPhoto = city.heroPhoto;
        existing.heroPhotoCredit = city.heroPhotoCredit || "Pexels";
        changed = true;
      }
      if ((!existing.foods || !existing.foods.length) && city.foods && city.foods.length) {
        existing.foods = city.foods.slice();
        changed = true;
      }
      const defaults = new Map((city.attractions || []).map((a) => [a.id, a]));
      existing.attractions = existing.attractions || [];
      const existingIds = new Set((existing.attractions || []).map((a) => a.id));
      for (const spot of city.attractions || []) {
        if (!existingIds.has(spot.id)) {
          existing.attractions.push(spot);
          existingIds.add(spot.id);
          changed = true;
        }
      }
      if (city.route && Array.isArray(existing.route) && city.route.length > existing.route.length) {
        for (let i = existing.route.length; i < city.route.length; i++) existing.route.push(city.route[i]);
        changed = true;
      }
      for (const spot of existing.attractions || []) {
        const fallback = defaults.get(spot.id);
        if (fallback && (!spot.photos || !spot.photos.length) && fallback.photos && fallback.photos.length) {
          spot.photos = fallback.photos.slice();
          spot.photoCredit = fallback.photoCredit || "Pexels";
          changed = true;
        }
      }
      if (changed) {
        db.prepare("UPDATE cities SET data = ?, updated_at = ? WHERE id = ?")
          .run(JSON.stringify(existing), nowIso(), city.id);
      }
    }
  })();

  function listCities() {
    return db.prepare("SELECT data FROM cities ORDER BY sort_order ASC, id ASC")
      .all().map((row) => JSON.parse(row.data));
  }

  function cleanCityText(value, max, label) {
    const text = String(value == null ? "" : value).trim();
    if (!text) throw new AppError(400, "invalid_city_content", "Missing " + label);
    if (text.length > max) throw new AppError(400, "invalid_city_content", label + " is too long");
    return text;
  }

  function cleanCityLangs(value, max, label) {
    const out = {};
    for (const lang of CITY_LANGS) {
      out[lang] = cleanCityText(value && value[lang], max, label + " (" + lang + ")");
    }
    return out;
  }

  function cityHours(value, label) {
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0.5 || n > 24) {
      throw new AppError(400, "invalid_city_content", label + " must be between 0.5 and 24");
    }
    return Math.round(n * 2) / 2;
  }

  function cleanAttractions(list, oldList) {
    if (!Array.isArray(list) || list.length < 1 || list.length > 20) {
      throw new AppError(400, "invalid_city_content", "A city needs 1–20 attractions");
    }
    const old = new Map((oldList || []).map((a) => [a.id, a]));
    const seen = new Set();
    return list.map((a) => {
      a = a || {};
      const id = String((a && a.id) || "").trim();
      if (!/^[a-z0-9-]{2,50}$/.test(id) || seen.has(id)) {
        throw new AppError(400, "invalid_city_content", "Invalid attraction id");
      }
      seen.add(id);
      const prev = old.get(id) || {};
      const photos = [];
      if (a.photos !== undefined) {
        if (!Array.isArray(a.photos) || a.photos.length > 40) {
          throw new AppError(400, "invalid_city_content", "An attraction can have up to 40 photos");
        }
        for (const url of a.photos) {
          if (typeof url !== "string" || !/^\/uploads\/(?:(?:gallery|real)\/)?[A-Za-z0-9._-]+$/.test(url)) {
            throw new AppError(400, "invalid_city_content", "Invalid photo URL");
          }
          if (!photos.includes(url)) photos.push(url);
        }
      }
      return {
        id,
        zh: cleanCityText(a.zh, 30, "attraction Chinese name"),
        name: cleanCityLangs(a.name, 80, "attraction name"),
        kind: prev.kind || "palace",
        palette: prev.palette || "gold",
        hours: cityHours(a.hours, "attraction hours"),
        ticket: String(a.ticket == null ? "" : a.ticket).trim().slice(0, 30) || "free",
        blurb: cleanCityLangs(a.blurb, 500, "attraction intro"),
        photos,
        photoCredit: String(a.photoCredit == null ? "" : a.photoCredit).trim().slice(0, 300)
      };
    });
  }

  function cleanRoute(route, attractions) {
    if (!Array.isArray(route) || route.length < 1 || route.length > 7) {
      throw new AppError(400, "invalid_city_content", "A route needs 1–7 days");
    }
    const ids = new Set(attractions.map((a) => a.id));
    return route.map((day) => {
      if (!day || !Array.isArray(day.stops) || day.stops.length < 1 || day.stops.length > 8) {
        throw new AppError(400, "invalid_city_content", "Each day needs 1–8 stops");
      }
      const seen = new Set();
      return {
        stops: day.stops.map((stop) => {
          stop = stop || {};
          const id = String((stop && stop.id) || "");
          if (!ids.has(id) || seen.has(id)) {
            throw new AppError(400, "invalid_city_content", "Route stop must reference an attraction");
          }
          seen.add(id);
          return {
            id,
            hours: cityHours(stop.hours, "stop hours"),
            transport: ["walk", "metro", "taxi"].includes(stop.transport) ? stop.transport : "walk"
          };
        })
      };
    });
  }

  function cleanHotels(list) {
    if (!Array.isArray(list) || list.length > 12) {
      throw new AppError(400, "invalid_city_content", "Too many hotels");
    }
    return list.map((h) => {
      h = h || {};
      const stars = Number(h && h.stars);
      if (!Number.isInteger(stars) || stars < 0 || stars > 5) {
        throw new AppError(400, "invalid_city_content", "Hotel stars must be 0–5");
      }
      return {
        name: cleanCityText(h.name, 80, "hotel name"),
        zh: cleanCityText(h.zh, 60, "hotel Chinese name"),
        area: cleanCityText(h.area, 80, "hotel area"),
        areaZh: cleanCityText(h.areaZh, 60, "hotel area (zh)"),
        stars,
        price: cleanCityText(h.price, 30, "hotel price"),
        tags: Array.isArray(h.tags)
          ? Array.from(new Set(h.tags.filter((t) => t === "foreign" || t === "metro")))
          : []
      };
    });
  }

  function cleanFoods(list) {
    if (!Array.isArray(list) || list.length > 60) {
      throw new AppError(400, "invalid_city_content", "Too many food entries");
    }
    return list.map((f) => {
      f = f || {};
      const item = {
        zh: cleanCityText(f.zh, 60, "food Chinese name"),
        en: cleanCityText(f.en, 100, "food name"),
        desc: cleanCityText(f.desc, 800, "food description")
      };
      if (f.image) {
        const image = String(f.image).trim();
        if (!/^\/uploads\/(?:(?:gallery|real)\/)?[A-Za-z0-9._-]+$/.test(image)) {
          throw new AppError(400, "invalid_city_content", "Invalid food image URL");
        }
        item.image = image;
      }
      if (f.credit) item.credit = String(f.credit).trim().slice(0, 120);
      return item;
    });
  }

  function updateCity({ id, zh, name, tag, intro, heroPhoto, heroPhotoCredit, attractions, route, hotels, foods, adminId }) {
    const row = db.prepare("SELECT data FROM cities WHERE id = ?").get(id);
    if (!row) throw new AppError(404, "city_not_found");
    const data = JSON.parse(row.data);
    data.zh = cleanCityText(zh, 30, "Chinese name");
    data.name = data.name || {};
    data.tag = data.tag || {};
    data.intro = data.intro || {};
    for (const lang of CITY_LANGS) {
      data.name[lang] = cleanCityText(name && name[lang], 80, "name (" + lang + ")");
      data.tag[lang] = cleanCityText(tag && tag[lang], 160, "tagline (" + lang + ")");
      data.intro[lang] = cleanCityText(intro && intro[lang], 800, "intro (" + lang + ")");
    }

    if (heroPhoto !== undefined) {
      const photo = String(heroPhoto == null ? "" : heroPhoto).trim();
      if (photo && !/^\/uploads\/(?:(?:gallery|real)\/)?[A-Za-z0-9._-]+$/.test(photo)) {
        throw new AppError(400, "invalid_city_content", "Invalid cover photo URL");
      }
      data.heroPhoto = photo;
    }
    if (heroPhotoCredit !== undefined) {
      data.heroPhotoCredit = String(heroPhotoCredit == null ? "" : heroPhotoCredit).trim().slice(0, 300);
    }

    if (attractions !== undefined) data.attractions = cleanAttractions(attractions, data.attractions);
    if (route !== undefined) data.route = cleanRoute(route, data.attractions);
    if (hotels !== undefined) data.hotels = cleanHotels(hotels);
    if (foods !== undefined) data.foods = cleanFoods(foods);

    if (attractions !== undefined && route === undefined) {
      const ids = new Set(data.attractions.map((a) => a.id));
      const invalid = (data.route || []).some((day) =>
        (day.stops || []).some((stop) => !ids.has(stop.id)));
      if (invalid) {
        throw new AppError(400, "invalid_city_content", "Route references a removed attraction");
      }
    }

    db.prepare("UPDATE cities SET data = ?, updated_at = ? WHERE id = ?")
      .run(JSON.stringify(data), nowIso(), id);
    logAdmin(adminId || null, "update_city", id, {
      basic: true,
      heroPhoto: heroPhoto !== undefined,
      attractions: attractions !== undefined,
      route: route !== undefined,
      hotels: hotels !== undefined,
      foods: foods !== undefined
    });
    return data;
  }

  function reorderCities({ ids, adminId }) {
    const existing = db.prepare("SELECT id FROM cities").all().map((r) => r.id);
    if (!Array.isArray(ids) || ids.length !== existing.length ||
        new Set(ids).size !== ids.length || ids.some((id) => !existing.includes(id))) {
      throw new AppError(400, "invalid_city_order");
    }
    db.exec("BEGIN");
    try {
      const stmt = db.prepare("UPDATE cities SET sort_order = ?, updated_at = ? WHERE id = ?");
      const now = nowIso();
      ids.forEach((id, index) => stmt.run(index, now, id));
      db.exec("COMMIT");
    } catch (err) {
      db.exec("ROLLBACK");
      throw err;
    }
    logAdmin(adminId || null, "reorder_cities", null, { ids });
    return listCities();
  }

  function matchPhrase(text, lang) {
    const q = normText(text);
    if (!q) return null;
    let best = null, bestScore = 0;
    for (const p of PHRASES) {
      const candidates = [p.tr[lang], p.tr.en].filter(Boolean);
      for (const cand of candidates) {
        const score = similarity(q, normText(cand));
        if (score > bestScore) { bestScore = score; best = p; }
      }
    }
    if (!best || bestScore < 0.58) return null;
    return { zh: best.zh, pinyin: best.pinyin, engine: "builtin", score: bestScore };
  }

  async function aiTranslate(text, lang, direction) {
    const base = (process.env.AI_BASE_URL || "").replace(/\/+$/, "");
    const key = process.env.AI_API_KEY || "";
    if (!base || !key) return null;
    const reverse = direction === "toUser";
    const langName = { en: "English", es: "Spanish", ja: "Japanese", ko: "Korean", fr: "French", de: "German", ru: "Russian", ar: "Arabic" }[lang] || lang || "English";
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 20000);
    try {
      const res = await fetch(base + "/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
        body: JSON.stringify({
          model: process.env.AI_MODEL || "gpt-4o-mini",
          temperature: 0.2,
          messages: [
            {
              role: "system",
              content: reverse
                ? `You are the conversation interpreter of a China travel app. Translate the Mandarin sentence into natural, polite ${langName}. Keep names, prices and numbers exact. Reply with JSON only: {"translation":"..."}.`
                : "You are the translation engine of a China travel app. Translate into natural, polite spoken Mandarin. Reply with JSON only: {\"zh\":\"...\",\"pinyin\":\"...\"}."
            },
            {
              role: "user",
              content: reverse
                ? `Target language: ${langName}\nMandarin: ${text}`
                : `Source language: ${lang || "en"}\nSentence: ${text}`
            }
          ]
        }),
        signal: ctrl.signal
      });
      if (!res.ok) throw new Error("ai_http_" + res.status);
      const data = await res.json();
      const content = data?.choices?.[0]?.message?.content || "";
      const cleaned = String(content).trim().replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim();
      let parsed;
      try { parsed = JSON.parse(cleaned); } catch {
        const a = cleaned.indexOf("{"), b = cleaned.lastIndexOf("}");
        parsed = a !== -1 && b > a ? JSON.parse(cleaned.slice(a, b + 1)) : null;
      }
      if (!parsed) throw new Error("ai_bad_payload");
      if (reverse) {
        const translation = parsed.translation || parsed.text || parsed.zh;
        if (!translation) throw new Error("ai_bad_payload");
        return { zh: text, translation: String(translation).trim(), pinyin: "", engine: "ai", direction: "toUser" };
      }
      if (!parsed.zh) throw new Error("ai_bad_payload");
      return { zh: String(parsed.zh).trim(), pinyin: parsed.pinyin ? String(parsed.pinyin).trim() : "", engine: "ai", direction: "toZh" };
    } finally {
      clearTimeout(timer);
    }
  }

  function matchChinesePhrase(text, lang) {
    const q = normText(text);
    if (!q) return null;
    let best = null, bestScore = 0;
    for (const p of PHRASES) {
      const score = similarity(q, normText(p.zh));
      if (score > bestScore) { bestScore = score; best = p; }
    }
    if (!best || bestScore < 0.72) return null;
    return { zh: best.zh, translation: best.tr[lang] || best.tr.en, pinyin: best.pinyin, engine: "builtin", direction: "toUser" };
  }

  async function translate({ text, lang, user, deviceId, ip, direction }) {
    text = String(text || "").trim();
    if (!text) throw new AppError(400, "empty_text");
    if (text.length > 300) throw new AppError(400, "text_too_long");
    const reverse = direction === "toUser";

    const quota = quotaFor(user, deviceId, ip);
    if (!quota.unlimited && quota.remaining <= 0) {
      throw new AppError(402, "quota_exhausted", "Translation quota exhausted", { quota });
    }
    if (!user && !deviceId) throw new AppError(400, "device_required");

    let result = reverse ? matchChinesePhrase(text, lang) : matchPhrase(text, lang);
    if (!result) result = await aiTranslate(text, lang, direction);
    if (!result) throw new AppError(422, "no_match");

    consumeQuota(user, deviceId, ip);
    const plan = quota.mode;
    db.prepare(`INSERT INTO translations(user_id, device_id, source, zh, pinyin, engine, plan, day, created_at)
      VALUES(?,?,?,?,?,?,?,?,?)`)
      .run(user ? user.id : null, user ? null : deviceId, text, result.zh, result.pinyin || "",
        result.engine, plan, localDay(), nowIso());

    return {
      zh: result.zh,
      pinyin: result.pinyin || "",
      translation: result.translation || "",
      direction: result.direction || (reverse ? "toUser" : "toZh"),
      engine: result.engine,
      quota: quotaFor(user, deviceId, ip)
    };
  }

  /* ---------- subscriptions ---------- */
  function subscriptionFor(userId) {
    const sub = activeSubscription(userId);
    if (!sub) return null;
    const daysLeft = Math.max(0, Math.ceil((new Date(sub.expires_at).getTime() - Date.now()) / DAY));
    return {
      id: sub.id, plan: sub.plan, days: sub.days, provider: sub.provider,
      startedAt: sub.started_at, expiresAt: sub.expires_at,
      lastDay: lastValidDay(sub.expires_at), status: sub.status,
      daysLeft, expiringSoon: daysLeft <= 3
    };
  }

  function grantDays(userId, days, { plan = "custom", provider = "admin", transactionId, amountCents = 0, currency = "USD" } = {}) {
    const current = activeSubscription(userId);
    const baseDay = current
      ? localDay(new Date(new Date(current.expires_at).getTime()))
      : localDay();
    const expiresDay = addDays(baseDay, days);
    const startedAt = dayStart(baseDay).toISOString();
    const expiresAt = dayStart(expiresDay).toISOString();
    const subId = id("sub_");
    db.prepare(`INSERT INTO subscriptions(id,user_id,plan,days,provider,transaction_id,amount_cents,currency,started_at,expires_at,status,created_at)
      VALUES(?,?,?,?,?,?,?,?,?,?, 'active', ?)`)
      .run(subId, userId, plan, days, provider, transactionId || null, amountCents, currency, startedAt, expiresAt, nowIso());
    return db.prepare("SELECT * FROM subscriptions WHERE id = ?").get(subId);
  }

  async function verifyApple(receipt, plan) {
    const shared = process.env.APPLE_SHARED_SECRET || "";
    if (!shared) throw new AppError(501, "apple_not_configured", "Apple receipt validation is not configured");
    const res = await fetch(process.env.APPLE_VERIFY_URL || "https://buy.itunes.apple.com/verifyReceipt", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ "receipt-data": receipt, password: shared, "exclude-old-transactions": false })
    });
    const data = await res.json();
    if (data.status !== 0) throw new AppError(402, "invalid_receipt");
    const productId = process.env["APPLE_PRODUCT_" + plan.toUpperCase()] || APPLE_PRODUCT_IDS[plan] || "";
    const all = [
      ...(data.latest_receipt_info || []),
      ...((data.receipt && data.receipt.in_app) || [])
    ];
    const seen = new Set();
    const items = all.filter((i) => {
      if (productId && i.product_id !== productId) return false;
      if (!i.transaction_id || seen.has(String(i.transaction_id))) return false;
      seen.add(String(i.transaction_id));
      return true;
    });
    const latest = items.sort((a, b) => Number(b.purchase_date_ms || b.expires_date_ms) - Number(a.purchase_date_ms || a.expires_date_ms))[0];
    if (!latest) throw new AppError(402, "product_mismatch");
    return {
      transactionId: "apple_" + latest.transaction_id,
      amountCents: PLANS[plan].cents,
      purchaseDateMs: Number(latest.purchase_date_ms) || 0
    };
  }

  /* StoreKit 2 transaction verification through Apple's App Store Server API.
     The client sends the transaction id (and optionally the signed JWS); Apple
     remains the source of truth, so a forged client payload cannot grant access. */
  function appleApiPrivateKey() {
    if (process.env.APPLE_API_PRIVATE_KEY) return process.env.APPLE_API_PRIVATE_KEY.replace(/\\n/g, "\n");
    const keyPath = process.env.APPLE_API_PRIVATE_KEY_PATH || "";
    if (keyPath && fs.existsSync(keyPath)) return fs.readFileSync(keyPath, "utf8");
    return "";
  }

  function b64urlJson(value) {
    return Buffer.from(JSON.stringify(value)).toString("base64url");
  }

  function appleApiJwt() {
    const keyId = process.env.APPLE_API_KEY_ID || "";
    const issuer = process.env.APPLE_API_ISSUER_ID || "";
    const privateKey = appleApiPrivateKey();
    if (!keyId || !issuer || !privateKey) {
      throw new AppError(501, "apple_not_configured", "Apple App Store Server API is not configured");
    }
    const now = Math.floor(Date.now() / 1000);
    const header = b64urlJson({ alg: "ES256", kid: keyId, typ: "JWT" });
    const payload = b64urlJson({
      iss: issuer, iat: now, exp: now + 900, aud: "appstoreconnect-v1",
      bid: process.env.APPLE_BUNDLE_ID || "com.hellocn.HelloChina"
    });
    const signature = crypto.sign("sha256", Buffer.from(header + "." + payload), {
      key: crypto.createPrivateKey(privateKey),
      dsaEncoding: "ieee-p1363"
    }).toString("base64url");
    return header + "." + payload + "." + signature;
  }

  function decodeJwsPayload(jws) {
    const parts = String(jws || "").split(".");
    if (parts.length !== 3) return null;
    try {
      const text = Buffer.from(parts[1], "base64url").toString("utf8");
      const payload = JSON.parse(text);
      return payload && typeof payload === "object" ? payload : null;
    } catch {
      return null;
    }
  }

  async function verifyAppleTransaction({ transactionId, jws, plan }) {
    const clientPayload = jws ? decodeJwsPayload(jws) : null;
    let id = String(transactionId || "").trim();
    if (!id && clientPayload) {
      id = clientPayload.transactionId ? String(clientPayload.transactionId) : "";
    }
    if (!id) throw new AppError(400, "missing_transaction");
    if (!APPLE_PRODUCT_IDS[plan]) throw new AppError(400, "invalid_plan");

    const token = appleApiJwt();
    const production = process.env.APPLE_STOREKIT_URL || "https://api.storekit.itunes.apple.com";
    const sandbox = process.env.APPLE_STOREKIT_SANDBOX_URL || "https://api.storekit-sandbox.itunes.apple.com";
    // StoreKit 2 includes the environment in the signed transaction. Use it
    // first, so TestFlight/Sandbox purchases do not wait on the production API.
    const environment = String((clientPayload && clientPayload.environment) || "").toLowerCase();
    const endpoints = environment === "sandbox" ? [sandbox, production] : [production, sandbox];
    const started = Date.now();
    let signed = "";
    let lastStatus = 0;
    for (const endpoint of endpoints) {
      let res;
      try {
        res = await fetch(endpoint + "/inApps/v1/transactions/" + encodeURIComponent(id), {
          headers: { Authorization: "Bearer " + token },
          signal: AbortSignal.timeout(7000)
        });
      } catch {
        lastStatus = "timeout";
        continue;
      }
      lastStatus = res.status;
      if (res.ok) {
        const data = await res.json();
        signed = data.signedTransactionInfo || "";
        if (signed) {
          console.log("[apple] verified", id, endpoint.includes("sandbox") ? "sandbox" : "production", Date.now() - started + "ms");
          break;
        }
      }
    }
    if (!signed) throw new AppError(402, "invalid_receipt", "Apple transaction " + id + " was not found (" + lastStatus + ")");
    const tx = decodeJwsPayload(signed);
    if (!tx) throw new AppError(402, "invalid_receipt");
    if (tx.productId !== APPLE_PRODUCT_IDS[plan]) throw new AppError(402, "product_mismatch");
    if (tx.revocationDate) throw new AppError(402, "transaction_revoked");
    return {
      transactionId: "apple_" + (tx.transactionId || id),
      amountCents: PLANS[plan].cents,
      currency: PLANS[plan].currency,
      purchaseDateMs: Number(tx.purchaseDate) || 0,
      environment: tx.environment || ""
    };
  }

  async function purchase({ user, plan, provider, receipt, transactionId, jws }) {
    const p = PLANS[plan];
    if (!p) throw new AppError(400, "invalid_plan");
    if (!user) throw new AppError(401, "login_required");
    if (!user.email_verified) throw new AppError(403, "email_unverified");

    let verified;
    if (provider === "mock") {
      if (!mockEnabled()) throw new AppError(403, "mock_disabled");
      verified = { transactionId: id("mock_"), amountCents: p.cents, currency: p.currency };
    } else if (provider === "apple") {
      verified = await verifyAppleTransaction({ transactionId: transactionId || receipt, jws: jws || receipt, plan });
    } else if (provider === "google") {
      throw new AppError(501, "google_not_configured", "Google Play verification is not configured");
    } else {
      throw new AppError(400, "invalid_provider");
    }

    if (provider === "apple" && verified.purchaseDateMs && Date.now() - verified.purchaseDateMs > p.days * DAY) {
      throw new AppError(409, "pass_expired", "This pass has already expired");
    }

    const existing = db.prepare("SELECT id FROM subscriptions WHERE transaction_id = ?").get(verified.transactionId);
    if (existing) throw new AppError(409, "transaction_used");

    grantDays(user.id, p.days, {
      plan, provider, transactionId: verified.transactionId,
      amountCents: verified.amountCents ?? p.cents, currency: verified.currency || p.currency
    });
    return subscriptionFor(user.id);
  }

  /* Restore purchases: verify each receipt and grant anything not yet recorded. */
  async function restorePurchases({ user, provider, receipts }) {
    if (!user) throw new AppError(401, "login_required");
    if (provider === "mock") return subscriptionFor(user.id);
    if (provider === "google") throw new AppError(501, "google_not_configured");
    if (!Array.isArray(receipts) || !receipts.length) throw new AppError(400, "no_receipts");

    for (const item of receipts) {
      const plan = item && PLANS[item.plan] ? item.plan : null;
      if (!plan || !item.receipt) continue;
      try {
        const verified = await verifyAppleTransaction({
          transactionId: item.transactionId || item.receipt,
          jws: item.jws || item.receipt,
          plan
        });
        const exists = db.prepare("SELECT id FROM subscriptions WHERE transaction_id = ?").get(verified.transactionId);
        if (exists) continue;
        grantDays(user.id, PLANS[plan].days, {
          plan, provider: "apple", transactionId: verified.transactionId,
          amountCents: verified.amountCents || PLANS[plan].cents
        });
      } catch (err) {
        console.error("[restore] skipped receipt:", err.message);
      }
    }
    return subscriptionFor(user.id);
  }

  function refundSubscription({ subscriptionId, transactionId, adminId, reason }) {
    const sub = subscriptionId
      ? db.prepare("SELECT * FROM subscriptions WHERE id = ?").get(subscriptionId)
      : db.prepare("SELECT * FROM subscriptions WHERE transaction_id = ?").get(transactionId || "");
    if (!sub) throw new AppError(404, "subscription_not_found");
    if (sub.status === "refunded") throw new AppError(409, "already_refunded");
    db.prepare("UPDATE subscriptions SET status = 'refunded', refunded_at = ? WHERE id = ?")
      .run(nowIso(), sub.id);
    logAdmin(adminId || null, "refund_subscription", sub.user_id, { subscriptionId: sub.id, reason: reason || null });
    return { ...sub, status: "refunded" };
  }

  /* Billing webhooks: store notifications arrive through a relay with a shared secret. */
  function handleBillingNotification({ provider, transactionId, subscriptionId, type, adminId }) {
    if (["refund", "revoke", "refunded", "revoked", "expired"].indexOf(type) === -1) {
      return { ok: true, ignored: true };
    }
    refundSubscription({ subscriptionId, transactionId, adminId, reason: provider + ":" + type });
    return { ok: true };
  }

  async function sendExpiryReminders() {
    const rows = db.prepare(`SELECT s.*, u.email, u.name FROM subscriptions s
      JOIN users u ON u.id = s.user_id
      WHERE s.status = 'active' AND s.expires_at > ? AND s.expires_at <= ?
        AND s.reminder_sent_at IS NULL
        AND s.expires_at = (SELECT MAX(s2.expires_at) FROM subscriptions s2
          WHERE s2.user_id = s.user_id AND s2.status = 'active')
      LIMIT 200`).all(nowIso(), new Date(Date.now() + 3 * DAY).toISOString());
    for (const sub of rows) {
      try {
        await sendMail({
          to: sub.email,
          subject: "Your Hello,China subscription ends soon",
          body: `Hi ${sub.name || "there"},\n\nYour Hello,China unlimited translation ends on ` +
            `${lastValidDay(sub.expires_at)}. Renew in the app to keep unlimited translations.\n\n— Hello,China`,
          kind: "expiry"
        });
        db.prepare("UPDATE subscriptions SET reminder_sent_at = ? WHERE id = ?").run(nowIso(), sub.id);
      } catch (err) {
        console.error("[reminder] failed:", err.message);
      }
    }
    return rows.length;
  }

  /* ---------- admin ---------- */
  function logAdmin(adminId, action, target, meta) {
    db.prepare("INSERT INTO admin_logs(admin_id,action,target,meta,created_at) VALUES(?,?,?,?,?)")
      .run(adminId || null, action, target || null, meta ? JSON.stringify(meta) : null, nowIso());
  }

  function adminOverview() {
    const today = localDay();
    const users = db.prepare("SELECT COUNT(*) n FROM users WHERE role = 'user'").get().n;
    const newUsers = db.prepare("SELECT COUNT(*) n FROM users WHERE role = 'user' AND substr(created_at,1,10) = ?").get(today).n;
    const transToday = db.prepare("SELECT COUNT(*) n FROM translations WHERE day = ?").get(today).n;
    const trans7 = db.prepare("SELECT COUNT(*) n FROM translations WHERE created_at >= ?")
      .get(new Date(Date.now() - 7 * DAY).toISOString()).n;
    const activeSubs = db.prepare("SELECT COUNT(*) n FROM subscriptions WHERE status='active' AND expires_at > ?")
      .get(nowIso()).n;
    const revenue = db.prepare("SELECT COALESCE(SUM(amount_cents),0) n FROM subscriptions WHERE status='active' AND expires_at > ?")
      .get(nowIso()).n;
    const daily = [];
    for (let i = 13; i >= 0; i--) {
      const day = addDays(today, -i);
      const row = db.prepare("SELECT COUNT(*) n FROM translations WHERE day = ?").get(day);
      daily.push({ day, count: row.n });
    }
    const recent = db.prepare(`SELECT t.*, u.email FROM translations t LEFT JOIN users u ON u.id=t.user_id
      ORDER BY t.id DESC LIMIT 8`).all();
    return {
      users, newUsers, transToday, trans7, activeSubs,
      revenueCents: revenue, daily, recent,
      failedAdmin24h: db.prepare(`SELECT COUNT(*) n FROM auth_events
        WHERE kind = 'admin_login' AND success = 0 AND created_at >= ?`)
        .get(new Date(Date.now() - DAY).toISOString()).n,
      lockedKeys: db.prepare("SELECT COUNT(*) n FROM login_attempts WHERE locked_until > ?").get(nowIso()).n,
      guestLimit: parseInt(getSetting("guest_limit", "5"), 10),
      dailyLimit: parseInt(getSetting("daily_limit", "10"), 10)
    };
  }

  function adminUsers(query = "") {
    const like = "%" + String(query || "").trim().toLowerCase() + "%";
    const today = localDay();
    const rows = db.prepare(`SELECT u.*,
        (SELECT used FROM daily_usage d WHERE d.user_id=u.id AND d.day=?) used_today,
        (SELECT expires_at FROM subscriptions s WHERE s.user_id=u.id AND s.status='active' ORDER BY expires_at DESC LIMIT 1) sub_expires
      FROM users u
      WHERE u.role='user' AND (lower(u.email) LIKE ? OR lower(COALESCE(u.name,'')) LIKE ?)
      ORDER BY u.created_at DESC LIMIT 200`).all(today, like, like);
    return rows.map((r) => ({
      ...publicUser(r),
      usedToday: r.used_today || 0,
      subscription: r.sub_expires && r.sub_expires > nowIso()
        ? { expiresAt: r.sub_expires, lastDay: lastValidDay(r.sub_expires) } : null
    }));
  }

  function adminSubscriptions() {
    return db.prepare(`SELECT s.*, u.email FROM subscriptions s LEFT JOIN users u ON u.id=s.user_id
      ORDER BY s.created_at DESC LIMIT 200`).all().map((s) => ({
      ...s,
      lastDay: lastValidDay(s.expires_at),
      active: s.status === "active" && s.expires_at > nowIso()
    }));
  }

  function adminTranslations(limit = 100) {
    return db.prepare(`SELECT t.*, u.email FROM translations t LEFT JOIN users u ON u.id=t.user_id
      ORDER BY t.id DESC LIMIT ?`).all(Math.min(200, Math.max(1, limit)));
  }

  function adminEmails(limit = 60) {
    return db.prepare("SELECT * FROM emails ORDER BY id DESC LIMIT ?")
      .all(Math.min(200, Math.max(1, limit)));
  }

  function adminAudit(limit = 100) {
    return db.prepare(`SELECT a.*, u.email AS admin_email FROM admin_logs a
      LEFT JOIN users u ON u.id = a.admin_id ORDER BY a.id DESC LIMIT ?`)
      .all(Math.min(300, Math.max(1, limit)));
  }

  function adminChangePassword(admin, current, next) {
    if (!next || String(next).length < 12) throw new AppError(400, "weak_password");
    const result = changePassword(admin, current, next);
    logAdmin(admin.id, "change_password", admin.id, null);
    return result;
  }

  function adminGrant({ userId, plan, days, adminId }) {
    const user = getUserRow(userId);
    if (!user) throw new AppError(404, "user_not_found");
    const p = PLANS[plan];
    const d = p ? p.days : parseInt(days, 10);
    if (!d || d < 1 || d > 365) throw new AppError(400, "invalid_days");
    grantDays(userId, d, { plan: plan || "custom", provider: "admin", amountCents: 0 });
    logAdmin(adminId, "grant_subscription", userId, { plan, days: d });
    return subscriptionFor(userId);
  }

  function adminRevoke({ userId, adminId }) {
    db.prepare("UPDATE subscriptions SET status='canceled' WHERE user_id=? AND status='active'").run(userId);
    logAdmin(adminId, "revoke_subscription", userId, null);
    return true;
  }

  function adminResetQuota({ userId, adminId }) {
    db.prepare("DELETE FROM daily_usage WHERE user_id=?").run(userId);
    logAdmin(adminId, "reset_quota", userId, null);
    return true;
  }

  function adminSetStatus({ userId, status, adminId }) {
    if (["active", "blocked"].indexOf(status) === -1) throw new AppError(400, "invalid_status");
    db.prepare("UPDATE users SET status=? WHERE id=?").run(status, userId);
    logAdmin(adminId, "set_status", userId, { status });
    return true;
  }

  function adminUpdateSettings({ guestLimit, dailyLimit, guestIpDaily, mockBilling }, adminId) {
    if (guestLimit != null) setSetting("guest_limit", String(Math.max(0, Math.min(1000, parseInt(guestLimit, 10) || 0))));
    if (dailyLimit != null) setSetting("daily_limit", String(Math.max(0, Math.min(1000, parseInt(dailyLimit, 10) || 0))));
    if (guestIpDaily != null) setSetting("guest_ip_daily", String(Math.max(0, Math.min(1000, parseInt(guestIpDaily, 10) || 0))));
    if (mockBilling != null) {
      if (mockHardDisabled) throw new AppError(403, "mock_disabled_by_env");
      setSetting("mock_billing", mockBilling ? "1" : "0");
    }
    logAdmin(adminId, "update_settings", null, { guestLimit, dailyLimit, guestIpDaily, mockBilling });
    return adminSettings();
  }

  function adminSettings() {
    return {
      guestLimit: parseInt(getSetting("guest_limit", "5"), 10),
      dailyLimit: parseInt(getSetting("daily_limit", "10"), 10),
      guestIpDaily: parseInt(getSetting("guest_ip_daily", "10"), 10),
      mockBilling: mockEnabled(),
      timezone: TZ,
      plans: PLANS,
      aiConfigured: !!(process.env.AI_BASE_URL && process.env.AI_API_KEY),
      appleConfigured: !!(process.env.APPLE_API_KEY_ID && process.env.APPLE_API_ISSUER_ID && appleApiPrivateKey()),
      mailConfigured: !!process.env.MAIL_API_URL,
      adminIpAllowlist: (process.env.ADMIN_IP_ALLOWLIST || "").split(",").map((s) => s.trim()).filter(Boolean)
    };
  }

  /* ---------- seed admin ---------- */
  const adminEmail = (process.env.ADMIN_EMAIL || "admin@hellochina.app").toLowerCase();
  if (!db.prepare("SELECT id FROM users WHERE role='admin'").get()) {
    let pass = process.env.ADMIN_PASSWORD || "";
    if (pass && pass.length < 12) {
      throw new Error("ADMIN_PASSWORD must be at least 12 characters.");
    }
    if (!pass) {
      pass = crypto.randomBytes(18).toString("base64url").slice(0, 20);
      const pwFile = path.join(path.dirname(dbPath), "admin-initial-password.txt");
      fs.writeFileSync(pwFile, pass + "\n", { mode: 0o600 });
      console.log(`[seed] admin generated. Password saved to ${pwFile}`);
    }
    const { salt, hash } = hashPassword(pass);
    db.prepare(`INSERT INTO users(id,email,password_hash,salt,name,role,status,created_at,email_verified,token_version)
      VALUES(?,?,?,?,?, 'admin','active',?,1,0)`)
      .run(id("adm_"), adminEmail, hash, salt, "Operations", nowIso());
    console.log(`[seed] admin account: ${adminEmail}`);
  }

  return {
    db, root, tz: TZ, appUrl: APP_URL,
    signToken, verifyToken, register, login, userFromToken,
    adminLogin, adminSecurity, adminUnlock,
    sendRegistrationCode, verifyEmail, verifyEmailCode, verifyEmailCodeFor, resendVerification, resendVerificationFor, forgotPassword, resetPassword, changePassword, deleteAccount,
    quotaFor, translate, purchase, restorePurchases, subscriptionFor,
    refundSubscription, handleBillingNotification, sendExpiryReminders,
    adminOverview, adminUsers, adminSubscriptions, adminTranslations,
    adminEmails, adminAudit, adminChangePassword,
    adminGrant, adminRevoke, adminResetQuota, adminSetStatus,
    listCities, updateCity, reorderCities,
    adminSettings, adminUpdateSettings, logAdmin,
    plans: PLANS, guestLimit: () => parseInt(getSetting("guest_limit", "5"), 10),
    dailyLimit: () => parseInt(getSetting("daily_limit", "10"), 10),
    guestIpDaily: () => parseInt(getSetting("guest_ip_daily", "10"), 10),
    close: () => db.close()
  };
}
