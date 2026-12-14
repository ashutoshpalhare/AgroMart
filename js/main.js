/* Bhosale Agro Mart — the ONLY script that controls the site shell
   (drawer, overlay, search, active page, announcement bar, enquire buttons). */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var drawer = $("#amDrawer"), overlay = $("#amOverlay"), toggle = $("#amMenuToggle"), closeButton = $("#amDrawerClose"), lastFocus = null;

  function ready(fn) { document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn) : fn(); }

  ready(function () {
    document.body.classList.remove("loading");   // old preloaders used this class

    /* ----- Drawer ----- */
    function focusables() {
      return $$$("a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])", drawer).filter(function (el) { return !el.closest("[hidden]"); });
    }
    function openMenu() {
      lastFocus = document.activeElement;
      drawer.classList.add("is-open"); overlay.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false"); toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("am-menu-open");
      setTimeout(function () { var s = $("#amSearch"); (s || focusables()[0]).focus(); }, 60);
    }
    function closeMenu(restoreFocus) {
      if (!drawer.classList.contains("is-open")) return;
      drawer.classList.remove("is-open"); overlay.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true"); toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("am-menu-open");
      if (restoreFocus !== false && lastFocus && lastFocus.focus) lastFocus.focus();
    }
    if (drawer && overlay && toggle) {
      toggle.addEventListener("click", function () { drawer.classList.contains("is-open") ? closeMenu() : openMenu(); });
      overlay.addEventListener("click", function () { closeMenu(); });
      if (closeButton) closeButton.addEventListener("click", function () { closeMenu(); });
      $$("a", drawer).forEach(function (a) { a.addEventListener("click", function () { closeMenu(false); }); });
      document.addEventListener("keydown", function (e) {
        if (!drawer.classList.contains("is-open")) return;
        if (e.key === "Escape") { closeMenu(); return; }
        if (e.key === "Tab") {
          var f = focusables(); if (!f.length) return;
          var first = f[0], last = f[f.length - 1];
          if (e.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
          else if (!e.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
        }
      });
    }

    /* ----- Active page ----- */
    var current = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    $$(".am-nav a").forEach(function (a) {
      if ((a.getAttribute("href") || "").toLowerCase() === current) { a.classList.add("is-active"); a.setAttribute("aria-current", "page"); }
    });

    /* ----- Drawer search ----- */
    var search = $("#amSearch");
    if (search) {
      var items = $$(".am-nav li"), empty = $("#amNavEmpty");
      search.addEventListener("input", function () {
        var q = search.value.trim().toLowerCase(), shown = 0;
        items.forEach(function (li) { var hit = !q || li.textContent.toLowerCase().indexOf(q) !== -1; li.hidden = !hit; if (hit) shown++; });
        if (empty) empty.hidden = shown !== 0;
      });
      search.addEventListener("keydown", function (e) {
        if (e.key !== "Enter") return;
        var first = items.filter(function (li) { return !li.hidden; })[0];
        if (first) location.href = $("a", first).getAttribute("href");
      });
    }

    /* ----- Announcement bar ----- */
    var bar = $("#amAnnounce"), KEY = "am-announce-closed";
    if (bar) {
      try { if (sessionStorage.getItem(KEY)) bar.hidden = true; } catch (e) {}
      var x = $("#amAnnounceClose");
      if (x) x.addEventListener("click", function () { bar.hidden = true; try { sessionStorage.setItem(KEY, "1"); } catch (e) {} });
    }

    /* ----- Enquire Now: home page popup, contact page scroll, else go to contact form ----- */
    $$("[data-am-enquire]").forEach(function (b) {
      b.addEventListener("click", function (e) {
        var popup = document.getElementById("enquiryPopup"), form = document.getElementById("contact-form");
        if (popup && window.BAM && window.BAM.openPopup) { e.preventDefault(); closeMenu(false); window.BAM.openPopup("enquiryPopup"); }
        else if (form) {
          e.preventDefault(); closeMenu(false);
          form.scrollIntoView({ behavior: "smooth", block: "start" });
          var f = $("input, textarea, select", form); if (f) setTimeout(function () { f.focus({ preventScroll: true }); }, 450);
        }
      });
    });

    /* ----- Footer year ----- */
    $$("[data-am-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
  });

  /* Safety net: no preloader may stay on screen */
  window.addEventListener("load", function () {
    $$(".preloader, #preloader, #pageLoader, .page-loader, .agri-preloader").forEach(function (el) { el.style.display = "none"; });
    document.body.classList.remove("loading");
  });
})();
