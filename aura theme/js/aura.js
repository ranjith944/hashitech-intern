/* ==========================================================================
   AURA — optional micro-interactions & mode toggle
   Vanilla JS, no dependencies. Every feature is opt-in through markup and the
   page stays fully usable if this file is removed.

     [data-theme-toggle]   button that switches light / dark (saved per visitor)
     [data-nav]            fixed navigation: scrolled state + mobile panel
     [data-nav-toggle]     the burger button inside [data-nav]
     .reveal               fades up when scrolled into view
     [data-count]          counts up to its number when scrolled into view
     [data-year]           filled with the current year
   ========================================================================== */
(function () {
  "use strict";

  var root = document.documentElement;
  var STORAGE_KEY = "aura-theme";

  /* ---- Mode toggle ------------------------------------------------------ */
  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }
  function applyTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, theme); } catch (e) { /* private mode */ }
    }
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", String(theme === "dark"));
      btn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    });
  }
  function initTheme() {
    applyTheme(currentTheme(), false);
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyTheme(currentTheme() === "dark" ? "light" : "dark", true);
      });
    });
    // Follow the system setting until the visitor picks a mode themselves.
    var media = window.matchMedia("(prefers-color-scheme: dark)");
    var onChange = function (e) {
      var saved = null;
      try { saved = localStorage.getItem(STORAGE_KEY); } catch (err) { /* ignore */ }
      if (!saved) applyTheme(e.matches ? "dark" : "light", false);
    };
    if (media.addEventListener) media.addEventListener("change", onChange);
  }

  /* ---- Navigation ------------------------------------------------------- */
  function initNav() {
    var nav = document.querySelector("[data-nav]");
    if (!nav) return;
    var toggle = nav.querySelector("[data-nav-toggle]");

    var onScroll = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 12);
      if (window.scrollY < 80) {
        nav.querySelectorAll(".nav__links a[aria-current]").forEach(function (a) { a.removeAttribute("aria-current"); });
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      if (toggle) {
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      }
    }
    if (toggle) {
      toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
      nav.querySelectorAll(".nav__panel a").forEach(function (a) {
        a.addEventListener("click", function () { setOpen(false); });
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && nav.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
      });
      window.addEventListener("resize", function () { if (window.innerWidth >= 960) setOpen(false); });
    }

    // Highlight the link of the section in view.
    var links = Array.prototype.slice.call(nav.querySelectorAll('.nav__links a[href^="#"]'));
    if (!links.length || !("IntersectionObserver" in window)) return;
    var byId = {};
    links.forEach(function (a) {
      var target = document.getElementById(a.getAttribute("href").slice(1));
      if (target) byId[target.id] = a;
    });
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) { a.removeAttribute("aria-current"); });
        var link = byId[entry.target.id];
        if (link) link.setAttribute("aria-current", "true");
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(byId).forEach(function (id) { spy.observe(document.getElementById(id)); });
  }

  /* ---- Scroll reveal ---------------------------------------------------- */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---- Count-up numbers ------------------------------------------------- */
  function initCounters() {
    var counters = document.querySelectorAll("[data-count]");
    if (!counters.length || !("IntersectionObserver" in window)) return;
    function run(el) {
      var target = parseFloat(el.getAttribute("data-count"));
      if (isNaN(target)) return;
      var duration = 1400;
      var start = null;
      function frame(now) {
        if (start === null) start = now;
        var p = Math.min((now - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 4);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(frame);
      }
      el.textContent = "0";
      requestAnimationFrame(frame);
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { io.observe(el); });
  }

  /* ---- Small things ----------------------------------------------------- */
  function initYear() {
    document.querySelectorAll("[data-year]").forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  function init() {
    initTheme();
    initNav();
    initReveal();
    initCounters();
    initYear();
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // Small public API for your own scripts.
  window.Aura = {
    setTheme: function (theme) { applyTheme(theme === "dark" ? "dark" : "light", true); },
    getTheme: currentTheme
  };
})();

/* AURA ADD-ON: moving letters */
(function () {
  "use strict";

  function splitText(el, mode) {
    var label = el.textContent.replace(/\s+/g, " ").trim();
    if (!label || el.classList.contains("is-split")) return;
    var index = 0;
    var stage = document.createElement("span");
    stage.setAttribute("aria-hidden", "true");
    while (el.firstChild) stage.appendChild(el.firstChild);
    function makeChar(text) {
      var c = document.createElement("span");
      c.className = "char";
      c.style.setProperty("--i", String(index++));
      c.textContent = text;
      return c;
    }
    function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (child) {
        if (child.nodeType === 1) { walk(child); return; }
        if (child.nodeType !== 3) return;
        var frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(" ")); return; }
          var word = document.createElement("span");
          word.className = "word";
          if (mode === "words") word.appendChild(makeChar(part));
          else Array.from(part).forEach(function (letter) { word.appendChild(makeChar(letter)); });
          frag.appendChild(word);
        });
        node.replaceChild(frag, child);
      });
    }
    walk(stage);
    if (el.getAttribute("aria-hidden") !== "true") {
      var copy = document.createElement("span");
      copy.className = "visually-hidden";
      copy.textContent = label;
      el.appendChild(copy);
    }
    el.appendChild(stage);
    el.classList.add("is-split");
  }

  function initLetters() {
    document.querySelectorAll("[data-wave]").forEach(function (el) { splitText(el, "chars"); });
    var items = document.querySelectorAll("[data-split]");
    if (!items.length || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { threshold: 0.2 });
    items.forEach(function (el) {
      splitText(el, el.getAttribute("data-split") === "words" ? "words" : "chars");
      io.observe(el);
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initLetters);
  else initLetters();
})();
