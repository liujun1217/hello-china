/* Hello,China — HTTP server: app + API + admin console (zero dependencies). */
import "./env.mjs";
import http from "node:http";
import https from "node:https";
import fs from "node:fs";
import crypto from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createCore, AppError, localDay } from "./core.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const UPLOAD_DIR = path.join(ROOT, "uploads");
const MAX_UPLOAD_BYTES = 8 * 1024 * 1024;
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
const PORT = parseInt(process.env.PORT || "8787", 10);
const core = createCore({
  root: ROOT,
  dbPath: process.env.DB_PATH || path.join(ROOT, "server", "data", "hello-china.db"),
  allowMockBilling: process.env.ALLOW_MOCK_BILLING !== "0"
});

/* Native shells (Capacitor) call the API cross-origin; list them in CORS_ORIGINS. */
const CORS_ORIGINS = (process.env.CORS_ORIGINS || "")
  .split(",").map((s) => s.trim()).filter(Boolean);
const ADMIN_LOGIN_RATE = parseInt(process.env.ADMIN_LOGIN_RATE || "20", 10);

function applyCors(req, res) {
  const origin = req.headers.origin;
  if (!origin) return false;
  if (CORS_ORIGINS.includes("*") || CORS_ORIGINS.includes(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Device-Id");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, PATCH, DELETE, OPTIONS");
    res.setHeader("Access-Control-Max-Age", "86400");
    return true;
  }
  return false;
}

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

/* ------------------------------------------------------------ helpers */
function json(res, status, body) {
  const data = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(data),
    "Cache-Control": "no-store"
  });
  res.end(data);
}

function readBody(req, limit = 64 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) { reject(new AppError(413, "payload_too_large")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => {
      if (!chunks.length) return resolve({});
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); }
      catch { reject(new AppError(400, "invalid_json")); }
    });
    req.on("error", reject);
  });
}

