/* Reset the operations admin password.
   Usage: node server/admin-password.mjs 'NewStrongPassword123' */
import { DatabaseSync } from "node:sqlite";
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const password = process.argv[2] || "";
if (password.length < 12) {
  console.error("Usage: node server/admin-password.mjs '<new password, at least 12 characters>'");
  process.exit(1);
}

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dbPath = process.env.DB_PATH || path.join(ROOT, "server", "data", "hello-china.db");
if (!fs.existsSync(dbPath)) {
  console.error("Database not found:", dbPath);
  process.exit(1);
}

const db = new DatabaseSync(dbPath);
const admin = db.prepare("SELECT id, email FROM users WHERE role = 'admin' LIMIT 1").get();
if (!admin) {
  console.error("No admin account found in", dbPath);
  process.exit(1);
}

const salt = crypto.randomBytes(16).toString("hex");
const hash = crypto.scryptSync(password, salt, 64).toString("hex");
db.prepare("UPDATE users SET password_hash = ?, salt = ?, token_version = token_version + 1 WHERE id = ?")
  .run(hash, salt, admin.id);
try {
  db.prepare("DELETE FROM login_attempts").run();
} catch { /* table may not exist on very old databases */ }
try {
  db.prepare("INSERT INTO auth_events(kind,email,ip,success,reason,created_at) VALUES('admin_password_reset',?,NULL,1,'cli',?)")
    .run(admin.email, new Date().toISOString());
} catch { /* optional */ }
db.close();
console.log("Admin password updated for", admin.email);
console.log("Login locks cleared. Existing admin sessions have been signed out.");
