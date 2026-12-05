# Hello,China

面向来华旅行者的中文学习 + 旅行助手 App：7 个场景 56 句常用中文、实时语音翻译、**62 座城市**景点指南（覆盖全部 34 个省级地区，含港澳台与江苏 13 市）；自带账号与额度体系、订阅解锁无限翻译，以及一套运营后台。

- **游客免登录**：可直接学习、看景点、试用实时翻译 5 次；同一 IP 每日另有上限，缓解清缓存绕过
- **登录用户**：每天免费 10 次实时翻译（按自然日重置）；订阅期间不限次数
- **订阅用户**：实时翻译无限次；三档价格 **US$3.99 / 1 天**、**US$19.90 / 7 天**、**US$59.90 / 30 天**
- **完整的账号生命周期**：邮箱验证、忘记密码 / 重置密码、修改密码、账号注销
- **支付**：StoreKit / Google Play Billing、恢复购买、退款 / 撤销回调、到期提醒
- **运营后台**：用户、订阅、翻译流水、邮件发件箱、审计日志、额度配置、补发 / 退款 / 封禁
- **安全**：强管理员密码、管理员 12 小时会话、IP 白名单、安全响应头、可选 HTTPS

![首页](docs/preview/home-en.png)

## 快速开始

需要 **Node.js 24+**（使用内置 `node:sqlite`，本项目在 Node 24.21 上验证）。

```bash
cd hello-china
npm start          # 等价于 node server/server.mjs
```

- App：<http://127.0.0.1:8787/>
- 运营后台：<http://127.0.0.1:8787/admin>
- **管理员密码**：首次启动时若未设置 `ADMIN_PASSWORD`，系统会生成随机强密码并写入 `server/data/admin-initial-password.txt`；也可以显式指定（至少 12 位）
- 数据文件：`server/data/hello-china.db`（自动创建）

```bash
# 推荐：显式设置强密码启动
ADMIN_PASSWORD='HelloChina-Demo-2026' npm start
```

无需 `npm install` 即可运行 Web + API + 后台；只有构建原生 App 时才需要安装 Capacitor。

### 配置文件（可选，推荐）

复制模板并填写，`npm start` / `npm run dev` 会自动加载 `.env`：

```powershell
Copy-Item .env.example .env
notepad .env
npm start
```

```bash
cp .env.example .env
npm start
```

- 已存在的系统环境变量优先级高于 `.env`
- `.env` 已在 `.gitignore` 中，不会被提交
- 修改后需要重启服务（环境变量只在进程启动时读取）
- **后台 Settings 只显示 AI / Apple / Google 的配置状态，不能在页面上填写密钥**；密钥不应存入业务数据库

### 环境变量

| 变量 | 说明 |
| --- | --- |
| `PORT` | 服务端口，默认 `8787` |
| `DB_PATH` | SQLite 文件路径 |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | 首次启动时的管理员账号；密码至少 12 位，未设置则随机生成并写入文件 |
| `ADMIN_IP_ALLOWLIST` | 后台 IP 白名单，逗号分隔，支持 `10.0.0.*` 通配；留空不限制 |
| `ADMIN_IP_MAX_FAILS` / `ADMIN_IP_WINDOW_SECONDS` | 单 IP 登录失败阈值与统计窗口，默认 `8` 次 / `900` 秒 |
| `ADMIN_LOCK_SECONDS` | 登录锁定时长，默认 `900` 秒 |
| `ADMIN_ACCOUNT_MAX_FAILS` | 单账号跨 IP 失败阈值，默认 `25` 次 / 15 分钟 |
| `ADMIN_LOGIN_RATE` | 后台登录每分钟请求上限，默认 `20` |
| `APP_TZ` / `APP_TZ_OFFSET` | 自然日时区，默认 `Asia/Shanghai` / `+08:00` |
| `APP_URL` | 邮件里链接使用的站点地址，例如 `https://hellochina.app` |
| `MAIL_API_URL` / `MAIL_API_KEY` / `MAIL_FROM` | Resend 兼容的邮件 API；不配置时写入发件箱并打印到控制台 |
| `AI_BASE_URL` / `AI_API_KEY` / `AI_MODEL` | OpenAI 兼容翻译接口；不配置时只用内置 56 句词库 |
| `ALLOW_MOCK_BILLING` | `0` 关闭沙盒购买，生产环境务必关闭 |
| `GUEST_IP_DAILY` | 同一 IP 每日游客翻译上限，默认 `10`（可在后台调整） |
| `CORS_ORIGINS` | 原生壳调用 API 时允许的来源，逗号分隔 |
| `WEBHOOK_SECRET` | 退款 / 撤销回调的共享密钥（`x-webhook-secret`） |
| `ALLOW_UNVERIFIED_WEBHOOKS` | `1` 时允许解析 Apple `signedPayload`（仅本地联调） |
| `APPLE_SHARED_SECRET` / `APPLE_PRODUCT_WEEK` / `APPLE_PRODUCT_MONTH` | Apple 收据校验 |
| `GOOGLE_PLAY_PACKAGE` / `GOOGLE_SERVICE_ACCOUNT_JSON` | Google Play 校验（待接入） |
| `TLS_CERT` / `TLS_KEY` | 直接启用 HTTPS 的证书路径 |
| `FORCE_HTTPS` / `TRUST_PROXY` | 反代场景强制跳转 HTTPS / 信任 `X-Forwarded-*` |

