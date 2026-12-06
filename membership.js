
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

    /* OPEN MEMBERSHIP POPUP */

    window.openMemberPopup = function () {

        if (!popup) return;

        previousActiveElement = document.activeElement;

        popup.classList.add("active");
        popup.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        setTimeout(function () {
            if (nameInput) {
                nameInput.focus();
            }
        }, 250);
    };


    /* CLOSE MEMBERSHIP POPUP */

    window.closeMemberPopup = function () {

        if (!popup) return;

        popup.classList.remove("active");
        popup.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

        if (
            previousActiveElement &&
            typeof previousActiveElement.focus === "function"
        ) {
            previousActiveElement.focus();
        }
    };


    /* CLOSE POPUP ON BACKDROP CLICK */

    if (popup) {

        popup.addEventListener("click", function (event) {

            if (
                event.target.classList.contains("member-popup-backdrop")
            ) {
                window.closeMemberPopup();
            }

        });

    }


    /* CLOSE POPUP WITH ESCAPE KEY */

    document.addEventListener("keydown", function (event) {

        if (
            event.key === "Escape" &&
            popup &&
            popup.classList.contains("active")
        ) {
            window.closeMemberPopup();
        }

    });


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


            /* PREPARE WHATSAPP MESSAGE */

            const whatsappMessage =
                "🌱 BHOSALE AGRO MART - MEMBERSHIP ENQUIRY\n\n" +
                "Hello Bhosale Agro Mart Team,\n" +
                "I am interested in membership registration.\n\n" +
                "👤 Name: " + customerName + "\n" +
                "📱 Mobile: " + customerPhone + "\n" +
                "📍 Village / City: " + customerVillage + "\n" +
                "💬 Message: " + (customerMessage || "No additional message") +
                "\n\nPlease contact me with membership details.\n\n" +
                "Thank you!";


            /* WHATSAPP BUSINESS NUMBER */

            const whatsappNumber = "917720912812";

            const whatsappURL =
                "https://wa.me/" +
                whatsappNumber +
                "?text=" +
                encodeURIComponent(whatsappMessage);


            /* OPEN WHATSAPP */

            window.open(whatsappURL, "_blank", "noopener,noreferrer");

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


/* 2. FAQ ACCORDION */
document.querySelectorAll(
  ".member-faq-item"
).forEach(function (item) {

  const question = item.querySelector(
    ".member-faq-question"
  );

  if (!question) return;

  question.addEventListener("click", function () {

    const isOpen = item.classList.contains("active");

    document.querySelectorAll(
      ".member-faq-item"
    ).forEach(function (otherItem) {

      otherItem.classList.remove("active");

      const otherQuestion = otherItem.querySelector(
        ".member-faq-question"
      );

      if (otherQuestion) {
        otherQuestion.setAttribute(
          "aria-expanded",
          "false"
        );
      }

    });

    if (!isOpen) {
      item.classList.add("active");

      question.setAttribute(
        "aria-expanded",
        "true"
      );
    }

  });

});


/* 3. POPUP KEYBOARD FOCUS CONTROL */
document.addEventListener("keydown", function (event) {

  const popup = document.getElementById("memberPopup");

  if (!popup || !popup.classList.contains("active")) {
    return;
  }

  if (event.key === "Tab") {

    const focusableElements = popup.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled])'
    );

    if (!focusableElements.length) return;

    const firstElement = focusableElements[0];
    const lastElement =
      focusableElements[focusableElements.length - 1];

    if (
      event.shiftKey &&
      document.activeElement === firstElement
    ) {
      event.preventDefault();
      lastElement.focus();
    }

    else if (
      !event.shiftKey &&
      document.activeElement === lastElement
    ) {
      event.preventDefault();
      firstElement.focus();
    }

  }

});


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


/* 5. AUTOMATIC FOOTER YEAR */
document.querySelectorAll(
  ".member-footer-bottom"
).forEach(function (footer) {

  footer.innerHTML = footer.innerHTML.replace(
    /2025|2026/g,
    new Date().getFullYear()
  );

});


/* =========================================
   MEMBERSHIP JS PART 2 COMPLETE
========================================= */
