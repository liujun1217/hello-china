# Hello,China — native app (iOS / Android)

The web app is store-ready with [Capacitor](https://capacitorjs.com). This folder documents how to produce the native binaries and wire in-app purchases.

> You need macOS + Xcode (iOS) and Android Studio (Android), plus Apple Developer / Google Play Console accounts. A signed build cannot be produced on a Windows machine.

## 1. Build the web bundle

```bash
npm install
npm run build:web          # generates www/ from index.html + assets/
```

`npm run build:web` copies only the app shell and `assets/` into `www/`; the Node backend and admin console are **not** shipped inside the app.

## 2. Add the platforms

```bash
npx cap add ios
npx cap add android
npm run cap:sync
npx cap open ios           # Xcode
npx cap open android       # Android Studio
```

App identity is already set in `capacitor.config.json`:

- App name: `Hello,China`
- Bundle / application ID: `com.hellochina.app`
- Web dir: `www`

Icons and splash: generate them from `assets/img/icon-1024.png` with `npx @capacitor/assets generate`, or replace the native asset catalogs directly.

## 3. Point the app at your API

In `assets/js/config.js`, set the public origin of the backend before building:

```js
window.HELLO_CHINA_API_BASE = "https://api.hellochina.app";
```

Then add the native origins to the server's CORS allow list:

```bash
CORS_ORIGINS="capacitor://localhost,https://localhost,https://api.hellochina.app" \
PORT=8787 node server/server.mjs
```

Without this the WebView cannot call `/api/*`.

## 4. In-app purchases (required for digital subscriptions)

Three products:

| Plan | Product ID | Price | Period |
| --- | --- | --- | --- |
| 1-day trial | `com.hellochina.day` | US$3.99 | 1 day |
| Weekly | `com.hellochina.week` | US$19.90 | 7 days |
| Monthly | `com.hellochina.month` | US$59.90 | 30 days |

Create them as **auto-renewable subscriptions** in App Store Connect and **subscriptions** in Google Play Console.

### Store policy note

Apple requires digital subscriptions sold inside an iOS app to use **Apple In-App Purchase (StoreKit)**. Apple Pay is only allowed for physical goods and services. Google Play likewise requires **Google Play Billing**. The app copy says “Apple Pay / Google Play” per product brief, but the native integration must use StoreKit / Play Billing — the server verifies those receipts.

### JavaScript bridge contract

The web layer calls this global when it runs inside the native shell (see `buySubscription()` in `assets/js/app.js`):

```ts
window.HelloChinaIAP.purchase({
  plan: "day" | "week" | "month",
  productId: "com.hellochina.day" | "com.hellochina.week" | "com.hellochina.month"
}): Promise<{
  receipt?: string;        // iOS: base64 app receipt
  purchaseToken?: string;  // Android: purchase token
  transactionId?: string;  // optional
}>

window.HelloChinaIAP.restore(): Promise<Array<{
  plan: "day" | "week" | "month",
  receipt?: string,
  purchaseToken?: string
}>>
```

`restore()` should return every active subscription found by StoreKit `Transaction.currentEntitlements` / Play Billing `queryPurchasesAsync`. The app posts them to `POST /api/billing/restore`; already-recorded transactions are skipped, so calling restore repeatedly is safe.

Implement it with a small Capacitor plugin:

- **iOS** — StoreKit 2 `Product.purchase()`, then return the app receipt (or the signed transaction JWS). Finish the transaction after the server confirms.
- **Android** — Google Play Billing `launchBillingFlow()`, then return `purchaseToken` for `purchases.subscriptionsv2.get`.

The server grants the entitlement only after validation:

```bash
# Apple
APPLE_SHARED_SECRET=...
APPLE_PRODUCT_DAY=com.hellochina.day
APPLE_PRODUCT_WEEK=com.hellochina.week
APPLE_PRODUCT_MONTH=com.hellochina.month

# Google (server-side service account) — implement in server/core.mjs:verifyGoogle()
GOOGLE_PLAY_PACKAGE=com.hellochina.app
GOOGLE_SERVICE_ACCOUNT_JSON=/path/to/service-account.json
```

`server.mjs` exposes `POST /api/billing/purchase` with `{ plan, provider: "apple"|"google", receipt }`. Apple receipt checking is implemented in `server/core.mjs` (`verifyApple`); Google Play verification is a stub that returns `501 google_not_configured` until wired to the Android Publisher API. Mock billing (`provider: "mock"`) is available only when `ALLOW_MOCK_BILLING=1` (local/demo).

## 5. Natural-day subscription periods

The backend computes the period from the purchase day in `APP_TZ` (default `Asia/Shanghai`, offset `+08:00`):

- 1-day trial bought on Nov 26 is valid Nov 26 only, and expires at **Nov 27 00:00** local time.
- 7-day plan bought on Nov 26 is valid Nov 26 – Dec 2, and expires at **Dec 3 00:00** local time.
- 30-day plan bought on Nov 26 is valid Nov 26 – Dec 25, expiring Dec 26 00:00.
- Renewals stack from the current expiry day (no lost days).

## 6. Store review checklist

- [ ] Account deletion path (currently email/password accounts; add a delete endpoint before shipping)
- [ ] Restore purchases button (call the store, then `POST /api/billing/purchase` again with the restored receipt)
- [ ] Privacy policy + terms URLs in App Store Connect / Play Console
- [ ] Subscription disclosure (price, period, auto-renewal) on the paywall
- [ ] Apple / Google server credentials set; sandbox purchase tested end-to-end
- [ ] Android `INTERNET` permission (default) and iOS ATS allows your HTTPS API
- [ ] Deep links: `hellochina://` for marketing, optional
- [ ] Replace SVG illustrations with licensed photography if required by the brand