```bash
# 例：接入 AI 翻译 + 关闭沙盒支付
AI_BASE_URL=https://api.openai.com/v1 \
AI_API_KEY=sk-... AI_MODEL=gpt-4o-mini \
ALLOW_MOCK_BILLING=0 \
ADMIN_PASSWORD='change-me-now' \
npm start
```

## 账号、额度与翻译

| 身份 | 实时翻译额度 | 说明 |
| --- | --- | --- |
| 游客（未登录） | **5 次 / 设备（累计）** | 学习、景点、练习不限；设备标识存本地 |
| 登录用户 | **10 次 / 自然日** | 每天 00:00（`APP_TZ`）重置 |
| 订阅用户 | **无限** | 订阅有效期内不占用每日额度 |

- 只有**翻译成功**才扣额度；无匹配 / 网络失败不扣
- **语音翻译**：按住麦克风说话，单次最长 **30 秒**；按住时显示倒计时、进度条，剩余 5 秒变红；松开自动停止并翻译，到 30 秒自动结束
- 翻译请求走服务端 `/api/translate`，额度无法被前端绕过
- 翻译引擎：内置 56 句词库优先匹配；未命中且配置了 AI 时调用大模型；都没有则返回「没有找到合适的中文」
- 游客额度按设备 + IP 双重计数：同一 IP 每日默认最多 10 次，清缓存无法无限续用；可在后台调整
- **注册后需验证邮箱才能订阅**；验证邮件默认进入后台「Emails」发件箱，配置 `MAIL_API_URL` 后真实发送
- **忘记密码**：登录弹层 → 忘记密码 → 邮件链接 → 设置新密码；重置后旧会话立即失效
- **删除账户**：我的 → 删除账户 → 输入密码；账户匿名化、订阅取消、历史会话失效
- 修改密码同样会递增 `token_version`，旧 token 立即作废

![邮箱验证](docs/preview/verify-banner.png)
![重置密码](docs/preview/reset-password.png)

![语音翻译倒计时](docs/preview/voice-countdown.png)

![游客额度用完](docs/preview/paywall.png)

## 订阅

| 方案 | 价格 | 周期 |
| --- | --- | --- |
| 1 日体验 | **US$3.99** | 1 天 |
| 周订阅 | **US$19.90** | 7 天 |
| 月订阅 | **US$59.90** | 30 天 |

**自然日计算**：订阅从购买当天 00:00 起算，按自然日计。例：11 月 26 日购买 1 日体验，有效期为 11 月 26 日当天，**11 月 27 日 00:00 到期**；7 天方案有效期为 11 月 26 日–12 月 2 日，**12 月 3 日 00:00 到期**。到期前续订会从当前到期日顺延，不损失天数。

