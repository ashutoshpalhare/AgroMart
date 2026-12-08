/* Scroll-triggered homepage enquiry shortcut. */
(() => {
  "use strict";
  const button = document.getElementById("bamFloatingEnquire");
  if (!button) return;
  const update = () => {
    const visible = window.scrollY > 420;
    button.classList.toggle("is-visible", visible);
    button.setAttribute("aria-hidden", String(!visible));
    button.tabIndex = visible ? 0 : -1;
  };
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("pageshow", update);
})();