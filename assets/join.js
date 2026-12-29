/* /join/ — sign-up page for the half-hourly tester rotation.
   Backend: rotation-server on the VM, behind Caddy (ScreenOnAuto-util/rotation-server).
   It replaced the Apps Script web app in October 2026 and speaks the same protocol.
   Rounds are UTC-aligned half hours: sign-ups :00–:25, the VM swaps the Play tester
   list at :25, and the batch can install from the next :00/:30 until the next swap.
   In the last 5 minutes of an install window the batch can extend into the next round
   (it takes a slot there), as often as they like — the Play Store sometimes needs longer. */
(function () {
  "use strict";

  var API = "https://api.screenonauto.lzn.idv.tw/";
  var CLIENT_ID = "745158970576-s17vs6mgqn21eib74fkun0auigbbfbha.apps.googleusercontent.com";
  var OPT_IN = "https://play.google.com/apps/internaltest/4701398309137571774";
  var ISSUES = "https://github.com/slzn/ScreenOnAuto-releases/issues/new";
  var ROUND_MS = 30 * 60 * 1000, COLLECT_MS = 25 * 60 * 1000;
  var EXTEND_MS = 5 * 60 * 1000;  // the extend button shows this long before the window ends
  var POLL_MS = 30 * 1000;       // refresh the slot count this often
  var SYNCING_POLL_MS = 10 * 1000;   // … and this often while waiting for the swap to land
  var BOUNDARY_LAG_MS = 3000;    // refresh this long after a phase boundary
  // The backend answers in well under a second, so a request still open after 10 s is lost
  // (a dropped mobile connection) — abort it and let call() retry. Without a timeout the fetch
  // never reaches the retry. (It was 30 s for Apps Script, whose cold starts hung 17–25+ s.)
  var REQUEST_TIMEOUT_MS = 10000;
  var TOKEN_KEY = "join.idToken";

  // ---- language ----
  var STRINGS = window.JOIN_STRINGS;
  var lang = pickLang();
  function pickLang() {
    var asked = new URLSearchParams(location.search).get("lang");
    var wanted = (asked ? [asked] : []).concat(navigator.languages || [navigator.language || "en"]);
    for (var i = 0; i < wanted.length; i++) {
      var w = String(wanted[i]);
      if (STRINGS[w]) return w;
      var base = w.split("-")[0].toLowerCase();
      if (base === "zh" && STRINGS["zh-TW"]) return "zh-TW";
      if (base === "pt" && STRINGS["pt-BR"]) return "pt-BR";
      if (base === "in" && STRINGS.id) return "id";  // Android's legacy code for Indonesian
      if (STRINGS[base]) return base;
    }
    return "en";
  }
  function t(key, vars) {
    var s = (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
    return s.replace(/\{(\w+)\}/g, function (m, k) { return vars && k in vars ? vars[k] : m; });
  }

  // ---- time (server clock, so a wrong phone clock can't shift the rounds) ----
  var skew = 0;
  function now() { return Date.now() + skew; }
  function roundStart(tm) { return Math.floor(tm / ROUND_MS) * ROUND_MS; }
  function collecting(tm) { return tm - roundStart(tm) < COLLECT_MS; }
  function mmss(ms) {
    var s = Math.max(0, Math.ceil(ms / 1000));
    return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
  }
  // Round to the minute: the boundaries are whole minutes on the server clock, and a few ms
  // of skew would otherwise show 10:25 as 10:24 (toLocaleTimeString truncates).
  function clockTime(tm) {
    return new Date(Math.round((tm - skew) / 60000) * 60000).toLocaleTimeString(lang, { hour: "numeric", minute: "2-digit" });
  }

  // ---- state ----
  var token = loadToken();
  var email = token ? tokenEmail(token) : null;
  var slots = null, taken = 0;  // null until the backend first answers — show "…", not a made-up count
  var me = null;           // {state, from?, until?} from the backend; null when signed out
  var busy = false;        // a join request is in flight
  var notice = "";         // one-line error under the action card
  var nextRefresh = 0;
  var refreshing = null;   // the status request in flight, so callers share it instead of stacking

  function loadToken() {
    try {
      var tk = sessionStorage.getItem(TOKEN_KEY);
      return tk && tokenExp(tk) > Date.now() + 60000 ? tk : null;
    } catch (err) { return null; }
  }
  function saveToken(tk) {
    token = tk; email = tk ? tokenEmail(tk) : null;
    try { tk ? sessionStorage.setItem(TOKEN_KEY, tk) : sessionStorage.removeItem(TOKEN_KEY); } catch (err) {}
  }
  function claims(tk) {
    try { return JSON.parse(atob(tk.split(".")[1].replace(/-/g, "+").replace(/_/g, "/"))); }
    catch (err) { return {}; }
  }
  function tokenExp(tk) { return (claims(tk).exp || 0) * 1000; }
  function tokenEmail(tk) { return claims(tk).email || ""; }

  // ---- backend ----
  // Every call is safe to repeat, so retry anything that isn't JSON — e.g. Caddy's 502 for
  // the few seconds the backend container restarts during a deploy.
  function call(body, attempt) {
    attempt = attempt || 0;
    var sentAt = Date.now();
    var ctrl = new AbortController();
    var timer = setTimeout(function () { ctrl.abort(); }, REQUEST_TIMEOUT_MS);
    var req = body
      ? fetch(API, { method: "POST", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(body), signal: ctrl.signal })
      : fetch(API, { signal: ctrl.signal });
    return req
      .then(function (r) { return r.json(); })
      .then(function (data) {
        clearTimeout(timer);
        if (typeof data.now === "number") skew = data.now - (sentAt + Date.now()) / 2;
        return data;
      }, function (err) { clearTimeout(timer); throw err; })
      .catch(function (err) {
        if (attempt >= 2) throw err;
        return new Promise(function (ok) { setTimeout(ok, 1200 * (attempt + 1)); })
          .then(function () { return call(body, attempt + 1); });
      });
  }

  // One status request at a time: the poll, tab-visible and sign-in paths all call this, and
  // with a slow backend overlapping calls only add to its queue. A call made while one is in
  // flight joins it; if the token changed meanwhile (sign-in), the answer is for the old
  // token, so ask again as soon as it lands.
  function refresh() {
    if (refreshing) return refreshing;
    nextRefresh = Infinity;   // reset when this one settles
    var sentToken = token, stale = false;
    var req = token ? call({ action: "status", idToken: token }) : call(null);
    return refreshing = req.then(function (data) {
      if (token !== sentToken) { stale = true; return; }   // signed in or out while in flight
      if (!data.ok && data.error === "auth") {
        saveToken(null); me = null; notice = t("errSignin");
        promptSignIn();
      } else if (data.ok) {
        if (data.slots !== slots) { slots = data.slots; applyStaticText(); }
        taken = data.taken;
        me = data.me || null;
        if (notice === t("errNetwork")) notice = "";
      }
    }, function () {
      if (token !== sentToken) stale = true;
      else notice = t("errNetwork");
    }).then(function () {
      refreshing = null;
      if (stale) return refresh();
      scheduleRefresh(); render();
    });
  }

  // The install window has come but the swap hasn't landed yet: the backend says "syncing"
  // (it allows a grace period before calling the round failed), or it still says "waiting"
  // with a start time that has passed.
  function syncing(n) {
    return !!me && (me.state === "syncing" || (me.state === "waiting" && me.from <= n));
  }

  // The end of the visitor's install window. Before :25 an extended visitor gets the extended
  // end as extendedUntil next to the original `until`; from :25 the backend drops extendedUntil
  // and moves `until` itself to the next window's end. renderExtend alone keeps reading
  // me.until on purpose — the extend button belongs to the original window's last minutes.
  function windowEnd() { return me.extendedUntil || me.until; }
  // In their install window. Every part of the page asks this one question, so the clock, the
  // strip and the card change together. The time check matters: from :25 until the VM reports
  // the swap, the backend still says "installable" to everyone in the old batch, with an
  // `until` already past for those who did not extend — their window is over.
  function installing() { return !!me && me.state === "installable" && windowEnd() > now(); }

  function scheduleRefresh() {
    var n = now(), rs = roundStart(n);
    var boundary = collecting(n) ? rs + COLLECT_MS : rs + ROUND_MS;
    var poll = syncing(n) ? SYNCING_POLL_MS : POLL_MS;
    var at = Math.min(n + poll, boundary + BOUNDARY_LAG_MS);
    nextRefresh = Date.now() + (at - n);
  }

  // join and extend answer alike; extend's own errors: full (no slot left in the next
  // round), too_early / not_installing (a stale page) — the status call sorts those out.
  function join() { send("join"); }
  function extend() { send("extend"); }
  function send(action) {
    if (busy) return;
    busy = true; notice = ""; render();
    call({ action: action, idToken: token }).then(function (data) {
      if (data.ok) {
        if (data.slots !== slots) { slots = data.slots; applyStaticText(); }
        taken = data.taken; me = data.me;
      } else if (data.error === "auth") {
        saveToken(null); me = null; notice = t("errSignin"); promptSignIn();
      } else if (data.error === "busy") {
        notice = t("errBusy");
      } else if (action === "extend" && data.error === "full") {
        notice = t("errExtendFull");
      } else {
        // full / closed / installing: the status call shows the right screen.
        return refresh();
      }
    }, function () {
      notice = t("errNetwork");
    }).then(function () {
      busy = false; render();
    });
  }

  // ---- Google sign-in ----
  var gisReady = false;
  function initGis() {
    if (gisReady || !(window.google && google.accounts && google.accounts.id)) return false;
    google.accounts.id.initialize({
      client_id: CLIENT_ID,
      callback: function (resp) {
        saveToken(resp.credential); notice = ""; render(); refresh();
      },
      auto_select: true,
      cancel_on_tap_outside: false,
      use_fedcm_for_prompt: true
    });
    gisReady = true;
    return true;
  }
  function promptSignIn() {
    if (initGis() || gisReady) google.accounts.id.prompt();
  }
  function renderGisButton(el) {
    if (!gisReady && !initGis()) {
      // The GSI script loads async; try again shortly.
      setTimeout(function () { if (!token) { lastKey = ""; render(); } }, 300);
      return;
    }
    google.accounts.id.renderButton(el, {
      theme: document.documentElement.dataset.theme === "light" ? "outline" : "filled_black",
      size: "large", shape: "pill", text: "signin_with", locale: lang
    });
  }

  // ---- problem report: a prefilled GitHub issue ----
  // Built at click time so it carries the state the visitor is actually looking at. The
  // issue is public, so it never includes the email address — only what helps find the
  // round in the VM's rotate.log.
  // Round numbers are half hours since 1970 UTC; show when the round started too, in the
  // owner's zone (Taipei, as in rotate.log) and UTC.
  function roundStartText(round, zone) {
    return new Intl.DateTimeFormat("sv-SE", {
      timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit"
    }).format(new Date(round * ROUND_MS));
  }
  function reportUrl() {
    var n = now(), state = !token ? "signed-out" : (me ? me.state : "loading");
    var round = Math.floor(n / ROUND_MS);
    var taipei = roundStartText(round, "Asia/Taipei");
    var body = [
      "<!-- " + t("reportIntro") + " -->",
      "**" + t("reportWhat") + "**",
      "", "", "",
      "**" + t("reportScreens") + "**",
      "", "", "",
      "---",
      "Diagnostics (filled in automatically):",
      "- Page state: " + state,
      "- Round: " + round + " — started " + taipei + " Taipei (" + roundStartText(round, "UTC").slice(11) +
        " UTC), " + (collecting(n) ? "sign-ups open" : "swapping"),
      "- Time (UTC): " + new Date(n).toISOString().slice(0, 16).replace("T", " "),
      "- Slots: " + (slots === null ? "?" : taken + " / " + slots),
      "- Page language: " + lang,
      "- Browser: " + navigator.userAgent
    ].join("\n");
    return ISSUES + "?title=" + encodeURIComponent("[Sign-up] " + state + " — round " + round + " (" + taipei + " Taipei)") +
      "&body=" + encodeURIComponent(body);
  }
  function reportLink() {
    var a = el("a", { href: ISSUES, target: "_blank", rel: "noopener" }, t("reportLink"));
    a.addEventListener("click", function () { a.href = reportUrl(); });
    return a;
  }

  // ---- rendering ----
  function el(tag, attrs, text) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { e.setAttribute(k, attrs[k]); });
    if (text != null) e.textContent = text;
    return e;
  }

  function renderClock() {
    var n = now(), rs = roundStart(n), open = collecting(n);
    // Someone in their install window counts down to the end of *their* window — which an
    // extension moves into the next round, through the :25–:30 swap — not to the round's
    // next boundary, and the phase line says so too.
    // Signed up and waiting: the round's countdowns (to :25, then "until the next round") are
    // for everyone else, so the clock counts to their own install window instead — the one wait
    // the card and the caption talk about too (#124/#125: two countdowns read as "stuck").
    // While the list updates the phase line still says so; only the label changes.
    var mine = installing(), wait = !mine && !!me && me.state === "waiting" && me.from > n;
    document.getElementById("phase").textContent =
      mine ? t("phaseInstalling") : wait && open ? t("phaseSignedUp") : open ? t("phaseCollecting") : t("phaseSwapping");
    var clock = document.querySelector(".clock");
    clock.classList.toggle("installing", mine);
    clock.classList.toggle("swapping", !mine && !open);
    var end = mine ? windowEnd() : wait ? me.from : open ? rs + COLLECT_MS : rs + ROUND_MS;
    document.getElementById("digits").textContent = mmss(end - n);
    document.getElementById("digits-label").textContent =
      mine ? t("installClosesIn") : wait ? t("installOpensIn") : open ? t("closesIn") : t("opensIn");
    // While the list is being swapped, this round's count is gone from the backend (and would
    // read as "your sign-up vanished"). The phase line and the caption already say what is
    // happening, so the line is left empty rather than saying it a third time.
    document.getElementById("spots").textContent = !open ? ""
      : slots === null ? "…"
      : t("spots", { taken: taken, slots: slots });
    renderFlow(n, rs, open);
  }

  // Which step of the strip each arrow-separated part of a caption belongs to.
  var CAP_STAGES = {
    flowCapOpen: ["signup", "signup", "install"],   // sign up now → closes at … → install from …
    flowCapIn: ["signup", "swap", "install"],       // you're in → the list updates at … → install from …
    flowCapSwap: ["swap", "install"],               // the list is updating → installing opens at …
    flowCapSwapNext: ["swap", "signup"],            // the list is updating → the next round opens at …
    flowCapInstall: ["install"]
  };

  // The strip under the clock: which step of a round is happening now. It follows this
  // round, except while the visitor's own install window is open (or about to be).
  function renderFlow(n, rs, open) {
    var sync = syncing(n), mine = installing();
    var steps = { signup: [0, ""], swap: [0, ""], install: [0, ""] };   // [fill 0–1, class]
    var from = mine ? me.until - COLLECT_MS : 0;
    if (mine) {
      steps.signup[1] = steps.swap[1] = "done";
      // The 25-minute segment, not an extension: `until` minus 25 min (the backend sends no
      // `from` for installable) — the current window before :25, the next one after for an
      // extended visitor (until moves to its end): the bar sits at 0 through the swap.
      steps.install = [(n - from) / (me.until - from), "on"];
    } else if (sync) {
      steps.signup[1] = "done";
      steps.swap = [1, "on"];
    } else if (open && me && me.state === "waiting") {
      steps.signup[1] = "done";   // their part is done; nothing to do until the list updates
    } else if (open) {
      steps.signup = [(n - rs) / COLLECT_MS, "on"];
    } else {
      steps.signup[1] = "done";
      steps.swap = [(n - rs - COLLECT_MS) / (ROUND_MS - COLLECT_MS), "on"];
    }
    Object.keys(steps).forEach(function (k) {
      var seg = document.getElementById("flow-" + k), s = steps[k];
      seg.classList.toggle("on", s[1] === "on");
      seg.classList.toggle("done", s[1] === "done");
      seg.querySelector(".flow-bar span").style.width =
        (s[1] === "done" ? 100 : s[1] ? Math.max(0, Math.min(1, s[0])) * 100 : 0) + "%";
    });

    var cap = "", vars = { close: clockTime(rs + COLLECT_MS), open: clockTime(rs + ROUND_MS) };
    if (mine) { cap = "flowCapInstall"; vars.until = clockTime(windowEnd()); }
    else if (sync) cap = "";
    else if (me && me.state === "waiting") { cap = open ? "flowCapIn" : "flowCapSwap"; vars.open = clockTime(me.from); }
    // Not in the batch being installed: :30 is only the next round's sign-up for them.
    else if (!open) cap = "flowCapSwapNext";
    else if (slots === null || taken < slots) cap = "flowCapOpen";
    var text = cap ? t(cap) : "";
    var box = document.getElementById("flow-caption");
    var key = [cap, vars.close, vars.open, vars.until].join("|");
    if (box.getAttribute("data-key") === key) return;   // rebuilt only when it changes
    box.setAttribute("data-key", key);
    box.textContent = "";
    // Each arrow-separated part takes the colour of its step in the strip above (sign-up green,
    // list update amber, install blue), so "when do I install" stands out from the rest; the
    // arrows stay plain. Every language keeps the parts in this order (Arabic writes ← but
    // the parts are still in reading order). The times are bold.
    var stages = CAP_STAGES[cap] || [];
    text.split(/(\s*[→←]\s*)/).forEach(function (seg, i) {
      if (i % 2) { box.appendChild(el("span", { "class": "cap-arrow" }, seg)); return; }
      var span = el("span", { "class": "cap-" + (stages[i / 2] || "plain") });
      seg.split(/(\{close\}|\{open\}|\{until\})/).forEach(function (part) {
        var m = /^\{(close|open|until)\}$/.exec(part);
        if (m) span.appendChild(el("b", null, vars[m[1]]));
        else if (part) span.appendChild(document.createTextNode(part));
      });
      box.appendChild(span);
    });
  }

  function renderAction() {
    var box = document.getElementById("action");
    box.textContent = "";
    var n = now(), rs = roundStart(n), open = collecting(n);
    var nextOpen = rs + ROUND_MS;

    function title(key) { box.appendChild(el("h2", null, t(key))); }
    function body(text) { box.appendChild(el("p", null, text)); }

    if (!token) {
      title("signinTitle");
      body(t("signinBody"));
      var holder = el("div", { "class": "gis" });
      box.appendChild(holder);
      renderGisButton(holder);
    } else if (!me) {
      body("…");
    } else if (installing()) {
      box.classList.add("go");
      title("installTitle");
      body(t("installBody", { mmss: mmss(windowEnd() - n) }));
      // One link is enough: once the invite is accepted, Play's opt-in page turns into the
      // download link. The second row is the extend button.
      var steps = el("ol", { "class": "install-steps" });
      var li = el("li");
      li.appendChild(el("a", { "class": "btn primary", href: OPT_IN, target: "_blank", rel: "noopener" }, t("step1")));
      li.appendChild(el("span", null, t("step1Desc")));
      steps.appendChild(li);
      renderExtend(steps, n);
      box.appendChild(steps);
      box.appendChild(el("p", { "class": "hint" }, t("installHint")));
      var done = el("p", { "class": "hint" });
      done.appendChild(el("a", { href: "/docs/" + lang + "/how-to-use/" }, t("installDone")));
      box.appendChild(done);
    } else if (syncing(n)) {
      title("waitingTitle");
      body(t("syncingBody"));
    } else if (me.state === "waiting") {
      title("waitingTitle");
      body(t("waitingBody", { mmss: mmss(me.from - n), time: clockTime(me.from) }));
    } else if (me.state === "failed" || me.state === "none" || me.state === "installable") {
      // ("installable" here = a window that has ended; the backend says so until the swap lands)
      if (me.state === "failed") {
        title("failedTitle"); body(t("failedBody"));
        var rp = el("p", { "class": "hint" }); rp.appendChild(reportLink()); box.appendChild(rp);
      }
      if (!open) {
        if (me.state !== "failed") title("closedTitle");
        body(t("closedBody", { mmss: mmss(nextOpen - n), time: clockTime(nextOpen) }));
      } else if (taken >= slots) {
        if (me.state !== "failed") title("fullTitle");
        body(t("fullBody", { mmss: mmss(nextOpen - n), time: clockTime(nextOpen) }));
      } else {
        // Signed in but never signed up: say so, or the Google sign-in reads as the sign-up.
        // ("failed" has its own title and "sign up again"; "installable" here signed up for an
        // earlier round — "not signed up yet" would read as if that sign-up was lost.) The
        // line is its own paragraph, and it goes while the sign-up is in flight, when the
        // button already says "Signing you up…".
        var fresh = me.state === "none";
        if (fresh) title("signupTitle");
        else if (me.state !== "failed") title("openTitle");
        if (fresh && !busy) body(t("notSignedUp"));
        body(t("openBody", {
          left: slots - taken, slots: slots,
          mmss: mmss(rs + COLLECT_MS - n), time: clockTime(nextOpen)
        }));
        var btn = el("button", { "class": "btn primary", type: "button" }, busy ? t("signingUp") : t("signUp"));
        if (busy) btn.disabled = true;
        btn.addEventListener("click", join);
        box.appendChild(btn);
      }
    }
    if (!installing()) box.classList.remove("go");
    if (notice) box.appendChild(el("p", { "class": "notice-line" }, notice));
  }

  // From the tester-list swap (:25–:30, or later while the backend still says "syncing")
  // through the install window, a box above the action card tells a signed-up visitor what
  // the Play Store is likely to do (issue #32: "Try again" / "Item not found" until Play
  // catches up) and what to try — first before they hit it, then while they do.
  // It lives outside the action card on purpose: the card is an aria-live region rebuilt
  // every second (its countdown), and screen readers would re-read the whole box each time.
  // So it is built once and only shown or hidden.
  // It is a <details>: "Got it" folds it to its title row, whose "Show tips" pill unfolds it
  // again. The code sets it open or folded only when the phase changes (before the window →
  // in it), never on a clock boundary, so an extended visitor's tips don't fold at :25:
  // - before the window it starts open, unless the visitor folded it for this window — the
  //   fold is stored with the window's start (me.from; the current half hour while syncing),
  //   so it opens again for the next round. Only the visitor's own clicks are stored, not
  //   the code's. sessionStorage may be blocked; then the fold lasts until a reload.
  // - once the window opens it folds, whatever it was, so the install buttons stay near the
  //   top; the visitor can unfold it from there.
  var PREP_TIPS = 3;
  var PREP_KEY = "join.prepFolded";
  var prepFolded = (function () {
    try { return Number(sessionStorage.getItem(PREP_KEY)) || 0; } catch (err) { return 0; }
  })();
  var prepBox = null;      // the <details>, built on first show
  var prepPhase = "";      // "before" / "install" / "" (hidden) — when it last set open/folded
  var prepKey = 0;         // the start of the window the "before" phase is for
  var prepByUser = false;  // the next toggle event comes from the visitor's click
  function buildPrep(prep) {
    var box = el("details");
    var sum = el("summary");
    sum.appendChild(el("h3", null, t("prepTitle")));
    var pill = el("span", { "class": "prep-toggle" });
    pill.appendChild(el("span", { "class": "prep-show" }, t("prepShow")));
    pill.insertAdjacentHTML("beforeend",
      '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>');
    sum.appendChild(pill);
    sum.addEventListener("click", function () { prepByUser = true; });
    box.appendChild(sum);
    box.appendChild(el("p", null, t("prepIntro")));
    var list = el("ul");
    for (var i = 1; i <= PREP_TIPS; i++) list.appendChild(el("li", null, t("prepTip" + i)));
    box.appendChild(list);
    var ok = el("button", { "class": "prep-ok", type: "button" }, t("prepGotIt"));
    ok.addEventListener("click", function () {
      prepByUser = true; box.open = false;
      sum.focus();   // the button just folded away; keep keyboard focus where it was
    });
    box.appendChild(ok);
    box.addEventListener("toggle", function () {
      prep.classList.toggle("folded", !box.open);
      if (prepByUser && prepPhase === "before") {
        prepFolded = box.open ? 0 : prepKey;
        try { sessionStorage.setItem(PREP_KEY, String(prepFolded)); } catch (err) {}
      }
      prepByUser = false;
    });
    prep.classList.add("folded");   // a new <details> starts closed
    prep.appendChild(box);
    return box;
  }
  function renderPrep(n) {
    var prep = document.getElementById("prep");
    var mine = installing();
    var show = !!token && !!me &&
      (mine || syncing(n) || (me.state === "waiting" && !collecting(n)));
    if (show) {
      if (!prepBox) prepBox = buildPrep(prep);
      var phase = mine ? "install" : "before";
      var key = mine ? 0 : (me.state === "waiting" && me.from) || roundStart(n);
      if (phase !== prepPhase || key !== prepKey) {
        prepPhase = phase; prepKey = key;
        prepBox.open = !mine && prepFolded !== key;
      }
    } else {
      prepPhase = "";
    }
    if (prep.hidden === show) prep.hidden = !show;
  }

  // The install window's second row: extend it into the next round. The button stays
  // greyed out until the last EXTEND_MS of the window. extendedUntil is set once they have;
  // after the swap the backend just reports the new, later until (and the button greys
  // out again until that window's last minutes).
  function renderExtend(list, n) {
    if (!collecting(n) || n >= me.until) {
      if (!me.extendedUntil) return;   // the swap is under way; too late to extend
    }
    var next = me.until + ROUND_MS, label, desc, enabled = false;
    if (me.extendedUntil) {
      label = t("extendedBtn", { time: clockTime(me.extendedUntil) });
      desc = t("extendedNote", { time: clockTime(me.extendedUntil) });
    } else if (me.until - n > EXTEND_MS) {
      label = t("extendBtn", { time: clockTime(next) });
      desc = t("extendSoon", { time: clockTime(me.until - EXTEND_MS) });
    } else {
      label = busy ? t("extending") : t("extendBtn", { time: clockTime(next) });
      desc = t("extendBody", { time: clockTime(next) });
      enabled = !busy;
    }
    var li = el("li", { "class": "extend" });
    var btn = el("button", { "class": "btn", type: "button" }, label);
    btn.disabled = !enabled;
    if (enabled) btn.addEventListener("click", extend);
    li.appendChild(btn);
    li.appendChild(el("span", null, desc));
    list.appendChild(li);
  }

  function renderAccount() {
    var row = document.getElementById("account");
    row.hidden = !token;
    if (token) document.getElementById("account-email").textContent = t("signedInAs", { email: email });
  }

  // The action card is rebuilt at most once a second, and only when its text changes,
  // so the Google button iframe isn't torn down on every tick.
  var lastKey = "";
  // The install-video link sits under the intro, and moves below the card while a signed-up
  // visitor waits for the window. Outside the card, which is rebuilt every second.
  // Phones get the vertical upload (the same 640px split as the join guide's player).
  if (matchMedia("(max-width: 640px)").matches)
    document.querySelectorAll(".watch a").forEach(function (a) { a.href = a.getAttribute("data-tall"); });
  function renderWatch(n) {
    var waiting = !!token && !!me && (me.state === "waiting" || syncing(n));
    document.getElementById("watch").hidden = waiting;
    document.getElementById("watch-wait").hidden = !waiting;
  }

  function render() {
    renderClock();
    renderAccount();
    var n = now();
    var key = [token ? 1 : 0, me && me.state, busy, notice, taken, slots, collecting(n),
      Math.floor(n / 1000)].join("|");
    if (!token) key = [0, notice, collecting(n)].join("|");   // keep the sign-in button still
    if (key !== lastKey) { lastKey = key; renderAction(); }
    renderPrep(n);
    renderWatch(n);
  }

  // The shared top-right language menu (_includes/tools.html, join mode) links every language
  // to /join/?lang=…, because the build can't know which one this visit picks. Tick the
  // current one the way the landing pages do: an unlinked entry with aria-current, its name
  // on the menu button. The settings-guide button is built in English; point it at this
  // language's guide, with that entry's label and tooltip.
  function markLangMenu() {
    var link = document.querySelector('.lang-menu a[lang="' + lang + '"]');
    if (!link) return;
    var cur = document.createElement("span");
    cur.lang = lang;
    cur.setAttribute("aria-current", "page");
    cur.textContent = link.textContent;
    link.parentNode.replaceChild(cur, link);
    var summary = document.querySelector(".lang-menu > summary");
    summary.querySelector(".cur").textContent = cur.textContent;
    summary.title = link.getAttribute("data-label");
    summary.setAttribute("aria-label", link.getAttribute("data-label") + ": " + cur.textContent);
    var guide = document.querySelector(".tools a.guide");
    if (guide) {
      guide.href = "/docs/" + lang + "/settings/";
      guide.title = link.getAttribute("data-guide-title");
      guide.querySelector(".guide-label").textContent = link.getAttribute("data-guide");
    }
  }

  function applyStaticText() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("title");
    document.querySelectorAll("[data-t]").forEach(function (e) {
      e.textContent = t(e.getAttribute("data-t"), { slots: slots === null ? "…" : slots, n: e.getAttribute("data-n") });
    });
    // Footer links to site-only docs pages (privacy policy, terms): same page, page's language.
    document.querySelectorAll("a[data-doc]").forEach(function (a) {
      a.href = "/docs/" + lang + "/" + a.getAttribute("data-doc") + "/";
    });
  }

  // FAQ: static copy; {verify} / {howto} in an answer become links to the landing page's
  // "Verify in Android Auto" section and the How to Use guide, in the page's language.
  var FAQ_COUNT = 9;
  function renderFaq() {
    var links = {
      verify: [(lang === "en" ? "/" : "/" + lang + "/") + "#verify", t("verifyLink")],
      howto: ["/docs/" + lang + "/how-to-use/", t("howtoLink")]
    };
    var list = document.getElementById("faq-list");
    list.textContent = "";
    for (var i = 1; i <= FAQ_COUNT; i++) {
      var d = el("details");
      d.appendChild(el("summary", null, t("faq" + i + "q")));
      var p = el("p");
      t("faq" + i + "a").split(/(\{verify\}|\{howto\})/).forEach(function (part) {
        var m = /^\{(verify|howto)\}$/.exec(part);
        if (m) p.appendChild(el("a", { href: links[m[1]][0] }, links[m[1]][1]));
        else if (part) p.appendChild(document.createTextNode(part));
      });
      d.appendChild(p);
      list.appendChild(d);
    }
    var rp = el("p", { "class": "report" });
    rp.appendChild(reportLink());
    list.appendChild(rp);
  }

  document.getElementById("switch").addEventListener("click", function () {
    if (gisReady) google.accounts.id.disableAutoSelect();
    saveToken(null); me = null; notice = ""; lastKey = ""; render();
  });
  // The Google button's theme is fixed when it renders, so redraw it when the theme flips.
  new MutationObserver(function () {
    if (!token) { lastKey = ""; render(); }
  }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "visible") refresh();
  });

  // Load Google sign-in with the page's language: the button ignores renderButton's
  // `locale` in favour of the browser/account language, but honours the script's hl.
  var gsi = document.createElement("script");
  gsi.src = "https://accounts.google.com/gsi/client?hl=" + encodeURIComponent(lang);
  gsi.async = true;
  document.head.appendChild(gsi);

  applyStaticText();
  markLangMenu();
  renderFaq();
  render();
  refresh();
  setInterval(function () {
    if (Date.now() >= nextRefresh) refresh();
    render();
  }, 1000);
  // Returning visitors: let One Tap / FedCM sign them in without a click.
  window.addEventListener("load", function () { if (!token) promptSignIn(); });
})();