- 订阅入口在「我的」页，也可从翻译页额度条 / 付费墙进入
- 支付渠道：**App Store 内购**（StoreKit）与 **Google Play Billing**；Web 端默认使用沙盒支付用于本地验证
- **恢复购买**：原生端订阅弹层提供「恢复购买」，把商店收据提交到 `/api/billing/restore`，已记录的交易不会重复发放
- **退款 / 撤销**：后台可对单笔订阅直接退款；也可通过 `/api/webhooks/apple`、`/api/webhooks/google`、`/api/webhooks/billing` 接收商店通知（`x-webhook-secret`），立即收回权益
- **到期提醒**：服务启动后与每 30 分钟扫描一次，对 3 天内到期的订阅发送邮件并记录 `reminder_sent_at`；「我的」页同时显示到期横幅
- 合规提示：Apple 规定 App 内销售的数字订阅必须使用 Apple In-App Purchase，Apple Pay 仅适用于实物/线下服务；Google 同理必须走 Play Billing

![我的 · 订阅](docs/preview/account-me.png)
![订阅方案](docs/preview/subscription-plans.png)

## 运营后台

`/admin`，独立登录态（管理员角色），功能：

- **概览**：用户数、今日翻译、7 日翻译、活跃订阅、活跃订阅收入、14 日趋势、最新翻译
- **用户**：搜索、邮箱验证状态、今日用量、当前订阅、补发 7/30 天、重置当日额度、拉黑 / 解封
- **订阅**：全部订单（方案、渠道、起止、状态、金额），可对有效订阅直接退款
- **翻译流水**：用户 / 游客、原文、中文、引擎、身份
- **Cities**：热点城市排序（↑/↓）；按 8 种语言编辑城市名 / 标签 / 介绍；**城市封面实景图（后台上传 / 替换 / 移除 + 署名）**；维护景点介绍（支持新增 / 删除，删除时自动从行程移除）、**多张实景照片（App 轮播）**、推荐行程（按天编排站点）和推荐酒店（含“可接待外宾”标记）
- **Emails**：验证、重置密码、到期提醒的发件箱，可直接查看链接（未配置邮件服务时用于本地联调）
- **Audit**：补发、退款、重置额度、封禁、改设置、改管理员密码等操作留痕
- **Security**：后台登录失败统计、当前锁定（IP / 账号）、最近 100 次登录事件、一键 Unlock
- **设置**：游客额度、每日额度、每 IP 游客上限、沙盒支付开关；修改管理员密码；手动触发到期提醒
- **Integrations 状态**：只读展示 AI / Apple / Google / 邮件是否已配置；密钥请放 `.env` 或服务端环境变量

![后台概览（桌面）](docs/preview/admin-desktop.png)
![后台用户列表](docs/preview/admin-users.png)
![后台邮件发件箱](docs/preview/admin-emails.png)
![后台安全页](docs/preview/admin-security.png)
![后台城市维护](docs/preview/admin-cities.png)
![城市内容编辑](docs/preview/admin-city-editor.png)
![景点介绍维护](docs/preview/admin-city-attractions.png)
![景点照片上传](docs/preview/admin-city-photos.png)
![App 景点照片轮播](docs/preview/app-carousel.png)
![推荐行程维护](docs/preview/admin-city-itinerary.png)

> 城市内容保存在 SQLite 的 `cities` 表；首次启动从 `assets/js/data/cities.js` 导入，之后后台编辑不会被重启覆盖。App 启动时请求 `/api/cities`，静态文件仅作为离线兜底。每座城市保留 1–12 个景点；新增景点默认使用英文占位，需切换 8 种语言补全后再发布。

### 北京景点照片来源

北京三处景点（故宫、慕田峪长城、天坛）各配置 3 张 Wikimedia Commons 实景照片，已压缩为 1600px JPEG；App 图片下方显示授权信息。

