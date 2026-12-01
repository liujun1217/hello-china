# 后台登录暴力破解安全检查

- 日期：2026-11-26
- 目标：`POST /api/admin/login`（本机授权实例，`http://127.0.0.1:8787`）
- 方法：黑盒请求探测 + 源码审计；只发送登录请求，不触碰业务数据
- 工具：`tools/security-probe.mjs`、`server/test-security.mjs`

## 结论

检查前存在 **可持续暴力破解、账号枚举计时侧信道、无审计/告警** 三类问题；已修复并加入回归测试。当前单 IP 连续失败 8 次会锁定 15 分钟，锁定期间即使密码正确也返回 `429`，并带 `Retry-After`；未知邮箱与已知邮箱的登录耗时已对齐。

## 检查前的实测结果

| 项目 | 结果 | 风险 |
| --- | --- | --- |
| 同 IP 连续错误密码 | 前 20 次 `401`，第 21 次起 `429` | 60 秒窗口一过即可继续，**没有持久锁定** |
| 正确密码在限流期间 | `429 rate_limited` | 有短期 DoS 可能 |
| `Retry-After` | 缺失 | 客户端无法退避，体验差 |
| 账号枚举 | 已知邮箱中位 **35 ms**，未知邮箱 **1 ms** | 可判断管理员邮箱是否存在 |
| 失败审计 | 无记录、无告警 | 无法发现攻击 |
| `X-Forwarded-For` 伪造 | 仍被限流 | 通过（限流按 socket IP） |
| 分布式尝试 | 无账号级/全局限制 | 多 IP 可绕过单 IP 限流 |
| 口令存储 | scrypt + 随机 salt | 通过 |
| 管理员口令策略 | 至少 12 位 | 通过（但未强制 2FA） |

原始探测摘要：

```
[timing] existing admin email: median 35 ms
[timing] unknown email:        median  1 ms

[lockout] 25 attempts → 20 × 401, 5 × 429
[valid after burst] 429 rate_limited
```

## 已实施的修复

### 1. 持久化登录锁定（SQLite）

新增 `login_attempts` 表，按两个维度计数：

- `ip:<地址>`：**8 次失败 / 15 分钟 → 锁定 15 分钟**（`ADMIN_IP_MAX_FAILS`、`ADMIN_IP_WINDOW_SECONDS`、`ADMIN_LOCK_SECONDS`）
- `acct:<邮箱>`：**25 次失败 / 15 分钟 → 锁定 15 分钟**（`ADMIN_ACCOUNT_MAX_FAILS`），用于抵御多 IP 轮换

锁定状态写入数据库，**服务重启后仍然有效**；登录成功会清空该 IP 与账号的失败计数。锁定期间所有尝试（含正确密码）返回：

```http
HTTP/1.1 429 Too Many Requests
Retry-After: 900
{"error":"login_locked","message":"Too many attempts. Try again in 900 seconds.","retryAfter":900}
```

### 2. 消除计时侧信道

`login()` 在账号不存在时也会执行一次同样参数的 scrypt（随机 dummy salt/hash），使已知/未知邮箱耗时一致。修复后实测：

```
known:   median 34 ms
unknown: median 34 ms
```

### 3. 审计、告警与可视化

- 新增 `auth_events` 表：记录每次后台登录的邮箱、IP、成功/失败原因、时间
- 触发锁定时：写安全日志、发送 `[Hello,China] Admin login locked` 邮件给管理员（默认写入后台 Emails 发件箱）
- 后台新增 **Security** 页：24 小时失败数、当前锁定、最近 100 次登录事件、逐条 Unlock
- 解锁操作写入 Audit 日志（`unlock_login`）

### 4. 限流器改进

- 固定窗口桶增加过期清理，避免 Map 无限增长
- `429` 统一返回 `Retry-After`
- 后台登录限流阈值可通过 `ADMIN_LOGIN_RATE` 调整（默认 20 次/分钟）

### 5. 恢复路径

- 后台 Security 页可解锁单个 IP / 账号
- 命令行重置管理员密码会同时**清空所有登录锁定**：

```bash
node server/admin-password.mjs 'NewStrongPassword123'
```

## 修复后的验证

`node server/test-security.mjs`：**20 项全部通过**，包括：

- 5 次失败后第 6 次返回 `429`，`Retry-After` 与 `retryAfter` 均存在
- 锁定期间正确密码仍被拒绝
- 伪造 `X-Forwarded-For` 无法绕过
- 成功登录清空计数；连续 4 次失败不会立即锁定
- 锁定到期后计数重置，不会因一次错误立即重新锁定
- Security API 返回锁定与事件；Unlock 后恢复登录
- 锁定告警邮件、Audit 解锁记录

复测摘要：

```
[timing] existing admin email: median 34 ms
[timing] unknown email:        median 34 ms

[lockout] #1-#8 401
          #9 起 429 retry-after=900
[valid after burst] 429
[header spoof] 429
```

> 复测时还叠加了 20 次/分钟的接口限流，因此大量连续请求会先命中 `Retry-After≈58s` 的限流层；两层都会阻断攻击。

## 复现方式

```bash
# 锁定/计时/头伪造探测（会触发锁定，仅对测试实例运行）
node tools/security-probe.mjs http://127.0.0.1:8787

# 自动化回归（临时数据库、2 秒锁定，不污染正式库）
node server/test-security.mjs
```

## 残余风险与建议

1. **分布式暴力破解**：大量 IP 仍可把账号失败数推到 25 次并触发账号锁定（这是防爆破与防 DoS 的取舍）。建议叠加 WAF、设备指纹、验证码，或对管理员启用 TOTP 二次验证。
2. **锁定型 DoS**：攻击者可故意锁定管理员账号。当前通过邮件告警 + 命令行解锁缓解；如风险高，可改为“仅对未知 IP 要求验证码”而不是硬锁定。
3. **单进程内存限流**：重启会清空分钟级限流桶（持久锁定不受影响）；多实例部署需换 Redis。
4. **反代 IP**：若部署在 Nginx/Cloudflare 后，需正确配置 `TRUST_PROXY=1` 并只信任反代写入的 `X-Forwarded-For`，否则所有请求会共享同一个 IP。
5. **传输安全**：生产必须启用 HTTPS（`TLS_CERT`/`TLS_KEY` 或反代 + `FORCE_HTTPS=1`），否则口令可被链路嗅探。
6. **后台暴露面**：建议配置 `ADMIN_IP_ALLOWLIST`，把 `/admin` 限制在办公网/VPN。
7. **未实现 2FA**：强口令 + 锁定 + 告警已覆盖基础暴力破解，但上生产建议增加 TOTP/WebAuthn。
