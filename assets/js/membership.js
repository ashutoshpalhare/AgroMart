
/* ==========================================
   BHOSALE AGRO MART
   MEMBERSHIP PAGE JAVASCRIPT
   PART 1 - POPUP + FORM
========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", function () {

    const popup = document.getElementById("memberPopup");
    const registrationForm = document.getElementById("memberRegistrationForm");

    const nameInput = document.getElementById("memberName");
    const phoneInput = document.getElementById("memberPhone");
    const villageInput = document.getElementById("memberVillage");
    const messageInput = document.getElementById("memberMessage");

    let previousActiveElement = null;
    let previousBodyOverflow = "";

    /* OPEN MEMBERSHIP POPUP */
    window.openMemberPopup = function () {
        if (!popup) return;
        previousActiveElement = document.activeElement;
        previousBodyOverflow = document.body.style.overflow;
        popup.classList.add("active");
        popup.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        if (nameInput) nameInput.focus();
    };

    /* CLOSE MEMBERSHIP POPUP */
    window.closeMemberPopup = function () {
        if (!popup || !popup.classList.contains("active")) return;
        popup.classList.remove("active");
        popup.setAttribute("aria-hidden", "true");
        document.body.style.overflow = previousBodyOverflow;
        if (previousActiveElement && typeof previousActiveElement.focus === "function" && previousActiveElement.isConnected) {
            previousActiveElement.focus();
        }
        previousActiveElement = null;
    };

    /* OPEN / CLOSE CONTROLS */
    document.querySelectorAll("[data-member-open]").forEach(function (trigger) {
        trigger.addEventListener("click", window.openMemberPopup);
    });
    document.querySelectorAll("[data-member-close]").forEach(function (trigger) {
        trigger.addEventListener("click", window.closeMemberPopup);
    });

    /* ESCAPE + FOCUS CONTAINMENT */
    document.addEventListener("keydown", function (event) {
        if (!popup || !popup.classList.contains("active")) return;
        if (event.key === "Escape") {
            event.preventDefault();
            window.closeMemberPopup();
            return;
        }
        if (event.key !== "Tab") return;

        const focusable = Array.from(popup.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )).filter(function (element) {
            return element.getClientRects().length > 0;
        });
        if (!focusable.length) {
            event.preventDefault();
            const dialog = popup.querySelector('[role="dialog"]');
            if (dialog) dialog.focus();
            return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && (document.activeElement === first || !popup.contains(document.activeElement))) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && (document.activeElement === last || !popup.contains(document.activeElement))) {
            event.preventDefault();
            first.focus();
        }
    });

    /* CLOSE WHEN THE BACKDROP ITSELF IS CLICKED */
    if (popup) {
        popup.addEventListener("click", function (event) {
            if (event.target.classList.contains("member-popup-backdrop")) {
                window.closeMemberPopup();
            }
        });
    }

    /* PHONE NUMBER INPUT */

    if (phoneInput) {

        phoneInput.addEventListener("input", function () {

            let digits = this.value.replace(/\D/g, "");

            this.value = digits.slice(0, 10);

        });

    }


    /* FORM SUBMISSION */

    if (registrationForm) {

        registrationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const customerName = nameInput
                ? nameInput.value.trim()
                : "";

            const customerPhone = phoneInput
                ? phoneInput.value.trim()
                : "";

            const customerVillage = villageInput
                ? villageInput.value.trim()
                : "";

            const customerMessage = messageInput
                ? messageInput.value.trim()
                : "";


            /* REQUIRED FIELD VALIDATION */

            if (!customerName) {
                alert("Please enter your full name.");
                if (nameInput) nameInput.focus();
                return;
            }

            if (!/^[6-9]\d{9}$/.test(customerPhone)) {
                alert("Please enter a valid 10-digit Indian mobile number.");
                if (phoneInput) phoneInput.focus();
                return;
            }

            if (!customerVillage) {
                alert("Please enter your village or city name.");
                if (villageInput) villageInput.focus();
                return;
            }


            if (window.BAMWhatsApp) {
                window.BAMWhatsApp.openForm(registrationForm, "Membership enquiry");
            } else {
                alert("WhatsApp enquiry helper could not be loaded. No information has been sent.");
            }

        });

    }

});

/* =========================================
   BHOSALE AGRO MART - MEMBERSHIP JS
   PART 2
========================================= */


/* 1. SMOOTH SCROLLING */
document.querySelectorAll(
  '.membership-site a[href^="#"]'
).forEach(function (link) {

  link.addEventListener("click", function (event) {

    const targetId = this.getAttribute("href");

    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);

    if (target) {
      event.preventDefault();

      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }

  });

});


/* Dialog focus containment is handled in the primary DOM-ready controller. */


/* 4. BUTTON TOUCH FEEDBACK */
document.querySelectorAll(
  ".member-submit-btn, .member-plan-button"
).forEach(function (button) {

  button.addEventListener("touchstart", function () {
    this.classList.add("is-touching");
  }, { passive: true });

  button.addEventListener("touchend", function () {
    this.classList.remove("is-touching");
  });

  button.addEventListener("touchcancel", function () {
    this.classList.remove("is-touching");
  });

});


/* Shared shell owns the footer year. */


/* =========================================
   MEMBERSHIP JS PART 2 COMPLETE
========================================= */