| 照片 | 作者 | 授权 |
| --- | --- | --- |
| [故宫全景](https://commons.wikimedia.org/wiki/File:The_Forbidden_City_-_View_from_Coal_Hill.jpg) | Pixelflake | CC BY-SA 3.0 |
| [故宫铜龟](https://commons.wikimedia.org/wiki/File:Beijing_China_Forbidden-City-03.jpg) | CEphoto, Uwe Aranas | CC BY-SA 3.0 |
| [故宫中和殿](https://commons.wikimedia.org/wiki/File:Beijing_Forbidden_City_Hall_of_Central_Harmony_terraces-20071018-RM-143613.jpg) | Reinhold Möller (Ermell) | CC BY-SA 4.0 |
| [慕田峪长城](https://commons.wikimedia.org/wiki/File:Great_Wall_of_China_July_2006.JPG) | Velatrix | CC0 |
| [慕田峪长城](https://commons.wikimedia.org/wiki/File:Mutianyu_Great_Wall_(6222519140).jpg) | Arian Zwegers | CC BY 2.0 |
| [慕田峪长城](https://commons.wikimedia.org/wiki/File:67016-The-Great-Wall,_Mutianyu.jpg) | xiquinhosilva | CC BY 2.0 |
| [天坛祈年殿](https://commons.wikimedia.org/wiki/File:Temple_of_Heaven,_Beijing_-_February_2024.jpg) | Lloyd Tudor | CC BY-SA 4.0 |
| [天坛](https://commons.wikimedia.org/wiki/File:Temple_of_Heaven,_Beijing,_China_-_002.jpg) | Maros Mraz | CC BY-SA 3.0 |
| [天坛](https://commons.wikimedia.org/wiki/File:The_Temple_of_Heaven,_Beijing,_(50610244527).jpg) | Hugh Llewelyn | CC BY-SA 2.0 |

## 城市指南（62 座）

在原有北京、上海、西安、成都、桂林、杭州之外，已新增 40 座城市：

| 区域 | 城市 |
| --- | --- |
| 港澳台 | 香港、澳门、台北 |
| 江苏 | 南京、无锡、徐州、常州、苏州、南通、连云港、淮安、盐城、扬州、镇江、泰州、宿迁 |
| 省级代表 | 天津、石家庄、大同、呼和浩特、大连、长春、哈尔滨、黄山、厦门、景德镇、青岛、洛阳、武汉、张家界、广州、深圳、三亚、重庆、贵阳、大理、拉萨、敦煌、西宁、银川、乌鲁木齐 |

- 每座城市均有 3 个景点、2 天推荐路线、2 家可接待外宾的酒店
- 城市名、标签、介绍、景点名称与介绍均提供 8 种语言
- **47 座原有城市封面、141 个原有景点已配置实景照片**；新增丽江、昆明、长沙、泉州、平遥、张掖、福州、宁波、太原、合肥、南昌、高邮、九寨沟、峨眉山、武当山 15 座城市已使用城市/区域实景照片（每城 3 张裁切），精确景点照片可在后台逐项替换
- **62 座城市共 186 个景点**，全部可在后台排序、编辑和补充照片

### 省级覆盖情况

当前覆盖 **34 / 34** 个省级地区：23 个省、5 个自治区、4 个直辖市、2 个特别行政区均有代表城市。

运行 `node tools/check-coverage.mjs --strict` 可验证；完整覆盖矩阵见 [docs/coverage/provinces.md](docs/coverage/provinces.md)。

### 全量实景图

- 62 座城市的封面、186 个景点的数据均已写入数据/种子文件，并在服务端 seed 时应用
- **Spots 城市列表卡片直接使用对应城市封面 `heroPhoto`**，只有缺少封面时才回退 SVG 插画
- 乌鲁木齐城市封面使用**天山天池雪山湖泊**实景，替换原博物馆外观
- 北京 9 张、六座原城市封面为精选 Wikimedia Commons 图片；其余来自 Wikimedia Commons，敦煌使用 Pexels 月牙泉图片
- 全部 186 个景点均配置至少 3 张实景轮播；新增 15 座城市的 45 个景点使用同城/区域实景裁切，精确景点图待补
- 上海、西安、乌鲁木齐、深圳各三个景点为专属组图
- 少数小众景点暂无独立图片，暂用同城实景图占位；可在后台 Cities → Attractions 中逐张替换
- 图片压缩为 1600px JPEG；删除景点不会自动删除图片文件，可在后续做孤儿文件清理

![城市列表使用城市封面照片](docs/preview/spots-en.png)

![乌鲁木齐天山天池城市封面](docs/preview/urumqi-cover-page.png)

![上海景点三图轮播](docs/preview/shanghai-carousel.png)

![西安景点三图轮播](docs/preview/xian-carousel.png)

![乌鲁木齐景点三图轮播](docs/preview/urumqi-carousel.png)

![深圳景点三图轮播](docs/preview/shenzhen-carousel.png)

### 实景封面来源

原有六座城市的介绍页封面已替换为精选实景照片，可在后台 **Cities → Edit content → Basics → City cover photo** 上传、替换或移除，并维护署名。

| 城市 | 封面来源 | 作者 / 授权 |
| --- | --- | --- |
| 北京 | [Beijing CBD Skyline](https://commons.wikimedia.org/wiki/File:Beijing_CBD_Skyline_(20190104160952).jpg) | N509FZ / CC BY-SA 4.0 |
| 上海 | [Shanghai skyline from the Bund](https://commons.wikimedia.org/wiki/File:Shanghai_skyline_from_the_bund.jpg) | pxfuel / CC0 |
| 西安 | [City wall of Xi'an](https://commons.wikimedia.org/wiki/File:City_wall_of_Xi%27an_51550-Xian_(27959363326).jpg) | xiquinhosilva / CC BY 2.0 |
| 成都 | [Anshun Bridge at night](https://commons.wikimedia.org/wiki/File:Anshun_Bridge_at_night.jpg) | Travel Coffee Book / CC0 |
| 桂林 | [Li River, Yangshuo](https://commons.wikimedia.org/wiki/File:Li_River_and_mountains_in_Yangshuo_County,_Guilin2.jpg) | Huangdan2060 / CC0 |
| 杭州 | [West Lake](https://commons.wikimedia.org/wiki/File:20090524_Hangzhou_West_Lake_7531.jpg) | Jakub Hałun / CC BY-SA 3.0 |

![城市介绍页实景封面](docs/preview/city-beijing.png)

> 管理员密码至少 12 位，后台会话 12 小时失效；首次启动未设置密码时会生成随机密码并写入 `server/data/admin-initial-password.txt`。生产环境请配置 `ADMIN_IP_ALLOWLIST`、HTTPS 与强密码，并关闭沙盒支付。

### 后台登录失败？

1. 确认访问的是 **http://127.0.0.1:8787/admin**（不是旧的 8199 静态服务，也不要自行加 `https://`，除非已配置 TLS）
2. 浏览器可能自动填充了旧密码：清空密码框，手动输入；或在浏览器密码管理里删除该站点的保存密码
3. 忘记密码时用命令行重置（至少 12 位，脚本会同时注销所有后台会话）：

```bash
node server/admin-password.mjs 'NewStrongPassword123'
```

4. 如果启动时没有设置 `ADMIN_PASSWORD`，初始密码在 `server/data/admin-initial-password.txt`（该文件只在首次创建管理员时生成）
5. 如果提示 `Too many attempts` 或 `429`，说明触发了登录锁定：等 15 分钟，或在 **Security** 页解锁，或执行 `node server/admin-password.mjs '...'`（会清空所有登录锁定）

## 原生 App（iOS / Android）

Web 端已是 PWA；使用 Capacitor 打包原生应用：

```bash
npm install
npm run build:web          # 生成 www/
npx cap add ios
npx cap add android
npm run cap:sync
```

- App 名称：**Hello,China**，包名：`com.hellochina.app`（见 `capacitor.config.json`）
- 原生壳里把 `assets/js/config.js` 的 `HELLO_CHINA_API_BASE` 指向线上 API，并在服务端设置 `CORS_ORIGINS`
- 内购桥接协议、商品 ID、StoreKit / Play Billing 接入步骤、上架清单见 **[native/README.md](native/README.md)**
- iOS 工程已生成在 `ios/App`，权限、版本、图标和 `Info.plist` 已配置；Mac 上构建 IPA 的步骤见 **[docs/ios-build.md](docs/ios-build.md)**

> 本机为 Windows，无法产出已签名的 IPA；需要 macOS + Xcode、CocoaPods、Apple Developer 账号完成归档和上架。Android APK 已在本机构建并真机验证。

## 架构与目录

```
hello-china/
├─ index.html                 # App 壳（Hash 路由）
├─ manifest.webmanifest / sw.js
├─ assets/                    # 前端：样式、文案、插画、8 语数据
├─ server/
│  ├─ core.mjs                # SQLite、账号、额度、订阅、翻译、后台查询
│  ├─ server.mjs              # HTTP 服务：静态资源 + /api + /admin
│  ├─ admin-password.mjs      # 重置管理员密码（命令行）
│  ├─ test-api.mjs            # 后端端到端测试
├─ admin/                     # 运营后台（原生 JS）
├─ native/README.md           # Capacitor / IAP / 上架说明
├─ tools/                     # 截图、检查、构建、浏览器测试
├─ www/                       # Capacitor 构建产物（build:web）
└─ docs/preview/              # 截图
```

**技术要点**

- 后端零依赖：`node:http` + `node:sqlite` + `node:crypto`；JWT（HS256）+ scrypt 密码哈希
- 会话版本 `token_version`：改密码 / 重置密码 / 删除账号会立即使旧 token 失效
- 额度与订阅在服务端判定；`/api/translate` 先校验额度，翻译成功后再扣减
- 游客双重限流：设备累计 5 次 + 同 IP 每日上限；翻译接口 300 次/分钟/IP
- 订阅授予：`start = 当天 00:00`，`expires = start + N 天`；续费从当前到期日顺延
- 邮件令牌只存 SHA-256 哈希，验证 24 小时、重置 1 小时有效且单次使用
- 前端额度状态随每次翻译响应刷新；额度用尽自动切换为付费墙

## 测试

```bash
node server/test-api.mjs       # 82 项：额度、验证、重置、注销、订阅、退款、提醒、城市、照片、后台（临时数据库）
node server/test-security.mjs  # 20 项：登录锁定、计时、Retry-After、解锁、告警（临时数据库）
node tools/check-data.mjs      # 8 语数据与资源校验
node tools/check-coverage.mjs # 34 个省级地区城市覆盖率审计
node tools/shots.mjs 8787      # 全站截图 + 冒烟（需 Chrome）
ADMIN_PASSWORD='...' node tools/test-app.mjs   # 浏览器端到端（会写入当前数据库）
node tools/security-probe.mjs  # 授权探测：计时、限流、锁定、头伪造（会触发锁定）
node tools/build-web.mjs       # 生成 www/
```

`test-app.mjs` 会真实走一遍：游客 5 次 → 付费墙 → 注册 → **邮箱验证链接** → 每日额度 → 订阅 → 无限翻译 → 退出 → **忘记密码 / 重置** → 重新登录 → **删除账号** → 后台邮件与审计。请对测试实例运行，不要对生产库执行。

安全审计与复测数据见 [docs/security/admin-login-bruteforce.md](docs/security/admin-login-bruteforce.md)。

## 已知限制

- 沙盒支付默认开启（`ALLOW_MOCK_BILLING=1`），生产必须关闭；Google Play 校验目前返回 `501`，需接入 Android Publisher API
- 分布式暴力破解仍可能触发账号级锁定（防爆破与防 DoS 的取舍）；建议叠加 WAF、验证码或管理员 TOTP
- 后台登录限流是单进程内存桶，重启后分钟级计数清零；持久锁定在 SQLite 中，不受重启影响
- 管理员账号被恶意锁定时，可通过 Security 页或 `server/admin-password.mjs` 恢复
- 邮件默认只写入后台发件箱 + 控制台；生产需配置 `MAIL_API_URL`（Resend 兼容）或自行接 SMTP
- Apple 退款回调的 `signedPayload` 仅在 `ALLOW_UNVERIFIED_WEBHOOKS=1` 时解析；生产应由反向代理 / 中继验签后转发
- 游客按设备 + IP 计数，仍无法完全防止分布式刷量；高价值场景建议加设备指纹 / 验证码
- `ADMIN_IP_ALLOWLIST` 是简单的精确 / 前缀匹配，不是完整 CIDR；放在反代后需设置 `TRUST_PROXY=1`
- 所有城市封面与景点插画已替换为实景照片；无照片时仍保留 SVG 兜底
- 后台上传的景点照片保存在 `uploads/` 本地目录（已在 `.gitignore`）；备份/迁移时需同时备份 `uploads/` 与数据库，当前未接入对象存储或 CDN
- 删除景点不会自动删除已上传的图片文件，可在后续做孤儿文件清理
- 单进程 SQLite，适合早期版本；规模化需换 Postgres + Redis，并把额度判断做成原子操作
- 翻译需要联网；离线可用学习、练习、景点内容
- 无照片的景点仍保留 SVG 兜底；上传实景照片后 App 使用轮播图展示

## 后续路线

1. **支付闭环**：接入 Apple Server API v2 / Google Play Developer API，服务端验签与自动续订状态同步
2. **账号**：邮箱验证模板、登录设备管理、两步验证
3. **增长**：邀请码、试用转化漏斗、到期挽回邮件
4. **内容**：扩充城市与语言场景，接入授权照片
5. **架构**：Postgres、Redis 额度计数、多实例部署、Webhook 验签服务
