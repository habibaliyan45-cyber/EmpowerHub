/* =====================================================================
   Empower Hub AI Career Advisor - chatbot.js
   A standalone floating chat widget. It builds its own HTML, so you only
   add two lines before </body> (see the end of this comment).
   It never touches your existing HTML, CSS or scripts: every class and id
   starts with "eh-chat-".

   ---------------------------------------------------------------------
   HOW IT TALKS TO AN AI
   ---------------------------------------------------------------------
   The widget calls a secure same-origin backend:
     The widget sends:  POST /api/chat   (Content-Type: application/json)
         { "messages": [ { "role": "user", "content": "..." },
                         { "role": "assistant", "content": "..." } ],
           "lang": "en" }                 // "en" or "ur"
     Your backend must answer with JSON:  { "reply": "text to show" }
     Keep your OpenAI key and system instruction on the server. GitHub Pages
     is static and cannot run /api/chat; deploy this project to Vercel and
     set OPENAI_API_KEY there.

   ---------------------------------------------------------------------
   TWO LINES TO ADD BEFORE </body> ON EVERY PAGE
     <link rel="stylesheet" href="chatbot.css">
     <script src="chatbot.js" defer></script>
   ===================================================================== */
(function () {
  "use strict";
  if (window.__ehChatLoaded) return;          // never load twice
  window.__ehChatLoaded = true;

  /* ------------------------- SETTINGS ------------------------- */
  var DEFAULT_LOCAL_ENDPOINT = "http://127.0.0.1:3000/api/chat";
  var isFileProtocol = typeof window !== "undefined" && window.location && window.location.protocol === "file:";
  var CONFIG = {
    endpoint: isFileProtocol ? DEFAULT_LOCAL_ENDPOINT : "/api/chat",
    fallbackEndpoint: DEFAULT_LOCAL_ENDPOINT,
    timeoutMs: 30000,                         // give up after 30 seconds
    maxHistory: 20                            // how many past messages are sent each time
  };
  var USER_CFG = window.EH_CHAT_CONFIG || {};
  var hasCustomEndpoint = Object.prototype.hasOwnProperty.call(USER_CFG, "endpoint") && !!USER_CFG.endpoint;
  for (var k in USER_CFG) { if (Object.prototype.hasOwnProperty.call(USER_CFG, k)) CONFIG[k] = USER_CFG[k]; }

  /* --------------------------- TEXT --------------------------- */
  var TEXT = {
    en: {
      launcher: "Ask AI Advisor",
      title: "Empower Hub AI Career Advisor",
      online: "Online",
      close: "Close chat",
      placeholder: "Type your question…",
      send: "Send message",
      typing: "The advisor is typing…",
      greeting: "Hi! I'm your Empower Hub AI Career Advisor. 👋\nTell me about your education and interests, and I'll help you choose a career, improve your CV or practise for interviews.\nWhere would you like to start?",
      chips: ["Help me choose a career", "Review my CV skills", "What jobs fit my major?", "Prepare for an interview"],
      error: "Sorry, I couldn't reach the advisor just now. Make sure the backend server is running and try again.",
      configError: "The AI backend is running, but no API key is configured yet. Add GEMINI_API_KEY or OPENAI_API_KEY to your .env file and restart the server.",
      keyError: "The AI provider rejected the server API key (401). Check your GEMINI_API_KEY or OPENAI_API_KEY in .env and restart the server.",
      permissionError: "The AI provider denied access for this API key (403). Check that your key and project have permission to use the configured model.",
      rateError: "The AI provider rate limit or quota was reached (429). Please wait a moment or check your API quota, then try again.",
      timeoutError: "The AI advisor took too long to respond. Please try again.",
      retry: "Try again",
      note: "AI can make mistakes. Please double-check important details."
    },
    ur: {
      launcher: "AI مشیر سے پوچھیں",
      title: "ایمپاورہب AI کیریئر ایڈوائزر",
      online: "آن لائن",
      close: "چیٹ بند کریں",
      placeholder: "اپنا سوال لکھیں…",
      send: "پیغام بھیجیں",
      typing: "ایڈوائزر لکھ رہا ہے…",
      greeting: "السلام علیکم! میں ایمپاورہب کا AI کیریئر ایڈوائزر ہوں۔ 👋\nاپنی تعلیم اور دلچسپیاں بتائیں، میں کیریئر چننے، سی وی بہتر بنانے اور انٹرویو کی تیاری میں آپ کی مدد کروں گا۔\nآپ کہاں سے شروع کرنا چاہیں گے؟",
      chips: ["کیریئر کا انتخاب کرنے میں مدد کریں", "میری سی وی کی مہارتوں کا جائزہ لیں", "میرے مضمون کے لیے کون سی نوکریاں موزوں ہیں؟", "انٹرویو کی تیاری کروائیں"],
      error: "معذرت، ابھی ایڈوائزر سے رابطہ نہیں ہو سکا۔ یقینی بنائیں کہ بیک اینڈ سرور چل رہا ہے اور دوبارہ کوشش کریں۔",
      configError: "AI بیک اینڈ چل رہا ہے، لیکن ابھی کوئی API key سیٹ نہیں ہے۔ اپنی .env فائل میں GEMINI_API_KEY یا OPENAI_API_KEY شامل کریں اور سرور دوبارہ چلائیں۔",
      keyError: "AI سروس نے سرور کی API key مسترد کر دی (401)۔ .env فائل میں GEMINI_API_KEY یا OPENAI_API_KEY چیک کریں اور سرور دوبارہ چلائیں۔",
      permissionError: "AI سروس نے اس key کو اجازت نہیں دی (403)۔ چیک کریں کہ آپ کی key اور پراجیکٹ کو منتخب ماڈل استعمال کرنے کی اجازت ہے۔",
      rateError: "AI سروس کی حد یا کوٹہ پورا ہو گیا ہے (429)۔ تھوڑی دیر بعد دوبارہ کوشش کریں یا اپنا API کوٹہ چیک کریں۔",
      timeoutError: "AI ایڈوائزر نے جواب دینے میں بہت زیادہ وقت لیا۔ براہ کرم دوبارہ کوشش کریں۔",
      retry: "دوبارہ کوشش کریں",
      note: "AI سے غلطی ہو سکتی ہے۔ اہم باتوں کی خود تصدیق کر لیں۔"
    }
  };
  function lang() { return document.documentElement.lang === "ur" ? "ur" : "en"; }
  function T() { return TEXT[lang()]; }

  /* --------------------------- STATE --------------------------- */
  var STORE_KEY = "eh-chat-history-v1";
  var history = [];                           // [{role:"user"|"assistant", content}]
  var busy = false, isOpen = false, errorEl = null, lastErrorCode = null,
      typingEl = null, chipsEl = null, greetEl = null;

  function loadHistory() {
    try { var r = JSON.parse(sessionStorage.getItem(STORE_KEY) || "[]"); if (Array.isArray(r)) history = r.filter(function (m) { return m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string"; }); } catch (e) { history = []; }
  }
  function saveHistory() { try { sessionStorage.setItem(STORE_KEY, JSON.stringify(history.slice(-60))); } catch (e) {} }

  /* ------------------------ SAFE FORMATTING ------------------------ */
  // Escape everything first, then allow only **bold**, *italic*, lists and paragraphs.
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function inline(s) {
    return esc(s).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
                 .replace(/(^|[\s(])\*(?!\s)(.+?)\*(?=[\s).,!?:;]|$)/g, "$1<em>$2</em>");
  }
  function format(text) {
    var out = [], list = null;
    function close() { if (list) { out.push("</" + list + ">"); list = null; } }
    String(text).replace(/\r/g, "").split("\n").forEach(function (line) {
      var m;
      if ((m = line.match(/^\s*[-*•]\s+(.*)/))) { if (list !== "ul") { close(); out.push("<ul>"); list = "ul"; } out.push("<li>" + inline(m[1]) + "</li>"); }
      else if ((m = line.match(/^\s*\d+[.)]\s+(.*)/))) { if (list !== "ol") { close(); out.push("<ol>"); list = "ol"; } out.push("<li>" + inline(m[1]) + "</li>"); }
      else if ((m = line.match(/^\s*#{1,4}\s+(.*)/))) { close(); out.push("<p><strong>" + inline(m[1]) + "</strong></p>"); }
      else if (!line.trim()) { close(); }
      else { close(); out.push("<p>" + inline(line) + "</p>"); }
    });
    close();
    return out.join("");
  }

  /* --------------------------- BUILD UI --------------------------- */
  var ICON_CHAT = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 5.5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6.2L8 21v-3.5H5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z" fill="#bfff00"/><path d="M15.5 9l.7 1.6 1.6.7-1.6.7-.7 1.6-.7-1.6-1.6-.7 1.6-.7z" fill="#073a41"/></svg>';
  var ICON_CLOSE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICON_SEND = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3.4 20.4l17.4-8a.5.5 0 0 0 0-.9l-17.4-8a.5.5 0 0 0-.7.6L4.9 11l8.6 1-8.6 1-2.2 6.8a.5.5 0 0 0 .7.6z"/></svg>';
  var ICON_BOT = '<svg viewBox="0 0 24 24" fill="#bfff00" aria-hidden="true"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9z"/><path d="M18.5 15l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" opacity=".85"/></svg>';

  var root = document.createElement("div");
  root.className = "eh-chat-root";
  root.innerHTML =
    '<button type="button" class="eh-chat-launcher" aria-expanded="false" aria-controls="eh-chat-panel">' +
      '<span class="eh-chat-launcher-icon">' + ICON_CHAT + '</span><span class="eh-chat-launcher-text"></span><span class="eh-chat-dot" aria-hidden="true"></span>' +
    '</button>' +
    '<div class="eh-chat-panel" id="eh-chat-panel" role="dialog" aria-labelledby="eh-chat-title">' +
      '<div class="eh-chat-head">' +
        '<div class="eh-chat-avatar">' + ICON_BOT + '</div>' +
        '<div class="eh-chat-headtext"><div class="eh-chat-title" id="eh-chat-title"></div><div class="eh-chat-status"><i></i><span class="eh-chat-online"></span></div></div>' +
        '<button type="button" class="eh-chat-close">' + ICON_CLOSE + '</button>' +
      '</div>' +
      '<div class="eh-chat-messages" role="log" aria-live="polite" tabindex="0"></div>' +
      '<form class="eh-chat-form" autocomplete="off">' +
        '<textarea class="eh-chat-input" rows="1" maxlength="1000"></textarea>' +
        '<button type="submit" class="eh-chat-send">' + ICON_SEND + '</button>' +
      '</form>' +
      '<div class="eh-chat-note"></div>' +
    '</div>';

  function q(sel) { return root.querySelector(sel); }
  var launcher = q(".eh-chat-launcher"), panel = q(".eh-chat-panel"), msgs = q(".eh-chat-messages"),
      form = q(".eh-chat-form"), input = q(".eh-chat-input"), sendBtn = q(".eh-chat-send"), closeBtn = q(".eh-chat-close");

  function resolveErrorText(t, errorCode) {
    if (errorCode === "AI_NOT_CONFIGURED") return t.configError;
    if (errorCode === "PROVIDER_AUTH_FAILED" || errorCode === "OPENAI_AUTH_FAILED") return t.keyError;
    if (errorCode === "PROVIDER_PERMISSION_DENIED" || errorCode === "OPENAI_PERMISSION_DENIED") return t.permissionError;
    if (errorCode === "PROVIDER_RATE_LIMITED") return t.rateError;
    if (errorCode === "PROVIDER_TIMEOUT" || errorCode === "REQUEST_TIMEOUT") return t.timeoutError;
    return t.error;
  }

  function applyText() {
    var t = T();
    q(".eh-chat-launcher-text").textContent = t.launcher;
    q(".eh-chat-title").textContent = t.title;
    q(".eh-chat-online").textContent = t.online;
    q(".eh-chat-note").textContent = t.note;
    closeBtn.setAttribute("aria-label", t.close);
    sendBtn.setAttribute("aria-label", t.send);
    input.setAttribute("placeholder", t.placeholder);
    input.setAttribute("aria-label", t.placeholder);
    if (greetEl) greetEl.textContent = t.greeting;
    if (chipsEl) { var b = chipsEl.querySelectorAll(".eh-chat-chip"); for (var i = 0; i < b.length; i++) b[i].textContent = t.chips[i]; }
    if (errorEl) {
      errorEl.firstChild.textContent = resolveErrorText(t, lastErrorCode);
      errorEl.querySelector(".eh-chat-retry").textContent = t.retry;
    }
    var sr = msgs.querySelector(".eh-chat-typing .eh-chat-sr"); if (sr) sr.textContent = t.typing;
  }

  /* ------------------------- MESSAGE HELPERS ------------------------- */
  function scrollDown() { msgs.scrollTop = msgs.scrollHeight; }
  function addMessage(role, text) {
    var el = document.createElement("div");
    el.className = "eh-chat-msg " + (role === "user" ? "eh-chat-user" : "eh-chat-bot");
    if (role === "user") el.textContent = text; else el.innerHTML = format(text);
    msgs.appendChild(el); scrollDown();
    return el;
  }
  function showTyping() {
    typingEl = document.createElement("div");
    typingEl.className = "eh-chat-msg eh-chat-bot eh-chat-typing";
    typingEl.setAttribute("role", "status");
    typingEl.innerHTML = '<span class="eh-chat-sr"></span><i></i><i></i><i></i>';
    typingEl.firstChild.textContent = T().typing;
    msgs.appendChild(typingEl); scrollDown();
  }
  function hideTyping() { if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl); typingEl = null; }
  function removeChips() { if (chipsEl && chipsEl.parentNode) chipsEl.parentNode.removeChild(chipsEl); chipsEl = null; }
  function removeError() {
    if (errorEl && errorEl.parentNode) errorEl.parentNode.removeChild(errorEl);
    errorEl = null; lastErrorCode = null;
  }
  function setBusy(v) { busy = v; sendBtn.disabled = v; msgs.setAttribute("aria-busy", v ? "true" : "false"); }

  function showError(errorCode) {
    removeError();
    lastErrorCode = errorCode || null;
    var t = T();
    errorEl = document.createElement("div");
    errorEl.className = "eh-chat-msg eh-chat-bot eh-chat-error";
    errorEl.setAttribute("role", "alert");
    errorEl.appendChild(document.createTextNode(resolveErrorText(t, lastErrorCode)));
    var br = document.createElement("div");
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "eh-chat-retry"; btn.textContent = t.retry;
    btn.addEventListener("click", retry);
    br.appendChild(btn); errorEl.appendChild(br);
    msgs.appendChild(errorEl); scrollDown();
  }

  /* ----------------------------- NETWORK ----------------------------- */
  function recentMessages() {
    var m = history.slice(-CONFIG.maxHistory);
    while (m.length && m[0].role !== "user") m.shift();   // a chat must start with the user
    return m;
  }
  function withTimeout(run) {
    var ctl = typeof AbortController === "function" ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctl) ctl.abort(); }, CONFIG.timeoutMs);
    return run(ctl ? ctl.signal : undefined).then(function (v) { clearTimeout(timer); return v; }, function (e) { clearTimeout(timer); throw e; });
  }

  function postChat(endpoint, payload, signal) {
    return fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
      signal: signal
    }).then(function (r) {
      return r.text().then(function (raw) {
        var d = null;
        if (raw) { try { d = JSON.parse(raw); } catch (e) { d = null; } }
        if (!r.ok) {
          var error = new Error((d && d.error) || ("HTTP " + r.status));
          error.status = r.status;
          error.code = d && d.code;
          throw error;
        }
        if (!d) throw new Error("Invalid server response");
        return d;
      });
    });
  }

  function shouldTryLocalFallback(err) {
    if (hasCustomEndpoint || isFileProtocol || !CONFIG.fallbackEndpoint || CONFIG.endpoint === CONFIG.fallbackEndpoint) return false;
    var host = window.location && window.location.hostname;
    if (host !== "localhost" && host !== "127.0.0.1") return false;
    if (window.location.port === "3000") return false;
    return !err.status || err.status === 404 || err.status === 405 || err.status === 501;
  }

  // The API key is kept by the server; the browser only calls this endpoint.
  function callBackend(messages) {
    var payload = JSON.stringify({ messages: messages, lang: lang() });
    return withTimeout(function (signal) {
      return postChat(CONFIG.endpoint, payload, signal).catch(function (err) {
        if (err && err.name === "AbortError") {
          var timeoutErr = new Error("Request timed out");
          timeoutErr.code = "REQUEST_TIMEOUT";
          throw timeoutErr;
        }
        if (shouldTryLocalFallback(err)) {
          return postChat(CONFIG.fallbackEndpoint, payload, signal);
        }
        throw err;
      }).then(function (d) {
        var text = d && (d.reply || d.message || d.text);
        if (!text) throw new Error("Empty reply");
        return String(text);
      });
    });
  }

  function askAI() {
    return callBackend(recentMessages());
  }

  /* ------------------------------ ACTIONS ------------------------------ */
  function run() {
    setBusy(true); removeError(); showTyping();
    askAI().then(function (reply) {
      hideTyping(); addMessage("assistant", reply);
      history.push({ role: "assistant", content: reply }); saveHistory();
    }).catch(function (error) {
      hideTyping(); showError(error && error.code);
    }).then(function () { setBusy(false); });
  }
  function send(text) {
    text = String(text || "").trim();
    if (!text || busy) return;
    removeChips(); removeError();
    addMessage("user", text);
    history.push({ role: "user", content: text }); saveHistory();
    input.value = ""; resizeInput();
    run();
  }
  function retry() { if (!busy) run(); }

  function resizeInput() {
    input.style.height = "auto";
    input.style.height = Math.min(input.scrollHeight, 120) + "px";
  }

  function open() {
    if (isOpen) return;
    isOpen = true; root.classList.add("eh-chat-open"); launcher.setAttribute("aria-expanded", "true");
    scrollDown();
    if (window.matchMedia && matchMedia("(pointer:fine)").matches) setTimeout(function () { input.focus(); }, 60);
  }
  function close() {
    if (!isOpen) return;
    var hadFocus = panel.contains(document.activeElement);
    isOpen = false; root.classList.remove("eh-chat-open"); launcher.setAttribute("aria-expanded", "false");
    if (hadFocus) launcher.focus();
  }

  /* ------------------------------ START ------------------------------ */
  function start() {
    if (!document.body) return;
    loadHistory();

    greetEl = document.createElement("div");
    greetEl.className = "eh-chat-msg eh-chat-bot";
    greetEl.style.whiteSpace = "pre-line";
    msgs.appendChild(greetEl);

    history.forEach(function (m) { addMessage(m.role, m.content); });
    if (!history.length) {
      chipsEl = document.createElement("div");
      chipsEl.className = "eh-chat-chips";
      for (var i = 0; i < 4; i++) {
        (function (idx) {
          var b = document.createElement("button");
          b.type = "button"; b.className = "eh-chat-chip";
          b.addEventListener("click", function () { send(T().chips[idx]); });
          chipsEl.appendChild(b);
        })(i);
      }
      msgs.appendChild(chipsEl);
    }
    applyText();
    document.body.appendChild(root);

    launcher.addEventListener("click", function () { isOpen ? close() : open(); });
    closeBtn.addEventListener("click", close);
    form.addEventListener("submit", function (e) { e.preventDefault(); send(input.value); });
    input.addEventListener("input", resizeInput);
    input.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); send(input.value); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && isOpen) close(); });

    // Follow the site's English / Urdu switch
    new MutationObserver(applyText).observe(document.documentElement, { attributes: true, attributeFilter: ["lang", "dir"] });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();

  window.EHChat = { open: open, close: close, send: send };
})();