function readRaw(req, limit) {
  return new Promise((resolve, reject) => {
    const declared = Number(req.headers["content-length"] || 0);
    if (declared > limit) return reject(new AppError(413, "file_too_large"));
    let size = 0;
    const chunks = [];
    req.on("data", (c) => {
      size += c.length;
      if (size > limit) { reject(new AppError(413, "file_too_large")); req.destroy(); return; }
      chunks.push(c);
    });
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function detectImage(buf) {
  if (!buf || !buf.length) return null;
  if (buf.length >= 3 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return "jpg";
  if (buf.length >= 8 && buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return "png";
  if (buf.length >= 12 && buf.slice(0, 4).toString("ascii") === "RIFF" &&
      buf.slice(8, 12).toString("ascii") === "WEBP") return "webp";
  return null;
}

function bearer(req) {
  const h = req.headers.authorization || "";
  return h.startsWith("Bearer ") ? h.slice(7) : "";
}

function deviceId(req) {
  const raw = String(req.headers["x-device-id"] || "").trim();
  return /^[A-Za-z0-9_-]{6,80}$/.test(raw) ? raw : "";
}

function clientIp(req) {
  if (process.env.TRUST_PROXY === "1") {
    const fwd = req.headers["x-forwarded-for"];
    if (fwd) return String(fwd).split(",")[0].trim();
  }
  return req.socket.remoteAddress || "";
}

const ADMIN_IP_ALLOWLIST = (process.env.ADMIN_IP_ALLOWLIST || "")
  .split(",").map((s) => s.trim()).filter(Boolean);

function adminIpAllowed(req) {
  if (!ADMIN_IP_ALLOWLIST.length) return true;
  const ip = clientIp(req);
  return ADMIN_IP_ALLOWLIST.some((rule) =>
    rule === "*" || ip === rule || (rule.endsWith("*") && ip.startsWith(rule.slice(0, -1))));
}

/* simple in-memory rate limit (first line; persistent login locks are in core) */
const buckets = new Map();
function checkRate(key, max, windowMs = 60000) {
  const now = Date.now();
  let b = buckets.get(key);
  if (!b || b.reset <= now) {
    if (buckets.size > 5000) {
      for (const [k, v] of buckets) if (v.reset <= now) buckets.delete(k);
    }
    b = { count: 0, reset: now + windowMs };
    buckets.set(key, b);
  }
  b.count++;
  if (b.count <= max) return { allowed: true, retryAfter: 0 };
  return { allowed: false, retryAfter: Math.max(1, Math.ceil((b.reset - now) / 1000)) };
}

/* ------------------------------------------------------------ static */
const PUBLIC_ROOTS = ["assets", "docs", "admin", "uploads"];
function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === "/" || rel === "") rel = "/index.html";
  if (rel === "/admin" || rel === "/admin/") rel = "/admin/index.html";
  if (rel.includes("\0")) return false;

  const clean = path.posix.normalize(rel).replace(/^\/+/, "");
  if (clean.startsWith("..")) return false;
  const top = clean.split("/")[0];
  const allowedTop = PUBLIC_ROOTS.includes(top) ||
    ["index.html", "manifest.webmanifest", "sw.js"].includes(clean);
  if (!allowedTop) return false;

  const full = path.join(ROOT, clean);
  if (!full.startsWith(ROOT)) return false;
  if (!fs.existsSync(full) || !fs.statSync(full).isFile()) return false;

  const ext = path.extname(full).toLowerCase();
  const type = MIME[ext] || "application/octet-stream";
  const isHtml = ext === ".html";
  const isAdminAsset = clean.startsWith("admin/");
  const isUpload = clean.startsWith("uploads/");
  res.writeHead(200, {
    "Content-Type": type,
    "Cache-Control": isHtml || clean === "sw.js" || isAdminAsset
      ? "no-store"
      : isUpload ? "public, max-age=31536000, immutable" : "public, max-age=3600"
  });
  fs.createReadStream(full).pipe(res);
  return true;
}

/* ------------------------------------------------------------ auth helpers */
function currentUser(req) {
  return core.userFromToken(bearer(req));
}

/* optional auth: a present-but-invalid token is an error, not a guest */
function optionalUser(req) {
  const token = bearer(req);
  if (!token) return null;
  const user = core.userFromToken(token);
  if (!user) throw new AppError(401, "session_invalid");
  return user;
}

function requireUser(req) {
  const user = currentUser(req);
  if (!user) throw new AppError(401, "login_required");
  return user;
}

function requireAdmin(req) {
  const user = currentUser(req);
  if (!user || user.role !== "admin") throw new AppError(401, "admin_required");
  return user;
}

/* ------------------------------------------------------------ routes */
async function handleApi(req, res, url) {
  const p = url.pathname;
  const method = req.method;

  if (p === "/api/health" && method === "GET") {
    return json(res, 200, { ok: true, name: "Hello,China", time: new Date().toISOString(), tz: core.tz });
  }

  if (p === "/api/config" && method === "GET") {
    return json(res, 200, {
      name: "Hello,China",
      plans: core.plans,
      guestLimit: core.guestLimit(),
      dailyLimit: core.dailyLimit(),
      timezone: core.tz,
      mockBilling: core.adminSettings().mockBilling
    });
  }

  /* ---------- auth ---------- */
  if (p === "/api/auth/send-code" && method === "POST") {
    if (!checkRate("send-code:" + req.socket.remoteAddress, 10).allowed) throw new AppError(429, "rate_limited");
    const body = await readBody(req, 4 * 1024);
    return json(res, 200, await core.sendRegistrationCode(body.email));
  }

  if (p === "/api/auth/register" && method === "POST") {
    if (!checkRate("reg:" + req.socket.remoteAddress, 20).allowed) throw new AppError(429, "rate_limited");
    const body = await readBody(req);
    return json(res, 201, core.register(body));
  }

  if (p === "/api/auth/login" && method === "POST") {
    if (!checkRate("login:" + req.socket.remoteAddress, 30).allowed) throw new AppError(429, "rate_limited");
    const body = await readBody(req);
    const result = core.login(body);
    if (result.user.role === "admin") {
      // Admin tokens work for both consoles, but the admin UI expects role=admin.
      return json(res, 200, result);
    }
    return json(res, 200, result);
  }

  if (p === "/api/auth/verify" && method === "POST") {
    const body = await readBody(req, 4 * 1024);
    return json(res, 200, { user: core.verifyEmail(body.token) });
  }

  if (p === "/api/auth/verify-code" && method === "POST") {
    if (!checkRate("verify-code:" + req.socket.remoteAddress, 20).allowed) throw new AppError(429, "rate_limited");
    const body = await readBody(req, 4 * 1024);
    const user = optionalUser(req);
    return json(res, 200, user ? core.verifyEmailCode(user, body.code) : core.verifyEmailCodeFor(body.email, body.code));
  }

  if (p === "/api/auth/resend" && method === "POST") {
    const user = optionalUser(req);
    const body = await readBody(req, 4 * 1024);
    if (user) {
      if (!checkRate("resend:" + user.id, 5).allowed) throw new AppError(429, "rate_limited");
      return json(res, 200, await core.resendVerification(user));
    }
    if (!checkRate("resend:" + req.socket.remoteAddress, 10).allowed) throw new AppError(429, "rate_limited");
    return json(res, 200, await core.resendVerificationFor(body.email));
  }

  if (p === "/api/auth/forgot" && method === "POST") {
    const body = await readBody(req, 4 * 1024);
    return json(res, 200, await core.forgotPassword(body.email));
  }

  if (p === "/api/auth/reset" && method === "POST") {
    const body = await readBody(req, 4 * 1024);
    return json(res, 200, core.resetPassword(body.token, body.password));
  }

  if (p === "/api/auth/change-password" && method === "POST") {
    const user = requireUser(req);
    const body = await readBody(req, 4 * 1024);
    return json(res, 200, core.changePassword(user, body.current, body.newPassword));
  }

  if (p === "/api/account" && method === "DELETE") {
    const user = requireUser(req);
    const body = await readBody(req, 4 * 1024);
    try {
      return json(res, 200, core.deleteAccount(user, body.password));
    } catch (e) {
      console.error("[delete-account]", e && (e.stack || e.message || e));
      throw e;
    }
  }

  if (p === "/api/cities" && method === "GET") {
    return json(res, 200, { cities: core.listCities() });
  }

  if (p === "/api/me" && method === "GET") {
    const user = requireUser(req);
    return json(res, 200, {
      user,
      quota: core.quotaFor(user, ""),
      subscription: core.subscriptionFor(user.id),
      plans: core.plans
    });
  }

  if (p === "/api/quota" && method === "GET") {
    const user = optionalUser(req);
    return json(res, 200, { quota: core.quotaFor(user, deviceId(req), clientIp(req)) });
  }

  if (p === "/api/subscription" && method === "GET") {
    const user = requireUser(req);
    return json(res, 200, { subscription: core.subscriptionFor(user.id), plans: core.plans });
  }

  /* ---------- translation ---------- */
  if (p === "/api/translate" && method === "POST") {
    if (!checkRate("tr:" + req.socket.remoteAddress, 300).allowed) throw new AppError(429, "rate_limited");
    const user = optionalUser(req);
    const body = await readBody(req, 8 * 1024);
    const result = await core.translate({
      text: body.text, lang: body.lang, direction: body.direction, user, deviceId: deviceId(req), ip: clientIp(req)
    });
    return json(res, 200, result);
  }

  /* ---------- billing ---------- */
  if (p === "/api/billing/purchase" && method === "POST") {
    if (!checkRate("buy:" + req.socket.remoteAddress, 20).allowed) throw new AppError(429, "rate_limited");
    const user = requireUser(req);
    const body = await readBody(req, 32 * 1024);
    const sub = await core.purchase({
      user, plan: body.plan, provider: body.provider, receipt: body.receipt,
      transactionId: body.transactionId, jws: body.jws
    });
    return json(res, 200, { subscription: sub, quota: core.quotaFor(user, "") });
  }

  if (p === "/api/billing/restore" && method === "POST") {
    const user = requireUser(req);
    const body = await readBody(req, 128 * 1024);
    const sub = await core.restorePurchases({ user, provider: body.provider, receipts: body.receipts });
    return json(res, 200, { subscription: sub, quota: core.quotaFor(user, "") });
  }

  /* ---------- billing webhooks (refunds / revocations) ---------- */
  if (p.startsWith("/api/webhooks/") && method === "POST") {
    const secret = process.env.WEBHOOK_SECRET || "";
    if (!secret) throw new AppError(501, "webhook_not_configured");
    if (req.headers["x-webhook-secret"] !== secret) throw new AppError(401, "invalid_webhook_secret");
    const body = await readBody(req, 256 * 1024);
    const provider = p.split("/").pop();
    let type = body.type || "";
    let transactionId = body.transactionId || "";
    let subscriptionId = body.subscriptionId || "";

    if (provider === "apple") {
      type = type || String(body.notificationType || "").toLowerCase();
      if (body.data && body.data.transactionId) transactionId = body.data.transactionId;
      if (!transactionId && body.signedPayload && process.env.ALLOW_UNVERIFIED_WEBHOOKS === "1") {
        try {
          const payload = JSON.parse(Buffer.from(body.signedPayload.split(".")[1], "base64url").toString("utf8"));
          type = type || String(payload.notificationType || "").toLowerCase();
          transactionId = payload.data?.transactionId || transactionId;
        } catch { /* ignore */ }
      }
    } else if (provider === "google") {
      try {
        const data = body.message && body.message.data
          ? JSON.parse(Buffer.from(body.message.data, "base64").toString("utf8")) : body;
        const note = data.subscriptionNotification || {};
        if (note.notificationType === 12 || note.notificationType === 13) type = "revoke";
        transactionId = note.purchaseToken || data.purchaseToken || transactionId;
      } catch { /* ignore */ }
    }
    const result = core.handleBillingNotification({ provider, transactionId, subscriptionId, type });
    return json(res, 200, result);
  }

  /* ---------- admin ---------- */
  if (p === "/api/admin/login" && method === "POST") {
    const rl = checkRate("adm:" + req.socket.remoteAddress, ADMIN_LOGIN_RATE);
    if (!rl.allowed) {
      console.warn("[admin-login] rate limited", { ip: clientIp(req), retryAfter: rl.retryAfter });
      throw new AppError(429, "rate_limited", "Too many requests. Try again shortly.", { retryAfter: rl.retryAfter });
    }
    if (!adminIpAllowed(req)) throw new AppError(403, "admin_ip_denied");
    const body = await readBody(req);
    const result = core.adminLogin({ email: body.email, password: body.password, ip: clientIp(req) });
    return json(res, 200, result);
  }

  if (p.startsWith("/api/admin/")) {
    if (!adminIpAllowed(req)) throw new AppError(403, "admin_ip_denied");
    const admin = requireAdmin(req);

    if (p === "/api/admin/overview" && method === "GET") {
      return json(res, 200, { overview: core.adminOverview(), settings: core.adminSettings() });
    }
    if (p === "/api/admin/users" && method === "GET") {
      return json(res, 200, { users: core.adminUsers(url.searchParams.get("q") || "") });
    }
    if (p === "/api/admin/cities" && method === "GET") {
      return json(res, 200, { cities: core.listCities() });
    }
    if (p === "/api/admin/cities/reorder" && method === "POST") {
      const body = await readBody(req);
      return json(res, 200, { cities: core.reorderCities({ ids: body.ids, adminId: admin.id }) });
    }
    if (p.startsWith("/api/admin/cities/") && method === "PUT") {
      const cityId = decodeURIComponent(p.slice("/api/admin/cities/".length));
      if (!cityId || cityId.includes("/")) throw new AppError(400, "invalid_city");
      const body = await readBody(req);
      const city = core.updateCity({
        id: cityId, zh: body.zh, name: body.name, tag: body.tag, intro: body.intro,
        heroPhoto: body.heroPhoto, heroPhotoCredit: body.heroPhotoCredit,
        attractions: body.attractions, route: body.route, hotels: body.hotels,
        foods: body.foods,
        adminId: admin.id
      });
      return json(res, 200, { city });
    }
    if (p === "/api/admin/uploads" && method === "POST") {
      if (!checkRate("upload:" + req.socket.remoteAddress, 60).allowed) {
        throw new AppError(429, "rate_limited");
      }
      const raw = await readRaw(req, MAX_UPLOAD_BYTES);
      const ext = detectImage(raw);
      if (!ext) throw new AppError(400, "invalid_image");
      const name = "img_" + crypto.randomBytes(9).toString("hex") + "." + ext;
      fs.writeFileSync(path.join(UPLOAD_DIR, name), raw);
      return json(res, 201, { url: "/uploads/" + name, bytes: raw.length });
    }
    if (p === "/api/admin/subscriptions" && method === "GET") {
      return json(res, 200, { subscriptions: core.adminSubscriptions() });
    }
    if (p === "/api/admin/translations" && method === "GET") {
      return json(res, 200, { translations: core.adminTranslations(parseInt(url.searchParams.get("limit") || "100", 10)) });
    }
    if (p === "/api/admin/settings" && method === "GET") {
      return json(res, 200, { settings: core.adminSettings() });
    }
    if (p === "/api/admin/settings" && method === "PUT") {
      const body = await readBody(req);
      return json(res, 200, { settings: core.adminUpdateSettings(body, admin.id) });
    }
    if (p === "/api/admin/grant" && method === "POST") {
      const body = await readBody(req);
      return json(res, 200, { subscription: core.adminGrant({ ...body, adminId: admin.id }) });
    }
    if (p === "/api/admin/revoke" && method === "POST") {
      const body = await readBody(req);
      core.adminRevoke({ userId: body.userId, adminId: admin.id });
      return json(res, 200, { ok: true });
    }
    if (p === "/api/admin/reset-quota" && method === "POST") {
      const body = await readBody(req);
      core.adminResetQuota({ userId: body.userId, adminId: admin.id });
      return json(res, 200, { ok: true });
    }
    if (p === "/api/admin/status" && method === "POST") {
      const body = await readBody(req);
      core.adminSetStatus({ userId: body.userId, status: body.status, adminId: admin.id });
      return json(res, 200, { ok: true });
    }
    if (p === "/api/admin/password" && method === "POST") {
      const body = await readBody(req);
      const out = core.adminChangePassword(admin, body.current, body.newPassword);
      return json(res, 200, out);
    }
    if (p === "/api/admin/emails" && method === "GET") {
      return json(res, 200, { emails: core.adminEmails(80) });
    }
    if (p === "/api/admin/reminders/run" && method === "POST") {
      const sent = await core.sendExpiryReminders();
      return json(res, 200, { sent });
    }
    if (p === "/api/admin/audit" && method === "GET") {
      return json(res, 200, { audit: core.adminAudit(150) });
    }
    if (p === "/api/admin/security" && method === "GET") {
      return json(res, 200, core.adminSecurity());
    }
    if (p === "/api/admin/security/unlock" && method === "POST") {
      const body = await readBody(req);
      return json(res, 200, core.adminUnlock({ key: body.key, adminId: admin.id }));
    }
    if (p === "/api/admin/refund" && method === "POST") {
      const body = await readBody(req);
      return json(res, 200, {
        subscription: core.refundSubscription({
          subscriptionId: body.subscriptionId, transactionId: body.transactionId,
          adminId: admin.id, reason: body.reason
        })
      });
    }
  }

  throw new AppError(404, "not_found");
}

/* ------------------------------------------------------------ server */
async function handleRequest(req, res) {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "no-referrer");
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  if (req.socket.encrypted || req.headers["x-forwarded-proto"] === "https") {
    res.setHeader("Strict-Transport-Security", "max-age=31536000; includeSubDomains");
  }

  if (process.env.FORCE_HTTPS === "1") {
    const proto = req.headers["x-forwarded-proto"] || (req.socket.encrypted ? "https" : "http");
    if (proto !== "https" && req.headers.host) {
      res.writeHead(301, { Location: "https://" + req.headers.host + req.url });
      res.end();
      return;
    }
  }

  const corsOk = applyCors(req, res);
  try {
    if (req.method === "OPTIONS") {
      res.writeHead(corsOk ? 204 : 403);
      res.end();
      return;
    }
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    if (url.pathname === "/admin" || url.pathname.startsWith("/admin/")) {
      console.log("[admin-page]", req.method, url.pathname, clientIp(req));
      if (!adminIpAllowed(req)) {
        res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Admin access denied");
        return;
      }
      // Relative assets must resolve under /admin/, otherwise ./admin.js becomes /admin.js.
      if (url.pathname === "/admin") {
        res.writeHead(301, { Location: "/admin/" + (url.search || "") });
        res.end();
        return;
      }
    }
    if (req.method !== "GET" && req.method !== "HEAD") {
      throw new AppError(405, "method_not_allowed");
    }
    if (serveStatic(req, res, url.pathname)) return;
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  } catch (err) {
    if (res.headersSent) { res.end(); return; }
    if (err instanceof AppError) {
      if (err.extra && err.extra.retryAfter) res.setHeader("Retry-After", String(err.extra.retryAfter));
      return json(res, err.status, {
        error: err.code, message: err.message,
        retryAfter: err.extra ? err.extra.retryAfter : undefined,
        quota: err.extra ? err.extra.quota : undefined
      });
    }
    console.error(err);
    json(res, 500, { error: "server_error", message: "Unexpected server error" });
  }
}

const tlsCert = process.env.TLS_CERT || "";
const tlsKey = process.env.TLS_KEY || "";
const server = tlsCert && tlsKey
  ? https.createServer({ cert: fs.readFileSync(tlsCert), key: fs.readFileSync(tlsKey) }, handleRequest)
  : http.createServer(handleRequest);

server.listen(PORT, process.env.HOST || "127.0.0.1", () => {
  const scheme = tlsCert && tlsKey ? "https" : "http";
  console.log(`Hello,China listening on ${scheme}://127.0.0.1:${PORT}`);
  console.log(`  app   ${scheme}://127.0.0.1:${PORT}/`);
  console.log(`  admin ${scheme}://127.0.0.1:${PORT}/admin`);
  console.log(`  today (${core.tz}) = ${localDay()}`);
  const reminder = setTimeout(() => {
    core.sendExpiryReminders().then((n) => { if (n) console.log(`[reminder] sent ${n}`); }).catch(() => {});
  }, 5000);
  if (reminder.unref) reminder.unref();
  const timer = setInterval(() => {
    core.sendExpiryReminders().catch(() => {});
  }, 30 * 60 * 1000);
  if (timer.unref) timer.unref();
});
