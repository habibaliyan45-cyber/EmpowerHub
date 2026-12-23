/* EmpowerHub motion: reveal on scroll, button ripples, feedback pops, reading progress. Does nothing harmful if unsupported. */
(function () {
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion:reduce)").matches;
  var root = document.documentElement;
  function all(sel, scope) { return Array.prototype.slice.call((scope || document).querySelectorAll(sel)); }
  function play(el, cls) { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); }
  function closest(el, sel) { return el && el.closest ? el.closest(sel) : null; }

  /* Reading progress bar + header shadow */
  var bar = document.createElement("div");
  bar.className = "mx-sp"; bar.setAttribute("aria-hidden", "true"); document.body.appendChild(bar);
  var hd = document.querySelector("header"), ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var max = root.scrollHeight - root.clientHeight, y = root.scrollTop || document.body.scrollTop;
      bar.style.transform = "scaleX(" + (max > 0 ? Math.min(1, y / max) : 0) + ")";
      if (hd) hd.classList.toggle("mx-scrolled", y > 8);
    });
  }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  if (reduce) return;

  /* Scroll reveal for cards and headings */
  var RV = ".sec-head,.h-tile,.dir-cards>*,.tip-card,.tool,.cg-grid>*,.res,.res-grid>*,.lc,.pk-grid>*,.mod,.stat,.dest,.tpl-card,.paper,.banner-img,.photo-band";
  var io = null, settling = true;
  if ("IntersectionObserver" in window) {
    root.classList.add("mx-on");
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("mx-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  }
  function tag(scope) {
    if (!io || !settling) return;
    var list = all(RV, scope), seen = new Map();
    if (scope.matches && scope.matches(RV)) list.unshift(scope);
    list.forEach(function (el) {
      if (el.__mx) return; el.__mx = 1;
      var p = el.parentNode, n = seen.get(p) || 0; seen.set(p, n + 1);
      el.style.setProperty("--d", Math.min(n, 8));
      el.classList.add("mx-rv"); io.observe(el);
    });
  }
  tag(document);
  setTimeout(function () { settling = false; }, 1500);
  /* Once a card has finished rising, drop the helper classes so hover effects work normally */
  document.addEventListener("animationend", function (e) {
    var t = e.target;
    if (e.animationName === "mx-rise" && t.classList && t.classList.contains("mx-rv")) {
      t.classList.remove("mx-rv", "mx-in"); t.style.removeProperty("--d");
    }
  });
  addEventListener("beforeprint", function () { all(".mx-rv").forEach(function (el) { el.classList.add("mx-in"); }); });

  /* Feedback: messages pop, errors shake, results and totals refresh */
  var pendingSave = null;
  new MutationObserver(function (recs) {
    recs.forEach(function (r) {
      Array.prototype.forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1) tag(n); });
      var el = r.target.nodeType === 3 ? r.target.parentElement : r.target;
      if (!el) return;
      var fb = closest(el, ".ok,.err");
      if (fb && fb.textContent.trim()) play(fb, fb.classList.contains("err") ? "mx-shake" : "mx-pop");
      var up = closest(el, "#cres,.out");
      if (up && up.textContent.trim()) play(up, "mx-upd");
      var bump = closest(el, "#xtot,#cgprog_txt");
      if (bump) play(bump, "mx-bump");
    });
    if (pendingSave) {
      try { var c = document.querySelector('.chip[data-s="' + (window.CSS && CSS.escape ? CSS.escape(pendingSave) : pendingSave) + '"]'); if (c) play(c, "mx-pop"); } catch (x) {}
      pendingSave = null;
    }
  }).observe(document.body, { childList: true, characterData: true, subtree: true });

  /* Pop the option or template the visitor just chose */
  document.addEventListener("change", function (e) {
    var l = closest(e.target, "label");
    if (l && e.target.matches && e.target.matches("input[type=radio],input[type=checkbox]")) play(l, "mx-pop");
  });
  document.addEventListener("click", function (e) {
    var c = closest(e.target, ".chip[data-s]");
    if (c) pendingSave = c.getAttribute("data-s");
  }, true);

  /* Ripple on buttons */
  document.addEventListener("pointerdown", function (e) {
    var b = closest(e.target, ".btn,.chip");
    if (!b || b.disabled) return;
    var r = b.getBoundingClientRect(), s = Math.max(r.width, r.height) * 2, d = document.createElement("span");
    d.className = "mx-rip";
    d.style.cssText = "width:" + s + "px;height:" + s + "px;left:" + (e.clientX - r.left - s / 2) + "px;top:" + (e.clientY - r.top - s / 2) + "px";
    b.appendChild(d); setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 650);
  });

  /* Light that follows the pointer on the home tiles */
  document.addEventListener("pointermove", function (e) {
    var c = closest(e.target, ".dest");
    if (!c) return;
    var r = c.getBoundingClientRect();
    c.style.setProperty("--px", (e.clientX - r.left) + "px"); c.style.setProperty("--py", (e.clientY - r.top) + "px");
  }, { passive: true });
})();
