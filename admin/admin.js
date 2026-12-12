/* 中国行 · China Travel — operations console */
(function () {
  "use strict";

  var TOKEN_KEY = "hello-china.admin.token";
  var USER_KEY = "hello-china.admin.user";
  var state = {
    token: localStorage.getItem(TOKEN_KEY) || "",
    user: null,
    view: "overview",
    users: [],
    query: "",
    overview: null,
    settings: null,
    cities: [],
    cityDraft: null,
    cityLang: "en",
    citySection: "basics",
    cityAttrIndex: 0,
    cityAttrLang: "en",
    cityFoodIndex: 0
  };
  try { state.user = JSON.parse(localStorage.getItem(USER_KEY) || "null"); } catch (e) { state.user = null; }

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/</g, "&lt;")
      .replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  };

  function toast(msg) {
    var el = $("#toast");
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { el.hidden = true; }, 2400);
  }

  function apiBase() {
    return (window.HELLO_CHINA_API_BASE || "").replace(/\/+$/, "");
  }

  function apiURL(path) {
    return apiBase() + path;
  }

  function mediaURL(path) {
    if (!path) return "";
    if (/^(?:https?:)?\/\//.test(path) || path.indexOf("data:") === 0) return path;
    return apiBase() + (path.charAt(0) === "/" ? path : "/" + path);
  }

  async function api(path, opts) {
    opts = opts || {};
    var headers = { "Content-Type": "application/json" };
    if (state.token) headers.Authorization = "Bearer " + state.token;
    var res = await fetch(apiURL(path), {
      method: opts.method || "GET",
      headers: headers,
      cache: "no-store",
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
    var data = {};
    try { data = await res.json(); } catch (e) { /* empty */ }
    if (res.status === 401) {
      if (path.indexOf("/login") !== -1) {
        throw new Error(data.error === "invalid_credentials"
          ? "Invalid email or password."
          : (data.message || data.error || "Sign-in failed."));
      }
      logout();
      throw new Error("Session expired, please sign in again.");
    }
    if (res.status === 429) {
      throw new Error(data.message || "Too many attempts. Try again later.");
    }
    if (!res.ok) throw new Error(data.message || data.error || "Request failed");
    return data;
  }

  function fmtDate(iso) {
    if (!iso) return "—";
    var d = new Date(iso);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
  }
  function fmtDateTime(iso) {
    if (!iso) return "—";
    return new Date(iso).toLocaleString(undefined, { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
  }
  function money(cents) { return "$" + (Number(cents || 0) / 100).toFixed(2); }

  /* ---------------- auth ---------------- */
  function showApp() {
    $("#loginView").hidden = true;
    $("#appView").hidden = false;
    $("#adminEmail").textContent = state.user ? state.user.email : "";
    navigate(state.view || "overview");
  }

  function showLogin() {
    $("#loginView").hidden = false;
    $("#appView").hidden = true;
  }

  function logout() {
    state.token = "";
    state.user = null;
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    showLogin();
  }

  async function checkApi() {
    var el = $("#apiStatus");
    if (!el) return;
    el.className = "api-status";
    el.textContent = "Checking API at " + location.origin + "…";
    try {
      var res = await fetch(apiURL("/api/health"), { cache: "no-store" });
      if (!res.ok) throw new Error("HTTP " + res.status);
      var data = await res.json();
      el.textContent = "API connected · " + location.host + " · " + new Date(data.time).toLocaleTimeString();
      el.classList.add("ok");
    } catch (e) {
      el.textContent = "API unreachable at " + location.origin +
        ". Start the server on port 8787 and open http://127.0.0.1:8787/admin directly.";
      el.classList.add("bad");
    }
  }

  $("#loginForm").addEventListener("submit", async function (e) {
    e.preventDefault();
    $("#loginError").hidden = true;
    var email = $("#loginEmail").value.trim();
    var password = $("#loginPassword").value;
    if (!email) {
      $("#loginError").textContent = "Enter the admin email.";
      $("#loginError").hidden = false;
      $("#loginEmail").focus();
      return;
    }
    if (!password) {
      $("#loginError").textContent = "Enter the admin password.";
      $("#loginError").hidden = false;
      $("#loginPassword").focus();
      return;
    }
    var btn = e.target.querySelector("button");
    btn.disabled = true;
    try {
      var out = await api("/api/admin/login", {
        method: "POST",
        body: { email: email, password: password }
      });
      state.token = out.token;
      state.user = out.user;
      localStorage.setItem(TOKEN_KEY, out.token);
      localStorage.setItem(USER_KEY, JSON.stringify(out.user));
      showApp();
    } catch (err) {
      var msg = err && err.message ? err.message : "Sign-in failed.";
      if (/Failed to fetch|NetworkError|Load failed/i.test(msg)) {
        msg = "Cannot reach the API at " + location.origin + ". Is the server running on port 8787?";
      }
      $("#loginError").textContent = msg;
      $("#loginError").hidden = false;
    } finally {
      btn.disabled = false;
    }
  });

  $("#logoutBtn").addEventListener("click", logout);
  $("#refreshBtn").addEventListener("click", function () { navigate(state.view); });

  /* ---------------- navigation ---------------- */
  document.querySelectorAll("#nav button").forEach(function (b) {
    b.addEventListener("click", function () { navigate(b.getAttribute("data-view")); });
  });

  var TITLES = {
    overview: ["Overview", "Usage, signups and revenue at a glance."],
    users: ["Users", "Accounts, quotas and subscriptions."],
    subscriptions: ["Subscriptions", "All purchases, refunds and entitlements."],
    translations: ["Translations", "Latest translation activity."],
    cities: ["Cities", "Reorder and edit the hot-city guides shown in the app."],
    emails: ["Emails", "Verification, password reset and expiry reminders."],
    audit: ["Audit log", "Administrator actions."],
    security: ["Security", "Admin login attempts, rate limits and lockouts."],
    settings: ["Settings", "Free quotas, billing and integrations."]
  };

  function navigate(view) {
    state.view = view;
    document.querySelectorAll("#nav button").forEach(function (b) {
      b.classList.toggle("active", b.getAttribute("data-view") === view);
    });
    var meta = TITLES[view] || TITLES.overview;
    $("#viewTitle").textContent = meta[0];
    $("#viewSub").textContent = meta[1];
    var content = $("#content");
    content.innerHTML = '<div class="empty">Loading…</div>';
    if (view === "overview") renderOverview();
    else if (view === "users") renderUsers();
    else if (view === "subscriptions") renderSubscriptions();
    else if (view === "translations") renderTranslations();
    else if (view === "cities") renderCities();
    else if (view === "emails") renderEmails();
    else if (view === "audit") renderAudit();
    else if (view === "security") renderSecurity();
    else if (view === "settings") renderSettings();
  }

  /* ---------------- overview ---------------- */
  async function renderOverview() {
    var data;
    try { data = await api("/api/admin/overview"); }
    catch (err) { $("#content").innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; return; }
    var o = data.overview;
    state.overview = o;
    var max = Math.max(1, Math.max.apply(null, o.daily.map(function (d) { return d.count; })));
    var chart = o.daily.map(function (d) {
      var h = Math.round(d.count / max * 100);
      return '<div class="col"><div class="bar" style="height:' + Math.max(2, h) + '%"><i>' + d.count + "</i></div>" +
        '<span class="day">' + d.day.slice(5) + "</span></div>";
    }).join("");

    var recent = o.recent.map(function (t) {
      return "<tr><td>" + esc(fmtDateTime(t.created_at)) + "</td><td>" + esc(t.email || "Guest") + "</td>" +
        '<td class="zh">' + esc(t.zh) + "</td><td>" + esc(t.source) + "</td>" +
        "<td><span class='badge'>" + esc(t.engine) + "</span></td></tr>";
    }).join("") || '<tr><td colspan="5" class="empty">No translations yet.</td></tr>';

    $("#content").innerHTML = '' +
      '<div class="stats">' +
        '<div class="stat"><span>Users</span><b>' + o.users + "</b><small>+" + o.newUsers + " today</small></div>" +
        '<div class="stat"><span>Translations today</span><b>' + o.transToday + "</b><small>" + o.trans7 + " in 7 days</small></div>" +
        '<div class="stat"><span>Active subscriptions</span><b>' + o.activeSubs + "</b><small>incl. sandbox</small></div>" +
        '<div class="stat"><span>Active revenue</span><b>' + money(o.revenueCents) + "</b><small>active periods</small></div>" +
      "</div>" +
      '<div class="panel"><div class="panel-head"><h2>Translations · last 14 days</h2><span>Guest + members</span></div>' +
        '<div class="chart">' + chart + "</div></div>" +
      '<div class="panel"><div class="panel-head"><h2>Latest translations</h2><span>Live feed</span></div>' +
        '<div class="table-wrap"><table><thead><tr><th>When</th><th>User</th><th>Chinese</th><th>Source</th><th>Engine</th></tr></thead>' +
        "<tbody>" + recent + "</tbody></table></div></div>";
  }

  /* ---------------- users ---------------- */
  function userRows() {
    if (!state.users.length) return '<tr><td colspan="6" class="empty">No users found.</td></tr>';
    return state.users.map(function (u) {
      var plan = u.subscription
        ? '<span class="badge green">Pro · to ' + esc(u.subscription.lastDay) + "</span>"
        : '<span class="badge">Free</span>';
      var status = u.status === "blocked"
        ? '<span class="badge red">Blocked</span>' : '<span class="badge green">Active</span>';
      var actions = '<div class="row-actions">' +
        '<button class="mini" data-act="grant" data-plan="day" data-id="' + u.id + '">1d</button>' +
        '<button class="mini" data-act="grant" data-plan="week" data-id="' + u.id + '">7d</button>' +
        '<button class="mini" data-act="grant" data-plan="month" data-id="' + u.id + '">30d</button>' +
        '<button class="mini" data-act="reset" data-id="' + u.id + '">Reset</button>' +
        (u.subscription ? '<button class="mini danger" data-act="revoke" data-id="' + u.id + '">Revoke</button>' : "") +
        '<button class="mini ' + (u.status === "blocked" ? "" : "danger") + '" data-act="status" data-status="' +
          (u.status === "blocked" ? "active" : "blocked") + '" data-id="' + u.id + '">' +
          (u.status === "blocked" ? "Unblock" : "Block") + "</button></div>";
      return "<tr><td><b>" + esc(u.email) + "</b> " +
        (u.email_verified ? '<span class="badge green">verified</span>' : '<span class="badge amber">unverified</span>') +
        "<br><small class=\"muted\">" + esc(u.name || "—") + "</small></td>" +
        "<td>" + status + "</td><td>" + plan + "</td>" +
        "<td>" + (u.usedToday || 0) + " / " + (state.overview ? state.overview.dailyLimit : 10) + "</td>" +
        "<td>" + esc(fmtDate(u.created_at)) + "</td><td>" + actions + "</td></tr>";
    }).join("");
  }

  async function loadUsers() {
    var data = await api("/api/admin/users?q=" + encodeURIComponent(state.query));
    state.users = data.users;
    if (!state.overview) {
      try { state.overview = (await api("/api/admin/overview")).overview; } catch (e) { /* ignore */ }
    }
    var tbody = $("#userRows");
    if (tbody) tbody.innerHTML = userRows();
  }

  async function renderUsers() {
    $("#content").innerHTML = '' +
      '<div class="toolbar"><input class="search" id="userSearch" placeholder="Search email or name…" value="' + esc(state.query) + '">' +
        '<span class="muted" id="userCount"></span></div>' +
      '<div class="panel"><div class="table-wrap"><table><thead><tr><th>User</th><th>Status</th><th>Plan</th><th>Today</th><th>Joined</th><th>Actions</th></tr></thead>' +
      '<tbody id="userRows"><tr><td colspan="6" class="empty">Loading…</td></tr></tbody></table></div></div>';
    var input = $("#userSearch");
    var timer = null;
    input.addEventListener("input", function () {
      state.query = input.value.trim();
      clearTimeout(timer);
      timer = setTimeout(function () { loadUsers().catch(function (e) { toast(e.message); }); }, 300);
    });
    try { await loadUsers(); $("#userCount").textContent = state.users.length + " accounts"; }
    catch (err) { toast(err.message); }
  }

  /* ---------------- subscriptions ---------------- */
  async function renderSubscriptions() {
    var data;
    try { data = await api("/api/admin/subscriptions"); }
    catch (err) { $("#content").innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; return; }
    var rows = data.subscriptions.map(function (s) {
      var active = s.status === "active" && new Date(s.expires_at) > new Date();
      var actions = active
        ? '<button class="mini danger" data-act="refund" data-id="' + s.id + '">Refund</button>'
        : "";
      return "<tr><td>" + esc(s.email || s.user_id) + "</td>" +
        "<td>" + esc(s.plan) + " · " + s.days + "d</td>" +
        "<td><span class='badge'>" + esc(s.provider) + "</span></td>" +
        "<td>" + esc(fmtDate(s.started_at)) + "</td>" +
        "<td>" + esc(fmtDate(s.expires_at)) + " <small class='muted'>(last " + esc(s.lastDay) + ")</small></td>" +
        "<td>" + (active ? '<span class="badge green">Active</span>' : '<span class="badge">' + esc(s.status) + "</span>") + "</td>" +
        "<td>" + money(s.amount_cents) + "</td><td>" + actions + "</td></tr>";
    }).join("") || '<tr><td colspan="8" class="empty">No subscriptions yet.</td></tr>';

    $("#content").innerHTML = '<div class="panel"><div class="table-wrap"><table><thead><tr>' +
      "<th>User</th><th>Plan</th><th>Provider</th><th>Started</th><th>Expires</th><th>Status</th><th>Amount</th><th></th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div></div>";
  }

  /* ---------------- translations ---------------- */
  async function renderTranslations() {
    var data;
    try { data = await api("/api/admin/translations?limit=100"); }
    catch (err) { $("#content").innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; return; }
    var rows = data.translations.map(function (t) {
      return "<tr><td>" + esc(fmtDateTime(t.created_at)) + "</td>" +
        "<td>" + esc(t.email || (t.device_id ? "Guest · " + t.device_id.slice(0, 8) : "Guest")) + "</td>" +
        '<td class="zh">' + esc(t.zh) + "</td><td>" + esc(t.source) + "</td>" +
        "<td><span class='badge'>" + esc(t.engine) + "</span></td>" +
        "<td>" + esc(t.plan) + "</td></tr>";
    }).join("") || '<tr><td colspan="6" class="empty">No translations yet.</td></tr>';

    $("#content").innerHTML = '<div class="panel"><div class="table-wrap"><table><thead><tr>' +
      "<th>When</th><th>User</th><th>Chinese</th><th>Source</th><th>Engine</th><th>Plan</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div></div>";
  }

  /* ---------------- emails ---------------- */
  async function renderEmails() {
    var data;
    try { data = await api("/api/admin/emails"); }
    catch (err) { $("#content").innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; return; }
    var rows = data.emails.map(function (e) {
      return '<div class="mail">' +
        '<div class="mail-head"><b>' + esc(e.to_email) + "</b>" +
        '<span class="badge">' + esc(e.kind) + "</span>" +
        '<span class="muted">' + esc(fmtDateTime(e.created_at)) + "</span></div>" +
        '<div class="mail-sub">' + esc(e.subject) + "</div>" +
        "<details><summary>View body</summary><pre>" + esc(e.body) + "</pre></details></div>";
    }).join("") || '<div class="empty">No emails yet.</div>';
    $("#content").innerHTML = '<div class="panel"><div class="panel-head"><h2>Outbox</h2>' +
      '<span>Used for verification, password reset and expiry reminders</span></div>' + rows + "</div>";
  }

  /* ---------------- audit ---------------- */
  async function renderAudit() {
    var data;
    try { data = await api("/api/admin/audit"); }
    catch (err) { $("#content").innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; return; }
    var rows = data.audit.map(function (a) {
      return "<tr><td>" + esc(fmtDateTime(a.created_at)) + "</td>" +
        "<td>" + esc(a.admin_email || a.admin_id || "—") + "</td>" +
        "<td><span class='badge'>" + esc(a.action) + "</span></td>" +
        "<td>" + esc(a.target || "—") + "</td>" +
        "<td><small class='muted'>" + esc(a.meta || "") + "</small></td></tr>";
    }).join("") || '<tr><td colspan="5" class="empty">No admin actions yet.</td></tr>';
    $("#content").innerHTML = '<div class="panel"><div class="table-wrap"><table><thead><tr>' +
      "<th>When</th><th>Admin</th><th>Action</th><th>Target</th><th>Meta</th>" +
      "</tr></thead><tbody>" + rows + "</tbody></table></div></div>";
  }

  /* ---------------- cities ---------------- */
  var CITY_LANGS = [
    ["en", "English"], ["es", "Español"], ["ja", "日本語"], ["ko", "한국어"],
    ["fr", "Français"], ["de", "Deutsch"], ["ru", "Русский"], ["ar", "العربية"]
  ];

  async function renderCities() {
    var data;
    try { data = await api("/api/admin/cities"); }
    catch (err) { $("#content").innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; return; }
    state.cities = data.cities || [];
    var rows = state.cities.map(function (c, i) {
      return '<div class="city-row">' +
        '<input class="city-pos-input" type="number" inputmode="numeric" min="1" max="' + state.cities.length + '" step="1" value="' + (i + 1) + '" data-id="' + esc(c.id) + '" aria-label="City order" title="Type a number to reorder">' +
        '<div class="city-copy"><b>' + esc((c.name && c.name.en) || c.id) + ' <em lang="zh-CN">' + esc(c.zh) + "</em></b>" +
          '<small>' + ((c.attractions || []).length) + " spots · " + esc((c.intro && c.intro.en) || "") + "</small></div>" +
        '<div class="city-actions">' +
          '<button class="mini" data-act="city-up" data-id="' + esc(c.id) + '" aria-label="Move up"' + (i === 0 ? " disabled" : "") + ">↑</button>" +
          '<button class="mini" data-act="city-down" data-id="' + esc(c.id) + '" aria-label="Move down"' + (i === state.cities.length - 1 ? " disabled" : "") + ">↓</button>" +
          '<button class="mini" data-act="city-edit" data-id="' + esc(c.id) + '">Edit content</button>' +
        "</div></div>";
    }).join("") || '<div class="empty">No cities.</div>';

    $("#content").innerHTML = '<div class="panel"><div class="panel-head"><h2>Hot cities</h2>' +
      "<span>The order controls the Spots tab in the app</span></div>" + rows +
      '<p class="muted" style="margin:14px 0 0;font-size:12px">Type a number in the box to move a city directly to that position, or use ↑ / ↓.</p></div>';
  }

  async function moveCity(id, delta) {
    var ids = state.cities.map(function (c) { return c.id; });
    var from = ids.indexOf(id);
    var to = from + delta;
    if (from < 0 || to < 0 || to >= ids.length) return;
    await setCityOrder(id, to + 1);
  }

  async function setCityOrder(id, position) {
    var ids = state.cities.map(function (c) { return c.id; });
    var from = ids.indexOf(id);
    var to = Math.min(Math.max(1, Math.round(position)), ids.length) - 1;
    if (from < 0 || to === from) return false;
    ids.splice(from, 1);
    ids.splice(to, 0, id);
    await api("/api/admin/cities/reorder", { method: "POST", body: { ids: ids } });
    toast("Moved to position " + (to + 1));
    await renderCities();
    return true;
  }

  function renderCityTabs() {
    $("#cityTabs").innerHTML = CITY_LANGS.map(function (item) {
      return '<button type="button" data-city-lang="' + item[0] + '" role="tab" class="' +
        (state.cityLang === item[0] ? "active" : "") + '">' + item[1] + "</button>";
    }).join("");
  }

  function fillCityFields() {
    var d = state.cityDraft;
    var lang = state.cityLang;
    $("#cityZh").value = d.zh || "";
    $("#cityName").value = (d.name && d.name[lang]) || "";
    $("#cityTag").value = (d.tag && d.tag[lang]) || "";
    $("#cityIntro").value = (d.intro && d.intro[lang]) || "";
    $("#cityHeroCredit").value = d.heroPhotoCredit || "";
    renderCityHeroPreview();
    var rtl = lang === "ar";
    $("#cityName").dir = rtl ? "rtl" : "ltr";
    $("#cityTag").dir = rtl ? "rtl" : "ltr";
    $("#cityIntro").dir = rtl ? "rtl" : "ltr";
  }

  function renderCityHeroPreview() {
    var d = state.cityDraft;
    var box = $("#cityHeroPreview");
    if (!d || !box) return;
    box.innerHTML = d.heroPhoto
      ? '<img src="' + esc(mediaURL(d.heroPhoto)) + '" alt="">'
      : '<span>Using SVG illustration</span>';
    var remove = $("#cityHeroRemove");
    if (remove) remove.disabled = !d.heroPhoto;
  }

  async function uploadCityHero(file) {
    if (!file || !state.cityDraft) return;
    if (file.size > 8 * 1024 * 1024) { toast("Cover photo must be under 8 MB"); return; }
    syncCityFields();
    toast("Uploading cover photo…");
    try {
      var res = await fetch(apiURL("/api/admin/uploads"), {
        method: "POST",
        headers: { "Content-Type": file.type || "application/octet-stream", Authorization: "Bearer " + state.token },
        body: file
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.status === 401) { logout(); return; }
      if (!res.ok) { toast(data.message || "Upload failed"); return; }
      state.cityDraft.heroPhoto = data.url;
      renderCityHeroPreview();
      toast("Cover photo updated");
    } catch (e) { toast("Upload failed"); }
  }

  function syncCityFields() {
    var d = state.cityDraft;
    if (!d) return;
    var lang = state.cityLang;
    d.zh = $("#cityZh").value.trim();
    d.name = d.name || {};
    d.tag = d.tag || {};
    d.intro = d.intro || {};
    d.name[lang] = $("#cityName").value.trim();
    d.tag[lang] = $("#cityTag").value.trim();
    d.intro[lang] = $("#cityIntro").value.trim();
    d.heroPhotoCredit = $("#cityHeroCredit").value.trim();
  }

  function switchCityLang(lang) {
    if (lang === state.cityLang) return;
    syncCityFields();
    state.cityLang = lang;
    renderCityTabs();
    fillCityFields();
  }

  function cityLangLabel(code) {
    for (var i = 0; i < CITY_LANGS.length; i++) {
      if (CITY_LANGS[i][0] === code) return CITY_LANGS[i][1];
    }
    return code;
  }

  function renderCitySections() {
    document.querySelectorAll("#citySections [data-city-section]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-city-section") === state.citySection);
    });
    ["basics", "attractions", "itinerary", "hotels", "foods"].forEach(function (section) {
      var el = $("#city" + section.charAt(0).toUpperCase() + section.slice(1));
      if (el) el.hidden = section !== state.citySection;
    });
    if (state.citySection === "basics") {
      renderCityTabs();
      fillCityFields();
    } else if (state.citySection === "attractions") {
      renderAttractionsEditor();
    } else if (state.citySection === "itinerary") {
      renderItineraryEditor();
    } else if (state.citySection === "hotels") {
      renderHotelsEditor();
    } else {
      renderFoodsEditor();
    }
  }

  function syncCitySection() {
    if (!state.cityDraft) return;
    if (state.citySection === "basics") syncCityFields();
    else if (state.citySection === "attractions") syncAttractionFields();
    else if (state.citySection === "itinerary") syncItineraryFromDom();
    else if (state.citySection === "hotels") syncHotelsFromDom();
    else syncFoodsFromDom();
  }

  function setCitySection(section) {
    if (section === state.citySection) return;
    syncCitySection();
    state.citySection = section;
    renderCitySections();
  }

  function renderAttractionsEditor() {
    var d = state.cityDraft;
    if (!d || !d.attractions || !d.attractions.length) {
      $("#cityAttractions").innerHTML = '<p class="muted">No attractions.</p>';
      return;
    }
    var idx = Math.min(Math.max(0, state.cityAttrIndex), d.attractions.length - 1);
    state.cityAttrIndex = idx;
    var a = d.attractions[idx];
    var lang = state.cityAttrLang;
    var rtl = lang === "ar" ? "rtl" : "ltr";
    var photos = a.photos || [];
    $("#cityAttractions").innerHTML =
      '<div class="editor-toolbar"><label>Attraction <select id="attrPick">' +
        d.attractions.map(function (x, i) {
          return '<option value="' + i + '"' + (i === idx ? " selected" : "") + ">" +
            esc((x.name && x.name.en) || x.id) + "</option>";
        }).join("") + "</select></label>" +
        '<button type="button" class="mini" data-add-attraction>+ Add</button>' +
        '<button type="button" class="mini danger" data-remove-attraction' + (d.attractions.length <= 1 ? " disabled" : "") + ">Delete</button>" +
      "</div>" +
      '<div class="city-tabs" id="attrLangs">' +
        CITY_LANGS.map(function (item) {
          return '<button type="button" data-attr-lang="' + item[0] + '" class="' +
            (lang === item[0] ? "active" : "") + '">' + item[1] + "</button>";
        }).join("") + "</div>" +
      '<div class="editor-two">' +
        '<label class="field"><span>Chinese name</span><input id="attrZh" maxlength="30" dir="ltr" value="' + esc(a.zh) + '"></label>' +
        '<label class="field"><span>Ticket</span><input id="attrTicket" maxlength="30" value="' + esc(a.ticket) + '"></label>' +
      "</div>" +
      '<label class="field"><span>Visit hours</span><input id="attrHours" type="number" min="0.5" max="24" step="0.5" value="' + esc(a.hours) + '"></label>' +
      '<label class="field"><span>Name · ' + cityLangLabel(lang) + '</span><input id="attrName" maxlength="80" dir="' + rtl + '" value="' + esc((a.name && a.name[lang]) || "") + '"></label>' +
      '<label class="field"><span>Introduction · ' + cityLangLabel(lang) + '</span><textarea id="attrBlurb" rows="4" maxlength="500" dir="' + rtl + '">' + esc((a.blurb && a.blurb[lang]) || "") + "</textarea></label>" +
      '<div class="photo-editor">' +
        '<div class="photo-editor-head"><b>Photos</b>' +
          '<label class="mini upload-btn">Upload photos<input id="attrPhotos" type="file" accept="image/jpeg,image/png,image/webp" multiple hidden></label></div>' +
        '<div class="photo-grid">' +
          photos.map(function (url) {
            return '<div class="photo-thumb"><img src="' + esc(mediaURL(url)) + '" alt="">' +
              '<button type="button" data-remove-photo="' + esc(url) + '" aria-label="Remove photo">×</button></div>';
          }).join("") +
        "</div>" +
        '<p class="muted editor-note">JPEG / PNG / WebP · max 8 MB each · up to 40 photos. First photo is the cover.</p>' +
      "</div>" +
      '<label class="field"><span>Photo credit</span><input id="attrCredit" maxlength="300" value="' + esc(a.photoCredit || "") + '"></label>' +
      '<p class="muted editor-note">New attractions start with English placeholders. Switch language tabs to translate before publishing.</p>';

    $("#attrPick").addEventListener("change", function () {
      syncAttractionFields();
      state.cityAttrIndex = Number(this.value);
      renderAttractionsEditor();
    });
    $("#attrLangs").addEventListener("click", function (e) {
      var btn = e.target.closest("[data-attr-lang]");
      if (!btn) return;
      syncAttractionFields();
      state.cityAttrLang = btn.getAttribute("data-attr-lang");
      renderAttractionsEditor();
    });
    ["attrZh", "attrTicket", "attrHours", "attrName", "attrBlurb", "attrCredit"].forEach(function (id) {
      var el = $("#" + id);
      if (el) el.addEventListener("input", syncAttractionFields);
    });
    var photosInput = $("#attrPhotos");
    if (photosInput) photosInput.addEventListener("change", function () { uploadAttractionPhotos(this.files); });
  }

  async function uploadAttractionPhotos(files) {
    var d = state.cityDraft;
    if (!d || !d.attractions) return;
    syncAttractionFields();
    var a = d.attractions[state.cityAttrIndex];
    if (!a) return;
    a.photos = a.photos || [];
    var list = Array.prototype.slice.call(files || []).slice(0, Math.max(0, 8 - a.photos.length));
    if (!list.length) { toast("Photo limit reached (8)"); return; }
    toast("Uploading photos…");
    for (var i = 0; i < list.length; i++) {
      var file = list[i];
      if (file.size > 8 * 1024 * 1024) { toast(file.name + " is larger than 8 MB"); continue; }
      try {
        var res = await fetch(apiURL("/api/admin/uploads"), {
          method: "POST",
          headers: { "Content-Type": file.type || "application/octet-stream", Authorization: "Bearer " + state.token },
          body: file
        });
        var data = await res.json().catch(function () { return {}; });
        if (res.status === 401) { logout(); return; }
        if (!res.ok) { toast(data.message || "Upload failed"); continue; }
        a.photos.push(data.url);
      } catch (e) { toast("Upload failed"); }
    }
    syncAttractionFields();
    renderAttractionsEditor();
    toast("Photos updated");
  }

  function syncAttractionFields() {
    var d = state.cityDraft;
    if (!d || !d.attractions || !$("#attrName")) return;
    var a = d.attractions[state.cityAttrIndex];
    if (!a) return;
    a.zh = $("#attrZh").value.trim();
    a.ticket = $("#attrTicket").value.trim();
    a.hours = Number($("#attrHours").value);
    a.name = a.name || {};
    a.blurb = a.blurb || {};
    a.name[state.cityAttrLang] = $("#attrName").value.trim();
    a.blurb[state.cityAttrLang] = $("#attrBlurb").value.trim();
    if ($("#attrCredit")) a.photoCredit = $("#attrCredit").value.trim();
  }

  function createAttraction(d) {
    var base = "spot-" + Date.now().toString(36);
    var id = base;
    var n = 1;
    while (d.attractions.some(function (a) { return a.id === id; })) id = base + "-" + (++n);
    var names = {}, blurbs = {};
    CITY_LANGS.forEach(function (item) {
      names[item[0]] = "New attraction";
      blurbs[item[0]] = "Describe this attraction for visitors.";
    });
    return {
      id: id, zh: "新景点", name: names, kind: "palace", palette: "gold",
      hours: 2, ticket: "free", blurb: blurbs, photos: [], photoCredit: ""
    };
  }

  function transportOptions(selected) {
    return [["walk", "Walk"], ["metro", "Metro"], ["taxi", "Taxi"]].map(function (item) {
      return '<option value="' + item[0] + '"' + (selected === item[0] ? " selected" : "") + ">" + item[1] + "</option>";
    }).join("");
  }

  function renderItineraryEditor() {
    var d = state.cityDraft;
    if (!d) return;
    var route = d.route || [];
    var html = route.map(function (day, di) {
      var stops = (day.stops || []).map(function (st, si) {
        return '<div class="stop-edit">' +
          '<select data-stop-field="id">' + d.attractions.map(function (a) {
            return '<option value="' + esc(a.id) + '"' + (a.id === st.id ? " selected" : "") + ">" +
              esc((a.name && a.name.en) || a.id) + "</option>";
          }).join("") + "</select>" +
          '<input type="number" data-stop-field="hours" min="0.5" max="24" step="0.5" value="' + esc(st.hours) + '">' +
          '<select data-stop-field="transport">' + transportOptions(st.transport) + "</select>" +
          '<button type="button" class="mini danger" data-remove-stop="' + si + '" aria-label="Remove stop">×</button>' +
        "</div>";
      }).join("");
      return '<div class="day-edit" data-day="' + di + '">' +
        '<div class="day-edit-head"><b>Day ' + (di + 1) + '</b>' +
          '<button type="button" class="mini danger" data-remove-day>Remove day</button></div>' +
        stops + '<button type="button" class="mini" data-add-stop="' + di + '">+ Stop</button></div>';
    }).join("");
    html += '<button type="button" class="mini" data-add-day>+ Day</button>' +
      '<p class="muted editor-note">Stops reference the attractions maintained in the Attractions tab.</p>';
    $("#cityItinerary").innerHTML = html;
  }

  function syncItineraryFromDom() {
    var box = $("#cityItinerary");
    var d = state.cityDraft;
    if (!d || !box || box.hidden) return;
    var days = Array.prototype.slice.call(box.querySelectorAll(".day-edit"));
    if (!days.length) return;
    d.route = days.map(function (day) {
      return {
        stops: Array.prototype.slice.call(day.querySelectorAll(".stop-edit")).map(function (row) {
          return {
            id: row.querySelector('[data-stop-field="id"]').value,
            hours: Number(row.querySelector('[data-stop-field="hours"]').value),
            transport: row.querySelector('[data-stop-field="transport"]').value
          };
        })
      };
    });
  }

  function createFood() {
    return { zh: "新美食", en: "New dish", desc: "Describe this local dish for visitors.", image: "" };
  }

  function renderFoodsEditor() {
    var d = state.cityDraft;
    if (!d) return;
    d.foods = d.foods || [];
    if (!d.foods.length) d.foods.push(createFood());
    var idx = Math.min(Math.max(0, state.cityFoodIndex), d.foods.length - 1);
    state.cityFoodIndex = idx;
    var f = d.foods[idx];
    var options = d.foods.map(function (x, i) {
      return '<option value="' + i + '"' + (i === idx ? " selected" : "") + ">" +
        esc(x.en || x.zh || "Dish " + (i + 1)) + "</option>";
    }).join("");
    $("#cityFoods").innerHTML =
      '<div class="editor-toolbar"><label>Dish <select id="foodPick">' + options + "</select></label>" +
        '<button type="button" class="mini" data-add-food>+ Add</button>' +
        '<button type="button" class="mini danger" data-remove-food' + (d.foods.length <= 1 ? " disabled" : "") + ">Delete</button>" +
      "</div>" +
      '<div class="editor-two">' +
        '<label class="field"><span>Chinese name</span><input id="foodZh" maxlength="60" value="' + esc(f.zh || "") + '"></label>' +
        '<label class="field"><span>English name</span><input id="foodEn" maxlength="100" value="' + esc(f.en || "") + '"></label>' +
      "</div>" +
      '<label class="field"><span>Description</span><textarea id="foodDesc" rows="4" maxlength="800">' + esc(f.desc || "") + "</textarea></label>" +
      '<div class="photo-editor">' +
        '<div class="photo-editor-head"><b>Food photo</b>' +
          '<label class="mini upload-btn">Upload / replace<input id="foodPhotoFile" type="file" accept="image/jpeg,image/png,image/webp" hidden></label></div>' +
        '<div class="food-photo-preview" id="foodPhotoPreview">' +
          (f.image ? '<img src="' + esc(mediaURL(f.image)) + '" alt="">' : "<span>No photo yet</span>") +
        "</div>" +
        '<div class="photo-editor-head" style="margin-top:8px">' +
          '<span class="muted editor-note">JPEG / PNG / WebP · max 8 MB</span>' +
          '<button type="button" class="mini danger" data-remove-food-photo' + (f.image ? "" : " disabled") + ">Remove photo</button>" +
        "</div>" +
      "</div>" +
      '<label class="field"><span>Photo URL</span><input id="foodImage" maxlength="300" placeholder="/uploads/real/..." value="' + esc(f.image || "") + '"></label>' +
      '<label class="field"><span>Photo credit</span><input id="foodCredit" maxlength="60" placeholder="Bing Images / 360 Images" value="' + esc(f.credit || "") + '"></label>' +
      '<p class="muted editor-note">Upload replaces the photo immediately and fills the URL below. You can also paste an existing /uploads/... path.</p>';

    $("#foodPick").addEventListener("change", function () {
      syncFoodsFromDom();
      state.cityFoodIndex = Number(this.value);
      renderFoodsEditor();
    });
    ["foodZh", "foodEn", "foodDesc", "foodImage", "foodCredit"].forEach(function (id) {
      var el = $("#" + id);
      if (el) el.addEventListener("input", syncFoodsFromDom);
    });
    var foodPhotoInput = $("#foodPhotoFile");
    if (foodPhotoInput) foodPhotoInput.addEventListener("change", function () { uploadFoodPhoto(this.files && this.files[0]); });
  }

  async function uploadFoodPhoto(file) {
    var d = state.cityDraft;
    if (!d || !d.foods || !file) return;
    if (file.size > 8 * 1024 * 1024) { toast("Food photo must be under 8 MB"); return; }
    syncFoodsFromDom();
    var f = d.foods[state.cityFoodIndex];
    if (!f) return;
    toast("Uploading food photo…");
    try {
      var res = await fetch(apiURL("/api/admin/uploads"), {
        method: "POST",
        headers: { "Content-Type": file.type || "application/octet-stream", Authorization: "Bearer " + state.token },
        body: file
      });
      var data = await res.json().catch(function () { return {}; });
      if (res.status === 401) { logout(); return; }
      if (!res.ok) { toast(data.message || "Upload failed"); return; }
      f.image = data.url;
      renderFoodsEditor();
      toast("Food photo updated");
    } catch (e) { toast("Upload failed"); }
  }

  function syncFoodsFromDom() {
    var d = state.cityDraft;
    var box = $("#cityFoods");
    if (!d || !box || box.hidden || !$("#foodEn")) return;
    d.foods = d.foods || [];
    var f = d.foods[state.cityFoodIndex];
    if (!f) return;
    f.zh = $("#foodZh").value.trim();
    f.en = $("#foodEn").value.trim();
    f.desc = $("#foodDesc").value.trim();
    f.image = $("#foodImage").value.trim();
    if ($("#foodCredit")) f.credit = $("#foodCredit").value.trim();
  }

  function renderHotelsEditor() {
    var d = state.cityDraft;
    if (!d) return;
    var hotels = d.hotels || [];
    var html = hotels.map(function (h, i) {
      return '<div class="hotel-edit" data-hotel-index="' + i + '">' +
        '<div class="hotel-edit-head"><b>Hotel ' + (i + 1) + '</b>' +
          '<button type="button" class="mini danger" data-remove-hotel="' + i + '">Remove</button></div>' +
        '<div class="editor-two">' +
          '<label class="field"><span>Name</span><input data-hotel-field="name" maxlength="80" value="' + esc(h.name) + '"></label>' +
          '<label class="field"><span>中文名</span><input data-hotel-field="zh" maxlength="60" value="' + esc(h.zh) + '"></label>' +
        "</div>" +
        '<div class="editor-two">' +
          '<label class="field"><span>Area (EN)</span><input data-hotel-field="area" maxlength="80" value="' + esc(h.area) + '"></label>' +
          '<label class="field"><span>Area (中文)</span><input data-hotel-field="areaZh" maxlength="60" value="' + esc(h.areaZh) + '"></label>' +
        "</div>" +
        '<div class="editor-two">' +
          '<label class="field"><span>Stars</span><input data-hotel-field="stars" type="number" min="0" max="5" step="1" value="' + esc(h.stars) + '"></label>' +
          '<label class="field"><span>Price / night</span><input data-hotel-field="price" maxlength="30" value="' + esc(h.price) + '"></label>' +
        "</div>" +
        '<div class="editor-checks">' +
          '<label class="check"><input type="checkbox" data-hotel-tag="foreign"' + ((h.tags || []).indexOf("foreign") !== -1 ? " checked" : "") + "> Accepts foreign guests</label>" +
          '<label class="check"><input type="checkbox" data-hotel-tag="metro"' + ((h.tags || []).indexOf("metro") !== -1 ? " checked" : "") + "> Near metro</label>" +
        "</div></div>";
    }).join("") || '<p class="muted">No hotels yet.</p>';
    html += '<button type="button" class="mini" data-add-hotel>+ Hotel</button>' +
      '<p class="muted editor-note">Only mark “Accepts foreign guests” after confirming the hotel accepts foreign passports.</p>';
    $("#cityHotels").innerHTML = html;
  }

  function syncHotelsFromDom() {
    var box = $("#cityHotels");
    var d = state.cityDraft;
    if (!d || !box || box.hidden) return;
    d.hotels = Array.prototype.slice.call(box.querySelectorAll(".hotel-edit")).map(function (card) {
      var read = function (name) { return card.querySelector('[data-hotel-field="' + name + '"]').value.trim(); };
      return {
        name: read("name"),
        zh: read("zh"),
        area: read("area"),
        areaZh: read("areaZh"),
        stars: Number(read("stars")),
        price: read("price"),
        tags: [
          card.querySelector('[data-hotel-tag="foreign"]').checked ? "foreign" : "",
          card.querySelector('[data-hotel-tag="metro"]').checked ? "metro" : ""
        ].filter(Boolean)
      };
    });
  }

  function openCityEditor(id) {
    var city = state.cities.filter(function (c) { return c.id === id; })[0];
    if (!city) return;
    state.cityDraft = JSON.parse(JSON.stringify(city));
    state.cityLang = "en";
    state.citySection = "basics";
    state.cityAttrIndex = 0;
    state.cityAttrLang = "en";
    state.cityFoodIndex = 0;
    $("#cityError").hidden = true;
    $("#cityModalTitle").textContent = "Edit " + ((city.name && city.name.en) || city.id);
    $("#cityModalSub").textContent = city.zh + " · " + ((city.attractions || []).length) + " spots";
    $("#cityModal").hidden = false;
    renderCitySections();
    $("#cityName").focus();
  }

  function closeCityEditor() {
    $("#cityModal").hidden = true;
    state.cityDraft = null;
  }

  async function saveCity(e) {
    e.preventDefault();
    syncCitySection();
    syncCityFields();
    syncAttractionFields();
    syncItineraryFromDom();
    syncHotelsFromDom();
    syncFoodsFromDom();
    var d = state.cityDraft;
    var err = $("#cityError");
    err.hidden = true;
    if (!d.zh) {
      err.textContent = "Chinese name is required.";
      err.hidden = false;
      return;
    }
    for (var i = 0; i < CITY_LANGS.length; i++) {
      var code = CITY_LANGS[i][0];
      if (!d.name[code] || !d.tag[code] || !d.intro[code]) {
        err.textContent = "Please fill name, tagline and intro for " + CITY_LANGS[i][1] + ".";
        err.hidden = false;
        state.citySection = "basics";
        state.cityLang = code;
        renderCitySections();
        return;
      }
    }
    try {
      await api("/api/admin/cities/" + encodeURIComponent(d.id), {
        method: "PUT",
        body: {
          zh: d.zh, name: d.name, tag: d.tag, intro: d.intro,
          heroPhoto: d.heroPhoto, heroPhotoCredit: d.heroPhotoCredit,
          attractions: d.attractions, route: d.route, hotels: d.hotels, foods: d.foods
        }
      });
      closeCityEditor();
      toast("City content saved");
      await renderCities();
    } catch (ex) {
      err.textContent = ex.message;
      err.hidden = false;
    }
  }

  $("#citySections").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-city-section]");
    if (btn) setCitySection(btn.getAttribute("data-city-section"));
  });

  $("#cityHeroFile").addEventListener("change", function () {
    uploadCityHero(this.files && this.files[0]);
    this.value = "";
  });
  $("#cityHeroRemove").addEventListener("click", function () {
    if (!state.cityDraft) return;
    syncCityFields();
    state.cityDraft.heroPhoto = "";
    renderCityHeroPreview();
  });

  $("#cityAttractions").addEventListener("click", function (e) {
    var add = e.target.closest("[data-add-attraction]");
    var del = e.target.closest("[data-remove-attraction]");
    var rm = e.target.closest("[data-remove-photo]");
    if (!add && !del && !rm) return;
    var d = state.cityDraft;
    if (!d) return;
    syncAttractionFields();
    if (rm) {
      var a = d.attractions[state.cityAttrIndex];
      if (a) {
        var url = rm.getAttribute("data-remove-photo");
        a.photos = (a.photos || []).filter(function (item) { return item !== url; });
        renderAttractionsEditor();
      }
      return;
    }
    if (add) {
      if (d.attractions.length >= 12) return;
      d.attractions.push(createAttraction(d));
      state.cityAttrIndex = d.attractions.length - 1;
      state.cityAttrLang = "en";
      renderAttractionsEditor();
      return;
    }
    if (d.attractions.length <= 1) return;
    if (!confirm("Delete this attraction? It will also be removed from the itinerary.")) return;
    var removed = d.attractions[state.cityAttrIndex].id;
    d.attractions.splice(state.cityAttrIndex, 1);
    d.route = (d.route || []).map(function (day) {
      return { stops: (day.stops || []).filter(function (stop) { return stop.id !== removed; }) };
    }).filter(function (day) { return day.stops.length; });
    if (!d.route.length) {
      d.route = [{ stops: [{ id: d.attractions[0].id, hours: 2, transport: "walk" }] }];
    }
    state.cityAttrIndex = Math.min(state.cityAttrIndex, d.attractions.length - 1);
    renderAttractionsEditor();
    toast("Attraction deleted");
  });

  $("#cityItinerary").addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    var d = state.cityDraft;
    if (!d) return;
    syncItineraryFromDom();
    d.route = d.route || [];
    if (btn.hasAttribute("data-add-day")) {
      if (d.route.length >= 7) return;
      d.route.push({ stops: [{ id: d.attractions[0].id, hours: 2, transport: "walk" }] });
    } else if (btn.hasAttribute("data-remove-day")) {
      var dayEl = btn.closest(".day-edit");
      if (!dayEl || d.route.length <= 1) return;
      d.route.splice(Number(dayEl.getAttribute("data-day")), 1);
    } else if (btn.hasAttribute("data-add-stop")) {
      var di = Number(btn.getAttribute("data-add-stop"));
      if (!d.route[di] || d.route[di].stops.length >= 8) return;
      d.route[di].stops.push({ id: d.attractions[0].id, hours: 2, transport: "walk" });
    } else if (btn.hasAttribute("data-remove-stop")) {
      var day = btn.closest(".day-edit");
      var stopIndex = Number(btn.getAttribute("data-remove-stop"));
      var dayIndex = Number(day.getAttribute("data-day"));
      if (!d.route[dayIndex] || d.route[dayIndex].stops.length <= 1) return;
      d.route[dayIndex].stops.splice(stopIndex, 1);
    } else {
      return;
    }
    renderItineraryEditor();
  });
  $("#cityItinerary").addEventListener("change", syncItineraryFromDom);
  $("#cityItinerary").addEventListener("input", syncItineraryFromDom);

  $("#cityHotels").addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    var d = state.cityDraft;
    if (!d) return;
    syncHotelsFromDom();
    d.hotels = d.hotels || [];
    if (btn.hasAttribute("data-add-hotel")) {
      if (d.hotels.length >= 12) return;
      d.hotels.push({
        name: "New hotel", zh: "新酒店", area: "City centre", areaZh: "市中心",
        stars: 4, price: "¥800", tags: ["foreign"]
      });
    } else if (btn.hasAttribute("data-remove-hotel")) {
      d.hotels.splice(Number(btn.getAttribute("data-remove-hotel")), 1);
    } else {
      return;
    }
    renderHotelsEditor();
  });
  $("#cityHotels").addEventListener("input", syncHotelsFromDom);
  $("#cityHotels").addEventListener("change", syncHotelsFromDom);

  $("#cityFoods").addEventListener("click", function (e) {
    var btn = e.target.closest("button");
    if (!btn) return;
    var d = state.cityDraft;
    if (!d) return;
    syncFoodsFromDom();
    d.foods = d.foods || [];
    if (btn.hasAttribute("data-add-food")) {
      if (d.foods.length >= 60) return;
      d.foods.push(createFood());
      state.cityFoodIndex = d.foods.length - 1;
    } else if (btn.hasAttribute("data-remove-food-photo")) {
      var f = d.foods[state.cityFoodIndex];
      if (f) f.image = "";
    } else if (btn.hasAttribute("data-remove-food")) {
      if (d.foods.length <= 1) return;
      d.foods.splice(state.cityFoodIndex, 1);
      state.cityFoodIndex = Math.min(state.cityFoodIndex, d.foods.length - 1);
    } else {
      return;
    }
    renderFoodsEditor();
  });

  $("#cityTabs").addEventListener("click", function (e) {
    var btn = e.target.closest("[data-city-lang]");
    if (btn) switchCityLang(btn.getAttribute("data-city-lang"));
  });
  $("#cityForm").addEventListener("submit", saveCity);
  $("#cityClose").addEventListener("click", closeCityEditor);
  $("#cityCancel").addEventListener("click", closeCityEditor);
  $("#cityModal").addEventListener("click", function (e) {
    if (e.target === $("#cityModal")) closeCityEditor();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !$("#cityModal").hidden) closeCityEditor();
  });

  /* ---------------- security ---------------- */
  async function renderSecurity() {
    var data;
    try { data = await api("/api/admin/security"); }
    catch (err) { $("#content").innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; return; }
    var p = data.policy;
    var lockRows = data.locks.map(function (l) {
      return "<tr><td><code>" + esc(l.key) + "</code></td><td>" + l.fails + "</td>" +
        "<td>" + esc(fmtDateTime(l.last_at)) + "</td>" +
        "<td>" + esc(fmtDateTime(l.locked_until)) + "</td>" +
        '<td><button class="mini" data-act="unlock" data-id="' + esc(l.key) + '">Unlock</button></td></tr>';
    }).join("") || '<tr><td colspan="5" class="empty">No active locks.</td></tr>';
    var eventRows = data.events.map(function (e) {
      return "<tr><td>" + esc(fmtDateTime(e.created_at)) + "</td>" +
        "<td>" + esc(e.email || "—") + "</td><td>" + esc(e.ip || "—") + "</td>" +
        "<td>" + (e.success ? '<span class="badge green">success</span>' : '<span class="badge red">' + esc(e.reason || "fail") + "</span>") + "</td></tr>";
    }).join("") || '<tr><td colspan="4" class="empty">No login events.</td></tr>';

    $("#content").innerHTML = '' +
      '<div class="stats">' +
        '<div class="stat"><span>Failed admin logins · 24h</span><b>' + data.failed24h + "</b><small>all IPs</small></div>" +
        '<div class="stat"><span>Active lockouts</span><b>' + data.locks.length + "</b><small>IP / account</small></div>" +
        '<div class="stat"><span>Lock threshold</span><b>' + p.ipMaxFails + "</b><small>failures · " + Math.round(p.ipWindowSeconds / 60) + " min window</small></div>" +
        '<div class="stat"><span>Lock duration</span><b>' + Math.round(p.lockSeconds / 60) + "m</b><small>after threshold</small></div>" +
      "</div>" +
      '<div class="panel"><div class="panel-head"><h2>Active locks</h2><span>Unlock only after confirming the source</span></div>' +
        '<div class="table-wrap"><table><thead><tr><th>Key</th><th>Fails</th><th>Last attempt</th><th>Locked until</th><th></th></tr></thead><tbody>' +
        lockRows + "</tbody></table></div></div>" +
      '<div class="panel"><div class="panel-head"><h2>Recent admin login events</h2><span>Last 100 attempts</span></div>' +
        '<div class="table-wrap"><table><thead><tr><th>When</th><th>Account</th><th>IP</th><th>Result</th></tr></thead><tbody>' +
        eventRows + "</tbody></table></div></div>";
  }

  /* ---------------- settings ---------------- */
  async function renderSettings() {
    var data;
    try { data = await api("/api/admin/settings"); }
    catch (err) { $("#content").innerHTML = '<div class="empty">' + esc(err.message) + "</div>"; return; }
    var s = data.settings;
    state.settings = s;
    $("#content").innerHTML = '' +
      '<div class="settings-grid">' +
        '<div class="panel"><div class="panel-head"><h2>Free usage</h2></div>' +
          '<div class="settings-row"><label>Guest trial translations (total)</label><input id="setGuest" type="number" min="0" max="1000" value="' + s.guestLimit + '"></div>' +
          '<div class="settings-row"><label>Free translations per member per day</label><input id="setDaily" type="number" min="0" max="1000" value="' + s.dailyLimit + '"></div>' +
          '<div class="settings-row"><label>Guest translations per IP per day</label><input id="setIp" type="number" min="0" max="1000" value="' + s.guestIpDaily + '"></div>' +
          '<div class="settings-row"><label>Sandbox billing</label><button class="switch" id="setMock" role="switch" aria-checked="' + s.mockBilling + '"></button></div>' +
          '<button class="primary" id="saveSettings" style="margin-top:14px">Save settings</button>' +
        "</div>" +
        '<div class="panel"><div class="panel-head"><h2>Integrations</h2></div>' +
          '<div class="kv"><span>Time zone</span><b>' + esc(s.timezone) + "</b></div>" +
          '<div class="kv"><span>AI translation</span><b>' + (s.aiConfigured ? "Configured" : "Not configured (phrasebook only)") + "</b></div>" +
          '<div class="kv"><span>Email delivery</span><b>' + (s.mailConfigured ? "Provider configured" : "Console + outbox") + "</b></div>" +
          '<div class="kv"><span>Apple receipt validation</span><b>' + (s.appleConfigured ? "Configured" : "Not configured") + "</b></div>" +
          '<div class="kv"><span>Google Play validation</span><b>Server-side setup required</b></div>' +
          '<div class="kv"><span>Admin IP allowlist</span><b>' + (s.adminIpAllowlist.length ? esc(s.adminIpAllowlist.join(", ")) : "Not restricted") + "</b></div>" +
          '<div class="kv"><span>1-day trial</span><b>' + money(s.plans.day.cents) + " / " + s.plans.day.days + "d</b></div>" +
          '<div class="kv"><span>7-day plan</span><b>' + money(s.plans.week.cents) + " / " + s.plans.week.days + "d</b></div>" +
          '<div class="kv"><span>30-day plan</span><b>' + money(s.plans.month.cents) + " / " + s.plans.month.days + "d</b></div>" +
        "</div>" +
        '<div class="panel full"><div class="panel-head"><h2>Operations</h2></div>' +
          '<div class="settings-row"><label>Send subscription expiry reminders now</label><button class="ghost" id="runReminders">Run job</button></div>' +
          '<div class="settings-row"><label>Admin password</label><small class="muted">Min 12 characters; other sessions are signed out</small></div>' +
          '<div class="settings-row"><input id="adminCurrent" type="password" placeholder="Current password" autocomplete="current-password">' +
            '<input id="adminNext" type="password" placeholder="New password" autocomplete="new-password">' +
            '<button class="ghost" id="changeAdminPassword">Change</button></div>' +
        "</div>" +
      "</div>";

    var mock = $("#setMock");
    mock.addEventListener("click", function () {
      mock.setAttribute("aria-checked", mock.getAttribute("aria-checked") === "true" ? "false" : "true");
    });
    $("#runReminders").addEventListener("click", async function () {
      try {
        var out = await api("/api/admin/reminders/run", { method: "POST", body: {} });
        toast("Reminders sent: " + out.sent);
      } catch (err) { toast(err.message); }
    });
    $("#changeAdminPassword").addEventListener("click", async function () {
      try {
        var out = await api("/api/admin/password", {
          method: "POST",
          body: { current: $("#adminCurrent").value, newPassword: $("#adminNext").value }
        });
        state.token = out.token;
        localStorage.setItem(TOKEN_KEY, out.token);
        $("#adminCurrent").value = "";
        $("#adminNext").value = "";
        toast("Admin password updated");
      } catch (err) { toast(err.message); }
    });
    $("#saveSettings").addEventListener("click", async function () {
      try {
        await api("/api/admin/settings", {
          method: "PUT",
          body: {
            guestLimit: Number($("#setGuest").value),
            dailyLimit: Number($("#setDaily").value),
            guestIpDaily: Number($("#setIp").value),
            mockBilling: mock.getAttribute("aria-checked") === "true"
          }
        });
        toast("Settings saved");
        renderSettings();
      } catch (err) { toast(err.message); }
    });
  }

  /* ---------------- actions ---------------- */
  document.addEventListener("keydown", function (e) {
    if (e.target && e.target.matches && e.target.matches(".city-pos-input") && e.key === "Enter") {
      e.preventDefault();
      e.target.blur();
    }
  });
  document.addEventListener("change", async function (e) {
    var input = e.target.closest && e.target.closest(".city-pos-input");
    if (!input) return;
    var id = input.getAttribute("data-id");
    var val = Number(input.value);
    try {
      if (!Number.isFinite(val)) throw new Error("Enter a valid position");
      var moved = await setCityOrder(id, val);
      if (!moved) {
        var idx = state.cities.findIndex(function (c) { return c.id === id; });
        input.value = idx + 1;
      }
    } catch (err) {
      toast(err.message);
      await renderCities();
    }
  });
  document.addEventListener("click", async function (e) {
    var btn = e.target.closest("[data-act]");
    if (!btn) return;
    var id = btn.getAttribute("data-id");
    var act = btn.getAttribute("data-act");
    try {
      if (act === "grant") {
        var out = await api("/api/admin/grant", { method: "POST", body: { userId: id, plan: btn.getAttribute("data-plan") } });
        toast("Granted until " + out.subscription.lastDay);
      } else if (act === "revoke") {
        if (!confirm("Revoke the active subscription?")) return;
        await api("/api/admin/revoke", { method: "POST", body: { userId: id } });
        toast("Subscription revoked");
      } else if (act === "reset") {
        await api("/api/admin/reset-quota", { method: "POST", body: { userId: id } });
        toast("Daily quota reset");
      } else if (act === "status") {
        await api("/api/admin/status", { method: "POST", body: { userId: id, status: btn.getAttribute("data-status") } });
        toast("User updated");
      } else if (act === "refund") {
        if (!confirm("Refund this subscription? Access will be revoked immediately.")) return;
        await api("/api/admin/refund", { method: "POST", body: { subscriptionId: id } });
        toast("Subscription refunded");
      } else if (act === "unlock") {
        await api("/api/admin/security/unlock", { method: "POST", body: { key: id } });
        toast("Login lock cleared");
      } else if (act === "city-up" || act === "city-down") {
        await moveCity(id, act === "city-up" ? -1 : 1);
        return;
      } else if (act === "city-edit") {
        openCityEditor(id);
        return;
      }
      if (state.view === "users") await loadUsers();
      else navigate(state.view);
    } catch (err) { toast(err.message); }
  });

  /* ---------------- boot ---------------- */
  checkApi();
  if (state.token && state.user) showApp();
  else showLogin();
})();
