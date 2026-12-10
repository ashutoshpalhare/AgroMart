/* Bhosale Agro Mart — shared site shell controller */
(function () {
  "use strict";
  var $ = function (selector, root) { return (root || document).querySelector(selector); };
  var $$ = function (selector, root) { return Array.prototype.slice.call((root || document).querySelectorAll(selector)); };
  function ready(callback) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", callback);
    else callback();
  }
  ready(function () {
    var drawer = $("#amDrawer"), overlay = $("#amOverlay"), toggle = $("#amMenuToggle");
    var closeButton = $("#amDrawerClose"), lastFocus = null;
    if (!drawer || !overlay || !toggle) return;
    function focusables() {
      return $$("a[href], button:not([disabled]), input:not([disabled])", drawer).filter(function (item) {
        return !item.closest("[hidden]");
      });
    }
    function closeMenu(restoreFocus) {
      if (!drawer.classList.contains("is-open")) return;
      drawer.classList.remove("is-open");
      overlay.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("am-menu-open");
      if (restoreFocus !== false && lastFocus) lastFocus.focus();
    }
    function openMenu() {
      lastFocus = document.activeElement;
      drawer.classList.add("is-open");
      overlay.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
      toggle.setAttribute("aria-expanded", "true");
      document.body.classList.add("am-menu-open");
      var items = focusables();
      if (items[0]) items[0].focus();
    }
    toggle.addEventListener("click", function () {
      drawer.classList.contains("is-open") ? closeMenu() : openMenu();
    });
    overlay.addEventListener("click", function () { closeMenu(); });
    if (closeButton) closeButton.addEventListener("click", function () { closeMenu(); });
    document.addEventListener("keydown", function (event) {
      if (!drawer.classList.contains("is-open")) return;
      if (event.key === "Escape") { closeMenu(); return; }
      if (event.key !== "Tab") return;
      var items = focusables();
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
    $$(".am-nav a", drawer).forEach(function (link) {
      link.addEventListener("click", function () { closeMenu(false); });
    });
  });
})();
