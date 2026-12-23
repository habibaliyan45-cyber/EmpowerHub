/* EmpowerHub Phase 2: accounts, learner profile, course catalog, enrollments (Firebase compat SDK). */
(function () {
  var V = "10.12.2", B = "https://www.gstatic.com/firebasejs/" + V + "/";
  var cfg = window.EMPOWERHUB_FIREBASE || {};
  var configured = cfg.apiKey && cfg.apiKey.indexOf("YOUR_") !== 0 && cfg.projectId && cfg.projectId.indexOf("YOUR_") !== 0;
  var onCourses = !!document.querySelector("#clist");
  var auth, db, user = null, mode = "in", courses = {}, enrolled = {};

  Object.assign(T.en, {
    n_courses: "Courses", signin: "Sign in", signout: "Sign out", signup: "Create account", email: "Email", pass: "Password (8+ characters)", nm: "Full name",
    a_in: "Sign in", a_up: "Create your account", sw_up: "New here? Create an account", sw_in: "Already have an account? Sign in",
    setup: "Accounts are not connected yet. Add your Firebase settings to firebase-config.js, then reload.",
    e_em: "Enter a valid email address.", e_pw: "Use at least 8 characters.", e_nm2: "Enter your name (at least 2 letters).",
    e_exists: "This email already has an account. Try signing in.", e_bad: "Email or password is incorrect.", e_gen: "Something went wrong. Check your connection and try again.",
    th_course: "Academy Teal · Free Courses", th_dash: "Learner Studio · Private Dashboard",
    dash_t: "My dashboard", dash_s: "Your profile is private. Only you can see it.", p_city: "City", p_edu: "Education level", save: "Save profile", saved: "Profile saved.",
    edu_matric: "Matric", edu_inter: "Intermediate", edu_bachelor: "Bachelor’s", edu_master: "Master’s", edu_other: "Other", my_c: "My courses", none_en: "You have not enrolled in any course yet.",
    c_t: "Free courses", c_s: "Courses appear here after an instructor publishes them and an admin approves them.", c_none: "No courses are published yet.",
    enroll: "Enroll", enrolled: "Enrolled", lvl: "Level", prog: "Progress", loadfail: "Could not load courses. Check your connection."
  });
  Object.assign(T.ur, {
    n_courses: "کورسز", signin: "سائن اِن", signout: "سائن آؤٹ", signup: "اکاؤنٹ بنائیں", email: "ای میل", pass: "پاس ورڈ (کم از کم 8 حروف)", nm: "پورا نام",
    a_in: "سائن اِن کریں", a_up: "اپنا اکاؤنٹ بنائیں", sw_up: "نئے ہیں؟ اکاؤنٹ بنائیں", sw_in: "پہلے سے اکاؤنٹ ہے؟ سائن اِن کریں",
    setup: "اکاؤنٹس ابھی منسلک نہیں ہیں۔ firebase-config.js میں اپنی Firebase سیٹنگز شامل کریں اور صفحہ دوبارہ کھولیں۔",
    e_em: "درست ای میل پتہ لکھیں۔", e_pw: "کم از کم 8 حروف استعمال کریں۔", e_nm2: "اپنا نام لکھیں (کم از کم 2 حروف)۔",
    e_exists: "اس ای میل کا اکاؤنٹ پہلے سے موجود ہے۔ سائن اِن کریں۔", e_bad: "ای میل یا پاس ورڈ درست نہیں ہے۔", e_gen: "کچھ غلط ہو گیا۔ انٹرنیٹ چیک کریں اور دوبارہ کوشش کریں۔",
    th_course: "اکیڈمی · مفت کورسز", th_dash: "لرنر اسٹوڈیو · ذاتی ڈیش بورڈ",
    dash_t: "میرا ڈیش بورڈ", dash_s: "آپ کی پروفائل نجی ہے۔ صرف آپ اسے دیکھ سکتے ہیں۔", p_city: "شہر", p_edu: "تعلیمی سطح", save: "پروفائل محفوظ کریں", saved: "پروفائل محفوظ ہو گئی۔",
    edu_matric: "میٹرک", edu_inter: "انٹرمیڈیٹ", edu_bachelor: "بیچلر", edu_master: "ماسٹر", edu_other: "دیگر", my_c: "میرے کورسز", none_en: "آپ نے ابھی کسی کورس میں داخلہ نہیں لیا۔",
    c_t: "مفت کورسز", c_s: "کورسز اس وقت یہاں نظر آئیں گے جب کوئی انسٹرکٹر انہیں شائع کرے اور ایڈمن منظور کرے۔", c_none: "ابھی کوئی کورس شائع نہیں ہوا۔",
    enroll: "داخلہ لیں", enrolled: "داخلہ ہو چکا", lvl: "سطح", prog: "پیش رفت", loadfail: "کورسز لوڈ نہیں ہو سکے۔ انٹرنیٹ چیک کریں۔"
  });

  function $(i) { return document.getElementById(i); }
  function esc(s) { var d = document.createElement("div"); d.textContent = s == null ? "" : s; return d.innerHTML; }
  function pick(o, k) { return (lang === "ur" && o[k + "_ur"]) || o[k + "_en"] || o[k] || ""; }

  var tools = document.querySelector(".tools");
  var btn = document.createElement("button"); btn.type = "button"; btn.className = "chip"; btn.id = "authbtn";
  btn.style.borderColor = "var(--t-course)"; btn.style.color = "var(--t-course)";
  tools.insertBefore(btn, tools.firstChild);

  var nav = document.querySelector("nav");
  var a = document.createElement("a"); a.href = "courses.html"; a.setAttribute("data-i18n", "n_courses");
  nav.insertBefore(a, nav.querySelector('a[href="pakistan.html"]') || nav.children[4]);

  document.body.insertAdjacentHTML("beforeend",
    '<dialog id="adlg"><form id="af" novalidate><h2 style="font-size:1.3rem" id="at"></h2><p class="note hide" id="asetup" data-i18n="setup" style="margin-top:6px"></p>' +
    '<div id="nmrow"><label for="a_n" data-i18n="nm"></label><input id="a_n" autocomplete="name"></div>' +
    '<label for="a_e" data-i18n="email"></label><input id="a_e" type="email" autocomplete="email">' +
    '<label for="a_p" data-i18n="pass"></label><input id="a_p" type="password" autocomplete="current-password"><div class="err" id="aerr" role="alert"></div>' +
    '<div class="cta" style="margin-top:14px"><button type="submit" class="btn b-main" id="asub"></button><button type="button" class="btn b-line" id="aclose" data-i18n="close"></button></div>' +
    '<p style="margin-top:12px"><a href="#" id="asw"></a></p></form></dialog>');

  function loadScript(src) { return new Promise(function (ok, no) { var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s); }); }
  function initFB() {
    return loadScript(B + "firebase-app-compat.js").then(function () { return loadScript(B + "firebase-auth-compat.js"); })
      .then(function () { return loadScript(B + "firebase-firestore-compat.js"); })
      .then(function () { firebase.initializeApp(cfg); auth = firebase.auth(); db = firebase.firestore(); auth.onAuthStateChanged(onUser); if (onCourses) loadCourses(); });
  }

  function paint() {
    btn.textContent = user ? t("signout") : t("signin");
    $("at").textContent = mode === "in" ? t("a_in") : t("a_up");
    $("asub").textContent = mode === "in" ? t("a_in") : t("signup");
    $("asw").textContent = mode === "in" ? t("sw_up") : t("sw_in");
    $("nmrow").classList.toggle("hide", mode === "in");
    $("a_p").setAttribute("autocomplete", mode === "in" ? "current-password" : "new-password");
    $("asetup").classList.toggle("hide", configured);
    $("p_e").innerHTML = ["", "matric", "inter", "bachelor", "master", "other"].map(function (k) { return '<option value="' + k + '">' + (k ? esc(t("edu_" + k)) : "–") + "</option>"; }).join("");
    if (user && window._prof) { $("p_c").value = _prof.city || ""; $("p_e").value = _prof.education || ""; }
    renderCourses();
  }

  function renderCourses() {
    var ids = Object.keys(courses), h = "", my = "";
    ids.forEach(function (id) {
      var c = courses[id], on = !!enrolled[id];
      h += '<div class="mod"><h3>' + esc(pick(c, "title")) + '</h3><p style="font-size:.9rem;color:var(--mute);margin:0 0 10px">' + esc(pick(c, "description")) + '</p><span class="badge">' + esc(t("lvl")) + ": " + esc(c.level) + '</span><br><br>' +
        '<button type="button" class="btn b-green" style="width:100%" data-en="' + esc(id) + '"' + (on ? " disabled" : "") + ">" + esc(on ? t("enrolled") : t("enroll")) + "</button></div>";
      if (on) my += '<div class="mod"><h3>' + esc(pick(c, "title")) + '</h3><span class="badge">' + esc(t("prog")) + ": " + (enrolled[id].progress || 0) + "%</span></div>";
    });
    $("clist").innerHTML = h; $("mylist").innerHTML = my;
    if (!$("cmsg").dataset.err) $("cmsg").textContent = ids.length ? "" : t("c_none");
    $("mymsg").textContent = my ? "" : t("none_en");
  }

  function loadCourses() {
    db.collection("courses").where("status", "==", "published").get().then(function (s) {
      courses = {}; s.forEach(function (d) { courses[d.id] = d.data(); }); $("cmsg").dataset.err = ""; renderCourses();
    }).catch(function () { $("cmsg").dataset.err = "1"; $("cmsg").textContent = t("loadfail"); });
  }

  function onUser(u) {
    user = u; $("dashboard").classList.toggle("hide", !u); enrolled = {}; window._prof = null;
    if (u && onCourses) {
      db.collection("user_profiles").doc(u.uid).get().then(function (d) { window._prof = d.exists ? d.data() : {}; paint(); });
      db.collection("enrollments").where("uid", "==", u.uid).get().then(function (s) { s.forEach(function (d) { enrolled[d.data().courseId] = d.data(); }); renderCourses(); });
    }
    paint();
  }

  btn.onclick = function () {
    if (user) { auth.signOut(); return; }
    $("aerr").textContent = ""; paint(); $("adlg").showModal ? $("adlg").showModal() : $("adlg").setAttribute("open", "");
  };
  $("aclose").onclick = function () { $("adlg").close ? $("adlg").close() : $("adlg").removeAttribute("open"); };
  $("asw").onclick = function (e) { e.preventDefault(); mode = mode === "in" ? "up" : "in"; $("aerr").textContent = ""; paint(); };

  $("af").onsubmit = function (e) {
    e.preventDefault();
    var em = $("a_e").value.trim(), pw = $("a_p").value, nm = $("a_n").value.trim(), err = $("aerr");
    if (!configured) { err.textContent = t("setup"); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { err.textContent = t("e_em"); return; }
    if (pw.length < 8) { err.textContent = t("e_pw"); return; }
    if (mode === "up" && nm.length < 2) { err.textContent = t("e_nm2"); return; }
    err.textContent = "";
    var p = mode === "in" ? auth.signInWithEmailAndPassword(em, pw) :
      auth.createUserWithEmailAndPassword(em, pw).then(function (c) {
        return c.user.updateProfile({ displayName: nm }).then(function () {
          return db.collection("users").doc(c.user.uid).set({ displayName: nm, role: "learner", language: lang, createdAt: firebase.firestore.FieldValue.serverTimestamp() });
        });
      });
    p.then(function () { $("af").reset(); $("adlg").close ? $("adlg").close() : $("adlg").removeAttribute("open"); }).catch(function (x) {
      var c = x && x.code || "";
      err.textContent = c === "auth/email-already-in-use" ? t("e_exists") : (c === "auth/invalid-credential" || c === "auth/wrong-password" || c === "auth/user-not-found") ? t("e_bad") : c === "auth/weak-password" ? t("e_pw") : t("e_gen");
    });
  };

  $("pf").onsubmit = function (e) {
    e.preventDefault(); if (!user) return;
    var d = { city: $("p_c").value.trim().slice(0, 60), education: $("p_e").value, updatedAt: firebase.firestore.FieldValue.serverTimestamp() };
    db.collection("user_profiles").doc(user.uid).set(d).then(function () { window._prof = d; $("pok").textContent = t("saved"); })
      .catch(function () { $("pok").textContent = t("e_gen"); });
  };

  $("clist").onclick = function (e) {
    var id = e.target.getAttribute && e.target.getAttribute("data-en"); if (!id) return;
    if (!user) { btn.click(); return; }
    if (enrolled[id]) return;
    var d = { uid: user.uid, courseId: id, progress: 0, createdAt: firebase.firestore.FieldValue.serverTimestamp() };
    db.collection("enrollments").doc(user.uid + "_" + id).set(d).then(function () { enrolled[id] = d; renderCourses(); }).catch(function () { $("cmsg").textContent = t("e_gen"); });
  };

  var baseApply = apply;
  apply = function () { baseApply(); paint(); };
  apply();
  if (configured) initFB().catch(function () { $("cmsg").textContent = t("loadfail"); });
  else $("cmsg").textContent = t("c_none");
})();
