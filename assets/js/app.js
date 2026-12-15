/* 中国行 · China Travel — app logic (vanilla JS, no build step) */
(function () {
  "use strict";

  var UI = window.HELLO_CHINA_UI;
  var DATA = window.HELLO_CHINA_DATA;
  var CITY_DATA = window.HELLO_CHINA_CITIES || { cities: [] };
  var ART = window.HELLO_CHINA_ART || null;
  var STORE_KEY = "hello-china.v1";
  var LANGS = UI.langs;
  var SCENES = DATA.scenes;
  var CITIES = CITY_DATA.cities;
  var FOODS = window.HELLO_CHINA_CITY_FOODS || {};
  var CITY_MAP = {"beijing":[116.4074,39.9042],"shanghai":[121.4737,31.2304],"xian":[108.9398,34.3416],"chengdu":[104.0665,30.5728],"guilin":[110.29,25.2736],"hangzhou":[120.1551,30.2741],"hong-kong":[114.1694,22.3193],"macau":[113.5439,22.1987],"taipei":[121.5654,25.033],"nanjing":[118.7969,32.0603],"wuxi":[120.3119,31.4912],"xuzhou":[117.1848,34.2618],"changzhou":[119.9741,31.8112],"suzhou":[120.5853,31.2989],"nantong":[120.8943,31.9802],"lianyungang":[119.2216,34.5967],"huaian":[119.0153,33.6104],"yancheng":[120.16,33.3477],"yangzhou":[119.4129,32.3942],"zhenjiang":[119.425,32.1878],"taizhou-js":[119.9229,32.4555],"suqian":[118.2752,33.9631],"tianjin":[117.2008,39.0842],"shijiazhuang":[114.5149,38.0428],"datong":[113.3001,40.0768],"hohhot":[111.7492,40.8426],"dalian":[121.6147,38.914],"changchun":[125.3235,43.8171],"harbin":[126.5349,45.8038],"huangshan":[118.337,29.7147],"xiamen":[118.0894,24.4798],"jingdezhen":[117.1784,29.2687],"qingdao":[120.3826,36.0671],"luoyang":[112.454,34.6197],"wuhan":[114.3055,30.5928],"zhangjiajie":[110.4792,29.1171],"guangzhou":[113.2644,23.1291],"sanya":[109.5119,18.2528],"chongqing":[106.5516,29.563],"guiyang":[106.6302,26.647],"dali":[100.2676,25.6065],"lhasa":[91.1409,29.6456],"dunhuang":[94.6619,40.1421],"xining":[101.7782,36.6171],"yinchuan":[106.2309,38.4872],"urumqi":[87.6168,43.8256],"shenzhen":[114.0579,22.5431],"lijiang":[100.233,26.872],"kunming":[102.832,24.880],"changsha":[112.938,28.228],"quanzhou":[118.676,24.874],"pingyao":[112.176,37.189],"zhangye":[100.450,38.925],"fuzhou":[119.2965,26.0745],"ningbo":[121.5503,29.8746],"taiyuan":[112.5489,37.8706],"hefei":[117.2272,31.8206],"nanchang":[115.8582,28.6820],"gaoyou":[119.4431,32.7853],"jiuzhaigou":[103.9186,33.2520],"emeishan":[103.4844,29.6013],"wudangshan":[111.0045,32.4000]};
  var MAP_MAJOR = { beijing: 1, shanghai: 1, chengdu: 1, urumqi: 1, lhasa: 1, harbin: 1 };
  var ALL = [];
  SCENES.forEach(function (s) {
    s.phrases.forEach(function (p) { p.sceneId = s.id; ALL.push(p); });
  });

  var SPEECH_LANG = {
    en: "en-US", es: "es-ES", ja: "ja-JP", ko: "ko-KR",
    fr: "fr-FR", de: "de-DE", ru: "ru-RU", ar: "ar-SA"
  };

  var IAP_PRODUCT_IDS = {
    day: "com.hellochina.app.pass.day1.v2",
    week: "com.hellochina.app.pass.day7.v2",
    month: "com.hellochina.app.pass.day30.v2"
  };

  function iapBridge() {
    if (window.HelloChinaIAP) return window.HelloChinaIAP;
    if (window.Capacitor && window.Capacitor.Plugins) return window.Capacitor.Plugins.HelloChinaIAP || null;
    return null;
  }

  /* ---------------------------------------------------------- utils */
  function $(sel, root) { return (root || document).querySelector(sel); }

  function esc(v) {
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function mediaURL(path, size) {
    if (!path) return "";
    if (/^(https?:)?\/\//i.test(path) || path.indexOf("data:") === 0) return path;
    var base = window.HELLO_CHINA_API_BASE || "";
    if (size && path.indexOf("/uploads/") === 0 && !/\.svg$/i.test(path)) {
      var variant = path.replace(/^\/uploads\//, "/uploads/opt/").replace(/\.[^.\/]+$/, "") +
        "-" + size + ".webp";
      return base.replace(/\/+$/, "") + variant;
    }
    return base.replace(/\/+$/, "") + (path.charAt(0) === "/" ? path : "/" + path);
  }

  function mediaSrcSet(path) {
    if (!path || /^(https?:)?\/\//i.test(path) || path.indexOf("data:") === 0 || /\.svg$/i.test(path)) return "";
    var base = (window.HELLO_CHINA_API_BASE || "").replace(/\/+$/, "");
    var stem = path.replace(/^\/uploads\//, "/uploads/opt/").replace(/\.[^.\/]+$/, "");
    return base + stem + "-480.webp 480w, " + base + stem + "-800.webp 800w";
  }

  function imageFallback(img) {
    if (!img || !img.dataset || !img.dataset.original) return;
    if (img.dataset.fallbackDone) return;
    img.dataset.fallbackDone = "1";
    img.src = img.dataset.original;
  }
  document.addEventListener("error", function (e) {
    if (e.target && e.target.tagName === "IMG") imageFallback(e.target);
  }, true);

  function t(key, vars) {
    var pack = UI.strings[state.lang] || UI.strings.en;
    var s = pack[key] != null ? pack[key] : (UI.strings.en[key] != null ? UI.strings.en[key] : key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split("{" + k + "}").join(vars[k]);
      });
    }
    return s;
  }

  function normalize(s) {
    return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[\u064B-\u0652\u0670]/g, "").toLowerCase();
  }

  function shuffle(a) {
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function daysBetween(a, b) {
    var pa = new Date(a + "T12:00:00"), pb = new Date(b + "T12:00:00");
    return Math.round((pb - pa) / 86400000);
  }

  function sceneById(id) {
    for (var i = 0; i < SCENES.length; i++) if (SCENES[i].id === id) return SCENES[i];
    return null;
  }
  function phraseById(id) {
    for (var i = 0; i < ALL.length; i++) if (ALL[i].id === id) return ALL[i];
    return null;
  }
  function langMeta(code) {
    for (var i = 0; i < LANGS.length; i++) if (LANGS[i].code === code) return LANGS[i];
    return LANGS[0];
  }

  function cityById(id) {
    for (var i = 0; i < CITIES.length; i++) if (CITIES[i].id === id) return CITIES[i];
    return null;
  }

  function art(kind, palette) {
    return ART ? ART.svg(kind, palette) : "";
  }

  function fmtHours(h) {
    var n = Math.round(h * 10) / 10;
    return String(n).replace(/\.0$/, "");
  }

  function routeDayHours(stops) {
    var sum = 0;
    stops.forEach(function (s) { sum += s.hours || 0; });
    return sum + Math.max(0, stops.length - 1) * 0.5;
  }

  /* ---------------------------------------------------------- state */
  var defaults = {
    lang: "en",
    theme: "auto",
    pinyin: true,
    slow: false,
    mastered: {},
    streak: { count: 0, last: "" },
    history: []
  };

  var saved = {};
  try { saved = JSON.parse(localStorage.getItem(STORE_KEY) || "{}") || {}; } catch (e) { saved = {}; }

  var state = Object.assign({}, defaults, saved, {
    route: { name: "home", id: null },
    query: "",
    practiceScope: "all",
    session: null,
    tr: { status: "idle", text: "", interim: "", result: null, errorKey: "", direction: "toZh" },
    api: { online: true, config: null, quota: null, user: null, subscription: null, loading: true },
    iapProducts: {},
    iapLoading: false,
    iapError: "",
    authMode: "login",
    pendingVerifyEmail: "",
    subPlan: "day",
    resetToken: ""
  });
  state.mastered = Object.assign({}, saved.mastered || {});
  state.streak = Object.assign({}, defaults.streak, saved.streak || {});
  state.history = Array.isArray(saved.history) ? saved.history.slice(0, 12) : [];
  if (!UI.strings[state.lang]) state.lang = "en";
  if (saved.theme == null) {
    state.theme = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  }

  function save() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        lang: state.lang, theme: state.theme, pinyin: state.pinyin,
        slow: state.slow, mastered: state.mastered, streak: state.streak,
        history: state.history
      }));
    } catch (e) { /* storage may be unavailable */ }
  }

  /* ---------------------------------------------------------- api / session */
  var TOKEN_KEY = "hello-china.token";
  var DEVICE_KEY = "hello-china.device";

  function getToken() {
    try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; }
  }
  function setToken(token) {
    try { localStorage.setItem(TOKEN_KEY, token); } catch (e) { /* ignore */ }
  }
  function clearToken() {
    try { localStorage.removeItem(TOKEN_KEY); } catch (e) { /* ignore */ }
  }
  function deviceId() {
    var d = "";
    try { d = localStorage.getItem(DEVICE_KEY) || ""; } catch (e) { /* ignore */ }
    if (!d) {
      var rand = (crypto && crypto.randomUUID) ? crypto.randomUUID().replace(/-/g, "") : String(Math.random()).slice(2) + Date.now();
      d = "dev_" + rand.slice(0, 24);
      try { localStorage.setItem(DEVICE_KEY, d); } catch (e) { /* ignore */ }
    }
    return d;
  }

  async function api(pathname, opts) {
    opts = opts || {};
    var base = (window.HELLO_CHINA_API_BASE || "").replace(/\/+$/, "");
    var headers = { "Content-Type": "application/json", "x-device-id": deviceId() };
    var token = getToken();
    if (token) headers.Authorization = "Bearer " + token;
    var res;
    try {
      res = await fetch(base + pathname, {
        method: opts.method || "GET",
        headers: headers,
        cache: "no-store",
        body: opts.body ? JSON.stringify(opts.body) : undefined
      });
      state.api.online = true;
    } catch (e) {
      state.api.online = false;
      var offline = new Error("offline");
      offline.code = "offline";
      throw offline;
    }
    var data = {};
    try { data = await res.json(); } catch (e) { /* empty */ }
    if (!res.ok) {
      var err = new Error(data.error || "http_error");
      err.code = data.error || "http_error";
      err.status = res.status;
      err.quota = data.quota || null;
      if (res.status === 401 && token) clearToken();
      throw err;
    }
    return data;
  }

  async function refreshAccount() {
    if (!getToken()) {
      try {
        var q = await api("/api/quota");
        state.api.quota = q.quota;
        state.api.user = null;
        state.api.subscription = null;
      } catch (e) { state.api.online = false; }
      return;
    }
    try {
      var me = await api("/api/me");
      state.api.user = me.user;
      state.api.quota = me.quota;
      state.api.subscription = me.subscription;
    } catch (e) {
      if (e.status === 401) {
        clearToken();
        state.api.user = null;
        state.api.subscription = null;
        try {
          var g = await api("/api/quota");
          state.api.quota = g.quota;
        } catch (e2) { state.api.online = false; }
      } else {
        state.api.online = false;
      }
    }
  }

  async function refreshSession() {
    state.api.loading = true;
    try {
      state.api.config = await api("/api/config");
      await refreshAccount();
    } catch (e) {
      state.api.online = false;
    }
    state.api.loading = false;
  }

  function isMastered(id) { return !!state.mastered[id]; }

  function masteredIn(scene) {
    var n = 0;
    scene.phrases.forEach(function (p) { if (isMastered(p.id)) n++; });
    return n;
  }

  function totalMastered() {
    var n = 0;
    for (var k in state.mastered) if (state.mastered[k]) n++;
    return n;
  }

  function currentStreak() {
    if (!state.streak.last) return 0;
    var diff = daysBetween(state.streak.last, todayStr());
    return diff === 0 || diff === 1 ? state.streak.count : 0;
  }

  function touchStreak() {
    var today = todayStr();
    if (state.streak.last === today) return;
    var diff = state.streak.last ? daysBetween(state.streak.last, today) : 99;
    state.streak.count = diff === 1 ? state.streak.count + 1 : 1;
    state.streak.last = today;
    save();
  }

  /* ---------------------------------------------------------- i18n / theme */
  function applyChrome() {
    var meta = langMeta(state.lang);
    document.documentElement.lang = state.lang;
    document.documentElement.dir = meta.dir;
    document.title = "中国行 · " + t("app.tagline");
    var label = $("#langLabel");
    if (label) label.textContent = meta.short;
    var btn = $("#langBtn");
    if (btn) btn.setAttribute("aria-label", t("me.language") + ": " + meta.native);
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      el.textContent = t(el.getAttribute("data-i18n"));
    });
  }

  function applyTheme() {
    var dark = state.theme === "dark" ||
      (state.theme === "auto" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches);
    document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", dark ? "#15110e" : "#faf6ef");
    var btn = $("#themeBtn");
    if (btn) {
      btn.innerHTML = dark
        ? '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>'
        : '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/></svg>';
      btn.setAttribute("aria-label", t("me.dark"));
    }
  }

  /* ---------------------------------------------------------- speech */
  var voices = [];
  function loadVoices() {
    if (!("speechSynthesis" in window)) return;
    voices = window.speechSynthesis.getVoices() || [];
  }
  loadVoices();
  if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = loadVoices;

  function zhVoice() {
    var list = voices.filter(function (v) { return /^zh([-_]|$)/i.test(v.lang); });
    for (var i = 0; i < list.length; i++) if (/CN|Hans/i.test(list[i].lang)) return list[i];
    return list[0] || null;
  }

  function nativeTTSPlugin() {
    var cap = window.Capacitor;
    if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return null;
    try {
      if (cap.Plugins && cap.Plugins.TextToSpeech) return cap.Plugins.TextToSpeech;
      if (cap.registerPlugin) return cap.registerPlugin("TextToSpeech");
    } catch (e) { /* fall back to Web Speech */ }
    return null;
  }

  function speak(text, slow, lang) {
    var speechLang = lang || "zh-CN";
    if (!text) { toast(t("toast.noTTS")); return; }
    var nativeTTS = nativeTTSPlugin();
    if (nativeTTS) {
      try { var stopping = nativeTTS.stop(); if (stopping && stopping.catch) stopping.catch(function () { /* ignore */ }); } catch (e) { /* ignore */ }
      nativeTTS.speak({
        text: text,
        lang: speechLang,
        rate: slow ? 0.62 : 0.9,
        pitch: 1,
        volume: 1,
        category: "playback",
        queueStrategy: 0
      }).catch(function () { toast(t("toast.noTTS")); });
      return;
    }
    if (!("speechSynthesis" in window)) { toast(t("toast.noTTS")); return; }
    try {
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = speechLang;
      if (/^zh([-_]|$)/i.test(speechLang)) {
        var v = zhVoice();
        if (v) u.voice = v;
      }
      u.rate = slow ? 0.66 : 0.9;
      u.pitch = 1;
      u.onerror = function (e) {
        if (e && (e.error === "canceled" || e.error === "interrupted")) return;
        toast(t("toast.noTTS"));
      };
      window.speechSynthesis.speak(u);
    } catch (e) { toast(t("toast.noTTS")); }
  }

  /* ---------------------------------------------------------- toast */
  var toastTimer = null;
  function toast(msg) {
    var el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
      setTimeout(function () { el.hidden = true; }, 260);
    }, 2200);
  }

  /* ---------------------------------------------------------- voice translator */
  var recognition = null;
  var trBusy = false;
  var MIC_LIMIT_MS = 30000;
  var micTimer = null;
  var micDeadline = 0;
  var micHolding = false;

  function speechLang() {
    return state.tr.direction === "toUser" ? "zh-CN" : (SPEECH_LANG[state.lang] || "en-US");
  }

  function ttsLang() {
    return state.tr.direction === "toUser" ? (SPEECH_LANG[state.lang] || "en-US") : "zh-CN";
  }

  function trStatusText() {
    if (state.tr.status === "listening") return t("tr.listening");
    if (state.tr.status === "translating") return t("tr.translating");
    return t("tr.tap");
  }

  function setTrStatus(status) {
    state.tr.status = status;
    var el = $("#trStatus");
    if (el) {
      el.textContent = trStatusText();
      el.classList.toggle("listening", status === "listening");
    }
    var orb = $(".mic-orb");
    if (orb) orb.classList.toggle("listening", status === "listening");
    var btn = $(".mic-btn");
    if (btn) {
      btn.classList.toggle("listening", status === "listening");
      btn.disabled = status === "translating";
      btn.setAttribute("aria-pressed", String(status === "listening"));
    }
  }

  function updateTranscript(text) {
    var el = $("#trTranscript");
    if (el) el.textContent = text || "";
  }

  function trResultHTML(locked) {
    if (state.tr.errorKey) {
      return '<div class="tr-error">' + esc(t(state.tr.errorKey)) + "</div>";
    }
    var r = state.tr.result;
    if (!r) return "";
    var reverse = r.direction === "toUser";
    var actions = locked ? "" :
      '<div class="tr-actions">' +
        '<button class="round-btn" type="button" data-action="tr-play" aria-label="' + esc(t("common.speak")) + '">' + icon("play") + "</button>" +
        '<button class="btn ghost" type="button" data-action="tr-reply">' + esc(t(reverse ? "tr.back" : "tr.reply")) + "</button>" +
        '<button class="btn ghost" type="button" data-action="tr-again">' + icon("mic") + " " + esc(t("tr.again")) + "</button>" +
      "</div>";
    var main = reverse
      ? '<p class="tr-zh" lang="' + esc(SPEECH_LANG[state.lang] || "en-US") + '">' + esc(r.translation || "") + "</p>" +
        '<p class="tr-src"><b>' + esc(t("tr.chinese")) + ":</b> " + esc(r.zh) + "</p>"
      : '<p class="tr-zh" lang="zh-CN">' + esc(r.zh) + "</p>" +
        (r.pinyin ? '<p class="tr-pinyin">' + esc(r.pinyin) + "</p>" : "") +
        '<p class="tr-src"><b>' + esc(t("tr.youSaid")) + ":</b> " + esc(r.src) + "</p>";
    return '' +
      '<div class="tr-result">' +
        '<div class="tr-result-top">' +
          '<span class="tr-kicker">' + esc(reverse ? langMeta(state.lang).native : t("tr.chinese")) + "</span>" +
          '<span class="tr-badge">' + (r.engine === "ai" ? "AI" : esc(t("tr.matched"))) + "</span>" +
        "</div>" +
        main +
        actions +
      "</div>";
  }

  function trHistoryHTML() {
    if (!state.history.length) {
      return '<div class="panel"><div class="panel-title">' + esc(t("tr.history")) + "</div>" +
        '<div class="empty" style="padding:24px 18px">' + esc(t("tr.empty")) + "</div></div>";
    }
    return '<div class="panel">' +
      '<div class="tr-hist-head"><h2>' + esc(t("tr.history")) + "</h2>" +
        '<button class="tr-clear" type="button" data-action="tr-clear">' + esc(t("tr.clear")) + "</button></div>" +
      '<div class="tr-hist-list">' +
        state.history.map(function (h, i) {
          var rev = h.direction === "toUser";
          return '<button class="tr-hist" type="button" data-action="tr-history" data-idx="' + i + '">' +
            '<span class="tr-hist-zh" lang="' + esc(rev ? (SPEECH_LANG[state.lang] || "en-US") : "zh-CN") + '">' +
              esc(rev ? (h.translation || "") : h.zh) + "</span>" +
            '<span class="tr-hist-src">' + esc(rev ? h.zh : h.src) + "</span>" +
            icon("play") +
          "</button>";
        }).join("") +
      "</div></div>";
  }

  function quotaPillHTML() {
    var q = state.api.quota;
    if (!q) return "";
    var label = q.unlimited ? t("quota.sub") : (q.mode === "guest" ? t("quota.guest") : t("quota.free"));
    var count = q.unlimited ? "∞" : (q.used + " / " + q.limit);
    var cls = q.unlimited ? " pro" : (q.remaining <= 0 ? " empty" : "");
    return '<button class="quota-pill' + cls + '" type="button" data-action="open-sub" aria-label="' +
      esc(t("sub.title")) + '"><span>' + esc(label) + '</span><b dir="ltr">' + count + "</b></button>";
  }

  function paywallHTML() {
    var q = state.api.quota || {};
    var msg = q.mode === "guest" ? t("quota.exhaustedGuest") : t("quota.exhaustedFree");
    var actions = q.mode === "guest"
      ? '<button class="btn primary" type="button" data-action="open-auth">' + esc(t("quota.login")) + "</button>" +
        '<button class="btn ghost" type="button" data-action="open-sub">' + esc(t("quota.subscribe")) + "</button>"
      : '<button class="btn primary" type="button" data-action="open-sub">' + esc(t("sub.subscribe")) + "</button>";
    return '<div class="paywall">' +
      '<div class="paywall-icon" aria-hidden="true">🔒</div>' +
      "<h3>" + esc(t("quota.exhaustedTitle")) + "</h3>" +
      "<p>" + esc(msg) + "</p>" +
      '<div class="paywall-actions">' + actions + "</div>" +
    "</div>";
  }

  function renderTranslate() {
    var listening = state.tr.status === "listening";
    var reverse = state.tr.direction === "toUser";
    var meta = langMeta(state.lang);
    var q = state.api.quota;
    var locked = !!(q && !q.unlimited && q.remaining <= 0);
    var offline = !state.api.online;
    var placeholder = reverse ? t("tr.replyPlaceholder") : t("tr.placeholder");

    var body;
    if (offline) {
      body = '<div class="tr-error">' + esc(t("api.offline")) + "</div>" +
        '<button class="btn ghost block" type="button" data-action="retry-api" style="margin-top:12px">' +
        esc(t("common.confirm")) + "</button>";
    } else if (locked) {
      body = paywallHTML();
    } else {
      body = '<div class="mic-wrap">' +
          '<div class="mic-orb' + (listening ? " listening" : "") + '">' +
            '<span class="mic-ring"></span><span class="mic-ring d2"></span>' +
            '<button class="mic-btn' + (listening ? " listening" : "") + '" id="micBtn" type="button" aria-pressed="' + listening + '" aria-label="' + esc(t("tr.tap")) + '">' + icon("mic") + "</button>" +
          "</div>" +
          '<p class="tr-status' + (listening ? " listening" : "") + '" id="trStatus" aria-live="polite">' + esc(trStatusText()) + "</p>" +
          '<div class="mic-timer" id="micTimer" hidden>' +
            '<div class="mic-timer-bar"><i id="micProgress"></i></div>' +
            '<p class="mic-timer-text"><b id="micCountdown" dir="ltr">30</b>s · ' + esc(t("tr.limit")) + "</p>" +
          "</div>" +
          '<p class="tr-transcript" id="trTranscript">' + esc(state.tr.text || "") + "</p>" +
        "</div>" +
        '<form class="tr-form" id="trForm">' +
          '<label class="sr-only" for="trInput">' + esc(placeholder) + "</label>" +
          '<input class="search" id="trInput" type="text" autocomplete="off" placeholder="' + esc(placeholder) + '">' +
          '<button class="btn primary" type="submit">' + esc(t("tr.translate")) + "</button>" +
        "</form>";
    }

    $("#view").innerHTML = '' +
      '<div class="page-head">' +
        "<div>" +
          '<p class="eyebrow">' + esc(t("nav.translate")) + "</p>" +
          '<h1 class="page-title">' + esc(t("tr.title")) + "</h1>" +
          '<p class="page-sub">' + esc(t("tr.sub")) + "</p>" +
        "</div>" +
      "</div>" +

      '<div class="tr-panel">' +
        quotaPillHTML() +
        '<div class="tr-langs">' +
          '<span class="tr-lang' + (reverse ? "" : " zh") + '" lang="' + esc(reverse ? "zh-CN" : (SPEECH_LANG[state.lang] || "en-US")) + '">' + esc(reverse ? "中文" : meta.native) + "</span>" +
          '<span class="tr-arrow" aria-hidden="true">→</span>' +
          '<span class="tr-lang' + (reverse ? " zh" : "") + '" lang="' + esc(reverse ? (SPEECH_LANG[state.lang] || "en-US") : "zh-CN") + '">' + esc(reverse ? meta.native : "中文") + "</span>" +
          '<button class="tr-swap" type="button" data-action="tr-swap" aria-label="' + esc(t("tr.swap")) + '" title="' + esc(t("tr.swap")) + '">⇄</button>' +
        "</div>" +
        body +
      "</div>" +

      trResultHTML(locked) +

      '<section class="section">' + trHistoryHTML() + "</section>";

    var form = $("#trForm");
    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var input = $("#trInput");
        if (input) translateText(input.value);
      });
    }
    var micBtn = $("#micBtn");
    if (micBtn) {
      micBtn.addEventListener("pointerdown", onMicDown);
      micBtn.addEventListener("pointerup", onMicUp);
      micBtn.addEventListener("pointercancel", onMicUp);
      micBtn.addEventListener("keydown", onMicKeyDown);
      micBtn.addEventListener("keyup", onMicKeyUp);
      micBtn.addEventListener("contextmenu", function (e) { e.preventDefault(); });
    }
  }

  function revealResult() {
    var node = $(".tr-result") || $(".tr-error");
    if (!node) return;
    setTimeout(function () {
      try { node.scrollIntoView({ behavior: "smooth", block: "center" }); }
      catch (e) { node.scrollIntoView(); }
    }, 80);
  }

  function stopCountdown() {
    if (micTimer) { clearInterval(micTimer); micTimer = null; }
    var box = $("#micTimer");
    if (box) box.hidden = true;
  }

  function tickCountdown() {
    if (state.tr.status !== "listening" || !recognition) { stopCountdown(); return; }
    var left = Math.max(0, micDeadline - Date.now());
    var sec = $("#micCountdown");
    if (sec) sec.textContent = String(Math.ceil(left / 1000));
    var bar = $("#micProgress");
    if (bar) bar.style.width = (left / MIC_LIMIT_MS * 100).toFixed(1) + "%";
    var box = $("#micTimer");
    if (box) box.classList.toggle("warn", left <= 5000);
    if (left <= 0) finishVoice(true);
  }

  function startCountdown() {
    stopCountdown();
    micDeadline = Date.now() + MIC_LIMIT_MS;
    var box = $("#micTimer");
    if (box) box.hidden = false;
    tickCountdown();
    micTimer = setInterval(tickCountdown, 200);
  }

  function stopMic() {
    stopCountdown();
    micHolding = false;
    if (state.tr.status === "listening") setTrStatus("idle");
    if (recognition) {
      var rec = recognition;
      recognition = null;
      try { rec.abort(); } catch (e) { /* ignore */ }
    }
  }

  function nativeSpeechPlugin() {
    var cap = window.Capacitor;
    if (!cap || !cap.isNativePlatform || !cap.isNativePlatform()) return null;
    try {
      if (cap.Plugins && cap.Plugins.SpeechRecognition) return cap.Plugins.SpeechRecognition;
      if (cap.registerPlugin) return cap.registerPlugin("SpeechRecognition");
    } catch (e) { /* fall back to Web Speech */ }
    return null;
  }

  function beginNativeVoice(plugin) {
    var adapter = { stopped: false };
    var finish = function () {
      if (adapter.stopped) return;
      adapter.stopped = true;
      stopCountdown();
      if (recognition !== adapter) return;
      var text = (state.tr.text || state.tr.interim || "").trim();
      recognition = null;
      if (text) translateText(text);
      else setTrStatus("idle");
    };
    var fail = function (key) {
      stopCountdown();
      if (recognition === adapter) recognition = null;
      state.tr.result = null;
      state.tr.errorKey = key;
      state.tr.status = "idle";
      if (state.route.name === "translate") renderTranslate();
    };
    adapter.stop = function () {
      try { plugin.stop(); } catch (e) { /* ignore */ }
      setTimeout(finish, 350);
    };
    adapter.abort = function () {
      try { plugin.stop(); } catch (e) { /* ignore */ }
      finish();
    };

    recognition = adapter;
    state.tr.text = "";
    state.tr.interim = "";
    state.tr.result = null;
    state.tr.errorKey = "";
    state.tr.status = "listening";
    setTrStatus("listening");
    startCountdown();

    var onPartial = function (data) {
      var matches = (data && data.matches) || [];
      var text = (matches[0] || "").trim();
      if (!text) return;
      state.tr.interim = text;
      updateTranscript(text);
    };
    var onState = function (ev) {
      if (ev && ev.status === "stopped") finish();
    };
    Promise.all([
      plugin.addListener("partialResults", onPartial),
      plugin.addListener("listeningState", onState)
    ]).then(function () {
      return plugin.checkPermissions().then(function (p) {
        if (p && p.speechRecognition === "granted") return;
        return plugin.requestPermissions().then(function (next) {
          if (!next || next.speechRecognition !== "granted") throw new Error("permission denied");
        });
      });
    }).then(function () {
      return plugin.start({
        language: speechLang(),
        maxResults: 1,
        prompt: "",
        partialResults: true,
        popup: false
      });
    }).then(function (res) {
      var matches = (res && res.matches) || [];
      if (matches[0]) {
        state.tr.text = matches[0].trim();
        state.tr.interim = "";
        updateTranscript(state.tr.text);
      }
    }).catch(function (err) {
      var msg = String((err && (err.message || err.error)) || err || "").toLowerCase();
      fail(/denied|not-allowed|permission/.test(msg) ? "tr.micDenied" : "tr.micError");
    });
  }

  function beginVoice() {
    if (recognition) return;
    var nativePlugin = nativeSpeechPlugin();
    if (nativePlugin) { beginNativeVoice(nativePlugin); return; }
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      toast(t("tr.noMic"));
      var input = $("#trInput");
      if (input) input.focus();
      return;
    }
    var rec = new SR();
    rec.lang = speechLang();
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;

    recognition = rec;
    state.tr.text = "";
    state.tr.interim = "";
    state.tr.result = null;
    state.tr.errorKey = "";
    state.tr.status = "listening";
    setTrStatus("listening");
    startCountdown();

    rec.onresult = function (ev) {
      var interim = "", finalText = "";
      for (var i = ev.resultIndex; i < ev.results.length; i++) {
        var res = ev.results[i];
        var txt = res[0] ? res[0].transcript : "";
        if (res.isFinal) finalText += txt; else interim += txt;
      }
      if (interim) {
        state.tr.interim = interim;
        updateTranscript(interim);
      }
      if (finalText) {
        state.tr.text = finalText.trim();
        state.tr.interim = "";
        updateTranscript(state.tr.text);
        stopCountdown();
        try { rec.stop(); } catch (e) { /* ignore */ }
        translateText(state.tr.text);
      }
    };
    rec.onerror = function (ev) {
      var code = ev && ev.error;
      stopCountdown();
      if (code === "aborted") return;
      recognition = null;
      state.tr.result = null;
      state.tr.errorKey =
        code === "not-allowed" || code === "service-not-allowed" ? "tr.micDenied" :
        code === "network" ? "tr.errNet" : "tr.micError";
      state.tr.status = "idle";
      if (state.route.name === "translate") renderTranslate();
    };
    rec.onend = function () {
      if (recognition === rec) recognition = null;
      stopCountdown();
      if (state.tr.status !== "listening") return;
      var text = (state.tr.text || state.tr.interim || "").trim();
      if (text) translateText(text);
      else setTrStatus("idle");
    };
    try {
      rec.start();
    } catch (e) {
      stopCountdown();
      recognition = null;
      state.tr.status = "idle";
      renderTranslate();
    }
  }

  function finishVoice(auto) {
    micHolding = false;
    stopCountdown();
    if (!recognition) return;
    if (auto) toast(t("tr.limitReached"));
    var rec = recognition;
    try { rec.stop(); } catch (e) { recognition = null; }
    // Some browsers do not fire onend after stop(); translate the transcript anyway.
    setTimeout(function () {
      if (recognition === rec && state.tr.status === "listening") {
        var text = (state.tr.text || state.tr.interim || "").trim();
        recognition = null;
        if (text) translateText(text);
        else setTrStatus("idle");
      }
    }, 900);
  }

  function onMicDown(e) {
    if (e.button !== undefined && e.button !== 0) return;
    e.preventDefault();
    if (recognition) { finishVoice(false); return; }
    micHolding = true;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    beginVoice();
    if (!recognition) micHolding = false;
  }

  function onMicUp(e) {
    if (!micHolding) return;
    micHolding = false;
    try { e.currentTarget.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    finishVoice(false);
  }

  function onMicKeyDown(e) {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (e.repeat) return;
    if (recognition) { finishVoice(false); return; }
    micHolding = true;
    beginVoice();
    if (!recognition) micHolding = false;
  }

  function onMicKeyUp(e) {
    if (e.key !== " " && e.key !== "Enter") return;
    e.preventDefault();
    if (!micHolding) return;
    micHolding = false;
    finishVoice(false);
  }

  function addHistory(entry) {
    var last = state.history[0];
    if (last && last.zh === entry.zh && last.src === entry.src) {
      last.ts = Date.now();
    } else {
      state.history.unshift({
        zh: entry.zh,
        pinyin: entry.pinyin,
        translation: entry.translation || "",
        direction: entry.direction || "toZh",
        src: entry.src,
        ts: Date.now()
      });
      state.history = state.history.slice(0, 12);
    }
    save();
  }

  function translateText(raw) {
    var text = String(raw || "").trim();
    if (!text || trBusy) return;
    if (!state.api.online) { toast(t("api.offline")); return; }
    trBusy = true;
    state.tr.errorKey = "";
    state.tr.result = null;
    state.tr.text = text;
    state.tr.interim = "";
    setTrStatus("translating");

    var direction = state.tr.direction === "toUser" ? "toUser" : "toZh";
    api("/api/translate", { method: "POST", body: { text: text, lang: state.lang, direction: direction } })
      .then(function (out) {
        trBusy = false;
        state.api.quota = out.quota;
        state.tr.status = "idle";
        state.tr.result = {
          zh: out.zh,
          pinyin: out.pinyin,
          translation: out.translation || "",
          direction: out.direction || direction,
          src: text,
          engine: out.engine
        };
        addHistory(state.tr.result);
        if (state.route.name === "translate") {
          renderTranslate();
          if (out.quota && !out.quota.unlimited && out.quota.remaining <= 0) {
            window.scrollTo(0, 0);
          } else {
            revealResult();
          }
          var spoken = state.tr.result.direction === "toUser" ? state.tr.result.translation : state.tr.result.zh;
          speak(spoken, false, state.tr.result.direction === "toUser" ? (SPEECH_LANG[state.lang] || "en-US") : "zh-CN");
        }
      })
      .catch(function (err) {
        trBusy = false;
        state.tr.status = "idle";
        if (err.code === "quota_exhausted") {
          if (err.quota) state.api.quota = err.quota;
          state.tr.result = null;
          state.tr.errorKey = "";
        } else if (err.code === "offline") {          state.tr.errorKey = "api.offline";
        } else if (err.status === 401) {
          clearToken();
          state.api.user = null;
          state.api.subscription = null;
          toast(t("auth.required"));
          refreshAccount().then(function () {
            if (state.route.name === "translate") renderTranslate();
          });
          return;
        } else if (err.code === "no_match") {
          state.tr.errorKey = "tr.noMatch";
        } else {
          state.tr.errorKey = "api.error";
        }
        if (state.route.name === "translate") {
          renderTranslate();
          if (err.code === "quota_exhausted") window.scrollTo(0, 0);
        }
      });
  }

  /* ---------------------------------------------------------- account */
  function anySheetOpen() {
    return ["#sheet", "#authSheet", "#subSheet", "#resetSheet", "#deleteSheet", "#verifySheet"]
      .some(function (sel) { var el = $(sel); return el && !el.hidden; });
  }

  function hideAuthSheet() {
    $("#authSheet").hidden = true;
    if (!anySheetOpen()) $("#sheetBackdrop").hidden = true;
  }
  function hideSubSheet() {
    $("#subSheet").hidden = true;
    if (!anySheetOpen()) $("#sheetBackdrop").hidden = true;
  }
  function hideResetSheet() {
    $("#resetSheet").hidden = true;
    if (!anySheetOpen()) $("#sheetBackdrop").hidden = true;
  }
  function hideDeleteSheet() {
    $("#deleteSheet").hidden = true;
    if (!anySheetOpen()) $("#sheetBackdrop").hidden = true;
  }
  function hideVerifySheet() {
    $("#verifySheet").hidden = true;
    if (!anySheetOpen()) $("#sheetBackdrop").hidden = true;
  }
  function openVerifySheet() {
    var email = (state.api.user && state.api.user.email) || state.pendingVerifyEmail || "";
    if (!email) { openAuth("login"); return; }
    hideSheets();
    var hint = $("#verifyHint");
    if (hint) hint.textContent = t("auth.verifyHint", { email: email });
    var input = $("#verifyCode");
    if (input) input.value = "";
    var err = $("#verifyError");
    if (err) err.hidden = true;
    $("#verifySheet").hidden = false;
    $("#sheetBackdrop").hidden = false;
    $("#verifySheet").focus();
    if (input) setTimeout(function () { input.focus(); }, 80);
  }
  async function submitVerifyCode() {
    var input = $("#verifyCode");
    var err = $("#verifyError");
    var code = (input && input.value || "").trim();
    var email = (state.api.user && state.api.user.email) || state.pendingVerifyEmail || "";
    if (!/^\d{6}$/.test(code)) {
      if (err) { err.textContent = t("auth.codeInvalid"); err.hidden = false; }
      return;
    }
    if (!email) { openAuth("login"); return; }
    var btn = $("[data-action='confirm-verify']");
    if (btn) btn.disabled = true;
    try {
      var out = await api("/api/auth/verify-code", { method: "POST", body: { code: code, email: email } });
      if (out.token) setToken(out.token);
      state.api.user = out.user;
      state.pendingVerifyEmail = "";
      hideVerifySheet();
      await refreshAccount();
      render();
      toast(t("auth.verified"));
    } catch (e) {
      if (err) { err.textContent = t("auth.codeInvalid"); err.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function setAuthMode(mode) {
    state.authMode = mode === "register" ? "register" : "login";
    var isReg = state.authMode === "register";
    var nameField = $("#authNameField");
    if (nameField) nameField.hidden = !isReg;
    var codeField = $("#authCodeField");
    if (codeField) codeField.hidden = !isReg;
    var codeInput = $("#authCode");
    if (codeInput) codeInput.value = "";
    var sendBtn = $("[data-action='send-register-code']");
    if (sendBtn) { sendBtn.disabled = false; sendBtn.textContent = t("auth.sendCode"); }
    if (registerCodeTimer) { clearInterval(registerCodeTimer); registerCodeTimer = null; }
    var submit = $("#authSubmit");
    if (submit) submit.textContent = isReg ? t("auth.register") : t("auth.login");
    document.querySelectorAll("[data-action='auth-mode']").forEach(function (b) {
      b.setAttribute("aria-checked", String(b.getAttribute("data-mode") === state.authMode));
    });
    var pass = $("#authPassword");
    if (pass) pass.autocomplete = isReg ? "new-password" : "current-password";
    var err = $("#authError");
    if (err) err.hidden = true;
  }

  function openAuth(mode) {
    $("#sheet").hidden = true;
    $("#subSheet").hidden = true;
    $("#resetSheet").hidden = true;
    $("#deleteSheet").hidden = true;
    $("#verifySheet").hidden = true;
    setAuthMode(mode || "login");
    var form = $("#authForm");
    if (form) form.reset();
    $("#authSheet").hidden = false;
    $("#sheetBackdrop").hidden = false;
    $("#authSheet").focus();
    setTimeout(function () {
      var email = $("#authEmail");
      if (email) email.focus();
    }, 80);
  }

  var registerCodeTimer = null;
  async function sendRegisterCode() {
    var email = ($("#authEmail").value || "").trim();
    var err = $("#authError");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      if (err) { err.textContent = t("auth.email"); err.hidden = false; }
      return;
    }
    var btn = $("[data-action='send-register-code']");
    if (btn) btn.disabled = true;
    try {
      await api("/api/auth/send-code", { method: "POST", body: { email: email } });
      if (err) err.hidden = true;
      toast(t("auth.verifySent"));
      var left = 60;
      if (registerCodeTimer) clearInterval(registerCodeTimer);
      var tick = function () {
        if (btn) btn.textContent = left + "s";
        if (left <= 0) {
          clearInterval(registerCodeTimer);
          registerCodeTimer = null;
          if (btn) { btn.disabled = false; btn.textContent = t("auth.sendCode"); }
          return;
        }
        left--;
      };
      tick();
      registerCodeTimer = setInterval(tick, 1000);
    } catch (e) {
      if (err) {
        err.textContent = e.code === "email_exists" ? t("auth.emailExists")
          : e.code === "email_unreachable" ? t("auth.emailUnreachable")
          : t("auth.error");
        err.hidden = false;
      }
      if (btn) btn.disabled = false;
    }
  }

  async function submitAuth(e) {
    e.preventDefault();
    var errEl = $("#authError");
    if (errEl) errEl.hidden = true;
    var email = ($("#authEmail").value || "").trim();
    var password = $("#authPassword").value || "";
    var name = ($("#authName").value || "").trim();
    var code = ($("#authCode").value || "").trim();
    if (!email || password.length < 6) {
      if (errEl) { errEl.textContent = t("auth.error"); errEl.hidden = false; }
      return;
    }
    if (state.authMode === "register" && !/^\d{6}$/.test(code)) {
      if (errEl) { errEl.textContent = t("auth.codeInvalid"); errEl.hidden = false; }
      return;
    }
    var btn = $("#authSubmit");
    if (btn) btn.disabled = true;
    try {
      var out = await api(state.authMode === "register" ? "/api/auth/register" : "/api/auth/login", {
        method: "POST", body: { email: email, password: password, name: name, code: code }
      });
      setToken(out.token);
      state.api.user = out.user;
      await refreshAccount();
      hideAuthSheet();
      render();
      toast(out.user.email);
    } catch (err) {
      if (errEl) {
        errEl.textContent = err.code === "quota_exhausted" ? t("quota.exhaustedTitle")
          : err.code === "email_exists" ? t("auth.emailExists")
          : err.code === "invalid_code" ? t("auth.codeInvalid")
          : t("auth.error");
        errEl.hidden = false;
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  function logoutAccount() {
    clearToken();
    state.api.user = null;
    state.api.subscription = null;
    refreshAccount().then(function () { render(); });
  }

  async function requestPasswordReset() {
    var email = ($("#authEmail").value || "").trim();
    var err = $("#authError");
    if (!email) {
      if (err) { err.textContent = t("auth.email"); err.hidden = false; }
      return;
    }
    try {
      await api("/api/auth/forgot", { method: "POST", body: { email: email } });
      hideAuthSheet();
      toast(t("auth.resetSent"));
    } catch (e) {
      if (err) { err.textContent = t("api.error"); err.hidden = false; }
    }
  }

  async function submitReset(e) {
    e.preventDefault();
    var p = $("#resetPassword").value || "";
    var c = $("#resetConfirm").value || "";
    var err = $("#resetError");
    if (p !== c) {
      if (err) { err.textContent = t("auth.passwordMismatch"); err.hidden = false; }
      return;
    }
    if (p.length < 6) {
      if (err) { err.textContent = t("auth.error"); err.hidden = false; }
      return;
    }
    try {
      await api("/api/auth/reset", { method: "POST", body: { token: state.resetToken, password: p } });
      hideResetSheet();
      state.resetToken = "";
      toast(t("auth.resetDone"));
      openAuth("login");
    } catch (e) {
      if (err) { err.textContent = t("auth.error"); err.hidden = false; }
    }
  }

  async function confirmDeleteAccount() {
    var pw = $("#deletePassword").value || "";
    var err = $("#deleteError");
    if (!pw) {
      if (err) { err.textContent = t("auth.enterPassword"); err.hidden = false; }
      return;
    }
    try {
      await api("/api/account", { method: "DELETE", body: { password: pw } });
      clearToken();
      state.api.user = null;
      state.api.subscription = null;
      hideDeleteSheet();
      await refreshAccount();
      render();
      toast(t("auth.deleted"));
    } catch (e) {
      if (err) {
        err.textContent = e.status === 401 ? t("auth.wrongPassword") : t("api.error");
        err.hidden = false;
      }
    }
  }

  async function resendVerificationEmail() {
    var email = (state.api.user && state.api.user.email) || state.pendingVerifyEmail || "";
    try {
      await api("/api/auth/resend", { method: "POST", body: { email: email } });
      toast(t("auth.verifySent"));
    } catch (e) {
      toast(t("api.error"));
    }
  }

  async function restorePurchases() {
    var platform = detectPlatform();
    if (platform === "web") { toast(t("sub.fail")); return; }
    try {
      var bridge = iapBridge();
      if (!bridge || typeof bridge.restore !== "function") {
        throw new Error("bridge_missing");
      }
      var restored = await bridge.restore();
      var items = (restored && (restored.transactions || restored.items)) || restored || [];
      var receipts = items.map(function (x) {
        return {
          plan: x.plan,
          receipt: x.jws || x.receipt || x.purchaseToken || x.transactionId,
          transactionId: x.transactionId,
          jws: x.jws
        };
      });
      if (!receipts.length) {
        var empty = $("#subError");
        if (empty) { empty.textContent = t("sub.restoreEmpty"); empty.hidden = false; }
        return;
      }
      var out = await api("/api/billing/restore", {
        method: "POST",
        body: { provider: platform === "ios" ? "apple" : "google", receipts: receipts }
      });
      if (out.subscription) state.api.subscription = out.subscription;
      if (out.quota) state.api.quota = out.quota;
      hideSubSheet();
      render();
      toast(t("sub.restoreDone"));
    } catch (e) {
      var err = $("#subError");
      if (err) { err.textContent = subErrorText(e && (e.code || e.message)); err.hidden = false; }
    }
  }

  /* ---------------------------------------------------------- subscriptions */
  function detectPlatform() {
    if (window.Capacitor && typeof window.Capacitor.getPlatform === "function") {
      var p = window.Capacitor.getPlatform();
      if (p === "ios" || p === "android") return p;
    }
    return "web";
  }

  async function loadIAPProducts() {
    var bridge = iapBridge();
    if (!bridge || typeof bridge.products !== "function") {
      state.iapError = "bridge_missing";
      return;
    }
    if (state.iapLoading) return;
    state.iapLoading = true;
    state.iapError = "";
    try {
      var out = await bridge.products();
      var list = (out && out.products) || [];
      var map = {};
      list.forEach(function (p) {
        if (p && p.plan) map[p.plan] = p;
      });
      state.iapProducts = map;
      if (!Object.keys(map).length) state.iapError = "products_empty";
      var box = $("#planList");
      if (box && !$("#subSheet").hidden) box.innerHTML = planCardsHTML();
    } catch (e) {
      state.iapProducts = {};
      state.iapError = (e && (e.code || e.message)) || "products_failed";
    } finally {
      state.iapLoading = false;
    }
  }

  function planCardsHTML() {
    var plans = (state.api.config && state.api.config.plans) || {
      day: { days: 1, cents: 399 }, week: { days: 7, cents: 1999 }, month: { days: 30, cents: 5999 }
    };
    var names = { day: t("sub.day"), week: t("sub.week"), month: t("sub.month") };
    return ["day", "week", "month"].map(function (id) {
      var p = plans[id];
      if (!p) return "";
      var store = state.iapProducts[id];
      var price = store && store.displayPrice ? store.displayPrice : "$" + (p.cents / 100).toFixed(2);
      return '<button class="plan-card" type="button" data-action="pick-plan" data-plan="' + id + '" aria-checked="' + (state.subPlan === id) + '">' +
        '<span class="plan-check">' + icon("check") + "</span>" +
        '<span class="plan-name">' + esc(names[id] || id) + "</span>" +
        '<span class="plan-price" dir="ltr">' + esc(price) + "</span>" +
        '<span class="plan-note">' + esc(t("sub.sub")) + "</span>" +
      "</button>";
    }).join("");
  }

  function openSub(plan) {
    if (!state.api.user) {
      openAuth("login");
      toast(t("auth.required"));
      return;
    }
    state.subPlan = plan || "day";
    $("#sheet").hidden = true;
    $("#authSheet").hidden = true;
    $("#resetSheet").hidden = true;
    $("#deleteSheet").hidden = true;
    var list = $("#planList");
    if (list) list.innerHTML = planCardsHTML();
    var restore = $("#restoreBtn");
    if (restore) restore.hidden = true;
    var note = $("#subNote");
    if (note) {
      var isMock = detectPlatform() === "web" && state.api.config && state.api.config.mockBilling;
      note.textContent = t("sub.payNote") + (isMock ? " " + t("sub.sandbox") : "");
    }
    var buy = $("#subBuy");
    if (buy) buy.textContent = t("sub.subscribe");
    var err = $("#subError");
    if (err) err.hidden = true;
    $("#subSheet").hidden = false;
    $("#sheetBackdrop").hidden = false;
    $("#subSheet").focus();
    if (detectPlatform() !== "web") {
      loadIAPProducts().then(function () {
        if (!state.iapError) return;
        var error = $("#subError");
        if (error) { error.textContent = subErrorText(state.iapError); error.hidden = false; }
      });
    }
  }

  function subErrorText(code) {
    if (!code) return t("sub.fail");
    if (code === "bridge_missing" || code === "native_bridge_missing") return t("sub.bridgeMissing");
    if (code === "products_empty" || code === "products_failed" || code === "product_unavailable") return t("sub.storeUnavailable");
    if (code === "purchase_cancelled") return t("sub.cancelled");
    if (code === "purchase_pending") return t("sub.fail") + " (purchase_pending)";
    return t("sub.fail") + (code ? " (" + code + ")" : "");
  }

  async function buySubscription() {
    if (!state.api.user) { openAuth("login"); return; }
    var errEl = $("#subError");
    if (errEl) errEl.hidden = true;
    var btn = $("#subBuy");
    if (btn) btn.disabled = true;
    try {
      var provider = "mock";
      var receipt = null;
      var transactionId = null;
      var native = null;
      var bridge = iapBridge();
      var platform = detectPlatform();
      if (platform === "ios" || platform === "android") {
        provider = platform === "ios" ? "apple" : "google";
        if (!bridge || typeof bridge.purchase !== "function") {
          throw new Error("native_bridge_missing");
        }
        if (!IAP_PRODUCT_IDS[state.subPlan]) throw new Error("invalid_plan");
        // Close the plan sheet before StoreKit takes over. If the purchase is
        // cancelled or fails, the catch block reopens it with the reason.
        hideSubSheet();
        toast(t("sub.processing"));
        native = await bridge.purchase({
          plan: state.subPlan,
          productId: IAP_PRODUCT_IDS[state.subPlan]
        });
        receipt = native && (native.jws || native.receipt || native.purchaseToken || native.transactionId);
        transactionId = native && native.transactionId;
        if (!receipt && !transactionId) throw new Error("native_bridge_missing");
      } else if (!(state.api.config && state.api.config.mockBilling)) {
        throw new Error("store_only");
      }
      var out = await api("/api/billing/purchase", {
        method: "POST", body: {
          plan: state.subPlan, provider: provider, receipt: receipt,
          transactionId: transactionId, jws: native && native.jws
        }
      });
      if (transactionId && bridge && typeof bridge.finish === "function") {
        // Do not make the user wait for StoreKit's finish handshake after the
        // server has already granted the pass.
        bridge.finish({ transactionId: transactionId }).catch(function () { /* retry on next launch */ });
      }
      state.api.subscription = out.subscription;
      state.api.quota = out.quota;
      hideSubSheet();
      render();
      toast(t("sub.success", { date: out.subscription.lastDay }));
    } catch (err) {
      if (platform !== "web" && $("#subSheet").hidden) {
        openSub(state.subPlan);
        errEl = $("#subError");
      }
      if (errEl) {
        if (err.code === "email_unverified") {
          errEl.textContent = t("auth.verifyBanner");
        } else if (err.code === "apple_not_configured" || err.code === "google_not_configured") {
          errEl.textContent = t("sub.fail") + " (" + err.code + ")";
        } else {
          errEl.textContent = subErrorText(err.code || err.message);
        }
        errEl.hidden = false;
      }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  /* ---------------------------------------------------------- router */
  function parseHash() {
    var raw = (location.hash || "").replace(/^#\/?/, "");
    var parts = raw.split("/");
    var name = parts[0] || "home";
    var id = parts[1] ? decodeURIComponent(parts[1]) : null;
    if (["home", "scene", "practice", "session", "me", "translate", "spots", "city"].indexOf(name) === -1) name = "home";
    return { name: name, id: id };
  }

  function go(name, id) {
    closeMapFull();
    var target = "#/" + name + (id ? "/" + encodeURIComponent(id) : "");
    if (location.hash === target) { render(); return; }
    location.hash = target;
  }

  /* ---------------------------------------------------------- icons */
  function icon(name, cls) {
    var paths = {
      play: '<path d="M11 5 6.5 8.8H3.5v6.4h3L11 19z"/><path d="M15.2 9a4.3 4.3 0 0 1 0 6"/><path d="M18 6.5a8 8 0 0 1 0 11"/>',
      slow: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 1.8"/>',
      check: '<path d="m5 12.5 4.2 4.2L19 7"/>',
      back: '<path d="m15 18-6-6 6-6"/>',
      search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
      chevron: '<path d="m9 6 6 6-6 6"/>',
      expand: '<path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/>',
      mic: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0"/><path d="M12 18v3"/>',
      sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.2"/><circle cx="7" cy="17" r="2.2"/>',
      spark: '<path d="M12 3v3.5M12 17.5V21M4.9 7.4l2.5 2.5M16.6 14.1l2.5 2.5M4.9 16.6l2.5-2.5M16.6 9.9l2.5-2.5"/><circle cx="12" cy="12" r="2.4"/>'
    };
    return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" aria-hidden="true">' + (paths[name] || "") + "</svg>";
  }

  /* ---------------------------------------------------------- cards */
  function phraseCard(p, opts) {
    opts = opts || {};
    var scene = opts.scene || sceneById(p.sceneId);
    var mastered = isMastered(p.id);
    return '' +
      '<article class="phrase" data-mastered="' + mastered + '">' +
        '<p class="phrase-zh" lang="zh-CN">' + esc(p.zh) + "</p>" +
        (state.pinyin ? '<p class="phrase-pinyin">' + esc(p.pinyin) + "</p>" : "") +
        '<p class="phrase-tr">' + esc(p.tr[state.lang] || p.tr.en) + "</p>" +
        (opts.showScene && scene ? '<p class="phrase-scene">' + esc(scene.name[state.lang] || scene.name.en) + "</p>" : "") +
        '<div class="phrase-tools">' +
          '<button class="round-btn" type="button" data-action="speak" data-id="' + p.id + '" aria-label="' + esc(t("common.speak")) + '" title="' + esc(t("common.speak")) + '">' + icon("play") + "</button>" +
          '<button class="round-btn" type="button" data-action="speak-slow" data-id="' + p.id + '" aria-label="' + esc(t("common.slow")) + '" title="' + esc(t("common.slow")) + '">' + icon("slow") + "</button>" +
          '<button class="round-btn" type="button" data-action="master" data-id="' + p.id + '" aria-pressed="' + mastered + '" aria-label="' + esc(t("me.mastered")) + '" title="' + esc(t("me.mastered")) + '">' + icon("check") + "</button>" +
        "</div>" +
      "</article>";
  }

  function sceneCard(s) {
    var done = masteredIn(s);
    var pct = Math.round(done / s.phrases.length * 100);
    return '' +
      '<button class="scene-card" type="button" data-nav="scene" data-scene="' + s.id + '" data-done="' + (pct === 100) + '">' +
        '<span class="scene-emoji" aria-hidden="true">' + s.icon + "</span>" +
        '<span class="scene-name">' + esc(s.name[state.lang] || s.name.en) + "</span>" +
        '<span class="scene-foot">' +
          '<span class="bar"><i style="--p:' + pct + '%"></i></span>' +
          '<span class="scene-count" dir="ltr">' + done + "/" + s.phrases.length + "</span>" +
        "</span>" +
      "</button>";
  }

  /* ---------------------------------------------------------- pages */
  function renderHome() {
    var day = Math.floor(Date.now() / 86400000);
    var daily = ALL[day % ALL.length];
    var mastered = totalMastered();

    $("#view").innerHTML = '' +
      '<section class="hero">' +
        '<p class="hero-eyebrow">TRAVEL CHINESE</p>' +
        '<h1 class="hero-zh">你好<span style="opacity:.45">。</span></h1>' +
        '<p class="hero-title">' + esc(t("home.heroTitle")) + "</p>" +
        '<p class="hero-sub">' + esc(t("home.heroSub")) + "</p>" +
        '<div class="hero-meta">' +
          '<span class="hero-chip">🧭 ' + esc(t("home.chip1")) + "</span>" +
          '<span class="hero-chip">💬 ' + esc(t("home.chip2")) + "</span>" +
          '<span class="hero-chip">🌏 ' + esc(t("home.chip3")) + "</span>" +
        "</div>" +
      "</section>" +

      '<div class="search-wrap">' + icon("search") +
        '<input class="search" id="searchInput" type="search" autocomplete="off" ' +
          'placeholder="' + esc(t("home.searchPh")) + '" aria-label="' + esc(t("common.search")) + '" value="' + esc(state.query) + '">' +
      "</div>" +
      '<div id="searchResults"></div>' +

      '<div id="homeBody">' +
        '<section class="daily">' +
          '<span class="daily-label"><span class="dot"></span>' + esc(t("home.daily")) + "</span>" +
          '<p class="daily-zh" lang="zh-CN">' + esc(daily.zh) + "</p>" +
          (state.pinyin ? '<p class="daily-pinyin">' + esc(daily.pinyin) + "</p>" : "") +
          '<p class="daily-tr">' + esc(daily.tr[state.lang] || daily.tr.en) + "</p>" +
          '<button class="daily-play" type="button" data-action="speak" data-id="' + daily.id + '" aria-label="' + esc(t("common.speak")) + '">' + icon("play") + "</button>" +
        "</section>" +

        '<section class="section">' +
          '<div class="section-head">' +
            "<h2>" + esc(t("home.scenes")) + "</h2>" +
            '<span class="hint" dir="ltr">' + mastered + " / " + ALL.length + "</span>" +
          "</div>" +
          '<div class="scene-grid">' + SCENES.map(sceneCard).join("") + "</div>" +
        "</section>" +
      "</div>" +

      '<p class="footer-note">' + esc(t("me.disclaimer")) + "</p>";

    var input = $("#searchInput");
    input.addEventListener("input", function () {
      state.query = input.value.trim();
      renderSearch(state.query);
    });
    if (state.query) renderSearch(state.query);
  }

  function searchPhrases(q) {
    var n = normalize(q);
    if (!n) return [];
    return ALL.filter(function (p) {
      if (normalize(p.zh).indexOf(n) !== -1) return true;
      if (normalize(p.pinyin).indexOf(n) !== -1) return true;
      for (var i = 0; i < LANGS.length; i++) {
        var tr = p.tr[LANGS[i].code];
        if (tr && normalize(tr).indexOf(n) !== -1) return true;
      }
      var sc = sceneById(p.sceneId);
      return sc && normalize(sc.name[state.lang] || "").indexOf(n) !== -1;
    });
  }

  function renderSearch(q) {
    var box = $("#searchResults");
    var body = $("#homeBody");
    if (!box || !body) return;
    if (!q) {
      box.innerHTML = "";
      body.hidden = false;
      return;
    }
    body.hidden = true;
    var results = searchPhrases(q);
    if (!results.length) {
      box.innerHTML = '<div class="empty"><div class="big">🔍</div>' + esc(t("common.noResult")) + "</div>";
      return;
    }
    box.innerHTML = '<div class="phrase-list">' +
      results.map(function (p) { return phraseCard(p, { showScene: true }); }).join("") +
      "</div>";
  }

  function renderScene(id) {
    var s = sceneById(id);
    if (!s) { go("home"); return; }
    var done = masteredIn(s);
    $("#view").innerHTML = '' +
      '<div class="page-head">' +
        '<button class="back-btn" type="button" data-action="back" data-back="home" aria-label="' + esc(t("common.back")) + '">' + icon("back") + "</button>" +
        "<div>" +
          '<h1 class="page-title">' + esc(s.name[state.lang] || s.name.en) + "</h1>" +
          '<p class="page-sub">' + esc(t("learn.phrases", { n: s.phrases.length })) + " · " + esc(t("learn.mastered", { n: done })) + "</p>" +
        "</div>" +
      "</div>" +

      '<div class="scene-hero">' +
        '<span class="scene-emoji" aria-hidden="true">' + s.icon + "</span>" +
        '<p>' + esc(s.desc[state.lang] || s.desc.en) + "</p>" +
      "</div>" +

      '<div class="tip"><span class="tip-ico">💡</span><div><b>' + esc(t("learn.tip")) + "</b>" +
        esc(s.tip[state.lang] || s.tip.en) + "</div></div>" +

      '<div class="phrase-list">' + s.phrases.map(function (p) { return phraseCard(p); }).join("") + "</div>" +

      '<button class="btn primary block" type="button" data-action="practice-scene" data-scene="' + s.id + '" style="margin-top:18px">' +
        "🎯 " + esc(t("learn.practice")) + "</button>" +

      '<p class="footer-note">' + esc(t("me.disclaimer")) + "</p>";
  }

  function renderPractice() {
    var scopes = [{ id: "all", label: t("practice.all") }].concat(SCENES.map(function (s) {
      return { id: s.id, label: s.icon + " " + (s.name[state.lang] || s.name.en) };
    }));
    if (!sceneById(state.practiceScope) && state.practiceScope !== "all") state.practiceScope = "all";

    $("#view").innerHTML = '' +
      '<div class="page-head"><div>' +
        '<p class="eyebrow">' + esc(t("nav.practice")) + "</p>" +
        '<h1 class="page-title">' + esc(t("practice.title")) + "</h1>" +
        '<p class="page-sub">' + esc(t("practice.sub")) + "</p>" +
      "</div></div>" +

      '<div class="mode-grid" role="group" aria-label="' + esc(t("practice.title")) + '">' +
        '<button class="mode-card" type="button" data-action="pick-mode" data-mode="flash" aria-pressed="true">' +
          '<span class="scene-emoji" aria-hidden="true">🃏</span>' +
          "<h3>" + esc(t("practice.modeFlash")) + "</h3>" +
          "<p>" + esc(t("practice.modeFlashDesc")) + "</p>" +
        "</button>" +
        '<button class="mode-card" type="button" data-action="pick-mode" data-mode="quiz" aria-pressed="false">' +
          '<span class="scene-emoji" aria-hidden="true">✅</span>' +
          "<h3>" + esc(t("practice.modeQuiz")) + "</h3>" +
          "<p>" + esc(t("practice.modeQuizDesc")) + "</p>" +
        "</button>" +
      "</div>" +

      '<section class="section" style="margin-top:24px">' +
        '<div class="section-head"><h2>' + esc(t("practice.scope")) + "</h2></div>" +
        '<div class="chips" id="scopeChips">' +
          scopes.map(function (s) {
            return '<button class="chip" type="button" data-action="pick-scope" data-scope="' + s.id + '" aria-pressed="' + (s.id === state.practiceScope) + '">' + esc(s.label) + "</button>";
          }).join("") +
        "</div>" +
      "</section>" +

      '<button class="btn primary block" type="button" data-action="start-session" style="margin-top:26px">' +
        esc(t("practice.start")) + " →</button>";

    state.practiceMode = state.practiceMode || "flash";
    var modeBtns = document.querySelectorAll("[data-action='pick-mode']");
    modeBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === state.practiceMode));
    });
  }

  function renderMe() {
    var streak = currentStreak();
    var mastered = totalMastered();
    var pct = Math.round(mastered / ALL.length * 100);
    var user = state.api.user;
    var sub = state.api.subscription;
    var quota = state.api.quota;
    var plans = (state.api.config && state.api.config.plans) || { day: { cents: 399 }, week: { cents: 1999 }, month: { cents: 5999 } };
    var dayPrice = "$" + ((plans.day || { cents: 399 }).cents / 100).toFixed(2);
    var weekPrice = "$" + (plans.week.cents / 100).toFixed(2);
    var monthPrice = "$" + (plans.month.cents / 100).toFixed(2);

    var account = user
      ? '<div class="account-card">' +
          '<span class="account-avatar">' + esc((user.name || user.email || "U").slice(0, 1).toUpperCase()) + "</span>" +
          '<span class="account-info"><b>' + esc(user.name || user.email) + "</b><small>" + esc(user.email) + "</small></span>" +
          '<button class="mini-link" type="button" data-action="logout">' + esc(t("auth.logout")) + "</button>" +
        "</div>"
      : '<div class="account-card">' +
          '<span class="account-avatar guest" aria-hidden="true">👤</span>' +
          '<span class="account-info"><b>' + esc(t("auth.guest")) + "</b><small>" + esc(t("auth.guestHint")) + "</small></span>" +
          '<button class="btn primary mini-btn" type="button" data-action="open-auth">' + esc(t("auth.login")) + "</button>" +
        "</div>";

    var guestLimit = (state.api.config && state.api.config.guestLimit) || 5;
    var dailyLimit = (state.api.config && state.api.config.dailyLimit) || 10;
    var subStatus = sub
      ? '<div class="sub-status"><b>' + esc(t("sub.sub")) + "</b><span>" +
          esc(t("sub.activeUntil", { date: sub.lastDay })) + "</span></div>"
      : '<div class="sub-status"><b>' + esc(t("sub.freePlan")) + "</b><span>" +
          esc(t("sub.freeNote")) + "</span></div>";

    var subPanel = '<div class="panel sub-panel">' +
      '<div class="panel-title">' + esc(t("sub.title")) + "</div>" +
      subStatus +
      '<div class="sub-plan-row">' +
        '<button class="sub-plan" type="button" data-action="open-sub" data-plan="day">' +
          '<span>' + esc(t("sub.day")) + '</span><b dir="ltr">' + dayPrice + "</b></button>" +
        '<button class="sub-plan" type="button" data-action="open-sub" data-plan="week">' +
          '<span>' + esc(t("sub.week")) + '</span><b dir="ltr">' + weekPrice + "</b></button>" +
        '<button class="sub-plan" type="button" data-action="open-sub" data-plan="month">' +
          '<span>' + esc(t("sub.month")) + '</span><b dir="ltr">' + monthPrice + "</b></button>" +
      "</div>" +
      '<p class="field-note">' + esc(t("sub.payNote")) + "</p>" +
    "</div>";

    var verifyBanner = (user && !user.email_verified)
      ? '<div class="banner warn"><span>' + esc(t("auth.verifyBanner")) + "</span>" +
        '<button type="button" data-action="open-verify">' + esc(t("auth.verify")) + "</button></div>"
      : "";
    var expiryBanner = (sub && sub.expiringSoon)
      ? '<div class="banner info">' + esc(t("sub.expiring", { n: sub.daysLeft })) + "</div>"
      : "";

    $("#view").innerHTML = '' +
      '<div class="page-head"><div>' +
        '<p class="eyebrow">' + esc(t("nav.me")) + "</p>" +
        '<h1 class="page-title">' + esc(t("me.title")) + "</h1>" +
      "</div></div>" +

      '<div class="panel account-panel"><div class="panel-title">' + esc(t("me.account")) + "</div>" + account + "</div>" +
      verifyBanner +

      subPanel +
      expiryBanner +

      '<div class="stats">' +
        '<div class="stat"><b>' + streak + "</b><span>" + esc(t("me.streak")) + "</span></div>" +
        '<div class="stat"><b>' + mastered + "</b><span>" + esc(t("me.mastered")) + "</span></div>" +
        '<div class="stat"><b>' + ALL.length + "</b><span>" + esc(t("me.total")) + "</span></div>" +
      "</div>" +

      '<div class="panel" style="padding-bottom:4px">' +
        '<div class="panel-title">' + esc(t("me.learned")) + " · " + pct + "%</div>" +
        '<div style="padding:2px 18px 16px"><div class="bar" style="height:8px"><i style="--p:' + pct + '%"></i></div></div>' +
      "</div>" +

      '<div class="panel">' +
        '<div class="panel-title">' + esc(t("me.settings")) + "</div>" +
        '<div class="row"><span class="row-label">🌏 ' + esc(t("me.language")) + "</span>" +
          '<button class="row-value" type="button" data-action="open-lang">' + esc(langMeta(state.lang).native) + " " + icon("chevron") + "</button></div>" +
        '<div class="row"><span class="row-label">🔤 ' + esc(t("me.pinyin")) + "</span>" +
          '<button class="switch" type="button" role="switch" aria-checked="' + state.pinyin + '" data-action="toggle" data-key="pinyin" aria-label="' + esc(t("me.pinyin")) + '"></button></div>' +
        '<div class="row"><span class="row-label">🐢 ' + esc(t("me.slow")) + "</span>" +
          '<button class="switch" type="button" role="switch" aria-checked="' + state.slow + '" data-action="toggle" data-key="slow" aria-label="' + esc(t("me.slow")) + '"></button></div>' +
        '<div class="row"><span class="row-label">🌙 ' + esc(t("me.dark")) + "</span>" +
          '<button class="switch" type="button" role="switch" aria-checked="' + (state.theme === "dark") + '" data-action="toggle" data-key="dark" aria-label="' + esc(t("me.dark")) + '"></button></div>' +
      "</div>" +

      '<div class="panel">' +
        '<div class="row"><span class="row-label">🗑️ ' + esc(t("me.reset")) + "</span>" +
          '<button class="row-value danger" type="button" data-action="reset">' + esc(t("me.resetAction")) + "</button></div>" +
      "</div>" +

      (user
        ? '<div class="panel"><button class="danger-row" type="button" data-action="open-delete">' +
          esc(t("auth.deleteAccount")) + "</button></div>"
        : "") +

      '<div class="about">' +
        "<h3>" + esc(t("me.about")) + "</h3>" +
        "<p>" + esc(t("me.aboutText")) + "</p>" +
        '<p class="note">' + esc(t("me.disclaimer")) + "</p>" +
      "</div>";
  }

  /* ---------------------------------------------------------- city guides */
  function cityCard(c) {
    var pre = window.HELLO_CHINA_PRELOAD && window.HELLO_CHINA_PRELOAD.cities && window.HELLO_CHINA_PRELOAD.cities[c.id];
    var cover = c.heroPhoto
      ? '<span class="city-art city-art-photo"><img src="' + esc(pre || mediaURL(c.heroPhoto, 480)) + '"' +
        (pre ? "" : ' srcset="' + esc(mediaSrcSet(c.heroPhoto)) + '" sizes="(max-width: 700px) 45vw, 220px"') +
        ' data-original="' + esc(mediaURL(c.heroPhoto)) + '"' +
        ' alt="' + esc(c.name[state.lang] || c.name.en) + '" loading="lazy" decoding="async"></span>'
      : '<span class="city-art">' + art(c.kind, c.palette) + "</span>";
    return '<button class="city-card" type="button" data-nav="city" data-city="' + c.id + '">' +
      cover +
      '<span class="city-body">' +
        '<span class="city-name">' + esc(c.name[state.lang] || c.name.en) + ' <em lang="zh-CN">' + esc(c.zh) + "</em></span>" +
        '<span class="city-tag">' + esc(c.tag[state.lang] || c.tag.en) + "</span>" +
        '<span class="city-meta">' + esc(t("spots.spotsCount", { n: c.attractions.length })) + " · " +
          esc(t("spots.hotelCount", { n: c.hotels.length })) + "</span>" +
      "</span>" +
    "</button>";
  }


  function mapPos(id) {
    var p = CITY_MAP[id];
    if (!p) return null;
    return {
      x: (((p[0] - 72) * 15.2 + 20) / 1000) * 100,
      y: (((54.5 - p[1]) * 18 + 20) / 720) * 100
    };
  }

  function chinaMapCanvasHTML() {
    var pins = CITIES.map(function (c) {
      var pos = mapPos(c.id);
      if (!pos) return "";
      var label = c.name[state.lang] || c.name.en || c.zh;
      var major = !!MAP_MAJOR[c.id];
      return '<button class="china-pin' + (major ? " major" : "") + '" type="button"' +
        ' style="left:' + pos.x.toFixed(2) + '%;top:' + pos.y.toFixed(2) + '%"' +
        ' data-nav="city" data-city="' + esc(c.id) + '"' +
        ' aria-label="' + esc(label) + '">' +
          '<span class="china-pin-dot" aria-hidden="true"></span>' +
          '<span class="china-pin-label" aria-hidden="true">' + esc(label) + "</span>" +
        "</button>";
    }).join("");
    return '<div class="china-map-canvas">' +
      '<img src="assets/img/china-map.svg" alt="" loading="lazy" decoding="async">' +
      '<div class="china-map-pins">' + pins + "</div>" +
    "</div>";
  }

  function chinaMapHTML() {
    return '<section class="china-map-card" aria-labelledby="chinaMapTitle">' +
      '<div class="china-map-head">' +
        '<div>' +
          '<p class="eyebrow">' + esc(t("spots.mapKicker")) + "</p>" +
          '<h2 class="china-map-title" id="chinaMapTitle">' + esc(t("spots.mapTitle")) + "</h2>" +
          '<p class="china-map-hint">' + esc(t("spots.mapHint")) + "</p>" +
        "</div>" +
        '<div class="china-map-actions">' +
          '<span class="china-map-count">' + esc(t("spots.cities")) + " · " + CITIES.length + "</span>" +
          '<button class="china-map-full" type="button" data-action="map-full" aria-label="' + esc(t("spots.mapFull")) + '" title="' + esc(t("spots.mapFull")) + '">' + icon("expand") + "</button>" +
        "</div>" +
      "</div>" +
      chinaMapCanvasHTML() +
    "</section>";
  }

  var mapFullZoom = 1;
  var mapFullReturnFocus = null;

  function applyMapZoom() {
    var stage = $("#mapFullStage");
    var canvas = stage && stage.querySelector(".china-map-canvas");
    var label = $("#mapZoomLabel");
    if (canvas) canvas.style.width = (mapFullZoom * 100) + "%";
    if (stage) stage.classList.toggle("zoomed", mapFullZoom > 1);
    if (label) label.textContent = Math.round(mapFullZoom * 100) + "%";
    var out = $("#mapZoomOut");
    if (out) out.disabled = mapFullZoom <= 1;
    var inc = $("#mapZoomIn");
    if (inc) inc.disabled = mapFullZoom >= 3;
  }

  function openMapFull() {
    var sheet = $("#mapFull");
    if (!sheet) return;
    mapFullReturnFocus = document.activeElement;
    mapFullZoom = 1;
    $("#mapFullKicker").textContent = t("spots.mapKicker");
    $("#mapFullTitle").textContent = t("spots.mapTitle");
    $("#mapFullHint").textContent = t("spots.mapFullHint");
    var resetLabel = $("#mapFull .map-zoom-reset");
    if (resetLabel) resetLabel.textContent = t("spots.mapReset");
    var closeLabel = $("#mapFullClose");
    if (closeLabel) closeLabel.setAttribute("aria-label", t("spots.mapClose"));
    $("#mapFullStage").innerHTML = chinaMapCanvasHTML();
    $("#mapFullStage").scrollTop = 0;
    $("#mapFullStage").scrollLeft = 0;
    sheet.hidden = false;
    document.body.classList.add("map-open");
    applyMapZoom();
    var close = $("#mapFullClose");
    if (close) close.focus();
  }

  function closeMapFull() {
    var sheet = $("#mapFull");
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    document.body.classList.remove("map-open");
    if (mapFullReturnFocus && typeof mapFullReturnFocus.focus === "function") mapFullReturnFocus.focus();
    mapFullReturnFocus = null;
  }

  function setMapZoom(next) {
    mapFullZoom = Math.max(1, Math.min(3, next));
    applyMapZoom();
  }

  function renderSpots() {
    $("#view").innerHTML = '' +
      '<div class="page-head">' +
        "<div>" +
          '<p class="eyebrow">' + esc(t("nav.spots")) + "</p>" +
          '<h1 class="page-title">' + esc(t("spots.title")) + "</h1>" +
          '<p class="page-sub">' + esc(t("spots.sub")) + "</p>" +
        "</div>" +
      "</div>" +
      chinaMapHTML() +
      '<div class="city-grid">' + CITIES.map(cityCard).join("") + "</div>";
  }

  function carouselHTML(a, cityId) {
    var name = (a.name && (a.name[state.lang] || a.name.en)) || "";
    var photos = a.photos || [];
    var pre = window.HELLO_CHINA_PRELOAD && window.HELLO_CHINA_PRELOAD.spots &&
      window.HELLO_CHINA_PRELOAD.spots[cityId + "/" + a.id];
    var controls = "";
    if (photos.length > 1) {
      controls = '<button class="carousel-btn prev" type="button" data-action="photo-prev" aria-label="Previous photo">‹</button>' +
        '<button class="carousel-btn next" type="button" data-action="photo-next" aria-label="Next photo">›</button>' +
        '<div class="spot-dots">' + photos.map(function (_, i) {
          return '<span class="spot-dot' + (i === 0 ? " active" : "") + '"></span>';
        }).join("") + "</div>";
    }
    return '<div class="spot-carousel">' +
      '<div class="spot-slides">' + photos.map(function (url, i) {
        var usePre = i === 0 && pre;
        return '<img src="' + esc(usePre ? pre : mediaURL(url, 800)) + '"' +
          (usePre ? "" : ' srcset="' + esc(mediaSrcSet(url)) + '" sizes="(max-width: 700px) 100vw, 680px"') +
          ' data-original="' + esc(mediaURL(url)) + '"' +
          ' alt="' + esc(name) + " " + (i + 1) +
          '" loading="lazy" decoding="async">';
      }).join("") + "</div>" + controls + "</div>";
  }

  function bindCarousels() {
    var list = document.querySelectorAll(".spot-carousel");
    for (var i = 0; i < list.length; i++) {
      (function (car) {
        var track = car.querySelector(".spot-slides");
        var dots = car.querySelectorAll(".spot-dot");
        if (!track || !dots.length) return;
        var sync = function () {
          var idx = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
          for (var j = 0; j < dots.length; j++) dots[j].classList.toggle("active", j === idx);
        };
        track.addEventListener("scroll", sync, { passive: true });
        sync();
      })(list[i]);
    }
  }

  function spotCard(c, a) {
    var ticket = !a.ticket || a.ticket === "free" ? t("spots.free") : a.ticket;
    var media = a.photos && a.photos.length
      ? carouselHTML(a, c.id)
      : '<div class="spot-art">' + art(a.kind, a.palette) + "</div>";
    var credit = a.photos && a.photos.length && a.photoCredit
      ? '<p class="spot-credit">' + esc(a.photoCredit) + "</p>"
      : "";
    return '<article class="spot-card">' +
      media + credit +
      '<div class="spot-body">' +
        '<h3 class="spot-name">' + esc(a.name[state.lang] || a.name.en) +
          ' <span lang="zh-CN">' + esc(a.zh) + "</span></h3>" +
        '<p class="spot-blurb">' + esc(a.blurb[state.lang] || a.blurb.en) + "</p>" +
        '<div class="spot-meta">' +
          "<span>⏱ " + esc(t("spots.hours", { h: fmtHours(a.hours) })) + "</span>" +
          "<span>🎫 " + esc(ticket) + "</span>" +
        "</div>" +
      "</div>" +
    "</article>";
  }

  function routeHTML(c) {
    var days = c.route.map(function (day, di) {
      var total = routeDayHours(day.stops);
      var stops = day.stops.map(function (st, i) {
        var a = c.attractions.filter(function (x) { return x.id === st.id; })[0];
        if (!a) return "";
        return '<li class="route-stop">' +
          '<span class="route-dot">' + (i + 1) + "</span>" +
          '<span class="route-stop-body"><b>' + esc(a.name[state.lang] || a.name.en) + "</b>" +
            "<small>" + esc(t("spots.hours", { h: fmtHours(st.hours) })) + " · " +
            esc(t({ walk: "spots.walk", metro: "spots.metro", taxi: "spots.taxi" }[st.transport] || "spots.walk")) + "</small></span>" +
        "</li>";
      }).join("");
      var stopLabel = day.stops.length === 1
        ? t("spots.stopsOne")
        : t("spots.stops", { n: day.stops.length });
      return '<div class="route-day">' +
        '<div class="route-day-head">' +
          '<span class="route-day-label">' + esc(t("spots.day", { n: di + 1 })) + "</span>" +
          '<span class="route-day-sum">' + esc(stopLabel) + " · " +
            esc(t("spots.total", { h: fmtHours(total) })) + "</span>" +
        "</div>" +
        '<ol class="route-list">' + stops + "</ol>" +
      "</div>";
    }).join("");
    return '<div class="route-card">' + days +
      '<p class="spots-note">' + esc(t("spots.routeNote")) + "</p></div>";
  }

  function hotelCard(h) {
    var stars = new Array(Math.max(0, h.stars || 0) + 1).join("★");
    var tags = h.tags.map(function (tag) {
      if (tag === "foreign") return '<span class="tag tag-jade">' + esc(t("spots.foreign")) + "</span>";
      if (tag === "metro") return '<span class="tag">' + esc(t("spots.nearMetro")) + "</span>";
      return "";
    }).join("");
    return '<article class="hotel-card">' +
      '<div class="hotel-top"><h3>' + esc(h.name) + "</h3>" +
        '<span class="hotel-stars" aria-hidden="true">' + stars + "</span></div>" +
      '<p class="hotel-zh" lang="zh-CN">' + esc(h.zh) + "</p>" +
      '<p class="hotel-area">' + esc(h.areaZh) + " · " + esc(h.area) + "</p>" +
      '<div class="hotel-tags">' + tags + "</div>" +
      '<div class="hotel-price">' + esc(t("spots.from")) + ' <b dir="ltr">' + esc(h.price) + "</b> " +
        "<small>" + esc(t("spots.perNight")) + "</small></div>" +
    "</article>";
  }

  function foodImageFor(f) {
    var text = ((f.en || "") + " " + (f.zh || "") + " " + (f.desc || "")).toLowerCase();
    if (/dumpling|bao|xiaolong|wonton|jiaozi|dim sum|shumai|baozi/.test(text)) return "dumplings";
    if (/noodle|mian|vermicelli|rice noodle|ramen|pasta/.test(text)) return "noodles";
    if (/hotpot|hot pot|soup|broth|stew|boiled/.test(text)) return "hotpot";
    if (/tea|wine|juice|drink|milk tea/.test(text)) return "tea";
    if (/tofu|doufu/.test(text)) return "tofu";
    if (/duck|goose/.test(text)) return "duck";
    if (/fish|seafood|shrimp|crab|oyster|clam|shell|eel|squid/.test(text)) return "seafood";
    if (/hawthorn|tanghulu|candied|glaze|red-bean|soybean flour|glutinous/.test(text)) return "dessert";
    if (/rice|sticky rice|fried rice/.test(text)) return "rice";
    if (/cake|dessert|sweet|tart|ice|mooncake|pastry|pudding/.test(text)) return "dessert";
    if (/duck|goose|pork|beef|lamb|chicken|meat|sausage|rib|skewer/.test(text)) return "meat";
    return "meat";
  }

  function foodCardHTML(f) {
    var kind = foodImageFor(f);
    var src = f.image ? mediaURL(f.image) : mediaURL("/uploads/real/food-" + kind + ".jpg");
    var thumb = f.image ? mediaURL(f.image, 480) : mediaURL("/uploads/real/food-" + kind + ".jpg", 480);
    return '<article class="food-card">' +
      '<span class="food-photo"><img src="' + esc(thumb) + '"' +
        ' data-original="' + esc(src) + '"' +
        ' alt="" loading="lazy" decoding="async"></span>' +
      '<div class="food-body">' +
        '<div class="food-head"><h3>' + esc(f.en) + '</h3><span lang="zh-CN">' + esc(f.zh) + "</span></div>" +
        '<p>' + esc(f.desc) + "</p>" +
        '<small class="food-credit">' + esc(f.credit || "Pexels") + "</small>" +
      "</div>" +
    "</article>";
  }

  function foodSectionHTML(c) {
    var list = (c.foods && c.foods.length ? c.foods : FOODS[c.id]) || [];
    if (!list.length) return "";
    return '<section class="section food-section">' +
      '<div class="section-head"><h2>' + esc(t("spots.food")) + "</h2></div>" +
      '<p class="spots-note">' + esc(t("spots.foodNote")) + "</p>" +
      '<div class="food-grid">' + list.map(foodCardHTML).join("") + "</div>" +
    "</section>";
  }

  function renderCity(id) {
    var c = cityById(id);
    if (!c) { go("spots"); return; }
    var intro = c.intro[state.lang] || c.intro.en;
    var pre = window.HELLO_CHINA_PRELOAD && window.HELLO_CHINA_PRELOAD.cities && window.HELLO_CHINA_PRELOAD.cities[c.id];
    var hero = c.heroPhoto
      ? '<div class="city-hero city-hero-photo"><img src="' + esc(pre || mediaURL(c.heroPhoto, 800)) + '"' +
        (pre ? "" : ' srcset="' + esc(mediaSrcSet(c.heroPhoto)) + '" sizes="100vw"') +
        ' data-original="' + esc(mediaURL(c.heroPhoto)) + '"' +
        ' alt="' + esc(c.name[state.lang] || c.name.en) + '" loading="eager" decoding="async"></div>'
      : '<div class="city-hero">' + art(c.kind, c.palette) + "</div>";
    var heroCredit = c.heroPhoto && c.heroPhotoCredit
      ? '<p class="city-credit">' + esc(c.heroPhotoCredit) + "</p>"
      : "";
    $("#view").innerHTML = '' +
      '<div class="page-head">' +
        '<button class="back-btn" type="button" data-action="back" data-back="spots" aria-label="' + esc(t("common.back")) + '">' + icon("back") + "</button>" +
        "<div>" +
          '<h1 class="page-title">' + esc(c.name[state.lang] || c.name.en) + "</h1>" +
          '<p class="page-sub">' + esc(c.tag[state.lang] || c.tag.en) + "</p>" +
        "</div>" +
      "</div>" +

      hero +
      '<div class="city-intro">' +
        '<span class="city-intro-zh" lang="zh-CN">' + esc(c.zh) + "</span>" +
        "<p>" + esc(intro) + "</p>" +
        heroCredit +
      "</div>" +

      '<section class="section">' +
        '<div class="section-head"><h2>' + esc(t("spots.attractions")) + "</h2></div>" +
        '<div class="spot-grid">' + c.attractions.map(function (a) { return spotCard(c, a); }).join("") + "</div>" +
      "</section>" +

      foodSectionHTML(c) +

      '<section class="section">' +
        '<div class="section-head"><h2>' + esc(t("spots.route")) + "</h2></div>" +
        routeHTML(c) +
      "</section>" +

      '<section class="section">' +
        '<div class="section-head"><h2>' + esc(t("spots.hotels")) + "</h2></div>" +
        '<div class="hotel-grid">' + c.hotels.map(hotelCard).join("") + "</div>" +
        '<p class="spots-note">' + esc(t("spots.hotelNote")) + "</p>" +
      "</section>";
    bindCarousels();
  }

  /* ---------------------------------------------------------- practice session */
  var sessionEl = null;

  function startSession(mode, scope) {
    var pool = scope === "all" ? ALL.slice() : (sceneById(scope) || SCENES[0]).phrases.slice();
    if (!pool.length) { toast(t("practice.empty")); return; }
    var limit = scope === "all" ? Math.min(12, pool.length) : pool.length;
    var items = shuffle(pool).slice(0, limit);
    state.session = {
      mode: mode, scope: scope, items: items, pos: 0,
      score: 0, known: 0, revealed: false, answered: false,
      picked: null, options: [], finished: false
    };
    touchStreak();
    go("session");
  }

  function buildOptions() {
    var s = state.session;
    var q = s.items[s.pos];
    var correct = q.tr[state.lang] || q.tr.en;
    var pool = s.items.filter(function (p) { return p.id !== q.id; });
    if (pool.length < 3) pool = ALL.filter(function (p) { return p.id !== q.id; });
    var seen = {};
    seen[normalize(correct)] = true;
    var distractors = [];
    shuffle(pool.slice()).forEach(function (p) {
      var txt = p.tr[state.lang] || p.tr.en;
      if (distractors.length < 3 && !seen[normalize(txt)]) {
        seen[normalize(txt)] = true;
        distractors.push(txt);
      }
    });
    var opts = distractors.map(function (txt) { return { text: txt, correct: false }; });
    opts.push({ text: correct, correct: true });
    s.options = shuffle(opts);
  }

  function renderSession() {
    $("#view").innerHTML = '<div class="session" id="sessionRoot"></div>';
    sessionEl = $("#sessionRoot");
    paintSession();
  }

  function paintSession() {
    var s = state.session;
    if (!s || !sessionEl) return;

    if (s.finished) {
      var total = s.items.length;
      var good = s.mode === "quiz" ? s.score : s.known;
      var pct = total ? Math.round(good / total * 100) : 0;
      sessionEl.innerHTML = '' +
        '<div class="result">' +
          '<div class="result-emoji">' + (pct >= 70 ? "🎉" : "🌱") + "</div>" +
          "<h2>" + esc(t("practice.done")) + "</h2>" +
          '<div class="score" dir="ltr">' + good + "<small> / " + total + "</small></div>" +
          "<p>" + esc(t("practice.scoreLabel")) + " · " + pct + "%</p>" +
          '<div class="btn-row" style="margin-top:24px">' +
            '<button class="btn ghost" type="button" data-action="exit-session">' + esc(t("nav.practice")) + "</button>" +
            '<button class="btn primary" type="button" data-action="retry">' + esc(t("practice.retry")) + "</button>" +
          "</div>" +
        "</div>";
      return;
    }

    var q = s.items[s.pos];
    var pctDone = Math.round(s.pos / s.items.length * 100);
    var head = '' +
      '<div class="session-top">' +
        '<button class="back-btn" type="button" data-action="exit-session" aria-label="' + esc(t("common.close")) + '">' + icon("back") + "</button>" +
        '<div class="bar"><i style="--p:' + pctDone + '%"></i></div>' +
        '<span class="session-counter" dir="ltr">' + (s.pos + 1) + " / " + s.items.length + "</span>" +
      "</div>";

    if (s.mode === "flash") {
      sessionEl.innerHTML = head +
        '<div class="stage">' +
          '<div class="flip" id="flipCard" data-action="flip" role="button" tabindex="0" aria-label="' + esc(t("practice.tapReveal")) + '">' +
            '<div class="flip-inner">' +
              '<div class="flip-face front">' +
                '<div class="q-zh" lang="zh-CN">' + esc(q.zh) + "</div>" +
                (state.pinyin ? '<div class="q-pinyin">' + esc(q.pinyin) + "</div>" : "") +
                '<div class="flip-hint">' + esc(t("practice.tapReveal")) + "</div>" +
                '<button class="round-btn" type="button" data-action="speak" data-id="' + q.id + '" aria-label="' + esc(t("common.speak")) + '" style="margin-top:8px">' + icon("play") + "</button>" +
              "</div>" +
              '<div class="flip-face back">' +
                '<div class="q-tr">' + esc(q.tr[state.lang] || q.tr.en) + "</div>" +
                '<div class="q-zh" lang="zh-CN" style="font-size:26px;opacity:.65">' + esc(q.zh) + "</div>" +
                '<div class="q-pinyin">' + esc(q.pinyin) + "</div>" +
              "</div>" +
            "</div>" +
          "</div>" +
          '<div class="btn-row">' +
            '<button class="btn ghost" type="button" data-action="skip">' + esc(t("practice.again")) + "</button>" +
            '<button class="btn primary" type="button" data-action="know">' + esc(t("practice.know")) + "</button>" +
          "</div>" +
        "</div>";
    } else {
      if (!s.options.length) buildOptions();
      var letters = ["A", "B", "C", "D"];
      sessionEl.innerHTML = head +
        '<div class="stage">' +
          '<div class="quiz-q">' +
            '<div class="q-zh" lang="zh-CN">' + esc(q.zh) + "</div>" +
            (state.pinyin ? '<div class="q-pinyin">' + esc(q.pinyin) + "</div>" : "") +
          "</div>" +
          '<p class="quiz-prompt">' + esc(t("quiz.prompt")) + "</p>" +
          '<div class="options">' +
            s.options.map(function (o, i) {
              var cls = "option";
              if (s.answered) {
                if (o.correct) cls += " correct";
                else if (i === s.picked) cls += " wrong";
              }
              return '<button class="' + cls + '" type="button" data-action="answer" data-opt="' + i + '"' + (s.answered ? " disabled" : "") + ">" +
                '<span class="bullet">' + letters[i] + "</span><span>" + esc(o.text) + "</span></button>";
            }).join("") +
          "</div>" +
          (s.answered
            ? '<div class="feedback ' + (s.options[s.picked] && s.options[s.picked].correct ? "ok" : "no") + '">' +
                (s.options[s.picked] && s.options[s.picked].correct
                  ? "✓ " + esc(t("practice.correct"))
                  : "× " + esc(t("practice.wrong")) + " " + esc(q.tr[state.lang] || q.tr.en)) +
              "</div>" +
              '<button class="btn primary block" type="button" data-action="next" style="margin-top:14px">' +
                esc(s.pos + 1 === s.items.length ? t("practice.seeResult") : t("practice.next")) + " →</button>"
            : "") +
        "</div>";
    }
  }

  function nextQuestion() {
    var s = state.session;
    s.pos++;
    s.revealed = false;
    s.answered = false;
    s.picked = null;
    s.options = [];
    if (s.pos >= s.items.length) s.finished = true;
    paintSession();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------------------------------------------------- language sheet */
  function openSheet() {
    var sheet = $("#sheet"), backdrop = $("#sheetBackdrop"), list = $("#langList");
    list.innerHTML = LANGS.map(function (l) {
      return '<button class="lang-item" type="button" role="radio" aria-checked="' + (l.code === state.lang) + '" data-action="set-lang" data-lang="' + l.code + '">' +
        '<span class="lang-code">' + l.short + "</span>" +
        "<span><span class=\"lang-native\">" + esc(l.native) + '</span><br><span class="lang-en">' + esc(l.en) + "</span></span>" +
        '<span class="lang-check">' + icon("check") + "</span>" +
      "</button>";
    }).join("");
    $("#authSheet").hidden = true;
    $("#subSheet").hidden = true;
    sheet.hidden = false;
    backdrop.hidden = false;
    $("#sheetTitle").textContent = t("me.language");
    sheet.focus();
  }

  function hideSheets() {
    $("#sheet").hidden = true;
    $("#authSheet").hidden = true;
    $("#subSheet").hidden = true;
    $("#resetSheet").hidden = true;
    $("#deleteSheet").hidden = true;
    $("#verifySheet").hidden = true;
    $("#sheetBackdrop").hidden = true;
  }

  function closeSheet() {
    hideSheets();
    var btn = $("#langBtn");
    if (btn) btn.focus();
  }

  /* ---------------------------------------------------------- render */
  function render() {
    state.route = parseHash();
    state.query = "";
    var r = state.route;

    document.querySelectorAll(".tab").forEach(function (tab) {
      var target = tab.getAttribute("data-nav");
      var active = false;
      if (target === "translate") active = r.name === "translate";
      else if (target === "spots") active = r.name === "spots" || r.name === "city";
      else if (target === "home") active = r.name === "home" || r.name === "scene";
      else if (target === "practice") active = r.name === "practice" || r.name === "session";
      else if (target === "me") active = r.name === "me";
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-current", active ? "page" : "false");
    });

    if (r.name === "home") renderHome();
    else if (r.name === "scene") renderScene(r.id);
    else if (r.name === "practice") renderPractice();
    else if (r.name === "translate") renderTranslate();
    else if (r.name === "spots") renderSpots();
    else if (r.name === "city") renderCity(r.id);
    else if (r.name === "session") {
      if (!state.session) { go("practice"); return; }
      renderSession();
      window.scrollTo(0, 0);
      return;
    } else if (r.name === "me") renderMe();

    window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------------- events */
  document.addEventListener("click", function (e) {
    var navEl = e.target.closest("[data-nav]");
    if (navEl) {
      closeMapFull();
      var dest = navEl.getAttribute("data-nav");
      if (dest === "scene") go("scene", navEl.getAttribute("data-scene"));
      else if (dest === "city") go("city", navEl.getAttribute("data-city"));
      else go(dest);
      return;
    }

    var el = e.target.closest("[data-action]");
    if (!el) return;
    var action = el.getAttribute("data-action");

    if (action === "photo-prev" || action === "photo-next") {
      var car = el.closest(".spot-carousel");
      if (car) {
        var track = car.querySelector(".spot-slides");
        if (track) {
          track.scrollBy({
            left: (action === "photo-next" ? 1 : -1) * track.clientWidth,
            behavior: "smooth"
          });
        }
      }
      return;
    }

    if (action === "speak" || action === "speak-slow") {
      e.stopPropagation();
      var p = phraseById(el.getAttribute("data-id"));
      if (p) speak(p.zh, action === "speak-slow" || state.slow);
      return;
    }

    if (action === "master") {
      var id = el.getAttribute("data-id");
      var next = !isMastered(id);
      if (next) { state.mastered[id] = true; toast(t("toast.mastered")); }
      else { delete state.mastered[id]; toast(t("toast.unmastered")); }
      save();
      el.setAttribute("aria-pressed", String(next));
      var card = el.closest(".phrase");
      if (card) card.setAttribute("data-mastered", String(next));
      return;
    }

    if (action === "back") {
      var backTo = el.getAttribute("data-back");
      if (backTo) { go(backTo); return; }
      if (history.length > 1) history.back(); else go("home");
      return;
    }

    if (action === "open-lang") { openSheet(); return; }
    if (action === "set-lang") {
      var code = el.getAttribute("data-lang");
      closeSheet();
      if (code !== state.lang) {
        stopMic();
        state.lang = code;
        save();
        if (state.session && !state.session.finished) {
          state.session.answered = false;
          state.session.picked = null;
          state.session.options = [];
        }
        applyChrome();
        applyTheme();
        render();
        toast(t("toast.lang"));
      }
      return;
    }

    if (action === "open-auth") { openAuth("login"); return; }
    if (action === "close-auth") { hideAuthSheet(); return; }
    if (action === "forgot") { requestPasswordReset(); return; }
    if (action === "close-reset") { hideResetSheet(); return; }
    if (action === "close-delete") { hideDeleteSheet(); return; }
    if (action === "confirm-delete") { confirmDeleteAccount(); return; }
    if (action === "open-delete") { openDeleteSheet(); return; }
    if (action === "open-verify") { openVerifySheet(); return; }
    if (action === "close-verify") { hideVerifySheet(); return; }
    if (action === "confirm-verify") { submitVerifyCode(); return; }
    if (action === "resend-verify") { resendVerificationEmail(); return; }
    if (action === "restore") { restorePurchases(); return; }
    if (action === "auth-mode") { setAuthMode(el.getAttribute("data-mode")); return; }
    if (action === "send-register-code") { sendRegisterCode(); return; }
    if (action === "open-sub") { openSub(state.subPlan); return; }
    if (action === "close-sub") { hideSubSheet(); return; }
    if (action === "pick-plan") {
      state.subPlan = el.getAttribute("data-plan");
      var list = $("#planList");
      if (list) list.innerHTML = planCardsHTML();
      return;
    }
    if (action === "buy") { buySubscription(); return; }
    if (action === "retry-api") { refreshSession().then(render); return; }
    if (action === "logout") { logoutAccount(); return; }

    if (action === "tr-reply" || action === "tr-swap") {
      state.tr.direction = state.tr.direction === "toUser" ? "toZh" : "toUser";
      state.tr.result = null;
      state.tr.errorKey = "";
      state.tr.text = "";
      state.tr.interim = "";
      if (state.route.name === "translate") renderTranslate();
      return;
    }
    if (action === "tr-again") { beginVoice(); return; }
    if (action === "tr-play") {
      var tr = state.tr.result;
      if (tr) {
        var rev = tr.direction === "toUser";
        speak(rev ? tr.translation : tr.zh, false, rev ? (SPEECH_LANG[state.lang] || "en-US") : "zh-CN");
      }
      return;
    }
    if (action === "tr-history") {
      var hidx = parseInt(el.getAttribute("data-idx"), 10);
      var entry = state.history[hidx];
      if (entry) {
        var hrev = entry.direction === "toUser";
        state.tr.result = {
          zh: entry.zh,
          pinyin: entry.pinyin,
          translation: entry.translation || "",
          direction: entry.direction || "toZh",
          src: entry.src,
          engine: "builtin"
        };
        state.tr.errorKey = "";
        state.tr.text = hrev ? entry.zh : entry.src;
        state.tr.direction = entry.direction || "toZh";
        renderTranslate();
        revealResult();
        speak(hrev ? entry.translation : entry.zh, false, hrev ? (SPEECH_LANG[state.lang] || "en-US") : "zh-CN");
      }
      return;
    }
    if (action === "tr-clear") {
      state.history = [];
      save();
      renderTranslate();
      return;
    }

    if (action === "map-full") { openMapFull(); return; }
    if (action === "map-close") { closeMapFull(); return; }
    if (action === "map-zoom-in") { setMapZoom(mapFullZoom + 0.25); return; }
    if (action === "map-zoom-out") { setMapZoom(mapFullZoom - 0.25); return; }
    if (action === "map-reset") { setMapZoom(1); return; }

    if (action === "toggle") {
      var key = el.getAttribute("data-key");
      if (key === "pinyin") state.pinyin = !state.pinyin;
      else if (key === "slow") state.slow = !state.slow;
      else if (key === "dark") state.theme = state.theme === "dark" ? "light" : "dark";
      save();
      if (key === "dark") applyTheme();
      render();
      return;
    }

    if (action === "practice-scene") {
      state.practiceScope = el.getAttribute("data-scene");
      go("practice");
      return;
    }

    if (action === "pick-mode") {
      state.practiceMode = el.getAttribute("data-mode");
      document.querySelectorAll("[data-action='pick-mode']").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === state.practiceMode));
      });
      return;
    }

    if (action === "pick-scope") {
      state.practiceScope = el.getAttribute("data-scope");
      document.querySelectorAll("[data-action='pick-scope']").forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-scope") === state.practiceScope));
      });
      return;
    }

    if (action === "start-session") {
      startSession(state.practiceMode || "flash", state.practiceScope || "all");
      return;
    }

    if (action === "flip") {
      var flip = $("#flipCard");
      if (flip) flip.classList.toggle("flipped");
      return;
    }

    if (action === "know") {
      var cur = state.session && state.session.items[state.session.pos];
      if (cur && !isMastered(cur.id)) { state.mastered[cur.id] = true; save(); }
      state.session.known++;
      nextQuestion();
      return;
    }

    if (action === "skip") { nextQuestion(); return; }

    if (action === "answer") {
      var s = state.session;
      if (!s || s.answered) return;
      var idx = parseInt(el.getAttribute("data-opt"), 10);
      s.picked = idx;
      s.answered = true;
      if (s.options[idx] && s.options[idx].correct) {
        s.score++;
        var qp = s.items[s.pos];
        if (!isMastered(qp.id)) { state.mastered[qp.id] = true; save(); }
      }
      paintSession();
      return;
    }

    if (action === "next") { nextQuestion(); return; }

    if (action === "retry") {
      var sess = state.session;
      startSession(sess.mode, sess.scope);
      return;
    }

    if (action === "exit-session") {
      state.session = null;
      go("practice");
      return;
    }

    if (action === "reset") {
      if (!window.confirm(t("me.resetAsk"))) return;
      state.mastered = {};
      state.streak = { count: 0, last: "" };
      save();
      render();
      toast(t("toast.reset"));
      return;
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if ($("#mapFull") && !$("#mapFull").hidden) { closeMapFull(); return; }
      if (!$("#sheet").hidden || !$("#authSheet").hidden || !$("#subSheet").hidden ||
          !$("#resetSheet").hidden || !$("#deleteSheet").hidden) { hideSheets(); return; }
    }
    if (e.key === "Enter" || e.key === " ") {
      if (e.target && e.target.closest && e.target.closest("button, input, textarea, select, a")) return;
      var flip = e.target && e.target.closest && e.target.closest("#flipCard");
      if (flip) { e.preventDefault(); flip.classList.toggle("flipped"); }
    }
  });

  $("#sheetBackdrop").addEventListener("click", hideSheets);
  $("#sheetClose").addEventListener("click", closeSheet);
  $("#langBtn").addEventListener("click", openSheet);
  var authForm = $("#authForm");
  if (authForm) authForm.addEventListener("submit", submitAuth);
  var resetForm = $("#resetForm");
  if (resetForm) resetForm.addEventListener("submit", submitReset);
  $("#themeBtn").addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    save();
    applyTheme();
    render();
  });

  var mapStage = $("#mapFullStage");
  if (mapStage) {
    var mapPinch = null;
    var mapPan = null;
    mapStage.addEventListener("touchstart", function (e) {
      if (e.touches && e.touches.length === 2) {
        mapPan = null;
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        mapPinch = { dist: Math.max(1, Math.hypot(dx, dy)), zoom: mapFullZoom };
      } else if (e.touches && e.touches.length === 1) {
        mapPinch = null;
        mapPan = {
          x: e.touches[0].clientX, y: e.touches[0].clientY,
          left: mapStage.scrollLeft, top: mapStage.scrollTop
        };
      } else {
        mapPinch = null;
        mapPan = null;
      }
    }, { passive: true });
    mapStage.addEventListener("touchmove", function (e) {
      if (!e.touches) return;
      if (mapPinch && e.touches.length === 2) {
        e.preventDefault();
        var dx = e.touches[0].clientX - e.touches[1].clientX;
        var dy = e.touches[0].clientY - e.touches[1].clientY;
        var dist = Math.max(1, Math.hypot(dx, dy));
        setMapZoom(mapPinch.zoom * (dist / mapPinch.dist));
        return;
      }
      if (mapPan && e.touches.length === 1) {
        var mx = e.touches[0].clientX - mapPan.x;
        var my = e.touches[0].clientY - mapPan.y;
        if (Math.abs(mx) > 2 || Math.abs(my) > 2) {
          e.preventDefault();
          mapStage.scrollLeft = mapPan.left - mx;
          mapStage.scrollTop = mapPan.top - my;
        }
      }
    }, { passive: false });
    mapStage.addEventListener("touchend", function () { mapPinch = null; mapPan = null; }, { passive: true });
    mapStage.addEventListener("touchcancel", function () { mapPinch = null; mapPan = null; }, { passive: true });
  }

  if (window.matchMedia) {
    var mq = window.matchMedia("(prefers-color-scheme: dark)");
    if (mq.addEventListener) mq.addEventListener("change", function () { if (state.theme === "auto") applyTheme(); });
  }

  window.addEventListener("hashchange", function () {
    var next = parseHash();
    if (next.name !== "session") state.session = null;
    if (next.name !== "translate") stopMic();
    render();
  });

  /* ---------------------------------------------------------- boot */
  try {
    var qlang = new URLSearchParams(location.search).get("lang");
    if (qlang && UI.strings[qlang]) { state.lang = qlang; save(); }
  } catch (e) { /* older browsers */ }

  async function handleAuthLinks() {
    var params;
    try { params = new URLSearchParams(location.search); } catch (e) { return; }
    var verify = params.get("verify");
    var reset = params.get("reset");
    if (verify) {
      try {
        await api("/api/auth/verify", { method: "POST", body: { token: verify } });
        await refreshAccount();
        toast(t("auth.verified"));
      } catch (e) {
        toast(t("api.error"));
      }
      cleanAuthQuery();
    } else if (reset) {
      state.resetToken = reset;
      openResetSheet();
      cleanAuthQuery();
    }
  }

  function cleanAuthQuery() {
    try {
      var url = new URL(location.href);
      url.searchParams.delete("verify");
      url.searchParams.delete("reset");
      history.replaceState(null, "", url.pathname + (url.search || "") + (url.hash || ""));
    } catch (e) { /* ignore */ }
  }

  function openResetSheet() {
    hideSheets();
    var err = $("#resetError");
    if (err) err.hidden = true;
    var form = $("#resetForm");
    if (form) form.reset();
    $("#resetSheet").hidden = false;
    $("#sheetBackdrop").hidden = false;
    $("#resetSheet").focus();
  }

  function openDeleteSheet() {
    if (!state.api.user) { openAuth("login"); return; }
    hideSheets();
    var err = $("#deleteError");
    if (err) err.hidden = true;
    var input = $("#deletePassword");
    if (input) input.value = "";
    $("#deleteSheet").hidden = false;
    $("#sheetBackdrop").hidden = false;
    $("#deleteSheet").focus();
  }

  applyChrome();
  applyTheme();
  if (!location.hash) location.replace("#/home");

  async function loadCities() {
    try {
      var base = window.HELLO_CHINA_API_BASE || "";
      var res = await fetch(base + "/api/cities", { cache: "no-store" });
      if (!res.ok) return;
      var data = await res.json();
      if (data && Array.isArray(data.cities) && data.cities.length) {
        CITIES = data.cities;
        CITY_DATA.cities = data.cities;
      }
    } catch (e) { /* keep the bundled city guides offline */ }
  }

  (async function boot() {
    await refreshSession();
    await loadCities();
    await handleAuthLinks();
    render();
    if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
      navigator.serviceWorker.register("./sw.js").catch(function () { /* optional */ });
    }
  })();
})();
